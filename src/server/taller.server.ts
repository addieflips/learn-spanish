// El Taller de sonidos: short practice by sound pattern (Tarjeta 07 §8;
// currículo §4.3). It uses the lesson engine as it is: items are lesson
// activities, graded by grade(), stored as one evidence event each. Nothing
// new is stored: availability comes from lesson_progress and placement,
// skills and adaptation from evidence_events.
//
// - Only patterns a finished (or placed-out) lesson has taught are offered.
// - One pattern is recommended: the one with the most recent trouble.
// - Sessions follow the learner's session length (5, 8 or 12 items).
// - After repeated mistakes the session starts with the other explanation and
//   easier items; after steady success, harder ones (§8). The curriculum
//   order is never changed: items only come from taught patterns.
import { ResponseError, grade, type ActivityResponse } from "~/lib/curriculum/grade";
import { LESSONS_BY_ID, UNITS } from "~/lib/curriculum";
import type { Block } from "~/lib/curriculum/types";
import { sessionLengthInfo, type SessionLength } from "~/lib/session-length";
import { SKILL_STATE_LABEL, soundSkills, type SoundSkills } from "~/lib/pronunciation/skills";
import { SOUND_PATTERNS, SOUND_PATTERNS_BY_ID, TALLER_ITEMS, TALLER_VERSION } from "~/lib/pronunciation/patterns";
import { CARD_UNIT_TITLES, type CardUnit, type SoundPattern, type TallerItem } from "~/lib/pronunciation/types";
import type { EvidenceEvent, EvidenceResult } from "~/lib/vocabulary/mastery";
import type { Direction } from "~/lib/vocabulary/types";
import { db as getDatabase } from "./db.server";
import { recordEvidenceIn } from "./evidence.server";
import type { LessonProgressRow } from "./lesson-progress.server";
import {
  countsType,
  listeningClip,
  pairClips,
  publicActivity,
  readingVersion,
  withModel,
  type AnswerResult,
  type PublicActivity,
  type ReadingVersion,
} from "./lessons.server";
import { loadPlacement } from "./placement-result.server";
import { loadSessionLength } from "./preferences.server";
import { ensureLearnerId, limitAnswer, markStudyDay, readLearnerId } from "./progress.server";

export class TallerError extends Error {}

/** How far back mistakes count as "recent trouble". */
export const TROUBLE_DAYS = 30;

// ---------------------------------------------------------------------------
// What the page receives

export interface PatternSummary {
  id: string;
  title: string;
  cardUnit: CardUnit;
  available: boolean;
  /** The lesson that teaches it, to suggest when it isn't available yet. */
  lesson: { slug: string; title: string } | null;
  skills: { recognition: string; production: string; speaking: string };
  /** Recent mistakes with this pattern (lessons and Taller). */
  trouble: number;
}

export interface TallerOverview {
  groups: { cardUnit: CardUnit; title: string; patterns: PatternSummary[] }[];
  /** The one pattern to practise now, or null. */
  recommended: string | null;
  sessionLength: SessionLength;
}

export interface TallerSession {
  pattern: { id: string; title: string; explanation: Block[] };
  /** Shown first after repeated mistakes: another way to explain it. */
  alternative: Block[] | null;
  items: { ref: string; activity: Exclude<PublicActivity, { kind: "explain" } | { kind: "wrapup" }> }[];
  sessionLength: SessionLength;
}

// ---------------------------------------------------------------------------
// Learner view

interface EventRow {
  concept_id: string;
  direction: Direction;
  activity_type: string;
  result: EvidenceResult;
  help_used: boolean;
  error_tag: string | null;
  activity_id: string | null;
  local_day: string | Date;
  created_at: Date;
}

function toEvent(r: EventRow): EvidenceEvent {
  const day = r.local_day instanceof Date ? r.local_day.toISOString().slice(0, 10) : String(r.local_day).slice(0, 10);
  return {
    conceptId: r.concept_id,
    direction: r.direction,
    activityType: r.activity_type,
    result: r.result,
    independent: !r.help_used,
    ...(r.error_tag ? { errorTag: r.error_tag } : {}),
    ...(r.activity_id ? { activityId: r.activity_id } : {}),
    localDay: day,
    createdAt: new Date(r.created_at),
  };
}

export interface TallerView {
  finished: Set<string>;
  assumedUnits: Set<string>;
  events: EvidenceEvent[];
}

const PATTERN_CONCEPTS = [...new Set(SOUND_PATTERNS.flatMap((p) => [p.concept, ...p.items.map((i) => i.concept)]))];
const PATTERN_TAGS = [...new Set(SOUND_PATTERNS.flatMap((p) => p.errorTags))];

