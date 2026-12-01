// Evidence and concept state (decision R1; Tarjeta 02 §13; Tarjeta 06 §4, §6).
// Server-only. Learner ids are passed in explicitly so the lesson player,
// review and tests can all call these the same way. The lesson player
// (lessons.server.ts) records through recordEvidenceIn, inside its own
// transaction.
//
// Each recorded attempt, in one transaction:
//   1. stores the evidence event;
//   2. recomputes that concept's mastery in that direction from all its events
//      (so a rule change can be replayed over the history);
//   3. moves the review schedule one step (review.ts).
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import type { ConceptKind } from "~/lib/curriculum/types";
import { conceptIdFor as vocabularyConceptIdFor, vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import {
  ACTIVITY_TYPES,
  directionState,
  visibleLabel,
  type DirectionState,
  type EvidenceEvent,
  type EvidenceResult,
  type Options,
  type VisibleLabel,
} from "~/lib/vocabulary/mastery";
import { nextSchedule, scheduleFromCardProgress, type Schedule } from "~/lib/vocabulary/review";
import type { Direction, Skill } from "~/lib/vocabulary/types";
import { db as getDatabase } from "./db.server";

/** A connection checked out of the pool, for work inside a transaction. */
type PoolClient = Awaited<ReturnType<ReturnType<typeof getDatabase>["pool"]["connect"]>>;

/** A curriculum concept (F02…) keeps its id; a vocabulary alias is stored under its primary sense. */
export function conceptIdFor(id: string): string {
  return CURRICULUM_CONCEPTS_BY_ID.has(id) ? id : vocabularyConceptIdFor(id);
}

/** lexico for vocabulary senses; the curriculum's own kind for F/G/P concepts. */
export function conceptKindFor(id: string): ConceptKind {
  return CURRICULUM_CONCEPTS_BY_ID.get(id)?.kind ?? "lexico";
}

export interface EvidenceInput {
  /** A sense id (card id) or a curriculum concept code (F02). An alias is stored under its primary sense. */
  conceptId: string;
  direction: Direction;
  activityType: string;
  result: EvidenceResult;
  /** True if any help was used. */
  helpUsed?: boolean;
  skill?: Skill;
  errorTag?: string;
  responseMs?: number;
  confidence?: number;
  lessonId?: string;
  activityId?: string;
  contentVersion?: string;
  /** The learner's local date, YYYY-MM-DD. */
  localDay: string;
  /** For tests and imports; defaults to now. */
  at?: Date;
}

export class EvidenceError extends Error {}

/** Checks an input before anything is written. Throws EvidenceError. */
export function validateEvidence(input: EvidenceInput): void {
  if (!CURRICULUM_CONCEPTS_BY_ID.has(input.conceptId) && !vocabularyCatalogue().meaningsById.has(input.conceptId)) {
    throw new EvidenceError(`Unknown concept: ${input.conceptId}`);
  }
  const type = ACTIVITY_TYPES[input.activityType];
  if (!type) throw new EvidenceError(`Unknown activity type: ${input.activityType}`);
  if (input.direction !== "receptiva" && input.direction !== "productiva") throw new EvidenceError("Unknown direction");
  if (!type.directions.includes(input.direction)) {
    throw new EvidenceError(`${input.activityType} does not give ${input.direction} evidence`);
  }
  if (!["correcto", "incorrecto", "visto"].includes(input.result)) throw new EvidenceError("Unknown result");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.localDay)) throw new EvidenceError("localDay must be YYYY-MM-DD");
  if (input.confidence !== undefined && ![1, 2, 3].includes(input.confidence)) throw new EvidenceError("confidence must be 1–3");
  if (input.responseMs !== undefined && (!Number.isInteger(input.responseMs) || input.responseMs < 0)) {
    throw new EvidenceError("responseMs must be a non-negative integer");
  }
}

interface EventRow {
  concept_id: string;
  direction: Direction;
  activity_type: string;
  result: EvidenceResult;
  help_used: boolean;
  error_tag: string | null;
  response_ms: number | null;
  activity_id: string | null;
  local_day: string | Date;
  created_at: Date;
}

function toEvent(row: EventRow): EvidenceEvent {
  const day = row.local_day instanceof Date ? row.local_day.toISOString().slice(0, 10) : String(row.local_day).slice(0, 10);
  return {
    conceptId: row.concept_id,
    direction: row.direction,
    activityType: row.activity_type,
    result: row.result,
    independent: !row.help_used,
    ...(row.error_tag ? { errorTag: row.error_tag } : {}),
    ...(row.response_ms !== null ? { responseMs: row.response_ms } : {}),
    ...(row.activity_id ? { activityId: row.activity_id } : {}),
    localDay: day,
    createdAt: new Date(row.created_at),
  };
}

