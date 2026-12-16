// The "Today" plan on Inicio (today-plan.ts): one button for the step that's
// next, and, when the plan has more than one step, a short numbered list that
// ticks off as the day goes. Never a backlog count, never "you missed".
import { Link } from "@tanstack/react-router";
import { sessionLengthInfo } from "~/lib/session-length";
import { USE_IT_MINUTES, reviewMinutes, type PlanLesson, type PlanStep, type TodayPlan } from "~/lib/today-plan";

const BUTTON =
  "letterpress inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1.02rem] text-paper transition-transform duration-200 hover:-translate-y-0.5";
const QUIET_LINK =
  "inline-flex min-h-[44px] items-center gap-1 text-ink underline decoration-rule underline-offset-4 hover:text-terracotta";

/** For a name that starts a sentence. */
function capitalize(text: string): string {
  return text ? text[0].toLocaleUpperCase("es") + text.slice(1) : text;
}

function stepLabel(step: PlanStep): { text: string; es?: string } {
  switch (step.kind) {
    case "repaso":
      return step.state === "hecho" ? { text: "Review done" } : { text: `Review · ${step.items} from earlier lessons` };
    case "retomar":
      return step.state === "hecho" ? { text: "Eased back in" } : { text: `Ease back in · ${step.items} from your last lessons` };
    case "ayuda":
      return step.conceptEs ? { text: "A little help with ", es: step.conceptName } : { text: `A little help with ${step.conceptName}` };
    case "leccion":
      return { text: step.lesson.status === "en-curso" ? "Finish the lesson: " : "Lesson: ", es: step.lesson.title };
    case "leccion-hecha":
      return { text: "Lesson done: ", es: step.title };
    case "usar":
      return { text: step.state === "hecho" ? "Used it in your journal: " : "Use it in your journal: ", es: step.prompt.title };
  }
}

