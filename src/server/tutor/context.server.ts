// The tutor's context package (Blueprint §11.2; Requisitos §12.2): built from
// the app's own records, never guessed, and only what the tutor needs. It
// names no learner: no id, email or account appears in it.
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import { LESSONS_BY_ID, UNITS } from "~/lib/curriculum";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { loadSessionLength } from "../preferences.server";
import { db as getDatabase } from "../db.server";
import { getNextLessonData } from "../lessons.server";
import { loadLevelCheck } from "../level-check.server";
import { loadMemory } from "./store.server";

export interface TutorContext {
  /** CEFR stage of the learner's next lesson, e.g. "pre-a1" or "a1". */
  level: string;
  currentUnit: { number: number; title: string } | null;
  lessonsFinished: number;
  /** Concepts taught in lessons the learner finished: grammar, sounds and pragmatics by name. */
  conceptsTaught: { id: string; name: string; stage: number | null }[];
  /** Words taught in finished lessons (Spanish form), the tutor's vocabulary limit plus flagged exposure. */
  wordsTaught: string[];
  /** Error tags seen at least twice in the last 30 days, most frequent first. */
  recurringErrors: { tag: string; count: number }[];
  /** Per-skill results of the latest level check, when taken. */
  skills: { skill: string; achieved: boolean | null }[];
  sessionLength: string;
  /** Learning facts the tutor wrote earlier; the learner can delete them. */
  memory: string;
}

/** Tags that mark an accepted variant or a note, not a mistake. */
const NOT_ERRORS = new Set(["variante-regional", "copia-modelo"]);

export async function buildTutorContext(learnerId: string | null): Promise<TutorContext> {
  const db = getDatabase();
  const [next, finishedRows, stateRows, errorRows, levelCheck, sessionLength, memory] = await Promise.all([
    getNextLessonData(learnerId),
    learnerId
      ? db.sql<{ lesson_id: string }>`SELECT lesson_id FROM lesson_progress WHERE learner_id = ${learnerId} AND status = 'terminada'`
      : Promise.resolve([]),
    learnerId
      ? db.sql<{ concept_id: string; stage: number | null }>`
          SELECT concept_id, max(stage)::int AS stage FROM concept_state WHERE learner_id = ${learnerId} GROUP BY concept_id`
      : Promise.resolve([]),
    learnerId
      ? db.sql<{ error_tag: string; n: number }>`
          SELECT error_tag, count(*)::int AS n FROM evidence_events
           WHERE learner_id = ${learnerId} AND error_tag IS NOT NULL AND created_at > now() - interval '30 days'
           GROUP BY error_tag HAVING count(*) >= 2 ORDER BY n DESC, error_tag LIMIT 12`
      : Promise.resolve([]),
    loadLevelCheck(learnerId),
    loadSessionLength(learnerId),
    loadMemory(learnerId),
  ]);

  const stageOf = new Map(stateRows.map((r) => [r.concept_id, r.stage]));
  const taught = new Set<string>();
  for (const { lesson_id } of finishedRows) {
    const found = LESSONS_BY_ID.get(lesson_id);
    if (!found) continue;
    for (const a of found.lesson.activities) {
      if ("concept" in a && typeof a.concept === "string") taught.add(a.concept);
      if ("concepts" in a && Array.isArray(a.concepts)) for (const c of a.concepts) taught.add(c);
    }
  }
  const meanings = vocabularyCatalogue().meaningsById;
  const conceptsTaught: TutorContext["conceptsTaught"] = [];
  const words = new Set<string>();
  for (const id of [...taught].sort()) {
    const concept = CURRICULUM_CONCEPTS_BY_ID.get(id);
    if (concept) conceptsTaught.push({ id, name: concept.name, stage: stageOf.get(id) ?? null });
    else {
      const m = meanings.get(id);
      if (m) words.add(m.es);
    }
  }

  const lastUnit = UNITS.at(-1)!;
  return {
    level: next?.unitLevel ?? lastUnit.level,
    currentUnit: next ? { number: next.unitNumber, title: next.unitTitle } : null,
    lessonsFinished: finishedRows.length,
    conceptsTaught,
    wordsTaught: [...words].sort((a, b) => a.localeCompare(b, "es")),
    recurringErrors: errorRows.filter((r) => !NOT_ERRORS.has(r.error_tag)).map((r) => ({ tag: r.error_tag, count: r.n })),
    skills: levelCheck ? levelCheck.parts.map((p) => ({ skill: p.english, achieved: p.achieved })) : [],
    sessionLength,
    memory,
  };
}
