import { Link, createFileRoute } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ProgressBar } from "~/components/ProgressBar";
import { ExploreNav } from "~/components/SectionNav";
import { SessionLengthChoice } from "~/components/SessionLengthChoice";
import { PATH_LEVELS } from "~/lib/curriculum/levels";
import { pickNextDeck } from "~/lib/next-deck";
import { sessionLengthInfo, type SessionLength } from "~/lib/session-length";
import { getHome, getNextLesson, getPlacementStatus, getSessionLength, hasPractice } from "~/server/functions";
import type { NextLesson } from "~/server/lessons.server";

// Explore → Inicio (Foundation blueprint §9.2): one recommended next step and
// nothing else. No grid of decks, no review list, no dashboard. The learner's
// time for today (session length) sits quietly under it and shapes it.
export const Route = createFileRoute("/")({
  loader: async () => {
    const [nextLesson, placement, sessionLength] = await Promise.all([getNextLesson(), getPlacementStatus(), getSessionLength()]);
    // While the next lesson is in Foundations and the check hasn't been
    // finished, a quiet line offers it (D3): never a second card.
    const offerCheck = !!nextLesson && nextLesson.unitLevel === "pre-a1" && placement.status !== "terminada";
    const checkInProgress = placement.inProgress;
    if (nextLesson) return { nextLesson, practice: null, review: false, offerCheck, checkInProgress, sessionLength };
    // Every built lesson is finished: the next step is typed review of what the
    // lessons taught, or, with nothing to review, keeping words fresh in a deck.
    if (await hasPractice()) return { nextLesson: null, practice: null, review: true, offerCheck: false, checkInProgress: false, sessionLength };
    const home = await getHome();
    const summaries = new Map(home.summaries.map((d) => [d.slug, d]));
    const deck = pickNextDeck(home.decks, summaries, home.cardsSeen);
    const summary = summaries.get(deck.slug);
    return {
      nextLesson: null,
      review: false,
      offerCheck: false,
      checkInProgress: false,
      sessionLength,
      practice: { slug: deck.slug, title: deck.title, english: deck.english, due: summary?.due ?? 0 },
    };
  },
  staleTime: 0,
  component: InicioPage,
  pendingComponent: InicioPending,
  errorComponent: (props) => <ErrorScreen {...props} area="inicio" />,
});

function levelLabel(id: NextLesson["unitLevel"]) {
  const level = PATH_LEVELS.find((l) => l.id === id);
  return level ? `${level.name} · ${level.code}` : "";
}

/** The shortest the rest of the lesson is likely to take ("8–10" → 8 when new; less when part-way through). */
function minutesLeft(lesson: NextLesson["lesson"]): number {
  const low = Number(/\d+/.exec(lesson.minutes)?.[0] ?? 0);
  if (lesson.status !== "en-curso" || lesson.total === 0) return low;
  return Math.max(1, Math.round((low * (lesson.total - lesson.done)) / lesson.total));
}

