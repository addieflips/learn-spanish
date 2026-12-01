import { useMemo, useState } from "react";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { ErrorScreen } from "~/components/ErrorScreen";
import { LevelCheckResult } from "~/components/LevelCheckResult";
import { MeNav } from "~/components/SectionNav";
import { ProgressBar } from "~/components/ProgressBar";
import { accentColor } from "~/lib/accent";
import { rachaHint, rachaStatus, shiftDay, useLocalToday } from "~/lib/dates";
import { errorRef } from "~/lib/errors";
import { LEVELS } from "~/lib/levels";
import { BOX_NAMES, STRONG_MIN_RECALL_DAYS, restLabel } from "~/lib/scheduling";
import { getProgress, resetProgress } from "~/server/functions";
import type { PathUnit } from "~/server/lessons.server";

export const Route = createFileRoute("/yo/progreso")({
  loader: () => getProgress(),
  head: () => ({ meta: [{ title: "Tu progreso · Sobremesa" }] }),
  component: ProgressPage,
  pendingComponent: ProgressPending,
  errorComponent: (props) => <ErrorScreen {...props} area="progress" />,
});

// Activity grid: five shades from "none" to "busiest day".
const HEAT_COLORS = ["#e7d9c4", "#eec6b4", "#dd9376", "#c96448", "#a4381f"];
// One blue per box, light (Nuevo) to deep (Arraigado).
const BOX_COLORS = ["#cfdde6", "#a8c2d1", "#7ea5bb", "#5686a3", "#3a6d8b", "#24506b"];
const ACTIVITY_DAYS = 28;
// Spanish weekday initials, Sunday first (matches getUTCDay()).
const WEEKDAY_INITIALS = ["D", "L", "M", "X", "J", "V", "S"];

function heatLevel(reviews: number, max: number) {
  if (reviews === 0) return 0;
  const share = reviews / Math.max(max, 1);
  return share > 0.75 ? 4 : share > 0.45 ? 3 : share > 0.2 ? 2 : 1;
}

function weekdayInitial(day: string) {
  return WEEKDAY_INITIALS[new Date(`${day}T00:00:00Z`).getUTCDay()];
}

/** Four weeks ending on the learner's own today, filled from their study days. */
function buildActivity(recent: { day: string; reviews: number }[], today: string) {
  const byDay = new Map(recent.map((d) => [d.day, d.reviews]));
  return Array.from({ length: ACTIVITY_DAYS }, (_, i) => {
    const day = shiftDay(today, i - (ACTIVITY_DAYS - 1));
    return { day, reviews: byDay.get(day) ?? 0 };
  });
}

