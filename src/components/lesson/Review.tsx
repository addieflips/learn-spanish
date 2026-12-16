// Typed review: one item from an earlier lesson, answered from memory. Used by
// the lesson warm-up and by practice rounds (/repaso). Each answer is graded
// and saved on the server like a lesson answer; review never moves a lesson's
// saved position.
import { useEffect, useRef, useState } from "react";
import { getPracticeReadingVersion, submitPracticeAnswer } from "~/server/functions";
import type { PracticeItem } from "~/server/practice.server";
import { GradedView } from "./Graded";
import { useT, type Es } from "~/lib/ui-language";

const REASON: Record<PracticeItem["reason"], [en: string, es: Es]> = {
  vencido: ["Due for review", "Toca repasarlo"],
  refuerzo: ["Needs a little more practice", "Necesita un poco más de práctica"],
  patron: ["A slip that has come up a few times", "Un error que ha salido varias veces"],
  confusion: ["Often mixed up with the one before", "Se confunde a menudo con el anterior"],
  extra: ["Extra practice", "Práctica extra"],
  guardada: ["A word you saved", ["Una palabra que guardaste", "Una palabra que guardó"]],
  retomar: ["From your last lessons", ["De tus últimas lecciones", "De sus últimas lecciones"]],
  ayuda: ["A short refresher", "Un repaso corto"],
};

export function ReviewItemView({
  item,
  headingRef,
  onAnswered,
  onDone,
  doneLabel,
}: {
  item: PracticeItem;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onAnswered: (correct: boolean) => void;
  onDone: () => void;
  doneLabel?: string;
}) {
  const t = useT();
  return (
    <GradedView
      activity={item.activity}
      headingRef={headingRef}
      submit={(answer) => submitPracticeAnswer({ data: { ref: item.ref, ...answer } })}
      loadReading={() => getPracticeReadingVersion({ data: { ref: item.ref } })}
      onAnswered={onAnswered}
      onDone={onDone}
      doneLabel={doneLabel}
    >
      <p className="mt-2 text-[0.88rem] text-ink-soft">
        {t(...REASON[item.reason])}
        {item.from ? (
          <>
            {" "}
            · {t("from", "de la")} Unidad {item.from.unitNumber},{" "}
            <span lang="es" className="display-italic">
              {item.from.lessonTitle}
            </span>
          </>
        ) : item.reason === "guardada" ? null : (
          t(" · one of your saved words", [" · una de tus palabras guardadas", " · una de sus palabras guardadas"])
        )}
      </p>
    </GradedView>
  );
}

/**
 * The warm-up before a lesson (Blueprint §5.2 step 0): two or three due items
 * from earlier lessons, then the lesson. Skipping is always fine and costs
 * nothing: the items simply stay due.
 */
export function Warmup({ items, onDone }: { items: PracticeItem[]; onDone: () => void }) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const item = items[index];
  const last = index === items.length - 1;

  useEffect(() => {
    if (index > 0) headingRef.current?.focus();
  }, [index]);

  return (
    <section className="mt-6 flex-1" aria-labelledby="activity-heading">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="eyebrow text-azulejo">
          {t("Warm-up", "Calentamiento")} · {index + 1} {t("of", "de")} {items.length}
        </p>
        <button
          type="button"
          onClick={onDone}
          className="min-h-[44px] text-[0.9rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink"
        >
          {t("Skip to the lesson", "Ir directo a la lección")}
        </button>
      </div>
      {index === 0 ? (
        <p className="mt-1 text-[0.95rem] text-ink-soft">
          {t("A few quick ones from earlier lessons before we start. Type them from memory.", [
            "Unas rápidas de lecciones anteriores antes de empezar. Escríbelas de memoria.",
            "Unas rápidas de lecciones anteriores antes de empezar. Escríbalas de memoria.",
          ])}
        </p>
      ) : null}
      <ReviewItemView
        key={item.ref}
        item={item}
        headingRef={headingRef}
        onAnswered={() => {}}
        onDone={() => (last ? onDone() : setIndex((i) => i + 1))}
        doneLabel={last ? t("Start the lesson", ["Empieza la lección", "Empiece la lección"]) : t("Continue", ["Sigue", "Siga"])}
      />
    </section>
  );
}
