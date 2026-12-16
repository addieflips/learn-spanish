// A round of sound practice (Tarjeta 07 §8, §10): a reminder of the pattern,
// then up to 5, 8 or 12 items. Full screen like Repaso. Each answer saves as
// it's given: leaving at any point loses nothing, and there's no timer.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { BlockView } from "~/components/lesson/Blocks";
import { GradedView } from "~/components/lesson/Graded";
import { touchSitting } from "~/lib/session-length";
import { getTallerReadingVersion, getTallerSession, submitTallerAnswer } from "~/server/functions";
import { useT } from "~/lib/ui-language";
import type { TallerSession } from "~/server/taller.server";

export const Route = createFileRoute("/sonidos/practica/$patternId")({
  loader: ({ params }) => getTallerSession({ data: { patternId: params.patternId } }),
  staleTime: 0,
  gcTime: 0,
  head: () => ({ meta: [{ title: "Sonidos · Sobremesa" }] }),
  component: PracticePage,
  pendingComponent: Pending,
  errorComponent: (props) => (
    <Shell>
      <ErrorScreen {...props} area="taller" />
    </Shell>
  ),
});

function Shell({ children }: { children: ReactNode }) {
  return <main className="min-h-dvh bg-paper text-ink">{children}</main>;
}

function Leave() {
  const t = useT();
  return (
    <Link
      to="/sonidos"
      className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3.5 py-1.5 text-[0.88rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
      aria-label={t("Leave sound practice. Every answer so far is saved.", "Salir de la práctica de sonidos. Cada respuesta hasta ahora está guardada.")}
    >
      <span aria-hidden="true">←</span> {t("Leave", "Salir")}
    </Link>
  );
}

function PracticePage() {
  const session = Route.useLoaderData();
  const [round, setRound] = useState(0);
  if (!session) {
    return (
      <Shell>
        <div className="mx-auto max-w-2xl px-5 py-16">
          <Leave />
          <h1 className="display mt-8 text-[2.2rem]">That practice doesn't exist</h1>
        </div>
      </Shell>
    );
  }
  return (
    <Shell>
      <Round key={`${round}-${session.items.map((i) => i.ref).join(",")}`} session={session} onAgain={() => setRound((r) => r + 1)} />
    </Shell>
  );
}

function Round({ session, onAgain }: { session: TallerSession; onAgain: () => void }) {
  const t = useT();
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const items = session.items;
  const item = items[index];
  const last = index === items.length - 1;

  useEffect(() => {
    if (started) headingRef.current?.focus();
  }, [index, started]);
  useEffect(() => {
    if (started) touchSitting();
  }, [index, started, done]);

  if (done) return <Summary session={session} results={results} onAgain={onAgain} />;

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10 pt-4 sm:px-8 sm:pt-6">
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <Leave />
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint">{t("No timer · stop any time", ["Sin reloj · para cuando quieras", "Sin reloj · pare cuando quiera"])}</p>
        </div>
        <div>
          <p className="eyebrow text-azulejo" lang="es">
            Taller de sonidos
          </p>
          <h1 className="display mt-1 text-[1.6rem] leading-tight sm:text-[1.9rem]">{session.pattern.title}</h1>
          {started && items.length ? (
            <div
              className="mt-3 flex gap-1"
              role="progressbar"
              aria-label={t("Practice progress", "Progreso de la práctica")}
              aria-valuemin={0}
              aria-valuemax={items.length}
              aria-valuenow={index}
              aria-valuetext={t(`Activity ${Math.min(index + 1, items.length)} of ${items.length}`, `Actividad ${Math.min(index + 1, items.length)} de ${items.length}`)}
            >
              {items.map((_, i) => (
                <span
                  key={i}
                  className="h-[4px] flex-1 rounded-full transition-colors duration-300"
                  style={{ backgroundColor: i < index ? "var(--color-azulejo)" : i === index ? "rgba(36,28,21,0.45)" : "rgba(36,28,21,0.12)" }}
                />
              ))}
            </div>
          ) : null}
        </div>
      </header>

      {!started ? (
        <section className="slide-in mt-6 flex-1" aria-label={t("A quick reminder", "Un recordatorio rápido")}>
          {session.alternative ? (
            <>
              <p className="text-[0.95rem] text-ink-soft">{t("This one has been tricky lately. Here's another way to look at it:", "Este ha costado últimamente. Aquí va otra manera de verlo:")}</p>
              <div className="mt-4 flex flex-col gap-4">
                {session.alternative.map((b, i) => (
                  <BlockView key={`a${i}`} block={b} />
                ))}
              </div>
              <details className="mt-5">
                <summary className="cursor-pointer text-[0.92rem] text-ink-soft underline decoration-rule underline-offset-4">{t("The usual explanation", "La explicación de siempre")}</summary>
                <div className="mt-3 flex flex-col gap-4">
                  {session.pattern.explanation.map((b, i) => (
                    <BlockView key={`e${i}`} block={b} />
                  ))}
                </div>
              </details>
            </>
          ) : (
            <div className="flex flex-col gap-4">
              {session.pattern.explanation.map((b, i) => (
                <BlockView key={i} block={b} />
              ))}
            </div>
          )}
          <div className="mt-8">
            {items.length ? (
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="letterpress inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
              >
                {t(`Start: ${items.length} short ${items.length === 1 ? "activity" : "activities"}`, [`Empieza: ${items.length} ${items.length === 1 ? "actividad corta" : "actividades cortas"}`, `Empiece: ${items.length} ${items.length === 1 ? "actividad corta" : "actividades cortas"}`])}{" "}
                <span aria-hidden="true">→</span>
              </button>
            ) : (
              <p className="text-ink-soft">{t("The activities for this pattern need recordings that aren't ready yet. Try another pattern.", ["Las actividades de este patrón necesitan grabaciones que aún no están listas. Prueba otro patrón.", "Las actividades de este patrón necesitan grabaciones que aún no están listas. Pruebe otro patrón."])}</p>
            )}
          </div>
        </section>
      ) : (
        <section className="mt-6 flex-1" aria-labelledby="activity-heading">
          <p className="eyebrow text-azulejo">
            {index + 1} {t("of", "de")} {items.length}
          </p>
          <GradedView
            key={item.ref}
            activity={item.activity}
            headingRef={headingRef}
            submit={(answer) => submitTallerAnswer({ data: { ref: item.ref, ...answer } })}
            loadReading={() => getTallerReadingVersion({ data: { ref: item.ref } })}
            onAnswered={(correct) => setResults((r) => [...r, correct])}
            onDone={() => (last ? setDone(true) : setIndex((i) => i + 1))}
            doneLabel={last ? t("Finish", ["Termina", "Termine"]) : t("Continue", ["Sigue", "Siga"])}
          />
        </section>
      )}
    </div>
  );
}

