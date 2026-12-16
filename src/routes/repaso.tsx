// Repaso: a short round of typed review (Blueprint §8). Full screen, like the
// lesson player. What's due comes first, then extra practice with things not
// mastered yet, up to 5, 8 or 12 items to fit the learner's session length. Each answer saves as it's given, so leaving at
// any point loses nothing. Never a backlog count, never "you forgot".
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, createFileRoute, useRouter } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { Blocks } from "~/components/lesson/Blocks";
import { ReviewItemView } from "~/components/lesson/Review";
import { peekSitting, sessionLengthInfo, timeUsed, touchSitting } from "~/lib/session-length";
import { reviewMinutes } from "~/lib/today-plan";
import { getHelpSession, getPracticeSession, getRefreshSession } from "~/server/functions";
import type { PracticeSession } from "~/server/practice.server";

export const Route = createFileRoute("/repaso")({
  // hoy: opened from the "Today" plan on Inicio, so the end leads back to it.
  // retomar: the gentle refresh of what was learned last, after a long break.
  // ayuda: a short refresher when a concept keeps slipping (Blueprint §4.6).
  validateSearch: (search: Record<string, unknown>): { hoy?: boolean; retomar?: boolean; ayuda?: boolean } => ({
    ...(search.hoy === true || search.hoy === "true" ? { hoy: true } : {}),
    ...(search.retomar === true || search.retomar === "true" ? { retomar: true } : {}),
    ...(search.ayuda === true || search.ayuda === "true" ? { ayuda: true } : {}),
  }),
  loaderDeps: ({ search }) => ({ retomar: !!search.retomar, ayuda: !!search.ayuda }),
  loader: ({ deps }) => (deps.ayuda ? getHelpSession() : deps.retomar ? getRefreshSession() : getPracticeSession()),
  // Always fresh: what's due changes with every answer, here or in a lesson.
  staleTime: 0,
  gcTime: 0,
  head: () => ({ meta: [{ title: "Repaso · Sobremesa" }] }),
  component: RepasoPage,
  pendingComponent: RepasoPending,
  errorComponent: (props) => (
    <Shell>
      <ErrorScreen {...props} area="practice" />
    </Shell>
  ),
});

/** For a name that starts a sentence. */
function capitalize(text: string): string {
  return text ? text[0].toLocaleUpperCase("es") + text.slice(1) : text;
}

function Shell({ children }: { children: ReactNode }) {
  return <main className="min-h-dvh bg-paper text-ink">{children}</main>;
}

function RepasoPage() {
  const session = Route.useLoaderData();
  const [round, setRound] = useState(0);
  return (
    <Shell>
      {session.items.length ? (
        <Round key={`${round}-${session.items.map((i) => i.ref).join(",")}`} session={session} onAgain={() => setRound((r) => r + 1)} />
      ) : (
        <Empty session={session} />
      )}
    </Shell>
  );
}

function TopBar({ index, total, minutes, title }: { index: number; total: number; minutes: number; title: string }) {
  return (
    <header className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3.5 py-1.5 text-[0.88rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
          aria-label="Leave review. Every answer so far is saved."
        >
          <span aria-hidden="true">←</span> Leave
        </Link>
        <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-ink-faint">About {minutes} minutes</p>
      </div>
      <div>
        <h1 lang="es" className="display text-[1.6rem] leading-tight sm:text-[1.9rem]">
          {title}
        </h1>
        <div
          className="mt-3 flex gap-1"
          role="progressbar"
          aria-label="Review progress"
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index}
          aria-valuetext={`Question ${Math.min(index + 1, total)} of ${total}`}
        >
          {Array.from({ length: total }, (_, i) => (
            <span
              key={i}
              className="h-[4px] flex-1 rounded-full transition-colors duration-300"
              style={{ backgroundColor: i < index ? "var(--color-azulejo)" : i === index ? "rgba(36,28,21,0.45)" : "rgba(36,28,21,0.12)" }}
            />
          ))}
        </div>
      </div>
    </header>
  );
}

