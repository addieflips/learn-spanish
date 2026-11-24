import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { CAPACITY_LABELS } from "~/lib/lessons/activities";
import { LESSONS_BY_SLUG, LESSON_ORDER, LEVEL_NAMES, UNIT_OF } from "~/lib/lessons/curriculum";
import type { Capacity, Lesson, Stage, Step } from "~/lib/lessons/types";
import { recordLessonAttempt } from "~/server/functions";
import type { LessonStatus, Tally } from "~/server/lessons.server";
import {
  BuildActivity,
  ChooseActivity,
  FillActivity,
  FixActivity,
  ListenActivity,
  MatchActivity,
  OrderActivity,
  ScenarioActivity,
  SpeakActivity,
  TransformActivity,
  WriteActivity,
  type StepResult,
} from "./Activities";
import { DialogueView, ExplainView, VocabView } from "./Present";

export const STAGE_LABELS: Record<Stage, { es: string; en: string }> = {
  presentacion: { es: "Aprende", en: "Learn" },
  practica: { es: "Practica", en: "Practise" },
  juego: { es: "Juega", en: "Play" },
  aplicacion: { es: "Úsalo", en: "Use it" },
  evaluacion: { es: "Demuéstralo", en: "Show it" },
};

const PASS_MARK = 0.7;

interface FlatStep {
  step: Step;
  stage: Stage;
  sectionTitle: string;
}

export function localDate() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

const GROUP: Record<Capacity, "recognition" | "comprehension" | "production" | "communication"> = {
  reconocimiento: "recognition",
  comprension: "comprehension",
  recuperacion: "production",
  construccion: "production",
  aplicacion: "production",
  comunicacion: "communication",
};

function tallies(flat: FlatStep[], results: Record<number, StepResult>) {
  const t = {
    recognition: { correct: 0, total: 0 },
    comprehension: { correct: 0, total: 0 },
    production: { correct: 0, total: 0 },
    communication: { correct: 0, total: 0 },
    evaluation: { correct: 0, total: 0 },
  };
  const sums = { recognition: 0, comprehension: 0, production: 0, communication: 0, evaluation: 0 };
  flat.forEach((f, i) => {
    const r = results[i];
    if (!r) return;
    const g = GROUP[r.capacity];
    t[g].total += 1;
    sums[g] += r.score;
    if (f.stage === "evaluacion") {
      t.evaluation.total += 1;
      sums.evaluation += r.score;
    }
  });
  (Object.keys(t) as (keyof typeof t)[]).forEach((k) => {
    t[k].correct = Math.round(sums[k] * 10) / 10 >= t[k].total ? t[k].total : Math.round(sums[k]);
  });
  return { t, sums };
}

export function StepView({ step, seed, onAnswer }: { step: Step; seed: string; onAnswer: (r: StepResult) => void }) {
  switch (step.type) {
    case "explain":
      return <ExplainView step={step} />;
    case "vocab":
      return <VocabView step={step} />;
    case "dialogue":
      return <DialogueView step={step} />;
    case "listen":
      return <ListenActivity step={step} onAnswer={onAnswer} />;
    case "choose":
      return <ChooseActivity step={step} onAnswer={onAnswer} />;
    case "build":
      return <BuildActivity step={step} seed={seed} onAnswer={onAnswer} />;
    case "fill":
      return <FillActivity step={step} onAnswer={onAnswer} />;
    case "order":
      return <OrderActivity step={step} seed={seed} onAnswer={onAnswer} />;
    case "match":
      return <MatchActivity step={step} seed={seed} onAnswer={onAnswer} />;
    case "fix":
      return <FixActivity step={step} onAnswer={onAnswer} />;
    case "transform":
      return <TransformActivity step={step} onAnswer={onAnswer} />;
    case "speak":
      return <SpeakActivity step={step} onAnswer={onAnswer} />;
    case "scenario":
      return <ScenarioActivity step={step} seed={seed} onAnswer={onAnswer} />;
    case "write":
      return <WriteActivity step={step} onAnswer={onAnswer} />;
  }
}

const isPresent = (s: Step) => s.type === "explain" || s.type === "vocab" || s.type === "dialogue";

