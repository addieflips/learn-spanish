// The lesson player (Blueprint §5; Tarjeta 02 S6). Full screen, one activity
// at a time. Every finished activity is saved on the server, so "Leave" never
// loses anything and the lesson reopens at the same activity on any device.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { LevelCheckResult } from "~/components/LevelCheckResult";
import { Blocks } from "~/components/lesson/Blocks";
import { ActivityHeading, ErrorNote, GradedView, PrimaryButton, friendlyError } from "~/components/lesson/Graded";
import { RichText } from "~/components/lesson/RichText";
import { Warmup } from "~/components/lesson/Review";
import { levelCheckFor, levelCheckFromRun } from "~/lib/curriculum/level-check";
import { STEP_NAMES } from "~/lib/curriculum/types";
import { localDate } from "~/lib/dates";
import {
  markStopOffered,
  newWordsReached,
  peekSitting,
  sessionLengthInfo,
  shouldOfferStop,
  timeUsed,
  touchSitting,
  type SessionLength,
} from "~/lib/session-length";
import { preloadAudio } from "~/lib/audio/player";
import { continueLesson, getLessonSession, getReadingVersion, restartLesson, submitLessonAnswer } from "~/server/functions";
import type { LessonSession, PublicActivity } from "~/server/lessons.server";
import type { PracticeItem } from "~/server/practice.server";

export const Route = createFileRoute("/leccion/$lessonSlug")({
  // hoy: opened from the "Today" plan on Inicio, so the end leads back to it.
  validateSearch: (search: Record<string, unknown>): { hoy?: boolean } => (search.hoy === true || search.hoy === "true" ? { hoy: true } : {}),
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

type LessonPageData = LessonSession & { warmup: PracticeItem[]; sessionLength: SessionLength };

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

function Player({ session }: { session: LessonPageData }) {
  const router = useRouter();
  const { activities, lesson } = session;
  // A fresh start opens with a short warm-up when review items are due (Blueprint §5.2 step 0).
  const [warming, setWarming] = useState(session.warmup.length > 0);
  const [index, setIndex] = useState(session.position);
  const [results, setResults] = useState<Result[]>(session.runResults);
  const [finished, setFinished] = useState(false);
  const [restarting, setRestarting] = useState(false);
  // Once the learner's time is used, or the day has brought enough new words,
  // one gentle "good place to stop" between steps (never mid-activity, never twice).
  const [stopPoint, setStopPoint] = useState<null | "time" | "words">(null);
  const activity = activities[index];
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Move focus to the new activity so keyboard and screen-reader users follow along.
  // After the warm-up, focus moves to the lesson's first step.
  const warmedUp = session.warmup.length > 0 && !warming;
  useEffect(() => {
    if (index !== session.position || finished || warmedUp) headingRef.current?.focus();
  }, [index, finished, session.position, warmedUp]);

  // Start downloading the audio of this activity and the next two, so it plays at once.
  useEffect(() => {
    preloadAudio(
      activities.slice(index, index + 3).flatMap((a) => ("listen" in a && a.listen ? [a.listen.natural] : [])),
    );
  }, [activities, index]);

  // Opening a lesson counts as studying now: it starts a sitting, or continues one.
  useEffect(() => {
    touchSitting();
  }, []);

  const goNext = useCallback(() => {
    const nextIndex = Math.min(index + 1, activities.length - 1);
    const sitting = touchSitting();
    // Not right before the wrap-up: finishing the lesson is a better place to stop.
    if (activities[nextIndex].kind !== "wrapup" && !sitting.stopOffered) {
      const reason = shouldOfferStop(sitting, session.sessionLength)
        ? "time"
        : newWordsReached(wordsFromOtherLessons(session), session.newWords.perActivity[nextIndex] ?? 0, session.sessionLength)
          ? "words"
          : null;
      if (reason) {
        markStopOffered();
        setStopPoint(reason);
      }
    }
    setIndex(nextIndex);
  }, [activities, index, session]);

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

  if (stopPoint) {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10 pt-4 sm:px-8 sm:pt-6">
        <TopBar session={session} index={index} />
        <StopPoint session={session} index={index} reason={stopPoint} onKeepGoing={() => setStopPoint(null)} />
      </div>
    );
  }

  if (warming) {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10 pt-4 sm:px-8 sm:pt-6">
        <TopBar session={session} index={0} />
        <Warmup items={session.warmup} onDone={() => setWarming(false)} />
      </div>
    );
  }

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
            submit={(answer) => submitLessonAnswer({ data: { lessonSlug: lesson.slug, activityId: activity.id, ...answer } })}
            loadReading={() => getReadingVersion({ data: { lessonSlug: lesson.slug, activityId: activity.id } })}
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

/**
 * The learner's chosen time is up (session length): a calm pause between two
 * steps. Their place is already saved, so stopping loses nothing; keeping
 * going is just as easy and isn't asked again in this sitting.
 */
function StopPoint({
  session,
  index,
  reason,
  onKeepGoing,
}: {
  session: LessonPageData;
  index: number;
  reason: "time" | "words";
  onKeepGoing: () => void;
}) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  const minutes = sessionLengthInfo(session.sessionLength).minutes;
  const saved = `Everything so far is saved: next time, this lesson opens at step ${index + 1} of ${session.activities.length}, on any device.`;
  return (
    <section className="slide-in mt-8 flex-1" aria-labelledby="stop-heading">
      <p className="eyebrow text-olive">{reason === "words" ? "Palabras nuevas" : "Tu tiempo"}</p>
      <h2 id="stop-heading" ref={headingRef} tabIndex={-1} lang="es" className="display mt-3 text-[2rem] leading-[1.05] outline-none sm:text-[2.4rem]">
        Un buen lugar para parar.
      </h2>
      <p className="mt-2 text-[1.02rem] text-ink-soft">A good place to stop.</p>
      <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-ink">
        {reason === "words"
          ? `You've met plenty of new words today. They stick better with a rest: review will bring them back in new places. ${saved}`
          : `That's about your ${minutes} minutes. ${saved}`}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          to="/"
          className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          Stop here
        </Link>
        <button
          type="button"
          onClick={onKeepGoing}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-rule px-6 py-3 text-ink transition-colors hover:border-ink-faint"
        >
          Keep going <span aria-hidden="true">→</span>
        </button>
      </div>
      <p className="mt-6 text-[0.88rem] text-ink-faint">
        Keeping going is fine too; this won't ask again this time. You can change your usual time in{" "}
        <Link to="/yo/ajustes" className="underline decoration-rule underline-offset-4 hover:text-terracotta">
          Ajustes
        </Link>
        .
      </p>
    </section>
  );
}

