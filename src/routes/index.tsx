import { Link, createFileRoute } from "@tanstack/react-router";
import { Azulejo } from "~/components/Azulejo";
import { ProgressBar } from "~/components/ProgressBar";
import { LESSON_ORDER, LEVEL_NAMES, UNITS, lessonsOfUnit } from "~/lib/lessons/curriculum";
import type { Lesson, LessonKind, Unit } from "~/lib/lessons/types";
import { getLearnHome } from "~/server/functions";
import type { LessonStatus } from "~/server/lessons.server";

export const Route = createFileRoute("/")({
  loader: () => getLearnHome(),
  component: LearnPage,
});

const KIND_LABEL: Record<LessonKind, string> = {
  pronunciacion: "Pronunciación",
  vocabulario: "Vocabulario",
  gramatica: "Gramática",
  situacion: "Situación real",
  comprension: "Comprensión",
  conversacion: "Conversación",
};

const HERO_STEPS = [
  { label: "Arma la frase", es: "¿Me da dos tacos de pastor?", rotate: -6, x: 0, y: 0, accent: "var(--color-terracotta)" },
  { label: "Simulación · taquería", es: "—¿Qué le sirvo? —Quisiera…", rotate: 3, x: 30, y: 74, accent: "var(--color-marigold)" },
  { label: "Escucha", es: "¿pero o perro?", rotate: -2, x: 10, y: 150, accent: "var(--color-azulejo)" },
];

const HOW = [
  { n: "01", es: "Aprende", title: "A clear explanation, with real examples", body: "Every lesson starts by teaching one thing: words, a structure or a sound, in context and with audio in Mexican Spanish." },
  { n: "02", es: "Practica", title: "Practice with less and less help", body: "Build sentences, fill gaps, fix mistakes and transform phrases until the structure feels natural." },
  { n: "03", es: "Juega", title: "Games with a learning goal", body: "Sentence puzzles, listening challenges, conversations to put in order and situations to play through." },
  { n: "04", es: "Úsalo", title: "Use it somewhere new", body: "A simulated situation or a short text where you decide what to say, not just pick an answer." },
  { n: "05", es: "Demuéstralo", title: "Proof, not points", body: "A final check on new material, without hints. Recognising an answer and producing it are scored separately." },
];

function pickNext(statuses: Map<string, LessonStatus>): Lesson | undefined {
  // First lesson not yet passed whose prerequisites are passed; else the first not passed.
  const ready = LESSON_ORDER.find((l) => !statuses.get(l.slug)?.passed && l.prerequisites.every((p) => statuses.get(p)?.passed));
  return ready ?? LESSON_ORDER.find((l) => !statuses.get(l.slug)?.passed);
}

