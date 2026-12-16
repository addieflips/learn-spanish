import { useEffect, useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ProgressBar } from "~/components/ProgressBar";
import { accentColor } from "~/lib/accent";
import { rachaHintIn, rachaStatus, useLocalToday } from "~/lib/dates";
import { LEVELS, type Level } from "~/lib/levels";
import { pickNextDeck } from "~/lib/next-deck";
import { SESSION_SIZE } from "~/lib/scheduling";
import type { DeckInfo } from "~/server/catalog.server";
import { ExploreNav } from "~/components/SectionNav";
import { getHome, getSavedWords, getThemes, searchDecks } from "~/server/functions";
import { ThemesSection } from "~/components/vocabulary/Themes";
import { SavedWordsSection } from "~/components/vocabulary/SavedWords";
import { useT, useUiLang, type Es } from "~/lib/ui-language";
import type { DeckSummary } from "~/server/progress.server";

// Explore → Vocabulario (Foundation blueprint §9.2; Tarjeta 06 §15): words by
// theme first (each unit's words as a scene, in context), then the word decks
// for extra review. Every deck still opens directly; deck study builds review
// strength and never counts as mastery.
export const Route = createFileRoute("/vocabulario")({
  loader: async () => {
    const [home, themes, saved] = await Promise.all([getHome(), getThemes(), getSavedWords()]);
    return { ...home, themes, saved };
  },
  head: () => ({ meta: [{ title: "Vocabulario · Sobremesa" }] }),
  component: VocabularioPage,
  pendingComponent: VocabularioPending,
  errorComponent: (props) => <ErrorScreen {...props} area="home" />,
});

const HOW_IT_WORKS: { n: string; title: [string, Es]; body: [string, Es] }[] = [
  {
    n: "01",
    title: ["See the word, guess out loud", ["Mira la palabra y responde en voz alta", "Mire la palabra y responda en voz alta"]],
    body: [
      "Cards open in Spanish. Say your answer before you turn it over — recall is what builds the memory, not recognition.",
      [
        "Las tarjetas abren en español. Di tu respuesta antes de voltearla: recordar es lo que construye la memoria, no reconocer.",
        "Las tarjetas abren en español. Diga su respuesta antes de voltearla: recordar es lo que construye la memoria, no reconocer.",
      ],
    ],
  },
  {
    n: "02",
    title: ["Grade yourself honestly", ["Califícate con honestidad", "Califíquese con honestidad"]],
    body: [
      "Missed, got it, or easy decides when the card comes back: ten minutes, a few days, or weeks later. Cards only move up when they come back due, and multiple choice is practice, not proof. Deck study builds review strength; it never counts as mastery on its own.",
      "Fallada, acertada o fácil decide cuándo vuelve la tarjeta: en diez minutos, en unos días o en semanas. Las tarjetas solo suben cuando vuelven a tocar, y la opción múltiple es práctica, no prueba. Estudiar mazos da fuerza de repaso; nunca cuenta como dominio por sí solo.",
    ],
  },
  {
    n: "03",
    title: ["Let the weak cards pile up front", "Las tarjetas débiles van primero"],
    body: [
      "Every session leads with whatever is overdue, then tops up with new material. Nothing you already know wastes your time.",
      [
        "Cada sesión empieza con lo que está pendiente y luego añade material nuevo. Nada de lo que ya sabes te hace perder tiempo.",
        "Cada sesión empieza con lo que está pendiente y luego añade material nuevo. Nada de lo que ya sabe le hace perder tiempo.",
      ],
    ],
  },
];

function deckStatus(summary: DeckSummary, t: (en: string, es: Es) => string) {
  if (summary.due > 0) return t(`${summary.due} waiting for review`, `${summary.due} esperando repaso`);
  if (summary.seen > 0 && summary.fresh > 0) return t(`${summary.fresh} still unseen`, `${summary.fresh} sin ver todavía`);
  if (summary.fresh > 0)
    return t(`First session: ${Math.min(SESSION_SIZE, summary.total)} new cards`, `Primera sesión: ${Math.min(SESSION_SIZE, summary.total)} tarjetas nuevas`);
  return t("All caught up — resting", "Todo al día — descansando");
}

const formatCount = (n: number) => n.toLocaleString("en-US");

