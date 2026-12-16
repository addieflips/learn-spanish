// Generates lesson audio with Azure AI Speech (decision AU1, 30 Nov 2026) for
// every line of the recording script (src/lib/audio/data/guion.json), at
// natural and slow speed, and adds each clip to the manifest as a draft.
// Drafts are never served: a person listens and approves them first
// (scripts/review-audio.mjs).
//
//   AZURE_SPEECH_KEY=… AZURE_SPEECH_REGION=eastus node scripts/generate-audio.mjs [--voice es-MX-DaliaNeural] [--dry-run] [--only ref,ref] [--redo ref,ref]
//
// Runs in GitHub Actions (.github/workflows/generate-audio.yml), where the key
// is a repository secret. The key never goes in the repository or the app.
// Only course text is sent to the service, never anything a learner wrote.
//
// Each file is named by a hash of voice + speed + what the voice is asked to
// say, so an unchanged line is skipped and a changed one gets a new file.
// Needs ffmpeg and ffprobe (volume normalised to −16 LUFS, MP3 mono 48 kbps).
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const guionPath = path.join(root, "src/lib/audio/data/guion.json");
const manifestPath = path.join(root, "src/lib/audio/data/manifest.json");
const fixesPath = path.join(root, "src/lib/audio/data/pronunciation-fixes.json");
const audioDir = path.join(root, "public/audio");

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const list = (name) => new Set((option(name) ?? "").split(",").map((s) => s.trim()).filter(Boolean));

const voiceName = option("voice") ?? "es-MX-DaliaNeural";
const voice = `azure:${voiceName}`;
const dryRun = flag("dry-run");
const only = list("only");
const redo = list("redo");
const SLOW_RATE = "-25%"; // audio blueprint §5.4: slow by the service, never stretched afterwards

const guion = JSON.parse(readFileSync(guionPath, "utf8"));
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
// Text → SSML that says it better (phonemes, pauses). Edited after review.
const fixes = existsSync(fixesPath) ? JSON.parse(readFileSync(fixesPath, "utf8")).fixes ?? {} : {};

const escapeXml = (s) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]);

function ssmlFor(text, speed) {
  const inner = fixes[text] ?? escapeXml(text);
  const body = speed === "lenta" ? `<prosody rate="${SLOW_RATE}">${inner}</prosody>` : inner;
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="es-MX"><voice name="${voiceName}">${body}</voice></speak>`;
}

const hashOf = (speed, ssml) => createHash("sha256").update(`${voice}|${speed}|${PROCESSING}|${ssml}`).digest("hex").slice(0, 20);

async function synthesize(ssml) {
  const key = process.env.AZURE_SPEECH_KEY;
  const region = process.env.AZURE_SPEECH_REGION;
  if (!key || !region) throw new Error("AZURE_SPEECH_KEY and AZURE_SPEECH_REGION must be set (GitHub: Settings → Secrets and variables → Actions).");
  for (let attempt = 1; ; attempt++) {
    const response = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Content-Type": "application/ssml+xml",
        "X-Microsoft-OutputFormat": "audio-24khz-96kbitrate-mono-mp3",
        "User-Agent": "sobremesa-audio",
      },
      body: ssml,
    });
    if (response.ok) return Buffer.from(await response.arrayBuffer());
    if ((response.status === 429 || response.status >= 500) && attempt < 5) {
      await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
      continue;
    }
    throw new Error(`Azure answered ${response.status}: ${(await response.text()).slice(0, 200)}`);
  }
}

// Trim both ends to 100 ms of silence, normalise to −16 LUFS, trim again:
// loudnorm pads short clips with over a second of trailing silence, which
// made a one-word clip seem to keep playing.
const TRIM = "silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.1,areverse";
const AUDIO_FILTER = [TRIM, TRIM, "loudnorm=I=-16:TP=-1.5:LRA=11", TRIM, TRIM].join(",");
// Part of each file's hash: bump it when AUDIO_FILTER or the format changes, so every clip is made again.
const PROCESSING = "p2";

/** MP3 mono 24 kHz 48 kbps through AUDIO_FILTER. Returns the duration. */
function finish(input, output) {
  execFileSync("ffmpeg", [
    "-v", "error", "-y", "-i", input,
    "-af", AUDIO_FILTER,
    "-ac", "1", "-ar", "24000", "-b:a", "48k", output,
  ]);
  const seconds = execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", output]).toString().trim();
  return Math.round(Number(seconds) * 1000);
}

const work = mkdtempSync(path.join(tmpdir(), "sobremesa-audio-"));
let made = 0;
let kept = 0;
try {
  for (const line of guion.lines) {
    if (only.size && !only.has(line.ref)) continue;
    for (const speed of guion.speeds) {
      const ssml = ssmlFor(line.text, speed);
      const file = `a/${hashOf(speed, ssml)}.mp3`;
      const index = manifest.clips.findIndex((c) => c.text === line.text && c.speed === speed && c.voice === voice);
      const existing = index >= 0 ? manifest.clips[index] : null;
      if (existing && existing.file === file && !redo.has(line.ref) && existsSync(path.join(audioDir, file))) {
        kept++;
        continue;
      }
      console.log(`${dryRun ? "Would generate" : "Generating"} ${line.ref} (${speed})`);
      if (dryRun) {
        made++;
        continue;
      }
      const raw = path.join(work, "raw.mp3");
      writeFileSync(raw, await synthesize(ssml));
      mkdirSync(path.join(audioDir, "a"), { recursive: true });
      // Same text + voice + speed but redone: the old file goes.
      if (existing && existing.file !== file && !manifest.clips.some((c, i) => i !== index && c.file === existing.file)) {
        rmSync(path.join(audioDir, existing.file), { force: true });
      }
      const target = path.join(audioDir, file);
      if (existsSync(target)) unlinkSync(target);
      const durationMs = finish(raw, target);
      const clip = {
        ref: line.ref,
        text: line.text,
        ...(fixes[line.text] ? { speakText: fixes[line.text] } : {}),
        voice,
        speed,
        file,
        durationMs,
        status: "borrador",
      };
      if (index >= 0) manifest.clips[index] = clip;
      else manifest.clips.push(clip);
      made++;
      // Save as we go, so an interrupted run keeps what it made.
      writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    }
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
console.log(`${dryRun ? `Dry run: ${made} would be generated` : `${made} generated`}, ${kept} already up to date.`);
