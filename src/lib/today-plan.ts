// The "Today" plan on Inicio: one button that builds the day's session from
// what already exists, in the order that helps memory most:
//   1. Repaso: typed review of what's due (practice.server.ts), when at least
//      two things are due. The round is the learner's usual size (5/8/12).
//   2. The next lesson (lessons.server.ts getNextLessonData), or part of it on
//      a short day. When today already brought the day's new words (Tarjeta 06
//      §11: 6/10/15), the lesson waits for tomorrow: never locked, just not
//      recommended.
//   3. Use it: a few lines in the Journal with the prompt of the unit the
//      learner is working in (standard and long sessions only).
//
// Welcome back (Blueprint §4.7; foundation blueprint §2.2 row 15): when the
// learner's last study day was WELCOME_BACK_DAYS or more ago, the day starts
// with a 2–3 minute gentle refresh of what they learned last instead of the
// usual review round, then the lesson they were on. The day stays light (no
// full review round, no Journal task) so coming back never feels like
// catching up. Nothing counts the days away and nothing says "forgotten":
// study days only pause (progress.server.ts).
//
// Nothing here is stored. The plan is worked out on each visit from data the
// app already keeps (review answers, finished lessons, new words met, Journal
// entries), so it follows the learner across devices and nothing piles up:
// a missed day simply gives a fresh plan. Days are the learner's own local
// days: the server sends timestamps and per-day counts, and the page picks
// its own today (dates.ts).
//
// Shared by the server and the pages: no content and no secrets here.
import { daysBetween, localDate } from "./dates";
import { sessionLengthInfo, type SessionLength } from "./session-length";

/** Fewer due items than this: no review step (the same line as the lesson warm-up). */
export const PLAN_MIN_DUE = 2;
/** A Journal prompt written this recently isn't suggested again (unless it was today). */
export const USE_IT_REPEAT_DAYS = 7;
/** Rough minutes for the "use it" step. */
export const USE_IT_MINUTES = 5;
/** A gap of this many days since the last study day starts the day with a gentle refresh (Blueprint §4.7: 14+ days). */
export const WELCOME_BACK_DAYS = 14;
/** Fewer refresh items than this: no refresh step, just the lesson. */
export const REFRESH_MIN_ITEMS = 2;
export { refreshSize } from "./session-length";

export interface PlanLesson {
  slug: string;
  title: string;
  objective: string;
  /** As the curriculum gives it, e.g. "8–10". */
  minutes: string;
  status: "nueva" | "en-curso" | "terminada";
  done: number;
  total: number;
  unitNumber: number;
  lessonNumber: number;
  lessonsInUnit: number;
  /** The learner has never finished a lesson. */
  brandNew: boolean;
}

export interface PlanPrompt {
  id: string;
  title: string;
  unitNumber: number;
}

export interface TodayFacts {
  sessionLength: SessionLength;
  /** The server's date when the facts were read, for the first render before the browser's own date is known. */
  serverToday: string;
  review: {
    /** Items due now that a round would bring back (capped at the round size). */
    due: number;
    /** Items a round would hold now, extra practice included. */
    available: number;
    /** Review answers per local day, last few days. */
    answeredByDay: Record<string, number>;
  };
  /** The one next lesson, or null when every lesson ready so far is finished. */
  lesson: PlanLesson | null;
  /** Lessons finished in the last two days, newest first (ISO timestamps). */
  lessonsCompleted: { slug: string; title: string; unitNumber: number; at: string }[];
  /** New words first met per local day, last few days. */
  newWordsByDay: Record<string, number>;
  /** Journal prompts the "use it" step may suggest, by unit number. */
  prompts: PlanPrompt[];
  /** Journal entries saved with a prompt in the last week (ISO timestamps). */
  journalSaved: { promptId: string; at: string }[];
  /** The learner's most recent study days (local dates, newest first, at most 3). */
  studyDays: string[];
  /** The welcome-back refresh, when the last study day may be WELCOME_BACK_DAYS or more ago; else null. */
  refresh: { items: number; lesson: { slug: string; title: string; unitNumber: number } | null } | null;
  /** Struggle help (Blueprint §4.6): a concept that keeps slipping and its short refresher; else null. */
  help?: {
    conceptName: string;
    conceptEs: boolean;
    focusName: string;
    focusEs: boolean;
    reteach: boolean;
    items: number;
    reviewedDays: string[];
  } | null;
}

