// The audio manifest (docs/SOBREMESA_BLUEPRINT_DE_AUDIO.md §5.2). It lists
// every generated clip: what it says, which voice, which speed, where the file
// is, and whether a person has listened to it. Audio files are named by a hash
// of voice + speed + spoken text, so a file never changes once published and a
// text change can't silently reuse old audio.
//
// Only reviewed clips ("revisado") are ever served to learners. A draft
// ("borrador") or rejected clip leaves the activity on its written version.
//
// Server-only: the manifest pairs each file with its transcript, so a page
// that had it could read the answers to dictation.

export type AudioSpeed = "natural" | "lenta";
export type ClipStatus = "borrador" | "revisado" | "rechazado";

export interface ManifestClip {
  /** The clip's id in the recording script (guion.json): see clipRef. */
  ref: string;
  /** The exact Spanish text the learner may see afterwards (the transcript). */
  text: string;
  /** What was sent to the voice when it differs from text (SSML or respelled text). */
  speakText?: string;
  /** e.g. azure:es-MX-DaliaNeural. Recordings would use an alias, never a person's name. */
  voice: string;
  speed: AudioSpeed;
  /** Path under the audio base URL, e.g. a/3f9c….mp3. */
  file: string;
  durationMs: number;
  status: ClipStatus;
  review?: { by: string; on: string; note?: string };
}

export interface AudioManifest {
  /** Found by scripts/check-bundle.mjs: the manifest must never reach the browser. */
  key: "sobremesa-audio-manifest";
  version: 1;
  clips: ManifestClip[];
}

/** What a page receives for one listening activity: file addresses only, never the text. */
export interface PublicClip {
  natural: string;
  slow?: string;
  durationMs: number;
}

/** A stable, readable id for a text: lower case, letters (ñ and accents kept) joined by "-". */
export function clipRef(text: string): string {
  return text
    .normalize("NFC")
    .toLocaleLowerCase("es")
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

const FILE_PATTERN = /^a\/[0-9a-f]{20}\.mp3$/;

/** Joins the base URL (ends with /) and a manifest file path. */
export function clipUrl(baseUrl: string, file: string): string {
  return `${baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`}${file}`;
}

/**
 * The reviewed clip for a text, or null. Natural speed is required; the slow
 * version is added when a reviewed one exists in the same voice.
 */
export function findClip(manifest: AudioManifest, text: string, baseUrl: string): PublicClip | null {
  const reviewed = manifest.clips.filter((c) => c.text === text && c.status === "revisado");
  const natural = reviewed.find((c) => c.speed === "natural");
  if (!natural) return null;
  const slow = reviewed.find((c) => c.speed === "lenta" && c.voice === natural.voice);
  return {
    natural: clipUrl(baseUrl, natural.file),
    ...(slow ? { slow: clipUrl(baseUrl, slow.file) } : {}),
    durationMs: natural.durationMs,
  };
}

/** Problems with a manifest (empty when it's valid). Used by the tests and the scripts. */
export function manifestProblems(manifest: AudioManifest): string[] {
  const problems: string[] = [];
  if (manifest.key !== "sobremesa-audio-manifest" || manifest.version !== 1) problems.push("Unknown manifest format");
  const files = new Set<string>();
  const keys = new Set<string>();
  for (const c of manifest.clips) {
    const where = `${c.ref} (${c.speed}, ${c.voice})`;
    if (!c.text?.trim()) problems.push(`${where}: no text`);
    if (c.ref !== clipRef(c.text)) problems.push(`${where}: ref doesn't match its text`);
    if (c.speed !== "natural" && c.speed !== "lenta") problems.push(`${where}: unknown speed`);
    if (!["borrador", "revisado", "rechazado"].includes(c.status)) problems.push(`${where}: unknown status`);
    if (!FILE_PATTERN.test(c.file)) problems.push(`${where}: file must look like a/<20 hex>.mp3`);
    if (files.has(c.file)) problems.push(`${where}: file used twice`);
    files.add(c.file);
    const key = `${c.text}|${c.speed}|${c.voice}`;
    if (keys.has(key)) problems.push(`${where}: listed twice`);
    keys.add(key);
    if (!Number.isInteger(c.durationMs) || c.durationMs <= 0) problems.push(`${where}: durationMs must be a positive integer`);
    if (c.status === "revisado" && !(c.review?.by && /^\d{4}-\d{2}-\d{2}$/.test(c.review.on))) {
      problems.push(`${where}: reviewed clips need review.by and review.on (YYYY-MM-DD)`);
    }
  }
  return problems;
}
