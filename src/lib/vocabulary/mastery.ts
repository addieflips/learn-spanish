// Mastery of a concept, computed from evidence (Blueprint §7; Tarjeta 02 §13;
// Tarjeta 06 §4). Pure functions: no database, no browser. The server stores
// every attempt as an evidence event and keeps a concept_state row that can be
// recomputed from the events at any time with these functions.
//
// Receptive and productive mastery are separate (Blueprint §7.2). For each,
// a concept is mastered when the learner has (Blueprint §7.3, starting
// values approved with the blueprint):
//   1. at least three independent successes of that kind,
//   2. on at least three different days spanning at least seven days,
//   3. from at least two different activity types,
//   4. and the most recent counting attempt of that kind was a success.
// For vocabulary, the successes must also come from different contexts, not
// the same sentence again (Tarjeta 03 §3.17): when activities record an
// activity id, at least two different ones are needed.
// Never counts: multiple choice, matching, picture choice, anything answered
// with help, self-graded flashcards, an immediate repeat in the same sitting.
// Spoken evidence is practice until speech checking is validated (M6).
import type { Direction, Skill } from "./types";

// ---------------------------------------------------------------------------
// Activity catalogue (codes from Tarjeta 04 §1.4)

/** Tarjeta 06 §5: the families of vocabulary activities. */
export type ActivityFamily =
  | "descubrimiento"
  | "reconocimiento"
  | "comprension-auditiva"
  | "ortografia"
  | "recuerdo-activo"
  | "clasificacion"
  | "uso-contextual";

export interface ActivityType {
  code: string;
  name: string;
  family: ActivityFamily;
  /** Which kind of knowledge a success shows. */
  directions: Direction[];
  /** Whether an independent success can count toward mastery. */
  counts: boolean;
  /** Spoken: counts only once speech checking is validated (M6). */
  spoken?: boolean;
  /** Blueprint stage a success shows (§4.2): 1 introduction … 6 application. */
  stage: 1 | 2 | 3 | 4 | 5 | 6;
}

export const ACTIVITY_TYPES: Record<string, ActivityType> = {
  EX: { code: "EX", name: "Explicación con ejemplos", family: "descubrimiento", directions: ["receptiva"], counts: false, stage: 1 },
  CC: { code: "CC", name: "Comprobación de comprensión", family: "descubrimiento", directions: ["receptiva"], counts: false, stage: 2 },
  OM: { code: "OM", name: "Elegir, emparejar, elegir imagen", family: "reconocimiento", directions: ["receptiva"], counts: false, stage: 3 },
  CL: { code: "CL", name: "Clasificar", family: "clasificacion", directions: ["receptiva"], counts: false, stage: 3 },
  GU: { code: "GU", name: "Con ayuda (banco de palabras, fichas, repetir)", family: "recuerdo-activo", directions: ["productiva"], counts: false, stage: 4 },
  TM: { code: "TM", name: "Escribir el significado", family: "recuerdo-activo", directions: ["receptiva"], counts: true, stage: 5 },
  TS: { code: "TS", name: "Escribir en español sin opciones", family: "recuerdo-activo", directions: ["productiva"], counts: true, stage: 5 },
  DI: { code: "DI", name: "Dictado", family: "ortografia", directions: ["receptiva", "productiva"], counts: true, stage: 5 },
  DV: { code: "DV", name: "Decirlo", family: "recuerdo-activo", directions: ["productiva"], counts: true, spoken: true, stage: 5 },
  LV: { code: "LV", name: "Leer en voz alta", family: "comprension-auditiva", directions: ["productiva"], counts: true, spoken: true, stage: 5 },
  AU: { code: "AU", name: "Escucha con preguntas abiertas", family: "comprension-auditiva", directions: ["receptiva"], counts: true, stage: 6 },
  LG: { code: "LG", name: "Lectura con preguntas abiertas", family: "uso-contextual", directions: ["receptiva"], counts: true, stage: 6 },
  OP: { code: "OP", name: "Oración propia", family: "uso-contextual", directions: ["productiva"], counts: true, stage: 6 },
  // A scenario turn shows both: understanding the other side and producing one's own turn (Blueprint §7.2).
  EC: { code: "EC", name: "Turno de escenario", family: "uso-contextual", directions: ["receptiva", "productiva"], counts: true, stage: 6 },
  JO: { code: "JO", name: "Entrada de Journal", family: "uso-contextual", directions: ["productiva"], counts: true, stage: 6 },
};

// ---------------------------------------------------------------------------
// Evidence

export type EvidenceResult = "correcto" | "incorrecto" | "visto";

/** One attempt (or one exposure) on one concept, in one direction. */
export interface EvidenceEvent {
  conceptId: string;
  direction: Direction;
  activityType: string;
  result: EvidenceResult;
  /** False when any help was used (hint, word bank, replayed slow audio as a crutch). */
  independent: boolean;
  skill?: Skill;
  errorTag?: string;
  /** Milliseconds from prompt to answer, when measured. */
  responseMs?: number;
  /** 1–3, only when the learner chose to say how sure they were. */
  confidence?: number;
  lessonId?: string;
  activityId?: string;
  /** The learner's local date, YYYY-MM-DD. */
  localDay: string;
  createdAt: Date;
}

