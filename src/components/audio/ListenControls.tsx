// Play, play again and play slowly for one clip. Reusable by lessons and decks.
//
// - Nothing plays by itself: the learner starts it (and mobile browsers
//   require a tap anyway).
// - Shows loading, playing and failure, and says so to screen readers.
// - Reports every play to the parent, which decides what counts as help
//   (Blueprint §5.3: playing again or slowly is help).
import { useEffect, useRef, useState } from "react";
import type { PublicClip } from "~/lib/audio/manifest";
import { useT } from "~/lib/ui-language";
import { audioFor, playAudio, stopAudio } from "~/lib/audio/player";

type Status = "idle" | "loading" | "playing" | "error";

export interface PlayInfo {
  speed: "natural" | "lenta";
  /** Plays so far, this one included. */
  plays: number;
}

const LOAD_TIMEOUT_MS = 10_000;

export function ListenControls({
  clip,
  label,
  onPlay,
  onFailed,
  disabled = false,
}: {
  clip: PublicClip;
  /** What the main button says before the first play. */
  label?: string;
  onPlay?: (info: PlayInfo) => void;
  /** The clip couldn't be played (offline, missing file, unsupported browser). */
  onFailed?: () => void;
  disabled?: boolean;
}) {
  const t = useT();
  const [status, setStatus] = useState<Status>("idle");
  const [plays, setPlays] = useState(0);
  const [active, setActive] = useState<"natural" | "lenta" | null>(null);
  const cleanup = useRef<(() => void) | null>(null);

  useEffect(
    () => () => {
      cleanup.current?.();
      stopAudio();
    },
    [],
  );

  const fail = () => {
    cleanup.current?.();
    setStatus("error");
    setActive(null);
    onFailed?.();
  };

  const play = async (speed: "natural" | "lenta") => {
    const url = speed === "lenta" ? clip.slow : clip.natural;
    if (!url || disabled) return;
    cleanup.current?.();
    const audio = audioFor(url);
    if (!audio) return fail();

    setActive(speed);
    setStatus(audio.readyState >= 3 ? "playing" : "loading");
    const timer = window.setTimeout(() => {
      if (audio.paused || audio.readyState < 3) {
        audio.pause();
        fail();
      }
    }, LOAD_TIMEOUT_MS);
    const onPlaying = () => {
      window.clearTimeout(timer);
      setStatus("playing");
    };
    const onWaiting = () => setStatus("loading");
    const onEnded = () => {
      cleanup.current?.();
      setStatus("idle");
      setActive(null);
    };
    const onError = () => fail();
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("waiting", onWaiting);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    cleanup.current = () => {
      window.clearTimeout(timer);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("waiting", onWaiting);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      cleanup.current = null;
    };

    const count = plays + 1;
    setPlays(count);
    onPlay?.({ speed, plays: count });
    try {
      await playAudio(url);
    } catch (error) {
      // Interrupted by another play: not a failure.
      if (error instanceof DOMException && error.name === "AbortError") return;
      fail();
    }
  };

  const busy = status === "loading";
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t("Audio", "Audio")}>
        <button
          type="button"
          onClick={() => void play("natural")}
          disabled={disabled}
          aria-pressed={active === "natural" && status === "playing"}
          className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-ink bg-card px-5 py-2.5 text-[1rem] text-ink transition-colors duration-200 hover:bg-paper-deep disabled:opacity-45"
        >
          <SpeakerIcon playing={active === "natural" && status === "playing"} />
          {plays === 0 ? (label ?? t("Listen", ["Escucha", "Escuche"])) : t("Listen again", ["Escucha otra vez", "Escuche otra vez"])}
        </button>
        {clip.slow ? (
          <button
            type="button"
            onClick={() => void play("lenta")}
            disabled={disabled}
            aria-pressed={active === "lenta" && status === "playing"}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-rule px-4 py-2 text-[0.92rem] text-ink-soft transition-colors duration-200 hover:border-ink-faint hover:text-ink disabled:opacity-45"
          >
            <span aria-hidden="true" className="font-mono text-[0.75rem]">½×</span> {t("Slowly", "Despacio")}
          </button>
        ) : null}
      </div>
      <p className="min-h-[1.25rem] text-[0.85rem] text-ink-soft" aria-live="polite">
        {busy ? t("Loading the audio…", "Cargando el audio…") : status === "playing" ? t("Playing…", "Sonando…") : ""}
      </p>
      <p className="text-[0.75rem] text-ink-faint">{t("Computer-generated Mexican Spanish voice, checked by ear.", "Voz de español mexicano generada por computadora, revisada de oído.")}</p>
      {status === "error" ? (
        <p role="alert" className="rounded-[3px] border border-terracotta/50 bg-terracotta/10 px-4 py-2.5 text-[0.9rem] text-ink">
          {t("The audio didn't play. Check your connection or sound, then press Listen to try again.", [
            "El audio no sonó. Revisa tu conexión o el sonido y pulsa Escucha para intentarlo otra vez.",
            "El audio no sonó. Revise su conexión o el sonido y pulse Escuche para intentarlo otra vez.",
          ])}
        </p>
      ) : null}
    </div>
  );
}

function SpeakerIcon({ playing }: { playing: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" />
      <path
        d="M15.5 9a4 4 0 0 1 0 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        style={{ opacity: playing ? 1 : 0.55, transition: "opacity 200ms" }}
      />
      <path
        d="M18 6.5a7.5 7.5 0 0 1 0 11"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        style={{ opacity: playing ? 1 : 0.3, transition: "opacity 200ms" }}
      />
    </svg>
  );
}
