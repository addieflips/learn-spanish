// The check to skip Pre-A1 (D3; U09.L08 in skip mode). Full screen, like the
// lesson player and Repaso. Optional, can't be failed, locks nothing (M2):
// whatever the result, every lesson stays open. Each answer saves as it's
// given, so leaving at any point loses nothing.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { friendlyError, GradedView } from "~/components/lesson/Graded";
import { getPlacementSession, restartPlacement, submitPlacementAnswer } from "~/server/functions";
import type { PlacementPartResult } from "~/server/placement-result.server";
import type { PlacementSession } from "~/server/placement.server";

export const Route = createFileRoute("/comprobacion")({
  loader: () => getPlacementSession(),
  staleTime: 0,
  gcTime: 0,
  head: () => ({ meta: [{ title: "Comprobación · Sobremesa" }] }),
  component: ComprobacionPage,
  pendingComponent: ComprobacionPending,
  errorComponent: (props) => (
    <Shell>
      <ErrorScreen {...props} area="placement" />
    </Shell>
  ),
});

function Shell({ children }: { children: ReactNode }) {
  return <main className="min-h-dvh bg-paper text-ink">{children}</main>;
}

const LEAVE_BUTTON =
  "inline-flex items-center gap-1.5 rounded-full border border-rule px-3.5 py-1.5 text-[0.88rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink";
const PRIMARY =
  "letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50";
const SECONDARY =
  "inline-flex min-h-[48px] items-center justify-center rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink disabled:opacity-50";

function ComprobacionPage() {
  const session = Route.useLoaderData();
  const { placement, position } = session;
  // A first visit opens on the welcome; a saved place resumes straight away.
  const [started, setStarted] = useState(placement.status !== "none" && position !== null);
  if (position === null) return <Shell><Result session={session} /></Shell>;
  if (!started) return <Shell><Welcome session={session} onStart={() => setStarted(true)} /></Shell>;
  return (
    <Shell>
      <Check key={`${placement.status}-${position}`} session={session} start={position} />
    </Shell>
  );
}

