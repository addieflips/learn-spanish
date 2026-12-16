// Typed recall practice and the lesson warm-up (Blueprint §5.2 step 0, §8;
// Tarjeta 02 §13.4). Server-only.
//
// Review is not a flashcard queue: due concepts come back through the typed
// activities the learner already met in lessons (type the Spanish, type the
// meaning, answer a message, write a sentence, read and answer), chosen so the
// activity type and the context change from last time where there's a choice.
//
// - The practice bank is every lesson activity that is answered by typing
//   without a model to copy and that can count toward mastery (never multiple
//   choice, word banks, copying, spoken answers or long texts). Activities that
//   only make sense right after the step before them («Same message…», «Now…»)
//   stay in their lesson.
// - Only activities the learner has already reached come back: lessons they
//   finished, and the steps already done in a lesson they're in the middle of.
//   Nothing previews a lesson that's still ahead.
// - Each answer is graded here and stored as one evidence event with its
//   activity id and no lesson id (that's how review answers are told apart).
//   Mastery is decided only by the mastery rules: a right answer counts as
//   evidence like in a lesson, a hint makes it practice with help, and answering
//   before a concept is due changes nothing in its schedule (review.ts).
// - Small and capped, matched to the learner's session length (§8.5): a
//   warm-up is at most 2 / 3 / 4 due items (short / standard / long) and only
//   when at least 2 are due and the learner hasn't just reviewed; a practice
//   round is 5 / 8 / 12. After a break nothing piles up: due items are ranked,
//   never stacked.
// - Saved words (Tarjeta 06, 3 Dec 2026) come back too, with no deck: a word
//   the learner saved gets a written recall built from the catalogue
//   (word-practice.ts), alongside any lesson activities it already has. A saved
//   word not practised yet is due at once and comes back as «A word you saved».
import { LESSONS, LESSONS_BY_SLUG } from "~/lib/curriculum";
import { ResponseError, grade, type ActivityResponse } from "~/lib/curriculum/grade";
import { isGraded, type ExplainActivity, type Lesson, type TypeActivity, type Unit } from "~/lib/curriculum/types";
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import { REQUIRED_PREREQUISITES } from "~/lib/curriculum/prerequisites";
import {
  HELP_ITEMS,
  firstStruggle,
  struggleFrom,
  weakestPrerequisite,
  type PrerequisiteView,
  type Struggle,
} from "~/lib/vocabulary/struggle";
import { ACTIVITY_TYPES } from "~/lib/vocabulary/mastery";
import { NOT_A_PATTERN, openMistakes, repeatedPatterns, selectReview, type ReviewCandidate, type Schedule } from "~/lib/vocabulary/review";
import { PUBLISHABLE_STATUSES, type Direction } from "~/lib/vocabulary/types";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { isSavedRef, savedRef, wordActivity } from "~/lib/vocabulary/word-practice";
import { isSaved, savedConcepts } from "./saved-words.server";
import { db as getDatabase } from "./db.server";
import { conceptIdFor, recordEvidenceIn } from "./evidence.server";
import type { LessonProgressRow } from "./lesson-progress.server";
import {
  countsType,
  listeningClip,
  publicActivity,
  withModel,
  readingVersion,
  type AnswerResult,
  type PublicActivity,
  type ReadingVersion,
} from "./lessons.server";
import { loadPlacement } from "./placement-result.server";
import { loadSessionLength } from "./preferences.server";
import { DEFAULT_SESSION_LENGTH, refreshSize, sessionLengthInfo, type SessionLength } from "~/lib/session-length";
import { ensureLearnerId, limitAnswer, markStudyDay, readLearnerId } from "./progress.server";

/** Warm-up size for the default (standard) session; short and long sessions use sessionLengthInfo(). */
export const WARMUP_SIZE = 3;
/** Fewer due items than this: no warm-up, straight into the lesson. */
export const WARMUP_MIN_DUE = 2;
/** No warm-up if the learner answered review items this recently. */
export const WARMUP_QUIET_MINUTES = 60;
/** Round size for the default (standard) session; short and long sessions use sessionLengthInfo(). */
export const PRACTICE_SIZE = 8;
/** An item seen this recently doesn't come back in the same sitting. */
export const MIN_GAP_MINUTES = 30;

/** Prompts that lean on the step before them in the lesson. */
const NEEDS_LESSON_CONTEXT = /^(Same|Now|Then)\b|\babove\b/;

export class PracticeError extends Error {}

// ---------------------------------------------------------------------------
// The bank

export interface BankEntry {
  activity: TypeActivity;
  /** Null for a saved word's activity, which belongs to no lesson. */
  lesson: Lesson | null;
  unit: Unit | null;
  /** Position in its lesson. */
  index: number;
  /** Stored concept id (aliases resolved). */
  conceptId: string;
}

