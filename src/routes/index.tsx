import { useEffect, useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ProgressBar } from "~/components/ProgressBar";
import { accentColor } from "~/lib/accent";
import { rachaHint, rachaStatus, useLocalToday } from "~/lib/dates";
import { LEVELS, type Level } from "~/lib/levels";
import { SESSION_SIZE } from "~/lib/scheduling";
import type { DeckInfo } from "~/server/catalog.server";
import { getHome, getNextLesson, searchDecks } from "~/server/functions";
import type { NextLesson } from "~/server/lessons.server";
import type { DeckSummary } from "~/server/progress.server";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [home, nextLesson] = await Promise.all([getHome(), getNextLesson()]);
    return { ...home, nextLesson };
  },
  component: HomePage,
  pendingComponent: HomePending,
  errorComponent: (props) => <ErrorScreen {...props} area="home" />,
});

const HERO_CARDS = [
  { es: "el mercado", en: "market", rotate: -7, x: 0, y: 0, accent: "var(--color-clay)" },
  { es: "tengo hambre", en: "I'm hungry", rotate: 4, x: 34, y: 58, accent: "var(--color-marigold)" },
  { es: "la sobremesa", en: "table talk", rotate: -2, x: 12, y: 122, accent: "var(--color-azulejo)" },
];

const HOW_IT_WORKS = [
  {
    n: "01",
    title: "See the word, guess out loud",
    body: "Cards open in Spanish. Say your answer before you turn it over — recall is what builds the memory, not recognition.",
  },
  {
    n: "02",
    title: "Grade yourself honestly",
    body: "Missed, got it, or easy decides when the card comes back: ten minutes, a few days, or weeks later. Cards only move up when they come back due, and multiple choice is practice, not proof. Deck study builds review strength; it never counts as mastery on its own.",
  },
  {
    n: "03",
    title: "Let the weak cards pile up front",
    body: "Every session leads with whatever is overdue, then tops up with new material. Nothing you already know wastes your time.",
  },
];

function deckStatus(summary: DeckSummary) {
  if (summary.due > 0) return `${summary.due} waiting for review`;
  if (summary.seen > 0 && summary.fresh > 0) return `${summary.fresh} still unseen`;
  if (summary.fresh > 0) return `First session: ${Math.min(SESSION_SIZE, summary.total)} new cards`;
  return "All caught up — resting";
}

const formatCount = (n: number) => n.toLocaleString("en-US");

/** Decks shown per level before "Show all". */
const PREVIEW_COUNT = 6;

/**
 * Which deck to suggest: the one with the most overdue cards; otherwise the
 * first deck already started that still has unseen cards; otherwise the first
 * untouched deck in ladder order.
 */
function pickNextDeck(decks: DeckInfo[], summaries: Map<string, DeckSummary>, cardsSeen: number): DeckInfo {
  if (cardsSeen === 0) return decks[0];
  const withSummary = decks.map((deck) => ({ deck, summary: summaries.get(deck.slug) })).filter(
    (d): d is { deck: DeckInfo; summary: DeckSummary } => d.summary !== undefined,
  );
  const mostDue = [...withSummary].sort((a, b) => b.summary.due - a.summary.due)[0];
  if (mostDue && mostDue.summary.due > 0) return mostDue.deck;
  const started = withSummary.find((d) => d.summary.seen > 0 && d.summary.fresh > 0);
  if (started) return started.deck;
  const untouched = withSummary.find((d) => d.summary.fresh > 0);
  return untouched?.deck ?? decks[0];
}

/** A short Spanish label for where the learner stands with a deck. */
function deckStage(summary: DeckSummary) {
  if (summary.seen === 0) return "Sin empezar";
  if (summary.due > 0) return "Para repasar";
  if (summary.fresh > 0) return "En curso";
  if (summary.strong === summary.total) return "Arraigado";
  return "Al día";
}

