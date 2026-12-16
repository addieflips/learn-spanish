// The three tabs (PD4; Foundation blueprint §9). Plain data and pure functions,
// so pages, the header, the bottom bar and tests share one definition.

export type TabId = "explore" | "journal" | "me";

export interface Tab {
  id: TabId;
  label: string;
  /** The label in the Spanish interface (D2, from A2). */
  es: string;
  /** Where tapping the tab goes. */
  to: "/" | "/journal" | "/yo/progreso";
}

/**
 * Tab labels stay in English, as Addie named them (Foundation blueprint §9.5
 * rule 6); the Spanish interface (D2, optional from A2) shows `es`.
 */
export const TABS: readonly Tab[] = [
  { id: "explore", label: "Explore", es: "Explorar", to: "/" },
  { id: "journal", label: "Journal", es: "Diario", to: "/journal" },
  { id: "me", label: "Me", es: "Yo", to: "/yo/progreso" },
];

/** Sections inside a tab, shown as a small second row. */
export const EXPLORE_SECTIONS = [
  { to: "/", label: "Inicio" },
  { to: "/camino", label: "Tu camino" },
  { to: "/vocabulario", label: "Vocabulario" },
  { to: "/sonidos", label: "Sonidos" },
] as const;

export const ME_SECTIONS = [
  { to: "/yo/progreso", label: "Progreso" },
  { to: "/yo/ajustes", label: "Ajustes" },
] as const;

const startsWithSegment = (pathname: string, prefix: string) =>
  pathname === prefix || pathname.startsWith(`${prefix}/`);

/** Which tab a page belongs to. Every page belongs to one; unknown pages fall under Explore. */
export function tabForPath(pathname: string): TabId {
  if (startsWithSegment(pathname, "/journal")) return "journal";
  if (startsWithSegment(pathname, "/yo") || startsWithSegment(pathname, "/progreso")) return "me";
  return "explore";
}

/** Which Explore section a page belongs to (units sit on Tu camino, decks in Vocabulario). */
export function exploreSectionForPath(pathname: string): (typeof EXPLORE_SECTIONS)[number]["to"] | null {
  if (pathname === "/") return "/";
  if (startsWithSegment(pathname, "/camino") || startsWithSegment(pathname, "/unidad")) return "/camino";
  if (startsWithSegment(pathname, "/vocabulario") || startsWithSegment(pathname, "/estudiar") || startsWithSegment(pathname, "/tema")) return "/vocabulario";
  if (startsWithSegment(pathname, "/sonidos")) return "/sonidos";
  return null;
}

/**
 * The lesson player, review rounds, sound practice and the check to skip Pre-A1 are full screen with their own Leave
 * button, so they hide the header and the tabs (§9.5 rule 3). Every other page
 * shows them.
 */
export function hidesNavigation(pathname: string): boolean {
  return (
    startsWithSegment(pathname, "/leccion") ||
    startsWithSegment(pathname, "/repaso") ||
    startsWithSegment(pathname, "/comprobacion") ||
    startsWithSegment(pathname, "/sonidos/practica")
  );
}