/** Whether a lesson activity can come back in review. */
export function inPracticeBank(activity: TypeActivity): boolean {
  const type = ACTIVITY_TYPES[activity.activityType];
  return !!type && type.counts && !type.spoken && !activity.model && !activity.long && !NEEDS_LESSON_CONTEXT.test(activity.prompt);
}

let bankCache: { byId: Map<string, BankEntry>; byKey: Map<string, BankEntry[]> } | null = null;

export function practiceBank() {
  if (bankCache) return bankCache;
  const byId = new Map<string, BankEntry>();
  const byKey = new Map<string, BankEntry[]>();
  for (const { lesson, unit } of LESSONS) {
    lesson.activities.forEach((activity, index) => {
      if (activity.kind !== "type" || !inPracticeBank(activity)) return;
      const entry: BankEntry = { activity, lesson, unit, index, conceptId: conceptIdFor(activity.concept) };
      byId.set(activity.id, entry);
      const key = `${entry.conceptId}|${activity.direction}`;
      byKey.set(key, [...(byKey.get(key) ?? []), entry]);
    });
  }
  bankCache = { byId, byKey };
  return bankCache;
}

// ---------------------------------------------------------------------------
// What the page receives

export type PracticeReason = "vencido" | "refuerzo" | "patron" | "confusion" | "extra" | "guardada" | "retomar" | "ayuda";

export interface PracticeItem {
  /** The lesson activity's permanent id. */
  ref: string;
  reason: PracticeReason;
  /** The lesson it comes from; null for a saved word's own activity. */
  from: { unitNumber: number; lessonTitle: string } | null;
  activity: Exclude<PublicActivity, { kind: "explain" } | { kind: "wrapup" }>;
}

export interface PracticeSession {
  items: PracticeItem[];
  /**
   * "retomar": the gentle refresh of what was learned last, after a long break (getRefreshData).
   * "ayuda": a short refresher for a concept that keeps slipping (getHelpData).
   * Otherwise a usual round.
   */
  kind?: "retomar" | "ayuda";
  /** With kind "ayuda": what the refresher is about, and its explanation. */
  help?: HelpSummary & { explain: { title: string; blocks: ExplainActivity["blocks"] } | null };
  /** A usual round only: the struggle help the Today plan can offer, or null. */
  helpOffer?: HelpSummary | null;
  /** False until the learner has reached any typed activity in a lesson. */
  hasMaterial: boolean;
  /** The lesson to suggest when there's nothing to practise. */
  nextLesson: { slug: string; title: string } | null;
  /** The learner's session length, which sized this round. */
  sessionLength: SessionLength;
}

// ---------------------------------------------------------------------------
// Choosing

interface StateRow {
  concept_id: string;
  direction: Direction;
  review_strength: number;
  due_at: Date | null;
  mastered: boolean;
  last_activity_type: string | null;
  last_seen_at: Date | null;
}

interface LearnerView {
  /** Bank entries the learner has reached, by concept|direction. */
  reached: Map<string, BankEntry[]>;
  states: StateRow[];
  lastActivityId: Map<string, string>;
  progress: Map<string, LessonProgressRow>;
  /** Mistakes per concept in the last RECENT_ERROR_DAYS days not yet settled (review.ts openMistakes). */
  recentErrors: Map<string, number>;
  /** Concepts whose reached activities practise a kind of mistake the learner keeps making, with that error tag. */
  patterns: Map<string, string>;
  /** Saved words, by concept, with when they were saved. */
  saved: Map<string, Date>;
  /** Answers of the last RECENT_ERROR_DAYS days, in time order (struggle help). */
  attempts: AttemptRow[];
}

/** The window for "repeated errors" (Tarjeta 06 §5D). */
export const RECENT_ERROR_DAYS = 30;