/** New words met today in other lessons (a lesson's own words never split it). */
function wordsFromOtherLessons(session: LessonPageData): number {
  const today = localDate();
  return (session.newWords.firstMetByDay[today] ?? 0) - (session.newWords.lessonFirstMetByDay[today] ?? 0);
}

/** All new words met today, this lesson included. */
function wordsToday(session: LessonPageData): number {
  const unseen = session.newWords.perActivity.slice(session.position).reduce((n, x) => n + x, 0);
  return (session.newWords.firstMetByDay[localDate()] ?? 0) + unseen;
}

function Finished({ session, results, onAgain, restarting }: { session: LessonPageData; results: Result[]; onAgain: () => void; restarting: boolean }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  const answered = useMemo(() => results.length, [results]);
  // When the learner's time is used, stopping becomes the main suggestion and the next lesson waits.
  const [timeIsUp, setTimeIsUp] = useState(false);
  // Or when today already brought the day's new words (Tarjeta 06 §11).
  const [enoughWords, setEnoughWords] = useState(0);
  useEffect(() => {
    setTimeIsUp(timeUsed(peekSitting(), session.sessionLength));
    const n = wordsToday(session);
    setEnoughWords(n >= sessionLengthInfo(session.sessionLength).newWords ? n : 0);
  }, [session]);
  const restNow = timeIsUp || enoughWords > 0;
  const { hoy } = Route.useSearch();
  const minutes = sessionLengthInfo(session.sessionLength).minutes;
  const check = levelCheckFor(session.lesson.id);
  const checkParts = useMemo(() => (check ? levelCheckFromRun(check, results) : null), [check, results]);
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
      {check && checkParts ? (
        <div className="mt-8">
          <LevelCheckResult level={check.level} parts={checkParts} pending={check.pending} headingId="check-result-heading" />
        </div>
      ) : null}
      {timeIsUp ? (
        <p className="mt-3 max-w-lg text-ink-soft">That's about your {minutes} minutes, so this is a good place to stop. The next lesson will be waiting.</p>
      ) : enoughWords ? (
        <p className="mt-3 max-w-lg text-ink-soft">
          That's {enoughWords} new words today. They stick better with a rest, so this is a good place to stop: review brings them back in
          new places. The next lesson will be waiting.
        </p>
      ) : null}
      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {restNow ? (
          <Link
            to="/"
            className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Done for now
          </Link>
        ) : hoy ? (
          <Link
            to="/"
            className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Back to today's plan <span aria-hidden="true">→</span>
          </Link>
        ) : null}
        {session.next ? (
          <Link
            to="/leccion/$lessonSlug"
            params={{ lessonSlug: session.next.slug }}
            className={
              restNow || hoy
                ? "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-rule px-6 py-3 text-ink transition-colors hover:border-ink-faint"
                : "letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
            }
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
      {session.next && !restNow && !hoy ? (
        <p className="mt-6 text-[0.88rem] text-ink-faint">Stopping here is fine too. Short and often beats long and rare.</p>
      ) : null}
      <p className="mt-3 text-[0.88rem] text-ink-faint">
        Want to use it?{" "}
        <Link
          to="/journal/nueva"
          search={{ prompt: `J.U${String(session.unit.number).padStart(2, "0")}` }}
          className="underline decoration-rule underline-offset-4 hover:text-terracotta"
        >
          Write about it in your journal
        </Link>
        , with an idea from this unit.
      </p>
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
