import { useEffect, useState } from "react";
import { canSpeak, speak } from "~/lib/speech";

/** Plays Spanish text aloud in a Mexican voice. Hidden where the browser can't speak. */
export function AudioButton({
  text,
  label = "Escuchar",
  size = "md",
  autoPlay = false,
  withSlow = false,
}: {
  text: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  autoPlay?: boolean;
  withSlow?: boolean;
}) {
  const [supported, setSupported] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setSupported(canSpeak());
  }, []);

  useEffect(() => {
    if (supported && autoPlay) void play(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supported, autoPlay, text]);

  async function play(slow: boolean) {
    setPlaying(true);
    await speak(text, { slow });
    setPlaying(false);
  }

  if (!supported) return null;
  const dims = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const icon = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={() => void play(false)}
        aria-label={`${label}: ${text}`}
        className={`${dims} inline-flex shrink-0 items-center justify-center rounded-full border border-rule bg-card text-azulejo transition-colors hover:border-azulejo ${
          playing ? "border-azulejo bg-azulejo/10" : ""
        }`}
      >
        <svg viewBox="0 0 24 24" className={icon} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4Z" fill="currentColor" stroke="none" />
          <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
        </svg>
      </button>
      {withSlow ? (
        <button
          type="button"
          onClick={() => void play(true)}
          className="rounded-full border border-rule bg-card px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-soft hover:border-azulejo hover:text-azulejo"
        >
          Lento
        </button>
      ) : null}
    </span>
  );
}