function Summary({ session, results, onAgain }: { session: TallerSession; results: boolean[]; onAgain: () => void }) {
  const t = useT();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  const again = async () => {
    setLoading(true);
    try {
      await router.invalidate();
      onAgain();
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col justify-center px-5 py-16 sm:px-8">
      <p className="eyebrow pop text-azulejo">{session.pattern.title}</p>
      <h1 ref={headingRef} tabIndex={-1} lang="es" className="display pop mt-4 text-[2.6rem] leading-[1] outline-none sm:text-[3.2rem]">
        Bien hecho.
      </h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        {t("Everything is saved.", "Todo está guardado.")}{" "}
        {results.some((r) => !r)
          ? t("What was tricky comes back in a later round, with easier steps first.", "Lo que costó vuelve en otra ronda, con pasos más fáciles primero.")
          : t("Next time this pattern comes back with newer, harder words.", "La próxima vez este patrón vuelve con palabras nuevas y más difíciles.")}
      </p>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          to="/sonidos"
          className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          {t("Back to Sonidos", "Volver a Sonidos")}
        </Link>
        <button
          type="button"
          onClick={() => void again()}
          disabled={loading}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink disabled:opacity-50"
        >
          {loading ? t("Getting another round…", "Preparando otra ronda…") : t("Another round", "Otra ronda")}
        </button>
      </div>
      <p className="mt-6 text-[0.88rem] text-ink-faint">{t("Stopping here is fine. A little, often, is what makes it stick.", "Parar aquí está bien. Poco y a menudo es lo que hace que se quede.")}</p>
    </div>
  );
}

function Pending() {
  const t = useT();
  return (
    <Shell>
      <div className="mx-auto w-full max-w-2xl px-4 pt-4 sm:px-8 sm:pt-6" aria-busy="true" aria-label={t("Getting your practice ready", ["Preparando tu práctica", "Preparando su práctica"])}>
        <div className="h-8 w-20 animate-pulse rounded-full bg-paper-deep" />
        <div className="mt-4 h-8 w-48 animate-pulse rounded bg-paper-deep" />
        <div className="mt-8 h-[200px] animate-pulse rounded-[4px] border border-rule bg-card" />
      </div>
    </Shell>
  );
}