export function LessonPlayer({ lesson, statuses }: { lesson: Lesson; statuses: LessonStatus[] }) {
  const flat = useMemo<FlatStep[]>(
    () => lesson.sections.flatMap((s) => s.steps.map((step) => ({ step, stage: s.stage, sectionTitle: s.title }))),
    [lesson],
  );
  const [phase, setPhase] = useState<"intro" | "steps" | "summary">("intro");
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<Record<number, StepResult>>({});
  const [saved, setSaved] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [attempt, setAttempt] = useState(0);

  const current = flat[index];
  const answered = current ? isPresent(current.step) || results[index] !== undefined : false;
  const statusBySlug = new Map(statuses.map((s) => [s.slug, s]));

  async function save(res: Record<number, StepResult>) {
    const { t } = tallies(flat, res);
    setSaved("saving");
    try {
      await recordLessonAttempt({
        data: {
          lessonSlug: lesson.slug,
          localDate: localDate(),
          recognition: t.recognition as Tally,
          comprehension: t.comprehension,
          production: t.production,
          communication: t.communication,
          evaluation: t.evaluation,
        },
      });
      setSaved("saved");
    } catch {
      setSaved("error");
    }
  }

  function next() {
    if (index + 1 < flat.length) {
      setIndex(index + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setPhase("summary");
      window.scrollTo({ top: 0 });
      void save(results);
    }
  }

  function restart() {
    setResults({});
    setIndex(0);
    setSaved("idle");
    setAttempt((a) => a + 1);
    setPhase("steps");
    window.scrollTo({ top: 0 });
  }

  if (phase === "intro") return <LessonIntro lesson={lesson} statusBySlug={statusBySlug} flat={flat} onStart={() => setPhase("steps")} />;
  if (phase === "summary")
    return <LessonSummary lesson={lesson} flat={flat} results={results} saved={saved} onRetrySave={() => void save(results)} onRestart={restart} />;

  const stages = lesson.sections.map((s) => s.stage);
  const stageIndex = stages.indexOf(current.stage);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 pb-32 pt-6 sm:px-8">
      <div className="flex items-center justify-between gap-4">
        <Link to="/" className="text-[0.88rem] text-ink-soft hover:text-terracotta">
          ← Salir
        </Link>
        <p className="truncate font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint">{lesson.title}</p>
        <span className="font-mono text-[0.75rem] text-ink-faint">
          {index + 1}/{flat.length}
        </span>
      </div>

      <ol className="mt-4 grid grid-cols-5 gap-1.5" aria-label="Etapas de la lección">
        {stages.map((stage, i) => {
          const stepsIn = flat.filter((f) => f.stage === stage).length;
          const doneIn = flat.filter((f, fi) => f.stage === stage && fi < index).length + (i === stageIndex ? 1 : 0);
          return (
            <li key={stage} aria-current={i === stageIndex ? "step" : undefined}>
              <div className="h-1.5 overflow-hidden rounded-full bg-rule/60">
                <div
                  className="h-full rounded-full bg-terracotta transition-[width] duration-500"
                  style={{ width: `${i < stageIndex ? 100 : i === stageIndex ? (doneIn / stepsIn) * 100 : 0}%` }}
                />
              </div>
              <p className={`mt-1.5 truncate text-center font-mono text-[0.62rem] uppercase tracking-[0.08em] sm:text-[0.68rem] ${i === stageIndex ? "text-terracotta" : "text-ink-faint"}`}>
                {STAGE_LABELS[stage].es}
              </p>
            </li>
          );
        })}
      </ol>

      <p className="eyebrow mt-8 text-ink-faint">{current.sectionTitle}</p>
      <section key={`${attempt}-${index}`} className="rise mt-3 rounded-[6px] border border-rule bg-paper px-5 py-6 sm:px-8 sm:py-8" style={{ animationDuration: "0.4s" }}>
        <StepView
          step={current.step}
          seed={`${lesson.slug}-${attempt}-${index}`}
          onAnswer={(r) => setResults((prev) => (prev[index] ? prev : { ...prev, [index]: r }))}
        />
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <p className="text-[0.85rem] text-ink-soft">
            {answered ? (index + 1 === flat.length ? "Última actividad." : "Cuando quieras, sigue.") : "Responde para continuar."}
          </p>
          <button
            type="button"
            onClick={next}
            disabled={!answered}
            className="rounded-full bg-terracotta px-6 py-2.5 text-[0.95rem] text-paper transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:bg-rule disabled:text-ink-faint"
          >
            {index + 1 === flat.length ? "Terminar" : "Continuar"} →
          </button>
        </div>
      </div>
    </main>
  );
}

