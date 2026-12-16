// Pronunciation activity inputs (Tarjeta 07 §4 D, B, H): split a word into
// syllables, same-or-different with two clips, and say-it-out-loud with an
// optional private recording and a short self-check.
//
// Recordings stay in this browser tab: kept in memory as a blob, never sent
// anywhere, discarded when the activity closes (estándar §9).
import { useEffect, useRef, useState } from "react";
import { ListenControls } from "~/components/audio/ListenControls";
import { RichText } from "~/components/lesson/RichText";
import { useT } from "~/lib/ui-language";
import type { ActivityResponse } from "~/lib/curriculum/grade";
import type { PublicActivity } from "~/server/lessons.server";

type Of<K extends string> = Extract<PublicActivity, { kind: K }>;

// ---------------------------------------------------------------------------
// Split into syllables, optionally tap the strong one

export function SyllablesInput({
  activity,
  disabled,
  onChange,
}: {
  activity: Of<"syllables">;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
}) {
  const t = useT();
  const letters = [...activity.word];
  // cuts[i] true: a break after letter i.
  const [cuts, setCuts] = useState<boolean[]>(() => letters.slice(0, -1).map(() => false));
  const [stress, setStress] = useState<number | null>(null);
  const parts = partsOf(letters, cuts);

  useEffect(() => {
    if (activity.markStress && stress === null) return onChange(null);
    onChange({ kind: "syllables", parts, ...(activity.markStress && stress !== null ? { stress } : {}) });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cuts, stress]);

  const toggle = (i: number) => {
    if (disabled) return;
    setCuts((c) => c.map((v, j) => (j === i ? !v : v)));
    setStress(null);
  };

  return (
    <div>
      <p className="text-[0.9rem] text-ink-soft">{t("Tap between two letters to cut there. Tap again to join them back.", ["Toca entre dos letras para cortar ahí. Vuelve a tocar para unirlas.", "Toque entre dos letras para cortar ahí. Vuelva a tocar para unirlas."])}</p>
      <div lang="es" className="mt-3 flex flex-wrap items-center justify-center rounded-[4px] border border-rule bg-card px-3 py-5" role="group" aria-label={t(`Letters of ${activity.word}`, `Letras de ${activity.word}`)}>
        {letters.map((letter, i) => (
          <span key={i} className="flex items-center">
            <span className="display px-0.5 text-[2.2rem] leading-none sm:text-[2.6rem]">{letter}</span>
            {i < letters.length - 1 ? (
              <button
                type="button"
                disabled={disabled}
                onClick={() => toggle(i)}
                aria-pressed={cuts[i]}
                aria-label={cuts[i] ? t(`Join between ${letter} and ${letters[i + 1]}`, `Unir entre ${letter} y ${letters[i + 1]}`) : t(`Cut between ${letter} and ${letters[i + 1]}`, `Cortar entre ${letter} y ${letters[i + 1]}`)}
                className="mx-0.5 inline-flex h-11 w-5 items-center justify-center rounded-[3px] hover:bg-rule/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-terracotta"
              >
                <span aria-hidden="true" className={cuts[i] ? "h-9 w-[3px] rounded bg-terracotta" : "h-6 w-px bg-rule"} />
              </button>
            ) : null}
          </span>
        ))}
      </div>
      <p className="mt-2 text-center font-mono text-[0.8rem] tracking-[0.08em] text-ink-soft" aria-live="polite">
        {parts.join(" · ")}
      </p>
      {activity.markStress ? (
        <fieldset disabled={disabled} className="m-0 mt-4 border-0 p-0">
          <legend className="text-[0.9rem] text-ink-soft">{t("Then tap the strong syllable.", ["Luego toca la sílaba fuerte.", "Luego toque la sílaba fuerte."])}</legend>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            {parts.map((p, i) => (
              <button
                key={`${i}-${p}`}
                type="button"
                onClick={() => setStress(i)}
                aria-pressed={stress === i}
                lang="es"
                className="min-h-[44px] min-w-[52px] rounded-[4px] border bg-card px-3 text-[1.1rem]"
                style={{
                  borderColor: stress === i ? "var(--color-ink)" : "var(--color-rule)",
                  backgroundColor: stress === i ? "color-mix(in srgb, var(--color-marigold) 14%, var(--color-card))" : undefined,
                  fontWeight: stress === i ? 600 : undefined,
                }}
              >
                {p}
              </button>
            ))}
          </div>
        </fieldset>
      ) : null}
    </div>
  );
}

export function partsOf(letters: string[], cuts: boolean[]): string[] {
  const parts: string[] = [];
  let current = "";
  letters.forEach((l, i) => {
    current += l;
    if (cuts[i]) {
      parts.push(current);
      current = "";
    }
  });
  parts.push(current);
  return parts;
}

