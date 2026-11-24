// The lesson format. Lessons are the core of Sobremesa: each one teaches
// something concrete, lets the learner practise it with less and less help,
// reinforces it with games, asks them to use it, and records evidence of what
// they can actually do. Flashcards are a separate, optional review tool.

export type Cefr = "Pre-A1" | "A1" | "A2" | "B1" | "B2" | "C1" | "C2";
/** A CEFR level, or the workplace track, which sits alongside B2–C1. */
export type Level = Cefr | "Profesional";

/** What an activity measures. Recognition never counts as productive mastery. */
export type Capacity =
  | "reconocimiento" // recognise the right form or meaning among options
  | "comprension" // understand a text, audio or situation
  | "recuperacion" // produce from memory, no options shown
  | "construccion" // assemble words into a correct structure
  | "aplicacion" // use it in a new context
  | "comunicacion"; // carry out a communicative task

export type LessonKind =
  | "pronunciacion"
  | "vocabulario"
  | "gramatica"
  | "situacion"
  | "comprension"
  | "conversacion";

export interface Example {
  es: string;
  en: string;
  note?: string;
}

export interface Table {
  caption: string;
  headers: string[];
  rows: string[][];
}

// ---------------------------------------------------------------------------
// Presentation steps: teach something. No score.

/** An explanation of a concept, with examples and an optional chart. */
export interface ExplainStep {
  type: "explain";
  title: string;
  body: string[];
  examples?: Example[];
  table?: Table;
  tip?: string;
}

/** New words or expressions, each with audio. */
export interface VocabStep {
  type: "vocab";
  title: string;
  intro?: string;
  items: { es: string; en: string; say?: string; note?: string }[];
}

/** A short conversation to listen to and read. */
export interface DialogueStep {
  type: "dialogue";
  title: string;
  context: string;
  lines: { speaker: string; es: string; en: string }[];
  /** Hide the English until the learner asks for it. */
  hideTranslation?: boolean;
}

// ---------------------------------------------------------------------------
// Practice, games and challenges: each produces evidence.

interface Scored {
  /** Override the activity's default capacity when this item measures something else. */
  capacity?: Capacity;
  /** Shown after answering: why the answer is right. */
  explanation: string;
}

/** Hear Spanish, pick what it means or what fits. */
export interface ListenStep extends Scored {
  type: "listen";
  prompt: string;
  audio: string;
  options: string[];
  answer: number;
}

/** Choose the right option. Recognition or comprehension only. */
export interface ChooseStep extends Scored {
  type: "choose";
  prompt: string;
  /** Optional Spanish text the question is about (a sign, a message, a sentence). */
  context?: string;
  options: string[];
  answer: number;
}

/** Build a Spanish sentence by tapping word tiles in order. */
export interface BuildStep extends Scored {
  type: "build";
  /** What to say, usually in English or as a situation. */
  prompt: string;
  /** The target sentence; its words become the tiles. */
  answer: string;
  /** Extra tiles that don't belong. */
  distractors?: string[];
  /** Other word orders that are also correct. */
  alternatives?: string[];
}

/** Type the missing word(s) in a sentence. No options shown. */
export interface FillStep extends Scored {
  type: "fill";
  prompt: string;
  /** Sentence with a single "___" where the answer goes. */
  sentence: string;
  /** Accepted answers for the blank. */
  answers: string[];
  hint?: string;
  /** English meaning of the full sentence. */
  translation?: string;
}

/** Put the lines of a conversation or the steps of a story in order. */
export interface OrderStep extends Scored {
  type: "order";
  prompt: string;
  /** In the correct order; shuffled for the learner. */
  items: string[];
}

/** Match each expression with its situation, meaning or reply. */
export interface MatchStep extends Scored {
  type: "match";
  prompt: string;
  pairs: { left: string; right: string }[];
}

/** Find and correct the mistake by typing the corrected sentence. */
export interface FixStep extends Scored {
  type: "fix";
  prompt: string;
  sentence: string;
  answers: string[];
  hint?: string;
}

/** Rewrite a sentence following an instruction (to the past, negative, usted…). */
export interface TransformStep extends Scored {
  type: "transform";
  prompt: string;
  source: string;
  answers: string[];
  hint?: string;
}

/** Say it out loud; checked with speech recognition where the browser allows. */
export interface SpeakStep {
  type: "speak";
  prompt: string;
  text: string;
  say: string;
  tip: string;
}

/**
 * A simulated situation: the other person speaks, the learner decides how to
 * respond. Each option is judged for meaning and register, not just form.
 */
export interface ScenarioStep {
  type: "scenario";
  title: string;
  setting: string;
  goal: string;
  turns: {
    speaker: string;
    line: string;
    lineEn: string;
    options: { text: string; verdict: "best" | "ok" | "wrong"; feedback: string }[];
  }[];
}

/**
 * Open writing for a new situation. The learner writes freely, then checks
 * their text against the task's requirements and model answers.
 */
export interface WriteStep {
  type: "write";
  prompt: string;
  situation: string;
  requirements: string[];
  modelAnswers: string[];
  minWords: number;
}

export type PresentStep = ExplainStep | VocabStep | DialogueStep;
export type ActivityStep =
  | ListenStep
  | ChooseStep
  | BuildStep
  | FillStep
  | OrderStep
  | MatchStep
  | FixStep
  | TransformStep
  | SpeakStep
  | ScenarioStep
  | WriteStep;
export type Step = PresentStep | ActivityStep;
export type StepType = Step["type"];

/** The stage of learning a step belongs to (section 1 of the methodology). */
export type Stage = "presentacion" | "practica" | "juego" | "aplicacion" | "evaluacion";

export interface LessonSection {
  stage: Stage;
  title: string;
  steps: Step[];
}

export interface Lesson {
  slug: string;
  unit: string;
  title: string;
  english: string;
  level: Level;
  kind: LessonKind;
  minutes: number;
  /** What the learner will be able to do, in one sentence. */
  objective: string;
  /** "I can…" statements this lesson provides evidence for. */
  canDo: string[];
  /** Lesson slugs this builds on. */
  prerequisites: string[];
  newConcepts: string[];
  /** How this connects to earlier and later lessons. */
  connections: string;
  sections: LessonSection[];
}

export interface Unit {
  slug: string;
  level: Level;
  title: string;
  english: string;
  summary: string;
  lessons: string[];
}
