// Lesson content types (Tarjeta 05 §1.4; Blueprint §5). Content lives in
// src/lib/curriculum/units/*.ts and is imported only by server code: answers
// never reach the browser. Pages receive a PublicLesson (see lessons.server.ts).
//
// Text fields use a small markup: *text* marks Spanish, shown in italics and
// tagged lang="es" for screen readers.
import type { Direction, Skill } from "~/lib/vocabulary/types";
import type { PathLevelId } from "./levels";

export type ConceptKind = "lexico" | "gramatica" | "sonido" | "pragmatica";

/** A non-vocabulary concept from the curriculum (codes from Tarjeta 04 and Tarjeta 05 §7). */
export interface CurriculumConcept {
  id: string;
  kind: ConceptKind;
  name: string;
}

/** Blueprint §5.2 lesson steps. 0 (warm-up) arrives with review (item 16). */
export type LessonStep = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const STEP_NAMES: Record<LessonStep, string> = {
  1: "Introduce",
  2: "Understand",
  3: "Recognise",
  4: "Guided practice",
  5: "On your own",
  6: "Use it",
  7: "Wrap-up",
};

// ---------------------------------------------------------------------------
// Explanation blocks

export type Block =
  | { kind: "text"; text: string }
  | { kind: "note"; text: string }
  /** Spanish examples, each with an optional English gloss. */
  | { kind: "examples"; items: { es: string; en?: string }[] }
  /** Letters with their names, as a grid. `highlight` letters are marked. */
  | { kind: "letters"; letters: { upper: string; lower: string; names?: string[]; say?: string }[]; highlight?: string[] }
  /** A painted sign (café, street, menu, clinic list): real text drawn in type. */
  | { kind: "sign"; style: "cafe" | "street" | "menu" | "clinic"; lines: string[]; caption: string; highlight?: string }
  /** A short dialogue. */
  | { kind: "dialogue"; lines: { who: string; es: string; en?: string }[] };

// ---------------------------------------------------------------------------
// Activities

interface ActivityBase {
  /** Permanent id: never rename (saved progress and evidence point to it). */
  id: string;
  step: LessonStep;
}

/** An activity that is answered and recorded as one evidence event. */
interface Graded extends ActivityBase {
  /** Activity code (Tarjeta 04 §1.4), checked against ACTIVITY_TYPES. */
  activityType: string;
  concept: string;
  direction: Direction;
  skill?: Skill;
  prompt: string;
  /** Big text shown under the prompt (a letter, a spelled name). */
  cue?: string;
  /** Painted sign or dialogue shown with the question. */
  scene?: Block;
  /** Shown after answering: why the answer is what it is. */
  explanation: string;
  /**
   * The activity is a listening activity in the curriculum (e.g. dictation),
   * shown in writing until recorded audio exists (D1: never browser speech).
   */
  audioPlanned?: boolean;
}

export interface ExplainActivity extends ActivityBase {
  kind: "explain";
  title: string;
  blocks: Block[];
  /** Concepts this explanation introduces: recorded as exposure (EX, «visto»). */
  concepts: string[];
}

export interface ChoiceActivity extends Graded {
  kind: "choice";
  options: string[];
  /** Index into options. */
  answer: number;
  /** Feedback for particular wrong options, with an error tag for review. */
  wrong?: Record<number, { feedback: string; tag?: string }>;
}

export interface TypeActivity extends Graded {
  kind: "type";
  /** Accepted answers. Accents and ñ always matter (Pre-A1 spelling is the objective). */
  answers: string[];
  /** Capitals matter (capital-letter lessons). Otherwise case is ignored. */
  caseSensitive?: boolean;
  /** A model shown to copy: the answer then counts as guided practice. */
  model?: string;
  /** An optional hint; using it records the answer as answered with help. */
  hint?: string;
  /** Feedback for particular wrong answers (compared like answers). */
  wrong?: { answer: string; feedback: string; tag?: string }[];
  placeholder?: string;
}

/** Put items in order by tapping them (guided: the items are given). */
export interface OrderActivity extends Graded {
  kind: "order";
  /** In the right order. The page receives them shuffled. */
  items: string[];
}

/**
 * Spell a word with Spanish letter names. With no target, the learner spells
 * their own name: they type it, then spell it, and the two must match.
 */
export interface SpellActivity extends Graded {
  kind: "spell";
  target?: string;
}

/** Fill a short form with one's own words, checked by a rule (e.g. capitals). */
export interface FormActivity extends Graded {
  kind: "form";
  fields: { id: string; label: string; placeholder?: string }[];
  rule: "capitalized";
}

export interface WrapupActivity extends ActivityBase {
  kind: "wrapup";
  learned: string[];
  comesBack: string[];
}

export type GradedActivity = ChoiceActivity | TypeActivity | OrderActivity | SpellActivity | FormActivity;
export type Activity = ExplainActivity | GradedActivity | WrapupActivity;

export interface Lesson {
  /** Curriculum id, e.g. U01.L01. */
  id: string;
  /** URL slug, e.g. u01-l01. */
  slug: string;
  title: string;
  /** Profile (Tarjeta 03 §2.2): SL, PE, CP… */
  profile: string;
  minutes: string;
  objective: string;
  /** Bump when activities change in a way that should restart saved positions. */
  version: string;
  /** Lessons to finish first (shown as a gentle note, never a lock: M2). */
  after?: string[];
  /** Days to wait after the previous lesson (unit checks). */
  spacedDays?: number;
  activities: Activity[];
}

export interface Unit {
  id: string;
  slug: string;
  number: number;
  /** The level this unit belongs to on Tu camino. */
  level: PathLevelId;
  course: string;
  title: string;
  english: string;
  purpose: string;
  lessons: Lesson[];
}

export function isGraded(activity: Activity): activity is GradedActivity {
  return activity.kind !== "explain" && activity.kind !== "wrapup";
}
