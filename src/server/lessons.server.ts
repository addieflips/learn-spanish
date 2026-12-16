// The lesson engine on the server (Tarjeta 02 S6; Blueprint §4.7, §5).
//
// - Pages receive lessons without answers (PublicLesson); answers are graded
//   here, never in the browser.
// - Each answered activity, in one transaction: stores exactly one evidence
//   event (through recordEvidenceIn), moves the saved position forward, and
//   counts the study day for the racha. Leaving after any activity loses
//   nothing; opening the lesson again resumes at the next activity.
// - Whether an answer counts toward mastery is decided only by the mastery
//   rules (mastery.ts): multiple choice, word banks, copying and anything
//   answered with a hint never count.
import { LESSONS_BY_SLUG, UNITS, UNITS_BY_SLUG } from "~/lib/curriculum";
import { ResponseError, grade, textLimit, type ActivityResponse } from "~/lib/curriculum/grade";
import {
  isGraded,
  type Activity,
  type Block,
  type DiscriminateActivity,
  type ExplainActivity,
  type FormActivity,
  type GradedActivity,
  type Lesson,
  type LessonStep,
  type Unit,
  type WrapupActivity,
} from "~/lib/curriculum/types";
import type { PublicClip } from "~/lib/audio/manifest";
import { SPEAK_CRITERIA } from "~/lib/pronunciation/criteria";
import { ACTIVITY_TYPES } from "~/lib/vocabulary/mastery";
import { clipFor } from "./audio.server";
import { loadPlacement, type Placement } from "./placement-result.server";
import { db as getDatabase } from "./db.server";
import { conceptIdFor, conceptKindFor, recordEvidenceIn } from "./evidence.server";
import { saveLessonTextIn } from "./journal-store.server";
import type { LessonProgressRow, PoolClient } from "./lesson-progress.server";
import { ensureLearnerId, limitAnswer, markStudyDay, readLearnerId } from "./progress.server";

// ---------------------------------------------------------------------------
// What the page receives

interface PublicGradedBase {
  id: string;
  step: LessonStep;
  prompt: string;
  cue?: string;
  /** "say": the cue is a pronunciation guide, not Spanish text. */
  cueKind?: "say";
  scene?: Block;
  /**
   * The listening version is served: play this clip. The prompt is the
   * listening prompt and the cue is left out when it would say what is heard.
   */
  listen?: PublicClip;
  /** The curriculum has a listening version, but no reviewed audio yet: shown in writing. */
  readingVersion?: boolean;
  /** Whether an independent right answer here can count toward mastery. */
  counts: boolean;
}

export type PublicActivity =
  | ExplainActivity
  | WrapupActivity
  | (PublicGradedBase & { kind: "choice"; options: string[]; layout?: "syllables" })
  | (PublicGradedBase & { kind: "type"; model?: string; hint?: string; placeholder?: string; caseSensitive: boolean; long?: boolean; maxChars?: number })
  | (PublicGradedBase & { kind: "order"; items: string[] })
  | (PublicGradedBase & { kind: "spell"; target?: string })
  | (PublicGradedBase & { kind: "form"; fields: FormActivity["fields"] })
  | (PublicGradedBase & { kind: "syllables"; word: string; markStress: boolean })
  /** clips is null when either recording isn't reviewed: the activity can't be answered (the Taller never serves it). */
  | (PublicGradedBase & { kind: "discriminate"; clips: [PublicClip, PublicClip] | null })
  | (PublicGradedBase & { kind: "speak"; text: string; guide?: string; recall?: boolean; criteria: { id: string; label: string }[] });

export type LessonStatus = "nueva" | "en-curso" | "terminada";

export interface LessonListItem {
  slug: string;
  id: string;
  title: string;
  minutes: string;
  objective: string;
  status: LessonStatus;
  /** Activities done in the current run, of the total. */
  done: number;
  total: number;
}

