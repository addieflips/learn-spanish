// Review for saved words (Tarjeta 06, extra approved 3 Dec 2026). Server-only.
//
// A word the learner saves joins spaced review with no deck. Lessons only
// bring back their own activities, so a saved word gets one built from the
// catalogue: written recall in Spanish (TS, productive, counts), in one of the
// sense's own example sentences when the word appears there as written, or
// from its English meaning otherwise. The answer always comes from the
// catalogue, never from the learner or an AI, so it can be checked on the
// server like any lesson answer.
import type { TypeActivity } from "~/lib/curriculum/types";
import type { VocabularyCatalogue } from "./catalog";
import type { VocabularyMeaning } from "./types";
import { PUBLISHABLE_STATUSES } from "./types";

/** Review refs for saved words: `palabra:<sense id>`. Lesson activity ids never contain a colon. */
export const SAVED_REF_PREFIX = "palabra:";
export const savedRef = (meaningId: string) => `${SAVED_REF_PREFIX}${meaningId}`;
export const isSavedRef = (ref: string) => ref.startsWith(SAVED_REF_PREFIX);

/** The ways the sense is written («mexicano / mexicana» → both). */
export function variantsOf(m: Pick<VocabularyMeaning, "es">): string[] {
  return m.es
    .split(" / ")
    .map((v) => v.trim())
    .filter(Boolean);
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const norm = (s: string) => s.normalize("NFC").toLocaleLowerCase("es").trim();

/** Whether a sense can be practised in writing (patterns with «…» can't be typed as they are). */
export function canPractise(cat: VocabularyCatalogue, meaningId: string): boolean {
  const m = cat.meaningsById.get(cat.aliases.get(meaningId) ?? meaningId);
  if (!m || !PUBLISHABLE_STATUSES.includes(m.status)) return false;
  const entry = cat.entriesById.get(m.entryId);
  if (entry?.entryType === "patron" || /…|\.\.\./.test(m.es)) return false;
  return variantsOf(m).every((v) => v.length <= 80);
}

const synonymCache = new WeakMap<VocabularyCatalogue, Map<string, VocabularyMeaning[]>>();

/** Senses that share an English meaning (carro, coche: "car"). */
function sameMeaning(cat: VocabularyCatalogue, m: VocabularyMeaning): VocabularyMeaning[] {
  let index = synonymCache.get(cat);
  if (!index) {
    index = new Map();
    for (const x of cat.meanings) {
      if (cat.aliases.has(x.id) || !PUBLISHABLE_STATUSES.includes(x.status)) continue;
      for (const gloss of x.en.split(" / ")) {
        const k = norm(gloss);
        index.set(k, [...(index.get(k) ?? []), x]);
      }
    }
    synonymCache.set(cat, index);
  }
  const out = new Map<string, VocabularyMeaning>();
  for (const gloss of m.en.split(" / ")) for (const x of index.get(norm(gloss)) ?? []) if (x.id !== m.id) out.set(x.id, x);
  return [...out.values()];
}

/**
 * The review activity for a saved sense, or null when it can't be practised
 * in writing. Stable for a sense and its version: the same sentence each time
 * the catalogue is the same (review varies the day, not the content).
 */
export function wordActivity(cat: VocabularyCatalogue, meaningId: string): TypeActivity | null {
  const id = cat.aliases.get(meaningId) ?? meaningId;
  if (!canPractise(cat, id)) return null;
  const m = cat.meaningsById.get(id)!;
  const variants = variantsOf(m);
  const base = {
    id: savedRef(id),
    kind: "type" as const,
    step: 5 as const,
    activityType: "TS",
    concept: id,
    direction: "productiva" as const,
    skill: "Es" as const,
    explanation: `«${m.es}»: ${m.en}.`,
  };

  // In one of its own sentences, when the word is there exactly as written.
  for (const ex of cat.examples) {
    if (ex.meaningId !== id) continue;
    for (const v of variants) {
      const re = new RegExp(`(?<![\\p{L}\\p{N}])${escape(v.replace(/^¿|\?$|^¡|!$/g, ""))}(?![\\p{L}\\p{N}])`, "iu");
      const found = ex.es.match(re);
      if (!found || found.index === undefined) continue;
      const cue = `${ex.es.slice(0, found.index)}___${ex.es.slice(found.index + found[0].length)}`;
      return {
        ...base,
        prompt: `Complete in Spanish: “${ex.en}”`,
        cue,
        hint: m.en,
        // Only the form the sentence needs (mi esposo es *mexicano*, not *mexicana*);
        // a question or exclamation may be typed with its marks.
        answers: v.startsWith("¿") || v.startsWith("¡") ? [found[0], v] : [found[0]],
        placeholder: "The missing word",
      };
    }
  }

  // Otherwise from its meaning. A word that also means this is right too.
  const others = sameMeaning(cat, m);
  return {
    ...base,
    prompt: `How do you say “${m.en}” in Spanish?`,
    answers: variants,
    accepted: others.flatMap((o) =>
      variantsOf(o).map((v) => ({ answer: v, feedback: `That's right too. The word you saved is «${m.es}».` })),
    ),
    placeholder: "In Spanish",
  };
}
