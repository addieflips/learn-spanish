// Graded activities, shared by the lesson player and typed review (the
// lesson warm-up and practice rounds). The page passes in how an answer is
// saved; grading always happens on the server.
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ListenControls } from "~/components/audio/ListenControls";
import { BlockView } from "~/components/lesson/Blocks";
import { DiscriminateInput, SpeakInput, SyllablesInput } from "~/components/lesson/SoundInputs";
import { RichText, plainText } from "~/components/lesson/RichText";
import { localDate } from "~/lib/dates";
import { errorRef, isOffline } from "~/lib/errors";
import type { ActivityResponse } from "~/lib/curriculum/grade";
import type { AnswerResult, PublicActivity, ReadingVersion } from "~/server/lessons.server";
import { useT, type Es } from "~/lib/ui-language";

type T = (en: string, es: Es) => string;
const english: T = (en) => en;

export type GradedPublicActivity = Exclude<PublicActivity, { kind: "explain" } | { kind: "wrapup" }>;

/** What the activity hands to `submit`. */
export interface SubmittedAnswer {
  response: ActivityResponse;
  helpUsed: boolean;
  mode: "listen" | "read";
  audioHelp: boolean;
  responseMs: number;
  localDate: string;
}

// ---------------------------------------------------------------------------
// Saving

/** `what` names the thing that didn't save: English, or [English, Spanish] with `t` for the learner's interface. */
export function friendlyError(caught: unknown, what: string | readonly [en: string, es: Es], t: T = english) {
  console.error("[sobremesa] lesson save failed", caught);
  const ref = errorRef(caught);
  const message = caught instanceof Error ? caught.message : "";
  if (/going a little fast/.test(message)) return message;
  const [en, es] = typeof what === "string" ? [what, what] : what;
  const whatEs = t("", es);
  return isOffline()
    ? t(`${en} didn't save because you seem to be offline. Your place is kept: reconnect and try again.`, [
        `${whatEs} no se guardó porque parece que no tienes conexión. Tu lugar se mantiene: vuelve a conectarte e inténtalo otra vez.`,
        `${whatEs} no se guardó porque parece que no tiene conexión. Su lugar se mantiene: vuelva a conectarse e inténtelo otra vez.`,
      ])
    : t(`${en} didn't save. Your place is kept, so try again in a moment.`, [
        `${whatEs} no se guardó. Tu lugar se mantiene, así que inténtalo de nuevo en un momento.`,
        `${whatEs} no se guardó. Su lugar se mantiene, así que inténtelo de nuevo en un momento.`,
      ]) + (ref ? t(` (Reference ${ref})`, ` (Referencia ${ref})`) : "");
}

export function PrimaryButton({
  children,
  onClick,
  disabled,
  busy,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  busy?: boolean;
  type?: "button" | "submit";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className="letterpress inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1rem] text-paper transition-transform duration-200 hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-45 sm:w-auto"
    >
      {children}
    </button>
  );
}

export function ErrorNote({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="mt-4 rounded-[3px] border border-terracotta/50 bg-terracotta/10 px-4 py-3 text-[0.9rem] text-ink">
      {error}
    </p>
  );
}

export function ActivityHeading({ headingRef, children }: { headingRef: React.RefObject<HTMLHeadingElement | null>; children: ReactNode }) {
  return (
    <h2 id="activity-heading" ref={headingRef} tabIndex={-1} className="display mt-2 text-[1.55rem] leading-snug outline-none sm:text-[1.8rem]">
      {children}
    </h2>
  );
}

// ---------------------------------------------------------------------------
// Graded activities

