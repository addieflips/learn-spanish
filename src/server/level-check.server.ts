// The learner's latest A1 level check result, skill by skill, worked out from
// the evidence its lesson recorded (nothing extra is stored). Server-only.
import type { CheckEvent } from "~/lib/curriculum/checks";
import { A1_LEVEL_CHECK, levelCheckFromEvents, type LevelCheckPartResult } from "~/lib/curriculum/level-check";
import { db as getDatabase } from "./db.server";

export interface LevelCheckSummary {
  level: string;
  lessonSlug: string;
  parts: LevelCheckPartResult[];
  pending: { skill: string; english: string; note: string }[];
}

/** null when the learner has never answered the check. */
export async function loadLevelCheck(learnerId: string | null): Promise<LevelCheckSummary | null> {
  if (!learnerId) return null;
  const events = await getDatabase().sql<CheckEvent>`
    SELECT activity_id, (result = 'correcto') AS correct FROM evidence_events
     WHERE learner_id = ${learnerId} AND lesson_id = ${A1_LEVEL_CHECK.lessonId} AND result <> 'visto'
     ORDER BY created_at, id`;
  if (events.length === 0) return null;
  return {
    level: A1_LEVEL_CHECK.level,
    lessonSlug: "u15-l12",
    parts: levelCheckFromEvents(A1_LEVEL_CHECK, events),
    pending: [...A1_LEVEL_CHECK.pending],
  };
}