// ---------------------------------------------------------------------------
// Same or different (two reviewed clips)

export function DiscriminateInput({
  activity,
  disabled,
  onChange,
}: {
  activity: Of<"discriminate">;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
}) {
  const t = useT();
  const [heard, setHeard] = useState<[boolean, boolean]>([false, false]);
  const [picked, setPicked] = useState<boolean | null>(null);
  if (!activity.clips) {
    return <p className="text-ink-soft">{t("The recordings for this step aren't ready yet.", "Las grabaciones de este paso aún no están listas.")}</p>;
  }
  const ready = heard[0] && heard[1];
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {activity.clips.map((clip, i) => (
          <div key={i} className="rounded-[4px] border border-rule bg-card px-4 py-3">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">{t("Recording", "Grabación")} {i + 1}</p>
            <ListenControls clip={clip} disabled={disabled} onPlay={() => setHeard((h) => (i === 0 ? [true, h[1]] : [h[0], true]))} />
          </div>
        ))}
      </div>
      <fieldset disabled={disabled || !ready} className="m-0 mt-4 border-0 p-0">
        <legend className="text-[0.9rem] text-ink-soft">{ready ? t("Same word, or different?", "¿La misma palabra o distinta?") : t("Listen to both first.", ["Primero escucha las dos.", "Primero escuche las dos."])}</legend>
        <div className="mt-2 flex gap-2.5">
          {[true, false].map((same) => (
            <button
              key={String(same)}
              type="button"
              aria-pressed={picked === same}
              onClick={() => {
                setPicked(same);
                onChange({ kind: "discriminate", same });
              }}
              className="min-h-[48px] flex-1 rounded-[4px] border bg-card px-4"
              style={{ borderColor: picked === same ? "var(--color-ink)" : "var(--color-rule)" }}
            >
              {same ? t("Same", "La misma") : t("Different", "Distinta")}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Say it out loud: optional private recording + self-check

export function SpeakInput({
  activity,
  disabled,
  onChange,
}: {
  activity: Of<"speak">;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
}) {
  const t = useT();
  const [met, setMet] = useState<string[]>([]);
  const [said, setSaid] = useState(false);
  const [recorded, setRecorded] = useState(false);

  useEffect(() => {
    onChange(said ? { kind: "speak", met, recorded } : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [met, said, recorded]);

  return (
    <div>
      <div className="rounded-[4px] border border-rule bg-card px-5 py-5 text-center">
        {activity.recall && !said ? (
          <p className="text-ink-soft">
            {t("Say it from memory first. The model appears here once you tick «I said it out loud».", [
              "Primero dilo de memoria. El modelo aparece aquí cuando marques «Lo dije en voz alta».",
              "Primero dígalo de memoria. El modelo aparece aquí cuando marque «Lo dije en voz alta».",
            ])}
          </p>
        ) : (
          <p lang="es" className="display break-words text-[1.9rem] leading-tight sm:text-[2.3rem]">
            <RichText text={activity.text} />
          </p>
        )}
        {activity.guide && (!activity.recall || said) ? (
          <p lang="en" className="mt-2 font-mono text-[0.9rem] tracking-wide text-ink-soft">
            «{activity.guide}»
          </p>
        ) : null}
      </div>

      <Recorder disabled={disabled} onRecorded={() => setRecorded(true)} />

      <label className="mt-4 flex min-h-[44px] cursor-pointer items-center gap-3">
        <input type="checkbox" checked={said} disabled={disabled} onChange={(e) => setSaid(e.target.checked)} className="h-5 w-5 accent-[var(--color-ink)]" />
        <span>{t("I said it out loud", "Lo dije en voz alta")}</span>
      </label>

      {said ? (
        <fieldset disabled={disabled} className="m-0 mt-3 border-0 p-0">
          <legend className="text-[0.9rem] text-ink-soft">
            {t("Listen back (or think back). Tick what went well: it's only for you.", [
              "Vuelve a escucharte (o recuérdalo). Marca lo que salió bien: es solo para ti.",
              "Vuelva a escucharse (o recuérdelo). Marque lo que salió bien: es solo para usted.",
            ])}
          </legend>
          <div className="mt-2 grid gap-2">
            {activity.criteria.map((c) => (
              <label key={c.id} className="flex min-h-[44px] cursor-pointer items-start gap-3 rounded-[4px] border border-rule bg-card px-4 py-3">
                <input
                  type="checkbox"
                  className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--color-ink)]"
                  checked={met.includes(c.id)}
                  onChange={(e) => setMet((m) => (e.target.checked ? [...m, c.id] : m.filter((x) => x !== c.id)))}
                />
                <span>
                  <RichText text={c.label} />
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}
      <p className="mt-3 text-[0.85rem] text-ink-soft">
        {t("Speaking practice helps you learn. It doesn't count toward mastery yet.", "La práctica oral ayuda a aprender. Todavía no cuenta para el dominio.")}
      </p>
    </div>
  );
}

type RecorderState = "idle" | "asking" | "recording" | "ready" | "unavailable" | "denied";

/** Records in the browser only. The audio never leaves this tab and is dropped on close. */
export function Recorder({ disabled, onRecorded }: { disabled: boolean; onRecorded: () => void }) {
  const t = useT();
  const [state, setState] = useState<RecorderState>("idle");
  const [url, setUrl] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const stream = useRef<MediaStream | null>(null);
  const chunks = useRef<Blob[]>([]);
  const stopTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Checked after mounting, so the server and the first browser render agree
  // (a lesson can open straight on a speaking step).
  const [supported, setSupported] = useState(true);
  useEffect(() => {
    setSupported(typeof window.MediaRecorder === "function" && !!navigator.mediaDevices?.getUserMedia);
  }, []);

  const release = () => {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    if (stopTimer.current) clearTimeout(stopTimer.current);
  };

  useEffect(
    () => () => {
      release();
      if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
    },
    [],
  );
  useEffect(() => () => {
    if (url) URL.revokeObjectURL(url);
  }, [url]);

  const start = async () => {
    if (!supported) return setState("unavailable");
    setState("asking");
    try {
      stream.current = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      setState("denied");
      return;
    }
    chunks.current = [];
    const r = new MediaRecorder(stream.current);
    recorder.current = r;
    r.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.current.push(e.data);
    };
    r.onstop = () => {
      release();
      const blob = new Blob(chunks.current, { type: r.mimeType || "audio/webm" });
      setUrl((old) => {
        if (old) URL.revokeObjectURL(old);
        return URL.createObjectURL(blob);
      });
      setState("ready");
      onRecorded();
    };
    r.start();
    setState("recording");
    // A safety stop: short practice clips only.
    stopTimer.current = setTimeout(() => r.state !== "inactive" && r.stop(), 20_000);
  };

  const stop = () => {
    if (recorder.current && recorder.current.state !== "inactive") recorder.current.stop();
  };

  if (!supported || state === "unavailable") {
    return (
      <p className="mt-4 text-[0.9rem] text-ink-soft">
        {t("Recording isn't available in this browser. Say it out loud anyway, then check the list below.", [
          "Este navegador no permite grabar. Dilo en voz alta de todos modos y luego revisa la lista de abajo.",
          "Este navegador no permite grabar. Dígalo en voz alta de todos modos y luego revise la lista de abajo.",
        ])}
      </p>
    );
  }

  return (
    <div className="mt-4 rounded-[4px] border border-dashed border-rule px-4 py-3">
      <div className="flex flex-wrap items-center gap-3">
        {state === "recording" ? (
          <button type="button" onClick={stop} className="min-h-[44px] rounded-full border border-terracotta px-5 text-terracotta">
            ■ {t("Stop", "Parar")}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => void start()}
            disabled={disabled || state === "asking"}
            className="min-h-[44px] rounded-full border border-ink px-5 text-ink disabled:opacity-45"
          >
            {state === "ready"
              ? t("Record again", "Grabar otra vez")
              : state === "asking"
                ? t("Waiting for the microphone…", "Esperando el micrófono…")
                : t("● Record yourself (optional)", ["● Grábate (opcional)", "● Grábese (opcional)"])}
          </button>
        )}
        {state === "recording" ? <span role="status" className="text-[0.9rem] text-terracotta">{t("Recording…", "Grabando…")}</span> : null}
        {url && state === "ready" ? <audio controls src={url} className="h-10 max-w-full" aria-label={t("Your recording", ["Tu grabación", "Su grabación"])} /> : null}
      </div>
      <p className="mt-2 text-[0.82rem] text-ink-soft">
        {state === "denied"
          ? t("The microphone isn't allowed, and that's fine: say it out loud and check the list below.", [
              "El micrófono no tiene permiso, y no pasa nada: dilo en voz alta y revisa la lista de abajo.",
              "El micrófono no tiene permiso, y no pasa nada: dígalo en voz alta y revise la lista de abajo.",
            ])
          : t("Your recording stays on this device. It isn't uploaded or saved, and it's gone when you continue.", [
              "Tu grabación se queda en este dispositivo. No se sube ni se guarda, y desaparece cuando sigues.",
              "Su grabación se queda en este dispositivo. No se sube ni se guarda, y desaparece cuando sigue.",
            ])}
      </p>
    </div>
  );
}
