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
import type { VocabularyChange } from "../types";

export const CHANGELOG: VocabularyChange[] = [];