async function learnerView(learnerId: string | null): Promise<TallerView> {
  if (!learnerId) return { finished: new Set(), assumedUnits: new Set(), events: [] };
  const db = getDatabase();
  const [progress, placement, events] = await Promise.all([
    db.sql<LessonProgressRow>`SELECT * FROM lesson_progress WHERE learner_id = ${learnerId} AND status = 'terminada'`,
    loadPlacement(learnerId),
    db.sql<EventRow>`
      SELECT concept_id, direction, activity_type, result, help_used, error_tag, activity_id, local_day, created_at
        FROM evidence_events
       WHERE learner_id = ${learnerId}
         AND (concept_id = ANY(${PATTERN_CONCEPTS}) OR error_tag = ANY(${PATTERN_TAGS}) OR activity_id LIKE 'taller.%')
       ORDER BY created_at, id`,
  ]);
  return {
    finished: new Set(progress.map((r) => r.lesson_id)),
    assumedUnits: new Set(placement.assumedUnits),
    events: events.map(toEvent),
  };
}

const UNIT_OF_LESSON = new Map(UNITS.flatMap((u) => u.lessons.map((l) => [l.id, u.id] as const)));

function lessonDone(view: TallerView, lessonId: string): boolean {
  if (view.finished.has(lessonId)) return true;
  const unit = UNIT_OF_LESSON.get(lessonId);
  return !!unit && view.assumedUnits.has(unit);
}

export function patternAvailable(view: Pick<TallerView, "finished" | "assumedUnits">, pattern: SoundPattern): boolean {
  return lessonDone(view as TallerView, pattern.introducedBy);
}

function itemServable(view: TallerView, item: TallerItem): boolean {
  if (item.after?.some((l) => !lessonDone(view, l))) return false;
  if (item.kind === "discriminate" && !pairClips(item)) return false;
  return true;
}

/** Recent wrong answers that point at this pattern: its items, or its error tags anywhere. */
export function troubleOf(pattern: SoundPattern, events: EvidenceEvent[], now: Date): number {
  const since = now.getTime() - TROUBLE_DAYS * 86_400_000;
  const tags = new Set(pattern.errorTags);
  const prefix = `taller.${pattern.id}.`;
  return events.filter(
    (e) =>
      e.result === "incorrecto" &&
      e.createdAt.getTime() >= since &&
      ((e.activityId?.startsWith(prefix) ?? false) || (!!e.errorTag && tags.has(e.errorTag))),
  ).length;
}

/** The pattern's own recent Taller answers, newest first. */
function recentAnswers(pattern: SoundPattern, events: EvidenceEvent[], n = 6): EvidenceEvent[] {
  const prefix = `taller.${pattern.id}.`;
  return events.filter((e) => e.activityId?.startsWith(prefix) && e.result !== "visto").slice(-n).reverse();
}

/** Struggling: two or more of the last six answers wrong (§8). */
export function struggling(pattern: SoundPattern, events: EvidenceEvent[]): boolean {
  return recentAnswers(pattern, events).filter((e) => e.result === "incorrecto").length >= 2;
}

/** Steady: at least four recent answers, all right. */
export function steady(pattern: SoundPattern, events: EvidenceEvent[]): boolean {
  const recent = recentAnswers(pattern, events);
  return recent.length >= 4 && recent.every((e) => e.result === "correcto");
}

function skillsFor(pattern: SoundPattern, events: EvidenceEvent[]): SoundSkills {
  return soundSkills(pattern.concept, events);
}

// ---------------------------------------------------------------------------
// Overview

export function recommend(view: TallerView, now: Date): string | null {
  let best: { id: string; score: number } | null = null;
  SOUND_PATTERNS.forEach((p, order) => {
    if (!patternAvailable(view, p)) return;
    const skills = skillsFor(p, view.events);
    const trouble = troubleOf(p, view.events, now);
    const practised = view.events.some((e) => e.activityId?.startsWith(`taller.${p.id}.`));
    const refresh = skills.recognition === "necesita-refuerzo" || skills.production === "necesita-refuerzo";
    // Trouble first, then a pattern that needs a refresh, then one not practised yet; curriculum order breaks ties.
    const score = trouble * 10 + (refresh ? 5 : 0) + (practised ? 0 : 1) - order / 100;
    if (!best || score > best.score) best = { id: p.id, score };
  });
  return (best as { id: string } | null)?.id ?? null;
}

export async function getTallerOverviewData(now: Date = new Date()): Promise<TallerOverview> {
  const learnerId = readLearnerId();
  const [view, sessionLength] = await Promise.all([learnerView(learnerId), loadSessionLength(learnerId)]);
  const groups = new Map<CardUnit, PatternSummary[]>();
  for (const p of SOUND_PATTERNS) {
    const s = skillsFor(p, view.events);
    const lesson = LESSONS_BY_ID.get(p.introducedBy)?.lesson;
    const summary: PatternSummary = {
      id: p.id,
      title: p.title,
      cardUnit: p.cardUnit,
      available: patternAvailable(view, p),
      lesson: lesson ? { slug: lesson.slug, title: lesson.title } : null,
      skills: {
        recognition: SKILL_STATE_LABEL[s.recognition],
        production: SKILL_STATE_LABEL[s.production],
        speaking: SKILL_STATE_LABEL[s.speaking],
      },
      trouble: troubleOf(p, view.events, now),
    };
    groups.set(p.cardUnit, [...(groups.get(p.cardUnit) ?? []), summary]);
  }
  return {
    groups: [...groups].map(([cardUnit, patterns]) => ({ cardUnit, title: CARD_UNIT_TITLES[cardUnit], patterns })),
    recommended: recommend(view, now),
    sessionLength,
  };
}

