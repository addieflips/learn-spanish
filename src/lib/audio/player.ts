// Plays lesson and deck audio in the browser. One <audio> element per file,
// kept in a small cache so a clip that was preloaded starts at once (Tarjeta 02
// S9: under 200 ms after preloading). Only one clip plays at a time.
//
// Files are named by a hash of their content, so the browser may cache them
// for good (netlify.toml sends an immutable Cache-Control for /audio/a/*).

const MAX_CACHED = 60;
const cache = new Map<string, HTMLAudioElement>();
let playing: HTMLAudioElement | null = null;

function canPlayAudio(): boolean {
  return typeof window !== "undefined" && typeof window.Audio === "function";
}

/** The audio element for a file, created (and starting to download) on first use. */
export function audioFor(url: string): HTMLAudioElement | null {
  if (!canPlayAudio()) return null;
  let audio = cache.get(url);
  if (audio) {
    // Most recently used last, so the oldest is dropped first.
    cache.delete(url);
    cache.set(url, audio);
    return audio;
  }
  audio = new window.Audio();
  audio.preload = "auto";
  audio.src = url;
  cache.set(url, audio);
  while (cache.size > MAX_CACHED) {
    const [oldest, element] = cache.entries().next().value as [string, HTMLAudioElement];
    if (element === playing) break;
    element.removeAttribute("src");
    cache.delete(oldest);
  }
  return audio;
}

/** Starts downloading clips that are about to be needed. */
export function preloadAudio(urls: (string | undefined)[]): void {
  for (const url of urls) if (url) audioFor(url);
}

/** Stops whatever is playing (another clip, or leaving the activity). */
export function stopAudio(): void {
  if (playing) {
    playing.pause();
    playing = null;
  }
}

/** Plays a clip from the start, stopping any other. Resolves when playback starts. */
export async function playAudio(url: string): Promise<HTMLAudioElement> {
  const audio = audioFor(url);
  if (!audio) throw new Error("This browser can't play audio");
  if (playing && playing !== audio) playing.pause();
  playing = audio;
  // A clip that failed earlier gets a fresh download.
  if (audio.error) audio.load();
  audio.currentTime = 0;
  await audio.play();
  return audio;
}
