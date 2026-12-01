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
  { id: "F20", kind: "sonido", name: "Syllables and dividing words into syllables" },
  { id: "F21", kind: "sonido", name: "Diphthong and hiatus" },
  { id: "F22", kind: "sonido", name: "The strong syllable: aguda, llana, esdrújula" },
  { id: "F23", kind: "sonido", name: "When to write the accent mark" },
  { id: "F24", kind: "sonido", name: "Accent marks that tell words apart (tú/tu, él/el…)" },
  { id: "F25", kind: "sonido", name: "Consonant pairs: pl, bl, cl, gl, fl, pr, br, tr, dr, cr, gr, fr" },
  { id: "F26", kind: "sonido", name: "¿ ? and ¡ !, and capitals" },
  { id: "F27", kind: "sonido", name: "Typing á é í ó ú ü ñ ¿ ¡" },
  { id: "F28", kind: "sonido", name: "Melody: questions and statements" },
  { id: "F29", kind: "sonido", name: "Linking words in speech" },
  { id: "F38", kind: "sonido", name: "Spellings learned word by word (b/v, s/c/z, y/ll, g/j, h)" },
  { id: "F41", kind: "sonido", name: "Capitals only for names: days of the week in lower case" },
  { id: "F42", kind: "sonido", name: "Numbers in figures and in words" },
  { id: "F43", kind: "sonido", name: "A letter's name is not its sound" },
  { id: "F44", kind: "sonido", name: "Alphabetical order (ñ after n; ch and ll inside c and l)" },
  { id: "F45", kind: "sonido", name: "Letters and sounds: grapheme and phoneme" },
  { id: "F46", kind: "sonido", name: "Open and closed syllables" },
  { id: "P01", kind: "pragmatica", name: "Greetings for the time of day and the relationship" },
  { id: "P02", kind: "pragmatica", name: "Tú or usted: choosing in clear situations" },
  { id: "P03", kind: "pragmatica", name: "Courtesy: gracias, por favor, con permiso, disculpe, perdón" },
  { id: "P04", kind: "pragmatica", name: "Asking someone to repeat (¿Mande?, ¿Cómo?, ¿Perdón?)" },
];

export const CURRICULUM_CONCEPTS_BY_ID = new Map(CURRICULUM_CONCEPTS.map((c) => [c.id, c]));