/** Decks shown per level before "Show all". */
const PREVIEW_COUNT = 6;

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
  const lang = useUiLang();
  const t = useT();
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
            {featured ? (lang === "en" ? "Siguiente · up next" : "Siguiente") : showLevel ? deck.level : deckStage(summary)}
          </span>
          <span className="eyebrow text-ink-faint">{summary.total} {t("cards", "tarjetas")}</span>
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
            <p className="mt-2 text-[0.8rem] text-ink-soft">{deckStatus(summary, t)}</p>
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
  const t = useT();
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
            {decks.length} {decks.length === 1 ? t("deck", "mazo") : t("decks", "mazos")} · {formatCount(totals.cards)} {t("cards", "tarjetas")}
          </span>
          <span className="tabular-nums text-ink-soft">
            {formatCount(totals.strong)} {t("rooted", "arraigadas")}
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

function VocabularioPage() {
  const t = useT();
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
      <ExploreNav />
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-[-80px] h-[320px] w-[440px] text-azulejo"
        >
          <Azulejo size={52} opacity={0.12} />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-10 sm:px-8 md:pb-14 md:pt-14">
          <p className="eyebrow text-terracotta">Explore · el banco de palabras</p>
          <h1 lang="es" className="display mt-4 text-[2.8rem] leading-[0.95] sm:text-[3.6rem]">
            Vocabulario
          </h1>
          <p className="mt-5 max-w-xl text-[1.04rem] leading-relaxed text-ink-soft">
            {t("The words you've met on", ["Las palabras que has conocido en", "Las palabras que ha conocido en"])}{" "}
            <Link to="/camino" className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta">
              Tu camino
            </Link>
            {t(", gathered by theme: see them in sentences, notice what you already understand, and sort them into their scene. Review brings them back on its own; nothing here is a to-do list.", [", reunidas por tema: míralas en oraciones, fíjate en lo que ya entiendes y ordénalas en su escena. El repaso las trae de vuelta solo; nada aquí es una lista de pendientes.", ", reunidas por tema: mírelas en oraciones, fíjese en lo que ya entiende y ordénelas en su escena. El repaso las trae de vuelta solo; nada aquí es una lista de pendientes."])}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            {data.themes.yours[0] ? (
              <Link
                to="/tema/$groupId"
                params={{ groupId: data.themes.yours[0].id }}
                className="letterpress group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="text-[1.02rem]">
                  {t("Open", ["Abre", "Abra"])} <span lang="es">{data.themes.yours[0].titleEs}</span>
                </span>
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            ) : (
              <Link
                to="/camino"
                className="letterpress group inline-flex min-h-[48px] items-center gap-3 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="text-[1.02rem]">{t("Start on Tu camino", ["Empieza en Tu camino", "Empiece en Tu camino"])}</span>
                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            )}
            <a href="#mazos" className="text-[0.95rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-terracotta">
              {t("Word decks for extra review", "Mazos de palabras para repasar más")}
            </a>
          </div>
        </div>
      </section>

      <ThemesSection themes={data.themes} />
      <SavedWordsSection words={data.saved} />

      <section id="mazos" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
          <h2 className="display text-[2.4rem] sm:text-[3rem]">Los mazos</h2>
          <p className="max-w-sm text-[0.94rem] text-ink-soft">
            {t(
              `${formatCount(data.cardsTotal)} words and phrases in ${data.decks.length} decks, for extra review whenever you like. Deck study keeps words fresh; it never counts as mastery.`,
              [
                `${formatCount(data.cardsTotal)} palabras y frases en ${data.decks.length} mazos, para repasar más cuando quieras. Estudiar mazos mantiene frescas las palabras; nunca cuenta como dominio.`,
                `${formatCount(data.cardsTotal)} palabras y frases en ${data.decks.length} mazos, para repasar más cuando quiera. Estudiar mazos mantiene frescas las palabras; nunca cuenta como dominio.`,
              ],
            )}
          </p>
        </div>
        <div className="relative mt-8 overflow-hidden rounded-[4px] bg-ink px-6 py-7 text-paper sm:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-[300px] text-marigold">
            <Azulejo size={40} opacity={0.16} />
          </div>
          <div className="relative grid grid-cols-2 gap-y-7 sm:grid-cols-4 sm:gap-x-8">
            <Stat
              label="Racha"
              value={data.streak.studyDays}
              unit={data.streak.studyDays === 1 ? t("study day", "día de estudio") : t("study days", "días de estudio")}
              hint={rachaHintIn(racha, t)}
            />
            <Stat
              label="Para repasar"
              value={dueTotal}
              unit={dueTotal === 1 ? t("card", "tarjeta") : t("cards", "tarjetas")}
              hint={dueTotal > 0 ? t("Overdue right now", "Pendientes ahora") : t("Nothing overdue", "Nada pendiente")}
            />
            <Stat
              label="Sin ver"
              value={freshTotal}
              unit={freshTotal === 1 ? t("card", "tarjeta") : t("cards", "tarjetas")}
              hint={t("Never shown to you yet", ["Aún no se te han mostrado", "Aún no se le han mostrado"])}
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
              <p className="mt-2 text-[0.82rem] text-paper/60">{t("Top review strength, not mastery", "Máxima fuerza de repaso, no dominio")}</p>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <Link
            to="/estudiar/$deckSlug"
            params={{ deckSlug: nextDeck.slug }}
            className="group inline-flex min-h-[44px] items-center gap-3 rounded-full border border-ink px-6 py-2.5 text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
          >
            <span className="text-[0.98rem]">{data.cardsSeen === 0 ? t(`Start with ${data.decks[0].title}`, [`Empieza con ${data.decks[0].title}`, `Empiece con ${data.decks[0].title}`]) : t("Continue studying", ["Sigue estudiando", "Siga estudiando"])}</span>
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        {nextSummary ? (
          <div className="mt-8">
            <DeckCard deck={nextDeck} summary={nextSummary} featured />
          </div>
        ) : null}

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label={t("Filter decks by level", "Filtrar mazos por nivel")}>
            <FilterChip active={levelFilter === "all"} onClick={() => setLevelFilter("all")}>
              {t("All levels", "Todos los niveles")}
            </FilterChip>
            {LEVELS.map((level) => (
              <FilterChip key={level.id} active={levelFilter === level.id} onClick={() => setLevelFilter(level.id)}>
                {level.id}
              </FilterChip>
            ))}
          </div>
          <label className="relative block md:w-[300px]">
            <span className="sr-only">{t("Search decks and words", "Buscar mazos y palabras")}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("Buscar — a deck, a word, a topic", "Buscar — un mazo, una palabra, un tema")}
              className="w-full rounded-full border border-rule bg-card py-2.5 pl-4 pr-10 text-[0.92rem] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={t("Clear search", "Borrar búsqueda")}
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
            {t("Search isn't working just now. The decks below are all still here, and trying again in a moment usually works.", "La búsqueda no funciona ahora mismo. Los mazos de abajo siguen aquí, y volver a intentarlo en un momento casi siempre funciona.")}
          </p>
        ) : search.loading && !matches ? (
          <p className="eyebrow mt-8 text-ink-faint" aria-live="polite">
            {t("Searching…", "Buscando…")}
          </p>
        ) : matches ? (
          <div className="mt-8" aria-live="polite">
            <p className="eyebrow text-ink-faint">
              {matches.length === 0
                ? t("No decks match", "Ningún mazo coincide")
                : t(
                    `${matches.length} ${matches.length === 1 ? "deck matches" : "decks match"} “${query.trim()}”`,
                    `${matches.length} ${matches.length === 1 ? "mazo coincide con" : "mazos coinciden con"} “${query.trim()}”`,
                  )}
            </p>
            {matches.length === 0 ? (
              <p className="mt-4 max-w-md text-ink-soft">
                {t(`Nothing for “${query.trim()}”. Try the English meaning, a topic like `, [`Nada para “${query.trim()}”. Prueba el significado en inglés, un tema como `, `Nada para “${query.trim()}”. Pruebe el significado en inglés, un tema como `])}
                <em>comida</em>
                {t(", or a shorter spelling without accents.", ", o una forma más corta sin acentos.")}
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
                          ? t(`Show all ${levelDecks.length} decks in ${level.id}`, `Ver los ${levelDecks.length} mazos de ${level.id}`)
                          : t("Show fewer", "Ver menos")}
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
              {t("How the", "Cómo funciona")}
              <br />
              <span className="display-italic text-azulejo">{t("scheduling", "el calendario")}</span>
              <br />
              {t("works", "de repaso")}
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
                  <h3 className="display text-[1.5rem]">{t(...step.title)}</h3>
                  <p className="mt-2 max-w-xl text-ink-soft">{t(...step.body)}</p>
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

function VocabularioPending() {
  const t = useT();
  return (
    <main className="mx-auto max-w-6xl px-5 pt-14 sm:px-8" aria-busy="true" aria-label={t("Loading your decks", ["Cargando tus mazos", "Cargando sus mazos"])}>
      <div className="h-4 w-56 animate-pulse rounded bg-paper-deep" />
      <div className="mt-6 h-36 max-w-xl animate-pulse rounded bg-paper-deep/70" />
      <div className="mt-14 h-28 animate-pulse rounded-[4px] bg-paper-deep/70" />
    </main>
  );
}
