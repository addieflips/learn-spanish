// The result of the check to skip Pre-A1 (D3), worked out from the evidence it
// recorded. Server-only. Kept apart from placement.server.ts so the lesson
// engine can read it without an import cycle.
//
// Nothing extra is stored: the check's answers are ordinary evidence events
// (lesson_id = PLACEMENT_ID) and its saved place is a lesson_progress row, so
// the result can always be recomputed. For each part the latest complete
// attempt counts (a retake that stopped halfway keeps the earlier result for
// the parts it didn't reach).
import { latestSettledAttempt } from "~/lib/curriculum/checks";
import { PLACEMENT_ID, PLACEMENT_PARTS } from "~/lib/curriculum/placement";
import { db as getDatabase } from "./db.server";
import type { LessonProgressRow } from "./lesson-progress.server";

export interface PlacementPartResult {
  id: string;
  title: string;
  english: string;
  units: string[];
  total: number;
  answered: number;
  correct: number;
  /** null: no complete attempt yet. */
  achieved: boolean | null;
}

export interface Placement {
  /** "none": never started; "en-curso": first run unfinished; "terminada": finished at least once. */
  status: "none" | "en-curso" | "terminada";
  /** A retake (or the first run) is in progress. */
  inProgress: boolean;
  parts: PlacementPartResult[];
  /**
   * Units placed out of: every part that covers them was achieved. Only once
   * the check has been finished. Assumed, not mastered (Blueprint §4.5).
   */
  assumedUnits: string[];
}

export interface PlacementEvent {
  activity_id: string;
  correct: boolean;
}

/** Pure: per part, the latest attempt whose result is settled. Events in time order. */
export function summarizeParts(events: PlacementEvent[]): PlacementPartResult[] {
  return PLACEMENT_PARTS.map((part) => ({
    id: part.id,
    title: part.title,
    english: part.english,
    units: part.units,
    ...latestSettledAttempt(
      part.items.map((i) => i.id),
      events,
    ),
  }));
}

/** Pure: units assumed when every part covering them was achieved. */
export function assumedUnitsFor(parts: PlacementPartResult[]): string[] {
  const units = [...new Set(parts.flatMap((p) => p.units))];
  return units.filter((u) => parts.filter((p) => p.units.includes(u)).every((p) => p.achieved === true));
}

export function placementFrom(row: LessonProgressRow | undefined, events: PlacementEvent[]): Placement {
  const parts = summarizeParts(events);
  const status = !row ? "none" : row.status === "terminada" ? "terminada" : "en-curso";
  return {
    status,
    inProgress: !!row && row.current_activity !== null,
    parts,
    assumedUnits: status === "terminada" ? assumedUnitsFor(parts) : [],
  };
}

export async function loadPlacement(learnerId: string | null): Promise<Placement> {
  if (!learnerId) return placementFrom(undefined, []);
  const db = getDatabase();
  const [rows, events] = await Promise.all([
    db.sql<LessonProgressRow>`
      SELECT * FROM lesson_progress WHERE learner_id = ${learnerId} AND lesson_id = ${PLACEMENT_ID}`,
    db.sql<PlacementEvent>`
      SELECT activity_id, (result = 'correcto') AS correct FROM evidence_events
       WHERE learner_id = ${learnerId} AND lesson_id = ${PLACEMENT_ID} AND result <> 'visto'
       ORDER BY created_at, id`,
  ]);
  return placementFrom(rows[0], events);
}
