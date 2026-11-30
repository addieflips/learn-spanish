// Non-vocabulary concepts the lessons record evidence for. Codes come from
// Tarjeta 04 (F = sound and spelling, P = pragmatics) and Tarjeta 05 §7 (F43, F44, F45 are
// new there). Vocabulary concepts are card ids and live in the vocabulary
// catalogue instead.
import type { CurriculumConcept } from "./types";

export const CURRICULUM_CONCEPTS: CurriculumConcept[] = [
  { id: "F02", kind: "sonido", name: "The 27 letters of the Spanish alphabet and their names" },
  { id: "F03", kind: "sonido", name: "Capital and small letters; capitals at the start of names" },
  { id: "F04", kind: "sonido", name: "Digraphs: ch, ll, rr, qu, gu" },
  { id: "F01", kind: "sonido", name: "The five pure vowels" },
  { id: "F05", kind: "sonido", name: "Consonants close to English: m, n, l, s, f" },
  { id: "F06", kind: "sonido", name: "p, t, k without a puff of air" },
  { id: "F07", kind: "sonido", name: "The k sound written c, qu, k" },
  { id: "F08", kind: "sonido", name: "ch" },
  { id: "F09", kind: "sonido", name: "b and v are one sound" },
  { id: "F10", kind: "sonido", name: "d, hard and soft" },
  { id: "F11", kind: "sonido", name: "g, hard and soft; gu and gü" },
  { id: "F12", kind: "sonido", name: "Single r and trilled rr" },
  { id: "F13", kind: "sonido", name: "The j sound: j, ge, gi" },
  { id: "F14", kind: "sonido", name: "Silent h" },
  { id: "F15", kind: "sonido", name: "ll and y sound the same; y as a vowel" },
  { id: "F16", kind: "sonido", name: "The ñ sound" },
  { id: "F17", kind: "sonido", name: "s, z and c before e, i sound the same (seseo)" },
  { id: "F18", kind: "sonido", name: "x: ks, and j, s or sh in some Mexican names" },
  { id: "F19", kind: "sonido", name: "tl said together" },
  { id: "F43", kind: "sonido", name: "A letter's name is not its sound" },
  { id: "F44", kind: "sonido", name: "Alphabetical order (ñ after n; ch and ll inside c and l)" },
  { id: "F45", kind: "sonido", name: "Letters and sounds: grapheme and phoneme" },
  { id: "P01", kind: "pragmatica", name: "Greetings for the time of day and the relationship" },
  { id: "P04", kind: "pragmatica", name: "Asking someone to repeat (¿Mande?, ¿Cómo?, ¿Perdón?)" },
];

export const CURRICULUM_CONCEPTS_BY_ID = new Map(CURRICULUM_CONCEPTS.map((c) => [c.id, c]));
