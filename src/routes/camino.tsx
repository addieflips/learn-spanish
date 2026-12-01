import { Link, createFileRoute } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ProgressBar } from "~/components/ProgressBar";
import { ExploreNav } from "~/components/SectionNav";
import { PATH_LEVELS } from "~/lib/curriculum/levels";
import { getPath } from "~/server/functions";
import type { PathOverview, PathUnit } from "~/server/lessons.server";

// Explore → Tu camino (Foundation blueprint §9.2): levels → units → lessons.
// Nothing is locked (M2). Levels and units not built yet say so, with no link.
export const Route = createFileRoute("/camino")({
  loader: () => getPath(),
  staleTime: 0,
  head: () => ({ meta: [{ title: "Tu camino · Sobremesa" }] }),
  component: CaminoPage,
  pendingComponent: CaminoPending,
  errorComponent: (props) => <ErrorScreen {...props} area="path" />,
});

function unitStatus(unit: PathUnit) {
  if (unit.lessonsFinished === unit.lessonsTotal) return "Terminada";
  if (unit.assumed) return "Placed out";
  if (unit.started) return "En curso";
  return "Sin empezar";
}

function UnitRow({ unit, recommended }: { unit: PathUnit; recommended: boolean }) {
  const done = unit.lessonsFinished === unit.lessonsTotal;
  return (
    <li>
      <Link
        to="/unidad/$unitSlug"
        params={{ unitSlug: unit.slug }}
        className={`group relative block rounded-[4px] border bg-card px-5 py-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_36px_-30px_rgba(36,28,21,0.6)] sm:px-7 ${
          recommended ? "border-olive/60" : "border-rule"
        }`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="eyebrow text-ink-faint">
            <span lang="es">{unit.course}</span> · Unidad {unit.number}
          </p>
          {recommended ? (
            <p className="eyebrow text-olive">Recommended next</p>
          ) : (
            <p className="eyebrow text-ink-faint" lang="es">
              {unitStatus(unit)}
            </p>
          )}
        </div>
        <h3 lang="es" className="display mt-2 text-[1.6rem] leading-tight group-hover:text-terracotta sm:text-[1.9rem]">
          {unit.title}
        </h3>
        <p className="mt-1 text-[0.92rem] text-ink-soft">{unit.english}</p>
        <p className="mt-3 max-w-xl text-[0.95rem] text-ink">{unit.purpose}</p>
        <div className="mt-4 flex max-w-sm items-center gap-3">
          <ProgressBar
            total={unit.lessonsTotal}
            filled={unit.lessonsFinished}
            color={done ? "var(--color-olive)" : "var(--color-ink)"}
            className="flex-1 text-ink"
          />
          <span className="shrink-0 font-mono text-[0.74rem] text-ink-faint">
            {unit.lessonsFinished} of {unit.lessonsTotal} lessons
          </span>
        </div>
      </Link>
    </li>
  );
}

/** Under Foundations: the check to skip it (D3), or what the check found. */
function CheckNote({ placement }: { placement: PathOverview["placement"] }) {
  const link = "inline-flex min-h-[44px] items-center gap-1 text-ink underline decoration-rule underline-offset-4 hover:text-terracotta";
  if (placement.status === "terminada" && !placement.inProgress) {
    const ready = placement.parts.filter((p) => p.achieved === true).length;
    return (
      <p className="mt-3 max-w-xl text-[0.92rem] text-ink-soft">
        Your check: {ready} of {placement.parts.length} parts ready.{" "}
        {placement.assumedUnits.length > 0
          ? "Units marked Placed out are skipped when we suggest what's next, and stay open. "
          : ""}
        <Link to="/comprobacion" className={link}>
          See the result <span aria-hidden="true">→</span>
        </Link>
      </p>
    );
  }
  return (
    <p className="mt-3 max-w-xl text-[0.92rem] text-ink-soft">
      {placement.inProgress ? "You've started the check to skip Foundations. " : "Already read some Spanish? "}
      <Link to="/comprobacion" className={link}>
        {placement.inProgress ? "Pick it up where you left off" : "Take the check to skip it · 10–12 min"}
        <span aria-hidden="true">→</span>
      </Link>
    </p>
  );
}

function CaminoPage() {
  const { units, nextUnitSlug, placement } = Route.useLoaderData();

  return (
    <main>
      <ExploreNav />
      <div className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow text-terracotta">Explore · el camino completo</p>
        <h1 lang="es" className="display mt-4 text-[2.6rem] leading-[0.95] sm:text-[3.4rem]">
          Tu camino
        </h1>
        <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
          The whole course, from your first letters to mastery. Every lesson is open: they're in the order that builds
          best, and the recommended one is marked. Levels we're still writing say so.
        </p>

        <ol className="mt-12 flex flex-col gap-12">
          {PATH_LEVELS.map((level) => {
            const levelUnits = units.filter((u) => u.level === level.id);
            const headingId = `nivel-${level.id}`;
            return (
              <li key={level.id}>
                <div className="border-b border-rule pb-4">
                  <p className="eyebrow text-terracotta">{level.code}</p>
                  <h2 id={headingId} className="display mt-1.5 text-[1.9rem] leading-none sm:text-[2.2rem]">
                    {level.name}
                  </h2>
                  <p className="mt-3 max-w-xl text-[0.95rem] text-ink-soft">
                    <span className="text-ink">By the end, you can: </span>
                    {level.promise.charAt(0).toLowerCase() + level.promise.slice(1)}
                  </p>
                  {level.id === "pre-a1" ? <CheckNote placement={placement} /> : null}
                </div>
                {levelUnits.length > 0 ? (
                  <>
                    <ul className="mt-5 flex flex-col gap-4">
                      {levelUnits.map((unit) => (
                        <UnitRow key={unit.slug} unit={unit} recommended={unit.slug === nextUnitSlug} />
                      ))}
                    </ul>
                    <p className="mt-4 text-[0.9rem] text-ink-faint">More units for this level are in preparation.</p>
                  </>
                ) : (
                  <p className="mt-4 text-[0.95rem] text-ink-faint">
                    <span className="eyebrow mr-2 text-ink-faint">In preparation</span>
                    These lessons aren't written yet.
                  </p>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}

function CaminoPending() {
  return (
    <main aria-busy="true" aria-label="Loading your path">
      <div className="mx-auto max-w-3xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="h-3 w-40 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-12 w-1/2 animate-pulse rounded bg-paper-deep" />
        <div className="mt-14 h-8 w-1/3 animate-pulse rounded bg-paper-deep/70" />
        <div className="mt-6 h-40 animate-pulse rounded-[4px] border border-rule bg-card" />
      </div>
    </main>
  );
}