async function learnerView(learnerId: string, exceptLesson?: string): Promise<LearnerView> {
  const db = getDatabase();
  const [progressRows, states, last, errors, saved] = await Promise.all([
    db.sql<LessonProgressRow>`SELECT * FROM lesson_progress WHERE learner_id = ${learnerId}`,
    db.sql<StateRow>`
      SELECT concept_id, direction, review_strength, due_at,
             (mastered_at IS NOT NULL AND NOT needs_reinforcement) AS mastered,
             last_activity_type, last_seen_at
        FROM concept_state WHERE learner_id = ${learnerId}`,
    db.sql<{ concept_id: string; direction: Direction; activity_id: string }>`
      SELECT DISTINCT ON (concept_id, direction) concept_id, direction, activity_id
        FROM evidence_events
       WHERE learner_id = ${learnerId} AND result <> 'visto' AND activity_id IS NOT NULL
       ORDER BY concept_id, direction, created_at DESC, id DESC`,
    db.sql<AttemptRow>`
      SELECT concept_id, activity_id, lesson_id, result, error_tag, local_day::text AS local_day
        FROM evidence_events
       WHERE learner_id = ${learnerId} AND result <> 'visto'
         AND created_at > now() - make_interval(days => ${RECENT_ERROR_DAYS})
       ORDER BY created_at, id`,
    savedConcepts(learnerId),
  ]);
  const progress = new Map(progressRows.map((r) => [r.lesson_id, r]));
  const reached = new Map<string, BankEntry[]>();
  for (const [key, entries] of practiceBank().byKey) {
    const ok = entries.filter((e) => e.lesson!.id !== exceptLesson && isReached(e, progress.get(e.lesson!.id)));
    if (ok.length) reached.set(key, ok);
  }
  const cat = vocabularyCatalogue();
  for (const conceptId of saved.keys()) {
    const entry = savedEntry(cat, conceptId);
    if (!entry) continue;
    const key = `${conceptId}|productiva`;
    reached.set(key, [...(reached.get(key) ?? []), entry]);
  }
  const { open, patterns } = mistakesFrom(errors, reached);
  return {
    reached,
    states,
    lastActivityId: new Map(last.map((r) => [`${r.concept_id}|${r.direction}`, r.activity_id])),
    progress,
    recentErrors: open,
    patterns,
    saved,
    attempts: errors,
  };
}

interface AttemptRow {
  concept_id: string;
  activity_id: string | null;
  lesson_id: string | null;
  result: "correcto" | "incorrecto";
  error_tag: string | null;
  local_day: string;
}

let tagsCache: Map<string, string[]> | null = null;

/** The error tags each lesson activity can catch (its wrong and noted answers), by activity id. */
export function activityTags(): Map<string, string[]> {
  if (tagsCache) return tagsCache;
  const out = new Map<string, string[]>();
  for (const { lesson } of LESSONS) {
    for (const a of lesson.activities) {
      const raw =
        a.kind === "type"
          ? [...(a.wrong ?? []), ...(a.accepted ?? [])].map((w) => w.tag)
          : a.kind === "choice"
            ? Object.values(a.wrong ?? {}).map((w) => w.tag)
            : [];
      const tags = [...new Set(raw.filter((t): t is string => !!t && !NOT_A_PATTERN.has(t)))];
      if (tags.length) out.set(a.id, tags);
    }
  }
  tagsCache = out;
  return out;
}

/**
 * Repeated mistakes from the recent attempts (time order): open mistakes per
 * concept, and for each kind of mistake the learner keeps making, the reached
 * concepts whose activities catch it (the ones missed with it first).
 */
export function mistakesFrom(
  rows: AttemptRow[],
  reached: Map<string, BankEntry[]>,
): { open: Map<string, number>; patterns: Map<string, string> } {
  const tags = activityTags();
  const byConcept = new Map<string, AttemptRow[]>();
  for (const r of rows) byConcept.set(r.concept_id, [...(byConcept.get(r.concept_id) ?? []), r]);
  const open = new Map<string, number>();
  for (const [conceptId, list] of byConcept) {
    const n = openMistakes(list.map((r) => ({ result: r.result, localDay: r.local_day })));
    if (n > 0) open.set(conceptId, n);
  }
  const repeated = repeatedPatterns(
    rows.map((r) => ({
      result: r.result,
      localDay: r.local_day,
      errorTag: r.error_tag,
      // A right answer with a noted slip (an accepted answer's tag) didn't practise that slip.
      activityTags: (r.activity_id ? (tags.get(r.activity_id) ?? []) : []).filter((t) => t !== r.error_tag),
    })),
  );
  const patterns = new Map<string, string>();
  const ranked = [...repeated].sort((a, b) => b[1] - a[1]).map(([tag]) => tag);
  for (const tag of ranked) {
    // Concepts missed with this tag first, then any reached activity that catches it.
    for (const r of rows)
      if (r.result === "incorrecto" && r.error_tag === tag && !patterns.has(r.concept_id)) patterns.set(r.concept_id, tag);
    for (const entries of reached.values())
      for (const e of entries) if (!patterns.has(e.conceptId) && tags.get(e.activity.id)?.includes(tag)) patterns.set(e.conceptId, tag);
  }
  return { open, patterns };
}

/** A saved word's own review activity, as a bank entry with no lesson. */
function savedEntry(cat: ReturnType<typeof vocabularyCatalogue>, conceptId: string): BankEntry | null {
  const activity = wordActivity(cat, conceptId);
  return activity ? { activity, lesson: null, unit: null, index: 0, conceptId } : null;
}

/** Finished lessons, and the steps already done in a lesson in progress. */
function isReached(entry: BankEntry, row: LessonProgressRow | undefined): boolean {
  if (!row || !entry.lesson) return false;
  if (row.status === "terminada") return true;
  if (row.current_activity === null) return true;
  const position = entry.lesson.activities.findIndex((a) => a.id === row.current_activity);
  return position > entry.index;
}