/** An answer this soon after the previous attempt is an immediate repeat. */
export const IMMEDIATE_REPEAT_MINUTES = 10;

export const MASTERY_RULE = {
  minSuccesses: 3,
  minDays: 3,
  minSpanDays: 7,
  minActivityTypes: 2,
  /** Different contexts (activity ids), when recorded (Tarjeta 03 §3.17). */
  minContexts: 2,
  /** After a lapse (§7.4): successes on different days needed to show it again. */
  relearnSuccesses: 2,
  /** A success at least this long after the previous attempt is retention evidence (§8.6). */
  retentionGapDays: 14,
} as const;

export interface Options {
  /** Speech checking validated (M6, Phase 3 item 27). Until then spoken evidence is practice. */
  voiceValidated?: boolean;
}

/** Whether an event can count toward mastery in its direction. */
export function countsForMastery(event: EvidenceEvent, previous: EvidenceEvent | undefined, options: Options = {}): boolean {
  const type = ACTIVITY_TYPES[event.activityType];
  if (!type || !type.counts) return false;
  if (!type.directions.includes(event.direction)) return false;
  if (type.spoken && !options.voiceValidated) return false;
  if (!event.independent || event.result === "visto") return false;
  if (previous && minutesBetween(previous.createdAt, event.createdAt) < IMMEDIATE_REPEAT_MINUTES) return false;
  return true;
}

// ---------------------------------------------------------------------------
// State

/**
 * Tarjeta 06 §4C states, per direction. They map onto the blueprint stages
 * (§4.2) and onto the four labels the learner sees (§7.5): see VISIBLE_LABEL.
 */
export type LearningState =
  | "no-introducida"
  | "introducida"
  | "en-desarrollo"
  | "comprendida"
  | "en-consolidacion"
  | "dominio-receptivo"
  | "dominio-productivo";

export interface DirectionState {
  direction: Direction;
  state: LearningState;
  /** Blueprint stage 0 (never seen) to 7 (mastery demonstrated). */
  stage: number;
  mastered: boolean;
  masteredAt: Date | null;
  /** Mastered once, then failed independently: shown again as «Practicando» (§7.4). */
  needsReinforcement: boolean;
  /** Independent success after a long gap (§8.6). */
  retained: boolean;
  exposures: number;
  attempts: number;
  correct: number;
  incorrect: number;
  countingSuccesses: number;
  successDays: number;
  firstSeenAt: Date | null;
  lastSeenAt: Date | null;
  /** Median response time of independent correct answers, in ms. */
  typicalResponseMs: number | null;
  /** Error tags seen at least twice, most frequent first. */
  recurringErrors: string[];
}

/** What the learner sees (Blueprint §7.5). No raw numbers. */
export type VisibleLabel = "Nuevo" | "Practicando" | "Lo entiendo" | "Lo uso";

/**
 * Computes one direction's state from its events (oldest first). Events of
 * the other direction are ignored.
 */
export function directionState(events: EvidenceEvent[], direction: Direction, options: Options = {}): DirectionState {
  const own = events
    .filter((e) => e.direction === direction)
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  const base: DirectionState = {
    direction,
    state: "no-introducida",
    stage: 0,
    mastered: false,
    masteredAt: null,
    needsReinforcement: false,
    retained: false,
    exposures: 0,
    attempts: 0,
    correct: 0,
    incorrect: 0,
    countingSuccesses: 0,
    successDays: 0,
    firstSeenAt: null,
    lastSeenAt: null,
    typicalResponseMs: null,
    recurringErrors: [],
  };
  if (!own.length) return base;

  base.firstSeenAt = own[0].createdAt;
  base.lastSeenAt = own[own.length - 1].createdAt;

  let stage = 0;
  let mastered = false;
  let masteredAt: Date | null = null;
  let lapsedAt: Date | null = null;
  let retained = false;
  const counting: EvidenceEvent[] = []; // counting successes since the last lapse (or all, before mastery)
  const allCounting: EvidenceEvent[] = [];
  let lastCountingResult: EvidenceResult | null = null;
  const errors = new Map<string, number>();
  const times: number[] = [];
  let previousAttempt: EvidenceEvent | undefined;

  for (const e of own) {
    const type = ACTIVITY_TYPES[e.activityType];
    if (e.result === "visto") {
      base.exposures++;
      stage = Math.max(stage, type?.stage ?? 1);
      continue;
    }
    base.attempts++;
    if (e.result === "correcto") base.correct++;
    else base.incorrect++;
    if (e.errorTag) errors.set(e.errorTag, (errors.get(e.errorTag) ?? 0) + 1);

    const counts = countsForMastery(e, previousAttempt, options);
    const typeCountsHere = !!type && type.counts && type.directions.includes(direction) && (!type.spoken || !!options.voiceValidated);
    previousAttempt = e;

    if (e.result === "correcto") {
      // A success shows at least the stage of its activity; help keeps it at 4.
      stage = Math.max(stage, e.independent ? type?.stage ?? 3 : Math.min(type?.stage ?? 4, 4));
      if (e.independent && e.responseMs) times.push(e.responseMs);
    } else {
      stage = Math.max(stage, Math.min(type?.stage ?? 3, 3));
    }

    // Only independent attempts of counting activity types decide mastery.
    if (typeCountsHere && e.independent) {
      if (e.result === "correcto" && counts) {
        if (mastered) {
          const gap = previousCountingGapDays(allCounting, e);
          if (gap !== null && gap >= MASTERY_RULE.retentionGapDays) retained = true;
        }
        counting.push(e);
        allCounting.push(e);
        lastCountingResult = "correcto";
      } else if (e.result === "incorrecto") {
        lastCountingResult = "incorrecto";
        if (mastered) {
          // §7.4: back to stage 6, shown again across a spaced review. Nothing is reset.
          mastered = false;
          lapsedAt = e.createdAt;
          counting.length = 0;
        }
      }
    }

    if (!mastered) {
      if (lapsedAt) {
        // Relearning: successes on different days since the lapse.
        const days = new Set(counting.map((c) => c.localDay));
        if (days.size >= MASTERY_RULE.relearnSuccesses && lastCountingResult === "correcto") {
          mastered = true;
          masteredAt = e.createdAt;
          lapsedAt = null;
        }
      } else if (meetsRule(counting, lastCountingResult)) {
        mastered = true;
        masteredAt = e.createdAt;
      }
    }
  }

  base.countingSuccesses = allCounting.length;
  base.successDays = new Set(allCounting.map((e) => e.localDay)).size;
  base.mastered = mastered;
  base.masteredAt = mastered ? masteredAt : null;
  base.needsReinforcement = !mastered && masteredAt !== null;
  base.retained = retained && mastered;
  base.stage = mastered ? 7 : base.needsReinforcement ? 6 : Math.min(stage, 6);
  base.recurringErrors = [...errors.entries()]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([tag]) => tag);
  base.typicalResponseMs = times.length ? median(times) : null;
  base.state = stateFor(base);
  return base;
}