export type StepState = "hecho" | "ahora" | "despues";

export type PlanStep =
  | { kind: "repaso"; state: StepState; items: number }
  | { kind: "retomar"; state: StepState; items: number; lessonTitle: string | null }
  | {
      kind: "ayuda";
      state: StepState;
      items: number;
      conceptName: string;
      conceptEs: boolean;
      focusName: string;
      focusEs: boolean;
      reteach: boolean;
    }
  | { kind: "leccion"; state: StepState; lesson: PlanLesson; partOnly: boolean }
  | { kind: "leccion-hecha"; state: "hecho"; title: string }
  | { kind: "usar"; state: StepState; prompt: PlanPrompt };

export interface TodayPlan {
  steps: PlanStep[];
  /** The step the button opens; null when the plan is done. */
  current: PlanStep | null;
  /** Today's new words already reached the day's amount: the lesson waits. */
  wordsResting: { count: number; lesson: PlanLesson } | null;
  /** Rough minutes left in the plan. */
  minutesLeft: number;
  /** The next lesson, for "feel like more?" once the plan is done. */
  nextLesson: PlanLesson | null;
  sessionLength: SessionLength;
  /** Coming back after WELCOME_BACK_DAYS or more: the day eases in. Null on any other day. */
  welcomeBack: { lastLessonTitle: string | null } | null;
}

/** Whether today follows a long enough break for the welcome-back day. */
export function isWelcomeBack(studyDays: string[], today: string): boolean {
  const previous = studyDays.find((d) => d < today);
  return !!previous && daysBetween(previous, today) >= WELCOME_BACK_DAYS;
}

/** The shortest the rest of a lesson is likely to take ("8–10" → 8 when new; less part-way through). */
export function lessonMinutesLeft(lesson: Pick<PlanLesson, "minutes" | "status" | "done" | "total">): number {
  const low = Number(/\d+/.exec(lesson.minutes)?.[0] ?? 0);
  if (lesson.status !== "en-curso" || lesson.total === 0) return low;
  return Math.max(1, Math.round((low * (lesson.total - lesson.done)) / lesson.total));
}

/** Rough minutes for a review round: about 40 seconds an item. */
export function reviewMinutes(items: number): number {
  return Math.max(1, Math.round((items * 2) / 3));
}

/**
 * The Journal prompt for "use it": the unit of a lesson finished today, or
 * else the unit the learner is in once they've finished a lesson of it, or
 * else the unit before. Prompts only use what their unit and earlier ones
 * teach, so this never asks for something not taught yet.
 */
function chooseUnit(facts: TodayFacts, finishedToday: TodayFacts["lessonsCompleted"][number] | undefined): number | null {
  if (finishedToday) return finishedToday.unitNumber;
  const lesson = facts.lesson;
  if (!lesson) return null;
  if (lesson.lessonNumber > 1) return lesson.unitNumber;
  return lesson.unitNumber > 1 ? lesson.unitNumber - 1 : null;
}

