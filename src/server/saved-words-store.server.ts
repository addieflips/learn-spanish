// Saved words on sign-in. Kept apart from saved-words.server.ts so
// progress.server.ts can merge them without an import cycle.
import type { PoolClient } from "./lesson-progress.server";

/** Moves a signed-out learner's saved words into an account's learner (inside the caller's transaction). */
export async function mergeSavedWords(client: PoolClient, sourceId: string, targetId: string) {
  await client.query(
    `INSERT INTO saved_words (learner_id, meaning_id, source, context, saved_at)
     SELECT $2, meaning_id, source, context, saved_at FROM saved_words WHERE learner_id = $1
     ON CONFLICT (learner_id, meaning_id) DO NOTHING`,
    [sourceId, targetId],
  );
  await client.query(`DELETE FROM saved_words WHERE learner_id = $1`, [sourceId]);
}
