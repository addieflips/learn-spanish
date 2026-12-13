// The Taller de sonidos data model (Tarjeta 07 §4; especificación §3).
//
// A sound pattern groups practice items for one pattern that a lesson has
// already taught. Items ARE lesson activities (GradedActivity): the same
// grading, the same evidence, the same components. Nothing here stores
// learner data; attempts and history live in evidence_events.
//
// Ids are permanent: evidence points to item ids (activity_id).
import type { Block, GradedActivity } from "~/lib/curriculum/types";
import type { Cefr } from "~/lib/vocabulary/types";

/** The units of Tarjeta 07 (T7-U1 … T7-U12), for grouping. */
export type CardUnit = `T7-U${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12}`;

export const CARD_UNIT_TITLES: Record<CardUnit, string> = {
  "T7-U1": "The alphabet",
  "T7-U2": "Vowels",
  "T7-U3": "Consonants",
  "T7-U4": "Letters and sounds",
  "T7-U5": "Letter teams",
  "T7-U6": "Syllables",
  "T7-U7": "Stress and accent marks",
  "T7-U8": "Spelling patterns",
  "T7-U9": "Reading new words",
  "T7-U10": "Rhythm and melody",
  "T7-U11": "Listening for sounds",
  "T7-U12": "Speaking",
};

export type Difficulty = 1 | 2 | 3;

/** One practice item: a lesson activity plus what the Taller needs to choose it. */
export type TallerItem = GradedActivity & {
  /** 1 short and familiar, 2 new words, 3 several rules at once or longer words. */
  difficulty: Difficulty;
  /**
   * Lessons that must be finished (or skipped by placement) before this item
   * appears, beyond the pattern's own `introducedBy` (e.g. the preterite for
   * terminó). Never a lock on lessons: only on what the Taller offers.
   */
  after?: string[];
};

export interface SoundPattern {
  /** Permanent, short: "rr", "tonica", "lee-primero". */
  id: string;
  title: string;
  cardUnit: CardUnit;
  /** The curriculum concept the evidence is recorded under (F01…F47). */
  concept: string;
  /** The lesson that teaches the pattern. The Taller offers it only after this lesson. */
  introducedBy: string;
  level: Cefr;
  /** A short reminder of the rule (the lesson is the full explanation). */
  explanation: Block[];
  /** Another way to explain it, shown after repeated mistakes (Tarjeta 07 §8). */
  alternative: Block[];
  /** Error tags (lesson `wrong[].tag`) that mean trouble with this pattern. */
  errorTags: string[];
  /** Ids of the English-speaker errors it addresses (EP-xx, currículo §6). */
  commonErrors: string[];
  items: TallerItem[];
}
