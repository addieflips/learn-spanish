// A small speaker button that plays one clip (a letter name in a grid, a word
// on a card). For answering from audio, use ListenControls instead.
import { useEffect, useState } from "react";
import type { PublicClip } from "~/lib/audio/manifest";
import { audioFor, playAudio, stopAudio } from "~/lib/audio/player";

type Status = "idle" | "loading" | "playing" | "error";

export function PlayButton({ clip, label }: { clip: PublicClip; /** Read by screen readers, e.g. "Listen: jota". */ label: string }) {
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => () => stopAudio(), []);

  const play = async () => {
    const audio = audioFor(clip.natural);
    if (!audio) return setStatus("error");
    setStatus(audio.readyState >= 3 ? "playing" : "loading");
    const done = () => {
      setStatus((s) => (s === "error" ? s : "idle"));
      audio.removeEventListener("ended", done);
      audio.removeEventListener("pause", done);
    };
    audio.addEventListener("ended", done);
    audio.addEventListener("pause", done);
    try {
      await playAudio(clip.natural);
      setStatus("playing");
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setStatus("error");
    }
  };

  return (
    <button
      type="button"
      onClick={() => void play()}
      aria-label={status === "error" ? `${label}. The audio didn't play; press to try again.` : label}
      title={status === "error" ? "The audio didn't play. Press to try again." : undefined}
      aria-busy={status === "loading" || undefined}
      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-ink-soft transition-colors duration-200 hover:border-ink-faint hover:text-ink"
      style={{
        borderColor: status === "error" ? "var(--color-terracotta)" : status === "playing" ? "var(--color-ink)" : "var(--color-rule)",
        color: status === "error" ? "var(--color-terracotta)" : status === "playing" ? "var(--color-ink)" : undefined,
      }}
    >
      {status === "error" ? (
        <span aria-hidden="true" className="font-mono text-[0.8rem]">!</span>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ opacity: status === "loading" ? 0.5 : 1 }}>
          <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" />
          <path d="M15.5 9a4 4 0 0 1 0 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
    </button>
  );
}
