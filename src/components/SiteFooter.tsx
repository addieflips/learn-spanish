import { Link, useRouterState } from "@tanstack/react-router";
import { LESSON_ORDER } from "~/lib/lessons/curriculum";

export function SiteFooter() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname.startsWith("/estudiar") || pathname.startsWith("/lecciones")) return null;

  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div className="max-w-md">
          <p className="display-italic text-2xl">Sobremesa</p>
          <p className="mt-2 text-sm text-ink-soft">
            The stretch of conversation that outlasts the meal. {LESSON_ORDER.length} lessons of Mexican Spanish, from your
            first sounds to a call at work: learn it, practise it, play with it, use it.
          </p>
        </div>
        <div className="flex flex-col gap-1.5 text-sm sm:items-end">
          <Link to="/" className="text-ink-soft transition-colors hover:text-terracotta">
            Lessons
          </Link>
          <Link to="/repaso" className="text-ink-soft transition-colors hover:text-terracotta">
            Review
          </Link>
          <Link to="/progreso" className="text-ink-soft transition-colors hover:text-terracotta">
            Your progress
          </Link>
          <p className="eyebrow mt-3 text-ink-faint">Sign in to keep progress on every device</p>
        </div>
      </div>
    </footer>
  );
}
