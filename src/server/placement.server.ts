// The check to skip Pre-A1 (D3; U09.L08 in skip mode). Server-only.
//
// - Pages receive the items without answers; answers are graded here.
// - Each answer, in one transaction: stores exactly one evidence event (lesson
//   id PLACEMENT_ID, so it is told apart from lessons and review), counts the
//   study day, and saves the place in lesson_progress. Leaving at any point
//   loses nothing; opening the check again resumes at the next item.
// - Evidence is honest: an item counts like the same answer in a lesson
//   (typed, no options, no model, no hint). Passing the check never writes
//   mastery: its parts only decide which units Tu camino skips when it
//   recommends the next lesson (placement-result.server.ts). Those units stay
//   open, and their concepts are «assumed», not mastered.
// - A part ends early once its result can't change (partSettled).
import { ResponseError, grade, type ActivityResponse } from "~/lib/curriculum/grade";
import { PLACEMENT_ID, PLACEMENT_ITEMS, PLACEMENT_PARTS, PLACEMENT_VERSION, partSettled } from "~/lib/curriculum/placement";
import { db as getDatabase } from "./db.server";
import { recordEvidenceIn } from "./evidence.server";
import type { LessonProgressRow } from "./lesson-progress.server";
import { countsType, getNextLessonData, publicActivity, type AnswerResult, type NextLesson, type PublicActivity } from "./lessons.server";
import { loadPlacement, type Placement } from "./placement-result.server";
import { ensureLearnerId, limitAnswer, markStudyDay, readLearnerId } from "./progress.server";

export class PlacementError extends Error {}

export interface PlacementSession {
  parts: { id: string; title: string; english: string; count: number }[];
  items: { partIndex: number; activity: Extract<PublicActivity, { kind: "type" }> }[];
  /** The item to show; null once the run is finished (show the result). */
  position: number | null;
  placement: Placement;
  /** Where Tu camino now recommends starting (null when every built lesson is finished). */
  next: NextLesson | null;
}

export interface PlacementAnswer extends AnswerResult {
  /** The item to show next; null when the check is finished. */
  nextIndex: number | null;
  /** This answer ended its part early: the part's result is already clear. */
  partEndedEarly: boolean;
}

function savedIndex(row: LessonProgressRow | undefined): number | null {
  if (!row) return 0;
  if (row.current_activity === null) return null;
  const i = PLACEMENT_ITEMS.findIndex((x) => x.item.id === row.current_activity);
  return i >= 0 ? i : 0;
}

export async function getPlacementSessionData(): Promise<PlacementSession> {
  const learnerId = readLearnerId();
  const [rows, placement, next] = await Promise.all([
    learnerId
      ? getDatabase().sql<LessonProgressRow>`
          SELECT * FROM lesson_progress WHERE learner_id = ${learnerId} AND lesson_id = ${PLACEMENT_ID}`
      : Promise.resolve([] as LessonProgressRow[]),
    loadPlacement(learnerId),
    getNextLessonData(learnerId),
  ]);
  return {
    parts: PLACEMENT_PARTS.map((p) => ({ id: p.id, title: p.title, english: p.english, count: p.items.length })),
    items: PLACEMENT_ITEMS.map(({ item, partIndex }) => ({
      partIndex,
      activity: publicActivity(item) as Extract<PublicActivity, { kind: "type" }>,
    })),
    position: savedIndex(rows[0]),
    placement,
    next,
  };
}

export interface PlacementAnswerInput {
  activityId: string;
  response: ActivityResponse;
  helpUsed: boolean;
  responseMs?: number;
  localDate: string;
}

/** The index after `index`: the next item, or the next part's first item when this part is settled. */
function nextAfter(index: number, settled: boolean): number | null {
  const { partIndex } = PLACEMENT_ITEMS[index];
  const next = settled ? PLACEMENT_ITEMS.findIndex((x) => x.partIndex > partIndex) : index + 1;
  return next >= 0 && next < PLACEMENT_ITEMS.length ? next : null;
}

