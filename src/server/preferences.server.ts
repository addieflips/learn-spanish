// Learner preferences (decision R5; Tarjeta 02 S3). Server-only. For now the
// session length; other settings join as the features they control are built.
// Kept apart from progress.server.ts so it can merge preferences on sign-in
// without an import cycle.
import { DEFAULT_SESSION_LENGTH, isSessionLength, type SessionLength } from "~/lib/session-length";
import { db as getDatabase } from "./db.server";
import type { PoolClient } from "./lesson-progress.server";
import { LIMITS, clientIp, hit } from "./rate-limit.server";
import { LIFE_AREA_IDS, isLifeArea } from "~/lib/vocabulary/my-world";
import { LESSONS_BY_ID } from "~/lib/curriculum";
import { DEFAULT_UI_PREFS, isAddress, isInterfaceLanguage, type Address, type InterfaceLanguage, type UiPrefs } from "~/lib/ui-prefs";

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

/** The A1 level check: finishing it opens A2 (and the Spanish interface, D2). */
export const A1_LEVEL_CHECK = "U15.L12";

/**
 * Whether the learner has reached A2: the A1 level check finished, or any
 * lesson of A2 or above started or finished. Placement only skips Pre-A1, so
 * it doesn't open A2 by itself.
 */
export async function reachedA2(learnerId: string | null): Promise<boolean> {
  if (!learnerId) return false;
  const rows = await getDatabase().sql<{ lesson_id: string; status: string }>`
    SELECT lesson_id, status FROM lesson_progress WHERE learner_id = ${learnerId}`;
  return rows.some((r) => {
    if (r.lesson_id === A1_LEVEL_CHECK) return r.status === "terminada";
    const level = LESSONS_BY_ID.get(r.lesson_id)?.unit.level;
    return !!level && level !== "pre-a1" && level !== "a1";
  });
}

/** Interface language and tú/usted, with whether Spanish can be chosen yet. */
export async function loadUiPrefs(learnerId: string | null): Promise<UiPrefs> {
  if (!learnerId) return DEFAULT_UI_PREFS;
  const [[row], spanishAvailable] = await Promise.all([
    getDatabase().sql<{ address: string; interface_language: string }>`
      SELECT address, interface_language FROM learner_preferences WHERE learner_id = ${learnerId}`,
    reachedA2(learnerId),
  ]);
  return {
    language: row && isInterfaceLanguage(row.interface_language) ? row.interface_language : DEFAULT_UI_PREFS.language,
    address: row && isAddress(row.address) ? row.address : DEFAULT_UI_PREFS.address,
    spanishAvailable,
  };
}

export class PreferenceError extends Error {}

/**
 * Saves tú/usted and/or the interface language. Spanish can only be chosen
 * once the learner has reached A2 (D2); English is always allowed.
 */
export async function saveUiPrefs(
  learnerId: string,
  isNew: boolean,
  change: { address?: Address; language?: InterfaceLanguage },
): Promise<UiPrefs> {
  if (change.language === "es" && !(await reachedA2(learnerId))) {
    throw new PreferenceError("The Spanish interface opens once you reach A2");
  }
  const ip = clientIp();
  if (isNew && ip !== "unknown") await hit(`new-learner:ip:${ip}`, LIMITS.newLearnersPerIp);
  await hit(`preferences:learner:${learnerId}`, LIMITS.preferenceWritesPerLearner);
  const db = getDatabase();
  await db.sql`INSERT INTO learners (id) VALUES (${learnerId}) ON CONFLICT (id) DO NOTHING`;
  const address = change.address ?? null;
  const language = change.language ?? null;
  await db.sql`
    INSERT INTO learner_preferences (learner_id, address, interface_language, updated_at)
    VALUES (${learnerId}, ${address ?? DEFAULT_UI_PREFS.address}, ${language ?? DEFAULT_UI_PREFS.language}, now())
    ON CONFLICT (learner_id) DO UPDATE SET
      address = COALESCE(${address}, learner_preferences.address),
      interface_language = COALESCE(${language}, learner_preferences.interface_language),
      updated_at = now()`;
  return loadUiPrefs(learnerId);
}

/**
 * Moves a signed-out learner's preferences into an account's learner (inside
 * the caller's transaction). If both chose, the more recent choice wins.
 */
export async function mergePreferences(client: PoolClient, sourceId: string, targetId: string) {
  await client.query(
    `UPDATE learner_preferences t SET session_length = s.session_length, life_areas = s.life_areas,
            address = s.address, interface_language = s.interface_language, updated_at = s.updated_at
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
