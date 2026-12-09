// Journal rows written from other parts of the app: lesson texts (inside the
// lesson's transaction) and account merges. Kept apart from journal.server.ts
// so progress.server.ts and lessons.server.ts can use it without an import cycle.
import type { PoolClient } from "./lesson-progress.server";

/** Longest entry (Tarjeta 02 §15). */
export const MAX_ENTRY_CHARS = 8000;

/** Tidies a text from the page: same line endings, no trailing spaces at the end. */
export function cleanText(text: string): string {
  return text.replace(/\r\n?/g, "\n").replace(/\s+$/, "");
}

export async function addVersion(client: Pick<PoolClient, "query">, entryId: string, learnerId: string, body: string) {
  await client.query(`INSERT INTO journal_versions (entry_id, learner_id, body) VALUES ($1, $2, $3)`, [entryId, learnerId, body]);
}

// ---------------------------------------------------------------------------
// Texts from lessons, and account changes

/**
 * A lesson's Journal task (activity type JO): the learner's text is kept as a
 * saved entry with the task's prompt. Inside the lesson's own transaction, so
 * the text is saved exactly when the answer is.
 */
export async function saveLessonTextIn(
  client: PoolClient,
  learnerId: string,
  input: { lessonId: string; activityId: string; prompt: string; text: string },
): Promise<string | null> {
  const text = cleanText(input.text).slice(0, MAX_ENTRY_CHARS);
  if (!text.trim()) return null;
  const id = crypto.randomUUID();
  await client.query(
    `INSERT INTO journal_entries (id, learner_id, body, prompt_text, source, lesson_id, activity_id, saved_at)
     VALUES ($1, $2, $3, $4, 'leccion', $5, $6, now())`,
    [id, learnerId, text, input.prompt, input.lessonId, input.activityId],
  );
  await addVersion(client, id, learnerId, text);
  return id;
}

/** Moves a signed-out learner's entries to the account's learner when they sign in. */
export async function mergeJournal(client: PoolClient, sourceId: string, targetId: string) {
  await client.query(`UPDATE journal_entries SET learner_id = $2 WHERE learner_id = $1`, [sourceId, targetId]);
  await client.query(`UPDATE journal_versions SET learner_id = $2 WHERE learner_id = $1`, [sourceId, targetId]);
}
