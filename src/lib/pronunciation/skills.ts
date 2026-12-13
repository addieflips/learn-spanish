// Recognition and production, tracked apart (Tarjeta 07 §5; currículo §7).
//
// Derived from the evidence the app already stores (evidence_events): no
// second store. For one sound concept (F01…F47):
// - recognition: receptive events (dictation, listening, reading the rule);
// - production: productive events that are not spoken (writing what is heard
//   for the first time, dividing and marking the stress of unknown words);
// - speaking: productive spoken events (LV, DV). Practice only until a voice
//   check is validated (decision M6), so it can never reach «Production shown».
//
// A learner can be at «Recognition shown» and «Production developing» at the
// same time: there is no single overall state on purpose.
import { ACTIVITY_TYPES, directionState, type EvidenceEvent, type Options } from "~/lib/vocabulary/mastery";

export type SkillState =
  | "no-introducido"
  | "introducido"
  | "en-desarrollo"
  | "en-practica"
  | "reconocimiento-demostrado"
  | "produccion-en-desarrollo"
  | "produccion-demostrada"
  | "necesita-refuerzo";

/** The learner-facing labels (English, like the rest of the interface chrome). */
export const SKILL_STATE_LABEL: Record<SkillState, string> = {
  "no-introducido": "Not started",
  introducido: "Introduced",
  "en-desarrollo": "Developing",
  "en-practica": "Practising",
  "reconocimiento-demostrado": "Recognition shown",
  "produccion-en-desarrollo": "Production developing",
  "produccion-demostrada": "Production shown",
  "necesita-refuerzo": "Needs a refresh",
};

export interface SoundSkills {
  conceptId: string;
  recognition: SkillState;
  production: SkillState;
  speaking: SkillState;
  /** Error tags seen at least twice in this concept, most frequent first. */
  recurringErrors: string[];
}

function isSpoken(e: EvidenceEvent) {
  return !!ACTIVITY_TYPES[e.activityType]?.spoken;
}

/** The skills of one sound concept from its events (any order). */
export function soundSkills(conceptId: string, events: EvidenceEvent[], options: Options = {}): SoundSkills {
  const own = events.filter((e) => e.conceptId === conceptId).sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());
  const receptive = own.filter((e) => e.direction === "receptiva");
  const written = own.filter((e) => e.direction === "productiva" && !isSpoken(e));
  const spoken = own.filter((e) => e.direction === "productiva" && isSpoken(e));

  const recognition = stateOf(receptive, "receptiva", options, "reconocimiento-demostrado");
  const production = stateOf(written, "productiva", options, "produccion-demostrada");
  const speaking = spokenState(spoken, options);
  const tags = new Map<string, number>();
  for (const e of own) if (e.errorTag && e.result === "incorrecto") tags.set(e.errorTag, (tags.get(e.errorTag) ?? 0) + 1);
  const recurringErrors = [...tags].filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).map(([t]) => t);
  return { conceptId, recognition, production, speaking, recurringErrors };
}

function stateOf(events: EvidenceEvent[], direction: "receptiva" | "productiva", options: Options, shown: SkillState): SkillState {
  if (events.length === 0) return "no-introducido";
  const d = directionState(events, direction, options);
  if (d.needsReinforcement) return "necesita-refuerzo";
  if (d.mastered) return shown;
  if (d.attempts === 0) return "introducido";
  if (direction === "productiva") return "produccion-en-desarrollo";
  return d.successDays >= 2 ? "en-practica" : "en-desarrollo";
}

/** Speaking: practice only. It shows that the learner is working on it, never that it is shown (M6). */
function spokenState(events: EvidenceEvent[], options: Options): SkillState {
  if (events.length === 0) return "no-introducido";
  if (options.voiceValidated) return stateOf(events, "productiva", options, "produccion-demostrada");
  return "produccion-en-desarrollo";
}
