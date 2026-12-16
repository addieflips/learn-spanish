// A unit's lessons, with the one recommended next lesson first (Blueprint §4.4).
// Lessons are never locked (M2): every lesson can be opened.
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ExploreNav } from "~/components/SectionNav";
import { getUnitOverview } from "~/server/functions";
import type { LessonListItem } from "~/server/lessons.server";
import { useT, useUiLang } from "~/lib/ui-language";

export const Route = createFileRoute("/unidad/$unitSlug")({
  loader: async ({ params }) => {
    const unit = await getUnitOverview({ data: { unitSlug: params.unitSlug } });
    if (!unit) throw notFound();
    return unit;
  },
  staleTime: 0,
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `Unidad ${loaderData.unit.number}: ${loaderData.unit.title} · Sobremesa` : "Sobremesa" }],
  }),
  component: UnitPage,
  pendingComponent: UnitPending,
  notFoundComponent: UnitNotFound,
  errorComponent: (props) => <ErrorScreen {...props} area="unit" />,
});

const STATUS_LABEL: Record<LessonListItem["status"], string> = {
  nueva: "Sin empezar",
  "en-curso": "En curso",
  terminada: "Terminada",
};

function UnitPage() {
  const t = useT();
  const lang = useUiLang();
  const { unit, lessons, nextSlug, assumed } = Route.useLoaderData();
  const next = lessons.find((l) => l.slug === nextSlug) ?? null;
  const finished = lessons.filter((l) => l.status === "terminada").length;

  return (
    <>
    <ExploreNav />
    <main className="mx-auto w-full max-w-3xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
      <p className="eyebrow text-terracotta">
        {unit.course} · Unidad {unit.number}
      </p>
      <h1 lang="es" className="display mt-3 text-[2.4rem] leading-[1] sm:text-[3.2rem]">
        {unit.title}
      </h1>
      {lang === "en" ? <p className="mt-2 text-ink-soft">{unit.english}</p> : null}
      <p className="mt-5 max-w-xl leading-relaxed text-ink">{unit.purpose}</p>
      {unit.note ? (
        <p className="mt-4 max-w-xl border-l-2 border-marigold/70 pl-4 text-[0.95rem] leading-relaxed text-ink-soft">{unit.note}</p>
      ) : null}
      {assumed ? (
        <p className="mt-4 max-w-xl border-l-2 border-olive/70 pl-4 text-[0.95rem] leading-relaxed text-ink-soft">
          {t(
            "Your check showed you already know this unit, so Tu camino skips it when it suggests what's next. Every lesson here stays open if you'd like a refresher; it was placed out, not marked as mastered.",
            [
              "Tu comprobación mostró que ya conoces esta unidad, así que Tu camino la salta al sugerir lo siguiente. Todas las lecciones siguen abiertas si quieres repasar; se saltó, no se marcó como dominada.",
              "Su comprobación mostró que ya conoce esta unidad, así que Tu camino la salta al sugerir lo siguiente. Todas las lecciones siguen abiertas si quiere repasar; se saltó, no se marcó como dominada.",
            ],
          )}
        </p>
      ) : null}

      {next ? (
        <section className="mt-9 rounded-[4px] border border-rule bg-card px-5 py-5 sm:px-7" aria-labelledby="next-lesson">
          <p id="next-lesson" className="eyebrow text-olive">
            {next.status === "en-curso" ? t("Pick up where you left off", ["Sigue donde te quedaste", "Siga donde se quedó"]) : t("Your next lesson", ["Tu siguiente lección", "Su siguiente lección"])}
          </p>
          <h2 lang="es" className="display mt-2 text-[1.7rem] leading-tight">
            {next.title}
          </h2>
          <p className="mt-1.5 text-[0.95rem] text-ink-soft">{next.objective}</p>
          <Link
            to="/leccion/$lessonSlug"
            params={{ lessonSlug: next.slug }}
            className="letterpress mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            {next.status === "en-curso" ? t("Continue", ["Sigue", "Siga"]) : t("Start", ["Empieza", "Empiece"])} · {next.minutes} min <span aria-hidden="true">→</span>
          </Link>
        </section>
      ) : (
        <section className="mt-9 rounded-[4px] border border-olive/50 bg-card px-5 py-5 sm:px-7">
          <p className="eyebrow text-olive">Unidad terminada</p>
          <p className="mt-2 text-ink">
            {t(
              "You've finished every lesson in this unit. What you learned comes back in review on later days; finishing is not the same as mastering, and that's fine.",
              [
                "Terminaste todas las lecciones de esta unidad. Lo que aprendiste vuelve en el repaso otros días; terminar no es lo mismo que dominar, y está bien.",
                "Terminó todas las lecciones de esta unidad. Lo que aprendió vuelve en el repaso otros días; terminar no es lo mismo que dominar, y está bien.",
              ],
            )}
          </p>
        </section>
      )}

      <section className="mt-12" aria-labelledby="all-lessons">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="all-lessons" className="eyebrow text-ink-faint">
            Las lecciones
          </h2>
          <p className="font-mono text-[0.75rem] text-ink-faint">
            {t(`${finished} of ${lessons.length} finished`, `${finished} de ${lessons.length} terminadas`)}
          </p>
        </div>
        <ol className="mt-3 divide-y divide-rule border-y border-rule">
          {lessons.map((lesson, i) => (
            <li key={lesson.slug}>
              <Link
                to="/leccion/$lessonSlug"
                params={{ lessonSlug: lesson.slug }}
                className="group flex items-start gap-4 py-4 transition-colors hover:bg-card/60"
              >
                <span
                  className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-[0.78rem]"
                  style={{
                    borderColor: lesson.status === "terminada" ? "var(--color-olive)" : "var(--color-rule)",
                    backgroundColor: lesson.status === "terminada" ? "var(--color-olive)" : "transparent",
                    color: lesson.status === "terminada" ? "var(--color-paper)" : "var(--color-ink-soft)",
                  }}
                  aria-hidden="true"
                >
                  {lesson.status === "terminada" ? "✓" : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span lang="es" className="block text-[1.05rem] text-ink group-hover:text-terracotta">
                    {lesson.title}
                  </span>
                  <span className="mt-0.5 block text-[0.88rem] text-ink-soft">{lesson.objective}</span>
                </span>
                <span className="shrink-0 text-right font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink-faint">
                  <span className="block">{STATUS_LABEL[lesson.status]}</span>
                  <span className="mt-0.5 block normal-case tracking-normal">
                    {lesson.status === "en-curso" ? `${lesson.done}/${lesson.total}` : `${lesson.minutes} min`}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-[0.85rem] text-ink-faint">
          Every lesson is open. They're in the order that builds best, and the next one is always suggested above.
        </p>
      </section>
    </main>
    </>
  );
}

function UnitPending() {
  const t = useT();
  return (
    <main className="mx-auto w-full max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14" aria-busy="true" aria-label={t("Loading the unit", "Cargando la unidad")}>
      <div className="h-3 w-48 animate-pulse rounded bg-paper-deep" />
      <div className="mt-4 h-12 w-3/4 animate-pulse rounded bg-paper-deep" />
      <div className="mt-9 h-40 animate-pulse rounded-[4px] border border-rule bg-card" />
      <div className="mt-12 space-y-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-14 animate-pulse rounded bg-paper-deep/60" />
        ))}
      </div>
    </main>
  );
}

function UnitNotFound() {
  const t = useT();
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8">
      <p className="eyebrow text-terracotta">Unidad no encontrada</p>
      <h1 className="display mt-4 text-[2.6rem] leading-[1]">{t("No unit at this address", "No hay ninguna unidad en esta dirección")}</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">{t("The link may be out of date. Unidad 1 is the place to start.", "Puede que el enlace sea antiguo. La Unidad 1 es el lugar para empezar.")}</p>
      <Link
        to="/unidad/$unitSlug"
        params={{ unitSlug: "u01" }}
        className="mt-9 inline-block rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
      >
        {t("Go to Unidad 1", "Ir a la Unidad 1")}
      </Link>
    </section>
  );
}