function Round({ session, onAgain }: { session: PracticeSession; onAgain: () => void }) {
  const { items } = session;
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const item = items[index];
  const last = index === items.length - 1;
  const refresh = session.kind === "retomar";
  const help = session.kind === "ayuda" ? session.help : undefined;
  // Struggle help opens with the explanation; the items follow when the learner is ready.
  const [reading, setReading] = useState(!!help?.explain);

  useEffect(() => {
    if (index > 0) headingRef.current?.focus();
  }, [index]);
  // Reviewing counts as studying now: it starts or continues the sitting (session length).
  useEffect(() => {
    touchSitting();
  }, [index, done]);

  if (done) return <Summary session={session} results={results} onAgain={onAgain} />;
  const title = help ? "Una ayuda" : refresh ? "Para retomar" : "Repaso";
  const minutes =
    help || refresh ? reviewMinutes(items.length) + (help?.explain ? 1 : 0) : sessionLengthInfo(session.sessionLength).minutes;

  if (help && reading && help.explain) {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10 pt-4 sm:px-8 sm:pt-6">
        <TopBar index={0} total={items.length} minutes={minutes} title={title} />
        <p className="mt-4 text-[0.95rem] text-ink-soft">
          {help.reteach ? (
            <>
              <span lang={help.conceptEs ? "es" : undefined}>{capitalize(help.conceptName)}</span> has slipped a few times, so here it is
              again, explained another way. Then a few questions you haven't had yet.
            </>
          ) : (
            <>
              <span lang={help.conceptEs ? "es" : undefined}>{capitalize(help.conceptName)}</span> has slipped a few times. It builds on{" "}
              <span lang={help.focusEs ? "es" : undefined}>{help.focusName}</span>, so a quick look at that first, a few questions on it,
              then one on <span lang={help.conceptEs ? "es" : undefined}>{help.conceptName}</span> again.
            </>
          )}
        </p>
        <section className="mt-6 flex-1" aria-labelledby="activity-heading">
          <p className="eyebrow text-azulejo">To remember</p>
          <h2 id="activity-heading" ref={headingRef} tabIndex={-1} className="display mt-2 text-[1.6rem] leading-tight outline-none">
            {help.explain.title}
          </h2>
          <div className="mt-4">
            <Blocks blocks={help.explain.blocks} />
          </div>
          <button
            type="button"
            onClick={() => setReading(false)}
            className="letterpress mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Now try it <span aria-hidden="true">→</span>
          </button>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 pb-10 pt-4 sm:px-8 sm:pt-6">
      <TopBar index={index} total={items.length} minutes={minutes} title={title} />
      {index === 0 ? (
        <p className="mt-4 text-[0.95rem] text-ink-soft">
          {help
            ? help.explain
              ? "Take your time, and use a hint whenever you like. Nothing here is a test."
              : `It has slipped a few times, so here are a few questions on ${help.reteach ? help.conceptName : help.focusName}, in ways you haven't had yet. Use a hint whenever you like.`
            : refresh
              ? "A few things from the last lessons you worked on, to ease back in. Take your time, and use a hint whenever you like."
              : "Things from your lessons, coming back in a new way. Type them from memory."}
        </p>
      ) : null}
      <section className="mt-6 flex-1" aria-labelledby="activity-heading">
        <p className="eyebrow text-azulejo">
          {index + 1} of {items.length}
        </p>
        <ReviewItemView
          key={item.ref}
          item={item}
          headingRef={headingRef}
          onAnswered={(correct) => setResults((r) => [...r, correct])}
          onDone={() => (last ? setDone(true) : setIndex((i) => i + 1))}
          doneLabel={last ? "Finish" : "Continue"}
        />
      </section>
    </div>
  );
}