function schedule(row: StateRow | undefined): Schedule | null {
  return row?.due_at ? { strength: row.review_strength, dueAt: new Date(row.due_at) } : null;
}

function candidates(view: LearnerView, focus: Set<string>): ReviewCandidate[] {
  const byConcept = new Map<string, { r?: StateRow; p?: StateRow }>();
  for (const row of view.states) {
    const entry = byConcept.get(row.concept_id) ?? {};
    if (row.direction === "receptiva") entry.r = row;
    else entry.p = row;
    byConcept.set(row.concept_id, entry);
  }
  // A saved word not practised yet joins as new.
  for (const conceptId of view.saved.keys()) if (!byConcept.has(conceptId)) byConcept.set(conceptId, {});
  const out: ReviewCandidate[] = [];
  for (const [conceptId, { r, p }] of byConcept) {
    // A direction with no typed activity reached yet can't come back here.
    const hasR = view.reached.has(`${conceptId}|receptiva`);
    const hasP = view.reached.has(`${conceptId}|productiva`);
    if (!hasR && !hasP) continue;
    const seen = [r?.last_seen_at, p?.last_seen_at].filter((d): d is Date => !!d).map((d) => new Date(d));
    out.push({
      conceptId,
      receptive: hasR ? schedule(r) : null,
      // A saved word with no written recall yet is due from the moment it was saved.
      productive: hasP ? (schedule(p) ?? (view.saved.has(conceptId) ? { strength: 0, dueAt: view.saved.get(conceptId)! } : null)) : null,
      receptiveMastered: !!r?.mastered,
      productiveMastered: !!p?.mastered,
      importance: focus.has(conceptId) || view.saved.has(conceptId) ? 1 : 0,
      recentErrors: view.recentErrors.get(conceptId) ?? 0,
      ...(view.patterns.has(conceptId) ? { pattern: view.patterns.get(conceptId) } : {}),
      confusedWith: confusionPartners().get(conceptId) ?? [],
      lastActivityType: (p?.last_activity_type ?? r?.last_activity_type) || undefined,
      ...(seen.length ? { lastSeenAt: new Date(Math.max(...seen.map((d) => d.getTime()))) } : {}),
    });
  }
  return out;
}

let partnersCache: Map<string, string[]> | null = null;

/**
 * Senses learners mix up (Tarjeta 06 §8: "reforzar palabras que suelen
 * confundirse"): confusion and false-friend relations, and the senses of each
 * reviewed English-transfer error. Drafts never count (decision of 3 Dec 2026).
 */
export function confusionPartners(): Map<string, string[]> {
  if (partnersCache) return partnersCache;
  const cat = vocabularyCatalogue();
  const out = new Map<string, string[]>();
  const pair = (a: string, b: string) => {
    if (a === b) return;
    for (const [x, y] of [
      [a, b],
      [b, a],
    ]) {
      const list = out.get(x) ?? [];
      if (!list.includes(y)) out.set(x, [...list, y]);
    }
  };
  for (const r of cat.relations) if (r.type === "confusion" || r.type === "falso-amigo") pair(r.from, r.to);
  for (const e of cat.commonErrors) {
    if (!PUBLISHABLE_STATUSES.includes(e.status)) continue;
    for (const a of e.meaningIds) for (const b of e.meaningIds) pair(a, b);
  }
  partnersCache = out;
  return out;
}

/** A small stable hash, so the choice varies by day but not on every reload. */
function hash(text: string): number {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  return h;
}

/** The activity for a concept: a different type from last time, then a different context, then varied by day. */
function pickEntry(
  view: LearnerView,
  conceptId: string,
  direction: Direction,
  lastType: string | undefined,
  now: Date,
  used: Set<string>,
  pattern?: string,
): BankEntry | null {
  const key = `${conceptId}|${direction}`;
  let entries = (view.reached.get(key) ?? []).filter((e) => !used.has(e.activity.id));
  // For a repeated kind of mistake: an activity that catches it, in either direction.
  const catches = (e: BankEntry) => !!pattern && (activityTags().get(e.activity.id)?.includes(pattern) ?? false);
  if (pattern) {
    const other = `${conceptId}|${direction === "receptiva" ? "productiva" : "receptiva"}`;
    const tagged = (view.reached.get(other) ?? []).filter((e) => !used.has(e.activity.id) && catches(e));
    entries = [...entries, ...tagged];
  }
  if (!entries.length) return null;
  const lastId = view.lastActivityId.get(key);
  const day = now.toISOString().slice(0, 10);
  const score = (e: BankEntry) =>
    (catches(e) ? 8 : 0) +
    (e.activity.activityType !== lastType ? 4 : 0) +
    (e.activity.id !== lastId ? 2 : 0) +
    (hash(`${day}|${e.activity.id}`) % 1000) / 1000;
  return [...entries].sort((a, b) => score(b) - score(a))[0];
}

