// The learner's latest level check result (the highest level they have
// answered: B1, then A2, then A1), skill by skill, worked out from the evidence its lesson
// recorded (nothing extra is stored). Server-only.
import type { CheckEvent } from "~/lib/curriculum/checks";
import { LEVEL_CHECKS_BY_LEVEL, levelCheckFromEvents, type LevelCheckPartResult } from "~/lib/curriculum/level-check";
import { db as getDatabase } from "./db.server";

export interface LevelCheckSummary {
  level: string;
  lessonSlug: string;
  parts: LevelCheckPartResult[];
  pending: { skill: string; english: string; note: string }[];
}

/** "U31.L04" → "u31-l04". */
const slugOf = (lessonId: string) => lessonId.toLowerCase().replace(".", "-");

/** null when the learner has never answered a level check. */
export async function loadLevelCheck(learnerId: string | null): Promise<LevelCheckSummary | null> {
  if (!learnerId) return null;
  const lessonIds = LEVEL_CHECKS_BY_LEVEL.map((c) => c.lessonId);
  const rows = await getDatabase().sql<CheckEvent & { lesson_id: string }>`
    SELECT lesson_id, activity_id, (result = 'correcto') AS correct FROM evidence_events
     WHERE learner_id = ${learnerId} AND lesson_id = ANY(${lessonIds}) AND result <> 'visto'
     ORDER BY created_at, id`;
  // The highest level the learner has started; its skills are what Progreso shows.
  const check = LEVEL_CHECKS_BY_LEVEL.find((c) => rows.some((r) => r.lesson_id === c.lessonId));
  if (!check) return null;
  const events = rows.filter((r) => r.lesson_id === check.lessonId).map(({ activity_id, correct }) => ({ activity_id, correct }));
  return {
    level: check.level,
    lessonSlug: slugOf(check.lessonId),
    parts: levelCheckFromEvents(check, events),
    pending: [...check.pending],
  };
}