function Summary({ session, results, onAgain }: { session: PracticeSession; results: boolean[]; onAgain: () => void }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  const right = results.filter(Boolean).length;
  const { hoy } = Route.useSearch();
  const refresh = session.kind === "retomar";
  const help = session.kind === "ayuda";
  const [timeIsUp, setTimeIsUp] = useState(false);
  useEffect(() => setTimeIsUp(timeUsed(peekSitting(), session.sessionLength)), [session.sessionLength]);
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
      <p className="eyebrow pop text-azulejo">{help ? "Ayuda terminada" : refresh ? "Ya estás de vuelta" : "Repaso terminado"}</p>
      <h1 ref={headingRef} tabIndex={-1} lang="es" className="display pop mt-4 text-[2.6rem] leading-[1] outline-none sm:text-[3.2rem]">
        Bien hecho.
      </h1>
      <p className="mt-4 max-w-lg text-ink-soft">
        {results.length ? `You answered ${results.length}${right ? `, ${right} right` : ""}. ` : ""}
        {help
          ? "Everything is saved. It comes back in review over the next few days, in new ways, until it settles."
          : refresh
            ? "That's you warmed up. Everything is saved, and what needs a little more practice comes back over the next few days, a few things at a time."
            : "Everything is saved. What needs more work comes back sooner; what you knew comes back later, on another day."}
      </p>
      {timeIsUp ? (
        <p className="mt-3 max-w-lg text-ink-soft">
          That's about your {sessionLengthInfo(session.sessionLength).minutes} minutes, so this is a good place to stop.
        </p>
      ) : null}
      <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {timeIsUp ? (
          <Link
            to="/"
            className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Done for now
          </Link>
        ) : hoy || refresh || help ? (
          <Link
            to="/"
            className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Back to today's plan <span aria-hidden="true">→</span>
          </Link>
        ) : session.nextLesson ? (
          <Link
            to="/leccion/$lessonSlug"
            params={{ lessonSlug: session.nextLesson.slug }}
            className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Next lesson: <span lang="es">{session.nextLesson.title}</span> <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <Link
            to="/"
            className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
          >
            Back to Inicio <span aria-hidden="true">→</span>
          </Link>
        )}
        {refresh || help ? null : (
          <button
            type="button"
            onClick={() => void again()}
            disabled={loading}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink disabled:opacity-50"
          >
            {loading ? "Finding more…" : "Another round"}
          </button>
        )}
      </div>
      {timeIsUp ? null : (
        <p className="mt-6 text-[0.88rem] text-ink-faint">Stopping here is fine too. A little, often, is what makes it stick.</p>
      )}
    </div>
  );
}

function Empty({ session }: { session: PracticeSession }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-5 pb-16 pt-4 sm:px-8 sm:pt-6">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3.5 py-1.5 text-[0.88rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
        >
          <span aria-hidden="true">←</span> Inicio
        </Link>
      </div>
      <div className="flex flex-1 flex-col justify-center py-12">
        <p className="eyebrow text-azulejo">Repaso</p>
        <h1 className="display mt-4 text-[2.4rem] leading-[1.02] sm:text-[3rem]">
          {session.kind === "ayuda"
            ? "Nothing needs extra help right now"
            : session.kind === "retomar"
              ? "Straight back in"
              : session.hasMaterial
                ? "Nothing needs review right now"
                : "Review starts after your first lessons"}
        </h1>
        <p className="mt-4 max-w-lg text-ink-soft">
          {session.kind === "ayuda"
            ? "Whatever was slipping has settled for now. Review keeps bringing things back at the right moment."
            : session.kind === "retomar"
              ? "There's nothing to go over first, so you can carry on with your lessons. Whatever is due will come back in their warm-ups."
              : session.hasMaterial
                ? "You've practised everything recently. Things come back here when it's a good moment to remember them again, so a break is the right move. Your next lesson will warm up with whatever is due."
                : "Typed review brings back what you've written in lessons: words, sentences and answers, in a new way each time. Once you've done a lesson or two, it fills up by itself."}
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {session.nextLesson ? (
            <Link
              to="/leccion/$lessonSlug"
              params={{ lessonSlug: session.nextLesson.slug }}
              className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
            >
              {session.hasMaterial ? "Next lesson" : "Start a lesson"}: <span lang="es">{session.nextLesson.title}</span>{" "}
              <span aria-hidden="true">→</span>
            </Link>
          ) : null}
          <Link
            to="/vocabulario"
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
          >
            Practise words in Vocabulario
          </Link>
        </div>
      </div>
    </div>
  );
}

function RepasoPending() {
  return (
    <Shell>
      <div className="mx-auto w-full max-w-2xl px-4 pt-4 sm:px-8 sm:pt-6" aria-busy="true" aria-label="Getting your review ready">
        <div className="h-8 w-20 animate-pulse rounded-full bg-paper-deep" />
        <div className="mt-4 h-8 w-40 animate-pulse rounded bg-paper-deep" />
        <div className="mt-3 flex gap-1">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} className="h-[4px] flex-1 rounded-full bg-paper-deep" />
          ))}
        </div>
        <div className="mt-8 h-6 w-2/3 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-[180px] animate-pulse rounded-[4px] border border-rule bg-card" />
      </div>
    </Shell>
  );
}