function Welcome({ session, onStart }: { session: PlacementSession; onStart: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-5 pb-16 pt-4 sm:px-8 sm:pt-6">
      <div>
        <Link to="/" className={LEAVE_BUTTON}>
          <span aria-hidden="true">←</span> Inicio
        </Link>
      </div>
      <div className="flex flex-1 flex-col justify-center py-10">
        <p className="eyebrow text-terracotta">Optional · about 10–12 minutes</p>
        <h1 ref={headingRef} tabIndex={-1} lang="es" className="display mt-4 text-[2.4rem] leading-[1.02] outline-none sm:text-[3rem]">
          ¿Ya lees algo de español?
        </h1>
        <p className="mt-2 text-ink-soft">Already read some Spanish?</p>
        <p className="mt-6 max-w-lg text-[1.02rem] leading-relaxed text-ink">
          This check shows whether you're ready to start at A1. You can't fail it, and nothing gets locked: whatever the result, you can open
          any lesson.
        </p>
        <ol className="mt-6 grid max-w-lg grid-cols-1 gap-x-6 gap-y-1.5 text-[0.95rem] sm:grid-cols-2">
          {session.parts.map((p, i) => (
            <li key={p.id} className="flex gap-2">
              <span className="font-mono text-[0.78rem] text-ink-faint">{i + 1}</span>
              <span>
                <span lang="es" className="text-ink">
                  {p.title}
                </span>
                <span className="text-ink-faint"> · {p.english.toLowerCase()}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-lg text-[0.95rem] leading-relaxed text-ink-soft">
          Type each answer yourself: there are no options and no hints. A part ends early once its result is clear. If you stop, your place
          is saved.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={onStart} className={PRIMARY}>
            Start the check <span aria-hidden="true">→</span>
          </button>
          <Link to="/" className={SECONDARY}>
            Not now
          </Link>
        </div>
      </div>
    </div>
  );
}

function PartsBar({ parts, current }: { parts: PlacementSession["parts"]; current: number }) {
  return (
    <div
      className="mt-3 flex gap-1"
      role="progressbar"
      aria-label="Check progress"
      aria-valuemin={0}
      aria-valuemax={parts.length}
      aria-valuenow={current}
      aria-valuetext={`Part ${current + 1} of ${parts.length}`}
    >
      {parts.map((p, i) => (
        <span
          key={p.id}
          className="h-[4px] flex-1 rounded-full transition-colors duration-300"
          style={{
            backgroundColor: i < current ? "var(--color-terracotta)" : i === current ? "rgba(36,28,21,0.45)" : "rgba(36,28,21,0.12)",
          }}
        />
      ))}
    </div>
  );
}

function Check({ session, start }: { session: PlacementSession; start: number }) {
  const router = useRouter();
  const { items, parts } = session;
  const [index, setIndex] = useState(start);
  const [movedOn, setMovedOn] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const next = useRef<{ index: number | null; early: boolean } | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const item = items[index];
  const part = parts[item.partIndex];
  const firstOfPart = index === 0 || items[index - 1].partIndex !== item.partIndex;

  useEffect(() => {
    if (index !== start) headingRef.current?.focus();
  }, [index, start]);

  const finish = async () => {
    setFinishing(true);
    setError(null);
    try {
      await router.invalidate();
    } catch (caught) {
      setError(friendlyError(caught, "Your result"));
      setFinishing(false);
    }
  };

  const advance = () => {
    const n = next.current;
    next.current = null;
    if (!n) return;
    if (n.index === null) {
      void finish();
      return;
    }
    setMovedOn(n.early);
    setIndex(n.index);
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10 pt-4 sm:px-8 sm:pt-6">
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-3">
          <Link to="/" className={LEAVE_BUTTON} aria-label="Leave the check. Every answer so far is saved.">
            <span aria-hidden="true">←</span> Leave
          </Link>
          <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint">Your place is saved</p>
        </div>
        <div>
          <p lang="es" className="display text-[1.6rem] leading-tight sm:text-[1.9rem]">
            Comprobación
          </p>
          <PartsBar parts={parts} current={item.partIndex} />
        </div>
      </header>
      <section className="mt-6 flex-1" aria-labelledby="activity-heading">
        <p className="eyebrow text-terracotta">
          Part {item.partIndex + 1} of {parts.length} · <span lang="es">{part.title}</span>
        </p>
        {firstOfPart ? (
          <p className="mt-1 text-[0.92rem] text-ink-soft">
            {movedOn ? "The last part's result was already clear, so we moved on. " : ""}
            {part.english}.
          </p>
        ) : null}
        {finishing ? (
          <p className="mt-8 text-ink-soft" aria-live="polite">
            Working out your starting point…
          </p>
        ) : (
          <GradedView
            key={item.activity.id}
            activity={item.activity}
            headingRef={headingRef}
            submit={async (answer) => {
              const r = await submitPlacementAnswer({
                data: {
                  activityId: item.activity.id,
                  response: answer.response,
                  helpUsed: answer.helpUsed,
                  responseMs: answer.responseMs,
                  localDate: answer.localDate,
                },
              });
              next.current = { index: r.nextIndex, early: r.partEndedEarly };
              return r;
            }}
            loadReading={() => Promise.reject(new Error("This check has no listening version yet"))}
            onAnswered={() => {}}
            onDone={advance}
            doneLabel="Continue"
          />
        )}
        {error ? (
          <div className="mt-6" role="alert">
            <p className="text-terracotta">{error}</p>
            <button type="button" onClick={() => void finish()} className={`${SECONDARY} mt-3`}>
              Try again
            </button>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function partUnits(units: string[]): string {
  const numbers = units.map((u) => Number(u.slice(1)));
  return numbers.length === 1 ? `Unidad ${numbers[0]}` : `Unidades ${numbers.join(", ")}`;
}

function PartRow({ part }: { part: PlacementPartResult }) {
  const ready = part.achieved === true;
  return (
    <li className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <div>
        <p lang="es" className="display text-[1.2rem] leading-tight">
          {part.title}
        </p>
        <p className="text-[0.88rem] text-ink-soft">
          {part.english} · {partUnits(part.units)}
        </p>
      </div>
      <p className={`shrink-0 text-[0.92rem] ${ready ? "text-olive" : "text-ink"}`}>
        {ready ? "Ready" : "Worth a lesson or two"}
        <span className="ml-2 font-mono text-[0.72rem] text-ink-faint">
          {part.correct} of {part.total}
        </span>
      </p>
    </li>
  );
}

function Result({ session }: { session: PlacementSession }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  const { parts } = session.placement;
  const ready = parts.filter((p) => p.achieved === true).length;
  const all = ready === parts.length;
  const next = session.next;

  const again = async () => {
    setBusy(true);
    setError(null);
    try {
      await restartPlacement();
      await router.invalidate();
    } catch (caught) {
      setError(friendlyError(caught, "Starting again"));
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-5 pb-16 pt-4 sm:px-8 sm:pt-6">
      <div>
        <Link to="/" className={LEAVE_BUTTON}>
          <span aria-hidden="true">←</span> Inicio
        </Link>
      </div>
      <div className="py-10">
        <p className="eyebrow pop text-terracotta">Comprobación terminada</p>
        <h1 ref={headingRef} tabIndex={-1} lang="es" className="display pop mt-4 text-[2.4rem] leading-[1.02] outline-none sm:text-[3rem]">
          {all ? "Empiezas en A1." : ready === 0 ? "Empecemos por el principio." : "Tu punto de partida."}
        </h1>
        <p className="mt-2 text-ink-soft">
          {all ? "You start at A1." : ready === 0 ? "Let's start at the beginning." : "Your starting point."}
        </p>
        <p className="mt-6 max-w-lg leading-relaxed text-ink">
          {all
            ? "You showed every part of Foundations, so Tu camino now starts you at A1. "
            : ready === 0
              ? "Foundations is built for exactly this: the letters, sounds and first words, one short lesson at a time. "
              : `You showed ${ready} of ${parts.length} parts. Tu camino skips the units you already know and starts where a lesson or two will help. `}
          Every lesson stays open, whatever the result.
        </p>

        <ul className="mt-7 divide-y divide-rule border-y border-rule">
          {parts.map((p) => (
            <PartRow key={p.id} part={p} />
          ))}
        </ul>

        <p className="mt-5 max-w-lg text-[0.92rem] leading-relaxed text-ink-soft">
          Placing out isn't the same as mastering. Your answers here were saved like any lesson answer, and the words come back in later
          lessons; mastery comes from using them on different days.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {next ? (
            <Link to="/leccion/$lessonSlug" params={{ lessonSlug: next.lesson.slug }} className={PRIMARY}>
              {next.lesson.status === "en-curso" ? "Continue" : "Start"}: Unidad {next.unitNumber} ·{" "}
              <span lang="es">{next.lesson.title}</span> <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <Link to="/" className={PRIMARY}>
              Back to Inicio <span aria-hidden="true">→</span>
            </Link>
          )}
          <Link to="/camino" className={SECONDARY}>
            See Tu camino
          </Link>
        </div>
        {!all && next && next.unitNumber < 10 ? (
          <p className="mt-5 text-[0.92rem] text-ink-soft">
            Rather go straight to A1? That's fine too:{" "}
            <Link to="/unidad/$unitSlug" params={{ unitSlug: "u10" }} className="underline decoration-rule underline-offset-4 hover:text-terracotta">
              open Unidad 10
            </Link>
            .
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => void again()}
          disabled={busy}
          className="mt-6 min-h-[44px] text-[0.92rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink disabled:opacity-50"
        >
          {busy ? "Starting again…" : "Take the check again"}
        </button>
        {error ? (
          <p className="mt-2 text-terracotta" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function ComprobacionPending() {
  return (
    <Shell>
      <div className="mx-auto w-full max-w-2xl px-4 pt-4 sm:px-8 sm:pt-6" aria-busy="true" aria-label="Getting the check ready">
        <div className="h-8 w-20 animate-pulse rounded-full bg-paper-deep" />
        <div className="mt-10 h-4 w-40 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-10 w-3/4 animate-pulse rounded bg-paper-deep" />
        <div className="mt-8 h-[180px] animate-pulse rounded-[4px] border border-rule bg-card" />
      </div>
    </Shell>
  );
}