function StepList({ steps }: { steps: PlanStep[] }) {
  return (
    <ol aria-label="Today's plan" className="mt-7 grid gap-2 border-t border-rule pt-5 text-[0.95rem]">
      {steps.map((step, i) => {
        const label = stepLabel(step);
        const done = step.state === "hecho";
        const now = step.state === "ahora";
        return (
          <li key={`${step.kind}-${i}`} className="flex items-baseline gap-3" aria-current={now ? "step" : undefined}>
            <span
              aria-hidden="true"
              className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[0.74rem] ${
                done ? "border-olive bg-olive text-paper" : now ? "border-ink text-ink" : "border-rule text-ink-faint"
              }`}
            >
              {done ? "✓" : i + 1}
            </span>
            <span className={done ? "text-ink-faint" : now ? "text-ink" : "text-ink-soft"}>
              <span className="sr-only">{done ? "Done: " : now ? "Now: " : "Then: "}</span>
              {label.text}
              {label.es ? <span lang="es">{label.es}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

function LessonStep({ lesson, partOnly, minutes, position }: { lesson: PlanLesson; partOnly: boolean; minutes: number; position: string }) {
  const inProgress = lesson.status === "en-curso";
  const action = inProgress ? "Continue the lesson" : lesson.brandNew ? "Start lesson 1" : "Next lesson";
  return (
    <>
      <p className="eyebrow text-olive">
        {position}
        {inProgress ? "Pick up where you left off" : "Your next lesson"} · Unidad {lesson.unitNumber}
      </p>
      <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
        {lesson.title}
      </h2>
      <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
        {lesson.brandNew
          ? "New to Spanish? Start at the very beginning: the letters, their names and spelling your name."
          : lesson.objective}
      </p>
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/leccion/$lessonSlug" params={{ lessonSlug: lesson.slug }} search={{ hoy: true }} className={BUTTON}>
          {action} · {lesson.minutes} min
          <span aria-hidden="true">→</span>
        </Link>
        <p className="font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink-faint">
          {inProgress ? `${lesson.done} of ${lesson.total} steps done` : `Lesson ${lesson.lessonNumber} of ${lesson.lessonsInUnit}`}
        </p>
      </div>
      {partOnly ? (
        <p className="mt-5 max-w-xl text-[0.92rem] text-ink-soft">
          With {minutes} minutes you'll do part of it. Stop after any step: it picks up right where you left off.
        </p>
      ) : null}
    </>
  );
}

function CurrentStep({ plan, step }: { plan: TodayPlan; step: PlanStep }) {
  const open = plan.steps.filter((s) => s.state !== "hecho").length;
  const index = plan.steps.indexOf(step) + 1;
  const position = plan.steps.length > 1 ? `Step ${index} of ${plan.steps.length} · ` : "";
  const minutes = sessionLengthInfo(plan.sessionLength).minutes;
  switch (step.kind) {
    case "repaso":
      return (
        <>
          <p className="eyebrow text-azulejo">{position}Start with what's due</p>
          <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
            Repaso
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            A short round of {step.items} things from your lessons, typed from memory. Bringing them back now, just as they start to fade,
            is what makes them stick
            {open > 1 ? ", and it warms you up for what comes next" : ""}.
          </p>
          <div className="mt-7">
            <Link to="/repaso" search={{ hoy: true }} className={BUTTON}>
              {open > 1 ? "Start today's session" : "Start the review"} · {reviewMinutes(step.items)} min
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </>
      );
    case "ayuda":
      return (
        <>
          <p className="eyebrow text-azulejo">{position}A little help first</p>
          <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
            Una ayuda
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            <span lang={step.conceptEs ? "es" : undefined} className="display-italic text-ink">
              {capitalize(step.conceptName)}
            </span>{" "}
            has slipped a few times. That's normal, and usually something earlier needs a quick look.{" "}
            {step.reteach ? (
              "Here it is again, explained another way, with a few questions you haven't had yet."
            ) : (
              <>
                It builds on{" "}
                <span lang={step.focusEs ? "es" : undefined} className="display-italic text-ink">
                  {step.focusName}
                </span>
                , so a short refresher on that first, then one more try.
              </>
            )}
          </p>
          <div className="mt-7">
            <Link to="/repaso" search={{ hoy: true, ayuda: true }} className={BUTTON}>
              Start the refresher · {reviewMinutes(step.items) + 1} min
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </>
      );
    case "retomar":
      return (
        <>
          <p className="eyebrow text-azulejo">{position}Welcome back</p>
          <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
            Para retomar
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            Let's ease back in with {step.items} things from{" "}
            {step.lessonTitle ? (
              <>
                <span lang="es" className="display-italic text-ink">
                  {step.lessonTitle}
                </span>
                , your last lesson
              </>
            ) : (
              "your last lessons"
            )}
            , typed from memory, with hints whenever you like. Then you'll carry on where you left off. Everything you've done is still
            here.
          </p>
          <div className="mt-7">
            <Link to="/repaso" search={{ hoy: true, retomar: true }} className={BUTTON}>
              Ease back in · {reviewMinutes(step.items)} min
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </>
      );
    case "leccion":
      return (
        <>
          {plan.welcomeBack && !plan.steps.some((s) => s.kind === "retomar") ? (
            <p className="mb-4 max-w-xl text-[0.95rem] text-ink-soft">
              Welcome back. Everything you've done is still here, just as you left it.
            </p>
          ) : null}
          <LessonStep lesson={step.lesson} partOnly={step.partOnly} minutes={minutes} position={position} />
        </>
      );
    case "usar":
      return (
        <>
          <p className="eyebrow text-terracotta">{position}Put it to use</p>
          <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
            {step.prompt.title}
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            Write a few lines in your journal with an idea from Unidad {step.prompt.unitNumber}. Using new Spanish on your own, about your
            own life, is how it becomes yours. There's no length to reach.
          </p>
          <div className="mt-7">
            <Link to="/journal/nueva" search={{ prompt: step.prompt.id, hoy: true }} className={BUTTON}>
              Write a few lines · about {USE_IT_MINUTES} min
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </>
      );
    case "leccion-hecha":
      return null;
  }
}

function AllDone({ plan, canReview }: { plan: TodayPlan; canReview: boolean }) {
  // The lesson the learner could still open, unless today's new words say rest.
  const more = plan.wordsResting ? null : plan.nextLesson;
  return (
    <>
      <p className="eyebrow text-olive">Today's plan is done</p>
      <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
        Bien hecho.
      </h2>
      <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
        Stopping here is a good choice: what you practised today comes back on another day, and that's what makes it stick. Tomorrow's plan
        will be ready when you are.
      </p>
      {more || canReview ? (
        <p className="mt-5 max-w-xl text-[0.95rem] text-ink-soft">
          Feel like more?{" "}
          {more ? (
            <Link to="/leccion/$lessonSlug" params={{ lessonSlug: more.slug }} className={QUIET_LINK}>
              <span>
                Next lesson: <span lang="es">{more.title}</span>
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <Link to="/repaso" className={QUIET_LINK}>
              Another review round <span aria-hidden="true">→</span>
            </Link>
          )}
        </p>
      ) : null}
    </>
  );
}

/** The note when today's new words already reached the day's amount (Tarjeta 06 §11): a suggestion, never a lock. */
function WordsResting({ resting }: { resting: NonNullable<TodayPlan["wordsResting"]> }) {
  return (
    <p className="mt-5 max-w-xl text-[0.95rem] text-ink-soft">
      You've met {resting.count} new words today, plenty for one day. They stick better with a rest, so the next lesson waits for tomorrow.{" "}
      <Link to="/leccion/$lessonSlug" params={{ lessonSlug: resting.lesson.slug }} className={QUIET_LINK}>
        <span>
          Open <span lang="es">{resting.lesson.title}</span> anyway
        </span>
        <span aria-hidden="true">→</span>
      </Link>
    </p>
  );
}

export function TodayCard({ plan, canReview }: { plan: TodayPlan; canReview: boolean }) {
  const accent =
    plan.current?.kind === "repaso" || plan.current?.kind === "retomar" || plan.current?.kind === "ayuda"
      ? "bg-azulejo"
      : plan.current?.kind === "usar"
        ? "bg-terracotta"
        : "bg-olive";
  return (
    <article
      aria-labelledby="next-step-title"
      className="relative overflow-hidden rounded-[4px] border border-rule bg-card px-6 py-7 shadow-[0_30px_50px_-40px_rgba(36,28,21,0.55)] sm:px-10 sm:py-9"
    >
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-[5px] ${accent}`} />
      {plan.current ? <CurrentStep plan={plan} step={plan.current} /> : <AllDone plan={plan} canReview={canReview} />}
      {plan.wordsResting ? <WordsResting resting={plan.wordsResting} /> : null}
      {plan.steps.length > 1 ? <StepList steps={plan.steps} /> : null}
      {plan.current && plan.steps.length > 1 ? (
        <p className="mt-4 font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink-faint">
          About {plan.minutesLeft} min in all · stop after any step
        </p>
      ) : null}
    </article>
  );
}