function toItem(entry: BankEntry, reason: PracticeReason): PracticeItem {
  return {
    ref: entry.activity.id,
    reason,
    from: entry.unit && entry.lesson ? { unitNumber: entry.unit.number, lessonTitle: entry.lesson.title } : null,
    activity: publicActivity(entry.activity) as PracticeItem["activity"],
  };
}

/** Due items, ranked and capped (review.ts), each turned into a typed activity. */
function dueItems(view: LearnerView, capacity: number, now: Date, focus: Set<string>): { items: PracticeItem[]; concepts: Set<string> } {
  const cands = candidates(view, focus);
  // Ask for a few more than needed: a pick can fail when its only activity is already used.
  const picked = selectReview(cands, { now, capacity: capacity + 4, minGapMinutes: MIN_GAP_MINUTES });
  const byId = new Map(cands.map((c) => [c.conceptId, c]));
  const items: PracticeItem[] = [];
  const used = new Set<string>();
  const concepts = new Set<string>();
  for (const item of picked) {
    if (items.length >= capacity) break;
    const entry = pickEntry(view, item.conceptId, item.direction, byId.get(item.conceptId)?.lastActivityType, now, used, item.pattern);
    if (!entry) continue;
    used.add(entry.activity.id);
    concepts.add(item.conceptId);
    const firstTime = !view.states.some((r) => r.concept_id === item.conceptId && r.direction === item.direction);
    items.push(toItem(entry, view.saved.has(item.conceptId) && firstTime ? "guardada" : item.reason));
  }
  return { items, concepts };
}

/**
 * Extra practice when little is due: concepts not mastered yet, the ones
 * coming due soonest first. Answering early never changes their schedule.
 */
function extraItems(view: LearnerView, capacity: number, now: Date, skip: Set<string>, used: Set<string>): PracticeItem[] {
  if (capacity <= 0) return [];
  const gapMs = MIN_GAP_MINUTES * 60000;
  const rows = view.states
    .filter((r) => !r.mastered && !skip.has(r.concept_id) && view.reached.has(`${r.concept_id}|${r.direction}`))
    .filter((r) => !r.last_seen_at || now.getTime() - new Date(r.last_seen_at).getTime() >= gapMs)
    .sort((a, b) => (a.due_at ? new Date(a.due_at).getTime() : 0) - (b.due_at ? new Date(b.due_at).getTime() : 0));
  const items: PracticeItem[] = [];
  const concepts = new Set<string>();
  for (const row of rows) {
    if (items.length >= capacity) break;
    if (concepts.has(row.concept_id)) continue;
    const entry = pickEntry(view, row.concept_id, row.direction, row.last_activity_type ?? undefined, now, used);
    if (!entry) continue;
    used.add(entry.activity.id);
    concepts.add(row.concept_id);
    items.push(toItem(entry, "extra"));
  }
  return items;
}

/** The first unfinished lesson, passing over units placed out of with the check to skip Pre-A1. */
function firstUnfinished(progress: Map<string, LessonProgressRow>, assumed: string[] = []): { slug: string; title: string } | null {
  const found = LESSONS.find(({ lesson, unit }) => !assumed.includes(unit.id) && progress.get(lesson.id)?.status !== "terminada");
  return found ? { slug: found.lesson.slug, title: found.lesson.title } : null;
}

// ---------------------------------------------------------------------------
// Reading

/** A practice round: what's due first, then extra practice up to the round size. */
export async function getPracticeSessionData(now: Date = new Date()): Promise<PracticeSession> {
  const learnerId = readLearnerId();
  if (!learnerId) return { items: [], hasMaterial: false, nextLesson: firstUnfinished(new Map()), sessionLength: DEFAULT_SESSION_LENGTH };
  const [view, placement, sessionLength] = await Promise.all([
    learnerView(learnerId),
    loadPlacement(learnerId),
    loadSessionLength(learnerId),
  ]);
  const size = sessionLengthInfo(sessionLength).reviewItems;
  const due = dueItems(view, size, now, new Set());
  const used = new Set(due.items.map((i) => i.ref));
  const extra = extraItems(view, size - due.items.length, now, due.concepts, used);
  return {
    items: [...due.items, ...extra],
    hasMaterial: view.reached.size > 0,
    nextLesson: firstUnfinished(view.progress, placement.assumedUnits),
    sessionLength,
    helpOffer: summary(chooseHelp(view)),
  };
}

/**
 * The warm-up before a lesson: 2–4 due items (by session length), the ones this lesson builds on
 * first. Empty when fewer are due, when the learner reviewed in the last
 * hour, or when the lesson is being resumed (only a fresh start warms up).
 * Never items from the lesson itself.
 */