function LessonIntro({
  lesson,
  statusBySlug,
  flat,
  onStart,
}: {
  lesson: Lesson;
  statusBySlug: Map<string, LessonStatus>;
  flat: FlatStep[];
  onStart: () => void;
}) {
  const unit = UNIT_OF.get(lesson.slug);
  const status = statusBySlug.get(lesson.slug);
  const missing = lesson.prerequisites.filter((p) => !statusBySlug.get(p)?.passed);
  const games = flat.filter((f) => f.stage === "juego").length;
  return (
    <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-8 sm:px-8">
      <Link to="/" className="text-[0.88rem] text-ink-soft hover:text-terracotta">
        ← Volver al camino
      </Link>
      <p className="eyebrow mt-8 text-terracotta">
        {lesson.level === "Pre-A1" ? "Pre-A1" : lesson.level} · {unit?.title ?? ""}
      </p>
      <h1 className="display mt-3 text-[2.8rem] leading-[0.98] sm:text-[3.6rem]">{lesson.title}</h1>
      <p className="mt-2 font-mono text-[0.8rem] uppercase tracking-[0.12em] text-ink-faint">
        {lesson.english} · {lesson.minutes} min
      </p>

      <section className="mt-8 rounded-[6px] border border-rule bg-card px-6 py-6">
        <p className="eyebrow text-azulejo">Objetivo</p>
        <p className="display mt-2 text-[1.35rem] leading-snug">{lesson.objective}</p>
        <ul className="mt-4 flex flex-col gap-1.5">
          {lesson.canDo.map((c) => (
            <li key={c} className="flex items-start gap-2 text-[0.98rem] text-ink-soft">
              <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-azulejo" />
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <p className="eyebrow text-ink-faint">Lo nuevo</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {lesson.newConcepts.map((c) => (
              <li key={c} className="rounded-full border border-rule bg-card px-3 py-1 text-[0.86rem]">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-ink-faint">Cómo se conecta</p>
          <p className="mt-2 text-[0.94rem] text-ink-soft">{lesson.connections}</p>
        </div>
      </section>

      <section className="mt-6">
        <p className="eyebrow text-ink-faint">El recorrido</p>
        <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-5">
          {lesson.sections.map((s, i) => (
            <li key={s.stage} className="rounded-[4px] border border-rule bg-card px-3 py-2.5">
              <p className="font-mono text-[0.68rem] text-ink-faint">{String(i + 1).padStart(2, "0")}</p>
              <p className="text-[0.92rem]">{STAGE_LABELS[s.stage].es}</p>
              <p className="text-[0.78rem] text-ink-faint">{s.title}</p>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-[0.85rem] text-ink-faint">
          {flat.length} actividades, {games} de ellas juegos.
        </p>
      </section>

      {missing.length ? (
        <p className="mt-6 rounded-[4px] border-l-4 border-marigold bg-marigold/10 px-4 py-3 text-[0.92rem]">
          Esta lección se apoya en{" "}
          {missing.map((m, i) => (
            <span key={m}>
              {i > 0 ? " y " : ""}
              <Link to="/lecciones/$lessonSlug" params={{ lessonSlug: m }} className="underline underline-offset-4">
                {LESSONS_BY_SLUG.get(m)?.title ?? m}
              </Link>
            </span>
          ))}
          . Puedes empezarla igual, pero te será más fácil después.
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={onStart}
          className="rounded-full bg-ink px-7 py-3.5 text-[1.02rem] text-paper transition-transform hover:-translate-y-0.5"
        >
          {status ? "Repetir la lección" : "Empezar la lección"} →
        </button>
        {status ? (
          <p className="text-[0.9rem] text-ink-soft">
            {status.passed ? "Superada" : "En curso"} · mejor evaluación {Math.round((status.bestEvaluation ?? 0) * 100)}%
          </p>
        ) : null}
      </div>
    </main>
  );
}

function Bar({ value }: { value: number }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-rule/60">
      <div className="h-full rounded-full bg-azulejo transition-[width] duration-700" style={{ width: `${Math.round(value * 100)}%` }} />
    </div>
  );
}

function LessonSummary({
  lesson,
  flat,
  results,
  saved,
  onRetrySave,
  onRestart,
}: {
  lesson: Lesson;
  flat: FlatStep[];
  results: Record<number, StepResult>;
  saved: "idle" | "saving" | "saved" | "error";
  onRetrySave: () => void;
  onRestart: () => void;
}) {
  const { t, sums } = tallies(flat, results);
  const evalScore = t.evaluation.total ? sums.evaluation / t.evaluation.total : 0;
  const passed = evalScore >= PASS_MARK;
  const nextLesson = LESSON_ORDER[LESSON_ORDER.findIndex((l) => l.slug === lesson.slug) + 1];
  const rows: { key: keyof typeof sums; label: string; note: string }[] = [
    { key: "recognition", label: CAPACITY_LABELS.reconocimiento, note: "Elegir la opción correcta. No cuenta como dominio." },
    { key: "comprehension", label: CAPACITY_LABELS.comprension, note: "Entender lo que oyes o lees." },
    { key: "production", label: "Producción", note: "Recordar, construir y aplicar sin opciones." },
    { key: "communication", label: CAPACITY_LABELS.comunicacion, note: "Hablar y escribir para cumplir una tarea." },
  ];

  return (
    <main className="mx-auto w-full max-w-3xl px-5 pb-20 pt-10 sm:px-8">
      <p className="eyebrow text-terracotta">{lesson.title}</p>
      <h1 className="display pop mt-3 text-[2.8rem] leading-[0.98] sm:text-[3.4rem]">
        {passed ? "¡Lección superada!" : "Lección completada"}
      </h1>
      <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
        {passed
          ? "Demostraste el objetivo en la evaluación final, con material nuevo y sin pistas."
          : `En la evaluación final lograste ${Math.round(evalScore * 100)}%. Con ${Math.round(PASS_MARK * 100)}% la lección queda superada: repítela cuando quieras, las actividades cambian de orden.`}
      </p>

      <section className="mt-8 rounded-[6px] border border-rule bg-card px-6 py-6">
        <div className="flex items-baseline justify-between gap-4">
          <p className="eyebrow text-azulejo">Evidencia de aprendizaje</p>
          <p className="display text-[1.6rem]">{Math.round(evalScore * 100)}%</p>
        </div>
        <p className="text-[0.85rem] text-ink-faint">Evaluación final</p>
        <ul className="mt-5 flex flex-col gap-4">
          {rows
            .filter((r) => t[r.key].total > 0)
            .map((r) => (
              <li key={r.key}>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[0.98rem]">{r.label}</p>
                  <p className="font-mono text-[0.8rem] text-ink-soft">{Math.round((sums[r.key] / t[r.key].total) * 100)}%</p>
                </div>
                <Bar value={sums[r.key] / t[r.key].total} />
                <p className="mt-1 text-[0.8rem] text-ink-faint">{r.note}</p>
              </li>
            ))}
        </ul>
      </section>

      <section className="mt-6">
        <p className="eyebrow text-ink-faint">{passed ? "Ahora puedes" : "Lo que estás practicando"}</p>
        <ul className="mt-2 flex flex-col gap-1.5">
          {lesson.canDo.map((c) => (
            <li key={c} className="flex items-start gap-2 text-[0.98rem]">
              <span aria-hidden="true" className={passed ? "text-olive" : "text-ink-faint"}>
                {passed ? "✓" : "○"}
              </span>
              {c}
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-6 text-[0.85rem] text-ink-faint" role="status">
        {saved === "saving" ? "Guardando tu progreso…" : saved === "saved" ? "Progreso guardado." : null}
        {saved === "error" ? (
          <>
            No se pudo guardar tu progreso.{" "}
            <button type="button" onClick={onRetrySave} className="underline underline-offset-4">
              Intentar de nuevo
            </button>
          </>
        ) : null}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {nextLesson ? (
          <Link
            to="/lecciones/$lessonSlug"
            params={{ lessonSlug: nextLesson.slug }}
            className="rounded-full bg-ink px-6 py-3 text-[0.98rem] text-paper transition-transform hover:-translate-y-0.5"
          >
            Siguiente: {nextLesson.title} →
          </Link>
        ) : null}
        <button type="button" onClick={onRestart} className="rounded-full border border-rule bg-card px-5 py-3 text-[0.95rem] text-ink-soft hover:border-ink-faint hover:text-ink">
          Repetir
        </button>
        <Link to="/" className="px-2 text-[0.95rem] text-ink-soft underline-offset-4 hover:underline">
          Volver al camino
        </Link>
      </div>
      <p className="mt-8 text-[0.82rem] text-ink-faint">Nivel: {LEVEL_NAMES[UNIT_OF.get(lesson.slug)?.level ?? lesson.level]}</p>
    </main>
  );
}
