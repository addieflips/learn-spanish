import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import type { StepResult } from "~/components/lesson/Activities";
import { StepView, localDate } from "~/components/lesson/LessonPlayer";
import { seededShuffle } from "~/lib/lessons/check";
import { LESSONS_BY_SLUG } from "~/lib/lessons/curriculum";
import type { Step } from "~/lib/lessons/types";
import { getLearnHome, recordPractice } from "~/server/functions";
import type { LessonStatus } from "~/server/lessons.server";

export const Route = createFileRoute("/repaso")({
  loader: () => getLearnHome(),
  head: () => ({ meta: [{ title: "Repaso · Sobremesa" }] }),
  component: ReviewPage,
});

/** Activities worth reviewing: they make the learner produce, listen or reason, not just recognise. */
const REVIEWABLE = new Set<Step["type"]>(["fill", "build", "transform", "fix", "listen", "order", "match", "speak"]);
const ROUND_SIZE = 10;

interface ReviewItem {
  step: Step;
  lessonSlug: string;
}

/**
 * Build a mixed round from lessons already attempted. Weaker lessons
 * (lower production on the last attempt) come first, and items are
 * interleaved across lessons so each answer needs real retrieval.
 */
function buildRound(statuses: LessonStatus[], seed: string): ReviewItem[] {
  const ranked = [...statuses]
    .filter((s) => LESSONS_BY_SLUG.has(s.slug))
    .sort((a, b) => (a.last?.production ?? 1) - (b.last?.production ?? 1));
  const pools = ranked.map((s) => {
    const lesson = LESSONS_BY_SLUG.get(s.slug)!;
    const steps = lesson.sections.flatMap((sec) => sec.steps).filter((st) => REVIEWABLE.has(st.type));
    return seededShuffle(steps.map((step) => ({ step, lessonSlug: s.slug })), `${seed}-${s.slug}`);
  });
  const round: ReviewItem[] = [];
  for (let i = 0; round.length < ROUND_SIZE && pools.some((p) => p.length > i); i++) {
    for (const pool of pools) {
      if (pool[i] && round.length < ROUND_SIZE) round.push(pool[i]);
    }
  }
  return round;
}