function meetsRule(successes: EvidenceEvent[], last: EvidenceResult | null): boolean {
  if (last !== "correcto" || successes.length < MASTERY_RULE.minSuccesses) return false;
  const days = [...new Set(successes.map((e) => e.localDay))].sort();
  if (days.length < MASTERY_RULE.minDays) return false;
  if (dayDiff(days[0], days[days.length - 1]) < MASTERY_RULE.minSpanDays) return false;
  if (new Set(successes.map((e) => e.activityType)).size < MASTERY_RULE.minActivityTypes) return false;
  const contexts = successes.map((e) => e.activityId).filter(Boolean);
  return contexts.length < successes.length || new Set(contexts).size >= MASTERY_RULE.minContexts;
}

function stateFor(s: DirectionState): LearningState {
  if (s.mastered) return s.direction === "productiva" ? "dominio-productivo" : "dominio-receptivo";
  if (s.stage === 0) return "no-introducida";
  if (s.stage <= 2) return "introducida";
  if (s.stage <= 4) return "en-desarrollo";
  if (s.needsReinforcement || s.countingSuccesses >= 2) return "en-consolidacion";
  return s.direction === "receptiva" ? "comprendida" : "en-consolidacion";
}

export interface ConceptState {
  conceptId: string;
  receptive: DirectionState;
  productive: DirectionState;
  /** Overall Tarjeta 06 state: the furthest of the two directions. */
  state: LearningState;
  label: VisibleLabel;
}

const STATE_ORDER: LearningState[] = [
  "no-introducida",
  "introducida",
  "en-desarrollo",
  "comprendida",
  "en-consolidacion",
  "dominio-receptivo",
  "dominio-productivo",
];

export function conceptState(conceptId: string, events: EvidenceEvent[], options: Options = {}): ConceptState {
  const receptive = directionState(events, "receptiva", options);
  const productive = directionState(events, "productiva", options);
  const state =
    STATE_ORDER[Math.max(STATE_ORDER.indexOf(receptive.state), STATE_ORDER.indexOf(productive.state))];
  return { conceptId, receptive, productive, state, label: visibleLabel(receptive, productive) };
}

/** Blueprint §7.5: Nuevo · Practicando · Lo entiendo · Lo uso. Lapsed concepts show «Practicando». */
export function visibleLabel(receptive: DirectionState, productive: DirectionState): VisibleLabel {
  if (productive.mastered) return "Lo uso";
  if (receptive.mastered) return "Lo entiendo";
  if (Math.max(receptive.stage, productive.stage) >= 3 || receptive.needsReinforcement || productive.needsReinforcement) {
    return "Practicando";
  }
  return "Nuevo";
}

// ---------------------------------------------------------------------------
// Dates

function minutesBetween(a: Date, b: Date): number {
  return Math.abs(b.getTime() - a.getTime()) / 60000;
}

export function dayDiff(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86400000);
}

function previousCountingGapDays(previous: EvidenceEvent[], e: EvidenceEvent): number | null {
  const last = previous[previous.length - 1];
  return last ? dayDiff(last.localDay, e.localDay) : null;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
}
