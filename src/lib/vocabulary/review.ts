// Adaptive review of concepts (Blueprint §8; Tarjeta 02 §13.4; Tarjeta 06 §6).
// Pure functions: the server stores the strength and due date per concept and
// direction in concept_state; these rules move them.
//
// Review strength is not mastery: it only decides when a concept comes back.
// Mastery comes from evidence (mastery.ts).
//
// Rules (starting values, to be tuned with real data):
//   - Strength 0–5 uses the same six rests as deck study (10 min, 1, 3, 7, 16,
//     40 days), so existing card progress keeps its meaning (decision R7).
//   - An independent success lengthens the rest one step; a success with help
//     keeps it; a miss shortens it two steps. Never back to zero for one miss,
//     and nothing already learned is lost (Tarjeta 06 §6: forgetting is
//     information, not a penalty).
//   - Receptive rests lengthen faster than productive ones: productive rests
//     are shorter at the same strength.
//   - Answering before the rest is over is practice: logged, schedule unchanged.
import { BOX_INTERVAL_MINUTES, MAX_BOX } from "../scheduling";
import { ACTIVITY_TYPES, type EvidenceEvent } from "./mastery";
import type { Direction } from "./types";

export const MAX_STRENGTH = MAX_BOX;
/** Productive rests are this fraction of the receptive rest at the same strength. */
export const PRODUCTIVE_REST_FACTOR = 0.6;
/** Steps a miss takes off. */
export const MISS_STEPS = 2;

export interface Schedule {
  strength: number;
  dueAt: Date;
}

export function restMinutes(strength: number, direction: Direction): number {
  const base = BOX_INTERVAL_MINUTES[Math.min(Math.max(strength, 0), MAX_STRENGTH)];
  return direction === "productiva" ? Math.max(10, Math.round(base * PRODUCTIVE_REST_FACTOR)) : base;
}

/** Applies one attempt to a schedule. `current` is null the first time. */
export function nextSchedule(current: Schedule | null, event: EvidenceEvent, now: Date = event.createdAt): Schedule {
  const strength = current?.strength ?? 0;
  if (event.result === "visto") {
    // An exposure introduces the concept; it comes back soon, with no strength yet.
    return current ?? { strength: 0, dueAt: addMinutes(now, restMinutes(0, event.direction)) };
  }
  if (current && now < current.dueAt && event.result === "correcto") {
    return current; // practice before the rest is over: no promotion
  }
  let next = strength;
  if (event.result === "incorrecto") next = Math.max(0, strength - MISS_STEPS);
  else if (event.independent && ACTIVITY_TYPES[event.activityType]?.counts) next = Math.min(MAX_STRENGTH, strength + 1);
  // a success with help, or with a recognition activity, keeps the strength
  return { strength: next, dueAt: addMinutes(now, restMinutes(next, event.direction)) };
}

/**
 * Decision R7 (approved 25 Nov 2026): when a learner has no concept state yet
 * but has deck-study progress for the same card, that box is the starting
 * receptive review strength. It is read, never copied, and never counts as
 * mastery (Blueprint §4.5, §7.5).
 */
export function scheduleFromCardProgress(box: number, dueAt: Date): Schedule {
  return { strength: Math.min(Math.max(box, 0), MAX_STRENGTH), dueAt };
}

// ---------------------------------------------------------------------------
// Choosing what to review

export interface ReviewCandidate {
  conceptId: string;
  receptive: Schedule | null;
  productive: Schedule | null;
  /** Whether each direction is already mastered. */
  receptiveMastered: boolean;
  productiveMastered: boolean;
  /** Higher = more important: core, frequent, or needed by the next lesson. */
  importance: number;
  /** The activity type used last time, to vary it. */
  lastActivityType?: string;
  lastSeenAt?: Date;
  /** The objective only asks for understanding (many B2–C2 words, §7.3). */
  receptiveOnly?: boolean;
  /** Concepts this one is often confused with (VocabularyRelation "confusion"). */
  confusedWith?: string[];
  /**
   * Wrong answers on this concept in the recent past (Tarjeta 06 §5D, §8:
   * recurring errors). From REPEATED_ERRORS on, the concept may come back for
   * reinforcement before it is due, in a few reserved places.
   */
  recentErrors?: number;
  /**
   * A kind of mistake the learner keeps making on different words (an error
   * tag, e.g. ser-estar) that this concept's activities practise. The concept
   * may come back for reinforcement in the same reserved places.
   */
  pattern?: string;
}

/** Wrong answers in the recent window that make a concept worth reinforcing. */
export const REPEATED_ERRORS = 2;
/** A reinforcement item waits at least this long since it was last seen (no drilling). */
export const REINFORCE_GAP_MINUTES = 12 * 60;

