import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { LessonPanel } from "~/components/LessonPanel";
import { StudyShell } from "~/components/StudyShell";
import { accentColor } from "~/lib/accent";
import { DECKS_BY_SLUG, type Card, type Deck } from "~/lib/decks";
import { boxName, restLabel, type Rating, type StudyMode } from "~/lib/scheduling";
import { getDeckSession, recordReview } from "~/server/functions";
import type { DeckSummary, QueueItem } from "~/server/progress.server";

export const Route = createFileRoute("/estudiar/$deckSlug")({
  loader: async ({ params }) => {
    if (!DECKS_BY_SLUG.has(params.deckSlug)) throw notFound();
    return getDeckSession({ data: { deckSlug: params.deckSlug } });
  },
  head: ({ params }) => {
    const deck = DECKS_BY_SLUG.get(params.deckSlug);
    return { meta: [{ title: deck ? `${deck.title} · Sobremesa` : "Sobremesa" }] };
  },
  component: StudyPage,
  pendingComponent: StudyPending,
  notFoundComponent: DeckNotFound,
});

const RATING_BUTTONS: { rating: Rating; label: string; hint: string; key: string }[] = [
  { rating: "again", label: "Missed it", hint: "back in 10 min", key: "1" },
  { rating: "good", label: "Got it", hint: "moves up one box", key: "2" },
  { rating: "easy", label: "Too easy", hint: "skips a box", key: "3" },
];

/** Small seeded random generator, so a card's choices stay stable between renders. */

// Type sizes for card text, stepped down as the text gets longer so full
// sentences fit the card as comfortably as single words. Each list runs from
// short (a word) to long (a full sentence). Kept as literal class names so
// Tailwind can see them.
const CARD_TEXT_SIZES = {
  front: [
    "text-[3.1rem] leading-[1.02] sm:text-[4rem]",
    "text-[2.4rem] leading-[1.06] sm:text-[3rem]",
    "text-[1.95rem] leading-[1.12] sm:text-[2.4rem]",
    "text-[1.6rem] leading-[1.18] sm:text-[2rem]",
  ],
  back: [
    "text-[2.5rem] leading-[1.05] sm:text-[3rem]",
    "text-[2rem] leading-[1.08] sm:text-[2.4rem]",
    "text-[1.6rem] leading-[1.14] sm:text-[1.95rem]",
    "text-[1.35rem] leading-[1.2] sm:text-[1.65rem]",
  ],
  choice: [
    "text-[2.8rem] leading-[1.04] sm:text-[3.5rem]",
    "text-[2.2rem] leading-[1.08] sm:text-[2.8rem]",
    "text-[1.8rem] leading-[1.14] sm:text-[2.2rem]",
    "text-[1.5rem] leading-[1.2] sm:text-[1.85rem]",
  ],
} as const;

function cardTextSize(text: string, spot: keyof typeof CARD_TEXT_SIZES) {
  const n = text.length;
  const step = n <= 18 ? 0 : n <= 34 ? 1 : n <= 60 ? 2 : 3;
  return CARD_TEXT_SIZES[spot][step];
}

function seededRandom(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), h | 1);
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  };
}