export async function submitPlacementAnswerData(input: PlacementAnswerInput): Promise<PlacementAnswer> {
  const index = PLACEMENT_ITEMS.findIndex((x) => x.item.id === input.activityId);
  if (index < 0) throw new PlacementError(`Unknown activity: ${input.activityId}`);
  const { item, part } = PLACEMENT_ITEMS[index];
  let graded;
  try {
    graded = grade(item, input.response);
  } catch (error) {
    if (error instanceof ResponseError) throw new PlacementError(error.message);
    throw error;
  }
  await limitAnswer();
  const helpUsed = input.helpUsed;

  const learnerId = ensureLearnerId();
  const client = await getDatabase().pool.connect();
  let nextIndex: number | null;
  let partEndedEarly = false;
  let recorded = false;
  try {
    await client.query("BEGIN");
    await markStudyDay(client, learnerId, input.localDate);
    const current = await client.query<LessonProgressRow>(
      `SELECT * FROM lesson_progress WHERE learner_id = $1 AND lesson_id = $2 FOR UPDATE`,
      [learnerId, PLACEMENT_ID],
    );
    const row = current.rows[0];
    const saved = savedIndex(row);
    if (saved === null || index < saved) {
      // Already answered in this run (a retried request or an older tab): graded, not recorded twice.
      nextIndex = saved;
    } else {
      await recordEvidenceIn(client, learnerId, {
        conceptId: item.concept,
        direction: item.direction,
        activityType: item.activityType,
        result: graded.correct ? "correcto" : "incorrecto",
        helpUsed,
        skill: item.skill,
        errorTag: graded.errorTag ?? undefined,
        responseMs: input.responseMs,
        lessonId: PLACEMENT_ID,
        activityId: item.id,
        contentVersion: PLACEMENT_VERSION,
        localDay: input.localDate,
      });
      recorded = true;
      // This run's answers in this part, including the one just stored.
      const ids = part.items.map((i) => i.id);
      const inRun = await client.query<{ activity_id: string; correct: boolean }>(
        `SELECT DISTINCT ON (activity_id) activity_id, (result = 'correcto') AS correct
           FROM evidence_events
          WHERE learner_id = $1 AND lesson_id = $2 AND activity_id = ANY($3) AND result <> 'visto'
            AND created_at >= $4
          ORDER BY activity_id, created_at, id`,
        [learnerId, PLACEMENT_ID, ids, row?.run_started_at ?? new Date(0)],
      );
      const answered = inRun.rows.length;
      const correct = inRun.rows.filter((r: { correct: boolean }) => r.correct).length;
      const settled = partSettled(ids.length, answered, correct);
      nextIndex = nextAfter(index, settled);
      partEndedEarly = settled && answered < ids.length;
      const finished = nextIndex === null;
      await client.query(
        `INSERT INTO lesson_progress
           (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
         VALUES ($1, $2, CASE WHEN $5 THEN 'terminada' ELSE 'en-curso' END, $3, $4,
                 CASE WHEN $5 THEN now() END, CASE WHEN $5 THEN 1 ELSE 0 END)
         ON CONFLICT (learner_id, lesson_id) DO UPDATE SET
           current_activity = EXCLUDED.current_activity,
           content_version = EXCLUDED.content_version,
           status = CASE WHEN $5 THEN 'terminada' ELSE lesson_progress.status END,
           completed_at = CASE WHEN $5 THEN now() ELSE lesson_progress.completed_at END,
           times_completed = lesson_progress.times_completed + CASE WHEN $5 THEN 1 ELSE 0 END,
           updated_at = now()`,
        [learnerId, PLACEMENT_ID, finished ? null : PLACEMENT_ITEMS[nextIndex!].item.id, PLACEMENT_VERSION, finished],
      );
    }
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }

  return {
    correct: graded.correct,
    expected: graded.expected,
    feedback: graded.feedback,
    explanation: item.explanation,
    countsTowardMastery: graded.correct && !helpUsed && countsType(item.activityType),
    recorded,
    recordedAs: "reading",
    nextIndex,
    partEndedEarly,
  };
}

/** Takes the check again from the start. Earlier answers stay as evidence; each part keeps its result until it is redone. */
export async function restartPlacementData(): Promise<{ ok: true }> {
  const learnerId = readLearnerId();
  if (!learnerId) return { ok: true };
  await getDatabase().sql`
    UPDATE lesson_progress
       SET current_activity = ${PLACEMENT_ITEMS[0].item.id}, content_version = ${PLACEMENT_VERSION},
           run_started_at = now(), updated_at = now()
     WHERE learner_id = ${learnerId} AND lesson_id = ${PLACEMENT_ID}`;
  return { ok: true };
}
