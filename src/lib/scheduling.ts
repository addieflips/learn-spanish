// Review-strength rules for deck study. Pure functions with no database or
// browser code, so they can be shared by the server, the pages and the tests.
//
// The *box* is a card's review strength: it decides when the card comes back
// (Leitner-style spacing, box 0 rests 10 minutes, box 5 rests 40 days).
//
// Review strength is NOT mastery. Under the approved blueprint (section 7),
// mastery needs independent typed, spoken or written evidence across
// different days and activity types, which deck study cannot provide:
// multiple choice and self-graded flashcards never count toward mastery.
// Mastery will come from the evidence model and lessons (Phase 1, item 11).
//
// So that review strength is honest too:
//   - multiple choice can lift a card only to RECOGNITION_MAX_BOX;
//   - answering a card before it is due (re-running a session, an extra
//     pass) is practice and never moves it up;
//   - the top box needs successful recall on several different days.
// A miss always counts: forgetting is real evidence wherever it shows up, and
// sending the card back to box 0 brings it back soon so it can be relearned.

export const BOX_INTERVAL_MINUTES = [10, 1440, 4320, 10080, 23040, 57600] as const;
// Names for review strength. The top box used to be "Dominado" (mastered);
// it is now "Arraigado" (rooted), because deck study alone is not mastery.
export const BOX_NAMES = ["Nuevo", "Frágil", "Asentado", "Familiar", "Sólido", "Arraigado"] as const;
export const MAX_BOX = BOX_INTERVAL_MINUTES.length - 1;
export const TOP_BOX = MAX_BOX;
export const SESSION_SIZE = 12;

/** Highest box multiple choice alone can lift a card to ("Asentado", 3-day rest). */
export const RECOGNITION_MAX_BOX = 2;
/** Different days of successful scheduled recall needed to reach the top box. */
export const STRONG_MIN_RECALL_DAYS = 3;

export type Rating = "again" | "good" | "easy";
export type StudyMode = "flip" | "choice";

/**
 * What kind of evidence an answer gives. "recall" is self-graded flashcard
 * recall: it can build full review strength but, being self-graded, never
 * counts as mastery evidence. "recognition" is picking from options.
 */
export type Evidence = "recall" | "recognition";

export function evidenceFor(mode: StudyMode): Evidence {
  return mode === "flip" ? "recall" : "recognition";
}

/**
 * Box a card moves to after a rating, before any evidence rules: missed → 0,
 * good → up one, easy → up two. "Easy" never jumps straight into the top box;
 * that last step is always a single, deliberate one.
 */
export function nextBox(box: number, rating: Rating): number {
  if (rating === "again") return 0;
  if (rating === "good") return Math.min(box + 1, MAX_BOX);
  if (box >= MAX_BOX - 1) return MAX_BOX;
  return Math.min(box + 2, MAX_BOX - 1);
}

export interface ReviewInput {
  /** Current box, or null for a card the learner has never answered. */
  box: number | null;
  /** True when the card's rest period is over (always true for a new card). */
  isDue: boolean;
  /** Distinct days with a successful scheduled recall so far. */
  recallDays: number;
  /** Whether this answer is on a day that has not yet counted as a recall day. */
  isNewRecallDay: boolean;
  rating: Rating;
  mode: StudyMode;
}

export interface ReviewOutcome {
  box: number;
  /** False for practice: the answer is logged but the schedule is unchanged. */
  counted: boolean;
  /** Recall days after this answer. */
  recallDays: number;
  /** Minutes until the card is due again, or null to leave its due time alone. */
  restMinutes: number | null;
}

/** Apply one answer to a card's review strength and schedule. */
export function scheduleReview(input: ReviewInput): ReviewOutcome {
  const current = input.box ?? 0;

  if (input.rating === "again") {
    return { box: 0, counted: true, recallDays: input.recallDays, restMinutes: intervalMinutes(0) };
  }

  // Answering before the rest period is over is practice: logged, never promoted.
  if (input.box !== null && !input.isDue) {
    return { box: current, counted: false, recallDays: input.recallDays, restMinutes: null };
  }

  const evidence = evidenceFor(input.mode);
  const recallDays = evidence === "recall" && input.isNewRecallDay ? input.recallDays + 1 : input.recallDays;

  let box = nextBox(current, input.rating);
  if (evidence === "recognition") {
    // Recognition can build familiarity, but never past RECOGNITION_MAX_BOX,
    // and it never pulls down a card that recall already lifted higher.
    box = Math.max(current, Math.min(box, RECOGNITION_MAX_BOX));
  }
  if (box >= TOP_BOX && recallDays < STRONG_MIN_RECALL_DAYS) {
    // Not enough separate days of recall yet: hold just below the top.
    box = TOP_BOX - 1;
  }
  return { box, counted: true, recallDays, restMinutes: intervalMinutes(box) };
}

/** Top review strength: the top box *and* enough separate days of recall. */
export function isStrong(box: number, recallDays: number): boolean {
  return box >= TOP_BOX && recallDays >= STRONG_MIN_RECALL_DAYS;
}

/**
 * The review-strength stage shown to the learner. Matches the box, except
 * that a card in the top box without enough days of recall (possible for
 * progress saved before these rules, e.g. by re-running one session) shows
 * as "Sólido" until it earns the top stage.
 */
export function stageFor(box: number, recallDays: number): number {
  const clamped = Math.min(Math.max(box, 0), MAX_BOX);
  if (clamped >= TOP_BOX && !isStrong(clamped, recallDays)) return TOP_BOX - 1;
  return clamped;
}

export function intervalMinutes(box: number): number {
  return BOX_INTERVAL_MINUTES[Math.min(Math.max(box, 0), MAX_BOX)];
}

/** Human-readable rest period for a box, e.g. "10 min", "1 day", "1 week". */
export function restLabel(box: number): string {
  const minutes = intervalMinutes(box);
  if (minutes < 60) return `${minutes} min`;
  const days = Math.round(minutes / 1440);
  return days === 1 ? "1 day" : days === 7 ? "1 week" : `${days} days`;
}

export function boxName(box: number): string {
  return BOX_NAMES[Math.min(Math.max(box, 0), MAX_BOX)];
}
