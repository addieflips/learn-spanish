// Definitions, extra examples and collocations for the Pre-A1 and A1 senses
// (Tarjeta 06 §2, fields that help; standard §4 and §16 step 5). Keyed by
// sense id. The card keeps its own example (#1); these add #2, #3…
//
// Rules (docs/SOBREMESA_ESTANDAR_DE_VOCABULARIO.md §4 and §16):
//   - definitionEs: simple Spanish, at most 16 words, never using the word
//     it defines;
//   - examples: natural central-Mexican Spanish with A1 grammar (present,
//     ir a + infinitive, tener que, querer/poder + infinitive), each showing
//     the word, different from the card's example;
//   - collocations: frequent, useful combinations, only when they exist;
//   - every item starts as "borrador" and is used only once it is
//     "revisado" with a review independent of its writer. Drafts never reach
//     the catalogue.
import type { ContentStatus, Review } from "../types";
import { PART_1 } from "./level-enrichment/part-1";
import { PART_2 } from "./level-enrichment/part-2";
import { PART_3 } from "./level-enrichment/part-3";
import { PART_4 } from "./level-enrichment/part-4";

export interface LevelEnrichment {
  definitionEs: string;
  examples: { es: string; en: string; context?: string }[];
  collocations?: { es: string; en: string }[];
  status: ContentStatus;
  review?: Review;
}

export const LEVEL_ENRICHMENT: Record<string, LevelEnrichment> = { ...PART_1, ...PART_2, ...PART_3, ...PART_4 };
