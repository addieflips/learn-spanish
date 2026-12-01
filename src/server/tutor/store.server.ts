// Tutor storage (decisions R5, R26): sessions, messages that expire after 90
// days, the short memory summary, and token usage. Server-only. No AI call
// lives here; the gateway reads and writes through these functions.
import { db as getDatabase } from "../db.server";
import type { PoolClient } from "../lesson-progress.server";
import { LIMITS, hit } from "../rate-limit.server";

export const TUTOR_KINDS = ["journal_feedback", "scenario", "explain"] as const;
export type TutorKind = (typeof TUTOR_KINDS)[number];

/** Tutor messages are kept this long, then deleted (R26, approved 1 Dec 2026). */
export const MESSAGE_RETENTION_DAYS = 90;
export const MAX_MESSAGE_CHARS = 6000;
export const MAX_MEMORY_CHARS = 1200;

export interface TutorMessage {
  role: "learner" | "tutor";
  body: string;
  meta: unknown;
  createdAt: string;
}

export async function openSession(learnerId: string, kind: TutorKind, sourceId: string | null): Promise<string> {
  const id = crypto.randomUUID();
  const db = getDatabase();
  await db.sql`INSERT INTO learners (id) VALUES (${learnerId}) ON CONFLICT (id) DO NOTHING`;
  await db.sql`INSERT INTO tutor_sessions (id, learner_id, kind, source_id) VALUES (${id}, ${learnerId}, ${kind}, ${sourceId})`;
  return id;
}

/** Adds one message to the learner's own session. Throws if the session isn't theirs. */
export async function addMessage(learnerId: string, sessionId: string, role: TutorMessage["role"], body: string, meta: unknown = null) {
  if (body.length > MAX_MESSAGE_CHARS) throw new Error(`A tutor message holds up to ${MAX_MESSAGE_CHARS} characters`);
  const db = getDatabase();
  const updated = await db.sql<{ id: string }>`
    UPDATE tutor_sessions SET last_message_at = now() WHERE id = ${sessionId} AND learner_id = ${learnerId} RETURNING id`;
  if (updated.length === 0) throw new Error("No such tutor session");
  await db.sql`
    INSERT INTO tutor_messages (session_id, learner_id, role, body, meta)
    VALUES (${sessionId}, ${learnerId}, ${role}, ${body}, ${meta === null ? null : JSON.stringify(meta)}::jsonb)`;
}

/** The session's messages that haven't expired, oldest first. Only the learner's own. */
export async function sessionMessages(learnerId: string, sessionId: string): Promise<TutorMessage[]> {
  const rows = await getDatabase().sql<{ role: TutorMessage["role"]; body: string; meta: unknown; created_at: Date }>`
    SELECT role, body, meta, created_at FROM tutor_messages
     WHERE session_id = ${sessionId} AND learner_id = ${learnerId} AND expires_at > now()
     ORDER BY created_at, id`;
  return rows.map((r) => ({ role: r.role, body: r.body, meta: r.meta, createdAt: new Date(r.created_at).toISOString() }));
}

export async function loadMemory(learnerId: string | null): Promise<string> {
  if (!learnerId) return "";
  const [row] = await getDatabase().sql<{ summary: string }>`SELECT summary FROM tutor_memory WHERE learner_id = ${learnerId}`;
  return row?.summary ?? "";
}

export async function saveMemory(learnerId: string, summary: string) {
  const text = summary.trim().slice(0, MAX_MEMORY_CHARS);
  await getDatabase().sql`
    INSERT INTO tutor_memory (learner_id, summary, updated_at) VALUES (${learnerId}, ${text}, now())
    ON CONFLICT (learner_id) DO UPDATE SET summary = EXCLUDED.summary, updated_at = now()`;
}

/** The learner deletes what the tutor remembers about their learning. */
export async function forgetMemory(learnerId: string) {
  await getDatabase().sql`DELETE FROM tutor_memory WHERE learner_id = ${learnerId}`;
}

export async function recordUsage(
  learnerId: string,
  kind: TutorKind,
  model: string,
  usage: { input: number; cacheRead: number; cacheWrite: number; output: number },
) {
  await getDatabase().sql`
    INSERT INTO tutor_usage (learner_id, kind, model, input_tokens, cache_read_tokens, cache_write_tokens, output_tokens)
    VALUES (${learnerId}, ${kind}, ${model}, ${usage.input}, ${usage.cacheRead}, ${usage.cacheWrite}, ${usage.output})`;
}

/**
 * Daily caps per learner (approved with the plan, 1 Dec 2026): 40 tutor turns
 * and 10 Journal feedbacks. Throws RateLimitError, which the app shows as a
 * friendly "come back tomorrow" message.
 */
export async function limitTutorCall(learnerId: string, kind: TutorKind) {
  if (kind === "journal_feedback") await hit(`tutor-feedback:learner:${learnerId}`, LIMITS.journalFeedbackPerLearner);
  else await hit(`tutor-turn:learner:${learnerId}`, LIMITS.tutorTurnsPerLearner);
}

export { purgeExpiredMessages } from "./retention.server";

/**
 * Moves a signed-out learner's tutor data into an account's learner (inside
 * the caller's transaction). Sessions, messages and usage all move; for the
 * memory summary the more recent one wins.
 */
export async function mergeTutor(client: PoolClient, sourceId: string, targetId: string) {
  await client.query(`UPDATE tutor_sessions SET learner_id = $2 WHERE learner_id = $1`, [sourceId, targetId]);
  await client.query(`UPDATE tutor_messages SET learner_id = $2 WHERE learner_id = $1`, [sourceId, targetId]);
  await client.query(`UPDATE tutor_usage SET learner_id = $2 WHERE learner_id = $1`, [sourceId, targetId]);
  await client.query(
    `UPDATE tutor_memory t SET summary = s.summary, updated_at = s.updated_at
       FROM tutor_memory s
      WHERE t.learner_id = $2 AND s.learner_id = $1 AND s.updated_at > t.updated_at`,
    [sourceId, targetId],
  );
  await client.query(
    `UPDATE tutor_memory SET learner_id = $2
      WHERE learner_id = $1 AND NOT EXISTS (SELECT 1 FROM tutor_memory WHERE learner_id = $2)`,
    [sourceId, targetId],
  );
  await client.query(`DELETE FROM tutor_memory WHERE learner_id = $1`, [sourceId]);
}
