import { Link, useRouterState } from "@tanstack/react-router";

export function SiteFooter() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // Study screens and lessons are full screen (Foundation blueprint: the lesson player has no tabs).
  if (pathname.startsWith("/estudiar") || pathname.startsWith("/leccion")) return null;

  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div className="max-w-md">
          <p className="display-italic text-2xl">Sobremesa</p>
          <p className="mt-2 text-sm text-ink-soft">
            The stretch of conversation that outlasts the meal. Mexican Spanish from first greetings to work, with
            every word scheduled by how well you actually remember it.
          </p>
        </div>
        <div className="flex flex-col gap-1.5 text-sm sm:items-end">
          <Link to="/" className="text-ink-soft transition-colors hover:text-terracotta">
            All decks
          </Link>
          <Link to="/progreso" className="text-ink-soft transition-colors hover:text-terracotta">
            Your progress
          </Link>
          <p className="eyebrow mt-3 text-ink-faint">Progress saved to this browser, or your account when signed in</p>
          <p className="max-w-xs text-[0.78rem] text-ink-faint sm:text-right">
            Lesson audio uses computer-generated Mexican Spanish voices, checked by ear before learners hear it.
          </p>
        </div>
      </div>
    </footer>
  );
}