// ---------------------------------------------------------------------------
// A session

/** Chooses the session's items: easier after trouble, harder when steady, least recently seen first, speaking last. */
export function chooseItems(pattern: SoundPattern, view: TallerView, size: number): TallerItem[] {
  const servable = pattern.items.filter((i) => itemServable(view, i));
  const hard = struggling(pattern, view.events);
  const easy = steady(pattern, view.events);
  const lastSeen = new Map<string, number>();
  for (const e of view.events) if (e.activityId) lastSeen.set(e.activityId, e.createdAt.getTime());
  const weight = (i: TallerItem) => (hard ? i.difficulty : easy ? 4 - i.difficulty : 0);
  const sorted = [...servable].sort(
    (a, b) => weight(a) - weight(b) || (lastSeen.get(a.id) ?? 0) - (lastSeen.get(b.id) ?? 0) || pattern.items.indexOf(a) - pattern.items.indexOf(b),
  );
  // While struggling, leave out the hardest items this time.
  const pool = hard ? sorted.filter((i) => i.difficulty < 3) : sorted;
  const chosen = pool.slice(0, size);
  // Speaking at the end, after the pattern has been looked at.
  return [...chosen.filter((i) => i.kind !== "speak"), ...chosen.filter((i) => i.kind === "speak")];
}

export async function getTallerSessionData(patternId: string): Promise<TallerSession | null> {
  const pattern = SOUND_PATTERNS_BY_ID.get(patternId);
  if (!pattern) return null;
  const learnerId = readLearnerId();
  const [view, sessionLength] = await Promise.all([learnerView(learnerId), loadSessionLength(learnerId)]);
  if (!patternAvailable(view, pattern)) throw new TallerError("This one opens after its lesson");
  const items = chooseItems(pattern, view, sessionLengthInfo(sessionLength).reviewItems);
  return {
    pattern: { id: pattern.id, title: pattern.title, explanation: pattern.explanation },
    alternative: struggling(pattern, view.events) || troubleOf(pattern, view.events, new Date()) >= 3 ? pattern.alternative : null,
    items: items.map((item) => ({ ref: item.id, activity: publicActivity(item) as TallerSession["items"][number]["activity"] })),
    sessionLength,
  };
}

// ---------------------------------------------------------------------------
// Answering

export interface TallerAnswerInput {
  ref: string;
  response: ActivityResponse;
  helpUsed: boolean;
  mode?: "listen" | "read";
  audioHelp?: boolean;
  responseMs?: number;
  localDate: string;
}

function findItem(ref: string) {
  const found = TALLER_ITEMS.get(ref);
  if (!found) throw new TallerError("Unknown activity");
  return found;
}

export async function submitTallerAnswerData(input: TallerAnswerInput): Promise<AnswerResult> {
  const { item, pattern } = findItem(input.ref);
  const learnerId = ensureLearnerId();
  const view = await learnerView(learnerId);
  if (!patternAvailable(view, pattern) || !itemServable(view, item)) throw new TallerError("This activity isn't open yet");
  let graded;
  try {
    graded = grade(item, input.response);
  } catch (error) {
    if (error instanceof ResponseError) throw new TallerError(error.message);
    throw error;
  }
  await limitAnswer();

  const listened = input.mode === "listen" && !!item.listen && listeningClip(item) !== null;
  const helpUsed = input.helpUsed || (listened && !!input.audioHelp);
  const activityType = listened ? "DI" : item.activityType;
  const client = await getDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    await markStudyDay(client, learnerId, input.localDate);
    await recordEvidenceIn(client, learnerId, {
      conceptId: item.concept,
      direction: item.direction,
      activityType,
      result: graded.correct ? "correcto" : "incorrecto",
      helpUsed,
      skill: listened ? "Au" : item.skill,
      errorTag: graded.errorTag ?? undefined,
      responseMs: input.responseMs,
      // No lesson id: practised in the Taller (lesson positions are untouched).
      activityId: item.id,
      contentVersion: TALLER_VERSION,
      localDay: input.localDate,
    });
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
    countsTowardMastery: graded.correct && !helpUsed && countsType(activityType),
    recorded: true,
    ...(listened && item.listen ? { transcript: item.listen.text } : {}),
    recordedAs: listened ? "listening" : "reading",
    ...withModel(item),
  };
}

export function getTallerReadingVersionData(input: { ref: string }): ReadingVersion {
  const { item } = findItem(input.ref);
  if (!item.listen) throw new TallerError("This activity has no listening version");
  return readingVersion(item);
}