export interface LessonSession {
  unit: { slug: string; number: number; title: string };
  lesson: { id: string; slug: string; title: string; minutes: string; objective: string; profile: string };
  activities: PublicActivity[];
  /** Index of the activity to show (the saved position). */
  position: number;
  status: LessonStatus;
  /** Answers already given in this run (for the wrap-up after resuming). */
  runResults: { activityId: string; correct: boolean }[];
  /** Earlier lessons not finished yet: a gentle note, never a lock (M2). */
  unfinishedEarlier: { slug: string; title: string }[];
  /**
   * For spaced checks: the learner's local day of their last answer in the
   * lesson before. The page compares it with today and suggests waiting.
   */
  spacedAfterDay: string | null;
  next: { slug: string; title: string } | null;
  /**
   * New words (Tarjeta 06 §11): how many vocabulary senses the learner first
   * met on each of the last few local days, and how many senses each activity
   * of this lesson would introduce for the first time, and how many of today's
   * came from this lesson. A lesson is never split: the page suggests a rest
   * only when the words met in *other* lessons today already reach the day's
   * amount, and says so on the wrap-up.
   */
  newWords: { firstMetByDay: Record<string, number>; lessonFirstMetByDay: Record<string, number>; perActivity: number[] };
}

export interface AnswerResult {
  correct: boolean;
  expected: string;
  feedback: string | null;
  explanation: string;
  /** This answer can count toward mastery (counting type, no help, correct). */
  countsTowardMastery: boolean;
  /** False when the answer repeated an activity already saved in this run (e.g. a retried request). */
  recorded: boolean;
  /** For a listening answer: what the audio said, shown once it's answered. */
  transcript?: string;
  /** How the answer was saved: as dictation (listened) or as the written version. */
  recordedAs: "listening" | "reading";
  /** A Journal task's text, kept in the Journal as this entry. */
  journalEntryId?: string;
  /** The reviewed model to compare with, offered only now that it's answered (modelAfter). */
  model?: PublicClip;
}

export class LessonError extends Error {}

// ---------------------------------------------------------------------------
// Helpers

function findLesson(slug: string): { lesson: Lesson; unit: Unit; index: number } {
  const found = LESSONS_BY_SLUG.get(slug);
  if (!found) throw new LessonError(`Unknown lesson: ${slug}`);
  return found;
}

/** A stable shuffle (same order on every load), never the answer order. */
function shuffled(items: string[], seed: string): string[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  if (out.every((item, i) => item === items[i]) && out.length > 1) out.push(out.shift()!);
  return out;
}

export function countsType(activityType: string): boolean {
  const type = ACTIVITY_TYPES[activityType];
  return !!type && type.counts && !type.spoken;
}

/** The reviewed clip for an activity's listening version, or null (then it is shown in writing). */
export function listeningClip(a: GradedActivity): PublicClip | null {
  return a.listen ? clipFor(a.listen.text) : null;
}

export function withModel(a: GradedActivity): { model?: PublicClip } {
  const clip = modelClip(a);
  return clip ? { model: clip } : {};
}

/** The reviewed clip of an activity's model, offered after answering, or null. */
export function modelClip(a: GradedActivity): PublicClip | null {
  return a.modelAfter ? clipFor(a.modelAfter) : null;
}

/** Both reviewed clips of a same-or-different activity, or null. */
export function pairClips(a: DiscriminateActivity): [PublicClip, PublicClip] | null {
  const first = clipFor(a.pair[0]);
  const second = clipFor(a.pair[1]);
  return first && second ? [first, second] : null;
}

/** The written version of an activity: what is shown without audio. */
export interface ReadingVersion {
  prompt: string;
  cue?: string;
  cueKind?: "say";
  counts: boolean;
}

export function readingVersion(a: GradedActivity): ReadingVersion {
  return {
    prompt: a.prompt,
    ...(a.cue ? { cue: a.cue } : {}),
    ...(a.cue && a.cueKind ? { cueKind: a.cueKind } : {}),
    counts: countsType(a.activityType) && !(a.kind === "type" && a.model),
  };
}

/** Letter grids get a reviewed clip for each name, when one exists. */
function withLetterClips(block: Block): Block {
  if (block.kind !== "letters" || !block.letters.some((l) => l.names)) return block;
  const letters = block.letters.map((l) => {
    const clips = (l.names ?? []).map((name) => clipFor(name));
    return clips.some(Boolean) ? { ...l, clips } : l;
  });
  return { ...block, letters };
}

