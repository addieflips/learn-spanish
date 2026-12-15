import { Link, createFileRoute } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ProgressBar } from "~/components/ProgressBar";
import { ExploreNav } from "~/components/SectionNav";
import { SessionLengthChoice } from "~/components/SessionLengthChoice";
import { TodayCard } from "~/components/TodayCard";
import { PATH_LEVELS } from "~/lib/curriculum/levels";
import { useLocalToday } from "~/lib/dates";
import { pickNextDeck } from "~/lib/next-deck";
import { sessionLengthInfo, type SessionLength } from "~/lib/session-length";
import { buildTodayPlan } from "~/lib/today-plan";
import { getHome, getNextLesson, getPlacementStatus, getTodayFacts } from "~/server/functions";
import type { NextLesson } from "~/server/lessons.server";

// Explore → Inicio (Foundation blueprint §9.2): one recommended next step and
// nothing else. No grid of decks, no review list, no dashboard. The step is
// the "Today" plan (today-plan.ts): review that's due, then the next lesson,
// then a short task that puts it to use, sized by the learner's time for
// today (session length), which sits quietly under it.
export const Route = createFileRoute("/")({
  loader: async () => {
    const [nextLesson, placement, today] = await Promise.all([getNextLesson(), getPlacementStatus(), getTodayFacts()]);
    const sessionLength = today.sessionLength;
    // While the next lesson is in Foundations and the check hasn't been
    // finished, a quiet line offers it (D3): never a second card.
    const offerCheck = !!nextLesson && nextLesson.unitLevel === "pre-a1" && placement.status !== "terminada";
    const checkInProgress = placement.inProgress;
    const base = { nextLesson, today, offerCheck, checkInProgress, sessionLength };
    if (nextLesson || today.lessonsCompleted.length) return { ...base, practice: null, review: false };
    // Every built lesson is finished: the next step is typed review of what the
    // lessons taught, or, with nothing to review, keeping words fresh in a deck.
    if (today.review.available > 0) return { ...base, practice: null, review: true };
    const home = await getHome();
    const summaries = new Map(home.summaries.map((d) => [d.slug, d]));
    const deck = pickNextDeck(home.decks, summaries, home.cardsSeen);
    const summary = summaries.get(deck.slug);
    return {
      ...base,
      review: false,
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
  const { nextLesson, today, practice, review, offerCheck, checkInProgress, sessionLength } = Route.useLoaderData();
  // The learner's own day (the server's until the browser knows it).
  const day = useLocalToday(today.serverToday);
  const plan = buildTodayPlan(today, day);
  const showPlan = plan.steps.length > 0 || plan.wordsResting !== null;
  const brandNew = today.lesson?.brandNew ?? false;
  const resuming = today.lesson?.status === "en-curso";
  const welcomeBack = plan.welcomeBack !== null;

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
            {!showPlan
              ? "Lo que sigue."
              : brandNew
                ? "Empecemos por el principio."
                : plan.current === null
                  ? "Listo por hoy."
                  : welcomeBack
                    ? "¡Qué gusto verte!"
                    : resuming
                      ? "Sigue donde te quedaste."
                      : "Tu plan de hoy."}
          </h1>
          <p className="mt-3 text-[1.02rem] text-ink-soft">
            {!showPlan
              ? "What comes next."
              : brandNew
                ? "Let's start at the beginning."
                : plan.current === null
                  ? "Ready for today."
                  : welcomeBack
                    ? "Good to see you. Today eases you back in."
                    : resuming
                    ? "Carry on where you left off."
                    : "Your plan for today."}
          </p>
          <div className="mt-8">
            {showPlan ? (
              <TodayCard plan={plan} canReview={today.review.available > 0} />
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