export async function getWarmupData(lessonSlug: string, now: Date = new Date()): Promise<PracticeItem[]> {
  const learnerId = readLearnerId();
  const found = LESSONS_BY_SLUG.get(lessonSlug);
  if (!learnerId || !found) return [];
  const { lesson } = found;
  const db = getDatabase();
  const [row] = await db.sql<LessonProgressRow>`
    SELECT * FROM lesson_progress WHERE learner_id = ${learnerId} AND lesson_id = ${lesson.id}`;
  if (row && (row.current_activity === null || row.current_activity !== lesson.activities[0].id)) return [];
  const [recent] = await db.sql<{ n: number }>`
    SELECT count(*)::int AS n FROM evidence_events
     WHERE learner_id = ${learnerId} AND lesson_id IS NULL AND activity_id IS NOT NULL
       AND created_at > ${new Date(now.getTime() - WARMUP_QUIET_MINUTES * 60000)}`;
  if (Number(recent?.n ?? 0) > 0) return [];
  const [view, sessionLength] = await Promise.all([learnerView(learnerId, lesson.id), loadSessionLength(learnerId)]);
  const focus = new Set(lesson.activities.filter(isGraded).map((a) => conceptIdFor(a.concept)));
  const { items } = dueItems(view, sessionLengthInfo(sessionLength).warmupItems, now, focus);
  return items.length >= WARMUP_MIN_DUE ? items : [];
}

// ---------------------------------------------------------------------------
// Coming back after a long break (Blueprint §4.7; foundation blueprint §2.2
// row 15): "a 2–3 minute gentle refresh of what was last learned comes first".

export interface RefreshChoice {
  entries: BankEntry[];
  /** The lesson worked on most recently, which the refresh starts from. */
  lastLesson: { slug: string; title: string; unitNumber: number } | null;
}

/**
 * What was learned last: the typed activities already reached in the lessons
 * worked on most recently (newest first), one per concept, up to `size`.
 * Meaning-first items (type what it means) lead, as the gentler way back in.
 * Due or not doesn't matter here: answers before a concept is due are
 * practice and leave its schedule alone (review.ts), so nothing is rushed.
 */
export function chooseRefresh(progress: Map<string, LessonProgressRow>, size: number): RefreshChoice {
  const rows = [...progress.values()].sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
  const bank = [...practiceBank().byId.values()];
  const entries: BankEntry[] = [];
  const concepts = new Set<string>();
  let lastLesson: RefreshChoice["lastLesson"] = null;
  for (const row of rows) {
    const found = LESSONS.find(({ lesson }) => lesson.id === row.lesson_id);
    if (!found) continue;
    lastLesson ??= { slug: found.lesson.slug, title: found.lesson.title, unitNumber: found.unit.number };
    const reached = bank.filter((e) => e.lesson?.id === row.lesson_id && isReached(e, row)).sort((a, b) => a.index - b.index);
    for (const entry of reached) {
      if (entries.length >= size) break;
      if (concepts.has(entry.conceptId)) continue;
      concepts.add(entry.conceptId);
      entries.push(entry);
    }
    if (entries.length >= size) break;
  }
  const meaningFirst = [...entries].sort(
    (a, b) => Number(a.activity.direction !== "receptiva") - Number(b.activity.direction !== "receptiva"),
  );
  return { entries: meaningFirst, lastLesson };
}

/** The refresh round itself, for /repaso?retomar=true. */
export async function getRefreshData(): Promise<PracticeSession> {
  const learnerId = readLearnerId();
  if (!learnerId)
    return {
      items: [],
      kind: "retomar",
      hasMaterial: false,
      nextLesson: firstUnfinished(new Map()),
      sessionLength: DEFAULT_SESSION_LENGTH,
    };
  const db = getDatabase();
  const [progressRows, placement, sessionLength] = await Promise.all([
    db.sql<LessonProgressRow>`SELECT * FROM lesson_progress WHERE learner_id = ${learnerId}`,
    loadPlacement(learnerId),
    loadSessionLength(learnerId),
  ]);
  const progress = new Map(progressRows.map((r) => [r.lesson_id, r]));
  const { entries } = chooseRefresh(progress, refreshSize(sessionLength));
  return {
    items: entries.map((e) => toItem(e, "retomar")),
    kind: "retomar",
    hasMaterial: entries.length > 0,
    nextLesson: firstUnfinished(progress, placement.assumedUnits),
    sessionLength,
  };
}

/** Whether a practice round would have anything in it (for the next step on Inicio). */
export async function hasPracticeData(now: Date = new Date()): Promise<boolean> {
  const session = await getPracticeSessionData(now);
  return session.items.length > 0;
}

// ---------------------------------------------------------------------------
// Struggle help (Blueprint §4.6; rules in vocabulary/struggle.ts)