export function buildTodayPlan(facts: TodayFacts, today: string = localDate()): TodayPlan {
  const info = sessionLengthInfo(facts.sessionLength);
  const steps: PlanStep[] = [];
  const dayOf = (iso: string) => localDate(new Date(iso));

  const back = isWelcomeBack(facts.studyDays, today);
  const welcomeBack: TodayPlan["welcomeBack"] = back ? { lastLessonTitle: facts.refresh?.lesson?.title ?? null } : null;

  // 0. Struggle help: one short refresher when a concept keeps slipping
  // (Blueprint §4.6). Once a day at most: after review answers on it today,
  // it waits for another day. Not on the day back, which stays light.
  const help = facts.help;
  if (help && !back) {
    steps.push({
      kind: "ayuda",
      state: help.reviewedDays.includes(today) ? "hecho" : "ahora",
      items: help.items,
      conceptName: help.conceptName,
      conceptEs: help.conceptEs,
      focusName: help.focusName,
      focusEs: help.focusEs,
      reteach: help.reteach,
    });
  }

  // 1. Review, or after a long break the gentle refresh in its place.
  const reviewedToday = facts.review.answeredByDay[today] ?? 0;
  const roundDone = reviewedToday >= info.reviewItems;
  if (back) {
    const refresh = facts.refresh;
    if (refresh && refresh.items >= REFRESH_MIN_ITEMS) {
      steps.push({
        kind: "retomar",
        state: reviewedToday >= refresh.items ? "hecho" : "ahora",
        items: refresh.items,
        lessonTitle: refresh.lesson?.title ?? null,
      });
    }
  } else if (facts.review.due >= PLAN_MIN_DUE && !roundDone) {
    steps.push({ kind: "repaso", state: "ahora", items: Math.min(info.reviewItems, facts.review.available) });
  } else if (reviewedToday > 0) {
    steps.push({ kind: "repaso", state: "hecho", items: reviewedToday });
  }

  // 2. The lesson.
  const finishedToday = facts.lessonsCompleted.find((l) => dayOf(l.at) === today);
  const newWordsToday = facts.newWordsByDay[today] ?? 0;
  let wordsResting: TodayPlan["wordsResting"] = null;
  if (finishedToday) {
    steps.push({ kind: "leccion-hecha", state: "hecho", title: finishedToday.title });
  } else if (facts.lesson) {
    if (newWordsToday >= info.newWords && facts.lesson.status !== "en-curso") {
      // Enough new words for one day: let them settle. A lesson already
      // started is never held back (a lesson is never split).
      wordsResting = { count: newWordsToday, lesson: facts.lesson };
    } else {
      const reviewTime = steps
        .filter((s) => (s.kind === "repaso" || s.kind === "retomar" || s.kind === "ayuda") && s.state === "ahora")
        .reduce((sum, s) => sum + (s.kind === "repaso" || s.kind === "retomar" || s.kind === "ayuda" ? reviewMinutes(s.items) : 0), 0);
      const partOnly = info.minutes - reviewTime + 2 < lessonMinutesLeft(facts.lesson);
      steps.push({ kind: "leccion", state: "ahora", lesson: facts.lesson, partOnly });
    }
  }

  // 3. Use it (not on short days: those are for review and the lesson; not
  // on the day back either, which stays light).
  if (facts.sessionLength !== "corta" && !back) {
    const unit = chooseUnit(facts, finishedToday);
    const prompt = unit === null ? undefined : facts.prompts.find((p) => p.unitNumber === unit);
    if (prompt) {
      const saves = facts.journalSaved.filter((s) => s.promptId === prompt.id);
      const savedToday = saves.some((s) => dayOf(s.at) === today);
      const savedRecently = saves.length > 0;
      if (savedToday) steps.push({ kind: "usar", state: "hecho", prompt });
      else if (!savedRecently) steps.push({ kind: "usar", state: "ahora", prompt });
    }
  }

  // Only the first open step is "now"; the rest come after it.
  let current: PlanStep | null = null;
  for (const step of steps) {
    if (step.state === "hecho") continue;
    if (!current) current = step;
    else step.state = "despues";
  }

  let minutesLeft = 0;
  for (const step of steps) {
    if (step.state === "hecho") continue;
    if (step.kind === "repaso" || step.kind === "retomar" || step.kind === "ayuda") minutesLeft += reviewMinutes(step.items);
    else if (step.kind === "leccion")
      minutesLeft += step.partOnly ? Math.max(1, info.minutes - minutesLeft) : lessonMinutesLeft(step.lesson);
    else if (step.kind === "usar") minutesLeft += USE_IT_MINUTES;
  }

  return { steps, current, wordsResting, minutesLeft, nextLesson: facts.lesson, sessionLength: facts.sessionLength, welcomeBack };
}