function ActivityGrid({ activity }: { activity: { day: string; reviews: number }[] }) {
  const studied = activity.filter((d) => d.reviews > 0).length;
  const max = Math.max(1, ...activity.map((d) => d.reviews));
  const total = activity.reduce((n, d) => n + d.reviews, 0);

  return (
    <figure className="m-0">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
        <h3 className="display text-[1.6rem]">Last four weeks</h3>
        <span className="eyebrow text-ink-faint">{total} answers</span>
      </figcaption>
      <p className="sr-only">
        You studied on {studied} of the last {activity.length} days, {total} answers in all.
      </p>
      <div className="mt-4 grid grid-cols-7 gap-1.5" aria-hidden="true">
        {activity.map((d, i) => (
          <div
            key={d.day}
            className="group relative aspect-square rounded-[2px]"
            style={{ backgroundColor: HEAT_COLORS[heatLevel(d.reviews, max)] }}
            title={`${d.day} — ${d.reviews} answer${d.reviews === 1 ? "" : "s"}`}
          >
            {i >= activity.length - 7 ? (
              <span className="pointer-events-none absolute -bottom-5 left-0 right-0 text-center font-mono text-[0.6rem] text-ink-faint">
                {weekdayInitial(d.day)}
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="mt-8 flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-faint">
        <span>menos</span>
        {HEAT_COLORS.map((c, i) => (
          <span
            key={c}
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: c }}
            title={i === 0 ? "no answers" : `level ${i}`}
          />
        ))}
        <span>más</span>
      </div>
    </figure>
  );
}

function BoxSpread({ stageSpread, unseen }: { stageSpread: number[]; unseen: number }) {
  const rows = [
    ...stageSpread.map((count, box) => ({
      label: BOX_NAMES[box],
      sub: box === BOX_NAMES.length - 1 ? `recalled on ${STRONG_MIN_RECALL_DAYS}+ days` : `rests ${restLabel(box)}`,
      count,
      color: BOX_COLORS[box],
    })),
    { label: "Sin ver", sub: "not yet shown", count: unseen, color: "var(--color-rule)" },
  ];
  const max = Math.max(1, ...rows.map((r) => r.count));

  return (
    <figure className="m-0">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
        <h3 className="display text-[1.6rem]">Review strength</h3>
        <span className="eyebrow text-ink-faint">cards</span>
      </figcaption>
      <ul className="mt-4 flex flex-col gap-2.5">
        {rows.map((row) => (
          <li key={row.label} className="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-3">
            <span className="text-[0.88rem] text-ink">
              {row.label}
              <span className="block font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-faint">{row.sub}</span>
            </span>
            <span className="block h-2.5 rounded-l-[1px] bg-paper-deep/60">
              <span
                className="block h-2.5 rounded-r-[4px] transition-[width] duration-700"
                style={{
                  width: `${Math.max(row.count ? 3 : 0, (row.count / max) * 100)}%`,
                  backgroundColor: row.color,
                }}
                title={`${row.count} card${row.count === 1 ? "" : "s"}`}
              />
            </span>
            <span className="text-right font-mono text-[0.85rem] text-ink-soft tabular-nums">{row.count}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[0.82rem] text-ink-soft">
        This is review strength: how firmly a card is held, and so how long it rests. It is not mastery. Cards move
        up only when they come back due; multiple choice can take a card as far as Asentado, and Arraigado needs
        recall from memory on at least {STRONG_MIN_RECALL_DAYS} different days.
      </p>
    </figure>
  );
}

function Figure({ label, value, suffix, note }: { label: string; value: number; suffix: string; note: string }) {
  return (
    <div>
      <p className="eyebrow text-ink-faint">{label}</p>
      <p className="display mt-1.5 text-[2.7rem] leading-none tabular-nums">
        {value}
        <span className="display-italic ml-1 text-[1.1rem] text-ink-faint">{suffix}</span>
      </p>
      <p className="mt-1.5 text-[0.82rem] text-ink-soft">{note}</p>
    </div>
  );
}

/** Lessons, unit by unit: how many of each unit's built lessons are finished. */
function LessonUnits({ units }: { units: PathUnit[] }) {
  const finished = units.reduce((n, u) => n + u.lessonsFinished, 0);
  const total = units.reduce((n, u) => n + u.lessonsTotal, 0);
  return (
    <section className="border-b border-rule py-10" aria-labelledby="lessons-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="lessons-heading" className="display text-[2rem]">
          Lessons
        </h2>
        <p className="eyebrow text-ink-faint">
          {finished} of {total} finished
        </p>
      </div>
      <ul className="mt-5 divide-y divide-rule border-y border-rule">
        {units.map((unit) => (
          <li key={unit.slug}>
            <Link
              to="/unidad/$unitSlug"
              params={{ unitSlug: unit.slug }}
              className="group grid grid-cols-1 items-center gap-x-6 gap-y-2 py-4 sm:grid-cols-[1fr_150px_190px]"
            >
              <div>
                <p className="eyebrow text-terracotta">Unidad {unit.number}</p>
                <h3 lang="es" className="display mt-1 text-[1.3rem] transition-colors group-hover:text-terracotta">
                  {unit.title}
                </h3>
                <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint">{unit.english}</p>
              </div>
              <ProgressBar
                total={unit.lessonsTotal}
                filled={unit.lessonsFinished}
                color="var(--color-terracotta)"
                className="text-ink"
                height={5}
              />
              <p className="text-[0.85rem] text-ink-soft sm:text-right">
                {unit.lessonsFinished} of {unit.lessonsTotal} {unit.lessonsTotal === 1 ? "lesson" : "lessons"} finished
                <span className="block text-ink-faint">
                  {unit.lessonsFinished === unit.lessonsTotal
                    ? "all done"
                    : unit.assumed
                      ? "placed out by your check"
                      : unit.started
                        ? "under way"
                        : "not started"}
                </span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-4 max-w-2xl text-[0.82rem] text-ink-soft">
        Finishing a lesson is not mastery. What counts is what you can do yourself: the answers you type in lessons,
        without hints, on different days.
      </p>
    </section>
  );
}

function EmptyState({ decks }: { decks: { slug: string; title: string; level: string; blurb: string; accent: Parameters<typeof accentColor>[0] }[] }) {
  return (
    <section className="py-14">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {decks.map((deck) => (
          <Link
            key={deck.slug}
            to="/estudiar/$deckSlug"
            params={{ deckSlug: deck.slug }}
            className="group rounded-[3px] border border-dashed border-rule px-6 py-7 transition-colors hover:border-solid"
            style={{ borderLeftColor: accentColor(deck.accent) }}
          >
            <p className="eyebrow" style={{ color: accentColor(deck.accent) }}>
              {deck.level}
            </p>
            <h3 className="display mt-3 text-[1.6rem]">{deck.title}</h3>
            <p className="mt-2 text-[0.9rem] text-ink-soft">{deck.blurb}</p>
            <p className="mt-4 text-[0.9rem] text-terracotta">
              Start this deck{" "}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </p>
          </Link>
        ))}
      </div>
      <div className="mt-10 rule-dotted h-px w-full" />
    </section>
  );
}

function ProgressPage() {
  const data = Route.useLoaderData();
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [clearing, setClearing] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);
  const accuracy = data.reviews ? Math.round((data.correct / data.reviews) * 100) : 0;
  const today = useLocalToday(data.serverToday);
  const racha = rachaStatus(data.streak, today);
  const activity = useMemo(() => buildActivity(data.streak.recent, today), [data.streak.recent, today]);
  const decksBySlug = useMemo(() => new Map(data.decks.map((d) => [d.slug, d])), [data.decks]);
  const lessonsStarted = data.lessons.units.some((u) => u.started);
  const lessonsFinished = data.lessons.units.reduce((n, u) => n + u.lessonsFinished, 0);
  const lessonsTotal = data.lessons.units.reduce((n, u) => n + u.lessonsTotal, 0);
  const practised = data.reviews > 0;
  const nothing = !practised && !lessonsStarted && data.streak.studyDays === 0;
  const answersThisWeek = activity.slice(-7).reduce((n, d) => n + d.reviews, 0);

  async function eraseEverything() {
    setClearing(true);
    setResetError(null);
    try {
      await resetProgress();
      await router.invalidate();
      setConfirming(false);
    } catch (error) {
      console.error("[sobremesa] reset failed", error);
      const ref = errorRef(error);
      setResetError(`We couldn't reset your progress, so nothing was erased. Please try again.${ref ? ` (Reference ${ref})` : ""}`);
    } finally {
      setClearing(false);
    }
  }

  return (
    <>
    <MeNav />
    <main className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
      <header className="relative overflow-hidden border-b border-rule pb-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 text-plum">
          <Azulejo size={48} opacity={0.13} />
        </div>
        <p className="eyebrow text-plum">Tu progreso</p>
        <h1 className="display mt-4 max-w-2xl text-[3rem] leading-[0.95] sm:text-[4rem]">
          {nothing ? (
            <>
              Nothing recorded
              <br />
              <span className="display-italic text-plum">yet.</span>
            </>
          ) : !practised ? (
            <>
              {lessonsFinished} {lessonsFinished === 1 ? "lesson" : "lessons"}
              <br />
              <span className="display-italic text-plum">finished.</span>
            </>
          ) : (
            <>
              {data.cardsSeen} {data.cardsSeen === 1 ? "word" : "words"}
              <br />
              <span className="display-italic text-plum">in practice.</span>
            </>
          )}
        </h1>
        <p className="mt-5 max-w-xl text-ink-soft">
          {nothing
            ? "Start a lesson or answer a handful of cards and this page fills in: lessons finished unit by unit, how firmly each word is held in review, a four-week activity grid, and the words that keep catching you out."
            : !practised
              ? "Your lessons are below, unit by unit. Word decks add review strength for vocabulary; that appears here once you practise a deck."
              : `Out of ${data.cardsTotal.toLocaleString("en-US")} cards in the collection, ${data.cardsSeen} ${data.cardsSeen === 1 ? "has" : "have"} been shown to you at least once. Deck practice builds review strength; mastery will be measured in lessons, where you type, say and use words yourself.`}
        </p>
      </header>

      {nothing ? (
        <EmptyState decks={data.starterDecks} />
      ) : (
        <>
          <section className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-rule py-9 sm:grid-cols-3 lg:grid-cols-5">
            <Figure
              label="Racha"
              value={data.streak.studyDays}
              suffix={data.streak.studyDays === 1 ? "study day" : "study days"}
              note={rachaHint(racha)}
            />
            <Figure
              label="Esta semana"
              value={racha.daysThisWeek}
              suffix="of 7 days"
              note={`${answersThisWeek} ${answersThisWeek === 1 ? "answer" : "answers"} this week`}
            />
            <Figure
              label="Lecciones"
              value={lessonsFinished}
              suffix={`/ ${lessonsTotal}`}
              note="Lessons finished so far"
            />
            {practised ? (
              <>
                <Figure label="Acierto" value={accuracy} suffix="%" note={`${data.correct} of ${data.reviews} deck answers right`} />
                <Figure
                  label="Arraigadas"
                  value={data.cardsStrong}
                  suffix={`/ ${data.cardsTotal}`}
                  note="Top review strength, not mastery"
                />
              </>
            ) : null}
          </section>

          <LessonUnits units={data.lessons.units} />

          {data.levelCheck ? (
            <div className="border-b border-rule py-10">
              <LevelCheckResult
                level={data.levelCheck.level}
                parts={data.levelCheck.parts}
                pending={data.levelCheck.pending}
                headingId="level-check-heading"
                title={`Comprobación de nivel ${data.levelCheck.level}`}
              />
              <Link
                to="/leccion/$lessonSlug"
                params={{ lessonSlug: data.levelCheck.lessonSlug }}
                className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-terracotta hover:underline"
              >
                Open the check →
              </Link>
            </div>
          ) : null}

          <section className="grid grid-cols-1 gap-x-12 gap-y-12 py-12 md:grid-cols-2">
            {practised ? (
              <BoxSpread stageSpread={data.stageSpread} unseen={data.cardsTotal - data.cardsSeen} />
            ) : (
              <div>
                <h3 className="display text-[1.6rem]">Word decks</h3>
                <p className="mt-3 max-w-md text-[0.92rem] text-ink-soft">
                  No deck practice yet. Decks are optional extra practice for vocabulary, alongside your lessons.
                </p>
                <Link to="/vocabulario" className="mt-4 inline-flex min-h-[44px] items-center gap-1.5 text-terracotta hover:underline">
                  Browse the word decks →
                </Link>
              </div>
            )}
            <ActivityGrid activity={activity} />
          </section>

          {practised ? (
          <section className="border-t border-rule pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[2rem]">Deck by deck</h2>
              <p className="eyebrow text-ink-faint">
                {data.summaries.filter((d) => d.seen > 0).length} of {data.summaries.length} decks started
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-4">
              {LEVELS.map((level, index) => {
                const rows = data.summaries.filter((summary) => decksBySlug.get(summary.slug)?.level === level.id);
                if (rows.length === 0) return null;
                const totals = rows.reduce(
                  (acc, r) => ({ cards: acc.cards + r.total, strong: acc.strong + r.strong, seen: acc.seen + r.seen, due: acc.due + r.due }),
                  { cards: 0, strong: 0, seen: 0, due: 0 },
                );
                const started = rows.filter((r) => r.seen > 0).length;
                return (
                  <details
                    key={level.id}
                    open={started > 0}
                    className="group/level rounded-[3px] border border-rule bg-card open:shadow-[0_18px_30px_-28px_rgba(36,28,21,0.5)]"
                  >
                    <summary className="grid cursor-pointer list-none grid-cols-1 items-center gap-x-6 gap-y-3 px-5 py-4 sm:grid-cols-[1fr_auto_auto] [&::-webkit-details-marker]:hidden">
                      <div>
                        <p className="eyebrow text-terracotta">Nivel {String(index + 1).padStart(2, "0")}</p>
                        <h3 className="display mt-1 text-[1.5rem]">
                          {level.id}
                          <span className="display-italic ml-2 text-[1.05rem] text-ink-faint">{level.english}</span>
                        </h3>
                      </div>
                      <div className="sm:w-[150px]">
                        <ProgressBar
                          total={totals.cards}
                          filled={totals.strong}
                          partial={totals.seen - totals.strong}
                          color="var(--color-ink)"
                          className="text-ink"
                          height={5}
                        />
                      </div>
                      <p className="text-[0.85rem] text-ink-soft sm:w-[190px] sm:text-right">
                        {totals.strong}/{totals.cards} rooted
                        <span className="block text-ink-faint">
                          {started}/{rows.length} decks started
                          {totals.due > 0 ? ` · ${totals.due} due` : ""}
                          <span aria-hidden="true" className="ml-2 inline-block transition-transform group-open/level:rotate-90">
                            ›
                          </span>
                        </span>
                      </p>
                    </summary>
                    <ul className="divide-y divide-rule border-t border-rule px-5">
                      {rows.map((summary) => {
                        const deck = decksBySlug.get(summary.slug);
                        if (!deck) return null;
                        const color = accentColor(deck.accent);
                        return (
                          <li key={summary.slug}>
                            <Link
                              to="/estudiar/$deckSlug"
                              params={{ deckSlug: summary.slug }}
                              className="group grid grid-cols-1 items-center gap-x-6 gap-y-3 py-4 sm:grid-cols-[1fr_auto_auto]"
                            >
                              <div>
                                <h4 className="display text-[1.3rem] transition-colors group-hover:text-terracotta">{deck.title}</h4>
                                <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint">{deck.english}</p>
                              </div>
                              <div className="sm:w-[150px]">
                                <ProgressBar
                                  total={summary.total}
                                  filled={summary.strong}
                                  partial={summary.seen - summary.strong}
                                  color={color}
                                  className="text-ink"
                                  height={5}
                                />
                              </div>
                              <p className="text-[0.85rem] text-ink-soft sm:w-[190px] sm:text-right">
                                {summary.strong}/{summary.total} rooted
                                {summary.due > 0 ? (
                                  <span className="block" style={{ color }}>
                                    {summary.due} due now
                                  </span>
                                ) : summary.seen === 0 ? (
                                  <span className="block text-ink-faint">not started</span>
                                ) : (
                                  <span className="block text-ink-faint">resting</span>
                                )}
                              </p>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </details>
                );
              })}
            </div>
          </section>
          ) : null}

          {data.trickiest.length > 0 ? (
            <section className="pt-14">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-4">
                <h2 className="display text-[2rem]">Words that keep escaping</h2>
                <p className="eyebrow text-ink-faint">lowest accuracy first</p>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.trickiest.map((t) => {
                  return (
                    <li
                      key={t.cardId}
                      className="rounded-[3px] border border-rule bg-card px-5 py-4"
                      style={{ borderLeft: `4px solid ${accentColor(t.accent)}` }}
                    >
                      <p lang="es" className="display text-[1.5rem]">
                        {t.es}
                      </p>
                      <p className="text-[0.9rem] text-ink-soft">{t.en}</p>
                      <p className="mt-2.5 font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-faint">
                        {Math.round(t.accuracy * 100)}% over {t.timesSeen} tries
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null}

          <section className="mt-16 mb-4 rounded-[3px] border border-rule bg-paper-deep/40 px-6 py-6">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div className="max-w-md">
                <h2 className="display text-[1.4rem]">Start over</h2>
                <p className="mt-1 text-[0.9rem] text-ink-soft">
                  Clears every answer, stage and study day for this browser (or your account, if you're signed in).
                  The cards themselves stay where they are.
                </p>
                {resetError ? (
                  <p role="alert" className="mt-3 text-[0.88rem] text-terracotta">
                    {resetError}
                  </p>
                ) : null}
              </div>
              {confirming ? (
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void eraseEverything()}
                    disabled={clearing}
                    className="rounded-full bg-terracotta px-5 py-2.5 text-paper transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    {clearing ? "Clearing…" : "Yes, erase it all"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirming(false)}
                    className="text-[0.9rem] text-ink-soft underline underline-offset-4"
                  >
                    Keep my progress
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirming(true)}
                  className="rounded-full border border-ink/25 px-5 py-2.5 text-[0.95rem] transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  Reset progress
                </button>
              )}
            </div>
          </section>
        </>
      )}
    </main>
    </>
  );
}

function ProgressPending() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-14 sm:px-8" aria-busy="true" aria-label="Loading your progress">
      <div className="h-4 w-32 animate-pulse rounded bg-paper-deep" />
      <div className="mt-6 h-28 max-w-lg animate-pulse rounded bg-paper-deep/70" />
      <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-20 animate-pulse rounded bg-paper-deep/60" />
        ))}
      </div>
    </main>
  );
}