export function publicActivity(a: Activity): PublicActivity {
  if (a.kind === "explain") return { ...a, blocks: a.blocks.map(withLetterClips) };
  if (a.kind === "wrapup") return a;
  const clip = listeningClip(a);
  const base: PublicGradedBase =
    clip && a.listen
      ? {
          id: a.id,
          step: a.step,
          prompt: a.listen.prompt,
          ...(a.cue && a.listen.keepCue ? { cue: a.cue } : {}),
          ...(a.scene ? { scene: a.scene } : {}),
          listen: clip,
          counts: countsType("DI"),
        }
      : {
          id: a.id,
          step: a.step,
          ...readingVersion(a),
          ...(a.scene ? { scene: a.scene } : {}),
          ...(a.listen ? { readingVersion: true } : {}),
        };
  switch (a.kind) {
    case "choice":
      return { ...base, kind: "choice", options: a.options, ...(a.layout ? { layout: a.layout } : {}) };
    case "type":
      return {
        ...base,
        kind: "type",
        caseSensitive: !!a.caseSensitive,
        ...(a.model ? { model: a.model } : {}),
        ...(a.hint ? { hint: a.hint } : {}),
        ...(a.placeholder ? { placeholder: a.placeholder } : {}),
        ...(a.long ? { long: true, maxChars: textLimit(a) } : {}),
      };
    case "order":
      return { ...base, kind: "order", items: shuffled(a.items, a.id) };
    case "spell":
      return { ...base, kind: "spell", ...(a.target ? { target: a.target } : {}) };
    case "form":
      return { ...base, kind: "form", fields: a.fields };
    case "syllables":
      return { ...base, kind: "syllables", word: a.word, markStress: !!a.markStress };
    case "discriminate":
      return { ...base, kind: "discriminate", clips: pairClips(a) };
    case "speak":
      return {
        ...base,
        kind: "speak",
        text: a.text,
        ...(a.guide ? { guide: a.guide } : {}),
        ...(a.recall ? { recall: true } : {}),
        criteria: a.criteria.map((id) => ({ id, label: SPEAK_CRITERIA[id].label })),
      };
  }
}

/** Position from a saved row: the index of the next activity, or null when the run is finished. */
function savedIndex(lesson: Lesson, row: LessonProgressRow | undefined): number | null {
  if (!row) return 0;
  if (row.current_activity === null) return null;
  const i = lesson.activities.findIndex((a) => a.id === row.current_activity);
  // The lesson changed and that activity is gone: start the run again.
  return i >= 0 ? i : 0;
}

function statusOf(row: LessonProgressRow | undefined): LessonStatus {
  if (!row) return "nueva";
  return row.status === "terminada" ? "terminada" : "en-curso";
}

async function progressRows(learnerId: string | null): Promise<Map<string, LessonProgressRow>> {
  if (!learnerId) return new Map();
  const rows = await getDatabase().sql<LessonProgressRow>`
    SELECT * FROM lesson_progress WHERE learner_id = ${learnerId}`;
  return new Map(rows.map((r) => [r.lesson_id, r]));
}

function listItem(lesson: Lesson, row: LessonProgressRow | undefined): LessonListItem {
  const index = savedIndex(lesson, row);
  return {
    slug: lesson.slug,
    id: lesson.id,
    title: lesson.title,
    minutes: lesson.minutes,
    objective: lesson.objective,
    status: statusOf(row),
    done: index === null ? lesson.activities.length : index,
    total: lesson.activities.length,
  };
}

// ---------------------------------------------------------------------------
// Reading

export interface UnitOverview {
  unit: { slug: string; number: number; course: string; title: string; english: string; purpose: string; note?: string };
  lessons: LessonListItem[];
  /** The one recommended next lesson (Blueprint §4.4), or null when all are finished. */
  nextSlug: string | null;
  /** Placed out of with the check to skip Pre-A1 (D3): assumed, not mastered, still open. */
  assumed: boolean;
}

/** The recommended lesson: the first unfinished one, in order. */
function recommended(lessons: LessonListItem[]): string | null {
  return lessons.find((l) => l.status !== "terminada")?.slug ?? null;
}