function NextLessonCard({ next, sessionLength }: { next: NextLesson; sessionLength: SessionLength }) {
  const inProgress = next.lesson.status === "en-curso";
  const brandNew = next.lessonsFinished === 0 && !inProgress;
  const action = inProgress ? "Continue the lesson" : brandNew ? "Start lesson 1" : "Next lesson";
  const left = minutesLeft(next.lesson);
  const today = sessionLengthInfo(sessionLength).minutes;
  // Less time than the lesson needs: do part of it today, with no pressure to finish.
  const partOnly = today + 2 < left;

  return (
    <article
      aria-labelledby="next-step-title"
      className="relative overflow-hidden rounded-[4px] border border-rule bg-card px-6 py-7 shadow-[0_30px_50px_-40px_rgba(36,28,21,0.55)] sm:px-10 sm:py-9"
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[5px] bg-olive" />
      <p className="eyebrow text-olive">
        {inProgress ? "Pick up where you left off" : "Your next lesson"} · Unidad {next.unitNumber}
      </p>
      <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
        {next.lesson.title}
      </h2>
      <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
        {brandNew
          ? "New to Spanish? Start at the very beginning: the letters, their names and spelling your name."
          : next.lesson.objective}
      </p>
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/leccion/$lessonSlug"
          params={{ lessonSlug: next.lesson.slug }}
          className="letterpress inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1.02rem] text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          {action} · {next.lesson.minutes} min
          <span aria-hidden="true">→</span>
        </Link>
        <p className="font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink-faint">
          {inProgress
            ? `${next.lesson.done} of ${next.lesson.total} steps done`
            : `Lesson ${next.lessonNumber} of ${next.lessonsInUnit}`}
        </p>
      </div>
      {partOnly ? (
        <p className="mt-5 max-w-xl text-[0.92rem] text-ink-soft">
          With {today} minutes you'll do part of it. Stop after any step: it picks up right where you left off.
        </p>
      ) : null}
    </article>
  );
}

