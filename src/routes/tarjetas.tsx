import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { ProgressBar } from "~/components/ProgressBar";
import { accentColor } from "~/lib/accent";
import { DECKS, LEVELS, TOTAL_CARDS, type Deck, type Level } from "~/lib/decks";
import { SESSION_SIZE } from "~/lib/scheduling";
import { getHome } from "~/server/functions";
import type { DeckSummary } from "~/server/progress.server";

export const Route = createFileRoute("/tarjetas")({
  loader: () => getHome(),
  head: () => ({ meta: [{ title: "Tarjetas · repaso opcional · Sobremesa" }] }),
  component: CardsPage,
});

function deckStatus(summary: DeckSummary) {
  if (summary.due > 0) return `${summary.due} waiting for review`;
  if (summary.seen > 0 && summary.fresh > 0) return `${summary.fresh} still unseen`;
  if (summary.fresh > 0) return `First session: ${Math.min(SESSION_SIZE, summary.total)} new cards`;
  return "All caught up — resting";
}

const formatCount = (n: number) => n.toLocaleString("en-US");

/** Decks shown per level before "Show all". */
const PREVIEW_COUNT = 6;

/** Lower-case and strip accents so "numeros" finds "Números". */
function fold(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

/**
 * Which deck to suggest: the one with the most overdue cards; otherwise the
 * first deck already started that still has unseen cards; otherwise the first
 * untouched deck in ladder order.
 */
function pickNextDeck(summaries: Map<string, DeckSummary>, cardsSeen: number): Deck {
  if (cardsSeen === 0) return DECKS[0];
  const withSummary = DECKS.map((deck) => ({ deck, summary: summaries.get(deck.slug) })).filter(
    (d): d is { deck: Deck; summary: DeckSummary } => d.summary !== undefined,
  );
  const mostDue = [...withSummary].sort((a, b) => b.summary.due - a.summary.due)[0];
  if (mostDue && mostDue.summary.due > 0) return mostDue.deck;
  const started = withSummary.find((d) => d.summary.seen > 0 && d.summary.fresh > 0);
  if (started) return started.deck;
  const untouched = withSummary.find((d) => d.summary.fresh > 0);
  return untouched?.deck ?? DECKS[0];
}

/** A short Spanish label for where the learner stands with a deck. */
function deckStage(summary: DeckSummary) {
  if (summary.seen === 0) return "Sin empezar";
  if (summary.due > 0) return "Para repasar";
  if (summary.fresh > 0) return "En curso";
  if (summary.mastered === summary.total) return "Dominado";
  return "Al día";
}

function DeckCard({
  deck,
  summary,
  featured = false,
  showLevel = false,
  delay = 0,
}: {
  deck: Deck;
  summary: DeckSummary;
  featured?: boolean;
  /** Show the level label (used where decks from different levels sit together). */
  showLevel?: boolean;
  delay?: number;
}) {
  const color = accentColor(deck.accent);
  const preview = deck.cards.slice(0, featured ? 5 : 3);

  return (
    <Link
      to="/estudiar/$deckSlug"
      params={{ deckSlug: deck.slug }}
      className="group rise relative flex h-full flex-col overflow-hidden rounded-[3px] border border-rule bg-card transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_40px_-32px_rgba(36,28,21,0.6)]"
      style={{ animationDelay: `${delay}ms` }}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[5px]" style={{ backgroundColor: color }} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ color }}
      >
        <Azulejo size={36} opacity={0.5} />
      </div>
      <div className={`flex flex-1 flex-col gap-3.5 pl-7 pr-6 ${featured ? "py-8" : "py-6"}`}>
        <div className="flex items-baseline justify-between gap-4">
          <span className="eyebrow" style={{ color }}>
            {featured ? "Siguiente · up next" : showLevel ? deck.level : deckStage(summary)}
          </span>
          <span className="eyebrow text-ink-faint">{summary.total} cards</span>
        </div>
        <div>
          <h3 className={`display ${featured ? "text-[2.4rem] sm:text-[3rem]" : "text-[1.6rem] leading-tight"}`}>
            {deck.title}
          </h3>
          <p className="mt-1 font-mono text-[0.74rem] uppercase tracking-[0.12em] text-ink-faint">{deck.english}</p>
        </div>
        <p className={`text-ink-soft ${featured ? "max-w-xl text-[1.02rem]" : "text-[0.9rem] leading-snug"}`}>
          {deck.blurb}
        </p>
        <p className="flex flex-wrap gap-x-2 gap-y-1 text-[0.82rem] text-ink-faint">
          {preview.map((card) => (
            <span key={card.id} className="display-italic text-[0.98rem] text-ink-soft">
              {card.es}
              <span className="not-italic"> ·</span>
            </span>
          ))}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <div className="min-w-0 flex-1">
            <ProgressBar
              total={summary.total}
              filled={summary.mastered}
              partial={summary.seen - summary.mastered}
              color={color}
              className="max-w-[220px] text-ink"
            />
            <p className="mt-2 text-[0.8rem] text-ink-soft">{deckStatus(summary)}</p>
          </div>
          <span
            aria-hidden="true"
            className="translate-x-0 text-2xl transition-transform duration-300 group-hover:translate-x-1.5"
            style={{ color }}
          >
            →
          </span>
        </div>
      </div>
    </Link>
  );
}

function LevelHeading({
  index,
  level,
  decks,
  summaries,
}: {
  index: number;
  level: (typeof LEVELS)[number];
  decks: Deck[];
  summaries: Map<string, DeckSummary>;
}) {
  const totals = decks.reduce(
    (acc, deck) => {
      const s = summaries.get(deck.slug);
      acc.cards += deck.cards.length;
      acc.mastered += s?.mastered ?? 0;
      acc.seen += s?.seen ?? 0;
      return acc;
    },
    { cards: 0, mastered: 0, seen: 0 },
  );
  return (
    <div className="grid grid-cols-1 gap-y-4 border-b border-rule pb-5 md:grid-cols-12 md:gap-x-10">
      <div className="md:col-span-7">
        <p className="eyebrow text-terracotta">Nivel {String(index + 1).padStart(2, "0")}</p>
        <h3 className="display mt-2 text-[2rem] leading-none sm:text-[2.4rem]">
          {level.id}
          <span className="display-italic ml-3 text-[1.3rem] text-ink-faint sm:text-[1.5rem]">{level.english}</span>
        </h3>
        <p className="mt-3 max-w-xl text-[0.95rem] text-ink-soft">{level.blurb}</p>
      </div>
      <div className="md:col-span-5 md:self-end">
        <div className="flex items-baseline justify-between gap-4 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">
          <span>
            {decks.length} {decks.length === 1 ? "deck" : "decks"} · {formatCount(totals.cards)} cards
          </span>
          <span className="tabular-nums text-ink-soft">
            {formatCount(totals.mastered)} mastered
          </span>
        </div>
        <ProgressBar
          total={totals.cards}
          filled={totals.mastered}
          partial={totals.seen - totals.mastered}
          color="var(--color-ink)"
          className="mt-2.5 text-ink"
          height={5}
        />
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-3.5 py-1.5 text-[0.84rem] transition-colors ${
        active
          ? "border-ink bg-ink text-paper"
          : "border-rule bg-card text-ink-soft hover:border-ink-faint hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Stat({ label, value, unit, hint }: { label: string; value: number; unit: string; hint: string }) {
  return (
    <div>
      <p className="eyebrow text-paper/55">{label}</p>
      <p className="display mt-1.5 text-[2.6rem] leading-none tabular-nums">
        {formatCount(value)}
        <span className="display-italic ml-1.5 text-[1.15rem] text-paper/50">{unit}</span>
      </p>
      <p className="mt-2 text-[0.82rem] text-paper/60">{hint}</p>
    </div>
  );
}

function CardsPage() {
  const data = Route.useLoaderData();
  const summaries = useMemo(() => new Map(data.decks.map((d) => [d.slug, d])), [data.decks]);
  const nextDeck = pickNextDeck(summaries, data.cardsSeen);
  const nextSummary = summaries.get(nextDeck.slug);
  const dueTotal = data.decks.reduce((n, d) => n + d.due, 0);
  const freshTotal = data.decks.reduce((n, d) => n + d.fresh, 0);

  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const [levelFilter, setLevelFilter] = useState<Level | "all">("all");
  const needle = fold(query.trim());
  const matches = useMemo(() => {
    if (!needle) return null;
    return DECKS.filter(
      (deck) =>
        (levelFilter === "all" || deck.level === levelFilter) &&
        (fold(deck.title).includes(needle) ||
          fold(deck.english).includes(needle) ||
          fold(deck.blurb).includes(needle) ||
          deck.cards.some((card) => fold(card.es).includes(needle) || fold(card.en).includes(needle))),
    );
  }, [needle, levelFilter]);
  const visibleLevels = LEVELS.filter((level) => levelFilter === "all" || level.id === levelFilter);

  return (
    <main>
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-12 sm:px-8 md:pt-16">
        <Link to="/repaso" className="text-[0.88rem] text-ink-soft hover:text-terracotta">
          ← Repaso
        </Link>
        <p className="eyebrow mt-6 text-terracotta">Repaso opcional</p>
        <h1 className="display mt-3 text-[2.8rem] leading-[0.95] sm:text-[3.6rem]">Tarjetas</h1>
        <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft">
          {formatCount(TOTAL_CARDS)} words and phrases in {DECKS.length} decks, for quick extra review between lessons. The
          lessons are where you learn; the cards are here when you want a few minutes of recall practice.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link
            to="/estudiar/$deckSlug"
            params={{ deckSlug: nextDeck.slug }}
            className="letterpress group inline-flex items-center gap-3 rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-300 hover:-translate-y-0.5"
          >
            <span className="text-[0.98rem]">{dueTotal > 0 ? `Repasar ${dueTotal} pendientes` : `Abrir ${nextDeck.title}`}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
          <Link to="/" className="text-[0.95rem] text-ink-soft underline decoration-rule decoration-2 underline-offset-[6px] hover:text-terracotta">
            Volver a las lecciones
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[4px] bg-ink px-6 py-7 text-paper sm:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-[300px] text-marigold">
            <Azulejo size={40} opacity={0.16} />
          </div>
          <div className="relative grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-x-8">
            <Stat
              label="Racha"
              value={data.streakDays}
              unit={data.streakDays === 1 ? "day" : "days"}
              hint={
                data.studiedToday
                  ? "Today is counted"
                  : data.streakDays > 0
                    ? "Study today to keep it"
                    : "Answer one card to begin"
              }
            />
            <Stat
              label="Para repasar"
              value={dueTotal}
              unit={dueTotal === 1 ? "card" : "cards"}
              hint={dueTotal > 0 ? "Overdue right now" : "Nothing overdue"}
            />
            <Stat
              label="Sin ver"
              value={freshTotal}
              unit={freshTotal === 1 ? "card" : "cards"}
              hint="Never shown to you yet"
            />
            <div>
              <p className="eyebrow text-paper/55">Dominadas</p>
              <p className="display mt-1.5 text-[2.6rem] leading-none tabular-nums">
                {formatCount(data.cardsMastered)}
                <span className="display-italic text-[1.4rem] text-paper/50">/{formatCount(data.cardsTotal)}</span>
              </p>
              <ProgressBar
                total={data.cardsTotal}
                filled={data.cardsMastered}
                partial={data.cardsSeen - data.cardsMastered}
                color="var(--color-marigold)"
                className="mt-3.5 max-w-[190px]"
                trackColor="rgba(244,236,224,0.16)"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="mazos" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
          <h2 className="display text-[2.4rem] sm:text-[3rem]">Los mazos</h2>
          <p className="max-w-sm text-[0.94rem] text-ink-soft">
            {DECKS.length} decks in {LEVELS.length} levels. Pick anything — the scheduler works per card, so decks can
            be studied in any order and revisited whenever.
          </p>
        </div>

        {nextSummary ? (
          <div className="mt-8">
            <DeckCard deck={nextDeck} summary={nextSummary} featured />
          </div>
        ) : null}

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter decks by level">
            <FilterChip active={levelFilter === "all"} onClick={() => setLevelFilter("all")}>
              All levels
            </FilterChip>
            {LEVELS.map((level) => (
              <FilterChip key={level.id} active={levelFilter === level.id} onClick={() => setLevelFilter(level.id)}>
                {level.id}
              </FilterChip>
            ))}
          </div>
          <label className="relative block md:w-[300px]">
            <span className="sr-only">Search decks and words</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar — a deck, a word, a topic"
              className="w-full rounded-full border border-rule bg-card py-2.5 pl-4 pr-10 text-[0.92rem] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-paper-deep hover:text-ink"
              >
                <span aria-hidden="true">×</span>
              </button>
            ) : (
              <span aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-ink-faint">
                ⌕
              </span>
            )}
          </label>
        </div>

        {matches ? (
          <div className="mt-8">
            <p className="eyebrow text-ink-faint">
              {matches.length === 0
                ? "No decks match"
                : `${matches.length} ${matches.length === 1 ? "deck matches" : "decks match"} “${query.trim()}”`}
            </p>
            {matches.length === 0 ? (
              <p className="mt-4 max-w-md text-ink-soft">
                Nothing for “{query.trim()}”. Try the English meaning, a topic like <em>comida</em>, or a shorter
                spelling without accents.
              </p>
            ) : (
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {matches.map((deck, i) => {
                  const summary = summaries.get(deck.slug);
                  return summary ? (
                    <DeckCard key={deck.slug} deck={deck} summary={summary} showLevel delay={Math.min(i, 8) * 50} />
                  ) : null;
                })}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-12 flex flex-col gap-16">
            {visibleLevels.map((level) => {
              const levelDecks = DECKS.filter((deck) => deck.level === level.id);
              if (levelDecks.length === 0) return null;
              const index = LEVELS.findIndex((l) => l.id === level.id);
              const showAll = levelFilter !== "all" || expanded.has(level.id) || levelDecks.length <= PREVIEW_COUNT;
              // In the preview, lead with decks already in progress, then ladder order.
              const ordered = showAll
                ? levelDecks
                : [...levelDecks].sort((a, b) => {
                    const sa = summaries.get(a.slug);
                    const sb = summaries.get(b.slug);
                    return (sb?.due ?? 0) - (sa?.due ?? 0) || Number((sb?.seen ?? 0) > 0) - Number((sa?.seen ?? 0) > 0);
                  });
              const shown = showAll ? ordered : ordered.slice(0, PREVIEW_COUNT);
              const hidden = levelDecks.length - shown.length;
              return (
                <div key={level.id} id={`nivel-${index + 1}`} className="scroll-mt-24">
                  <LevelHeading index={index} level={level} decks={levelDecks} summaries={summaries} />
                  <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {shown.map((deck, i) => {
                      const summary = summaries.get(deck.slug);
                      return summary ? (
                        <DeckCard key={deck.slug} deck={deck} summary={summary} delay={Math.min(i, 8) * 50} />
                      ) : null;
                    })}
                  </div>
                  {levelFilter === "all" && levelDecks.length > PREVIEW_COUNT ? (
                    <div className="mt-6 flex justify-center">
                      <button
                        type="button"
                        aria-expanded={hidden === 0}
                        onClick={() =>
                          setExpanded((prev) => {
                            const next = new Set(prev);
                            if (next.has(level.id)) next.delete(level.id);
                            else next.add(level.id);
                            return next;
                          })
                        }
                        className="group inline-flex items-center gap-2 rounded-full border border-rule bg-card px-5 py-2.5 text-[0.9rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
                      >
                        {hidden > 0
                          ? `Show all ${levelDecks.length} decks in ${level.id}`
                          : `Show fewer`}
                        <span
                          aria-hidden="true"
                          className={`transition-transform duration-300 ${hidden > 0 ? "group-hover:translate-y-0.5" : "rotate-180"}`}
                        >
                          ↓
                        </span>
                      </button>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        )}
      </section>

    </main>
  );
}
