// Struggle help (Blueprint §4.6; Tarjeta 00 §7: look for the missing earlier
// knowledge, never just repeat the question). Pure rules; the server reads the
// answers and states (practice.server.ts getHelpData), and the Today plan
// offers one short refresher a day at most (today-plan.ts).
//
//   1. A concept is a struggle when it has STRUGGLE_MISSES open mistakes on at
//      least STRUGGLE_DAYS different days, and the latest answer on it was
//      still a miss. Open mistakes settle as in review (openMistakes): right
//      answers on two different days after the latest miss.
//   2. Its required prerequisites are checked (prerequisites.ts), weakest
//      first: open mistakes, then low review strength. Only ones the learner
//      has met in a lesson count; nothing new is taught here.
//   3. If one is weak, the refresher is on it, then a fresh activity on the
//      struggling concept. If none is, the concept itself is explained again
//      from another lesson, with activities other than the one missed.
import { RESOLVE_DAYS, type Attempt } from "./review";

/** Open mistakes that make a struggle (Methodology: «3 errores en dos sesiones»). */
export const STRUGGLE_MISSES = 3;
/** …on at least this many different days. */
export const STRUGGLE_DAYS = 2;
/**
 * A prerequisite with a review strength below this is weak: 0 means it was
 * missed recently (a miss takes two steps off) or never answered right yet.
 */
export const WEAK_STRENGTH = 1;
/** Practice items on the concept being refreshed, before the fresh one. */
export const HELP_ITEMS = 3;

export interface Struggle {
  open: number;
  days: number;
}

/** The struggle on one concept, from its attempts in time order; null when it isn't one. */
export function struggleFrom(attempts: Attempt[]): Struggle | null {
  let open = 0;
  let missDays = new Set<string>();
  let rightDays = new Set<string>();
  for (const a of attempts) {
    if (a.result === "incorrecto") {
      open++;
      missDays.add(a.localDay);
      rightDays = new Set();
    } else if (open > 0) {
      rightDays.add(a.localDay);
      if (rightDays.size >= RESOLVE_DAYS) {
        open = 0;
        missDays = new Set();
      }
    }
  }
  const last = attempts.at(-1);
  if (!last || last.result !== "incorrecto") return null;
  return open >= STRUGGLE_MISSES && missDays.size >= STRUGGLE_DAYS ? { open, days: missDays.size } : null;
}

export interface PrerequisiteView {
  conceptId: string;
  /** The learner has met it in a lesson (there's practice to give). */
  reached: boolean;
  /** Best review strength across directions; null with no state yet. */
  strength: number | null;
  mastered: boolean;
  /** Open mistakes on it (openMistakes). */
  openMistakes: number;
}

/** Whether a met prerequisite needs refreshing. */
export function isWeak(p: PrerequisiteView): boolean {
  if (!p.reached || p.mastered) return false;
  return p.openMistakes > 0 || p.strength === null || p.strength < WEAK_STRENGTH;
}

/** The weakest met prerequisite, or null when none is weak. */
export function weakestPrerequisite(prerequisites: PrerequisiteView[]): string | null {
  const weak = prerequisites.filter(isWeak);
  weak.sort((a, b) => b.openMistakes - a.openMistakes || (a.strength ?? -1) - (b.strength ?? -1) || a.conceptId.localeCompare(b.conceptId));
  return weak[0]?.conceptId ?? null;
}

/** The struggle to help with first: most open mistakes, then most days, then id (stable). */
export function firstStruggle(struggles: Map<string, Struggle>): string | null {
  const ranked = [...struggles].sort((a, b) => b[1].open - a[1].open || b[1].days - a[1].days || a[0].localeCompare(b[0]));
  return ranked[0]?.[0] ?? null;
}
