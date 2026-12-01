// The lesson player (Blueprint §5; Tarjeta 02 S6). Full screen, one activity
// at a time. Every finished activity is saved on the server, so "Leave" never
// loses anything and the lesson reopens at the same activity on any device.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ListenControls } from "~/components/audio/ListenControls";
import { BlockView, Blocks } from "~/components/lesson/Blocks";
import { RichText, plainText } from "~/components/lesson/RichText";
import { STEP_NAMES } from "~/lib/curriculum/types";
import { localDate } from "~/lib/dates";
import { preloadAudio } from "~/lib/audio/player";
import { errorRef, isOffline } from "~/lib/errors";
import { continueLesson, getLessonSession, getReadingVersion, restartLesson, submitLessonAnswer } from "~/server/functions";
import type { AnswerResult, LessonSession, PublicActivity, ReadingVersion } from "~/server/lessons.server";
import type { ActivityResponse } from "~/lib/curriculum/grade";

export const Route = createFileRoute("/leccion/$lessonSlug")({
  loader: async ({ params }) => {
    const session = await getLessonSession({ data: { lessonSlug: params.lessonSlug } });
    if (!session) throw notFound();
    return session;
  },
  // Always fetch the saved position fresh: it may have moved on another device.
  staleTime: 0,
  gcTime: 0,
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.lesson.title} · Sobremesa` : "Lección · Sobremesa" }],
  }),
  component: LessonPage,
  pendingComponent: LessonPending,
  notFoundComponent: LessonNotFound,
  errorComponent: (props) => (
    <LessonShell>
      <ErrorScreen {...props} area="lesson" />
    </LessonShell>
  ),
});

function LessonShell({ children }: { children: ReactNode }) {
  return <main className="min-h-dvh bg-paper text-ink">{children}</main>;
}

type Graded = Exclude<PublicActivity, { kind: "explain" } | { kind: "wrapup" }>;

interface Result {
  activityId: string;
  correct: boolean;
}

function LessonPage() {
  const session = Route.useLoaderData();
  const { lessonSlug } = Route.useParams();
  return (
    <LessonShell>
      <Player key={`${lessonSlug}-${session.position}-${session.status}`} session={session} />
    </LessonShell>
  );
}

function Player({ session }: { session: LessonSession }) {
  const router = useRouter();
  const { activities, lesson } = session;
  const [index, setIndex] = useState(session.position);
  const [results, setResults] = useState<Result[]>(session.runResults);
  const [finished, setFinished] = useState(false);
  const [restarting, setRestarting] = useState(false);
  const activity = activities[index];
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the new activity so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (index !== session.position || finished) headingRef.current?.focus();
  }, [index, finished, session.position]);

  // Start downloading the audio of this activity and the next two, so it plays at once.
  useEffect(() => {
    preloadAudio(
      activities.slice(index, index + 3).flatMap((a) => ("listen" in a && a.listen ? [a.listen.natural] : [])),
    );
  }, [activities, index]);

  const goNext = useCallback(() => setIndex((i) => Math.min(i + 1, activities.length - 1)), [activities.length]);

  const doAgain = async () => {
    setRestarting(true);
    try {
      await restartLesson({ data: { lessonSlug: lesson.slug } });
    } finally {
      await router.invalidate();
      setRestarting(false);
    }
  };

  if (finished) return <Finished session={session} results={results} onAgain={doAgain} restarting={restarting} />;

  const graded = activities.filter((a) => a.kind !== "explain" && a.kind !== "wrapup").length;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10 pt-4 sm:px-8 sm:pt-6">
      <TopBar session={session} index={index} />

      {index === session.position && index > 0 && session.status === "en-curso" ? (
        <p className="slide-in mt-4 rounded-[3px] border border-rule bg-card px-4 py-2.5 text-[0.9rem] text-ink-soft" role="status">
          Welcome back. You're picking up where you left off.
        </p>
      ) : null}
      {index === 0 ? <StartNotes session={session} /> : null}

      <section className="mt-6 flex-1" aria-labelledby="activity-heading">
        <p className="eyebrow text-terracotta">{STEP_NAMES[activity.step]}</p>
        {activity.kind === "explain" ? (
          <ExplainView
            key={activity.id}
            activity={activity}
            headingRef={headingRef}
            lessonSlug={lesson.slug}
            onDone={goNext}
          />
        ) : activity.kind === "wrapup" ? (
          <WrapupView
            key={activity.id}
            activity={activity}
            headingRef={headingRef}
            lessonSlug={lesson.slug}
            results={results}
            graded={graded}
            alreadyFinished={session.status === "terminada" && index === session.position}
            onDone={() => setFinished(true)}
          />
        ) : (
          <GradedView
            key={activity.id}
            activity={activity}
            headingRef={headingRef}
            lessonSlug={lesson.slug}
            onAnswered={(correct) => setResults((r) => [...r.filter((x) => x.activityId !== activity.id), { activityId: activity.id, correct }])}
            onDone={goNext}
          />
        )}
      </section>
    </div>
  );
}

function TopBar({ session, index }: { session: LessonSession; index: number }) {
  const total = session.activities.length;
  return (
    <header className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/unidad/$unitSlug"
          params={{ unitSlug: session.unit.slug }}
          className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3.5 py-1.5 text-[0.88rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
          aria-label="Leave the lesson. Your place is saved."
        >
          <span aria-hidden="true">←</span> Leave
        </Link>
        <p className="min-w-0 truncate text-right font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint">
          Unidad {session.unit.number} · {session.lesson.id.split(".")[1].replace("L", "Lección ")}
        </p>
      </div>
      <div>
        <h1 lang="es" className="display text-[1.6rem] leading-tight sm:text-[1.9rem]">
          {session.lesson.title}
        </h1>
        <div
          className="mt-3 flex gap-1"
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index}
          aria-valuetext={`Step ${index + 1} of ${total}`}
        >
          {session.activities.map((a, i) => (
            <span
              key={a.id}
              className="h-[4px] flex-1 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: i < index ? "var(--color-olive)" : i === index ? "rgba(36,28,21,0.45)" : "rgba(36,28,21,0.12)",
              }}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

/** Gentle notes before starting: earlier lessons not finished, or a check best done tomorrow. Never a lock (M2). */
function StartNotes({ session }: { session: LessonSession }) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(localDate()), []);
  const waitForTomorrow = session.spacedAfterDay !== null && today !== null && today <= session.spacedAfterDay;
  if (!waitForTomorrow && session.unfinishedEarlier.length === 0) return null;
  return (
    <div className="mt-4 space-y-2 rounded-[3px] border border-marigold/60 bg-marigold/10 px-4 py-3 text-[0.92rem] text-ink" role="note">
      {waitForTomorrow ? (
        <p>This check works best on a different day from the lessons, so it shows what you remember. You can still do it now; it just counts for more tomorrow.</p>
      ) : null}
      {session.unfinishedEarlier.length ? (
        <p>
          This lesson builds on{" "}
          {session.unfinishedEarlier.map((l, i) => (
            <span key={l.slug}>
              {i > 0 ? ", " : ""}
              <Link to="/leccion/$lessonSlug" params={{ lessonSlug: l.slug }} className="underline decoration-rule underline-offset-4 hover:text-terracotta">
                <span lang="es">{l.title}</span>
              </Link>
            </span>
          ))}
          , which you haven't finished. Starting here is fine too.
        </p>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Saving

function friendlyError(caught: unknown, what: string) {
  console.error("[sobremesa] lesson save failed", caught);
  const ref = errorRef(caught);
  const message = caught instanceof Error ? caught.message : "";
  if (/going a little fast/.test(message)) return message;
  return isOffline()
    ? `${what} didn't save because you seem to be offline. Your place is kept: reconnect and try again.`
    : `${what} didn't save. Your place is kept, so try again in a moment.${ref ? ` (Reference ${ref})` : ""}`;
}

