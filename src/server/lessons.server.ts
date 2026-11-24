// Server-only lesson progress. Each finished lesson stores one attempt with
// its evidence split by kind, so the app can tell "recognised the answer"
// apart from "produced it" and "used it to communicate".
import { getDatabase } from "@netlify/database";
import { LESSONS_BY_SLUG } from "~/lib/lessons/curriculum";
import { ensureLearnerId, liveStreak, loadLearner, loadProgressRows, readLearnerId, touchLearner } from "./progress.server";

/** Evaluation score needed to count a lesson as passed. */
export const PASS_MARK = 0.7;

export interface Tally {
  correct: number;
  total: number;
}

export interface LessonAttemptInput {
  lessonSlug: string;
  localDate: string;
  recognition: Tally;
  comprehension: Tally;
  production: Tally;
  communication: Tally;
  evaluation: Tally;
}

export interface LessonStatus {
  slug: string;
  attempts: number;
  passed: boolean;
  /** Best evaluation score, 0–1, or null before the first attempt. */
  bestEvaluation: number | null;
  /** Evidence from the most recent attempt, 0–1 each (null when the lesson had none of that kind). */
  last: {
    recognition: number | null;
    comprehension: number | null;
    production: number | null;
    communication: number | null;
  } | null;
  lastOn: string | null;
}

export interface LearnHomeData {
  lessons: LessonStatus[];
  streakDays: number;
  studiedToday: boolean;
  /** Optional flashcard review waiting, shown as a secondary option. */
  cardsDue: number;
}

interface AttemptRow {
  lesson_slug: string;
  recognition_correct: number;
  recognition_total: number;
  comprehension_correct: number;
  comprehension_total: number;
  production_correct: number;
  production_total: number;
  communication_done: number;
  communication_total: number;
  evaluation_correct: number;
  evaluation_total: number;
  completed_on: string;
}

const ratio = (c: number, t: number) => (t > 0 ? c / t : null);

function summarize(rows: AttemptRow[]): LessonStatus[] {
  const bySlug = new Map<string, AttemptRow[]>();
  for (const row of rows) {
    const list = bySlug.get(row.lesson_slug);
    if (list) list.push(row);
    else bySlug.set(row.lesson_slug, [row]);
  }
  return [...bySlug.entries()].map(([slug, list]) => {
    const last = list[list.length - 1];
    const evals = list.map((r) => ratio(r.evaluation_correct, r.evaluation_total)).filter((v): v is number => v !== null);
    const best = evals.length ? Math.max(...evals) : null;
    return {
      slug,
      attempts: list.length,
      passed: best !== null && best >= PASS_MARK,
      bestEvaluation: best,
      last: {
        recognition: ratio(last.recognition_correct, last.recognition_total),
        comprehension: ratio(last.comprehension_correct, last.comprehension_total),
        production: ratio(last.production_correct, last.production_total),
        communication: ratio(last.communication_done, last.communication_total),
      },
      lastOn: String(last.completed_on).slice(0, 10),
    };
  });
}

async function loadAttempts(learnerId: string): Promise<AttemptRow[]> {
  const db = getDatabase();
  const rows = await db.sql<AttemptRow>`
    SELECT lesson_slug, recognition_correct, recognition_total, comprehension_correct, comprehension_total,
           production_correct, production_total, communication_done, communication_total,
           evaluation_correct, evaluation_total, to_char(completed_on, 'YYYY-MM-DD') AS completed_on
      FROM lesson_attempts
     WHERE learner_id = ${learnerId}
     ORDER BY created_at ASC, id ASC
  `;
  return rows.filter((r) => LESSONS_BY_SLUG.has(r.lesson_slug));
}

export async function getLessonStatusesData(): Promise<LessonStatus[]> {
  const learnerId = readLearnerId();
  if (!learnerId) return [];
  return summarize(await loadAttempts(learnerId));
}

export async function getLearnHomeData(): Promise<LearnHomeData> {
  const learnerId = readLearnerId();
  if (!learnerId) return { lessons: [], streakDays: 0, studiedToday: false, cardsDue: 0 };
  const [attempts, learner, cards] = await Promise.all([
    loadAttempts(learnerId),
    loadLearner(learnerId),
    loadProgressRows(learnerId),
  ]);
  return {
    lessons: summarize(attempts),
    ...liveStreak(learner),
    cardsDue: cards.filter((c) => c.is_due).length,
  };
}

const clampTally = (t: Tally): Tally => {
  const total = Math.max(0, Math.min(200, Math.floor(Number(t?.total) || 0)));
  const correct = Math.max(0, Math.min(total, Math.floor(Number(t?.correct) || 0)));
  return { correct, total };
};

export async function recordLessonAttemptData(input: LessonAttemptInput): Promise<LessonStatus> {
  if (!LESSONS_BY_SLUG.has(input.lessonSlug)) throw new Error("Unknown lesson");
  const learnerId = ensureLearnerId();
  const r = clampTally(input.recognition);
  const c = clampTally(input.comprehension);
  const p = clampTally(input.production);
  const m = clampTally(input.communication);
  const e = clampTally(input.evaluation);

  const db = getDatabase();
  const client = await db.pool.connect();
  try {
    await client.query("BEGIN");
    await touchLearner(client, learnerId, input.localDate);
    await client.query(
      `INSERT INTO lesson_attempts
         (learner_id, lesson_slug, recognition_correct, recognition_total, comprehension_correct, comprehension_total,
          production_correct, production_total, communication_done, communication_total,
          evaluation_correct, evaluation_total, completed_on)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13::date)`,
      [learnerId, input.lessonSlug, r.correct, r.total, c.correct, c.total, p.correct, p.total, m.correct, m.total, e.correct, e.total, input.localDate],
    );
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  const statuses = summarize(await loadAttempts(learnerId));
  return statuses.find((s) => s.slug === input.lessonSlug)!;
}

/** A review round counts toward the daily streak, like a lesson. */
export async function recordPracticeData(localDate: string): Promise<{ ok: true }> {
  const learnerId = ensureLearnerId();
  const db = getDatabase();
  const client = await db.pool.connect();
  try {
    await touchLearner(client, learnerId, localDate);
  } finally {
    client.release();
  }
  return { ok: true };
}
