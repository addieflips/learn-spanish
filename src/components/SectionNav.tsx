import { Link, useRouterState } from "@tanstack/react-router";
import { EXPLORE_SECTIONS, ME_SECTIONS, exploreSectionForPath } from "~/lib/navigation";
import { useT } from "~/lib/ui-language";

type Section = { to: string; label: string };

function SectionLinks({ label, sections, current }: { label: string; sections: readonly Section[]; current: string | null }) {
  return (
    <nav aria-label={label} className="mx-auto max-w-6xl px-5 pt-5 sm:px-8 sm:pt-6">
      <ul className="flex gap-1 overflow-x-auto border-b border-rule">
        {sections.map((section) => {
          const active = section.to === current;
          return (
            <li key={section.to} className="shrink-0">
              <Link
                to={section.to}
                aria-current={active ? "page" : undefined}
                className={`-mb-px inline-flex min-h-[44px] items-center border-b-2 px-3 text-[0.95rem] transition-colors duration-200 ${
                  active ? "border-terracotta text-ink" : "border-transparent text-ink-soft hover:text-ink"
                }`}
              >
                <span lang="es">{section.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Explore's three places: Inicio, Tu camino, Vocabulario (Foundation blueprint §9.2). */
export function ExploreNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const t = useT();
  return <SectionLinks label={t("Explore", "Explorar")} sections={EXPLORE_SECTIONS} current={exploreSectionForPath(pathname)} />;
}

/** Me's two places: Progreso, Ajustes (Foundation blueprint §9.4). */
export function MeNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = ME_SECTIONS.find((s) => pathname === s.to || pathname.startsWith(`${s.to}/`))?.to ?? null;
  const t = useT();
  return <SectionLinks label={t("Me", "Yo")} sections={ME_SECTIONS} current={current} />;
}
