// A learner's own data (Blueprint §13, item 24; Requisitos R6, S18): the
// permissions they give before any text leaves Sobremesa, a download of
// everything stored about them, and deleting all of it. Server-only.
//
// Everything is keyed by the learner id in the httpOnly cookie, as elsewhere.
// Deleting removes the learner row; every learner table cascades from it
// (accounts, progress, evidence, lessons, journal, preferences, consents,
// tutor sessions, messages, memory and usage).
import { deleteCookie } from "@tanstack/react-start/server";
import { db as getDatabase } from "./db.server";
import type { PoolClient } from "./lesson-progress.server";
import { LIMITS, hit } from "./rate-limit.server";

export const CONSENT_KINDS = ["tutor", "journal_feedback"] as const;
export type ConsentKind = (typeof CONSENT_KINDS)[number];

export function isConsentKind(value: unknown): value is ConsentKind {
  return typeof value === "string" && (CONSENT_KINDS as readonly string[]).includes(value);
}

export type Consents = Record<ConsentKind, boolean>;

const NONE: Consents = { tutor: false, journal_feedback: false };

/** Which permissions stand now. A learner who never answered has given none. */
export async function loadConsents(learnerId: string | null): Promise<Consents> {
  if (!learnerId) return { ...NONE };
  const rows = await getDatabase().sql<{ kind: string; granted: boolean }>`
    SELECT kind, (granted_at IS NOT NULL AND revoked_at IS NULL) AS granted
      FROM consents WHERE learner_id = ${learnerId}`;
  const out = { ...NONE };
  for (const r of rows) if (isConsentKind(r.kind)) out[r.kind] = r.granted;
  return out;
}

/** True only while the learner's permission of this kind stands. Checked before every send. */
export async function hasConsent(learnerId: string | null, kind: ConsentKind): Promise<boolean> {
  return (await loadConsents(learnerId))[kind];
}

/** Gives or withdraws one permission. Withdrawing keeps when it was given, for the record. */
export async function setConsent(learnerId: string, kind: ConsentKind, granted: boolean): Promise<Consents> {
  await hit(`consent:learner:${learnerId}`, LIMITS.consentWritesPerLearner);
  const db = getDatabase();
  await db.sql`INSERT INTO learners (id) VALUES (${learnerId}) ON CONFLICT (id) DO NOTHING`;
  if (granted) {
    await db.sql`
      INSERT INTO consents (learner_id, kind, granted_at, revoked_at, updated_at) VALUES (${learnerId}, ${kind}, now(), NULL, now())
      ON CONFLICT (learner_id, kind) DO UPDATE SET granted_at = now(), revoked_at = NULL, updated_at = now()`;
  } else {
    await db.sql`
      UPDATE consents SET revoked_at = now(), updated_at = now()
       WHERE learner_id = ${learnerId} AND kind = ${kind} AND revoked_at IS NULL`;
  }
  return loadConsents(learnerId);
}

/**
 * Moves a signed-out learner's consents into an account's learner (inside the
 * caller's transaction). For a kind both have, the more recent choice wins:
 * a "no" given on any device is never overridden by an older "yes".
 */
export async function mergeConsents(client: PoolClient, sourceId: string, targetId: string) {
  await client.query(
    `UPDATE consents t SET granted_at = s.granted_at, revoked_at = s.revoked_at, updated_at = s.updated_at
       FROM consents s
      WHERE t.learner_id = $2 AND s.learner_id = $1 AND s.kind = t.kind AND s.updated_at > t.updated_at`,
    [sourceId, targetId],
  );
  await client.query(
    `UPDATE consents SET learner_id = $2
      WHERE learner_id = $1 AND kind NOT IN (SELECT kind FROM consents WHERE learner_id = $2)`,
    [sourceId, targetId],
  );
  await client.query(`DELETE FROM consents WHERE learner_id = $1`, [sourceId]);
}

// ---------------------------------------------------------------------------
// Download everything

