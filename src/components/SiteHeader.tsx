import { Link, useRouterState } from "@tanstack/react-router";
import { AccountMenu } from "./AccountMenu";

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

const NAV = [
  { to: "/", label: "Aprender" },
  { to: "/repaso", label: "Repaso" },
  { to: "/progreso", label: "Progreso" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const dark = pathname.startsWith("/estudiar");

  return (
    <header
      className={
        dark
          ? "sticky top-0 z-50 border-b border-night-line bg-night/90 text-paper backdrop-blur"
          : "sticky top-0 z-50 border-b border-rule bg-paper/85 text-ink backdrop-blur"
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-5 py-3.5 sm:gap-6 sm:px-8">
        <Link to="/" aria-label="Sobremesa, inicio" className="group flex min-w-0 items-baseline gap-2 sm:gap-2.5">
          <Mark className="h-[22px] w-[22px] shrink-0 translate-y-[3px] text-terracotta transition-transform duration-500 group-hover:rotate-[-6deg]" />
          <span className="display hidden text-[1.2rem] tracking-[-0.03em] min-[460px]:inline sm:text-[1.35rem]">Sobremesa</span>
          <span className="eyebrow hidden sm:inline text-ink-faint">español</span>
        </Link>
        <nav className="flex shrink-0 items-center gap-0.5 sm:gap-1">
          {NAV.map((item) => {
            const active =
              item.to === "/"
                ? pathname === "/" || pathname.startsWith("/lecciones")
                : item.to === "/repaso"
                  ? pathname.startsWith("/repaso") || pathname.startsWith("/tarjetas") || pathname.startsWith("/estudiar")
                  : pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`rounded-full px-2.5 py-1.5 text-[0.88rem] transition-colors duration-200 sm:px-3.5 sm:text-[0.9rem] ${
                  active
                    ? dark
                      ? "bg-night-raised text-paper"
                      : "bg-ink text-paper"
                    : dark
                      ? "text-paper/65 hover:text-paper"
                      : "text-ink-soft hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <span className="ml-1 sm:ml-2">
            <AccountMenu dark={dark} />
          </span>
        </nav>
      </div>
    </header>
  );
}