interface StateRow {
  concept_id: string;
  direction: Direction;
  state: string;
  stage: number;
  review_strength: number;
  due_at: Date | null;
  mastered_at: Date | null;
  needs_reinforcement: boolean;
  retained: boolean;
  last_activity_type: string | null;
  last_seen_at: Date | null;
}

/** Records one attempt and updates the concept state. Returns the new state. */
export async function recordEvidence(learnerId: string, input: EvidenceInput, options: Options = {}): Promise<DirectionState> {
  validateEvidence(input);
  const client = await getDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    await client.query(`INSERT INTO learners (id) VALUES ($1) ON CONFLICT (id) DO NOTHING`, [learnerId]);
    const state = await recordEvidenceIn(client, learnerId, input, options);
    await client.query("COMMIT");
    return state;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

/**
 * The same, inside the caller's transaction (the learner row must exist).
 * The lesson player uses this so the evidence and the saved lesson position
 * are written together or not at all.
 */
export async function recordEvidenceIn(
  client: PoolClient,
  learnerId: string,
  input: EvidenceInput,
  options: Options = {},
): Promise<DirectionState> {
  validateEvidence(input);
  const conceptId = conceptIdFor(input.conceptId);
  const kind = conceptKindFor(conceptId);
  const at = input.at ?? new Date();
  const stage = ACTIVITY_TYPES[input.activityType].stage;
  await client.query(
    `INSERT INTO evidence_events
       (learner_id, concept_id, concept_kind, direction, skill, activity_type, stage, result, help_used,
        error_tag, response_ms, confidence, lesson_id, activity_id, content_version, local_day, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`,
    [
      learnerId,
      conceptId,
      kind,
      input.direction,
      input.skill ?? null,
      input.activityType,
      stage,
      input.result,
      input.helpUsed ?? false,
      input.errorTag ?? null,
      input.responseMs ?? null,
      input.confidence ?? null,
      input.lessonId ?? null,
      input.activityId ?? null,
      input.contentVersion ?? null,
      input.localDay,
      at,
    ],
  );
  // Lock the row so two answers at once cannot both read the old schedule.
  const current = await client.query<StateRow>(
    `SELECT * FROM concept_state WHERE learner_id = $1 AND concept_id = $2 AND direction = $3 FOR UPDATE`,
    [learnerId, conceptId, input.direction],
  );
  let schedule: Schedule | null = current.rows[0]?.due_at
    ? { strength: current.rows[0].review_strength, dueAt: new Date(current.rows[0].due_at) }
    : null;
  if (!schedule && input.direction === "receptiva" && kind === "lexico") {
    schedule = await carriedOverSchedule(client, learnerId, conceptId);
  }

  const event: EvidenceEvent = {
    conceptId,
    direction: input.direction,
    activityType: input.activityType,
    result: input.result,
    independent: !input.helpUsed,
    localDay: input.localDay,
    createdAt: at,
  };
  const next = nextSchedule(schedule, event, at);
  const state = await computeDirectionState(client, learnerId, conceptId, input.direction, options);
  await writeState(client, learnerId, conceptId, state, next, input.activityType);
  return state;
}

async function computeDirectionState(
  client: PoolClient,
  learnerId: string,
  conceptId: string,
  direction: Direction,
  options: Options,
): Promise<DirectionState> {
  const rows = await client.query<EventRow>(
    `SELECT concept_id, direction, activity_type, result, help_used, error_tag, response_ms, activity_id, local_day, created_at
       FROM evidence_events
      WHERE learner_id = $1 AND concept_id = $2 AND direction = $3
      ORDER BY created_at, id`,
    [learnerId, conceptId, direction],
  );
  return directionState(rows.rows.map(toEvent), direction, options);
}

async function writeState(
  client: PoolClient,
  learnerId: string,
  conceptId: string,
  s: DirectionState,
  schedule: Schedule | null,
  lastActivityType: string | null,
) {
  await client.query(
    `INSERT INTO concept_state
       (learner_id, concept_id, direction, state, stage, review_strength, due_at, mastered_at, needs_reinforcement,
        retained, exposures, attempts, correct, incorrect, success_days, last_activity_type, first_seen_at,
        last_seen_at, updated_at, concept_kind)
     VALUES ($1, $2, $3, $4, $5, COALESCE($6::smallint, 0), $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, now(), $19)
     ON CONFLICT (learner_id, concept_id, direction) DO UPDATE SET
       state = EXCLUDED.state,
       stage = EXCLUDED.stage,
       review_strength = COALESCE($6::smallint, concept_state.review_strength),
       due_at = COALESCE($7::timestamptz, concept_state.due_at),
       mastered_at = EXCLUDED.mastered_at,
       needs_reinforcement = EXCLUDED.needs_reinforcement,
       retained = EXCLUDED.retained,
       exposures = EXCLUDED.exposures,
       attempts = EXCLUDED.attempts,
       correct = EXCLUDED.correct,
       incorrect = EXCLUDED.incorrect,
       success_days = EXCLUDED.success_days,
       last_activity_type = COALESCE(EXCLUDED.last_activity_type, concept_state.last_activity_type),
       first_seen_at = EXCLUDED.first_seen_at,
       last_seen_at = EXCLUDED.last_seen_at,
       updated_at = now()`,
    [
      learnerId,
      conceptId,
      s.direction,
      s.state,
      s.stage,
      schedule?.strength ?? null,
      schedule?.dueAt ?? null,
      s.masteredAt,
      s.needsReinforcement,
      s.retained,
      s.exposures,
      s.attempts,
      s.correct,
      s.incorrect,
      s.successDays,
      lastActivityType,
      s.firstSeenAt,
      s.lastSeenAt,
      conceptKindFor(conceptId),
    ],
  );
}

/**
 * Decision R7: deck-study progress on the concept's cards (the sense and its
 * aliases) is the starting receptive review strength. Read, never copied.
 */
async function carriedOverSchedule(client: PoolClient, learnerId: string, conceptId: string): Promise<Schedule | null> {
  const cardIds = [conceptId, ...aliasesOf(conceptId)];
  const rows = await client.query<{ box: number; due_at: Date }>(
    `SELECT box, due_at FROM card_progress WHERE learner_id = $1 AND card_id = ANY($2) ORDER BY box DESC, due_at LIMIT 1`,
    [learnerId, cardIds],
  );
  const row = rows.rows[0];
  return row ? scheduleFromCardProgress(row.box, new Date(row.due_at)) : null;
}

function aliasesOf(conceptId: string): string[] {
  const out: string[] = [];
  for (const [from, to] of vocabularyCatalogue().aliases) if (to === conceptId) out.push(from);
  return out;
}

// ---------------------------------------------------------------------------
// Reading

export interface ConceptProgress {
  conceptId: string;
  label: VisibleLabel;
  receptive: { state: string; stage: number; strength: number; dueAt: Date | null; mastered: boolean; needsReinforcement: boolean };
  productive: { state: string; stage: number; strength: number; dueAt: Date | null; mastered: boolean; needsReinforcement: boolean };
  /** True when the only information is carried-over deck study (R7): never shown as earned mastery. */
  carriedOver: boolean;
}

/** The learner's state for some concepts, with deck study read in where there is nothing else (R7). */
export async function getConceptProgress(learnerId: string, conceptIds: string[]): Promise<ConceptProgress[]> {
  const ids = [...new Set(conceptIds.map(conceptIdFor))];
  const db = getDatabase();
  const states = await db.sql<StateRow>`
    SELECT * FROM concept_state WHERE learner_id = ${learnerId} AND concept_id = ANY(${ids})`;
  const byKey = new Map(states.map((r) => [`${r.concept_id}|${r.direction}`, r]));
  const cardIds = ids.flatMap((id) => [id, ...aliasesOf(id)]);
  const cards = await db.sql<{ card_id: string; box: number; due_at: Date }>`
    SELECT card_id, box, due_at FROM card_progress WHERE learner_id = ${learnerId} AND card_id = ANY(${cardIds})`;
  const cardByConcept = new Map<string, { box: number; due_at: Date }>();
  for (const c of cards) {
    const concept = conceptIdFor(c.card_id);
    const prev = cardByConcept.get(concept);
    if (!prev || c.box > prev.box) cardByConcept.set(concept, c);
  }

  return ids.map((id) => {
    const r = byKey.get(`${id}|receptiva`);
    const p = byKey.get(`${id}|productiva`);
    const card = cardByConcept.get(id);
    const view = (row: StateRow | undefined, fallback?: { box: number; due_at: Date }) => ({
      state: row?.state ?? (fallback ? "en-desarrollo" : "no-introducida"),
      stage: row?.stage ?? (fallback ? 3 : 0),
      strength: row?.review_strength ?? fallback?.box ?? 0,
      dueAt: row?.due_at ? new Date(row.due_at) : fallback ? new Date(fallback.due_at) : null,
      mastered: row?.mastered_at != null && !row.needs_reinforcement,
      needsReinforcement: row?.needs_reinforcement ?? false,
    });
    const receptive = view(r, r ? undefined : card);
    const productive = view(p);
    const label = visibleLabel(asDirectionState("receptiva", receptive), asDirectionState("productiva", productive));
    return { conceptId: id, label, receptive, productive, carriedOver: !r && !p && !!card };
  });
}

function asDirectionState(direction: Direction, v: { stage: number; mastered: boolean; needsReinforcement: boolean }): DirectionState {
  return {
    direction,
    state: "no-introducida",
    stage: v.stage,
    mastered: v.mastered,
    masteredAt: null,
    needsReinforcement: v.needsReinforcement,
    retained: false,
    exposures: 0,
    attempts: 0,
    correct: 0,
    incorrect: 0,
    countingSuccesses: 0,
    successDays: 0,
    firstSeenAt: null,
    lastSeenAt: null,
    typicalResponseMs: null,
    recurringErrors: [],
  };
}

/** How many concepts the learner has at each visible label (Blueprint §7.5). Deck study alone never counts as mastery. */
export async function getVocabularySummary(learnerId: string): Promise<Record<VisibleLabel, number>> {
  const rows = await getDatabase().sql<{ concept_id: string; direction: Direction; stage: number; mastered: boolean; needs_reinforcement: boolean }>`
    SELECT concept_id, direction, stage, (mastered_at IS NOT NULL AND NOT needs_reinforcement) AS mastered, needs_reinforcement
      FROM concept_state WHERE learner_id = ${learnerId} AND concept_kind = 'lexico'`;
  const byConcept = new Map<string, { r?: (typeof rows)[number]; p?: (typeof rows)[number] }>();
  for (const row of rows) {
    const entry = byConcept.get(row.concept_id) ?? {};
    if (row.direction === "receptiva") entry.r = row;
    else entry.p = row;
    byConcept.set(row.concept_id, entry);
  }
  const summary: Record<VisibleLabel, number> = { Nuevo: 0, Practicando: 0, "Lo entiendo": 0, "Lo uso": 0 };
  for (const { r, p } of byConcept.values()) {
    const view = (row?: (typeof rows)[number]) => ({ stage: row?.stage ?? 0, mastered: row?.mastered ?? false, needsReinforcement: row?.needs_reinforcement ?? false });
    summary[visibleLabel(asDirectionState("receptiva", view(r)), asDirectionState("productiva", view(p)))]++;
  }
  return summary;
}

// ---------------------------------------------------------------------------
// Learner changes (reset, merge)

/** Deletes a learner's evidence and concept state (used by progress reset). */
export async function clearEvidence(client: PoolClient, learnerId: string) {
  await client.query(`DELETE FROM evidence_events WHERE learner_id = $1`, [learnerId]);
  await client.query(`DELETE FROM concept_state WHERE learner_id = $1`, [learnerId]);
}

/**
 * Moves a signed-out learner's evidence into an account's learner (inside the
 * caller's transaction). Evidence is never lost: all events move. For each
 * concept and direction, the schedule of whichever learner practised it most
 * recently wins, and mastery is recomputed from the combined events.
 */
export async function mergeEvidence(client: PoolClient, sourceId: string, targetId: string, options: Options = {}) {
  const touched = await client.query<{ concept_id: string; direction: Direction }>(
    `SELECT DISTINCT concept_id, direction FROM evidence_events WHERE learner_id = $1`,
    [sourceId],
  );
  await client.query(`UPDATE evidence_events SET learner_id = $2 WHERE learner_id = $1`, [sourceId, targetId]);
  // Schedules: keep the more recently updated row.
  await client.query(
    `UPDATE concept_state t SET
       review_strength = s.review_strength, due_at = s.due_at, last_activity_type = s.last_activity_type
      FROM concept_state s
     WHERE t.learner_id = $2 AND s.learner_id = $1 AND s.concept_id = t.concept_id AND s.direction = t.direction
       AND s.updated_at > t.updated_at`,
    [sourceId, targetId],
  );
  await client.query(
    `UPDATE concept_state SET learner_id = $2
      WHERE learner_id = $1
        AND (concept_id, direction) NOT IN (SELECT concept_id, direction FROM concept_state WHERE learner_id = $2)`,
    [sourceId, targetId],
  );
  await client.query(`DELETE FROM concept_state WHERE learner_id = $1`, [sourceId]);
  for (const { concept_id, direction } of touched.rows) {
    const state = await computeDirectionState(client, targetId, concept_id, direction, options);
    await writeState(client, targetId, concept_id, state, null, null);
  }
}