/** Tables holding a learner's data, with the columns that leave out internal ids. */
const EXPORT_TABLES: { table: string; label: string; order: string }[] = [
  { table: "lesson_progress", label: "lessons", order: "started_at" },
  { table: "evidence_events", label: "answers", order: "created_at, id" },
  { table: "concept_state", label: "concepts", order: "concept_id, direction" },
  { table: "card_progress", label: "deckCards", order: "card_id" },
  { table: "review_events", label: "deckAnswers", order: "id" },
  { table: "journal_entries", label: "journal", order: "created_at, id" },
  { table: "journal_versions", label: "journalVersions", order: "created_at, id" },
  { table: "learner_preferences", label: "preferences", order: "learner_id" },
  { table: "saved_words", label: "savedWords", order: "saved_at, meaning_id" },
  { table: "consents", label: "permissions", order: "kind" },
  { table: "tutor_sessions", label: "tutorSessions", order: "started_at" },
  { table: "tutor_messages", label: "tutorMessages", order: "created_at, id" },
  { table: "tutor_memory", label: "tutorMemory", order: "learner_id" },
  { table: "tutor_usage", label: "tutorUsage", order: "created_at, id" },
];

export interface DataExport {
  format: "sobremesa-export";
  version: 1;
  exportedAt: string;
  account: { email: string | null; createdAt: string | null } | null;
  learner: { studyDays: number; longestRun: number; lastStudiedOn: string | null } | null;
  [section: string]: unknown;
}

function clean(row: Record<string, unknown>) {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(row)) {
    if (k === "learner_id") continue;
    out[k] = v instanceof Date ? v.toISOString() : v;
  }
  return out;
}

/** Everything stored about this learner, as plain JSON. Nothing about anyone else. */
export async function exportAllData(learnerId: string | null): Promise<DataExport> {
  const base: DataExport = { format: "sobremesa-export", version: 1, exportedAt: new Date().toISOString(), account: null, learner: null };
  if (!learnerId) return base;
  await hit(`export:learner:${learnerId}`, LIMITS.exportsPerLearner);
  const db = getDatabase();
  const [learner] = await db.sql<{ streak_days: number; longest_streak_days: number; last_studied_on: string | null }>`
    SELECT streak_days, longest_streak_days, to_char(last_studied_on, 'YYYY-MM-DD') AS last_studied_on FROM learners WHERE id = ${learnerId}`;
  const [account] = await db.sql<{ email: string | null; created_at: Date | null }>`
    SELECT email, created_at FROM accounts WHERE learner_id = ${learnerId}`;
  const out: DataExport = {
    ...base,
    account: account ? { email: account.email, createdAt: account.created_at ? new Date(account.created_at).toISOString() : null } : null,
    learner: learner ? { studyDays: learner.streak_days, longestRun: learner.longest_streak_days, lastStudiedOn: learner.last_studied_on } : null,
  };
  for (const { table, label, order } of EXPORT_TABLES) {
    const { rows } = await db.pool.query(`SELECT * FROM ${table} WHERE learner_id = $1 ORDER BY ${order}`, [learnerId]);
    out[label] = (rows as Record<string, unknown>[]).map(clean);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Delete everything

/**
 * Deletes every row about this learner, in one transaction, and forgets this
 * browser's learner cookie. Returns whether anything was stored. The sign-in
 * record itself lives with Firebase and is removed by the browser.
 */
export async function deleteAllData(learnerId: string | null): Promise<{ deleted: boolean }> {
  if (!learnerId) return { deleted: false };
  await hit(`reset:learner:${learnerId}`, LIMITS.resetsPerLearner);
  const client = await getDatabase().pool.connect();
  let deleted = false;
  try {
    await client.query("BEGIN");
    const result = await client.query(`DELETE FROM learners WHERE id = $1`, [learnerId]);
    deleted = (result.rowCount ?? 0) > 0;
    // Counters that carry the learner id in their name (rate limits).
    await client.query(`DELETE FROM rate_limits WHERE bucket LIKE '%:learner:' || $1`, [learnerId]);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  // Same cookie name as progress.server.ts (not imported: that module imports this one).
  deleteCookie("sobremesa_learner", { path: "/" });
  return { deleted };
}