export async function getUnitOverviewData(unitSlug: string): Promise<UnitOverview | null> {
  const unit = UNITS_BY_SLUG.get(unitSlug);
  if (!unit) return null;
  const learnerId = readLearnerId();
  const [rows, placement] = await Promise.all([progressRows(learnerId), loadPlacement(learnerId)]);
  const lessons = unit.lessons.map((l) => listItem(l, rows.get(l.id)));
  return {
    unit: {
      slug: unit.slug,
      number: unit.number,
      course: unit.course,
      title: unit.title,
      english: unit.english,
      purpose: unit.purpose,
      ...(unit.note ? { note: unit.note } : {}),
    },
    lessons,
    nextSlug: recommended(lessons),
    assumed: placement.assumedUnits.includes(unit.id),
  };
}

export interface NextLesson {
  unitSlug: string;
  unitNumber: number;
  unitTitle: string;
  unitLevel: Unit["level"];
  unitCourse: string;
  lesson: LessonListItem;
  lessonNumber: number;
  lessonsInUnit: number;
  lessonsFinished: number;
}

export interface PathUnit {
  slug: string;
  number: number;
  level: Unit["level"];
  course: string;
  title: string;
  english: string;
  purpose: string;
  lessonsTotal: number;
  lessonsFinished: number;
  /** True when any lesson has been started or finished. */
  started: boolean;
  /** Placed out of with the check to skip Pre-A1 (D3): skipped by the recommendation, still open. */
  assumed: boolean;
}

export interface PathOverview {
  units: PathUnit[];
  /** The unit holding the one recommended next lesson, or null when every built lesson is finished. */
  nextUnitSlug: string | null;
  placement: Placement;
}

/** Tu camino: every built unit with the learner's progress (Foundation blueprint §9.2). */
export async function getPathData(learnerId: string | null): Promise<PathOverview> {
  const [rows, placement] = await Promise.all([progressRows(learnerId), loadPlacement(learnerId)]);
  const assumed = new Set(placement.assumedUnits);
  let nextUnitSlug: string | null = null;
  const units = UNITS.map((unit) => {
    const lessons = unit.lessons.map((l) => listItem(l, rows.get(l.id)));
    if (!nextUnitSlug && !assumed.has(unit.id) && recommended(lessons)) nextUnitSlug = unit.slug;
    const finished = lessons.filter((l) => l.status === "terminada").length;
    return {
      slug: unit.slug,
      number: unit.number,
      level: unit.level,
      course: unit.course,
      title: unit.title,
      english: unit.english,
      purpose: unit.purpose,
      lessonsTotal: lessons.length,
      lessonsFinished: finished,
      started: lessons.some((l) => l.status !== "nueva"),
      assumed: assumed.has(unit.id),
    };
  });
  return { units, nextUnitSlug, placement };
}

/**
 * The one next lesson for the home page; null when every built lesson is
 * finished. Units placed out of with the check to skip Pre-A1 are passed over
 * (they stay open; the recommendation just doesn't send the learner back).
 */
export async function getNextLessonData(learnerId: string | null): Promise<NextLesson | null> {
  const [rows, placement] = await Promise.all([progressRows(learnerId), loadPlacement(learnerId)]);
  const assumed = new Set(placement.assumedUnits);
  for (const unit of UNITS) {
    if (assumed.has(unit.id)) continue;
    const lessons = unit.lessons.map((l) => listItem(l, rows.get(l.id)));
    const slug = recommended(lessons);
    if (!slug) continue;
    const index = lessons.findIndex((l) => l.slug === slug);
    return {
      unitSlug: unit.slug,
      unitNumber: unit.number,
      unitTitle: unit.title,
      unitLevel: unit.level,
      unitCourse: unit.course,
      lesson: lessons[index],
      lessonNumber: index + 1,
      lessonsInUnit: lessons.length,
      lessonsFinished: lessons.filter((l) => l.status === "terminada").length,
    };
  }
  return null;
}

