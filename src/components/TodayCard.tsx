// The "Today" plan on Inicio (today-plan.ts): one button for the step that's
// next, and, when the plan has more than one step, a short numbered list that
// ticks off as the day goes. Never a backlog count, never "you missed".
import { Link } from "@tanstack/react-router";
import { sessionLengthInfo } from "~/lib/session-length";
import { USE_IT_MINUTES, reviewMinutes, type PlanLesson, type PlanStep, type TodayPlan } from "~/lib/today-plan";
import { useT, useUiLang, type Es } from "~/lib/ui-language";

type T = (en: string, es: Es) => string;

const BUTTON =
  "letterpress inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1.02rem] text-paper transition-transform duration-200 hover:-translate-y-0.5";
const QUIET_LINK =
  "inline-flex min-h-[44px] items-center gap-1 text-ink underline decoration-rule underline-offset-4 hover:text-terracotta";

/** For a name that starts a sentence. */
function capitalize(text: string): string {
  return text ? text[0].toLocaleUpperCase("es") + text.slice(1) : text;
}

function stepLabel(step: PlanStep, t: T): { text: string; es?: string } {
  switch (step.kind) {
    case "repaso":
      return step.state === "hecho" ? { text: t("Review done", "Repaso hecho") }
        : { text: t(`Review · ${step.items} from earlier lessons`, `Repaso · ${step.items} de lecciones anteriores`) };
    case "retomar":
      return step.state === "hecho" ? { text: t("Eased back in", "Ya retomado") }
        : { text: t(`Ease back in · ${step.items} from your last lessons`, [`Para retomar · ${step.items} de tus últimas lecciones`, `Para retomar · ${step.items} de sus últimas lecciones`]) };
    case "ayuda":
      return step.conceptEs ? { text: t("A little help with ", "Una ayuda con "), es: step.conceptName }
        : { text: t(`A little help with ${step.conceptName}`, `Una ayuda con ${step.conceptName}`) };
    case "leccion":
      return { text: step.lesson.status === "en-curso" ? t("Finish the lesson: ", ["Termina la lección: ", "Termine la lección: "]) : t("Lesson: ", "Lección: "), es: step.lesson.title };
    case "leccion-hecha":
      return { text: t("Lesson done: ", "Lección hecha: "), es: step.title };
    case "usar":
      return {
        text:
          step.state === "hecho"
            ? t("Used it in your journal: ", "Usado en el diario: ")
            : t("Use it in your journal: ", ["Úsalo en tu diario: ", "Úselo en su diario: "]),
        es: step.prompt.title,
      };
  }
}

