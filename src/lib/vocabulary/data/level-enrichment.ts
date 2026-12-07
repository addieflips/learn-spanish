// Definitions, extra examples and collocations for the levelled senses,
// Pre-A1 to C1 (Tarjeta 06 §2, fields that help; standard §4, §13.10 and
// §16 step 5). Keyed by sense id. The card keeps its own example (#1); these
// add #2, #3…  Parts 1–4: Pre-A1 and A1 (25 Nov). Parts 5–8: A2 to C1 (4 Dec).
//
// Rules (docs/SOBREMESA_ESTANDAR_DE_VOCABULARIO.md §4 and §16):
//   - definitionEs: simple Spanish, never using the word it defines; at most
//     16 words up to A1, 20 at A2, 25 from B1 (definitionLimit in validate.ts);
//   - examples: natural central-Mexican Spanish, grammar no harder than the
//     sense's level, each showing the word, different from the card's example;
//   - collocations: frequent, useful combinations, only when they exist;
//   - every item starts as "borrador" and is used only once it is
//     "revisado" with a review independent of its writer. Drafts never reach
//     the catalogue.
import type { ContentStatus, Review } from "../types";
import { PART_1 } from "./level-enrichment/part-1";
import { PART_2 } from "./level-enrichment/part-2";
import { PART_3 } from "./level-enrichment/part-3";
import { PART_4 } from "./level-enrichment/part-4";
import { PART_5 } from "./level-enrichment/part-5";
import { PART_6 } from "./level-enrichment/part-6";
import { PART_7 } from "./level-enrichment/part-7";
import { PART_8 } from "./level-enrichment/part-8";

export interface LevelEnrichment {
  definitionEs: string;
  examples: { es: string; en: string; context?: string }[];
  collocations?: { es: string; en: string }[];
  status: ContentStatus;
  review?: Review;
}

export const LEVEL_ENRICHMENT: Record<string, LevelEnrichment> = { ...PART_1, ...PART_2, ...PART_3, ...PART_4, ...PART_5, ...PART_6, ...PART_7, ...PART_8 };
