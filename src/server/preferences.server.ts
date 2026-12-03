// Learner preferences (decision R5; Tarjeta 02 S3). Server-only. For now the
// session length; other settings join as the features they control are built.
// Kept apart from progress.server.ts so it can merge preferences on sign-in
// without an import cycle.
import { DEFAULT_SESSION_LENGTH, isSessionLength, type SessionLength } from "~/lib/session-length";
import { db as getDatabase } from "./db.server";
import type { PoolClient } from "./lesson-progress.server";
import { LIMITS, clientIp, hit } from "./rate-limit.server";
import { LIFE_AREA_IDS, isLifeArea } from "~/lib/vocabulary/my-world";

/** The learner's session length, or the default when they haven't chosen one. */
export async function loadSessionLength(learnerId: string | null): Promise<SessionLength> {
  if (!learnerId) return DEFAULT_SESSION_LENGTH;
  const [row] = await getDatabase().sql<{ session_length: string }>`
    SELECT session_length FROM learner_preferences WHERE learner_id = ${learnerId}`;
  return row && isSessionLength(row.session_length) ? row.session_length : DEFAULT_SESSION_LENGTH;
}

/**
 * Saves the session length. A learner who hasn't answered anything yet gets
 * their row here (rate limited like a first answer).
 */
export async function saveSessionLength(learnerId: string, isNew: boolean, length: SessionLength): Promise<SessionLength> {
  const ip = clientIp();
  if (isNew && ip !== "unknown") await hit(`new-learner:ip:${ip}`, LIMITS.newLearnersPerIp);
  await hit(`preferences:learner:${learnerId}`, LIMITS.preferenceWritesPerLearner);
  const db = getDatabase();
  await db.sql`INSERT INTO learners (id) VALUES (${learnerId}) ON CONFLICT (id) DO NOTHING`;
  await db.sql`
    INSERT INTO learner_preferences (learner_id, session_length, updated_at) VALUES (${learnerId}, ${length}, now())
    ON CONFLICT (learner_id) DO UPDATE SET session_length = EXCLUDED.session_length, updated_at = now()`;
  return length;
}

/** The parts of life the learner chose for «mi mundo» (in the fixed order). */
export async function loadLifeAreas(learnerId: string | null): Promise<string[]> {
  if (!learnerId) return [];
  const [row] = await getDatabase().sql<{ life_areas: string[] }>`
    SELECT life_areas FROM learner_preferences WHERE learner_id = ${learnerId}`;
  const chosen = (row?.life_areas ?? []).filter(isLifeArea);
  return LIFE_AREA_IDS.filter((id) => chosen.includes(id));
}

/** Saves the learner's life areas (unknown ids are dropped). */
export async function saveLifeAreas(learnerId: string, isNew: boolean, areas: string[]): Promise<string[]> {
  const ip = clientIp();
  if (isNew && ip !== "unknown") await hit(`new-learner:ip:${ip}`, LIMITS.newLearnersPerIp);
  await hit(`preferences:learner:${learnerId}`, LIMITS.preferenceWritesPerLearner);
  const chosen = LIFE_AREA_IDS.filter((id) => areas.includes(id));
  const db = getDatabase();
  await db.sql`INSERT INTO learners (id) VALUES (${learnerId}) ON CONFLICT (id) DO NOTHING`;
  await db.sql`
    INSERT INTO learner_preferences (learner_id, life_areas, updated_at) VALUES (${learnerId}, ${chosen}, now())
    ON CONFLICT (learner_id) DO UPDATE SET life_areas = EXCLUDED.life_areas, updated_at = now()`;
  return chosen;
}

/**
 * Moves a signed-out learner's preferences into an account's learner (inside
 * the caller's transaction). If both chose, the more recent choice wins.
 */
export async function mergePreferences(client: PoolClient, sourceId: string, targetId: string) {
  await client.query(
    `UPDATE learner_preferences t SET session_length = s.session_length, life_areas = s.life_areas, updated_at = s.updated_at
       FROM learner_preferences s
      WHERE t.learner_id = $2 AND s.learner_id = $1 AND s.updated_at > t.updated_at`,
    [sourceId, targetId],
  );
  await client.query(
    `UPDATE learner_preferences SET learner_id = $2
      WHERE learner_id = $1
        AND NOT EXISTS (SELECT 1 FROM learner_preferences WHERE learner_id = $2)`,
    [sourceId, targetId],
  );
  await client.query(`DELETE FROM learner_preferences WHERE learner_id = $1`, [sourceId]);
}