/** The right answer plus up to three wrong ones from the same deck, shuffled. */
function buildChoices(card: Card, deck: Deck): Card[] {
  const random = seededRandom(card.id);
  const others = deck.cards.filter((c) => c.id !== card.id);
  const wrong: Card[] = [];
  const picked = new Set<string>();
  while (wrong.length < Math.min(3, others.length)) {
    const candidate = others[Math.floor(random() * others.length)];
    if (!picked.has(candidate.id)) {
      picked.add(candidate.id);
      wrong.push(candidate);
    }
  }
  const choices = [card, ...wrong];
  for (let i = choices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return choices;
}

/** Today's date in the browser's own time zone, as YYYY-MM-DD (used for streaks). */
function localDate() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60_000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

interface Answer {
  cardId: string;
  correct: boolean;
  box: number;
}

function StudyPage() {
  const data = Route.useLoaderData();
  const { deckSlug } = Route.useParams();
  const deck = DECKS_BY_SLUG.get(deckSlug)!;

  return (
    <StudyShell>
      <StudySession
        key={`${deckSlug}-${data.queue.length}`}
        deck={deck}
        queue={data.queue}
        counts={data.counts}
        isExtraPass={data.isExtraPass}
      />
    </StudyShell>
  );
}

function StudySession({
  deck,
  queue,
  counts,
  isExtraPass,
}: {
  deck: Deck;
  queue: QueueItem[];
  counts: DeckSummary;
  isExtraPass: boolean;
}) {
  const color = accentColor(deck.accent);
  const cardsById = useMemo(() => new Map(deck.cards.map((c) => [c.id, c])), [deck]);

  const [mode, setMode] = useState<StudyMode>("flip");
  const [index, setIndex] = useState(0);
  const [face, setFace] = useState<"front" | "back">("front");
  const [chosen, setChosen] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const item = queue[index];
  const card = item ? cardsById.get(item.cardId) : undefined;
  const choices = useMemo(() => (card && mode === "choice" ? buildChoices(card, deck) : []), [card, deck, mode]);
  const finished = index >= queue.length;

  const submit = useCallback(
    async (rating: Rating, answerMode: StudyMode) => {
      if (!item || saving) return;
      setSaving(true);
      setError(null);
      try {
        const result = await recordReview({
          data: { cardId: item.cardId, rating, mode: answerMode, localDate: localDate() },
        });
        setAnswers((prev) => [...prev, { cardId: item.cardId, correct: result.correct, box: result.box }]);
        setIndex((i) => i + 1);
        setFace("front");
        setChosen(null);
      } catch {
        setError("That answer did not save. Check your connection and try again.");
      } finally {
        setSaving(false);
      }
    },
    [item, saving],
  );

  // Keyboard: space/enter turns the card or moves on; 1–3 grade; 1–4 pick a choice.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (finished || !card) return;
      if (mode === "flip") {
        if (event.code === "Space" || event.code === "Enter") {
          event.preventDefault();
          if (face === "front") setFace("back");
          return;
        }
        if (face === "back") {
          const button = RATING_BUTTONS.find((b) => b.key === event.key);
          if (button) void submit(button.rating, "flip");
        }
        return;
      }
      if (chosen) {
        if (event.code === "Space" || event.code === "Enter") {
          event.preventDefault();
          void submit(chosen === card.id ? "good" : "again", "choice");
        }
        return;
      }
      const n = Number(event.key);
      if (n >= 1 && n <= choices.length) setChosen(choices[n - 1].id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [card, chosen, face, finished, mode, choices, submit]);

  if (queue.length === 0) return <NothingDue deck={deck} counts={counts} />;

  if (finished) {
    return (
      <SessionSummary
        deck={deck}
        answers={answers}
        cardsById={cardsById}
        onRestart={() => {
          setAnswers([]);
          setIndex(0);
          setFace("front");
          setChosen(null);
        }}
        canRestart={queue.length > 0}
      />
    );
  }

  if (!card) return <NothingDue deck={deck} counts={counts} />;

  const pickedRight = chosen === card.id;
  // Grammar decks are drills: the front is a prompt and the back is the answer.
  const isDrill = Boolean(deck.lesson);

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 pt-8 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow" style={{ color }}>
            {deck.title}
          </p>
          <p className="mt-1.5 font-mono text-[0.82rem] text-paper/55">
            Card {index + 1} of {queue.length}
            {isExtraPass ? " · extra pass, nothing was overdue" : ""}
          </p>
        </div>
        <div role="group" aria-label="Study mode" className="flex rounded-full border border-night-line p-0.5">
          {(["flip", "choice"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setFace("front");
                setChosen(null);
              }}
              className={`rounded-full px-4 py-1.5 text-[0.85rem] transition-colors duration-200 ${
                mode === m ? "bg-paper text-ink" : "text-paper/60 hover:text-paper"
              }`}
            >
              {m === "flip" ? "Flashcards" : "Multiple choice"}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 flex gap-1" aria-hidden="true">
        {queue.map((q, i) => {
          const answer = answers[i];
          return (
            <span
              key={q.cardId}
              className="h-[3px] flex-1 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: answer
                  ? answer.correct
                    ? color
                    : "var(--color-terracotta)"
                  : i === index
                    ? "rgba(244,236,224,0.55)"
                    : "rgba(244,236,224,0.14)",
              }}
            />
          );
        })}
      </div>

      {deck.lesson ? <LessonPanel lesson={deck.lesson} color={color} defaultOpen={counts.seen === 0} /> : null}

      {mode === "flip" ? (
        <div className="flip-scene mt-9">
          <div key={card.id} className="flip-inner min-h-[330px]" data-face={face}>
            <button
              type="button"
              onClick={() => setFace("back")}
              className="flip-face relative flex min-h-[330px] w-full flex-col items-start justify-between overflow-hidden rounded-[4px] border border-night-line bg-night-raised px-7 py-8 text-left sm:px-10"
            >
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-48 w-48" style={{ color }}>
                <Azulejo size={46} opacity={0.2} />
              </div>
              <span className="eyebrow text-paper/45">{item?.isFresh ? "Nueva" : boxName(item?.box ?? 0)}</span>
              <p className={`display text-balance break-words text-paper ${cardTextSize(card.es, "front")}`}>
                {card.article ? <span className="display-italic text-[0.55em] text-paper/50">{card.article} </span> : null}
                {card.es}
              </p>
              <span className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-paper/40">
                {isDrill ? "Answer out loud, then tap or press space" : "Tap or press space to turn over"}
              </span>
            </button>
            <div className="flip-face flip-face-back flex min-h-[330px] w-full flex-col justify-between overflow-hidden rounded-[4px] border border-night-line bg-paper px-7 py-8 text-ink sm:px-10">
              <div>
                <span className="eyebrow" style={{ color }}>
                  {card.kind}
                </span>
                <p className={`display mt-3 text-balance break-words ${cardTextSize(card.en, "back")}`}>{card.en}</p>
                <p className="mt-2 font-mono text-[0.85rem] tracking-[0.06em] text-ink-faint">{card.say}</p>
              </div>
              <div className="mt-6 border-t border-rule pt-4">
                <p className="display-italic text-[1.25rem]">{card.example.es}</p>
                <p className="mt-1 text-[0.92rem] text-ink-soft">{card.example.en}</p>
                {card.note ? <p className="mt-3 text-[0.85rem] text-ink-faint">{card.note}</p> : null}
              </div>
            </div>
          </div>
          <div className="mt-7 min-h-[92px]">
            {face === "back" ? (
              <div className="slide-in grid grid-cols-1 gap-3 sm:grid-cols-3">
                {RATING_BUTTONS.map((b) => (
                  <button
                    key={b.rating}
                    type="button"
                    disabled={saving}
                    onClick={() => void submit(b.rating, "flip")}
                    className="group rounded-[3px] border border-night-line bg-night-raised px-4 py-3.5 text-left transition-colors duration-200 hover:border-paper/40 disabled:opacity-50"
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-paper">{b.label}</span>
                      <span className="font-mono text-[0.7rem] text-paper/35">{b.key}</span>
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.7rem] uppercase tracking-[0.1em] text-paper/40">
                      {b.hint}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-center font-mono text-[0.78rem] uppercase tracking-[0.14em] text-paper/35">
                {isDrill ? "Make the form before you turn it over" : "Say it out loud first"}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-9">
          <div className="relative overflow-hidden rounded-[4px] border border-night-line bg-night-raised px-7 py-9 sm:px-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-48 w-48" style={{ color }}>
              <Azulejo size={46} opacity={0.2} />
            </div>
            <span className="eyebrow text-paper/45">{isDrill ? "Pick the right form" : "What does this mean?"}</span>
            <p className={`display mt-3 text-balance break-words text-paper ${cardTextSize(card.es, "choice")}`}>
              {card.article ? <span className="display-italic text-[0.55em] text-paper/50">{card.article} </span> : null}
              {card.es}
            </p>
            {chosen ? (
              <p className="slide-in mt-4 font-mono text-[0.85rem] tracking-[0.06em] text-paper/50">{card.say}</p>
            ) : null}
          </div>
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {choices.map((choice, i) => {
              const isPicked = chosen === choice.id;
              const isRight = choice.id === card.id;
              const answered = chosen !== null;
              return (
                <button
                  key={choice.id}
                  type="button"
                  disabled={answered}
                  onClick={() => setChosen(choice.id)}
                  className="flex items-center gap-3 rounded-[3px] border px-4 py-3.5 text-left transition-all duration-200 disabled:cursor-default"
                  style={{
                    borderColor: answered
                      ? isRight
                        ? color
                        : isPicked
                          ? "var(--color-terracotta)"
                          : "var(--color-night-line)"
                      : "var(--color-night-line)",
                    backgroundColor: answered && isRight ? `color-mix(in srgb, ${color} 13%, transparent)` : "transparent",
                    opacity: answered && !isRight && !isPicked ? 0.45 : 1,
                  }}
                >
                  <span className="font-mono text-[0.7rem] text-paper/35">{i + 1}</span>
                  <span className="text-paper">{choice.en}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 min-h-[110px]">
            {chosen ? (
              <div className="slide-in rounded-[3px] border border-night-line bg-night-raised/60 px-5 py-4">
                <p className="display text-[1.35rem]" style={{ color: pickedRight ? color : "var(--color-terracotta)" }}>
                  {pickedRight ? "¡Correcto!" : "Not this time"}
                </p>
                <p className="display-italic mt-2 text-[1.15rem] text-paper">{card.example.es}</p>
                <p className="mt-1 text-[0.9rem] text-paper/55">{card.example.en}</p>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void submit(pickedRight ? "good" : "again", "choice")}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-[0.92rem] text-ink transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {index + 1 === queue.length ? "Finish session" : "Next card"}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            ) : (
              <p className="text-center font-mono text-[0.78rem] uppercase tracking-[0.14em] text-paper/35">
                Pick one, or press 1–{choices.length}
              </p>
            )}
          </div>
        </div>
      )}

      {error ? (
        <p
          role="alert"
          className="mt-6 rounded-[3px] border border-terracotta/60 bg-terracotta/10 px-4 py-3 text-[0.9rem] text-paper"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

function NothingDue({ deck, counts }: { deck: Deck; counts: DeckSummary }) {
  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-24 text-center sm:px-8">
      <p className="eyebrow" style={{ color: accentColor(deck.accent) }}>
        {deck.title}
      </p>
      <h1 className="display mt-4 text-[2.8rem] leading-[1]">Nothing due here</h1>
      <p className="mx-auto mt-4 max-w-md text-paper/60">
        All {counts.total} cards in this deck are resting. They will resurface as their intervals run out — the next
        one is on its way.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link to="/tarjetas" className="rounded-full bg-paper px-6 py-3 text-ink transition-transform duration-200 hover:-translate-y-0.5">
          Pick another deck
        </Link>
        <Link
          to="/progreso"
          className="rounded-full border border-night-line px-6 py-3 text-paper/80 transition-colors hover:text-paper"
        >
          See your progress
        </Link>
      </div>
    </div>
  );
}

function SessionSummary({
  deck,
  answers,
  cardsById,
  onRestart,
  canRestart,
}: {
  deck: Deck;
  answers: Answer[];
  cardsById: Map<string, Card>;
  onRestart: () => void;
  canRestart: boolean;
}) {
  const color = accentColor(deck.accent);
  const right = answers.filter((a) => a.correct).length;
  const percent = answers.length ? Math.round((right / answers.length) * 100) : 0;

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-24 pt-12 sm:px-8">
      <p className="eyebrow pop" style={{ color }}>
        Sesión terminada
      </p>
      <h1 className="display pop mt-4 text-[3rem] leading-[0.98] sm:text-[3.8rem]">
        {right === answers.length && answers.length > 0
          ? "Clean sweep."
          : answers.length === 0
            ? "Nothing reviewed."
            : `${right} of ${answers.length} right.`}
      </h1>
      <p className="mt-4 max-w-lg text-paper/60">
        {answers.length === 0
          ? "You left before grading anything, so nothing changed."
          : `${percent}% accuracy on this pass. Each card below now rests for as long as its box says.`}
      </p>
      {answers.length > 0 ? (
        <ul className="mt-9 divide-y divide-night-line border-y border-night-line">
          {answers.map((answer) => {
            const card = cardsById.get(answer.cardId);
            if (!card) return null;
            return (
              <li key={answer.cardId} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                <span className="display text-[1.35rem] text-paper">{card.es}</span>
                <span className="flex-1 text-[0.92rem] text-paper/50">{card.en}</span>
                <span className="font-mono text-[0.74rem] uppercase tracking-[0.12em]">
                  <span style={{ color: answer.correct ? color : "var(--color-terracotta)" }}>{boxName(answer.box)}</span>
                  <span className="text-paper/35"> · {restLabel(answer.box)}</span>
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}
      <div className="mt-10 flex flex-wrap gap-4">
        {canRestart ? (
          <button
            type="button"
            onClick={onRestart}
            className="rounded-full bg-paper px-6 py-3 text-ink transition-transform duration-200 hover:-translate-y-0.5"
          >
            Run the same cards again
          </button>
        ) : null}
        <Link
          to="/tarjetas"
          className="rounded-full border border-night-line px-6 py-3 text-paper/80 transition-colors hover:text-paper"
        >
          Another deck
        </Link>
        <Link
          to="/progreso"
          className="rounded-full border border-night-line px-6 py-3 text-paper/80 transition-colors hover:text-paper"
        >
          Progress
        </Link>
      </div>
    </div>
  );
}

function StudyPending() {
  return (
    <StudyShell>
      <div className="mx-auto w-full max-w-3xl px-5 pt-8 sm:px-8">
        <div className="h-4 w-40 animate-pulse rounded bg-night-raised" />
        <div className="mt-5 flex gap-1">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="h-[3px] flex-1 rounded-full bg-night-raised" />
          ))}
        </div>
        <div className="mt-9 h-[330px] animate-pulse rounded-[4px] border border-night-line bg-night-raised" />
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-[70px] animate-pulse rounded-[3px] border border-night-line bg-night-raised" />
          ))}
        </div>
      </div>
    </StudyShell>
  );
}

function DeckNotFound() {
  return (
    <StudyShell>
      <div className="mx-auto max-w-xl px-5 py-28 text-center sm:px-8">
        <p className="eyebrow text-terracotta">Mazo no encontrado</p>
        <h1 className="display mt-4 text-[2.8rem]">No deck by that name</h1>
        <p className="mt-4 text-paper/60">The link may be out of date. Every deck is listed on the cards page.</p>
        <Link
          to="/tarjetas"
          className="mt-8 inline-block rounded-full bg-paper px-6 py-3 text-ink transition-transform duration-200 hover:-translate-y-0.5"
        >
          Back to the decks
        </Link>
      </div>
    </StudyShell>
  );
}
