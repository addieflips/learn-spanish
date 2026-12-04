// The change log of the vocabulary content (Tarjeta 06 §13: versioning,
// history and a record of important changes to translations, pronunciations
// and examples).
//
// How it works:
//   - tests/fixtures/meaning-fingerprints.json holds a short fingerprint of
//     each sense's meaning (Spanish, English, part of speech, definition),
//     pronunciation guide and examples, as last recorded.
//   - When a sense changes, tests/unit/vocabulary-versions.test.ts fails until
//     an entry is added here for that sense and those fields, and the
//     fingerprints are refreshed with `npm run vocab:fingerprints` (which
//     refuses to refresh a changed sense that has no entry here).
//   - A sense's version is 1 + its entries here. Ids never change; a sense
//     whose meaning changes significantly keeps its old text in `before`, and
//     `significant: true` lists it in the report so the lessons and activities
//     that use it are checked.
//
// Progress is never touched by a change: evidence stays attached to the same
// concept id (R11).
import { PUBLISHABLE_STATUSES, type VocabularyChange } from "../types";
import { PART_5 } from "./level-enrichment/part-5";
import { PART_6 } from "./level-enrichment/part-6";
import { PART_7 } from "./level-enrichment/part-7";
import { PART_8 } from "./level-enrichment/part-8";

/**
 * 4 Dec 2026: a Spanish definition and two new examples for the A2–C1 senses
 * (standard §13.10). One entry per sense, built from the reviewed data so
 * none is missed; each item's own review record is in its part file.
 */
const A2_C1_DEFINITIONS: VocabularyChange[] = Object.entries({ ...PART_5, ...PART_6, ...PART_7, ...PART_8 })
  .filter(([, item]) => PUBLISHABLE_STATUSES.includes(item.status))
  .map(([meaningId]) => ({
    meaningId,
    on: "2026-12-04",
    fields: ["sentido", "ejemplos"],
    summary: "Definición en español y dos ejemplos nuevos (A2–C1), con revisión editorial independiente; pendiente de validación [V].",
    significant: false,
  }));

export const CHANGELOG: VocabularyChange[] = [...A2_C1_DEFINITIONS];