function PrimaryButton({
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

function ErrorNote({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <p role="alert" className="mt-4 rounded-[3px] border border-terracotta/50 bg-terracotta/10 px-4 py-3 text-[0.9rem] text-ink">
      {error}
    </p>
  );
}

function ActivityHeading({ headingRef, children }: { headingRef: React.RefObject<HTMLHeadingElement | null>; children: ReactNode }) {
  return (
    <h2 id="activity-heading" ref={headingRef} tabIndex={-1} className="display mt-2 text-[1.55rem] leading-snug outline-none sm:text-[1.8rem]">
      {children}
    </h2>
  );
}

// ---------------------------------------------------------------------------
// Explanation

function ExplainView({
  activity,
  headingRef,
  lessonSlug,
  onDone,
}: {
  activity: Extract<PublicActivity, { kind: "explain" }>;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  lessonSlug: string;
  onDone: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const next = async () => {
    setBusy(true);
    setError(null);
    try {
      await continueLesson({ data: { lessonSlug, activityId: activity.id, localDate: localDate() } });
      onDone();
    } catch (caught) {
      setError(friendlyError(caught, "Your place"));
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="slide-in">
      <ActivityHeading headingRef={headingRef}>
        <RichText text={activity.title} />
      </ActivityHeading>
      <div className="mt-5">
        <Blocks blocks={activity.blocks} />
      </div>
      <div className="mt-8">
        <PrimaryButton onClick={next} busy={busy}>
          {busy ? "Saving…" : "Continue"} <span aria-hidden="true">→</span>
        </PrimaryButton>
      </div>
      <ErrorNote error={error} />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Graded activities

function GradedView({
  activity,
  headingRef,
  lessonSlug,
  onAnswered,
  onDone,
}: {
  activity: Graded;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  lessonSlug: string;
  onAnswered: (correct: boolean) => void;
  onDone: () => void;
}) {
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
      setReading(await getReadingVersion({ data: { lessonSlug, activityId: activity.id } }));
      headingRef.current?.focus();
    } catch (caught) {
      setError(friendlyError(caught, "The written version"));
    } finally {
      setReadingBusy(false);
    }
  };

  const check = async () => {
    if (!response || busy || result) return;
    if (listening && plays === 0) {
      setError("Press Listen first: this one is answered from what you hear.");
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const r = await submitLessonAnswer({
        data: {
          lessonSlug,
          activityId: activity.id,
          response,
          helpUsed,
          mode: listening ? "listen" : "read",
          audioHelp: listening && audioHelp,
          responseMs: Date.now() - shownAt.current,
          localDate: localDate(),
        },
      });
      setResult(r);
      onAnswered(r.correct);
    } catch (caught) {
      setError(friendlyError(caught, "That answer"));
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
      {activity.readingVersion ? (
        <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
          Reading version · the audio for this step is still being checked
        </p>
      ) : reading ? (
        <p className="mt-2 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
          Reading version · saved as reading practice, not listening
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
              Listening again or slowly is fine. The answer is then saved as practice with help.
            </p>
          ) : null}
          {!result ? (
            <button
              type="button"
              onClick={() => void readInstead()}
              disabled={readingBusy}
              className={`mt-3 text-left text-[0.88rem] underline underline-offset-4 hover:text-terracotta ${audioFailed ? "font-medium text-ink decoration-terracotta" : "text-ink-soft decoration-rule"}`}
            >
              {readingBusy ? "Opening the written version…" : "Can't listen right now? Read it instead"}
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
          <figcaption className="mt-1 text-[0.85rem] text-ink-soft">Pronunciation guide · capitals mark the strong syllable</figcaption>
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
        <Feedback result={result} counts={counts} helpUsed={helpUsed || (listening && audioHelp)} />
      ) : null}

      <div className="mt-7">
        {result ? (
          <button
            ref={continueRef}
            type="submit"
            className="letterpress inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1rem] text-paper transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
          >
            Continue <span aria-hidden="true">→</span>
          </button>
        ) : (
          <PrimaryButton type="submit" disabled={!response} busy={busy}>
            {busy ? "Checking…" : "Check"}
          </PrimaryButton>
        )}
      </div>
      <ErrorNote error={error} />
    </form>
  );
}

function Feedback({ result, counts, helpUsed }: { result: AnswerResult; counts: boolean; helpUsed: boolean }) {
  return (
    <div
      className="slide-in mt-6 rounded-[4px] border bg-card px-5 py-4"
      style={{ borderColor: result.correct ? "var(--color-olive)" : "var(--color-terracotta)" }}
      aria-live="polite"
      role="status"
    >
      <p className="display text-[1.35rem]" style={{ color: result.correct ? "var(--color-olive)" : "var(--color-terracotta)" }}>
        {result.correct ? "¡Muy bien!" : "Not quite"}
      </p>
      {result.transcript ? (
        <p className="mt-1.5 text-ink">
          You heard: <span lang="es" className="display-italic text-[1.15rem]">{result.transcript}</span>
        </p>
      ) : null}
      {!result.correct ? (
        <p className="mt-1.5 text-ink">
          The answer: <span lang="es" className="display-italic text-[1.15rem]">{result.expected}</span>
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
      <p className="mt-3 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint">
        {result.countsTowardMastery
          ? "Saved as evidence · mastery needs success on several different days"
          : !counts
            ? "Practice · helps you learn, doesn't count toward mastery"
            : helpUsed
              ? "Answered with help · saved as guided practice"
              : "Saved · this comes back in review"}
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
  activity: Graded;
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
  }
}

function ChoiceInput({
  activity,
  disabled,
  onChange,
  submit,
}: {
  activity: Extract<Graded, { kind: "choice" }>;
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
function SpecialKeys({ target, disabled }: { target: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>; disabled: boolean }) {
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
    <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Spanish letters">
      {SPECIAL.map((ch) => {
        const letter = upper ? ch.toLocaleUpperCase("es") : ch;
        return (
          <button
            key={ch}
            type="button"
            disabled={disabled}
            onClick={() => insert(letter)}
            className="min-h-[40px] min-w-[40px] rounded-[3px] border border-rule bg-card px-2 text-[1.05rem] text-ink transition-colors hover:border-ink-faint disabled:opacity-40"
            aria-label={`Type ${letter}`}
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
  activity: Extract<Graded, { kind: "type" }>;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
  onHelp: () => void;
}) {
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
        <span className="sr-only">Your answer</span>
        {activity.long ? (
          // A short text: several sentences, up to 600 characters.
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
            placeholder={activity.placeholder ?? "your text"}
            maxLength={600}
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
            placeholder={activity.placeholder ?? "your answer"}
            maxLength={200}
            onChange={(e) => change(e.target.value)}
            className={inputClass}
          />
        )}
      </label>
      {activity.long ? <p className="mt-1 text-right text-[0.85rem] text-ink-faint">{text.trim() ? text.trim().split(/\s+/).length : 0} words</p> : null}
      <SpecialKeys target={activity.long ? areaRef : ref} disabled={disabled} />
      {activity.hint ? (
        <div className="mt-3">
          {hintOpen ? (
            <p className="text-[0.95rem] text-ink-soft" role="status">
              <span className="eyebrow mr-2 text-marigold">Hint</span>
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
              Show a hint (the answer then counts as practice)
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
  activity: Extract<Graded, { kind: "order" }>;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
}) {
  const [placed, setPlaced] = useState<string[]>([]);
  const remaining = activity.items.filter((item) => !placed.includes(item));
  const update = (next: string[]) => {
    setPlaced(next);
    onChange(next.length === activity.items.length ? { kind: "order", items: next } : null);
  };
  return (
    <div>
      <p className="eyebrow text-ink-faint" id={`${activity.id}-order`}>
        Your order
      </p>
      <ol
        aria-labelledby={`${activity.id}-order`}
        className="mt-2 flex min-h-[58px] flex-wrap gap-2 rounded-[4px] border border-dashed border-rule bg-paper-deep/40 p-2.5"
      >
        {placed.length === 0 ? <li className="self-center px-2 text-[0.9rem] text-ink-faint">Tap the words below in order.</li> : null}
        {placed.map((item, i) => (
          <li key={item}>
            <button
              type="button"
              disabled={disabled}
              onClick={() => update(placed.filter((p) => p !== item))}
              className="min-h-[44px] rounded-[3px] border border-ink/30 bg-card px-3.5 text-[1.05rem] text-ink"
              aria-label={`${i + 1}: ${item}. Tap to take it back.`}
            >
              <span className="mr-1.5 font-mono text-[0.7rem] text-ink-faint">{i + 1}</span>
              <span lang="es">{item}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Words to place">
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
  activity: Extract<Graded, { kind: "spell" }>;
  disabled: boolean;
  onChange: (r: ActivityResponse | null) => void;
  onHelp: () => void;
}) {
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
            placeholder="your first name"
            onChange={(e) => {
              setWord(e.target.value);
              emit(e.target.value, spelling);
            }}
            className={`${inputClass} mt-1.5`}
          />
        </label>
      ) : (
        <p className="text-ink-soft">
          Spell: <span lang="es" className="display text-[1.8rem] text-ink">{activity.target}</span>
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
        Write each letter's Spanish name, separated by commas.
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
          Show the letter names (the answer then counts as practice)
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
  activity: Extract<Graded, { kind: "form" }>;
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

// ---------------------------------------------------------------------------
// Wrap-up and finish

function WrapupView({
  activity,
  headingRef,
  lessonSlug,
  results,
  graded,
  alreadyFinished,
  onDone,
}: {
  activity: Extract<PublicActivity, { kind: "wrapup" }>;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  lessonSlug: string;
  results: Result[];
  graded: number;
  alreadyFinished: boolean;
  onDone: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const finish = async () => {
    setBusy(true);
    setError(null);
    try {
      await continueLesson({ data: { lessonSlug, activityId: activity.id, localDate: localDate() } });
      onDone();
    } catch (caught) {
      setError(friendlyError(caught, "Finishing the lesson"));
    } finally {
      setBusy(false);
    }
  };
  const right = results.filter((r) => r.correct).length;
  return (
    <div className="slide-in">
      <ActivityHeading headingRef={headingRef}>Lo que aprendiste</ActivityHeading>
      <ul className="mt-5 space-y-2.5">
        {activity.learned.map((line) => (
          <li key={line} className="flex gap-3 text-[1.05rem] leading-relaxed">
            <span aria-hidden="true" className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-olive" />
            <RichText text={line} />
          </li>
        ))}
      </ul>
      <h3 className="eyebrow mt-8 text-ink-faint">Lo que vuelve</h3>
      <ul className="mt-3 space-y-2">
        {activity.comesBack.map((line) => (
          <li key={line} className="text-[0.98rem] text-ink-soft">
            <RichText text={line} />
          </li>
        ))}
      </ul>
      {results.length > 0 ? (
        <p className="mt-6 text-[0.95rem] text-ink-soft">
          You answered {results.length} of {graded} questions this time{right ? `, ${right} on the first try` : ""}. Every answer is saved, and the
          ones that need more practice come back.
        </p>
      ) : null}
      <div className="mt-8">
        <PrimaryButton onClick={alreadyFinished ? onDone : finish} busy={busy}>
          {busy ? "Saving…" : "Finish the lesson"}
        </PrimaryButton>
      </div>
      <ErrorNote error={error} />
    </div>
  );
}

function Finished({ session, results, onAgain, restarting }: { session: LessonSession; results: Result[]; onAgain: () => void; restarting: boolean }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  const answered = useMemo(() => results.length, [results]);
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-5 py-16 sm:px-8">
      <p className="eyebrow pop text-olive">Lección terminada</p>
      <h1 ref={headingRef} tabIndex={-1} lang="es" className="display pop mt-4 text-[2.6rem] leading-[1] outline-none sm:text-[3.2rem]">
        {session.lesson.title}
      </h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        {answered ? "Saved. " : ""}Finishing a lesson isn't the same as mastering it: what you learned here comes back on other days, and
        that's what makes it stick.
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {session.next ? (
          <Link
            to="/leccion/$lessonSlug"
            params={{ lessonSlug: session.next.slug }}
            className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Next: <span lang="es">{session.next.title}</span> <span aria-hidden="true">→</span>
          </Link>
        ) : null}
        <Link
          to="/unidad/$unitSlug"
          params={{ unitSlug: session.unit.slug }}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
        >
          Back to Unidad {session.unit.number}
        </Link>
        <button
          type="button"
          onClick={onAgain}
          disabled={restarting}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full px-4 py-3 text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink disabled:opacity-50"
        >
          {restarting ? "Starting…" : "Do this lesson again"}
        </button>
      </div>
      {session.next ? (
        <p className="mt-6 text-[0.88rem] text-ink-faint">Stopping here is fine too. Short and often beats long and rare.</p>
      ) : null}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Loading and not found

function LessonPending() {
  return (
    <LessonShell>
      <div className="mx-auto w-full max-w-2xl px-4 pt-4 sm:px-8 sm:pt-6" aria-busy="true" aria-label="Opening your lesson">
        <div className="flex justify-between">
          <div className="h-8 w-20 animate-pulse rounded-full bg-paper-deep" />
          <div className="h-4 w-32 animate-pulse rounded bg-paper-deep" />
        </div>
        <div className="mt-4 h-8 w-3/4 animate-pulse rounded bg-paper-deep" />
        <div className="mt-3 flex gap-1">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className="h-[4px] flex-1 rounded-full bg-paper-deep" />
          ))}
        </div>
        <div className="mt-8 h-6 w-2/3 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-[220px] animate-pulse rounded-[4px] border border-rule bg-card" />
      </div>
    </LessonShell>
  );
}

function LessonNotFound() {
  return (
    <LessonShell>
      <div className="mx-auto max-w-xl px-5 py-28 text-center sm:px-8">
        <p className="eyebrow text-terracotta">Lección no encontrada</p>
        <h1 className="display mt-4 text-[2.6rem]">No lesson at this address</h1>
        <p className="mt-4 text-ink-soft">The link may be out of date. The lessons are listed on the unit page.</p>
        <Link
          to="/unidad/$unitSlug"
          params={{ unitSlug: "u01" }}
          className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          Go to Unidad 1
        </Link>
      </div>
    </LessonShell>
  );
}
