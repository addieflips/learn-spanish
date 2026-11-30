// Non-vocabulary concepts the lessons record evidence for. Codes come from
// Tarjeta 04 (F = sound and spelling) and Tarjeta 05 §7 (F43, F44 are new
// there). Vocabulary concepts are card ids and live in the vocabulary
// catalogue instead.
import type { CurriculumConcept } from "./types";

export const CURRICULUM_CONCEPTS: CurriculumConcept[] = [
  { id: "F02", kind: "sonido", name: "The 27 letters of the Spanish alphabet and their names" },
  { id: "F03", kind: "sonido", name: "Capital and small letters; capitals at the start of names" },
  { id: "F04", kind: "sonido", name: "Digraphs: ch, ll, rr, qu, gu" },
  { id: "F43", kind: "sonido", name: "A letter's name is not its sound" },
  { id: "F44", kind: "sonido", name: "Alphabetical order (ñ after n; ch and ll inside c and l)" },
];

export const CURRICULUM_CONCEPTS_BY_ID = new Map(CURRICULUM_CONCEPTS.map((c) => [c.id, c]));