export interface HelpSummary {
  /** The concept that keeps slipping. */
  concept: string;
  conceptName: string;
  /** The name is Spanish (a word), not an English concept name. */
  conceptEs: boolean;
  /** What the refresher is on: a weak prerequisite, or the concept itself. */
  focus: string;
  focusName: string;
  focusEs: boolean;
  /** True when no prerequisite is weak and the concept is explained again. */
  reteach: boolean;
  items: number;
  /** Local days with review answers (not lessons) on the concept or its focus: help already given those days. */
  reviewedDays: string[];
}

export interface HelpChoice extends HelpSummary {
  explain: ExplainActivity | null;
  entries: BankEntry[];
}

/** A concept's name for the learner: the Spanish form of a word, or the short name of a curriculum concept (in English, lower case, for inside a sentence). */
export function conceptName(conceptId: string): { name: string; es: boolean } {
  const meaning = vocabularyCatalogue().meaningsById.get(conceptId);
  if (meaning) return { name: meaning.es, es: true };
  // "Agreement of adjectives with the noun (gender and number)" → "agreement of adjectives with the noun", to sit inside a sentence.
  const name = CURRICULUM_CONCEPTS_BY_ID.get(conceptId)?.name.split(":")[0].split(" (")[0].trim();
  if (!name) return { name: conceptId, es: false };
  return { name: /^[A-Z][a-z]/.test(name) ? name[0].toLowerCase() + name.slice(1) : name, es: false };
}

/** Required prerequisites: the dependencies doc for grammar, sounds and pragmatics; the catalogue for words. */
export function prerequisitesOf(conceptId: string): string[] {
  const listed = REQUIRED_PREREQUISITES[conceptId] ?? vocabularyCatalogue().meaningsById.get(conceptId)?.prerequisites ?? [];
  return [...new Set(listed.map(conceptIdFor))].filter((p) => p !== conceptId);
}

/**
 * The explanation to show: one the learner has already reached in a lesson.
 * For a prerequisite, where it was first taught; to explain a concept again,
 * the latest lesson that explains it (a different explanation and examples
 * when there is more than one).
 */
function explanationFor(view: LearnerView, conceptId: string, reteach: boolean): ExplainActivity | null {
  const found: ExplainActivity[] = [];
  for (const { lesson } of LESSONS) {
    const row = view.progress.get(lesson.id);
    if (!row) continue;
    const position =
      row.status === "terminada" || row.current_activity === null
        ? Infinity
        : lesson.activities.findIndex((a) => a.id === row.current_activity);
    lesson.activities.forEach((a, i) => {
      if (a.kind === "explain" && i < position && a.concepts.map(conceptIdFor).includes(conceptId)) found.push(a);
    });
  }
  if (!found.length) return null;
  return reteach ? found[found.length - 1] : found[0];
}

/** Reached entries for a concept, recognition first, never one of the activities missed. */
function helpEntries(view: LearnerView, conceptId: string, skip: Set<string>): BankEntry[] {
  const out: BankEntry[] = [];
  for (const direction of ["receptiva", "productiva"] as const) {
    for (const e of view.reached.get(`${conceptId}|${direction}`) ?? []) if (!skip.has(e.activity.id)) out.push(e);
  }
  return out;
}

/** The struggle to help with now, and the refresher for it; null when nothing keeps slipping. */
export function chooseHelp(view: LearnerView): HelpChoice | null {
  const byConcept = new Map<string, AttemptRow[]>();
  for (const r of view.attempts) byConcept.set(r.concept_id, [...(byConcept.get(r.concept_id) ?? []), r]);
  const struggles = new Map<string, Struggle>();
  for (const [conceptId, list] of byConcept) {
    const s = struggleFrom(list.map((r) => ({ result: r.result, localDay: r.local_day })));
    if (s) struggles.set(conceptId, s);
  }
  while (struggles.size) {
    const concept = firstStruggle(struggles)!;
    struggles.delete(concept);
    const missed = new Set(
      (byConcept.get(concept) ?? []).filter((r) => r.result === "incorrecto" && r.activity_id).map((r) => r.activity_id as string),
    );
    const prerequisites: PrerequisiteView[] = prerequisitesOf(concept).map((p) => {
      const rows = view.states.filter((r) => r.concept_id === p);
      return {
        conceptId: p,
        reached: view.reached.has(`${p}|receptiva`) || view.reached.has(`${p}|productiva`),
        strength: rows.length ? Math.max(...rows.map((r) => r.review_strength)) : null,
        mastered: rows.length > 0 && rows.every((r) => r.mastered),
        openMistakes: view.recentErrors.get(p) ?? 0,
      };
    });
    const weak = weakestPrerequisite(prerequisites);
    const focus = weak ?? concept;
    // A fresh activity on the concept itself: never one of the ones missed.
    const fresh = helpEntries(view, concept, missed);
    const entries = weak ? [...helpEntries(view, weak, new Set()).slice(0, HELP_ITEMS), ...fresh.slice(0, 1)] : fresh.slice(0, HELP_ITEMS);
    // Help needs a fresh activity to end on and at least one more before it.
    if (!fresh.length || entries.length < 2) continue;
    return {
      concept,
      conceptName: conceptName(concept).name,
      conceptEs: conceptName(concept).es,
      focus,
      focusName: conceptName(focus).name,
      focusEs: conceptName(focus).es,
      reteach: !weak,
      items: entries.length,
      reviewedDays: [
        ...new Set(
          view.attempts.filter((r) => r.lesson_id === null && (r.concept_id === concept || r.concept_id === focus)).map((r) => r.local_day),
        ),
      ],
      explain: explanationFor(view, focus, !weak),
      entries,
    };
  }
  return null;
}

