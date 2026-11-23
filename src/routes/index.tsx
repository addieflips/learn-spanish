import { Link, createFileRoute } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { Pips } from "~/components/Pips";
import { accentColor } from "~/lib/accent";
import { DECKS, type Deck } from "~/lib/decks";
import { getHome } from "~/server/functions";
import type { DeckSummary } from "~/server/progress.server";

export const Route = createFileRoute("/")({
  loader: () => getHome(),
  component: HomePage,
});

// Grid spans for the seven deck cards, in deck order.
const DECK_SPANS = [
  "sm:col-span-7",
  "sm:col-span-5",
  "sm:col-span-5",
  "sm:col-span-7",
  "sm:col-span-8",
  "sm:col-span-4",
  "sm:col-span-12",
];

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
    body: "Missed, got it, or easy. That single judgement decides when the card comes back: ten minutes, three days, or six weeks.",
  },
  {
    n: "03",
    title: "Let the weak cards pile up front",
    body: "Every session leads with whatever is overdue, then tops up with new material. Nothing you already know wastes your time.",
  },
];

function deckStatus(summary: DeckSummary) {
  if (summary.due > 0) return `${summary.due} waiting for review`;
  if (summary.fresh > 0) return `${summary.fresh} still unseen`;
  return "All caught up — resting";
}

function DeckCard({
  deck,
  summary,
  className = "",
  featured = false,
  delay = 0,
}: {
  deck: Deck;
  summary: DeckSummary;
  className?: string;
  featured?: boolean;
  delay?: number;
}) {
  const color = accentColor(deck.accent);
  const preview = deck.cards.slice(0, featured ? 4 : 3);

  return (
    <Link
      to="/estudiar/$deckSlug"
      params={{ deckSlug: deck.slug }}
      className={`group rise relative flex flex-col overflow-hidden rounded-[3px] border border-rule bg-card transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_28px_40px_-32px_rgba(36,28,21,0.6)] ${className}`}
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
      <div className={`flex flex-1 flex-col gap-4 pl-7 pr-6 ${featured ? "py-8" : "py-6"}`}>
        <div className="flex items-baseline justify-between gap-4">
          <span className="eyebrow" style={{ color }}>
            {deck.level}
          </span>
          <span className="eyebrow text-ink-faint">{summary.total} cards</span>
        </div>
        <div>
          <h3 className={`display ${featured ? "text-[2.6rem] sm:text-[3.1rem]" : "text-[1.85rem]"}`}>{deck.title}</h3>
          <p className="mt-1 font-mono text-[0.78rem] uppercase tracking-[0.12em] text-ink-faint">{deck.english}</p>
        </div>
        <p className={`text-ink-soft ${featured ? "max-w-md text-[1.02rem]" : "text-[0.94rem]"}`}>{deck.blurb}</p>
        <p className="flex flex-wrap gap-x-2 gap-y-1 text-[0.82rem] text-ink-faint">
          {preview.map((card) => (
            <span key={card.id} className="display-italic text-[1rem] text-ink-soft">
              {card.es}
              <span className="not-italic"> ·</span>
            </span>
          ))}
        </p>
        <div className="mt-auto flex items-end justify-between gap-4 pt-2">
          <div>
            <Pips
              total={summary.total}
              filled={summary.mastered}
              partial={summary.seen - summary.mastered}
              color={color}
              className="text-ink"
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

function Stat({ label, value, unit, hint }: { label: string; value: number; unit: string; hint: string }) {
  return (
    <div>
      <p className="eyebrow text-paper/55">{label}</p>
      <p className="display mt-1.5 text-[2.6rem] leading-none">
        {value}
        <span className="display-italic ml-1.5 text-[1.15rem] text-paper/50">{unit}</span>
      </p>
      <p className="mt-2 text-[0.82rem] text-paper/60">{hint}</p>
    </div>
  );
}

function HomePage() {
  const data = Route.useLoaderData();
  const summaries = new Map(data.decks.map((d) => [d.slug, d]));

  // Suggest the deck with the most overdue cards, then the most unseen.
  const nextDeck =
    [...data.decks].sort((a, b) => b.due - a.due || b.fresh - a.fresh || a.seen - b.seen)[0] ?? data.decks[0];
  const dueTotal = data.decks.reduce((n, d) => n + d.due, 0);
  const freshTotal = data.decks.reduce((n, d) => n + d.fresh, 0);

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
            <p className="eyebrow rise text-terracotta">Vocabulario · nivel principiante</p>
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
              Eighty-four words and phrases you would actually use in a bakery, a station, or someone's kitchen —
              drilled with flashcards and multiple choice, and scheduled around the ones you keep forgetting.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "420ms" }}>
              <Link
                to="/estudiar/$deckSlug"
                params={{ deckSlug: nextDeck?.slug ?? DECKS[0].slug }}
                className="letterpress group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-paper transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span className="text-[1.02rem]">
                  {data.cardsSeen === 0 ? "Start with Saludos" : "Continue studying"}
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
              <p className="display mt-1.5 text-[2.6rem] leading-none">
                {data.cardsMastered}
                <span className="display-italic text-[1.4rem] text-paper/50">/{data.cardsTotal}</span>
              </p>
              <Pips
                total={data.cardsTotal}
                filled={data.cardsMastered}
                partial={data.cardsSeen - data.cardsMastered}
                color="var(--color-marigold)"
                className="mt-3 max-w-[190px] text-paper"
                emptyColor="rgba(244,236,224,0.16)"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="mazos" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
          <h2 className="display text-[2.4rem] sm:text-[3rem]">Seven decks</h2>
          <p className="max-w-sm text-[0.94rem] text-ink-soft">
            Pick anything — the scheduler works per card, so decks can be studied in any order and revisited whenever.
          </p>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-12">
          {DECKS.map((deck, i) => {
            const summary = summaries.get(deck.slug);
            if (!summary) return null;
            return (
              <DeckCard
                key={deck.slug}
                deck={deck}
                summary={summary}
                featured={i === 0 || i === 6}
                className={DECK_SPANS[i] ?? "sm:col-span-6"}
                delay={i * 70}
              />
            );
          })}
        </div>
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
