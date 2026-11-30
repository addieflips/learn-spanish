// Which lesson audio exists (Blueprint §9; audio blueprint §5). Server-only:
// the manifest pairs files with their transcripts, and a page must not be able
// to read what a dictation says before it is answered.
import { readFileSync } from "node:fs";
import bundledManifest from "~/lib/audio/data/manifest.json";
import { findClip, manifestProblems, type AudioManifest, type PublicClip } from "~/lib/audio/manifest";

let override: AudioManifest | null = null;
let loaded: AudioManifest | null = null;

function load(): AudioManifest {
  // Browser tests point the dev server at a fixture manifest with fake audio.
  const fixture = process.env.SOBREMESA_E2E === "1" ? process.env.SOBREMESA_AUDIO_MANIFEST : undefined;
  const manifest = fixture ? (JSON.parse(readFileSync(fixture, "utf8")) as AudioManifest) : (bundledManifest as AudioManifest);
  const problems = manifestProblems(manifest);
  // A broken manifest must not take lessons down: serve no audio, so every
  // listening step falls back to its written version, and say why in the log.
  if (problems.length > 0) {
    console.error(`Audio manifest has ${problems.length} problem(s); serving no audio. First: ${problems[0]}`);
    return { key: "sobremesa-audio-manifest", version: 1, clips: [] };
  }
  return manifest;
}

export function audioManifest(): AudioManifest {
  if (override) return override;
  loaded ??= load();
  return loaded;
}

/** Where audio files are served from. Today the site itself (public/audio); later a CDN (AU3). */
export function audioBaseUrl(): string {
  return process.env.AUDIO_BASE_URL || "/audio/";
}

/** The reviewed clip for this exact text, or null. */
export function clipFor(text: string): PublicClip | null {
  return findClip(audioManifest(), text, audioBaseUrl());
}

/** Tests only: use this manifest instead of the bundled one (null restores it). */
export function setAudioManifestForTests(manifest: AudioManifest | null): void {
  override = manifest;
}