function summary(choice: HelpChoice | null): HelpSummary | null {
  if (!choice) return null;
  const { explain: _explain, entries: _entries, ...rest } = choice;
  return rest;
}

/** The refresher itself, for /repaso?ayuda=true: the explanation, a few items, then a fresh one on the concept. */
export async function getHelpData(): Promise<PracticeSession> {
  const learnerId = readLearnerId();
  if (!learnerId)
    return { items: [], kind: "ayuda", hasMaterial: false, nextLesson: firstUnfinished(new Map()), sessionLength: DEFAULT_SESSION_LENGTH };
  const [view, placement, sessionLength] = await Promise.all([
    learnerView(learnerId),
    loadPlacement(learnerId),
    loadSessionLength(learnerId),
  ]);
  const choice = chooseHelp(view);
  return {
    items: choice ? choice.entries.map((e) => toItem(e, "ayuda")) : [],
    kind: "ayuda",
    ...(choice
      ? {
          help: {
            ...summary(choice)!,
            explain: choice.explain
              ? { title: choice.explain.title, blocks: (publicActivity(choice.explain) as ExplainActivity).blocks }
              : null,
          },
        }
      : {}),
    hasMaterial: view.reached.size > 0,
    nextLesson: firstUnfinished(view.progress, placement.assumedUnits),
    sessionLength,
  };
}

// ---------------------------------------------------------------------------
// Answering

function findEntry(ref: string): BankEntry {
  if (isSavedRef(ref)) {
    const entry = savedEntry(vocabularyCatalogue(), conceptIdFor(ref.slice(savedRef("").length)));
    if (!entry) throw new PracticeError("This activity isn't part of review");
    return entry;
  }
  const entry = practiceBank().byId.get(ref);
  if (!entry) throw new PracticeError("This activity isn't part of review");
  return entry;
}

export interface PracticeAnswerInput {
  ref: string;
  response: ActivityResponse;
  helpUsed: boolean;
  mode?: "listen" | "read";
  audioHelp?: boolean;
  responseMs?: number;
  localDate: string;
}

export async function submitPracticeAnswerData(input: PracticeAnswerInput): Promise<AnswerResult> {
  const { activity, lesson, conceptId } = findEntry(input.ref);
  // A saved word's activity is only for the learner who saved it.
  if (isSavedRef(input.ref)) {
    const learner = readLearnerId();
    if (!learner || !(await isSaved(learner, conceptId))) throw new PracticeError("This activity isn't part of review");
  }
  let graded;
  try {
    graded = grade(activity, input.response);
  } catch (error) {
    if (error instanceof ResponseError) throw new PracticeError(error.message);
    throw error;
  }
  await limitAnswer();

  const listened = input.mode === "listen" && !!activity.listen && listeningClip(activity) !== null;
  const helpUsed = input.helpUsed || (listened && !!input.audioHelp);
  const activityType = listened ? "DI" : activity.activityType;

  const learnerId = ensureLearnerId();
  const client = await getDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    await markStudyDay(client, learnerId, input.localDate);
    await recordEvidenceIn(client, learnerId, {
      conceptId: activity.concept,
      direction: activity.direction,
      activityType,
      result: graded.correct ? "correcto" : "incorrecto",
      helpUsed,
      skill: listened ? "Au" : activity.skill,
      errorTag: graded.errorTag ?? undefined,
      responseMs: input.responseMs,
      // No lesson id: answered in review, not in the lesson (lesson positions are untouched).
      activityId: activity.id,
      contentVersion: lesson?.version ?? `palabra-v${vocabularyCatalogue().meaningsById.get(conceptId)?.version ?? 1}`,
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
    explanation: activity.explanation,
    countsTowardMastery: graded.correct && !helpUsed && countsType(activityType),
    recorded: true,
    ...(listened && activity.listen ? { transcript: activity.listen.text } : {}),
    recordedAs: listened ? "listening" : "reading",
    ...withModel(activity),
  };
}

/** The written version of a review item that has a listening version. */
export function getPracticeReadingVersionData(input: { ref: string }): ReadingVersion {
  const { activity } = findEntry(input.ref);
  if (!activity.listen) throw new PracticeError("This activity has no listening version");
  return readingVersion(activity);
}
