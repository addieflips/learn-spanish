import { Link, useRouterState } from "@tanstack/react-router";
import { DECKS, TOTAL_CARDS } from "~/lib/decks";

export function SiteFooter() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname.startsWith("/estudiar")) return null;

  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div className="max-w-md">
          <p className="display-italic text-2xl">Sobremesa</p>
          <p className="mt-2 text-sm text-ink-soft">
            The stretch of conversation that outlasts the meal. {TOTAL_CARDS.toLocaleString("en-US")} cards across{" "}
            {DECKS.length} decks,
            scheduled by how well you actually remember them.
          </p>
        </div>
        <div className="flex flex-col gap-1.5 text-sm sm:items-end">
          <Link to="/" className="text-ink-soft transition-colors hover:text-terracotta">
            All decks
          </Link>
          <Link to="/progreso" className="text-ink-soft transition-colors hover:text-terracotta">
            Your progress
          </Link>
          <p className="eyebrow mt-3 text-ink-faint">Progress saved to this browser</p>
        </div>
      </div>
    </footer>
  );
}
