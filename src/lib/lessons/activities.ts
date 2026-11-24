// What each kind of activity is for, and what it can and cannot prove.
// This is the game-design contract from the methodology (section 4): every
// game states its objective, the capacity it measures, its mechanic, its
// feedback and the evidence it produces. Scores from recognition activities
// are kept apart from production and never count as productive mastery.
import type { Capacity, StepType } from "./types";

export interface ActivityInfo {
  /** Learner-facing name, in Spanish. */
  name: string;
  /** What the learner does. */
  mechanic: string;
  /** The capacity it measures by default. */
  capacity: Capacity | null;
  /** What a correct answer shows. */
  evidence: string;
  /** How the learner hears back. */
  feedback: string;
  /** True when the activity is presented as a game. */
  game: boolean;
}

export const ACTIVITIES: Record<StepType, ActivityInfo> = {
  explain: {
    name: "Explicación",
    mechanic: "Read a short explanation with examples and listen to them.",
    capacity: null,
    evidence: "None: this step teaches.",
    feedback: "None.",
    game: false,
  },
  vocab: {
    name: "Palabras nuevas",
    mechanic: "Listen to and read new words and expressions in context.",
    capacity: null,
    evidence: "None: this step teaches.",
    feedback: "None.",
    game: false,
  },
  dialogue: {
    name: "Conversación",
    mechanic: "Listen to a natural conversation, with the translation available on demand.",
    capacity: null,
    evidence: "None: this step models real use.",
    feedback: "None.",
    game: false,
  },
  listen: {
    name: "Escucha",
    mechanic: "Hear Spanish without seeing it, then choose what it means or what fits.",
    capacity: "comprension",
    evidence: "Understands the spoken form.",
    feedback: "Right answer, the text that was spoken, and why.",
    game: true,
  },
  choose: {
    name: "Elige",
    mechanic: "Choose the right option.",
    capacity: "reconocimiento",
    evidence: "Recognises the right form or meaning. Not productive use.",
    feedback: "Right answer and why.",
    game: false,
  },
  build: {
    name: "Arma la frase",
    mechanic: "Tap word tiles in order to build the sentence; some tiles don't belong.",
    capacity: "construccion",
    evidence: "Can assemble the structure with the right word order and forms.",
    feedback: "Correct sentence, highlighted, and the rule behind it.",
    game: true,
  },
  fill: {
    name: "Completa",
    mechanic: "Type the missing word with no options to choose from.",
    capacity: "recuperacion",
    evidence: "Recalls and produces the form unaided.",
    feedback: "Accepted answer, accent reminder if needed, and why.",
    game: false,
  },
  order: {
    name: "Ordena",
    mechanic: "Put the lines of a conversation or the events of a story in order.",
    capacity: "comprension",
    evidence: "Understands how the exchange or story fits together.",
    feedback: "Correct order and what gives it away.",
    game: true,
  },
  match: {
    name: "Relaciona",
    mechanic: "Pair each expression with its situation, meaning or reply.",
    capacity: "comprension",
    evidence: "Connects language with the situations it is used in.",
    feedback: "Each pair is confirmed or corrected as you go.",
    game: true,
  },
  fix: {
    name: "Corrige",
    mechanic: "Find the mistake and type the corrected sentence.",
    capacity: "recuperacion",
    evidence: "Notices the error and produces the correct form.",
    feedback: "Corrected sentence and what was wrong.",
    game: true,
  },
  transform: {
    name: "Transforma",
    mechanic: "Rewrite a sentence following an instruction.",
    capacity: "aplicacion",
    evidence: "Can apply the rule to a sentence they haven't seen.",
    feedback: "Accepted versions and the rule applied.",
    game: false,
  },
  speak: {
    name: "Pronuncia",
    mechanic: "Say it out loud; the browser listens where it can, otherwise you compare with the model.",
    capacity: "comunicacion",
    evidence: "Produces the sounds clearly enough to be understood.",
    feedback: "What was heard, compared with the target, plus a pronunciation tip.",
    game: true,
  },
  scenario: {
    name: "Simulación",
    mechanic: "Play through a real situation, choosing what to say at each turn.",
    capacity: "aplicacion",
    evidence: "Chooses language that fits the situation, meaning and register.",
    feedback: "Each choice is judged: best, works, or misunderstanding, with why.",
    game: true,
  },
  write: {
    name: "Escribe",
    mechanic: "Write freely for a new situation, then check it against the task.",
    capacity: "comunicacion",
    evidence: "Self-checked independent written production.",
    feedback: "Model answers and a checklist of what the text should do.",
    game: false,
  },
};

/** Capacities that count as productive evidence. */
export const PRODUCTIVE: Capacity[] = ["recuperacion", "construccion", "aplicacion", "comunicacion"];

export const CAPACITY_LABELS: Record<Capacity, string> = {
  reconocimiento: "Reconocimiento",
  comprension: "Comprensión",
  recuperacion: "Recuperación",
  construccion: "Construcción",
  aplicacion: "Aplicación",
  comunicacion: "Comunicación",
};
