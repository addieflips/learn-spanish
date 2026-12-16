// Lesson content types (Tarjeta 05 §1.4; Blueprint §5). Content lives in
// src/lib/curriculum/units/*.ts and is imported only by server code: answers
// never reach the browser. Pages receive a PublicLesson (see lessons.server.ts).
//
// Text fields use a small markup: *text* marks Spanish, shown in italics and
// tagged lang="es" for screen readers.
import type { PublicClip } from "~/lib/audio/manifest";
import type { Direction, Skill } from "~/lib/vocabulary/types";
import type { PathLevelId } from "./levels";
import type { SpeakCriterionId } from "~/lib/pronunciation/criteria";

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

/** The step names in the Spanish interface. */
export const STEP_NAMES_ES: Record<LessonStep, string> = {
  1: "Presentación",
  2: "Comprensión",
  3: "Reconocimiento",
  4: "Práctica guiada",
  5: "Por tu cuenta",
  6: "Úsalo",
  7: "Cierre",
};

// ---------------------------------------------------------------------------
// Explanation blocks

export type Block =
  | { kind: "text"; text: string }
  | { kind: "note"; text: string }
  /** Spanish examples, each with an optional English gloss. */
  | { kind: "examples"; items: { es: string; en?: string }[] }
  /** Letters with their names, as a grid. `highlight` letters are marked. */
  | {
      kind: "letters";
      letters: {
        upper: string;
        lower: string;
        names?: string[];
        say?: string;
        /** Added by the server for the page: a reviewed clip of each name (same order as names), or null. */
        clips?: (PublicClip | null)[];
      }[];
      highlight?: string[];
    }
  /** A painted sign (café, street, menu, clinic list): real text drawn in type. */
  | { kind: "sign"; style: "cafe" | "street" | "menu" | "clinic"; lines: string[]; caption: string; highlight?: string }
  /** A short dialogue. */
  | { kind: "dialogue"; lines: { who: string; es: string; en?: string }[] };

// ---------------------------------------------------------------------------
// Activities

export interface ListenVersion {
  /** Exactly what the voice says, in Spanish. Changing it makes its audio stale. */
  text: string;
  /** The prompt for the listening version. */
  prompt: string;
  /** Keep showing the cue while listening (only when the cue doesn't say what is heard). */
  keepCue?: boolean;
  /** A note for the voice and the reviewer (how it should sound). */
  note?: string;
}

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
  /** "say": the cue is a pronunciation guide («KEH-soh»), not Spanish text. */
  cueKind?: "say";
  /** Painted sign or dialogue shown with the question. */
  scene?: Block;
  /** Shown after answering: why the answer is what it is. */
  explanation: string;
  /**
   * The curriculum's listening version of this activity (e.g. dictation).
   * It is served only when a reviewed clip of `text` exists in the audio
   * manifest (content/audio/manifest.json); it is then recorded as dictation
   * (DI, skill Au). Otherwise, or when the learner chooses to read instead,
   * the activity is shown and recorded as its written version above.
   * Never browser speech (Tarjeta 02 §9).
   */
  listen?: ListenVersion;
  /**
   * Spanish text whose reviewed clip is offered AFTER answering ("now listen
   * to the model"): read first, then compare (Tarjeta 07 §2 U9 steps 9–10).
   * Never before the answer. No clip, no button.
   */
  modelAfter?: string;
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
  /** "syllables": the options are the syllables of one word, shown together; tap the strong one. */
  layout?: "syllables";
}

export interface TypeActivity extends Graded {
  kind: "type";
  /** Accepted answers. Accents and ñ always matter (Pre-A1 spelling is the objective). */
  answers: string[];
  /** Capitals matter (capital-letter lessons). Otherwise case is ignored. */
  caseSensitive?: boolean;
  /** Final . and ! are part of the answer (punctuation lessons). Otherwise they're ignored. */
  keepPunctuation?: boolean;
  /**
   * For answers with the learner's own words (their name): a regular
   * expression the tidied answer must match. answers[0] is then an example.
   */
  pattern?: string;
  /** A model shown to copy: the answer then counts as guided practice. */
  model?: string;
  /** An optional hint; using it records the answer as answered with help. */
  hint?: string;
  /** Feedback for particular wrong answers (compared like answers). */
  wrong?: { answer: string; feedback: string; tag?: string }[];
  /**
   * Answers that count as correct but get a note: a valid regional variant
   * (*tomate*, *banana*), or a slip the curriculum tags without taking the
   * word's evidence away (a wrong *el/la* before Unit 8, a missing accent mark
   * in written recall, M5). Compared like answers.
   */
  accepted?: { answer: string; feedback: string; tag?: string }[];
  placeholder?: string;
  /** A short text (a first Journal text, a longer message): a text box, up to 3,000 characters (CB2-7). */
  long?: boolean;
  /** With long: a longer limit for this activity, up to 8,000 characters (C1 stories and essays, CC1-7; the C2 chronicle, CC2-7). */
  maxChars?: number;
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

/**
 * Split a word into syllables by tapping between letters (Tarjeta 07 §4 D),
 * and optionally tap the strong syllable (§4 E). Graded by rule
 * (src/lib/pronunciation/syllables.ts) unless `answer` declares the split.
 */
export interface SyllablesActivity extends Graded {
  kind: "syllables";
  word: string;
  answer?: string[];
  markStress?: boolean;
}

/**
 * Same or different? (Tarjeta 07 §4 B). Two clips: served only when both are
 * reviewed. The pair must be a Mexican minimal pair (pairs.ts) or one word
 * twice; never homophones. Practice (OM).
 */
export interface DiscriminateActivity extends Graded {
  kind: "discriminate";
  pair: [string, string];
  same: boolean;
}

/**
 * Say it out loud, optionally record yourself (kept on the device), then
 * check concrete criteria (Tarjeta 07 §4 H, §6, §10). Spoken: never counts
 * toward mastery until a voice check is validated (M6).
 */
export interface SpeakActivity extends Graded {
  kind: "speak";
  text: string;
  /** A pronunciation guide (say rules). */
  guide?: string;
  /** 1–3 criteria from SPEAK_CRITERIA. */
  criteria: SpeakCriterionId[];
  /**
   * Say it from memory (DV): the prompt gives the situation, and the Spanish
   * text stays hidden until the learner has said it, then shows as the model.
   */
  recall?: boolean;
}

export interface WrapupActivity extends ActivityBase {
  kind: "wrapup";
  learned: string[];
  comesBack: string[];
}

export type GradedActivity =
  | ChoiceActivity
  | TypeActivity
  | OrderActivity
  | SpellActivity
  | FormActivity
  | SyllablesActivity
  | DiscriminateActivity
  | SpeakActivity;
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
  /** Shown on the unit page, e.g. which lessons wait for recorded audio. */
  note?: string;
  lessons: Lesson[];
}

export function isGraded(activity: Activity): activity is GradedActivity {
  return activity.kind !== "explain" && activity.kind !== "wrapup";
}