export function GradedView({
  activity,
  headingRef,
  submit,
  loadReading,
  onAnswered,
  onDone,
  doneLabel,
  children,
}: {
  activity: GradedPublicActivity;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  /** Saves the answer on the server and returns the grade. */
  submit: (answer: SubmittedAnswer) => Promise<AnswerResult>;
  /** The written version of a listening activity. */
  loadReading: () => Promise<ReadingVersion>;
  onAnswered: (correct: boolean) => void;
  onDone: () => void;
  doneLabel?: string;
  /** Shown under the heading (e.g. where a review item comes from). */
  children?: ReactNode;
}) {
  const t = useT();
  const [response, setResponse] = useState<ActivityResponse | null>(null);
  const [helpUsed, setHelpUsed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnswerResult | null>(null);
  const shownAt = useRef(Date.now());
  const continueRef = useRef<HTMLButtonElement>(null);

  // Listening version: the clip is served only when reviewed audio exists.
  // The learner can switch to the written version at any time (or is offered
  // it when the audio fails); that answer is then saved as reading.
  const [reading, setReading] = useState<ReadingVersion | null>(null);
  const [readingBusy, setReadingBusy] = useState(false);
  const [audioFailed, setAudioFailed] = useState(false);
  const [plays, setPlays] = useState(0);
  const [audioHelp, setAudioHelp] = useState(false);
  const listening = !!activity.listen && !reading;
  const prompt = reading?.prompt ?? activity.prompt;
  const cue = reading ? reading.cue : activity.cue;
  const cueKind = reading ? reading.cueKind : activity.cueKind;
  const counts = reading?.counts ?? activity.counts;

  const readInstead = async () => {
    setReadingBusy(true);
    setError(null);
    try {
      setReading(await loadReading());
      headingRef.current?.focus();
    } catch (caught) {
      setError(friendlyError(caught, ["The written version", "La versión escrita"], t));
    } finally {
      setReadingBusy(false);
    }
  };

  const check = async () => {
    if (!response || busy || result) return;
    if (listening && plays === 0) {
      setError(t("Press Listen first: this one is answered from what you hear.", ["Primero pulsa Escuchar: esta se responde con lo que oyes.", "Primero pulse Escuchar: esta se responde con lo que oye."]));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const r = await submit({
        response,
        helpUsed,
        mode: listening ? "listen" : "read",
        audioHelp: listening && audioHelp,
        responseMs: Date.now() - shownAt.current,
        localDate: localDate(),
      });
      setResult(r);
      onAnswered(r.correct);
    } catch (caught) {
      setError(friendlyError(caught, ["That answer", "Esa respuesta"], t));
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (result) continueRef.current?.focus();
  }, [result]);

  return (
    <form
      className="slide-in"
      onSubmit={(e) => {
        e.preventDefault();
        if (result) onDone();
        else void check();
      }}
    >
      <ActivityHeading headingRef={headingRef}>
        <RichText text={prompt} />
      </ActivityHeading>
      {children}
      {activity.readingVersion ? (
        <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
          {t("Reading version · the audio for this step is still being checked", "Versión para leer · el audio de este paso aún se está revisando")}
        </p>
      ) : reading ? (
        <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
          {t("Reading version · saved as reading practice, not listening", "Versión para leer · se guarda como práctica de lectura, no de escucha")}
        </p>
      ) : null}
      {listening && activity.listen ? (
        <div className="mt-5 rounded-[4px] border border-rule bg-card px-4 py-4 sm:px-5">
          <ListenControls
            clip={activity.listen}
            disabled={!!result}
            onPlay={({ speed, plays: n }) => {
              setPlays(n);
              setAudioFailed(false);
              setError(null);
              if (n > 1 || speed === "lenta") setAudioHelp(true);
            }}
            onFailed={() => setAudioFailed(true)}
          />
          {!result ? (
            <p className="mt-1 text-[0.85rem] text-ink-soft">
              {t("Listening again or slowly is fine. The answer is then saved as practice with help.", [
                "Puedes volver a escuchar o escuchar despacio. La respuesta se guarda entonces como práctica con ayuda.",
                "Puede volver a escuchar o escuchar despacio. La respuesta se guarda entonces como práctica con ayuda.",
              ])}
            </p>
          ) : null}
          {!result ? (
            <button
              type="button"
              onClick={() => void readInstead()}
              disabled={readingBusy}
              className={`mt-3 text-left text-[0.88rem] underline underline-offset-4 hover:text-terracotta ${audioFailed ? "font-medium text-ink decoration-terracotta" : "text-ink-soft decoration-rule"}`}
            >
              {readingBusy
                ? t("Opening the written version…", "Abriendo la versión escrita…")
                : t("Can't listen right now? Read it instead", ["¿No puedes escuchar ahora? Léelo", "¿No puede escuchar ahora? Léalo"])}
            </button>
          ) : null}
        </div>
      ) : null}
      {activity.scene ? (
        <div className="mt-5">
          <BlockView block={activity.scene} />
        </div>
      ) : null}
      {cue && cueKind === "say" ? (
        <figure className="mt-5 rounded-[4px] border border-rule bg-card px-5 py-5 text-center">
          <p lang="en" className="display break-words text-[2rem] leading-tight tracking-wide sm:text-[2.4rem]">
            «{cue}»
          </p>
          <figcaption className="mt-1 text-[0.85rem] text-ink-soft">{t("Pronunciation guide · capitals mark the strong syllable", "Guía de pronunciación · las mayúsculas marcan la sílaba fuerte")}</figcaption>
        </figure>
      ) : cue ? (
        <p lang="es" className="display mt-5 break-words rounded-[4px] border border-rule bg-card px-5 py-6 text-center text-[2rem] leading-tight sm:text-[2.6rem]">
          <RichText text={cue} />
        </p>
      ) : null}

      <div className="mt-6">
        <AnswerInput activity={activity} disabled={!!result || busy} onChange={setResponse} onHelp={() => setHelpUsed(true)} submit={check} />
      </div>

      {result ? (
        <Feedback result={result} counts={counts} helpUsed={helpUsed || (listening && audioHelp)} selfCheck={activity.kind === "speak"} />
      ) : null}

      <div className="mt-7">
        {result ? (
          <button
            ref={continueRef}
            type="submit"
            className="letterpress inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1rem] text-paper transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
          >
            {doneLabel ?? t("Continue", ["Sigue", "Siga"])} <span aria-hidden="true">→</span>
          </button>
        ) : (
          <PrimaryButton type="submit" disabled={!response} busy={busy}>
            {busy ? t("Checking…", "Comprobando…") : t("Check", ["Comprueba", "Compruebe"])}
          </PrimaryButton>
        )}
      </div>
      <ErrorNote error={error} />
    </form>
  );
}

function Feedback({ result, counts, helpUsed, selfCheck }: { result: AnswerResult; counts: boolean; helpUsed: boolean; selfCheck?: boolean }) {
  const t = useT();
  return (
    <div
      className="slide-in mt-6 rounded-[4px] border bg-card px-5 py-4"
      style={{ borderColor: result.correct ? "var(--color-olive)" : "var(--color-terracotta)" }}
      aria-live="polite"
      role="status"
    >
      <p className="display text-[1.35rem]" style={{ color: result.correct ? "var(--color-olive)" : "var(--color-terracotta)" }}>
        {result.correct ? "¡Muy bien!" : selfCheck ? t("Good practice", "Buena práctica") : t("Not quite", "Casi")}
      </p>
      {result.transcript ? (
        <p className="mt-1.5 text-ink">
          {t("You heard:", ["Escuchaste:", "Escuchó:"])} <span lang="es" className="display-italic text-[1.15rem]">{result.transcript}</span>
        </p>
      ) : null}
      {!result.correct && !selfCheck ? (
        <p className="mt-1.5 text-ink">
          {t("The answer:", "La respuesta:")} <span lang="es" className="display-italic text-[1.15rem]">{result.expected}</span>
        </p>
      ) : null}
      {result.feedback ? (
        <p className="mt-1.5 text-ink">
          <RichText text={result.feedback} />
        </p>
      ) : null}
      <p className="mt-1.5 text-[0.95rem] text-ink-soft">
        <RichText text={result.explanation} />
      </p>
      {result.model ? (
        <div className="mt-3 border-t border-rule pt-3">
          <p className="text-[0.92rem] text-ink">
            {t("Now listen to the model and compare. One thing to fix is plenty.", [
              "Ahora escucha el modelo y compara. Con una cosa que corregir basta.",
              "Ahora escuche el modelo y compare. Con una cosa que corregir basta.",
            ])}
          </p>
          <ListenControls clip={result.model} label={t("Listen to the model", ["Escucha el modelo", "Escuche el modelo"])} />
        </div>
      ) : null}
      {result.journalEntryId ? (
        <p className="mt-3 text-[0.95rem] text-ink">
          {t("Your text is saved in your journal.", ["Tu texto está guardado en tu diario.", "Su texto está guardado en su diario."])}{" "}
          <Link
            to="/journal/$entryId"
            params={{ entryId: result.journalEntryId }}
            target="_blank"
            className="underline decoration-rule underline-offset-4 hover:text-terracotta"
          >
            {t("Open it", ["Ábrelo", "Ábralo"])}
          </Link>{" "}
          {t("any time to read it again or keep working on it.", "cuando quieras para releerlo o seguir trabajándolo.")}
        </p>
      ) : null}
      <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint">
        {result.countsTowardMastery
          ? t("Saved as evidence · mastery needs success on several different days", "Guardado como evidencia · el dominio necesita aciertos en varios días distintos")
          : !counts
            ? t("Practice · helps you learn, doesn't count toward mastery", "Práctica · ayuda a aprender, no cuenta para el dominio")
            : helpUsed
              ? t("Answered with help · saved as guided practice", "Respondida con ayuda · guardada como práctica guiada")
              : t("Saved · this comes back in review", "Guardado · esto vuelve en el repaso")}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Inputs

function AnswerInput({
  activity,
  disabled,
  onChange,
  onHelp,
  submit,
}: {
  activity: GradedPublicActivity;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
  onHelp: () => void;
  submit: () => void;
}) {
  switch (activity.kind) {
    case "choice":
      return <ChoiceInput activity={activity} disabled={disabled} onChange={onChange} submit={submit} />;
    case "type":
      return <TypeInput activity={activity} disabled={disabled} onChange={onChange} onHelp={onHelp} />;
    case "order":
      return <OrderInput activity={activity} disabled={disabled} onChange={onChange} />;
    case "spell":
      return <SpellInput activity={activity} disabled={disabled} onChange={onChange} onHelp={onHelp} />;
    case "form":
      return <FormInput activity={activity} disabled={disabled} onChange={onChange} />;
    case "syllables":
      return <SyllablesInput activity={activity} disabled={disabled} onChange={onChange} />;
    case "discriminate":
      return <DiscriminateInput activity={activity} disabled={disabled} onChange={onChange} />;
    case "speak":
      return <SpeakInput activity={activity} disabled={disabled} onChange={onChange} />;
  }
}

function ChoiceInput({
  activity,
  disabled,
  onChange,
  submit,
}: {
  activity: Extract<GradedPublicActivity, { kind: "choice" }>;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
  submit: () => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const pick = useCallback(
    (i: number) => {
      if (disabled) return;
      setPicked(i);
      onChange({ kind: "choice", choice: i });
    },
    [disabled, onChange],
  );
  // Number keys pick an option.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (disabled || e.target instanceof HTMLInputElement) return;
      const n = Number(e.key);
      if (n >= 1 && n <= activity.options.length) pick(n - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activity.options.length, disabled, pick]);
  void submit;

  if (activity.layout === "syllables") {
    return (
      <fieldset disabled={disabled} className="m-0 border-0 p-0">
        <legend className="sr-only">{plainText(activity.prompt)}</legend>
        <div lang="es" className="flex flex-wrap items-center justify-center gap-1.5 rounded-[4px] border border-rule bg-card px-3 py-5">
          {activity.options.map((option, i) => (
            <label
              key={`${i}-${option}`}
              className="display inline-flex min-h-[52px] min-w-[52px] cursor-pointer items-center justify-center rounded-[4px] border px-2.5 text-[1.9rem] leading-none has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terracotta"
              style={{
                borderColor: picked === i ? "var(--color-ink)" : "transparent",
                backgroundColor: picked === i ? "color-mix(in srgb, var(--color-marigold) 14%, var(--color-card))" : undefined,
              }}
            >
              <input type="radio" name={activity.id} className="sr-only" checked={picked === i} onChange={() => pick(i)} />
              {option}
              {i < activity.options.length - 1 ? <span aria-hidden="true" className="ml-2 text-ink-faint">·</span> : null}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  return (
    <fieldset disabled={disabled} className="m-0 border-0 p-0">
      <legend className="sr-only">{plainText(activity.prompt)}</legend>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {activity.options.map((option, i) => (
          <label
            key={option}
            className="flex min-h-[52px] cursor-pointer items-center gap-3 rounded-[4px] border bg-card px-4 py-3 transition-colors duration-200 hover:border-ink-faint has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-terracotta"
            style={{
              borderColor: picked === i ? "var(--color-ink)" : "var(--color-rule)",
              backgroundColor: picked === i ? "color-mix(in srgb, var(--color-marigold) 12%, var(--color-card))" : undefined,
            }}
          >
            <input
              type="radio"
              name={activity.id}
              className="sr-only"
              checked={picked === i}
              onChange={() => pick(i)}
            />
            <span className="font-mono text-[0.72rem] text-ink-faint" aria-hidden="true">
              {i + 1}
            </span>
            <span lang="es" className="text-[1.05rem] text-ink">
              <RichText text={option} />
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const SPECIAL = ["ñ", "á", "é", "í", "ó", "ú", "ü", "¿", "¡"];

/** Buttons that type Spanish letters a keyboard may not have. A keyboard, not a hint. */
export function SpecialKeys({ target, disabled }: { target: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>; disabled: boolean }) {
  const t = useT();
  const [upper, setUpper] = useState(false);
  const insert = (ch: string) => {
    const input = target.current;
    if (!input) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    const value = input.value.slice(0, start) + ch + input.value.slice(end);
    // Let React see the change.
    const proto = input instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
    input.setSelectionRange(start + 1, start + 1);
  };
  return (
    <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={t("Spanish letters", "Letras del español")}>
      {SPECIAL.map((ch) => {
        const letter = upper ? ch.toLocaleUpperCase("es") : ch;
        return (
          <button
            key={ch}
            type="button"
            disabled={disabled}
            onClick={() => insert(letter)}
            className="min-h-[40px] min-w-[40px] rounded-[3px] border border-rule bg-card px-2 text-[1.05rem] text-ink transition-colors hover:border-ink-faint disabled:opacity-40"
            aria-label={t(`Type ${letter}`, `Escribir ${letter}`)}
          >
            {letter}
          </button>
        );
      })}
      <button
        type="button"
        disabled={disabled}
        aria-pressed={upper}
        onClick={() => setUpper((u) => !u)}
        className="min-h-[40px] rounded-[3px] border border-rule px-2.5 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-ink-soft transition-colors hover:border-ink-faint disabled:opacity-40"
        style={{ backgroundColor: upper ? "var(--color-paper-deep)" : undefined }}
      >
        Mayús
      </button>
    </div>
  );
}

const inputClass =
  "w-full rounded-[4px] border border-rule bg-card px-4 py-3 text-[1.2rem] text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-ink-faint focus-visible:outline-2 focus-visible:outline-terracotta disabled:opacity-70";

function TypeInput({
  activity,
  disabled,
  onChange,
  onHelp,
}: {
  activity: Extract<GradedPublicActivity, { kind: "type" }>;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
  onHelp: () => void;
}) {
  const t = useT();
  const [text, setText] = useState("");
  const [hintOpen, setHintOpen] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    (activity.long ? areaRef : ref).current?.focus({ preventScroll: true });
  }, [activity.long]);
  const change = (value: string) => {
    setText(value);
    onChange(value.trim() ? { kind: "type", text: value } : null);
  };
  return (
    <div>
      {activity.model ? (
        <p className="mb-3 text-ink-soft">
          Copy this: <span lang="es" className="display text-[1.8rem] text-ink">{activity.model}</span>
        </p>
      ) : null}
      <label className="block">
        <span className="sr-only">{t("Your answer", ["Tu respuesta", "Su respuesta"])}</span>
        {activity.long ? (
          // A short text: up to 3,000 characters, or the activity's own limit (6,000 at most, CC1-7).
          <textarea
            ref={areaRef}
            lang="es"
            value={text}
            disabled={disabled}
            autoComplete="off"
            autoCapitalize="sentences"
            autoCorrect="off"
            spellCheck={false}
            rows={6}
            placeholder={activity.placeholder ?? t("your text", ["tu texto", "su texto"])}
            maxLength={activity.maxChars ?? 3000}
            onChange={(e) => change(e.target.value)}
            className={`${inputClass} resize-y leading-relaxed`}
          />
        ) : (
          <input
            ref={ref}
            lang="es"
            value={text}
            disabled={disabled}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            placeholder={activity.placeholder ?? t("your answer", ["tu respuesta", "su respuesta"])}
            maxLength={200}
            onChange={(e) => change(e.target.value)}
            className={inputClass}
          />
        )}
      </label>
      {activity.long ? <p className="mt-1 text-right text-[0.85rem] text-ink-faint">{text.trim() ? text.trim().split(/\s+/).length : 0} {t("words", "palabras")}</p> : null}
      <SpecialKeys target={activity.long ? areaRef : ref} disabled={disabled} />
      {activity.hint ? (
        <div className="mt-3">
          {hintOpen ? (
            <p className="text-[0.95rem] text-ink-soft" role="status">
              <span className="eyebrow mr-2 text-marigold">{t("Hint", "Pista")}</span>
              <RichText text={activity.hint} />
            </p>
          ) : (
            <button
              type="button"
              disabled={disabled}
              onClick={() => {
                setHintOpen(true);
                onHelp();
              }}
              className="text-[0.9rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink disabled:opacity-40"
            >
              {t("Show a hint (the answer then counts as practice)", "Ver una pista (la respuesta cuenta entonces como práctica)")}
            </button>
          )}
        </div>
      ) : null}
    </div>
  );
}

function OrderInput({
  activity,
  disabled,
  onChange,
}: {
  activity: Extract<GradedPublicActivity, { kind: "order" }>;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
}) {
  const t = useT();
  const [placed, setPlaced] = useState<string[]>([]);
  const remaining = activity.items.filter((item) => !placed.includes(item));
  const update = (next: string[]) => {
    setPlaced(next);
    onChange(next.length === activity.items.length ? { kind: "order", items: next } : null);
  };
  return (
    <div>
      <p className="eyebrow text-ink-faint" id={`${activity.id}-order`}>
        {t("Your order", ["Tu orden", "Su orden"])}
      </p>
      <ol
        aria-labelledby={`${activity.id}-order`}
        className="mt-2 flex min-h-[58px] flex-wrap gap-2 rounded-[4px] border border-dashed border-rule bg-paper-deep/40 p-2.5"
      >
        {placed.length === 0 ? <li className="self-center px-2 text-[0.9rem] text-ink-faint">{t("Tap the words below in order.", ["Toca las palabras de abajo en orden.", "Toque las palabras de abajo en orden."])}</li> : null}
        {placed.map((item, i) => (
          <li key={item}>
            <button
              type="button"
              disabled={disabled}
              onClick={() => update(placed.filter((p) => p !== item))}
              className="min-h-[44px] rounded-[3px] border border-ink/30 bg-card px-3.5 text-[1.05rem] text-ink"
              aria-label={t(`${i + 1}: ${item}. Tap to take it back.`, [`${i + 1}: ${item}. Tócala para quitarla.`, `${i + 1}: ${item}. Tóquela para quitarla.`])}
            >
              <span className="mr-1.5 font-mono text-[0.7rem] text-ink-faint">{i + 1}</span>
              <span lang="es">{item}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={t("Words to place", "Palabras para colocar")}>
        {remaining.map((item) => (
          <button
            key={item}
            type="button"
            disabled={disabled}
            onClick={() => update([...placed, item])}
            className="min-h-[44px] rounded-[3px] border border-rule bg-card px-3.5 text-[1.05rem] text-ink transition-colors hover:border-ink-faint"
          >
            <span lang="es">{item}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function SpellInput({
  activity,
  disabled,
  onChange,
  onHelp,
}: {
  activity: Extract<GradedPublicActivity, { kind: "spell" }>;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
  onHelp: () => void;
}) {
  const t = useT();
  const [word, setWord] = useState("");
  const [spelling, setSpelling] = useState("");
  const [namesOpen, setNamesOpen] = useState(false);
  const wordRef = useRef<HTMLInputElement>(null);
  const spellRef = useRef<HTMLInputElement>(null);
  const own = !activity.target;
  useEffect(() => {
    (own ? wordRef : spellRef).current?.focus({ preventScroll: true });
  }, [own]);
  const emit = (w: string, s: string) => {
    const ready = s.trim() && (!own || w.trim());
    onChange(ready ? { kind: "spell", spelling: s, ...(own ? { word: w } : {}) } : null);
  };
  return (
    <div className="space-y-4">
      {own ? (
        <label className="block">
          <span className="eyebrow text-ink-faint">Tu nombre</span>
          <input
            ref={wordRef}
            value={word}
            disabled={disabled}
            autoComplete="given-name"
            maxLength={60}
            placeholder={t("your first name", ["tu nombre", "su nombre"])}
            onChange={(e) => {
              setWord(e.target.value);
              emit(e.target.value, spelling);
            }}
            className={`${inputClass} mt-1.5`}
          />
        </label>
      ) : (
        <p className="text-ink-soft">
          {t("Spell:", ["Deletrea:", "Deletree:"])} <span lang="es" className="display text-[1.8rem] text-ink">{activity.target}</span>
        </p>
      )}
      <label className="block">
        <span className="eyebrow text-ink-faint">Se escribe…</span>
        <input
          ref={spellRef}
          lang="es"
          value={spelling}
          disabled={disabled}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={200}
          placeholder="ve chica, a, ele…"
          onChange={(e) => {
            setSpelling(e.target.value);
            emit(word, e.target.value);
          }}
          className={`${inputClass} mt-1.5`}
          aria-describedby={`${activity.id}-spell-help`}
        />
      </label>
      <p id={`${activity.id}-spell-help`} className="text-[0.88rem] text-ink-soft">
        {t("Write each letter's Spanish name, separated by commas.", [
          "Escribe el nombre de cada letra en español, separados por comas.",
          "Escriba el nombre de cada letra en español, separados por comas.",
        ])}
      </p>
      <SpecialKeys target={spellRef} disabled={disabled} />
      {namesOpen ? (
        <p lang="es" className="text-[0.9rem] leading-relaxed text-ink-soft" role="status">
          a · be · ce · de · e · efe · ge · hache · i · jota · ka · ele · eme · ene · eñe · o · pe · cu · erre · ese · te · u · uve
          (ve chica) · uve doble (doble u) · equis · ye (i griega) · zeta
        </p>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            setNamesOpen(true);
            onHelp();
          }}
          className="text-[0.9rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink disabled:opacity-40"
        >
          {t("Show the letter names (the answer then counts as practice)", "Ver los nombres de las letras (la respuesta cuenta entonces como práctica)")}
        </button>
      )}
    </div>
  );
}

function FormInput({
  activity,
  disabled,
  onChange,
}: {
  activity: Extract<GradedPublicActivity, { kind: "form" }>;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  return (
    <div className="space-y-4 rounded-[4px] border border-rule bg-card p-4 sm:p-5">
      {activity.fields.map((field, i) => (
        <label key={field.id} className="block">
          <span lang="es" className="eyebrow text-ink-faint">
            {field.label}
          </span>
          <input
            value={values[field.id] ?? ""}
            disabled={disabled}
            autoFocus={i === 0}
            maxLength={80}
            placeholder={field.placeholder}
            autoCapitalize="off"
            onChange={(e) => {
              const next = { ...values, [field.id]: e.target.value };
              setValues(next);
              const complete = activity.fields.every((f) => next[f.id]?.trim());
              onChange(complete ? { kind: "form", values: next } : null);
            }}
            className={`${inputClass} mt-1.5 bg-paper`}
          />
        </label>
      ))}
      <p className="text-[0.82rem] text-ink-faint">Only checked for capital letters; it isn't stored anywhere else.</p>
    </div>
  );
}