export async function getLessonSessionData(slug: string): Promise<LessonSession | null> {
  const found = LESSONS_BY_SLUG.get(slug);
  if (!found) return null;
  const { lesson, unit, index } = found;
  const learnerId = readLearnerId();
  const rows = await progressRows(learnerId);
  const row = rows.get(lesson.id);
  const position = savedIndex(lesson, row);

  let runResults: LessonSession["runResults"] = [];
  if (learnerId && row && position !== null && position > 0) {
    // One result per activity: the first answer recorded in this run.
    const events = await getDatabase().sql<{ activity_id: string; correct: boolean }>`
      SELECT DISTINCT ON (activity_id) activity_id, (result = 'correcto') AS correct
        FROM evidence_events
       WHERE learner_id = ${learnerId} AND lesson_id = ${lesson.id}
         AND created_at >= ${row.run_started_at} AND result <> 'visto'
       ORDER BY activity_id, created_at`;
    runResults = events.map((e) => ({ activityId: e.activity_id, correct: e.correct }));
  }

  const earlier = unit.lessons.slice(0, index);
  const required = new Set(lesson.after ?? []);
  const unfinishedEarlier = earlier
    .filter((l) => required.has(l.id) && rows.get(l.id)?.status !== "terminada")
    .map((l) => ({ slug: l.slug, title: l.title }));

  let spacedAfterDay: string | null = null;
  if (lesson.spacedDays && learnerId && index > 0) {
    const previous = unit.lessons[index - 1];
    const [last] = await getDatabase().sql<{ day: string | null }>`
      SELECT to_char(max(local_day), 'YYYY-MM-DD') AS day FROM evidence_events
       WHERE learner_id = ${learnerId} AND lesson_id = ${previous.id}`;
    spacedAfterDay = last?.day ?? null;
  }

  const newWords = await newWordsFor(learnerId, lesson);

  const nextLesson = unit.lessons[index + 1];
  return {
    unit: { slug: unit.slug, number: unit.number, title: unit.title },
    lesson: {
      id: lesson.id,
      slug: lesson.slug,
      title: lesson.title,
      minutes: lesson.minutes,
      objective: lesson.objective,
      profile: lesson.profile,
    },
    activities: lesson.activities.map(publicActivity),
    // A finished run opens on its wrap-up; "do it again" starts a new run.
    position: position ?? lesson.activities.length - 1,
    status: statusOf(row),
    runResults,
    unfinishedEarlier,
    spacedAfterDay,
    next: nextLesson ? { slug: nextLesson.slug, title: nextLesson.title } : null,
    newWords,
  };
}

/** See LessonSession.newWords. */
async function newWordsFor(learnerId: string | null, lesson: Lesson): Promise<LessonSession["newWords"]> {
  const known = new Set<string>();
  const firstMetByDay: Record<string, number> = {};
  const lessonFirstMetByDay: Record<string, number> = {};
  const lessonWords = new Set(
    lesson.activities
      .flatMap((a) => (a.kind === "explain" ? a.concepts : a.kind === "wrapup" ? [] : [a.concept]))
      .map(conceptIdFor)
      .filter((id) => conceptKindFor(id) === "lexico"),
  );
  if (learnerId) {
    const rows = await getDatabase().sql<{ concept_id: string; first_day: string }>`
      SELECT concept_id, to_char(min(local_day), 'YYYY-MM-DD') AS first_day
        FROM evidence_events
       WHERE learner_id = ${learnerId} AND concept_kind = 'lexico'
       GROUP BY concept_id`;
    const counts: Record<string, number> = {};
    const lessonCounts: Record<string, number> = {};
    for (const r of rows) {
      known.add(r.concept_id);
      counts[r.first_day] = (counts[r.first_day] ?? 0) + 1;
      if (lessonWords.has(r.concept_id)) lessonCounts[r.first_day] = (lessonCounts[r.first_day] ?? 0) + 1;
    }
    // Only the latest few days matter (the page looks up its own today).
    for (const day of Object.keys(counts).sort().reverse().slice(0, 3)) {
      firstMetByDay[day] = counts[day];
      if (lessonCounts[day]) lessonFirstMetByDay[day] = lessonCounts[day];
    }
  }
  const perActivity = lesson.activities.map((a) => {
    const ids = a.kind === "explain" ? a.concepts : a.kind === "wrapup" ? [] : [a.concept];
    let n = 0;
    for (const raw of ids) {
      const id = conceptIdFor(raw);
      if (conceptKindFor(id) !== "lexico" || known.has(id)) continue;
      known.add(id);
      n++;
    }
    return n;
  });
  return { firstMetByDay, lessonFirstMetByDay, perActivity };
}