function DeckCard({
  deck,
  summary,
  featured = false,
  showLevel = false,
  delay = 0,
}: {
  deck: DeckInfo;
  summary: DeckSummary;
  featured?: boolean;
  /** Show the level label (used where decks from different levels sit together). */
  showLevel?: boolean;
  delay?: number;
}) {
  const color = accentColor(deck.accent);
  const preview = deck.preview.slice(0, featured ? 5 : 3);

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
          {preview.map((word, i) => (
            <span key={`${word}-${i}`} lang="es" className="display-italic text-[0.98rem] text-ink-soft">
              {word}
              <span className="not-italic"> ·</span>
            </span>
          ))}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <div className="min-w-0 flex-1">
            <ProgressBar
              total={summary.total}
              filled={summary.strong}
              partial={summary.seen - summary.strong}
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
  decks: DeckInfo[];
  summaries: Map<string, DeckSummary>;
}) {
  const totals = decks.reduce(
    (acc, deck) => {
      const s = summaries.get(deck.slug);
      acc.cards += deck.total;
      acc.strong += s?.strong ?? 0;
      acc.seen += s?.seen ?? 0;
      return acc;
    },
    { cards: 0, strong: 0, seen: 0 },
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
            {formatCount(totals.strong)} rooted
          </span>
        </div>
        <ProgressBar
          total={totals.cards}
          filled={totals.strong}
          partial={totals.seen - totals.strong}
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

/** The lesson path's one next step (Blueprint §4.4). Decks stay available below. */
function LessonInvite({ next }: { next: NextLesson }) {
  const started = next.lessonsFinished > 0 || next.lesson.status === "en-curso";
  return (
    <section className="mx-auto mb-10 max-w-6xl px-5 sm:px-8" aria-labelledby="lesson-invite">
      <div className="flex flex-col gap-5 rounded-[4px] border border-rule bg-card px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div className="min-w-0">
          <p id="lesson-invite" className="eyebrow text-olive">
            Lecciones · Unidad {next.unitNumber}, <span lang="es">{next.unitTitle}</span>
          </p>
          <h2 lang="es" className="display mt-2 text-[1.7rem] leading-tight sm:text-[2rem]">
            {next.lesson.title}
          </h2>
          <p className="mt-1.5 text-[0.95rem] text-ink-soft">
            {started
              ? `Lesson ${next.lessonNumber} of ${next.lessonsInUnit} · ${next.lessonsFinished} finished`
              : "New to Spanish? Start at the very beginning: the letters, their names and spelling your name."}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:items-end">
          <Link
            to="/leccion/$lessonSlug"
            params={{ lessonSlug: next.lesson.slug }}
            className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            {next.lesson.status === "en-curso" ? "Continue the lesson" : started ? "Next lesson" : "Start lesson 1"} · {next.lesson.minutes} min
            <span aria-hidden="true">→</span>
          </Link>
          <Link
            to="/unidad/$unitSlug"
            params={{ unitSlug: next.unitSlug }}
            className="text-center text-[0.88rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-terracotta"
          >
            All lessons in this unit
          </Link>
        </div>
      </div>
    </section>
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

function HomePage() {
  const data = Route.useLoaderData();
  const summaries = useMemo(() => new Map(data.summaries.map((d) => [d.slug, d])), [data.summaries]);
  const decksBySlug = useMemo(() => new Map(data.decks.map((d) => [d.slug, d])), [data.decks]);
  const nextDeck = pickNextDeck(data.decks, summaries, data.cardsSeen);
  const nextSummary = summaries.get(nextDeck.slug);
  const dueTotal = data.summaries.reduce((n, d) => n + d.due, 0);
  const freshTotal = data.summaries.reduce((n, d) => n + d.fresh, 0);
  const today = useLocalToday(data.serverToday);
  const racha = rachaStatus(data.streak, today);

  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());
  const [levelFilter, setLevelFilter] = useState<Level | "all">("all");
  const search = useDeckSearch(query);
  const matches = useMemo(() => {
    if (!search.slugs) return null;
    return search.slugs
      .map((slug) => decksBySlug.get(slug))
      .filter((deck): deck is DeckInfo => deck !== undefined && (levelFilter === "all" || deck.level === levelFilter));
  }, [search.slugs, decksBySlug, levelFilter]);
  const visibleLevels = LEVELS.filter((level) => levelFilter === "all" || level.id === levelFilter);

  return (
    <main>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-[-60px] h-[420px] w-[520px] text-azulejo"
        >
          <Azulejo size={52} opacity={0.14} />
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-y-14 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-12 md:gap-x-10 md:pb-24 md:pt-20">
          <div className="md:col-span-7">
            <p className="eyebrow rise text-terracotta">Vocabulario · de principiante a profesional</p>
            <h1 className="display mt-5 text-[3.4rem] leading-[0.9] sm:text-[4.6rem] md:text-[5.2rem]">
              <span className="rise block" style={{ animationDelay: "60ms" }}>
                Spanish,
              </span>
              <span className="rise display-italic block text-terracotta" style={{ animationDelay: "150ms" }}>
                one card
              </span>
              <span className="rise block" style={{ animationDelay: "240ms" }}>
                at a time.
              </span>
            </h1>
            <p
              className="rise mt-7 max-w-lg text-[1.08rem] leading-relaxed text-ink-soft"
              style={{ animationDelay: "330ms" }}
            >
              {formatCount(data.cardsTotal)} Mexican Spanish words and phrases in {data.decks.length} decks, from your first{" "}
              <span className="display-italic text-ink">hola</span> to a polished call at work — drilled with flashcards
              and multiple choice, and scheduled around the ones you keep forgetting.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "420ms" }}>
              <Link
                to="/estudiar/$deckSlug"
                params={{ deckSlug: nextDeck.slug }}
                className="letterpress group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-paper transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="text-[1.02rem]">
                  {data.cardsSeen === 0 ? `Start with ${data.decks[0].title}` : "Continue studying"}
                </span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <Link
                to="/progreso"
                className="text-[0.98rem] text-ink-soft underline decoration-rule decoration-2 underline-offset-[6px] transition-colors hover:text-terracotta hover:decoration-terracotta"
              >
                See your progress
              </Link>
            </div>
          </div>
          <div className="relative md:col-span-5">
            <div className="relative mx-auto h-[290px] w-full max-w-[340px]">
              {HERO_CARDS.map((card, i) => (
                // The wrapper holds the position; the card inside animates in.
                // (Putting both on one element lets the animation erase the tilt.)
                <div
                  key={card.es}
                  className="absolute"
                  style={{ transform: `rotate(${card.rotate}deg) translate(${card.x}px, ${card.y}px)` }}
                >
                  <article
                    className="rise w-[250px] rounded-[3px] border border-rule bg-card px-6 py-5 shadow-[0_24px_36px_-30px_rgba(36,28,21,0.75)]"
                    style={{ animationDelay: `${400 + i * 120}ms` }}
                  >
                    <span aria-hidden="true" className="mb-3 block h-[3px] w-9" style={{ backgroundColor: card.accent }} />
                    <p className="display text-[1.7rem]">{card.es}</p>
                    <p className="mt-1 font-mono text-[0.78rem] uppercase tracking-[0.12em] text-ink-faint">{card.en}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {data.nextLesson ? <LessonInvite next={data.nextLesson} /> : null}

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[4px] bg-ink px-6 py-7 text-paper sm:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-[300px] text-marigold">
            <Azulejo size={40} opacity={0.16} />
          </div>
          <div className="relative grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-x-8">
            <Stat
              label="Racha"
              value={data.streak.studyDays}
              unit={data.streak.studyDays === 1 ? "study day" : "study days"}
              hint={rachaHint(racha)}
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
              <p className="eyebrow text-paper/55">Arraigadas</p>
              <p className="display mt-1.5 text-[2.6rem] leading-none tabular-nums">
                {formatCount(data.cardsStrong)}
                <span className="display-italic text-[1.4rem] text-paper/50">/{formatCount(data.cardsTotal)}</span>
              </p>
              <ProgressBar
                total={data.cardsTotal}
                filled={data.cardsStrong}
                partial={data.cardsSeen - data.cardsStrong}
                color="var(--color-marigold)"
                className="mt-3.5 max-w-[190px]"
                trackColor="rgba(244,236,224,0.16)"
              />
              <p className="mt-2 text-[0.82rem] text-paper/60">Top review strength, not mastery</p>
            </div>
          </div>
        </div>
      </section>

      <section id="mazos" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
          <h2 className="display text-[2.4rem] sm:text-[3rem]">Los mazos</h2>
          <p className="max-w-sm text-[0.94rem] text-ink-soft">
            {data.decks.length} decks in {LEVELS.length} levels. Pick anything — the scheduler works per card, so decks can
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

        {search.error ? (
          <p role="alert" className="mt-8 max-w-md text-ink-soft">
            Search isn't working just now. The decks below are all still here, and trying again in a moment usually
            works.
          </p>
        ) : search.loading && !matches ? (
          <p className="eyebrow mt-8 text-ink-faint" aria-live="polite">
            Searching…
          </p>
        ) : matches ? (
          <div className="mt-8" aria-live="polite">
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
              const levelDecks = data.decks.filter((deck) => deck.level === level.id);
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

      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-12">
          <div className="md:col-span-4">
            <h2 className="display sticky top-24 text-[2.4rem] leading-[0.95]">
              How the
              <br />
              <span className="display-italic text-azulejo">scheduling</span>
              <br />
              works
            </h2>
          </div>
          <ol className="md:col-span-8">
            {HOW_IT_WORKS.map((step) => (
              <li
                key={step.n}
                className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-rule py-7 first:border-t-0 first:pt-0"
              >
                <span className="font-mono text-[0.8rem] tracking-[0.14em] text-terracotta">{step.n}</span>
                <div>
                  <h3 className="display text-[1.5rem]">{step.title}</h3>
                  <p className="mt-2 max-w-xl text-ink-soft">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}

/**
 * Accent-insensitive search across deck titles and every card, run on the
 * server so the browser never has to download the whole curriculum. Waits for
 * a short pause in typing before asking.
 */
function useDeckSearch(query: string) {
  const trimmed = query.trim();
  const [state, setState] = useState<{ query: string; slugs: string[] | null; loading: boolean; error: boolean }>({
    query: "",
    slugs: null,
    loading: false,
    error: false,
  });

  useEffect(() => {
    if (!trimmed) {
      setState({ query: "", slugs: null, loading: false, error: false });
      return;
    }
    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: false }));
    const timer = setTimeout(() => {
      searchDecks({ data: { query: trimmed } })
        .then((slugs) => {
          if (!cancelled) setState({ query: trimmed, slugs, loading: false, error: false });
        })
        .catch((error) => {
          console.error("[sobremesa] search failed", error);
          if (!cancelled) setState({ query: trimmed, slugs: null, loading: false, error: true });
        });
    }, 220);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [trimmed]);

  // Results for an older query are hidden while the new one loads.
  return { ...state, slugs: state.query === trimmed ? state.slugs : null };
}

function HomePending() {
  return (
    <main className="mx-auto max-w-6xl px-5 pt-14 sm:px-8" aria-busy="true" aria-label="Loading your decks">
      <div className="h-4 w-56 animate-pulse rounded bg-paper-deep" />
      <div className="mt-6 h-36 max-w-xl animate-pulse rounded bg-paper-deep/70" />
      <div className="mt-14 h-28 animate-pulse rounded-[4px] bg-paper-deep/70" />
    </main>
  );
}