function StatusMark({ status, isNext }: { status?: LessonStatus; isNext: boolean }) {
  if (status?.passed)
    return (
      <span aria-label="Superada" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-olive text-[0.8rem] text-paper">
        ✓
      </span>
    );
  if (status)
    return (
      <span aria-label="En curso" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-marigold">
        <span className="h-2.5 w-2.5 rounded-full bg-marigold" />
      </span>
    );
  return (
    <span
      aria-label={isNext ? "Siguiente" : "Nueva"}
      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 ${isNext ? "border-terracotta" : "border-rule"}`}
    >
      {isNext ? <span className="h-2.5 w-2.5 rounded-full bg-terracotta" /> : null}
    </span>
  );
}

function UnitCard({ unit, statuses, nextSlug }: { unit: Unit; statuses: Map<string, LessonStatus>; nextSlug?: string }) {
  const lessons = lessonsOfUnit(unit);
  const passed = lessons.filter((l) => statuses.get(l.slug)?.passed).length;
  if (lessons.length === 0) return null;
  return (
    <article className="flex flex-col rounded-[6px] border border-rule bg-card">
      <div className="border-b border-rule px-6 pb-4 pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="eyebrow text-terracotta">Unidad</p>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-faint">
            {passed}/{lessons.length} superadas
          </p>
        </div>
        <h3 className="display mt-2 text-[1.75rem] leading-tight">{unit.title}</h3>
        <p className="mt-0.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">{unit.english}</p>
        <p className="mt-2 text-[0.92rem] text-ink-soft">{unit.summary}</p>
        <ProgressBar total={lessons.length} filled={passed} color="var(--color-olive)" className="mt-3 text-ink" height={4} />
      </div>
      <ol className="flex flex-col">
        {lessons.map((lesson) => {
          const status = statuses.get(lesson.slug);
          const isNext = lesson.slug === nextSlug;
          return (
            <li key={lesson.slug} className="border-b border-rule/70 last:border-b-0">
              <Link
                to="/lecciones/$lessonSlug"
                params={{ lessonSlug: lesson.slug }}
                className={`group flex items-center gap-4 px-6 py-3.5 transition-colors hover:bg-paper ${isNext ? "bg-terracotta/[0.05]" : ""}`}
              >
                <StatusMark status={status} isNext={isNext} />
                <div className="min-w-0 flex-1">
                  <p className="text-[1rem] leading-snug group-hover:text-terracotta">{lesson.title}</p>
                  <p className="text-[0.8rem] text-ink-faint">
                    {KIND_LABEL[lesson.kind]} · {lesson.minutes} min
                    {status && !status.passed ? ` · evaluación ${Math.round((status.bestEvaluation ?? 0) * 100)}%` : ""}
                    {isNext ? <span className="ml-1 text-terracotta">· siguiente</span> : null}
                  </p>
                </div>
                <span aria-hidden="true" className="text-ink-faint transition-transform group-hover:translate-x-1 group-hover:text-terracotta">
                  →
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </article>
  );
}

function LearnPage() {
  const data = Route.useLoaderData();
  const statuses = new Map(data.lessons.map((s) => [s.slug, s]));
  const next = pickNext(statuses);
  const passedCount = data.lessons.filter((s) => s.passed).length;
  const started = data.lessons.length > 0;
  const levels = [...new Set(UNITS.map((u) => u.level))];

  return (
    <main>
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-[-60px] h-[420px] w-[520px] text-azulejo">
          <Azulejo size={52} opacity={0.14} />
        </div>
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-y-14 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-12 md:gap-x-10 md:pb-20 md:pt-20">
          <div className="md:col-span-7">
            <p className="eyebrow rise text-terracotta">Español de México · de Pre-A1 a C1</p>
            <h1 className="display mt-5 text-[3.2rem] leading-[0.92] sm:text-[4.4rem] md:text-[4.9rem]">
              <span className="rise block" style={{ animationDelay: "60ms" }}>
                Aprende,
              </span>
              <span className="rise display-italic block text-terracotta" style={{ animationDelay: "150ms" }}>
                juega y úsalo
              </span>
              <span className="rise block" style={{ animationDelay: "240ms" }}>
                de verdad.
              </span>
            </h1>
            <p className="rise mt-7 max-w-lg text-[1.08rem] leading-relaxed text-ink-soft" style={{ animationDelay: "330ms" }}>
              Lessons that teach one thing at a time, practice that builds real sentences, games with a purpose, and
              situations where you decide what to say: from your first <span className="display-italic text-ink">hola</span>{" "}
              to a call at work.
            </p>
            <div className="rise mt-9 flex flex-wrap items-center gap-4" style={{ animationDelay: "420ms" }}>
              {next ? (
                <Link
                  to="/lecciones/$lessonSlug"
                  params={{ lessonSlug: next.slug }}
                  className="letterpress group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-paper transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="text-[1.02rem]">{started ? `Continuar: ${next.title}` : `Empezar: ${next.title}`}</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              ) : null}
              <a
                href="#camino"
                className="text-[0.98rem] text-ink-soft underline decoration-rule decoration-2 underline-offset-[6px] transition-colors hover:text-terracotta hover:decoration-terracotta"
              >
                Ver el camino completo
              </a>
            </div>
          </div>
          <div className="relative hidden md:col-span-5 md:block">
            <div className="relative mx-auto h-[290px] w-full max-w-[340px]">
              {HERO_STEPS.map((card, i) => (
                <div key={card.label} className="absolute" style={{ transform: `rotate(${card.rotate}deg) translate(${card.x}px, ${card.y}px)` }}>
                  <article
                    className="rise w-[270px] rounded-[4px] border border-rule bg-card px-6 py-5 shadow-[0_24px_36px_-30px_rgba(36,28,21,0.75)]"
                    style={{ animationDelay: `${400 + i * 120}ms` }}
                  >
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.14em]" style={{ color: card.accent }}>
                      {card.label}
                    </p>
                    <p className="display mt-2 text-[1.45rem] leading-snug">{card.es}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative grid grid-cols-2 gap-y-6 overflow-hidden rounded-[4px] bg-ink px-6 py-7 text-paper sm:grid-cols-4 sm:gap-x-8 sm:px-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-[300px] text-marigold">
            <Azulejo size={40} opacity={0.16} />
          </div>
          <div className="relative">
            <p className="eyebrow text-paper/55">Lecciones</p>
            <p className="display mt-1.5 text-[2.6rem] leading-none tabular-nums">
              {passedCount}
              <span className="display-italic text-[1.3rem] text-paper/50">/{LESSON_ORDER.length}</span>
            </p>
            <p className="mt-2 text-[0.82rem] text-paper/60">superadas con evidencia</p>
          </div>
          <div className="relative">
            <p className="eyebrow text-paper/55">Racha</p>
            <p className="display mt-1.5 text-[2.6rem] leading-none tabular-nums">
              {data.streakDays}
              <span className="display-italic ml-1.5 text-[1.15rem] text-paper/50">{data.streakDays === 1 ? "día" : "días"}</span>
            </p>
            <p className="mt-2 text-[0.82rem] text-paper/60">{data.studiedToday ? "Hoy ya cuenta" : "Una lección hoy la mantiene"}</p>
          </div>
          <div className="relative col-span-2">
            <p className="eyebrow text-paper/55">Repaso</p>
            <p className="mt-2 text-[0.98rem] text-paper/85">
              {passedCount > 0
                ? "Mezcla lo que ya aprendiste en una práctica corta: recuperar, construir y escuchar."
                : "Cuando termines tu primera lección, aquí aparecerá tu práctica de repaso."}
            </p>
            <Link to="/repaso" className="mt-3 inline-block text-[0.92rem] text-marigold underline-offset-4 hover:underline">
              Ir al repaso →
            </Link>
          </div>
        </div>
      </section>

      <section id="camino" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
          <h2 className="display text-[2.4rem] sm:text-[3rem]">Tu camino</h2>
          <p className="max-w-md text-[0.94rem] text-ink-soft">
            Units in order, each a short sequence of lessons. Start where you like: each lesson says what it builds on.
          </p>
        </div>
        <div className="mt-10 flex flex-col gap-14">
          {levels.map((level) => {
            const units = UNITS.filter((u) => u.level === level && lessonsOfUnit(u).length > 0);
            if (units.length === 0) return null;
            return (
              <div key={level}>
                <div className="flex items-baseline gap-3">
                  <p className="font-mono text-[0.8rem] uppercase tracking-[0.14em] text-terracotta">{level}</p>
                  <h3 className="display text-[1.6rem]">{LEVEL_NAMES[level]}</h3>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {units.map((u) => (
                    <UnitCard key={u.slug} unit={u} statuses={statuses} nextSlug={next?.slug} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24 sm:px-8">
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-12">
          <div className="md:col-span-4">
            <h2 className="display sticky top-24 text-[2.4rem] leading-[0.95]">
              Cómo
              <br />
              <span className="display-italic text-azulejo">aprendes</span>
              <br />
              aquí
            </h2>
          </div>
          <ol className="md:col-span-8">
            {HOW.map((step) => (
              <li key={step.n} className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-rule py-6 first:border-t-0 first:pt-0">
                <span className="font-mono text-[0.8rem] tracking-[0.14em] text-terracotta">{step.n}</span>
                <div>
                  <p className="eyebrow text-ink-faint">{step.es}</p>
                  <h3 className="display mt-1 text-[1.45rem]">{step.title}</h3>
                  <p className="mt-2 max-w-xl text-ink-soft">{step.body}</p>
                </div>
              </li>
            ))}
            <li className="grid grid-cols-[auto_1fr] gap-x-6 border-t border-rule py-6">
              <span className="font-mono text-[0.8rem] tracking-[0.14em] text-terracotta">+</span>
              <div>
                <p className="eyebrow text-ink-faint">Repaso</p>
                <h3 className="display mt-1 text-[1.45rem]">Review that mixes what you know</h3>
                <p className="mt-2 max-w-xl text-ink-soft">
                  Short practice rounds bring back earlier lessons. Flashcards are there too, as an{" "}
                  <Link to="/tarjetas" className="underline underline-offset-4 hover:text-terracotta">
                    optional extra
                  </Link>
                  .
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>
    </main>
  );
}