// ---------------------------------------------------------------------------
// Writing

interface Position {
  client: PoolClient;
  learnerId: string;
  lesson: Lesson;
  index: number;
  /** True when this activity was already done in the current run. */
  alreadyDone: boolean;
}

/** Opens a transaction, locks the learner's row for this lesson, and works out whether the activity is new. */
async function withPosition<T>(lesson: Lesson, activityIndex: number, localDate: string, work: (p: Position) => Promise<T>): Promise<T> {
  const learnerId = ensureLearnerId();
  const client = await getDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    await markStudyDay(client, learnerId, localDate);
    const current = await client.query<LessonProgressRow>(
      `SELECT * FROM lesson_progress WHERE learner_id = $1 AND lesson_id = $2 FOR UPDATE`,
      [learnerId, lesson.id],
    );
    const saved = savedIndex(lesson, current.rows[0]);
    // Behind the saved position (a retried request, or an older tab): grade it,
    // but don't record it twice or move the position back.
    const alreadyDone = saved === null || activityIndex < saved;
    const result = await work({ client, learnerId, lesson, index: activityIndex, alreadyDone });
    if (!alreadyDone) await saveAfter(client, learnerId, lesson, activityIndex);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

/** Saves the position after finishing activity `index`; finishing the last one completes the run. */
async function saveAfter(client: PoolClient, learnerId: string, lesson: Lesson, index: number) {
  const next = lesson.activities[index + 1]?.id ?? null;
  const finished = next === null;
  await client.query(
    `INSERT INTO lesson_progress
       (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
     VALUES ($1, $2, CASE WHEN $5 THEN 'terminada' ELSE 'en-curso' END, $3, $4,
             CASE WHEN $5 THEN now() END, CASE WHEN $5 THEN 1 ELSE 0 END)
     ON CONFLICT (learner_id, lesson_id) DO UPDATE SET
       current_activity = EXCLUDED.current_activity,
       content_version = EXCLUDED.content_version,
       status = CASE WHEN $5 THEN 'terminada' ELSE lesson_progress.status END,
       completed_at = CASE WHEN $5 THEN COALESCE(lesson_progress.completed_at, now()) ELSE lesson_progress.completed_at END,
       times_completed = lesson_progress.times_completed + CASE WHEN $5 THEN 1 ELSE 0 END,
       updated_at = now()`,
    [learnerId, lesson.id, next, lesson.version, finished],
  );
}

function activityAt(lesson: Lesson, activityId: string): { activity: Activity; index: number } {
  const index = lesson.activities.findIndex((a) => a.id === activityId);
  if (index < 0) throw new LessonError(`Unknown activity: ${activityId}`);
  return { activity: lesson.activities[index], index };
}

export interface AnswerInput {
  lessonSlug: string;
  activityId: string;
  response: ActivityResponse;
  /** The learner opened the hint (or otherwise used help) before answering. */
  helpUsed: boolean;
  /** Answered from the audio ("listen") or from the written version ("read", the default). */
  mode?: "listen" | "read";
  /** Played the audio again or slowly before answering (Blueprint §5.3: that's help). */
  audioHelp?: boolean;
  responseMs?: number;
  localDate: string;
}

export async function submitAnswerData(input: AnswerInput): Promise<AnswerResult> {
  const { lesson } = findLesson(input.lessonSlug);
  const { activity, index } = activityAt(lesson, input.activityId);
  if (!isGraded(activity)) throw new LessonError("This activity has no answer");
  let graded;
  try {
    graded = grade(activity as GradedActivity, input.response);
  } catch (error) {
    if (error instanceof ResponseError) throw new LessonError(error.message);
    throw error;
  }
  await limitAnswer();

  // Dictation only when the learner answered from audio that is really served.
  // If the clip was withdrawn after the page loaded, the answer is saved as the
  // written version: evidence never claims more than what happened.
  const listened = input.mode === "listen" && !!activity.listen && listeningClip(activity as GradedActivity) !== null;
  // Copying a model, opening a hint, or replaying / slowing the audio is help.
  const helpUsed = input.helpUsed || (listened && !!input.audioHelp) || (activity.kind === "type" && !!activity.model);
  const activityType = listened ? "DI" : activity.activityType;
  let journalEntryId = null as string | null;
  const recorded = await withPosition(lesson, index, input.localDate, async (p) => {
    if (p.alreadyDone) return false;
    // A Journal task's text lands in the Journal (Blueprint §10.3), right or
    // not: it's the learner's writing. A copy of the lesson's model isn't.
    if (activity.activityType === "JO" && input.response.kind === "type" && graded.errorTag !== "copia-modelo") {
      journalEntryId = await saveLessonTextIn(p.client, p.learnerId, {
        lessonId: lesson.id,
        activityId: activity.id,
        prompt: activity.prompt,
        text: input.response.text,
      });
    }
    await recordEvidenceIn(p.client, p.learnerId, {
      conceptId: activity.concept,
      direction: activity.direction,
      activityType,
      result: graded.correct ? "correcto" : "incorrecto",
      helpUsed,
      skill: listened ? "Au" : activity.skill,
      errorTag: graded.errorTag ?? undefined,
      responseMs: input.responseMs,
      lessonId: lesson.id,
      activityId: activity.id,
      contentVersion: lesson.version,
      localDay: input.localDate,
    });
    return true;
  });

  return {
    correct: graded.correct,
    expected: graded.expected,
    feedback: graded.feedback,
    explanation: activity.explanation,
    countsTowardMastery: graded.correct && !helpUsed && countsType(activityType),
    recorded,
    ...(listened && activity.listen ? { transcript: activity.listen.text } : {}),
    recordedAs: listened ? "listening" : "reading",
    ...(journalEntryId ? { journalEntryId } : {}),
    ...withModel(activity as GradedActivity),
  };
}

/** The written version of a listening activity, for a learner who can't listen right now. */
export function getReadingVersionData(input: { lessonSlug: string; activityId: string }): ReadingVersion {
  const { lesson } = findLesson(input.lessonSlug);
  const { activity } = activityAt(lesson, input.activityId);
  if (!isGraded(activity) || !activity.listen) throw new LessonError("This activity has no listening version");
  return readingVersion(activity);
}

/** Moves past an explanation (recorded as exposure) or the wrap-up (finishes the run). */
export async function continueLessonData(input: { lessonSlug: string; activityId: string; localDate: string }): Promise<{ finished: boolean }> {
  const { lesson } = findLesson(input.lessonSlug);
  const { activity, index } = activityAt(lesson, input.activityId);
  if (isGraded(activity)) throw new LessonError("This activity needs an answer");
  await withPosition(lesson, index, input.localDate, async (p) => {
    if (p.alreadyDone || activity.kind !== "explain") return;
    for (const concept of activity.concepts) {
      await recordEvidenceIn(p.client, p.learnerId, {
        conceptId: concept,
        direction: "receptiva",
        activityType: "EX",
        result: "visto",
        lessonId: lesson.id,
        activityId: activity.id,
        contentVersion: lesson.version,
        localDay: input.localDate,
      });
    }
  });
  return { finished: index === lesson.activities.length - 1 };
}

/** Starts a finished (or unfinished) lesson again from the first activity. Finishing is kept. */
export async function restartLessonData(input: { lessonSlug: string }): Promise<{ ok: true }> {
  const { lesson } = findLesson(input.lessonSlug);
  const learnerId = readLearnerId();
  if (!learnerId) return { ok: true };
  await getDatabase().sql`
    UPDATE lesson_progress
       SET current_activity = ${lesson.activities[0].id}, content_version = ${lesson.version},
           run_started_at = now(), updated_at = now()
     WHERE learner_id = ${learnerId} AND lesson_id = ${lesson.id}`;
  return { ok: true };
}
