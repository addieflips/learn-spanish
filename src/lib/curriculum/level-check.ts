// The A1 level check (U15.L12) reports skill by skill: «Logrado» or «Todavía
// no», never an overall score (curriculum §11.3, CU3, M2). Client-safe: only
// activity ids and labels, no lesson content.
//
// Each counted part uses the shared 80 % pass mark (checks.ts), the same as
// the skip check: reading 6 of 7, writing 2 of 2, interaction 4 of 4. Listening
// joins once the reviewed audio exists; speaking stays practice until the
// voice check is validated (M6), so neither is reported as achieved or not.
import { latestSettledAttempt, partAchieved, type CheckEvent, type PartTally } from "./checks";

export interface LevelCheckPart {
  id: string;
  /** Spanish skill name shown to the learner. */
  skill: string;
  english: string;
  /** Graded activities of the lesson that count for this skill, in order. */
  items: readonly string[];
  /** What to reinforce on «Todavía no»: a unit the learner can go back to. */
  reinforce: { text: string; unitSlug: string; unitNumber: number };
}

export interface LevelCheckPending {
  skill: string;
  english: string;
  note: string;
}

export interface LevelCheck {
  lessonId: string;
  level: string;
  parts: readonly LevelCheckPart[];
  /** Skills in the curriculum's check that don't count yet, and why. */
  pending: readonly LevelCheckPending[];
}

const ids = (lesson: string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `${lesson}.a${String(from + i).padStart(2, "0")}`);

export const A1_LEVEL_CHECK: LevelCheck = {
  lessonId: "U15.L12",
  level: "A1",
  parts: [
    {
      id: "lectura",
      skill: "Comprensión lectora",
      english: "Reading",
      items: ids("U15.L12", 2, 8),
      reinforce: { text: "Notes, posters and chats", unitSlug: "u13", unitNumber: 13 },
    },
    {
      id: "escritura",
      skill: "Expresión escrita",
      english: "Writing",
      items: ids("U15.L12", 9, 10),
      reinforce: { text: "Forms and short texts about yourself", unitSlug: "u14", unitNumber: 14 },
    },
    {
      id: "interaccion",
      skill: "Interacción escrita",
      english: "Written interaction",
      items: ids("U15.L12", 11, 14),
      reinforce: { text: "Tú or usted, and polite turns", unitSlug: "u15", unitNumber: 15 },
    },
  ],
  pending: [
    { skill: "Comprensión auditiva", english: "Listening", note: "Joins this check once the reviewed audio is ready." },
    { skill: "Expresión oral", english: "Speaking", note: "Practice for now: it counts once the voice check is ready." },
  ],
};

const LEVEL_CHECKS = new Map<string, LevelCheck>([[A1_LEVEL_CHECK.lessonId, A1_LEVEL_CHECK]]);

export function levelCheckFor(lessonId: string): LevelCheck | undefined {
  return LEVEL_CHECKS.get(lessonId);
}

export type LevelCheckPartResult = Omit<LevelCheckPart, "items"> & PartTally;

/**
 * Pure: the result of one finished run, from its answers (first answer per
 * activity). A part with an unanswered item has no result.
 */
export function levelCheckFromRun(check: LevelCheck, results: readonly { activityId: string; correct: boolean }[]): LevelCheckPartResult[] {
  const byId = new Map(results.map((r) => [r.activityId, r.correct]));
  return check.parts.map(({ items, ...part }) => {
    const answered = items.filter((id) => byId.has(id)).length;
    const correct = items.filter((id) => byId.get(id) === true).length;
    const total = items.length;
    return { ...part, total, answered, correct, achieved: answered === total ? partAchieved(total, correct) : null };
  });
}

/** Pure: per skill, the latest settled attempt across every run. Events in time order. */
export function levelCheckFromEvents(check: LevelCheck, events: readonly CheckEvent[]): LevelCheckPartResult[] {
  return check.parts.map(({ items, ...part }) => ({ ...part, ...latestSettledAttempt(items, events) }));
}
