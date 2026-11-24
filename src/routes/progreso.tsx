import { useState } from "react";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { Pips } from "~/components/Pips";
import { ProgressBar } from "~/components/ProgressBar";
import { accentColor } from "~/lib/accent";
import { CARDS_BY_ID, DECKS, DECKS_BY_SLUG, LEVELS } from "~/lib/decks";
import { BOX_NAMES, restLabel } from "~/lib/scheduling";
import { getProgress, resetProgress } from "~/server/functions";

export const Route = createFileRoute("/progreso")({
  loader: () => getProgress(),
  head: () => ({ meta: [{ title: "Tu progreso · Sobremesa" }] }),
  component: ProgressPage,
});

// Activity grid: five shades from "none" to "busiest day".
const HEAT_COLORS = ["#e7d9c4", "#eec6b4", "#dd9376", "#c96448", "#a4381f"];
// One blue per box, light (Nuevo) to deep (Dominado).
const BOX_COLORS = ["#cfdde6", "#a8c2d1", "#7ea5bb", "#5686a3", "#3a6d8b", "#24506b"];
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

function ActivityGrid({ activity }: { activity: { day: string; reviews: number }[] }) {
  const max = Math.max(1, ...activity.map((d) => d.reviews));
  const total = activity.reduce((n, d) => n + d.reviews, 0);

  return (
    <figure className="m-0">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
        <h3 className="display text-[1.6rem]">Last four weeks</h3>
        <span className="eyebrow text-ink-faint">{total} reviews</span>
      </figcaption>
      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {activity.map((d, i) => (
          <div
            key={d.day}
            className="group relative aspect-square rounded-[2px]"
            style={{ backgroundColor: HEAT_COLORS[heatLevel(d.reviews, max)] }}
            title={`${d.day} — ${d.reviews} review${d.reviews === 1 ? "" : "s"}`}
          >
            {i >= activity.length - 7 ? (
              <span className="pointer-events-none absolute -bottom-5 left-0 right-0 text-center font-mono text-[0.6rem] text-ink-faint">
                {weekdayInitial(d.day)}
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center gap-2 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-ink-faint">
        <span>menos</span>
        {HEAT_COLORS.map((c, i) => (
          <span
            key={c}
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ backgroundColor: c }}
            title={i === 0 ? "no reviews" : `level ${i}`}
          />
        ))}
        <span>más</span>
      </div>
    </figure>
  );
}

function BoxSpread({ boxSpread, unseen }: { boxSpread: number[]; unseen: number }) {
  const rows = [
    ...boxSpread.map((count, box) => ({
      label: BOX_NAMES[box],
      sub: `rests ${restLabel(box)}`,
      count,
      color: BOX_COLORS[box],
    })),
    { label: "Sin ver", sub: "not yet shown", count: unseen, color: "var(--color-rule)" },
  ];
  const max = Math.max(1, ...rows.map((r) => r.count));

  return (
    <figure className="m-0">
      <figcaption className="flex items-baseline justify-between gap-4 border-b border-rule pb-3">
        <h3 className="display text-[1.6rem]">Where your cards sit</h3>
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

function EmptyState() {
  return (
    <section className="py-14">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {DECKS.slice(0, 3).map((deck) => (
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
  const accuracy = data.reviews ? Math.round((data.correct / data.reviews) * 100) : 0;

  async function eraseEverything() {
    setClearing(true);
    try {
      await resetProgress();
      await router.invalidate();
      setConfirming(false);
    } finally {
      setClearing(false);
    }
  }

  return (
    <main className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
      <header className="relative overflow-hidden border-b border-rule pb-10">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 text-plum">
          <Azulejo size={48} opacity={0.13} />
        </div>
        <p className="eyebrow text-plum">Tu progreso</p>
        <h1 className="display mt-4 max-w-2xl text-[3rem] leading-[0.95] sm:text-[4rem]">
          {data.reviews === 0 ? (
            <>
              Nothing recorded
              <br />
              <span className="display-italic text-plum">yet.</span>
            </>
          ) : (
            <>
              {data.cardsMastered} words
              <br />
              <span className="display-italic text-plum">have stuck.</span>
            </>
          )}
        </h1>
        <p className="mt-5 max-w-xl text-ink-soft">
          {data.reviews === 0
            ? "Answer a handful of cards and this page fills in: mastery levels, accuracy, a four-week activity grid, and the words that keep catching you out."
            : `Out of ${data.cardsTotal} cards in the collection, ${data.cardsSeen} have been shown to you at least once. Everything here is kept for this browser only.`}
        </p>
      </header>

      {data.reviews === 0 ? (
        <EmptyState />
      ) : (
        <>
          <section className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-rule py-9 sm:grid-cols-4">
            <Figure
              label="Racha actual"
              value={data.streakDays}
              suffix={data.streakDays === 1 ? "day" : "days"}
              note={`Best run: ${data.longestStreakDays}`}
            />
            <Figure
              label="Respuestas"
              value={data.reviews}
              suffix="reviews"
              note={`Across ${data.activeDays} ${data.activeDays === 1 ? "day" : "days"}`}
            />
            <Figure label="Acierto" value={accuracy} suffix="%" note={`${data.correct} of ${data.reviews} right`} />
            <Figure
              label="Dominadas"
              value={data.cardsMastered}
              suffix={`/ ${data.cardsTotal}`}
              note={`${data.cardsSeen} seen at least once`}
            />
          </section>

          <section className="grid grid-cols-1 gap-x-12 gap-y-12 py-12 md:grid-cols-2">
            <BoxSpread boxSpread={data.boxSpread} unseen={data.cardsTotal - data.cardsSeen} />
            <ActivityGrid activity={data.activity} />
          </section>

          <section className="border-t border-rule pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[2rem]">Deck by deck</h2>
              <p className="eyebrow text-ink-faint">
                {data.decks.filter((d) => d.seen > 0).length} of {data.decks.length} decks started
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-4">
              {LEVELS.map((level, index) => {
                const rows = data.decks.filter((summary) => DECKS_BY_SLUG.get(summary.slug)?.level === level.id);
                if (rows.length === 0) return null;
                const totals = rows.reduce(
                  (acc, r) => ({ cards: acc.cards + r.total, mastered: acc.mastered + r.mastered, seen: acc.seen + r.seen, due: acc.due + r.due }),
                  { cards: 0, mastered: 0, seen: 0, due: 0 },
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
                          filled={totals.mastered}
                          partial={totals.seen - totals.mastered}
                          color="var(--color-ink)"
                          className="text-ink"
                          height={5}
                        />
                      </div>
                      <p className="text-[0.85rem] text-ink-soft sm:w-[190px] sm:text-right">
                        {totals.mastered}/{totals.cards} mastered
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
                        const deck = DECKS_BY_SLUG.get(summary.slug);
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
                                  filled={summary.mastered}
                                  partial={summary.seen - summary.mastered}
                                  color={color}
                                  className="text-ink"
                                  height={5}
                                />
                              </div>
                              <p className="text-[0.85rem] text-ink-soft sm:w-[190px] sm:text-right">
                                {summary.mastered}/{summary.total} mastered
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

          {data.trickiest.length > 0 ? (
            <section className="pt-14">
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-4">
                <h2 className="display text-[2rem]">Words that keep escaping</h2>
                <p className="eyebrow text-ink-faint">lowest accuracy first</p>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {data.trickiest.map((t) => {
                  const card = CARDS_BY_ID.get(t.cardId);
                  const deck = DECKS_BY_SLUG.get(t.deckSlug);
                  if (!card || !deck) return null;
                  return (
                    <li
                      key={t.cardId}
                      className="rounded-[3px] border border-rule bg-card px-5 py-4"
                      style={{ borderLeft: `4px solid ${accentColor(deck.accent)}` }}
                    >
                      <p className="display text-[1.5rem]">{card.es}</p>
                      <p className="text-[0.9rem] text-ink-soft">{card.en}</p>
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
                  Clears every review, box, and streak for this browser. The cards themselves stay where they are.
                </p>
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
  );
}