function StepList({ steps }: { steps: PlanStep[] }) {
  const t = useT();
  return (
    <ol aria-label={t("Today's plan", "El plan de hoy")} className="mt-7 grid gap-2 border-t border-rule pt-5 text-[0.95rem]">
      {steps.map((step, i) => {
        const label = stepLabel(step, t);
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
              <span className="sr-only">{done ? t("Done: ", "Hecho: ") : now ? t("Now: ", "Ahora: ") : t("Then: ", "Después: ")}</span>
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
  const t = useT();
  const inProgress = lesson.status === "en-curso";
  const action = inProgress
    ? t("Continue the lesson", ["Sigue con la lección", "Siga con la lección"])
    : lesson.brandNew
      ? t("Start lesson 1", ["Empieza la lección 1", "Empiece la lección 1"])
      : t("Next lesson", "Siguiente lección");
  return (
    <>
      <p className="eyebrow text-olive">
        {position}
        {inProgress ? t("Pick up where you left off", ["Sigue donde te quedaste", "Siga donde se quedó"]) : t("Your next lesson", ["Tu siguiente lección", "Su siguiente lección"])} · Unidad {lesson.unitNumber}
      </p>
      <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
        {lesson.title}
      </h2>
      <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
        {lesson.brandNew
          ? t("New to Spanish? Start at the very beginning: the letters, their names and spelling your name.", [
              "¿Nuevo en español? Empieza por el principio: las letras, sus nombres y cómo deletrear tu nombre.",
              "¿Nuevo en español? Empiece por el principio: las letras, sus nombres y cómo deletrear su nombre.",
            ])
          : lesson.objective}
      </p>
      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/leccion/$lessonSlug" params={{ lessonSlug: lesson.slug }} search={{ hoy: true }} className={BUTTON}>
          {action} · {lesson.minutes} min
          <span aria-hidden="true">→</span>
        </Link>
        <p className="font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink-faint">
          {inProgress
            ? t(`${lesson.done} of ${lesson.total} steps done`, `${lesson.done} de ${lesson.total} pasos hechos`)
            : t(`Lesson ${lesson.lessonNumber} of ${lesson.lessonsInUnit}`, `Lección ${lesson.lessonNumber} de ${lesson.lessonsInUnit}`)}
        </p>
      </div>
      {partOnly ? (
        <p className="mt-5 max-w-xl text-[0.92rem] text-ink-soft">
          {t(`With ${minutes} minutes you'll do part of it. Stop after any step: it picks up right where you left off.`, [
            `Con ${minutes} minutos harás una parte. Para después de cualquier paso: sigue justo donde lo dejaste.`,
            `Con ${minutes} minutos hará una parte. Pare después de cualquier paso: sigue justo donde lo dejó.`,
          ])}
        </p>
      ) : null}
    </>
  );
}

function CurrentStep({ plan, step }: { plan: TodayPlan; step: PlanStep }) {
  const t = useT();
  const lang = useUiLang();
  const open = plan.steps.filter((s) => s.state !== "hecho").length;
  const index = plan.steps.indexOf(step) + 1;
  const position = plan.steps.length > 1 ? t(`Step ${index} of ${plan.steps.length} · `, `Paso ${index} de ${plan.steps.length} · `) : "";
  const minutes = sessionLengthInfo(plan.sessionLength).minutes;
  switch (step.kind) {
    case "repaso":
      return (
        <>
          <p className="eyebrow text-azulejo">{position}
            {t("Start with what's due", ["Empieza por lo que toca", "Empiece por lo que toca"])}
          </p>
          <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
            Repaso
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            {t(
              `A short round of ${step.items} things from your lessons, typed from memory. Bringing them back now, just as they start to fade, is what makes them stick${open > 1 ? ", and it warms you up for what comes next" : ""}.`,
              [
                `Una ronda corta de ${step.items} cosas de tus lecciones, escritas de memoria. Traerlas de vuelta ahora, justo cuando empiezan a borrarse, es lo que las fija${open > 1 ? ", y te prepara para lo que sigue" : ""}.`,
                `Una ronda corta de ${step.items} cosas de sus lecciones, escritas de memoria. Traerlas de vuelta ahora, justo cuando empiezan a borrarse, es lo que las fija${open > 1 ? ", y lo prepara para lo que sigue" : ""}.`,
              ],
            )}
          </p>
          <div className="mt-7">
            <Link to="/repaso" search={{ hoy: true }} className={BUTTON}>
              {open > 1
                ? t("Start today's session", ["Empieza la sesión de hoy", "Empiece la sesión de hoy"])
                : t("Start the review", ["Empieza el repaso", "Empiece el repaso"])}{" "}
              · {reviewMinutes(step.items)} min
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </>
      );
    case "ayuda":
      return (
        <>
          <p className="eyebrow text-azulejo">{position}
            {t("A little help first", "Primero, una ayuda")}
          </p>
          <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
            Una ayuda
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            <span lang={step.conceptEs ? "es" : undefined} className="display-italic text-ink">
              {capitalize(step.conceptName)}
            </span>{" "}
            {t("has slipped a few times. That's normal, and usually something earlier needs a quick look.", [
              "se te ha escapado varias veces. Es normal, y casi siempre algo anterior necesita un vistazo.",
              "se le ha escapado varias veces. Es normal, y casi siempre algo anterior necesita un vistazo.",
            ])}{" "}
            {step.reteach ? (
              t("Here it is again, explained another way, with a few questions you haven't had yet.", [
                "Aquí está otra vez, explicado de otra manera, con unas preguntas que aún no has visto.",
                "Aquí está otra vez, explicado de otra manera, con unas preguntas que aún no ha visto.",
              ])
            ) : (
              <>
                {t("It builds on", "Se apoya en")}{" "}
                <span lang={step.focusEs || lang === "es" ? "es" : undefined} className="display-italic text-ink">
                  {step.focusName}
                </span>
                {t(", so a short refresher on that first, then one more try.", ", así que primero un repaso corto de eso y luego otro intento.")}
              </>
            )}
          </p>
          <div className="mt-7">
            <Link to="/repaso" search={{ hoy: true, ayuda: true }} className={BUTTON}>
              {t("Start the refresher", ["Empieza el repaso corto", "Empiece el repaso corto"])} · {reviewMinutes(step.items) + 1} min
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </>
      );
    case "retomar":
      return (
        <>
          <p className="eyebrow text-azulejo">{position}
            {t("Welcome back", ["Qué gusto verte", "Qué gusto verlo"])}
          </p>
          <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
            Para retomar
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            {t(`Let's ease back in with ${step.items} things from `, `Retomemos con ${step.items} cosas de `)}
            {step.lessonTitle ? (
              <>
                <span lang="es" className="display-italic text-ink">
                  {step.lessonTitle}
                </span>
                {t(", your last lesson", [", tu última lección", ", su última lección"])}
              </>
            ) : (
              t("your last lessons", ["tus últimas lecciones", "sus últimas lecciones"])
            )}
            {t(
              ", typed from memory, with hints whenever you like. Then you'll carry on where you left off. Everything you've done is still here.",
              [
                ", escritas de memoria, con pistas cuando quieras. Luego sigues donde te quedaste. Todo lo que has hecho sigue aquí.",
                ", escritas de memoria, con pistas cuando quiera. Luego sigue donde se quedó. Todo lo que ha hecho sigue aquí.",
              ],
            )}
          </p>
          <div className="mt-7">
            <Link to="/repaso" search={{ hoy: true, retomar: true }} className={BUTTON}>
              {t("Ease back in", "Retomar")} · {reviewMinutes(step.items)} min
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
              {t("Welcome back. Everything you've done is still here, just as you left it.", [
                "Qué gusto verte. Todo lo que has hecho sigue aquí, tal como lo dejaste.",
                "Qué gusto verlo. Todo lo que ha hecho sigue aquí, tal como lo dejó.",
              ])}
            </p>
          ) : null}
          <LessonStep lesson={step.lesson} partOnly={step.partOnly} minutes={minutes} position={position} />
        </>
      );
    case "usar":
      return (
        <>
          <p className="eyebrow text-terracotta">{position}
            {t("Put it to use", ["Ponlo en práctica", "Póngalo en práctica"])}
          </p>
          <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
            {step.prompt.title}
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            {t(
              `Write a few lines in your journal with an idea from Unidad ${step.prompt.unitNumber}. Using new Spanish on your own, about your own life, is how it becomes yours. There's no length to reach.`,
              [
                `Escribe unas líneas en tu diario con una idea de la Unidad ${step.prompt.unitNumber}. Usar el español nuevo por tu cuenta, sobre tu propia vida, es lo que lo hace tuyo. No hay un largo que alcanzar.`,
                `Escriba unas líneas en su diario con una idea de la Unidad ${step.prompt.unitNumber}. Usar el español nuevo por su cuenta, sobre su propia vida, es lo que lo hace suyo. No hay un largo que alcanzar.`,
              ],
            )}
          </p>
          <div className="mt-7">
            <Link to="/journal/nueva" search={{ prompt: step.prompt.id, hoy: true }} className={BUTTON}>
              {t("Write a few lines", ["Escribe unas líneas", "Escriba unas líneas"])} · {t("about", "unos")} {USE_IT_MINUTES} min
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
  const t = useT();
  return (
    <>
      <p className="eyebrow text-olive">{t("Today's plan is done", "El plan de hoy está hecho")}</p>
      <h2 id="next-step-title" lang="es" className="display mt-3 text-[2rem] leading-[1.02] sm:text-[2.6rem]">
        Bien hecho.
      </h2>
      <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
        {t(
          "Stopping here is a good choice: what you practised today comes back on another day, and that's what makes it stick. Tomorrow's plan will be ready when you are.",
          [
            "Parar aquí es buena idea: lo que practicaste hoy vuelve otro día, y eso es lo que lo fija. El plan de mañana estará listo cuando tú lo estés.",
            "Parar aquí es buena idea: lo que practicó hoy vuelve otro día, y eso es lo que lo fija. El plan de mañana estará listo cuando usted lo esté.",
          ],
        )}
      </p>
      {more || canReview ? (
        <p className="mt-5 max-w-xl text-[0.95rem] text-ink-soft">
          {t("Feel like more?", ["¿Quieres más?", "¿Quiere más?"])}{" "}
          {more ? (
            <Link to="/leccion/$lessonSlug" params={{ lessonSlug: more.slug }} className={QUIET_LINK}>
              <span>
                {t("Next lesson: ", "Siguiente lección: ")}
                <span lang="es">{more.title}</span>
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <Link to="/repaso" className={QUIET_LINK}>
              {t("Another review round", "Otra ronda de repaso")} <span aria-hidden="true">→</span>
            </Link>
          )}
        </p>
      ) : null}
    </>
  );
}

/** The note when today's new words already reached the day's amount (Tarjeta 06 §11): a suggestion, never a lock. */
function WordsResting({ resting }: { resting: NonNullable<TodayPlan["wordsResting"]> }) {
  const t = useT();
  return (
    <p className="mt-5 max-w-xl text-[0.95rem] text-ink-soft">
      {t(
        `You've met ${resting.count} new words today, plenty for one day. They stick better with a rest, so the next lesson waits for tomorrow.`,
        [
          `Hoy conociste ${resting.count} palabras nuevas, bastantes para un día. Se fijan mejor con un descanso, así que la siguiente lección espera a mañana.`,
          `Hoy conoció ${resting.count} palabras nuevas, bastantes para un día. Se fijan mejor con un descanso, así que la siguiente lección espera a mañana.`,
        ],
      )}{" "}
      <Link to="/leccion/$lessonSlug" params={{ lessonSlug: resting.lesson.slug }} className={QUIET_LINK}>
        <span>
          {t("Open ", ["Abre ", "Abra "])}
          <span lang="es">{resting.lesson.title}</span>
          {t(" anyway", " de todos modos")}
        </span>
        <span aria-hidden="true">→</span>
      </Link>
    </p>
  );
}

export function TodayCard({ plan, canReview }: { plan: TodayPlan; canReview: boolean }) {
  const t = useT();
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
          {t(`About ${plan.minutesLeft} min in all · stop after any step`, [
            `Unos ${plan.minutesLeft} min en total · para después de cualquier paso`,
            `Unos ${plan.minutesLeft} min en total · pare después de cualquier paso`,
          ])}
        </p>
      ) : null}
    </article>
  );
}