export interface ReviewItem {
  conceptId: string;
  direction: Direction;
  /** Activity type to use, never the one used last time when there is a choice. */
  activityType: string;
  reason: "vencido" | "refuerzo" | "confusion" | "patron";
  /** For "patron": the error tag the item should practise. */
  pattern?: string;
}

export interface ReviewOptions {
  now: Date;
  /** Session size in items, from the learner's session length (Blueprint §8.5). */
  capacity: number;
  /** A concept seen this recently is not shown again (no repeats in one sitting). */
  minGapMinutes?: number;
}

/** Receptive activities to choose from, and productive ones, preferring use in context. */
const RECEPTIVE_ACTIVITIES = ["LG", "AU", "TM", "DI"];
const PRODUCTIVE_ACTIVITIES = ["OP", "EC", "TS", "DI"];

/**
 * Picks this session's review items. Never more than `capacity`; overdue
 * items are ranked, not stacked (no backlog after a break); the weaker
 * direction goes first; the activity type changes from last time; a concept
 * often confused with another brings that one along when it is due too.
 */
export function selectReview(candidates: ReviewCandidate[], options: ReviewOptions): ReviewItem[] {
  const { now, capacity } = options;
  const minGap = options.minGapMinutes ?? 30;
  const byId = new Map(candidates.map((c) => [c.conceptId, c]));

  const scored = candidates
    .filter((c) => !c.lastSeenAt || (now.getTime() - c.lastSeenAt.getTime()) / 60000 >= minGap)
    .map((c) => {
      const dir = weakerDue(c, now);
      if (!dir) return null;
      const schedule = dir === "receptiva" ? c.receptive : c.productive;
      // Risk: how far past due relative to the rest, capped, plus weakness.
      const rest = restMinutes(schedule?.strength ?? 0, dir);
      const overdue = schedule ? Math.min((now.getTime() - schedule.dueAt.getTime()) / 60000 / rest, 3) : 1;
      const weakness = 1 - (schedule?.strength ?? 0) / MAX_STRENGTH;
      // A concept with repeated recent errors is more at risk.
      // So is one that practises a kind of mistake the learner keeps making.
      const errors = (c.recentErrors ?? 0) >= REPEATED_ERRORS || c.pattern ? 1 : 0;
      return { c, dir, score: c.importance * 2 + overdue + weakness + errors };
    })
    .filter((x): x is { c: ReviewCandidate; dir: Direction; score: number } => x !== null)
    .sort((a, b) => b.score - a.score);

  // Reinforcement: concepts with repeated recent errors that aren't due yet,
  // and concepts that practise a kind of mistake the learner keeps making,
  // get a few reserved places (about a quarter of the session), so a mistake
  // brings a word back soon without ever turning review into a drill. Words
  // missed twice come first; then one item per repeated kind of mistake.
  const dueIds = new Set(scored.map((x) => x.c.conceptId));
  const slots = capacity >= 3 ? Math.max(1, Math.floor(capacity / 4)) : 0;
  const rested = (c: ReviewCandidate) =>
    !dueIds.has(c.conceptId) && (!c.lastSeenAt || (now.getTime() - c.lastSeenAt.getTime()) / 60000 >= Math.max(minGap, REINFORCE_GAP_MINUTES));
  const missed = candidates
    .filter((c) => (c.recentErrors ?? 0) >= REPEATED_ERRORS && rested(c))
    .sort((a, b) => (b.recentErrors ?? 0) - (a.recentErrors ?? 0) || b.importance - a.importance);
  const reinforce: { c: ReviewCandidate; pattern?: string }[] = missed.slice(0, slots).map((c) => ({ c }));
  const patternsUsed = new Set<string>();
  const byPattern = candidates
    .filter((c) => c.pattern && (c.recentErrors ?? 0) < REPEATED_ERRORS && rested(c))
    .sort((a, b) => (b.recentErrors ?? 0) - (a.recentErrors ?? 0) || b.importance - a.importance);
  for (const c of byPattern) {
    if (reinforce.length >= slots) break;
    if (patternsUsed.has(c.pattern!)) continue;
    patternsUsed.add(c.pattern!);
    reinforce.push({ c, pattern: c.pattern });
  }
  const dueCapacity = capacity - reinforce.length;

  const items: ReviewItem[] = [];
  const chosen = new Set<string>();
  for (const { c, pattern } of reinforce) {
    const dir = weakerDirection(c);
    items.push({
      conceptId: c.conceptId,
      direction: dir,
      activityType: pickActivity(dir, c.lastActivityType),
      ...(pattern ? { reason: "patron" as const, pattern } : { reason: "refuerzo" as const }),
    });
    chosen.add(c.conceptId);
  }
  for (const { c, dir } of scored) {
    if (items.length >= capacity || items.length - reinforce.length >= dueCapacity) break;
    if (chosen.has(c.conceptId)) continue;
    const repeated = (c.recentErrors ?? 0) >= REPEATED_ERRORS;
    items.push({
      conceptId: c.conceptId,
      direction: dir,
      activityType: pickActivity(dir, c.lastActivityType),
      ...(repeated ? { reason: "refuerzo" as const } : c.pattern ? { reason: "patron" as const, pattern: c.pattern } : { reason: "vencido" as const }),
    });
    chosen.add(c.conceptId);
    for (const other of c.confusedWith ?? []) {
      if (items.length >= capacity || chosen.has(other)) continue;
      const partner = byId.get(other);
      if (!partner) continue;
      const pdir = weakerDue(partner, now) ?? (partner.receptiveOnly ? "receptiva" : dir);
      items.push({ conceptId: other, direction: pdir, activityType: pickActivity(pdir, partner.lastActivityType), reason: "confusion" });
      chosen.add(other);
    }
  }
  return items;
}

