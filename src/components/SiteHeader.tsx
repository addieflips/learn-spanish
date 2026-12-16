import { Link, useRouterState } from "@tanstack/react-router";
import { TABS, hidesNavigation, tabForPath, type TabId } from "~/lib/navigation";
import { useT } from "~/lib/ui-language";
import { useAccount } from "./Account";

function Mark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="4" fill="currentColor" opacity="0.12" />
      <rect x="1" y="1" width="30" height="30" rx="4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 21a10 10 0 0 1 20 0Z" fill="currentColor" />
      <path d="M4 25h24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="16" cy="9" r="1.6" fill="currentColor" />
    </svg>
  );
}

/** Hand-drawn style line icons for the bottom bar. */
function TabIcon({ id }: { id: TabId }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-[22px] w-[22px]",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (id === "explore") {
    // A winding path with a marker: the learning path.
    return (
      <svg {...common}>
        <path d="M5 20c3.5 0 3-5 7-5s3.5-4 7-4" />
        <circle cx="5" cy="20" r="1.3" fill="currentColor" stroke="none" />
        <path d="M17.5 3.5c-1.9 0-3.2 1.4-3.2 3.1 0 2.2 3.2 4.4 3.2 4.4s3.2-2.2 3.2-4.4c0-1.7-1.3-3.1-3.2-3.1Z" />
        <circle cx="17.5" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (id === "journal") {
    // An open notebook with a pen line.
    return (
      <svg {...common}>
        <path d="M5 4.5h10.5A2.5 2.5 0 0 1 18 7v12.5H7.5A2.5 2.5 0 0 1 5 17V4.5Z" />
        <path d="M5 17a2.5 2.5 0 0 1 2.5-2.5H18" />
        <path d="M8.5 8.5h6M8.5 11h4" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="8.5" r="3.4" />
      <path d="M5 19.5c1-3.4 3.7-5.2 7-5.2s6 1.8 7 5.2" />
    </svg>
  );
}

/** A small dot on Me when signed in but progress isn't connected (details in Me → Ajustes). */
function AttentionDot() {
  const t = useT();
  return (
    <>
      <span aria-hidden="true" className="absolute -right-1.5 -top-0.5 h-2 w-2 rounded-full bg-terracotta" />
      <span className="sr-only"> {t("(your progress isn't connected to your account)", ["(tu progreso no está conectado a tu cuenta)", "(su progreso no está conectado a su cuenta)"])}</span>
    </>
  );
}

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { linkFailed } = useAccount();
  const t = useT();
  // The lesson player is full screen with its own bar (Leave saves).
  if (hidesNavigation(pathname)) return null;
  const active = tabForPath(pathname);

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/85 text-ink backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3 sm:gap-6 sm:px-8 sm:py-3.5">
        <Link to="/" className="group flex min-w-0 items-baseline gap-2 sm:gap-2.5" aria-label={t("Sobremesa, Explore home", "Sobremesa, inicio")}>
          <Mark className="h-[22px] w-[22px] shrink-0 translate-y-[3px] text-terracotta transition-transform duration-500 group-hover:rotate-[-6deg]" />
          <span className="display text-[1.2rem] tracking-[-0.03em] sm:text-[1.35rem]">Sobremesa</span>
          <span className="eyebrow hidden text-ink-faint sm:inline">español</span>
        </Link>
        {/* Desktop and tablet: the three tabs live in the header. Phones get the bottom bar. */}
        <nav aria-label={t("Main", "Principal")} className="hidden shrink-0 items-center gap-1 sm:flex">
          {TABS.map((tab) => {
            const current = tab.id === active;
            return (
              <Link
                key={tab.id}
                to={tab.to}
                aria-current={current ? "page" : undefined}
                className={`relative inline-flex min-h-[40px] items-center rounded-full px-4 text-[0.92rem] transition-colors duration-200 ${
                  current ? "bg-ink text-paper" : "text-ink-soft hover:bg-paper-deep/60 hover:text-ink"
                }`}
              >
                {t(tab.label, tab.es)}
                {tab.id === "me" && linkFailed ? <AttentionDot /> : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

/** Phones: the three tabs as a bar at the bottom of the screen (touch targets ≥ 44 px). */
export function BottomTabs() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { linkFailed } = useAccount();
  const t = useT();
  if (hidesNavigation(pathname)) return null;
  const active = tabForPath(pathname);

  return (
    <>
      {/* Keeps the end of the page clear of the bar. */}
      <div aria-hidden="true" className="h-[calc(64px+env(safe-area-inset-bottom))] sm:hidden" />
      <nav
      aria-label={t("Main", "Principal")}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-rule bg-paper/95 backdrop-blur sm:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <ul className="mx-auto grid max-w-md grid-cols-3">
        {TABS.map((tab) => {
          const current = tab.id === active;
          return (
            <li key={tab.id}>
              <Link
                to={tab.to}
                aria-current={current ? "page" : undefined}
                className={`flex min-h-[56px] flex-col items-center justify-center gap-0.5 text-[0.74rem] tracking-[0.02em] transition-colors duration-200 ${
                  current ? "text-terracotta" : "text-ink-soft hover:text-ink"
                }`}
              >
                <span className="relative">
                  <TabIcon id={tab.id} />
                  {tab.id === "me" && linkFailed ? <AttentionDot /> : null}
                </span>
                <span className={current ? "font-medium" : undefined}>{t(tab.label, tab.es)}</span>
                <span
                  aria-hidden="true"
                  className={`mt-0.5 h-[2px] w-5 rounded-full ${current ? "bg-terracotta" : "bg-transparent"}`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
      </nav>
    </>
  );
}
