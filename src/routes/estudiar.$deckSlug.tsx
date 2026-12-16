import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { ErrorScreen } from "~/components/ErrorScreen";
import { LessonPanel } from "~/components/LessonPanel";
import { StudyShell } from "~/components/StudyShell";
import { accentColor } from "~/lib/accent";
import { localDate } from "~/lib/dates";
import { errorRef, isOffline } from "~/lib/errors";
import { RECOGNITION_MAX_BOX, boxName, restLabel, type Rating, type StudyMode } from "~/lib/scheduling";
import type { StudyCard, StudyDeck } from "~/server/catalog.server";
import { getDeckSession, recordReview } from "~/server/functions";
import { useT, type Es } from "~/lib/ui-language";
import type { DeckSummary, QueueItem } from "~/server/progress.server";

export const Route = createFileRoute("/estudiar/$deckSlug")({
  loader: async ({ params }) => {
    // Only this deck's session (at most 12 cards) is fetched; the rest of the
    // curriculum stays on the server.
    const session = await getDeckSession({ data: { deckSlug: params.deckSlug } });
    if (!session) throw notFound();
    return session;
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.deck.title} · Sobremesa` : "Sobremesa" }],
  }),
  component: StudyPage,
  pendingComponent: StudyPending,
  notFoundComponent: DeckNotFound,
  errorComponent: (props) => (
    <StudyShell>
      <ErrorScreen {...props} area="session" />
    </StudyShell>
  ),
});

const RATING_BUTTONS: { rating: Rating; label: [string, Es]; hint: [string, Es]; key: string }[] = [
  { rating: "again", label: ["Missed it", "Fallada"], hint: ["back in 10 min", "vuelve en 10 min"], key: "1" },
  { rating: "good", label: ["Got it", "Acertada"], hint: ["moves up one box", "sube una caja"], key: "2" },
  { rating: "easy", label: ["Too easy", "Muy fácil"], hint: ["skips a box", "salta una caja"], key: "3" },
];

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

interface Answer {
  card: StudyCard;
  correct: boolean;
  stage: number;
  /** False for practice answers that left the schedule unchanged. */
  counted: boolean;
}

function StudyPage() {
  const data = Route.useLoaderData();
  const { deckSlug } = Route.useParams();

  return (
    <StudyShell>
      <StudySession
        key={`${deckSlug}-${data.queue.length}`}
        deck={data.deck}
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
  deck: StudyDeck;
  queue: QueueItem[];
  counts: DeckSummary;
  isExtraPass: boolean;
}) {
  const t = useT();
  const color = accentColor(deck.accent);

  const [mode, setMode] = useState<StudyMode>("flip");
  const [index, setIndex] = useState(0);
  const [face, setFace] = useState<"front" | "back">("front");
  const [chosen, setChosen] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const item = queue[index];
  const card = item?.card;
  const choices = useMemo(() => (item && mode === "choice" ? item.choices : []), [item, mode]);
  const finished = index >= queue.length;

  const submit = useCallback(
    async (rating: Rating, answerMode: StudyMode) => {
      if (!item || saving) return;
      setSaving(true);
      setError(null);
      try {
        const result = await recordReview({
          data: { cardId: item.card.id, rating, mode: answerMode, localDate: localDate() },
        });
        setAnswers((prev) => [
          ...prev,
          { card: item.card, correct: result.correct, stage: result.stage, counted: result.counted },
        ]);
        setIndex((i) => i + 1);
        setFace("front");
        setChosen(null);
      } catch (caught) {
        console.error("[sobremesa] saving an answer failed", caught);
        const ref = errorRef(caught);
        setError(
          isOffline()
            ? t("That answer didn't save because you seem to be offline. Your place is kept: reconnect and choose again.", ["Esa respuesta no se guardó porque parece que no tienes conexión. Tu lugar se mantiene: vuelve a conectarte y elige otra vez.", "Esa respuesta no se guardó porque parece que no tiene conexión. Su lugar se mantiene: vuelva a conectarse y elija otra vez."])
            : t("That answer didn't save. Your place is kept, so try choosing again in a moment.", ["Esa respuesta no se guardó. Tu lugar se mantiene, así que vuelve a elegir en un momento.", "Esa respuesta no se guardó. Su lugar se mantiene, así que vuelva a elegir en un momento."]) + (ref ? t(` (Reference ${ref})`, ` (Referencia ${ref})`) : ""),
        );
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

  if (!card || !item) return <NothingDue deck={deck} counts={counts} />;

  const pickedRight = chosen === card.id;
  // Grammar decks are drills: the front is a prompt and the back is the answer.
  const isDrill = Boolean(deck.lesson);
  const stageLabel = item.isFresh ? "Nueva" : boxName(item.stage);

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20 pt-8 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="eyebrow" style={{ color }}>
            {deck.title}
          </h1>
          <p className="mt-1.5 font-mono text-[0.82rem] text-ink-soft">
            {t(`Card ${index + 1} of ${queue.length}`, `Tarjeta ${index + 1} de ${queue.length}`)}
            {isExtraPass ? t(" · practice round, nothing was due", " · ronda de práctica, no había nada pendiente") : ""}
          </p>
        </div>
        <div role="group" aria-label={t("Study mode", "Modo de estudio")} className="flex rounded-full border border-rule bg-card p-0.5">
          {(["flip", "choice"] as const).map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                setMode(m);
                setFace("front");
                setChosen(null);
              }}
              className={`rounded-full px-4 py-1.5 text-[0.85rem] transition-colors duration-200 ${
                mode === m ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
              }`}
            >
              {m === "flip" ? t("Flashcards", "Tarjetas") : t("Multiple choice", "Opción múltiple")}
            </button>
          ))}
        </div>
      </div>

      {mode === "choice" ? (
        <p className="mt-3 text-[0.85rem] text-ink-soft">
          {t("Multiple choice is practice: it can build a card up to", "La opción múltiple es práctica: puede llevar una tarjeta hasta")} <em>{boxName(RECOGNITION_MAX_BOX)}</em>.{" "}
          {t("Recalling it from memory in Flashcards on different days takes it further.", "Recordarla de memoria en Tarjetas en días distintos la lleva más lejos.")}
        </p>
      ) : null}

      <div className="mt-5 flex gap-1" aria-hidden="true">
        {queue.map((q, i) => {
          const answer = answers[i];
          return (
            <span
              key={q.card.id}
              className="h-[3px] flex-1 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: answer
                  ? answer.correct
                    ? color
                    : "var(--color-terracotta)"
                  : i === index
                    ? "rgba(36,28,21,0.45)"
                    : "rgba(36,28,21,0.12)",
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
              aria-hidden={face === "back"}
              tabIndex={face === "back" ? -1 : 0}
              className="flip-face relative flex min-h-[330px] w-full flex-col items-start justify-between overflow-hidden rounded-[4px] border border-rule bg-card px-7 py-8 text-left shadow-[0_24px_40px_-34px_rgba(36,28,21,0.55)] sm:px-10"
            >
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-48 w-48" style={{ color }}>
                <Azulejo size={46} opacity={0.16} />
              </div>
              <span className="eyebrow text-ink-faint">{stageLabel}</span>
              <p lang="es" className={`display text-balance break-words text-ink ${cardTextSize(card.es, "front")}`}>
                {card.article ? <span className="display-italic text-[0.55em] text-ink-faint">{card.article} </span> : null}
                {card.es}
              </p>
              <span className="font-mono text-[0.78rem] uppercase tracking-[0.16em] text-ink-faint">
                {isDrill ? t("Answer out loud, then tap or press space", ["Responde en voz alta y luego toca o pulsa espacio", "Responda en voz alta y luego toque o pulse espacio"]) : t("Tap or press space to turn over", ["Toca o pulsa espacio para voltear", "Toque o pulse espacio para voltear"])}
              </span>
            </button>
            <div
              aria-hidden={face === "front"}
              className="flip-face flip-face-back relative flex min-h-[330px] w-full flex-col justify-between overflow-hidden rounded-[4px] border border-rule bg-paper-deep/60 px-7 py-8 text-ink shadow-[0_24px_40px_-34px_rgba(36,28,21,0.55)] sm:px-10"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[4px]" style={{ backgroundColor: color }} />
              <div>
                <span className="eyebrow" style={{ color }}>
                  {card.kind}
                </span>
                <p className={`display mt-3 text-balance break-words ${cardTextSize(card.en, "back")}`}>{card.en}</p>
                <p className="mt-2 font-mono text-[0.85rem] tracking-[0.06em] text-ink-soft">{card.say}</p>
              </div>
              <div className="mt-6 border-t border-rule pt-4">
                <p lang="es" className="display-italic text-[1.25rem]">
                  {card.example.es}
                </p>
                <p className="mt-1 text-[0.92rem] text-ink-soft">{card.example.en}</p>
                {card.note ? <p className="mt-3 text-[0.85rem] text-ink-soft">{card.note}</p> : null}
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
                    className="group rounded-[3px] border border-rule bg-card px-4 py-3.5 text-left transition-colors duration-200 hover:border-ink-faint disabled:opacity-50"
                  >
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="text-ink">{t(...b.label)}</span>
                      <span className="font-mono text-[0.7rem] text-ink-faint">{b.key}</span>
                    </span>
                    <span className="mt-0.5 block font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-soft">
                      {isExtraPass && b.rating !== "again" ? t("practice, no change", "práctica, sin cambio") : t(...b.hint)}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-center font-mono text-[0.78rem] uppercase tracking-[0.14em] text-ink-faint">
                {isDrill ? t("Make the form before you turn it over", ["Forma la palabra antes de voltear", "Forme la palabra antes de voltear"]) : t("Say it out loud first", ["Primero dilo en voz alta", "Primero dígalo en voz alta"])}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="mt-9">
          <div className="relative overflow-hidden rounded-[4px] border border-rule bg-card px-7 py-9 shadow-[0_24px_40px_-34px_rgba(36,28,21,0.55)] sm:px-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-48 w-48" style={{ color }}>
              <Azulejo size={46} opacity={0.16} />
            </div>
            <span className="eyebrow text-ink-faint">{isDrill ? t("Pick the right form", ["Elige la forma correcta", "Elija la forma correcta"]) : t("What does this mean?", "¿Qué significa?")}</span>
            <p lang="es" className={`display mt-3 text-balance break-words text-ink ${cardTextSize(card.es, "choice")}`}>
              {card.article ? <span className="display-italic text-[0.55em] text-ink-faint">{card.article} </span> : null}
              {card.es}
            </p>
            {chosen ? (
              <p className="slide-in mt-4 font-mono text-[0.85rem] tracking-[0.06em] text-ink-soft">{card.say}</p>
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
                  className="flex items-center gap-3 rounded-[3px] border bg-card px-4 py-3.5 text-left transition-all duration-200 hover:border-ink-faint disabled:cursor-default"
                  style={{
                    borderColor: answered
                      ? isRight
                        ? color
                        : isPicked
                          ? "var(--color-terracotta)"
                          : "var(--color-rule)"
                      : "var(--color-rule)",
                    backgroundColor: answered && isRight ? `color-mix(in srgb, ${color} 12%, var(--color-card))` : undefined,
                    opacity: answered && !isRight && !isPicked ? 0.5 : 1,
                  }}
                >
                  <span className="font-mono text-[0.7rem] text-ink-faint">{i + 1}</span>
                  <span className="text-ink">{choice.en}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 min-h-[110px]">
            {chosen ? (
              <div className="slide-in rounded-[3px] border border-rule bg-card px-5 py-4" aria-live="polite">
                <p className="display text-[1.35rem]" style={{ color: pickedRight ? color : "var(--color-terracotta)" }}>
                  {pickedRight ? "¡Correcto!" : t("Not this time", "Esta vez no")}
                </p>
                <p lang="es" className="display-italic mt-2 text-[1.15rem] text-ink">
                  {card.example.es}
                </p>
                <p className="mt-1 text-[0.9rem] text-ink-soft">{card.example.en}</p>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void submit(pickedRight ? "good" : "again", "choice")}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[0.92rem] text-paper transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {index + 1 === queue.length ? t("Finish session", "Terminar sesión") : t("Next card", "Siguiente tarjeta")}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            ) : (
              <p className="text-center font-mono text-[0.78rem] uppercase tracking-[0.14em] text-ink-faint">
                {t(`Pick one, or press 1–${choices.length}`, [`Elige una o pulsa 1–${choices.length}`, `Elija una o pulse 1–${choices.length}`])}
              </p>
            )}
          </div>
        </div>
      )}

      {error ? (
        <p
          role="alert"
          className="mt-6 rounded-[3px] border border-terracotta/50 bg-terracotta/10 px-4 py-3 text-[0.9rem] text-ink"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

function NothingDue({ deck, counts }: { deck: StudyDeck; counts: DeckSummary }) {
  const t = useT();
  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-24 text-center sm:px-8">
      <p className="eyebrow" style={{ color: accentColor(deck.accent) }}>
        {deck.title}
      </p>
      <h1 className="display mt-4 text-[2.8rem] leading-[1]">{t("Nothing due here", "Aquí no hay nada pendiente")}</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">
        {t(
          `All ${counts.total} cards in this deck are resting. They will resurface as their intervals run out — the next one is on its way.`,
          `Las ${counts.total} tarjetas de este mazo están descansando. Volverán cuando se cumpla su intervalo; la siguiente ya viene.`,
        )}
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link to="/vocabulario" className="rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5">
          {t("Pick another deck", ["Elige otro mazo", "Elija otro mazo"])}
        </Link>
        <Link
          to="/yo/progreso"
          className="rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
        >
          {t("See your progress", ["Ver tu progreso", "Ver su progreso"])}
        </Link>
      </div>
    </div>
  );
}

function SessionSummary({
  deck,
  answers,
  onRestart,
  canRestart,
}: {
  deck: StudyDeck;
  answers: Answer[];
  onRestart: () => void;
  canRestart: boolean;
}) {
  const t = useT();
  const color = accentColor(deck.accent);
  const right = answers.filter((a) => a.correct).length;
  const percent = answers.length ? Math.round((right / answers.length) * 100) : 0;
  const practice = answers.filter((a) => !a.counted).length;

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-24 pt-12 sm:px-8">
      <p className="eyebrow pop" style={{ color }}>
        Sesión terminada
      </p>
      <h1 className="display pop mt-4 text-[3rem] leading-[0.98] sm:text-[3.8rem]">
        {right === answers.length && answers.length > 0
          ? t("Clean sweep.", "Todas bien.")
          : answers.length === 0
            ? t("Nothing reviewed.", "Nada repasado.")
            : t(`${right} of ${answers.length} right.`, `${right} de ${answers.length} bien.`)}
      </h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        {answers.length === 0
          ? t("You left before grading anything, so nothing changed.", ["Saliste antes de calificar nada, así que nada cambió.", "Salió antes de calificar nada, así que nada cambió."])
          : practice === answers.length
            ? t(
                `${percent}% on this practice round. These cards weren't due yet, so their schedule stays as it was (a missed card still comes back soon).`,
                `${percent}% en esta ronda de práctica. Estas tarjetas aún no tocaban, así que su calendario sigue igual (una tarjeta fallada vuelve pronto de todos modos).`,
              )
            : t(
                `${percent}% accuracy on this pass. Each card below now rests for as long as its stage says.`,
                `${percent}% de aciertos en esta pasada. Cada tarjeta de abajo descansa ahora lo que dice su etapa.`,
              )}
      </p>
      {answers.length > 0 ? (
        <ul className="mt-9 divide-y divide-rule border-y border-rule">
          {answers.map((answer, i) => (
            <li key={`${answer.card.id}-${i}`} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
              <span lang="es" className="display text-[1.35rem] text-ink">
                {answer.card.es}
              </span>
              <span className="flex-1 text-[0.92rem] text-ink-soft">{answer.card.en}</span>
              <span className="font-mono text-[0.74rem] uppercase tracking-[0.12em]">
                <span style={{ color: answer.correct ? color : "var(--color-terracotta)" }}>{boxName(answer.stage)}</span>
                <span className="text-ink-faint">
                  {" · "}
                  {answer.counted ? restLabel(answer.stage) : t("practice", "práctica")}
                </span>
              </span>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-10 flex flex-wrap gap-4">
        {canRestart ? (
          <button
            type="button"
            onClick={onRestart}
            className="rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            {t("Practise these again", "Practicar estas otra vez")}
          </button>
        ) : null}
        <Link
          to="/vocabulario"
          className="rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
        >
          {t("Another deck", "Otro mazo")}
        </Link>
        <Link
          to="/yo/progreso"
          className="rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
        >
          {t("Progress", "Progreso")}
        </Link>
      </div>
      {canRestart ? (
        <p className="mt-4 text-[0.85rem] text-ink-faint">
          {t("Practising again is good for memory, but it won't move cards forward early: they move up only when they're due.", "Practicar otra vez es bueno para la memoria, pero no adelanta las tarjetas: solo suben cuando les toca.")}
        </p>
      ) : null}
    </div>
  );
}

function StudyPending() {
  const t = useT();
  return (
    <StudyShell>
      <div className="mx-auto w-full max-w-3xl px-5 pt-8 sm:px-8" aria-busy="true" aria-label={t("Loading your cards", ["Cargando tus tarjetas", "Cargando sus tarjetas"])}>
        <div className="h-4 w-40 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 flex gap-1">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="h-[3px] flex-1 rounded-full bg-paper-deep" />
          ))}
        </div>
        <div className="mt-9 h-[330px] animate-pulse rounded-[4px] border border-rule bg-card" />
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-[70px] animate-pulse rounded-[3px] border border-rule bg-card" />
          ))}
        </div>
      </div>
    </StudyShell>
  );
}

function DeckNotFound() {
  const t = useT();
  return (
    <StudyShell>
      <div className="mx-auto max-w-xl px-5 py-28 text-center sm:px-8">
        <p className="eyebrow text-terracotta">Mazo no encontrado</p>
        <h1 className="display mt-4 text-[2.8rem]">{t("No deck by that name", "No hay ningún mazo con ese nombre")}</h1>
        <p className="mt-4 text-ink-soft">{t("The link may be out of date. Every deck is listed in Vocabulario.", "Puede que el enlace sea antiguo. Todos los mazos están en Vocabulario.")}</p>
        <Link
          to="/vocabulario"
          className="mt-8 inline-block rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          {t("Back to the decks", "Volver a los mazos")}
        </Link>
      </div>
    </StudyShell>
  );
}