/** For reinforcement: the weaker direction the learner has a schedule for. */
function weakerDirection(c: ReviewCandidate): Direction {
  if (c.receptiveOnly || !c.productive) return "receptiva";
  if (!c.receptive) return "productiva";
  return c.productive.strength <= c.receptive.strength ? "productiva" : "receptiva";
}

/** The direction to review now: the weaker one that is due, or null. */
function weakerDue(c: ReviewCandidate, now: Date): Direction | null {
  const due = (s: Schedule | null) => s !== null && s.dueAt <= now;
  const rDue = due(c.receptive);
  const pDue = !c.receptiveOnly && due(c.productive);
  if (rDue && pDue) return (c.productive?.strength ?? 0) <= (c.receptive?.strength ?? 0) ? "productiva" : "receptiva";
  if (pDue) return "productiva";
  if (rDue) return "receptiva";
  return null;
}

// ---------------------------------------------------------------------------
// Repeated mistakes (Tarjeta 06 §5D, §8)

/** Correct answers on this many different days after a mistake settle it. */
export const RESOLVE_DAYS = 2;

export interface Attempt {
  result: "correcto" | "incorrecto";
  /** The learner's local day, YYYY-MM-DD. */
  localDay: string;
}

/**
 * Mistakes still open, from attempts in time order: each miss adds one; right
 * answers on RESOLVE_DAYS different days after the latest miss settle them
 * all (the learner has shown it again, on another day). A later miss starts
 * a new count, so one slip after a fix is just information again.
 */
export function openMistakes(attempts: Attempt[]): number {
  let open = 0;
  let days = new Set<string>();
  for (const a of attempts) {
    if (a.result === "incorrecto") {
      open++;
      days = new Set();
    } else if (open > 0) {
      days.add(a.localDay);
      if (days.size >= RESOLVE_DAYS) open = 0;
    }
  }
  return open;
}

/**
 * Error tags that mark a wrong answer, not a kind of mistake worth working
 * back in: valid variants (never a mistake, Tarjeta 00), and tags too general
 * to say what went wrong.
 */
export const NOT_A_PATTERN = new Set(["variante", "variante-regional", "respuesta-incompleta", "ortografia-palabra", "copia-modelo"]);

export interface TaggedAttempt extends Attempt {
  /** On a miss: the error tag it got. */
  errorTag?: string | null;
  /** Tags the answered activity can catch (on a right answer, it practised them). */
  activityTags: readonly string[];
}

/**
 * Kinds of mistake the learner keeps making, across different words: tags
 * with at least REPEATED_ERRORS open misses. A right answer on an activity
 * that catches that mistake counts toward settling it, like openMistakes.
 */
export function repeatedPatterns(attempts: TaggedAttempt[]): Map<string, number> {
  const byTag = new Map<string, Attempt[]>();
  for (const a of attempts) {
    const tags = a.result === "incorrecto" ? (a.errorTag ? [a.errorTag] : []) : a.activityTags;
    for (const tag of tags) {
      if (NOT_A_PATTERN.has(tag)) continue;
      const list = byTag.get(tag) ?? [];
      list.push(a);
      byTag.set(tag, list);
    }
  }
  const out = new Map<string, number>();
  for (const [tag, list] of byTag) {
    const open = openMistakes(list);
    if (open >= REPEATED_ERRORS) out.set(tag, open);
  }
  return out;
}

function pickActivity(direction: Direction, last?: string): string {
  const list = direction === "receptiva" ? RECEPTIVE_ACTIVITIES : PRODUCTIVE_ACTIVITIES;
  return list.find((code) => code !== last) ?? list[0];
}

function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60000);
}
