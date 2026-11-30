// lesson_progress (decision R3): where each learner is in each lesson.
// Server-only. Kept apart from lessons.server.ts so progress.server.ts can
// reset and merge it without an import cycle.
import type { db as getDatabase } from "./db.server";

export type PoolClient = Awaited<ReturnType<ReturnType<typeof getDatabase>["pool"]["connect"]>>;

export interface LessonProgressRow {
  lesson_id: string;
  status: "en-curso" | "terminada";
  current_activity: string | null;
  content_version: string;
  started_at: Date;
  run_started_at: Date;
  updated_at: Date;
  completed_at: Date | null;
  times_completed: number;
}

/** Deletes a learner's lesson positions (used by progress reset). */
export async function clearLessonProgress(client: PoolClient, learnerId: string) {
  await client.query(`DELETE FROM lesson_progress WHERE learner_id = $1`, [learnerId]);
}

/**
 * Moves a signed-out learner's lesson positions into an account's learner
 * (inside the caller's transaction). For a lesson both have: the position of
 * whichever was saved more recently wins (R3), and a lesson finished on either
 * stays finished.
 */
export async function mergeLessonProgress(client: PoolClient, sourceId: string, targetId: string) {
  await client.query(
    `UPDATE lesson_progress t SET
       current_activity = CASE WHEN s.updated_at > t.updated_at THEN s.current_activity ELSE t.current_activity END,
       content_version = CASE WHEN s.updated_at > t.updated_at THEN s.content_version ELSE t.content_version END,
       run_started_at = CASE WHEN s.updated_at > t.updated_at THEN s.run_started_at ELSE t.run_started_at END,
       status = CASE WHEN s.status = 'terminada' OR t.status = 'terminada' THEN 'terminada' ELSE 'en-curso' END,
       started_at = LEAST(t.started_at, s.started_at),
       completed_at = LEAST(t.completed_at, s.completed_at),
       times_completed = t.times_completed + s.times_completed,
       updated_at = GREATEST(t.updated_at, s.updated_at)
      FROM lesson_progress s
     WHERE t.learner_id = $2 AND s.learner_id = $1 AND s.lesson_id = t.lesson_id`,
    [sourceId, targetId],
  );
  await client.query(
    `UPDATE lesson_progress SET learner_id = $2
      WHERE learner_id = $1
        AND lesson_id NOT IN (SELECT lesson_id FROM lesson_progress WHERE learner_id = $2)`,
    [sourceId, targetId],
  );
  await client.query(`DELETE FROM lesson_progress WHERE learner_id = $1`, [sourceId]);
}