function PracticeCard({ practice }: { practice: { slug: string; title: string; english: string; due: number } }) {
  return (
    <article
      aria-labelledby="next-step-title"
      className="relative overflow-hidden rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-10 sm:py-9"
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[5px] bg-azulejo" />
      <p className="eyebrow text-azulejo">Every lesson ready so far is finished</p>
      <h2 id="next-step-title" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
        Keep your words fresh
      </h2>
      <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
        The next unit is in preparation. Until it's ready, a short round in{" "}
        <span lang="es" className="display-italic text-ink">
          {practice.title}
        </span>{" "}
        ({practice.english.toLowerCase()}) keeps what you've learned from fading.
        {practice.due > 0 ? ` ${practice.due} ${practice.due === 1 ? "word is" : "words are"} due for review.` : ""}
      </p>
      <Link
        to="/estudiar/$deckSlug"
        params={{ deckSlug: practice.slug }}
        className="letterpress mt-7 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1.02rem] text-paper transition-transform duration-200 hover:-translate-y-0.5"
      >
        Practise {practice.title}
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

function ReviewCard({ sessionLength }: { sessionLength: SessionLength }) {
  return (
    <article
      aria-labelledby="next-step-title"
      className="relative overflow-hidden rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-10 sm:py-9"
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[5px] bg-azulejo" />
      <p className="eyebrow text-azulejo">Every lesson ready so far is finished</p>
      <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
        Repaso
      </h2>
      <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
        The next unit is in preparation. Until it's ready, a short round of typed review brings back what your lessons taught, in a new
        way each time, so it stays with you.
      </p>
      <Link
        to="/repaso"
        className="letterpress mt-7 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1.02rem] text-paper transition-transform duration-200 hover:-translate-y-0.5"
      >
        Start a review · {sessionLengthInfo(sessionLength).minutes} min
        <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

/** The check to skip Pre-A1 (D3), offered quietly under the one next step. */
function CheckOffer({ inProgress }: { inProgress: boolean }) {
  return (
    <p className="mt-5 max-w-xl text-[0.95rem] text-ink-soft">
      {inProgress ? "You started the check to skip Foundations. " : "Already read some Spanish? "}
      <Link
        to="/comprobacion"
        className="inline-flex min-h-[44px] items-center gap-1 text-ink underline decoration-rule underline-offset-4 hover:text-terracotta"
      >
        {inProgress ? "Pick it up where you left off" : "A short check (10–12 min) can start you further along"}
        <span aria-hidden="true">→</span>
      </Link>
    </p>
  );
}

function InicioPage() {
  const { nextLesson, practice, review, offerCheck, checkInProgress, sessionLength } = Route.useLoaderData();

  return (
    <main>
      <ExploreNav />
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-[-40px] h-[360px] w-[480px] text-azulejo">
          <Azulejo size={52} opacity={0.12} />
        </div>
        <div className="relative mx-auto max-w-3xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14">
          <p className="eyebrow text-terracotta">Inicio</p>
          <h1 lang="es" className="display mt-4 text-[2.6rem] leading-[0.95] sm:text-[3.4rem]">
            {nextLesson === null
              ? "Lo que sigue."
              : nextLesson.lessonsFinished === 0 && nextLesson.lesson.status === "nueva"
                ? "Empecemos por el principio."
                : "Sigue donde te quedaste."}
          </h1>
          <p className="mt-3 text-[1.02rem] text-ink-soft">
            {nextLesson === null
              ? "What comes next."
              : nextLesson.lessonsFinished === 0 && nextLesson.lesson.status === "nueva"
                ? "Let's start at the beginning."
                : "Carry on where you left off."}
          </p>
          <div className="mt-8">
            {nextLesson ? (
              <NextLessonCard next={nextLesson} sessionLength={sessionLength} />
            ) : review ? (
              <ReviewCard sessionLength={sessionLength} />
            ) : practice ? (
              <PracticeCard practice={practice} />
            ) : null}
          </div>
          <SessionLengthChoice value={sessionLength} variant="compact" />
          {offerCheck ? <CheckOffer inProgress={checkInProgress} /> : null}
        </div>
      </section>

      <section aria-labelledby="where-you-are" className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="border-t border-rule pt-7">
          <h2 id="where-you-are" className="eyebrow text-ink-faint">
            Where you are
          </h2>
          {nextLesson ? (
            <div className="mt-3">
              <p className="text-ink">
                <span className="text-ink-soft">{levelLabel(nextLesson.unitLevel)} · </span>
                <Link
                  to="/unidad/$unitSlug"
                  params={{ unitSlug: nextLesson.unitSlug }}
                  lang="es"
                  className="underline decoration-rule underline-offset-4 hover:text-terracotta"
                >
                  Unidad {nextLesson.unitNumber}: {nextLesson.unitTitle}
                </Link>
              </p>
              <div className="mt-3 flex max-w-sm items-center gap-3">
                <ProgressBar
                  total={nextLesson.lessonsInUnit}
                  filled={nextLesson.lessonsFinished}
                  partial={nextLesson.lesson.status === "en-curso" ? 1 : 0}
                  color="var(--color-olive)"
                  className="flex-1 text-ink"
                />
                <span className="shrink-0 font-mono text-[0.74rem] text-ink-faint">
                  {nextLesson.lessonsFinished} of {nextLesson.lessonsInUnit} lessons
                </span>
              </div>
            </div>
          ) : (
            <p className="mt-3 text-ink-soft">You've finished every lesson that's ready. New units arrive on Tu camino as they're built.</p>
          )}
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
            <li>
              <Link to="/camino" className="inline-flex min-h-[44px] items-center gap-1.5 text-ink-soft hover:text-terracotta">
                See the whole path <span aria-hidden="true">→</span>
              </Link>
            </li>
            {nextLesson ? (
              <li>
                <Link to="/repaso" className="inline-flex min-h-[44px] items-center gap-1.5 text-ink-soft hover:text-terracotta">
                  Review what you've learned <span aria-hidden="true">→</span>
                </Link>
              </li>
            ) : null}
            <li>
              <Link to="/vocabulario" className="inline-flex min-h-[44px] items-center gap-1.5 text-ink-soft hover:text-terracotta">
                Practise words in Vocabulario <span aria-hidden="true">→</span>
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}

function InicioPending() {
  return (
    <main aria-busy="true" aria-label="Loading your next step">
      <div className="mx-auto max-w-3xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="h-3 w-24 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-12 w-3/4 animate-pulse rounded bg-paper-deep" />
        <div className="mt-10 h-56 animate-pulse rounded-[4px] border border-rule bg-card" />
      </div>
    </main>
  );
}