function ReviewPage() {
  const data = Route.useLoaderData();
  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<"hub" | "playing" | "done">("hub");
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Record<number, StepResult>>({});
  const seed = `${localDate()}-${round}`;
  const items = useMemo(() => buildRound(data.lessons, seed), [data.lessons, seed]);

  if (phase === "playing" && items[index]) {
    const item = items[index];
    const answered = results[index] !== undefined;
    return (
      <main className="mx-auto w-full max-w-3xl px-5 pb-32 pt-6 sm:px-8">
        <div className="flex items-center justify-between gap-4">
          <button type="button" onClick={() => setPhase("hub")} className="text-[0.88rem] text-ink-soft hover:text-terracotta">
            ← Salir
          </button>
          <p className="truncate font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint">
            Repaso · {LESSONS_BY_SLUG.get(item.lessonSlug)?.title}
          </p>
          <span className="font-mono text-[0.75rem] text-ink-faint">
            {index + 1}/{items.length}
          </span>
        </div>
        <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-rule/60">
          <div className="h-full rounded-full bg-azulejo transition-[width] duration-500" style={{ width: `${((index + 1) / items.length) * 100}%` }} />
        </div>
        <section key={`${seed}-${index}`} className="rise mt-8 rounded-[6px] border border-rule bg-paper px-5 py-6 sm:px-8 sm:py-8" style={{ animationDuration: "0.4s" }}>
          <StepView step={item.step} seed={`${seed}-${index}`} onAnswer={(r) => setResults((p) => (p[index] ? p : { ...p, [index]: r }))} />
        </section>
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper/95 backdrop-blur">
          <div className="mx-auto flex max-w-3xl items-center justify-end gap-4 px-5 py-3.5 sm:px-8">
            <button
              type="button"
              disabled={!answered}
              onClick={() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
                if (index + 1 < items.length) setIndex(index + 1);
                else {
                  setPhase("done");
                  void recordPractice({ data: { localDate: localDate() } }).catch(() => {});
                }
              }}
              className="rounded-full bg-azulejo px-6 py-2.5 text-[0.95rem] text-paper disabled:bg-rule disabled:text-ink-faint"
            >
              {index + 1 < items.length ? "Continuar →" : "Terminar →"}
            </button>
          </div>
        </div>
      </main>
    );
  }

  if (phase === "done") {
    const scores = Object.values(results);
    const avg = scores.length ? scores.reduce((s, r) => s + r.score, 0) / scores.length : 0;
    const weak = [...new Set(items.filter((_, i) => (results[i]?.score ?? 1) < 0.6).map((it) => it.lessonSlug))];
    return (
      <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-12 sm:px-8">
        <p className="eyebrow text-azulejo">Repaso terminado</p>
        <h1 className="display pop mt-3 text-[2.8rem] leading-[0.98]">{Math.round(avg * 100)}% bien recordado</h1>
        <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
          Recuperar algo de memoria, sin opciones, es lo que lo fija a largo plazo. Cada ronda mezcla lecciones distintas a propósito.
        </p>
        {weak.length ? (
          <div className="mt-8">
            <p className="eyebrow text-ink-faint">Vale la pena repasar</p>
            <ul className="mt-2 flex flex-col gap-2">
              {weak.map((slug) => (
                <li key={slug}>
                  <Link to="/lecciones/$lessonSlug" params={{ lessonSlug: slug }} className="text-[1rem] underline underline-offset-4 hover:text-terracotta">
                    {LESSONS_BY_SLUG.get(slug)?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setRound((r) => r + 1);
              setIndex(0);
              setResults({});
              setPhase("playing");
            }}
            className="rounded-full bg-ink px-6 py-3 text-[0.98rem] text-paper"
          >
            Otra ronda →
          </button>
          <Link to="/" className="rounded-full border border-rule bg-card px-5 py-3 text-[0.95rem] text-ink-soft hover:text-ink">
            Volver a las lecciones
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-20 pt-12 sm:px-8 md:pt-16">
      <p className="eyebrow text-terracotta">Repaso</p>
      <h1 className="display mt-3 text-[2.8rem] leading-[0.95] sm:text-[3.6rem]">Lo que ya sabes, otra vez</h1>
      <p className="mt-4 max-w-2xl text-[1.02rem] leading-relaxed text-ink-soft">
        Review complements the lessons. A short mixed round brings back what you've learned in new combinations, starting with
        the lessons where production was weakest.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        <article className="flex flex-col rounded-[6px] border border-azulejo/40 bg-card px-6 py-6 md:col-span-2">
          <p className="eyebrow text-azulejo">Recomendado</p>
          <h2 className="display mt-2 text-[2rem] leading-tight">Práctica mixta</h2>
          <p className="mt-2 text-[0.98rem] text-ink-soft">
            {items.length > 0
              ? `${items.length} actividades de ${new Set(items.map((i) => i.lessonSlug)).size} lecciones: completar, construir, transformar, escuchar y ordenar. Sin opciones de respuesta cuando importa producir.`
              : "Termina al menos una lección y tu práctica de repaso aparecerá aquí, armada con lo que estudiaste."}
          </p>
          <div className="mt-auto pt-6">
            {items.length > 0 ? (
              <button type="button" onClick={() => setPhase("playing")} className="rounded-full bg-azulejo px-6 py-3 text-[0.98rem] text-paper transition-transform hover:-translate-y-0.5">
                Empezar la ronda →
              </button>
            ) : (
              <Link to="/" className="rounded-full bg-ink px-6 py-3 text-[0.98rem] text-paper">
                Ir a las lecciones →
              </Link>
            )}
          </div>
        </article>
        <article className="flex flex-col rounded-[6px] border border-rule bg-card px-6 py-6">
          <p className="eyebrow text-ink-faint">Opcional</p>
          <h2 className="display mt-2 text-[1.6rem] leading-tight">Tarjetas</h2>
          <p className="mt-2 text-[0.92rem] text-ink-soft">
            Quick vocabulary recall with spaced repetition, for a few extra minutes.
            {data.cardsDue > 0 ? ` ${data.cardsDue} waiting.` : ""}
          </p>
          <div className="mt-auto pt-5">
            <Link to="/tarjetas" className="text-[0.95rem] text-ink-soft underline underline-offset-4 hover:text-terracotta">
              Abrir las tarjetas →
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
