// What the "Today" plan on Inicio is worked out from (today-plan.ts). Server-only.
//
// Nothing new is stored: every fact comes from tables the app already keeps
// (lesson_progress, evidence_events, journal_entries, learner_preferences),
// through the same functions Inicio, Repaso and the lesson player use, so the
// plan can't drift from what those screens do.
import { LESSONS_BY_ID, UNITS } from "~/lib/curriculum";
import { JOURNAL_PROMPTS } from "~/lib/curriculum/journal-prompts";
import type { PlanLesson, PlanPrompt, TodayFacts } from "~/lib/today-plan";
import { db as getDatabase } from "./db.server";
import { getNextLessonData } from "./lessons.server";
import { getPracticeSessionData } from "./practice.server";
import { loadSessionLength } from "./preferences.server";
import { readLearnerId } from "./progress.server";

/** How far back per-day counts go: enough to cover any time zone's today. */
const RECENT_DAYS = 3;

export async function getTodayFactsData(now: Date = new Date()): Promise<TodayFacts> {
  const learnerId = readLearnerId();
  const serverToday = now.toISOString().slice(0, 10);
  const db = getDatabase();
  const since = new Date(now.getTime() - RECENT_DAYS * 86_400_000);
  const weekAgo = new Date(now.getTime() - 8 * 86_400_000);

  const [next, practice, sessionLength, reviewRows, completedRows, wordRows, journalRows, finishedCount] = await Promise.all([
    getNextLessonData(learnerId),
    getPracticeSessionData(now),
    loadSessionLength(learnerId),
    learnerId
      ? db.sql<{ day: string; n: number }>`
          SELECT to_char(local_day, 'YYYY-MM-DD') AS day, count(*)::int AS n
            FROM evidence_events
           WHERE learner_id = ${learnerId} AND lesson_id IS NULL AND activity_id IS NOT NULL
             AND result <> 'visto' AND created_at > ${since}
           GROUP BY local_day`
      : [],
    learnerId
      ? db.sql<{ lesson_id: string; completed_at: Date }>`
          SELECT lesson_id, completed_at FROM lesson_progress
           WHERE learner_id = ${learnerId} AND completed_at IS NOT NULL AND completed_at > ${since}
           ORDER BY completed_at DESC`
      : [],
    learnerId
      ? db.sql<{ day: string; n: number }>`
          SELECT day, count(*)::int AS n FROM (
            SELECT to_char(min(local_day), 'YYYY-MM-DD') AS day
              FROM evidence_events
             WHERE learner_id = ${learnerId} AND concept_kind = 'lexico'
             GROUP BY concept_id
          ) firsts
           WHERE day >= ${since.toISOString().slice(0, 10)}
           GROUP BY day`
      : [],
    learnerId
      ? db.sql<{ prompt_id: string; saved_at: Date }>`
          SELECT prompt_id, saved_at FROM journal_entries
           WHERE learner_id = ${learnerId} AND prompt_id IS NOT NULL AND saved_at IS NOT NULL AND saved_at > ${weekAgo}`
      : [],
    learnerId
      ? db.sql<{ n: number }>`SELECT count(*)::int AS n FROM lesson_progress WHERE learner_id = ${learnerId} AND status = 'terminada'`
      : [{ n: 0 }],
  ]);

  const lessonsCompleted = completedRows.flatMap((r) => {
    const found = LESSONS_BY_ID.get(r.lesson_id);
    return found ? [{ slug: found.lesson.slug, title: found.lesson.title, unitNumber: found.unit.number, at: new Date(r.completed_at).toISOString() }] : [];
  });

  const lesson: PlanLesson | null = next
    ? {
        slug: next.lesson.slug,
        title: next.lesson.title,
        objective: next.lesson.objective,
        minutes: next.lesson.minutes,
        status: next.lesson.status,
        done: next.lesson.done,
        total: next.lesson.total,
        unitNumber: next.unitNumber,
        lessonNumber: next.lessonNumber,
        lessonsInUnit: next.lessonsInUnit,
        brandNew: Number(finishedCount[0]?.n ?? 0) === 0 && next.lesson.status === "nueva",
      }
    : null;

  // Only the prompts the plan could suggest: the units of lessons finished
  // lately, the learner's current unit and the one before it.
  const units = new Set(lessonsCompleted.map((l) => l.unitNumber));
  if (next) {
    units.add(next.unitNumber);
    units.add(next.unitNumber - 1);
  }
  const prompts: PlanPrompt[] = [];
  for (const unitNumber of units) {
    const unit = UNITS.find((u) => u.number === unitNumber);
    const prompt = unit ? JOURNAL_PROMPTS.find((p) => p.unit === unit.id) : undefined;
    if (prompt) prompts.push({ id: prompt.id, title: prompt.title, unitNumber });
  }

  const due = practice.items.filter((i) => i.reason !== "extra").length;
  return {
    sessionLength,
    serverToday,
    review: {
      due,
      available: practice.items.length,
      answeredByDay: Object.fromEntries(reviewRows.map((r) => [r.day, Number(r.n)])),
    },
    lesson,
    lessonsCompleted,
    newWordsByDay: Object.fromEntries(wordRows.map((r) => [r.day, Number(r.n)])),
    prompts,
    journalSaved: journalRows.map((r) => ({ promptId: r.prompt_id, at: new Date(r.saved_at).toISOString() })),
  };
}
