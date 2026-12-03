// The vocabulary catalogue: every existing card turned into the Tarjeta 06
// model, plus the curated data in ./data and the overlays in ./enriched.ts.
//
// SERVER AND TESTS ONLY. This module reads all 6,697 cards; importing it from
// page code would put them in the browser bundle (check:bundle fails).
//
// Nothing here changes a card or an id. The deck files stay the source of the
// card text (Spanish, English, note, example); this module derives the
// structured fields from them and keeps the derivation rules in one place.
import { DECKS, type Card, type Deck } from "../decks";
import { DECK_CATEGORIES, CARD_CATEGORY_OVERRIDES, withParents } from "./categories";
import { ENRICHED, ENTRY_ID_OVERRIDES, ALIASES, RELATIONS, COLLOCATIONS, COURSE_LINK_OVERRIDES } from "./enriched";
import { LEVEL_ENRICHMENT } from "./data/level-enrichment";
import { GROUPS, SITUATIONS } from "./groups";
import { NEW_ENTRIES, NEW_ENTRIES_SOURCE, type NewEntry } from "./data/new-entries";
import { TERM_LINKS, TERM_SKIPS, type SkipReason } from "./data/curriculum-decisions";
import curriculumTerms from "./data/curriculum-terms.json";
import { PUBLISHABLE_STATUSES } from "./types";
import { DECK_FUNCTIONS } from "./functions";
import { CHANGELOG } from "./data/changelog";
import { COMMON_ERRORS } from "./data/common-errors";
import { UNITS } from "../curriculum";
import { linkLessons } from "./lesson-links";
import type {
  Cefr,
  EntryType,
  PartOfSpeech,
  Register,
  VocabularyChange,
  VocabularyCollocation,
  VocabularyCommonError,
  VocabularyCourseLink,
  VocabularyDeckLink,
  VocabularyDialogue,
  VocabularySituation,
  VocabularyEntry,
  VocabularyExample,
  VocabularyForm,
  VocabularyGroup,
  VocabularyMeaning,
  VocabularyRegionalVariant,
  VocabularyRelation,
} from "./types";

/** Cards came from the word lists added on 23–24 Nov 2026. */
export const LEGACY_DATE = "2026-11-24";

/**
 * Status and review note for cards that existed before this standard. They
 * were reviewed editorially and by the automated pronunciation check before
 * they went live, so they are "revisado"; none has had specialist approval
 * yet, so none is "aprobado".
 */
const LEGACY_REVIEW = {
  by: "revisión editorial de los mazos",
  on: LEGACY_DATE,
  note: "Contenido anterior al estándar de vocabulario; pendiente de validación lingüística especializada.",
};

// ---------------------------------------------------------------------------
// Text helpers

/** Lowercase, NFC, without ¿¡?!.,…;: quotes or extra spaces. Keeps accents (papa ≠ papá). */
export function normalize(text: string): string {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/[¿¡?!.,…;:"«»“”]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** `normalize`, also without accents: used only to find near-duplicates. */
export function fold(text: string): string {
  return normalize(text)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .normalize("NFC");
}

const ARTICLE = /^(el|la|los|las|un|una|unos|unas)\s+/;

/** The Spanish without a leading article: "la mesa" → "mesa". */
export function withoutArticle(text: string): string {
  return normalize(text).replace(ARTICLE, "");
}

function slug(text: string): string {
  return fold(text)
    .replace(/ñ/g, "n")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// ---------------------------------------------------------------------------
// Card → meaning

const POS_BY_KIND: Record<string, PartOfSpeech> = {
  noun: "sustantivo",
  verb: "verbo",
  adjective: "adjetivo",
  adverb: "adverbio",
  pronoun: "pronombre",
  preposition: "preposicion",
  conjunction: "conjuncion",
  interjection: "interjeccion",
  number: "numeral",
  "question word": "interrogativo",
  phrase: "expresion",
  expression: "expresion",
  idiom: "expresion",
  saying: "expresion",
  slang: "expresion",
  sentence: "frase",
};

/** Deck whose cards are fixed verb + noun combinations (tener hambre, hacer la tarea). */
const COLLOCATION_DECKS = new Set(["medio-expresiones-con-tener-hacer-y-dar"]);

export function baseKind(kind: string): string {
  return kind.split(" · ")[0];
}

function entryTypeFor(card: Card, deck: Deck): EntryType {
  const base = baseKind(card.kind);
  if (COLLOCATION_DECKS.has(deck.slug)) return "colocacion";
  // A verb with its complement (tener hambre, tomar el camión) is a fixed combination.
  if (base === "verb" && /\s/.test(withoutArticle(card.es).replace(/se$/, ""))) return "colocacion";
  if (base === "sentence" || base === "phrase") {
    // §16 C: questions and slot frames are their own types.
    if (/^¿/.test(card.es.trim())) return "pregunta";
    if (/…|\.\.\./.test(card.es)) return "patron";
  }
  if (base === "sentence") return "frase";
  if (["phrase", "expression", "idiom", "saying", "slang"].includes(base)) return "expresion";
  return "palabra";
}

function registerFor(card: Card): Register {
  const [base, label] = card.kind.split(" · ");
  if (base === "slang") return "jerga";
  if (label === "formal") return "formal";
  if (label === "informal") return "informal";
  return "neutro";
}

/**
 * Feminine nouns that take "el" in the singular because they start with a
 * stressed a- sound (el agua fría, las aguas). Only these are allowed to pair
 * "el" with feminine gender.
 */
export const FEMININE_WITH_EL = new Set([
  "agua",
  "acta",
  "alta",
  "águila",
  "alma",
  "arma",
  "ala",
  "área",
  "aula",
  "hambre",
  "hacha",
  "hada",
  "ancla",
  "alga",
  "arpa",
  "haba",
  "asma",
  "ave",
]);

function genderFor(card: Card): VocabularyForm["gender"] {
  // In a compound (el agua fresca, el fin de semana) the first word decides.
  const head = withoutArticle(card.es).split(" ")[0];
  switch (card.article) {
    case "el":
      return FEMININE_WITH_EL.has(head) ? "femenino" : "masculino";
    case "los":
      return "masculino";
    case "la":
    case "las":
      return "femenino";
    case "el / la":
      return "comun";
    default:
      return undefined;
  }
}

const STRESSED_TO_PLAIN: Record<string, string> = { á: "a", é: "e", í: "i", ó: "o", ú: "u" };
const VOWELS = "aeiouáéíóú";

function syllableCount(word: string): number {
  // Vowel groups, a close approximation good enough to place the stress.
  return (word.match(/[aeiouáéíóúü]+/g) ?? []).length;
}

/**
 * Regular plural of a single-word noun, or undefined when the rules are not
 * certain (several words, invariable endings, foreign words). Never guesses.
 */
export function regularPlural(singular: string): string | undefined {
  const word = singular.trim();
  if (!/^[a-záéíóúüñ]+$/.test(word)) return undefined;
  if (IRREGULAR_PLURALS[word]) return IRREGULAR_PLURALS[word];
  const last = word.slice(-1);
  if ("aeiouéó".includes(last)) return word + "s";
  if ("áíú".includes(last)) return undefined; // both -s and -es are used
  if (last === "z") return word.slice(0, -1) + "ces"; // lápiz → lápices keeps its accent
  if (last === "s" || last === "x") {
    // Unstressed last syllable (lunes, crisis, tórax): invariable.
    if (!/[áéíóú][^aeiouáéíóú]*$/.test(word)) return syllableCount(word) > 1 ? word : word + "es";
    return dropFinalAccent(word) + "es"; // autobús → autobuses, país → países
  }
  if (!/[nlrdjy]$/.test(word)) return undefined;
  if (/[áéíóú]/.test(word)) return dropFinalAccent(word) + "es"; // canción → canciones, árbol → árboles
  // A llana word ending in -n becomes esdrújula in the plural and gains an
  // accent (examen → exámenes, joven → jóvenes, imagen → imágenes).
  if (last === "n" && syllableCount(word) >= 2) {
    const vowels = [...word.matchAll(/[aeiou]/g)].map((m) => m.index!);
    // The stressed vowel of a llana word is the last vowel of the second-to-last
    // syllable: the vowel group before the final one.
    const groups = [...word.matchAll(/[aeiou]+/g)];
    const group = groups[groups.length - 2];
    if (!group || !vowels.length) return undefined;
    // In a group like "ie" or "ue" the stress falls on the open vowel.
    const text = group[0];
    const offset = /[aeo]/.test(text) ? text.search(/[aeo]/) : text.length - 1;
    const at = group.index! + offset;
    const ch = word[at] as keyof typeof ACCENTED;
    return word.slice(0, at) + ACCENTED[ch] + word.slice(at + 1) + "es";
  }
  return word + "es";
}

/** Plurals the rules above get wrong: the stress moves. */
const IRREGULAR_PLURALS: Record<string, string> = {
  carácter: "caracteres",
  régimen: "regímenes",
  espécimen: "especímenes",
};

/**
 * Removes a written accent that only marked a stressed final syllable
 * (canción → cancion-), and keeps any other: a hiatus (país → país-), or an
 * accent on an earlier syllable (árbol → árbol-).
 */
function dropFinalAccent(word: string): string {
  const at = word.search(/[áéíóú]/);
  if (at < 0) return word;
  const rest = word.slice(at + 1);
  const onLastSyllable = !/[aeiouáéíóú]/.test(rest.replace(/^[iuy](?=[^aeiou]*$)/, ""));
  const hiatus = "íú".includes(word[at]) && (VOWELS.includes(word[at - 1] ?? "") || VOWELS.includes(word[at + 1] ?? ""));
  if (!onLastSyllable || hiatus) return word;
  return word.slice(0, at) + STRESSED_TO_PLAIN[word[at]] + rest;
}

const ACCENTED = { a: "á", e: "é", i: "í", o: "ó", u: "ú" } as const;

/** 1-based stressed syllable from a respelling like "kah-FEH" (the capitalised one). */
export function stressedSyllable(say: string): number | undefined {
  const words = say.trim().split(/\s+/);
  if (words.length !== 1) return undefined;
  const syllables = words[0].split("-");
  const at = syllables.findIndex((s) => /[A-Z]/.test(s) && s === s.toUpperCase());
  return at >= 0 ? at + 1 : undefined;
}

/**
 * "Spain says zumo; in Mexico…" → ["zumo"]. Trailing explanations are cut
 * ("papel higiénico, which is also understood" → "papel higiénico"), a quoted
 * saying is kept whole, and alternatives joined by "or" are split.
 */
export function spainVariants(note: string | undefined): string[] {
  if (!note) return [];
  const m = note.match(/Spain says (.+?)(?:;|\.(?:\s|$)|$)/);
  if (!m) return [];
  let text = m[1].trim();
  const quoted = text.match(/^['‘“"](.+?)['’”"]/);
  if (quoted) return [quoted[1].trim()];
  text = text.replace(/,?\s+(which|so|with|where|for|in Mexico|and much|and South|and Latin)\b.*$/i, "");
  return text
    .split(/\s+or\s+|\s+and\s+|,\s*/)
    .map((s) => s.trim())
    .filter((s) => s && s.split(/\s+/).length <= 4);
}

/** Notes that warn about a double meaning or an unnatural use. */
function warningsFor(card: Card, deck: Deck): string[] {
  const note = card.note ?? "";
  const warnings: string[] = [];
  if (/\bAvoid\b|crude|vulgar|double meaning/i.test(note)) warnings.push(note);
  if (deck.slug === "medio-falsos-amigos") warnings.push(`Falso amigo: ${note || card.en}`);
  return warnings;
}

/** The deliberate Spain-vs-Mexico contrast deck: its words repeat other decks on purpose. */
export const CONTRAST_DECK = "local-ojo-espana-y-doble-sentido";

/** Likely base forms of an inflected Spanish word, most likely first. */
export function baseForms(word: string): string[] {
  const out: string[] = [];
  const add = (w: string) => w && w !== word && !out.includes(w) && out.push(w);
  if (word.includes(" ")) return out;
  if (/[^aeiou]es$/.test(word)) add(word.slice(0, -2)); // flores → flor
  if (/ces$/.test(word)) add(word.slice(0, -3) + "z"); // lápices → lápiz
  if (/s$/.test(word)) add(word.slice(0, -1)); // mesas → mesa
  if (/as$/.test(word)) add(word.slice(0, -2) + "o"); // muchas → mucho
  if (/os$/.test(word)) add(word.slice(0, -2) + "o");
  if (/a$/.test(word)) add(word.slice(0, -1) + "o"); // maestra → maestro
  if (/ora$/.test(word)) add(word.slice(0, -1)); // doctora → doctor
  if (/(e|o)s$/.test(word)) add(word.slice(0, -2) + "e"); // estos → este
  if (/a$/.test(word)) add(word.slice(0, -1) + "e"); // esta → este
  return out;
}

const DECK_LEVEL_ORDER = ["Primer paso", "Segundo paso", "Tercer paso", "Cuarto paso", "Profesional"];

/** Fields a new entry carries itself instead of taking them from a deck. */
function applyNewEntry(meaning: VocabularyMeaning, entry: NewEntry) {
  meaning.categoryIds = withParents(entry.category);
  meaning.status = entry.status;
  if (entry.review) meaning.review = entry.review;
  else delete meaning.review;
  meaning.createdOn = entry.addedOn;
  meaning.updatedOn = entry.addedOn;
  if (entry.regions) meaning.regions = entry.regions;
  if (entry.mexicanUse) meaning.mexicanUse = entry.mexicanUse;
  if (entry.receptiveOnly) meaning.receptiveOnly = true;
  if (entry.warnings?.length) meaning.warnings = [...(meaning.warnings ?? []), ...entry.warnings];
}

// ---------------------------------------------------------------------------
// Course links (Tarjeta 05)

const UNIT_COURSE: Record<string, string> = {};
for (let u = 1; u <= 15; u++) {
  const id = `U${String(u).padStart(2, "0")}`;
  UNIT_COURSE[id] = u <= 5 ? "PA.1" : u <= 9 ? "PA.2" : u <= 12 ? "A1.1" : "A1.2";
}

export function unitLevel(unit: string): Cefr {
  return Number(unit.slice(1)) <= 9 ? "Pre-A1" : "A1";
}

const CEFR_ORDER: Cefr[] = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"];

export interface CurriculumTerm {
  lesson: string;
  term: string;
  role: "introduce" | "recicla";
  depth: "productivo" | "receptivo";
}

export interface CatalogueGap extends CurriculumTerm {
  /**
   * Why it was not linked: no sense found, a person must choose between
   * senses, or the only sense is a draft waiting for review.
   */
  reason: "sin-entrada" | "ambiguo" | "borrador";
  candidates?: string[];
}

/** A curriculum term that is not a vocabulary target, with the reason. */
export interface SkippedTerm extends CurriculumTerm {
  reason: SkipReason;
}

// ---------------------------------------------------------------------------
// Build

export interface VocabularyCatalogue {
  entries: VocabularyEntry[];
  meanings: VocabularyMeaning[];
  forms: VocabularyForm[];
  examples: VocabularyExample[];
  variants: VocabularyRegionalVariant[];
  relations: VocabularyRelation[];
  collocations: VocabularyCollocation[];
  courseLinks: VocabularyCourseLink[];
  groups: VocabularyGroup[];
  /** The curated situations plus one per curriculum unit (filled by linkLessons). */
  situations: VocabularySituation[];
  /** Lesson dialogues with the senses each line uses (§16 C7); filled by linkLessons. */
  dialogues: VocabularyDialogue[];
  /** Decks as views over senses, with the units that teach them (§16 D); filled by linkLessons. */
  deckLinks: VocabularyDeckLink[];
  /** English-transfer errors (§6); drafts until a person reviews them. */
  commonErrors: VocabularyCommonError[];
  changes: VocabularyChange[];
  /** Meaning id → the primary meaning id, for declared and detected duplicates. */
  aliases: Map<string, string>;
  /** Curriculum terms with no sense in the catalogue yet (content work for item 10). */
  gaps: CatalogueGap[];
  /** Curriculum terms that are not vocabulary targets (TERM_SKIPS). */
  skipped: SkippedTerm[];
  meaningsById: Map<string, VocabularyMeaning>;
  entriesById: Map<string, VocabularyEntry>;
}

const CHANGES_BY_MEANING = new Map<string, number>();
for (const c of CHANGELOG) CHANGES_BY_MEANING.set(c.meaningId, (CHANGES_BY_MEANING.get(c.meaningId) ?? 0) + 1);

let cached: VocabularyCatalogue | null = null;

/** The whole catalogue, built once per process. */
export function vocabularyCatalogue(): VocabularyCatalogue {
  // The decks and the A1 document first, then what the lessons actually use.
  if (!cached) cached = linkLessons(buildCatalogue([...DECKS, newEntriesDeck()]), UNITS);
  return cached;
}

/** The concept id progress is stored under: the primary sense for an alias. */
export function conceptIdFor(meaningId: string): string {
  return vocabularyCatalogue().aliases.get(meaningId) ?? meaningId;
}

/** The new entries as a pseudo-deck, so they go through the same derivation as cards. */
export function newEntriesDeck(entries: NewEntry[] = NEW_ENTRIES): Deck {
  return {
    slug: NEW_ENTRIES_SOURCE,
    title: "Vocabulario nuevo",
    english: "New vocabulary",
    blurb: "Words the curriculum needs that the decks did not have.",
    level: "Primer paso",
    accent: "olive",
    cards: entries,
  };
}

export function buildCatalogue(decks: Deck[]): VocabularyCatalogue {
  const meanings: VocabularyMeaning[] = [];
  const forms: VocabularyForm[] = [];
  const examples: VocabularyExample[] = [];
  const variants: VocabularyRegionalVariant[] = [];
  const deckLevel = new Map<string, number>();
  const entryTypes = new Map<string, EntryType>();
  const extraCollocations: VocabularyCollocation[] = [];

  for (const deck of decks) {
    if (deck.lesson) continue; // grammar drills are grammar concepts, not vocabulary
    deckLevel.set(deck.slug, DECK_LEVEL_ORDER.indexOf(deck.level));
    const deckCategory = DECK_CATEGORIES[deck.slug];
    for (const card of deck.cards) {
      const pos = POS_BY_KIND[baseKind(card.kind)];
      const enriched = ENRICHED[card.id];
      const categoryIds = CARD_CATEGORY_OVERRIDES[card.id] ?? (deckCategory ? withParents(deckCategory) : []);
      const spain = spainVariants(card.note);
      const meaning: VocabularyMeaning = {
        id: card.id,
        entryId: "", // set below, once entries are grouped
        es: card.es,
        en: card.en,
        pos,
        level: null,
        levelSource: "pendiente",
        categoryIds,
        situationIds: [],
        register: registerFor(card),
        regions: ["mx-general"],
        mexicanUse: "general",
        ...(card.note ? { note: card.note } : {}),
        track: deck.level === "Profesional" ? "profesional" : "general",
        ...(DECK_FUNCTIONS[deck.slug] && ["sentence", "phrase"].includes(baseKind(card.kind))
          ? { functionId: DECK_FUNCTIONS[deck.slug] }
          : {}),
        version: 1 + (CHANGES_BY_MEANING.get(card.id) ?? 0),
        pronunciation: {
          guide: card.say,
          variety: "mx-centro",
          ...(stressedSyllable(card.say) ? { stressedSyllable: stressedSyllable(card.say) } : {}),
        },
        status: "revisado",
        review: LEGACY_REVIEW,
        createdOn: LEGACY_DATE,
        updatedOn: LEGACY_DATE,
        source: { deckSlug: deck.slug, kind: card.kind },
      };
      const warnings = warningsFor(card, deck);
      if (warnings.length) meaning.warnings = warnings;
      if (deck.slug === NEW_ENTRIES_SOURCE) applyNewEntry(meaning, card as NewEntry);
      Object.assign(meaning, enriched?.meaning ?? {});
      meanings.push(meaning);
      entryTypes.set(card.id, entryTypeFor(card, deck));

      if (pos === "sustantivo" && card.article) {
        const gender = genderFor(card);
        const head = withoutArticle(card.es);
        const plural = card.article === "los" || card.article === "las";
        const form: VocabularyForm = {
          meaningId: card.id,
          ...(gender ? { gender } : {}),
          articleDef: card.article,
        };
        if (plural) form.plural = head;
        else {
          form.singular = head;
          const p = regularPlural(head);
          if (p) form.plural = p;
        }
        forms.push({ ...form, ...(enriched?.form ?? {}) });
      } else if (enriched?.form) {
        forms.push({ meaningId: card.id, ...enriched.form });
      }

      examples.push({ id: `${card.id}#1`, meaningId: card.id, es: card.example.es, en: card.example.en });
      for (const [i, ex] of (enriched?.examples ?? []).entries()) {
        examples.push({ id: `${card.id}#${i + 2}`, meaningId: card.id, ...ex });
      }
      // Reviewed Pre-A1/A1 enrichment; drafts never reach the catalogue.
      const level = LEVEL_ENRICHMENT[card.id];
      if (level && PUBLISHABLE_STATUSES.includes(level.status)) {
        if (!meaning.definitionEs) meaning.definitionEs = level.definitionEs;
        const start = 2 + (enriched?.examples?.length ?? 0);
        for (const [i, ex] of level.examples.entries()) {
          examples.push({ id: `${card.id}#${start + i}`, meaningId: card.id, ...ex });
        }
        for (const [i, col] of (level.collocations ?? []).entries()) {
          extraCollocations.push({ id: `col-${card.id}-${i + 1}`, meaningId: card.id, ...col });
        }
      }

      for (const form of spain) {
        variants.push({ meaningId: card.id, variety: "es-ES", form, preferredInMexico: false });
      }
      for (const v of enriched?.variants ?? []) variants.push({ meaningId: card.id, ...v });
    }
  }

  const meaningsById = new Map(meanings.map((m) => [m.id, m]));

  // Duplicates: the same Spanish with the same part of speech in two decks.
  // Declared aliases always win; the Spain-vs-Mexico contrast deck repeats
  // words on purpose, so its copies become aliases of the main sense.
  const aliases = new Map<string, string>(Object.entries(ALIASES));
  const byKey = new Map<string, VocabularyMeaning[]>();
  for (const m of meanings) {
    const key = `${withoutArticle(m.es)}|${m.pos}`;
    byKey.set(key, [...(byKey.get(key) ?? []), m]);
  }
  for (const group of byKey.values()) {
    if (group.length < 2) continue;
    const contrast = group.filter((m) => m.source.deckSlug === CONTRAST_DECK);
    const primary = group.find((m) => !contrast.includes(m));
    if (!primary) continue;
    for (const m of contrast) if (!aliases.has(m.id)) aliases.set(m.id, primary.id);
  }

  // Entries: senses that share a headword. Entry ids come from the headword;
  // ENTRY_ID_OVERRIDES pins an id when a headword's spelling is corrected, so
  // ids stay permanent (checked against tests/fixtures/entry-ids.json).
  const entriesByHead = new Map<string, VocabularyMeaning[]>();
  for (const m of meanings) {
    const head = withoutArticle(m.es);
    entriesByHead.set(head, [...(entriesByHead.get(head) ?? []), m]);
  }
  const heads = [...entriesByHead.keys()].sort();
  const usedIds = new Map<string, number>();
  const entries: VocabularyEntry[] = [];
  for (const head of heads) {
    const senses = entriesByHead.get(head)!;
    let id = ENTRY_ID_OVERRIDES[head];
    if (!id) {
      const base = `e-${slug(head) || "x"}`;
      const n = (usedIds.get(base) ?? 0) + 1;
      usedIds.set(base, n);
      id = n === 1 ? base : `${base}-${n}`;
    }
    const first = senses[0];
    entries.push({
      id,
      headword: head,
      entryType: entryTypes.get(first.id)!,
      meaningIds: senses.map((s) => s.id),
      // An entry is published when at least one of its senses is.
      status: senses.some((x) => PUBLISHABLE_STATUSES.includes(x.status)) ? "revisado" : first.status,
      createdOn: senses.map((x) => x.createdOn).sort()[0],
      updatedOn: senses.map((x) => x.updatedOn).sort().reverse()[0],
    });
    for (const s of senses) s.entryId = id;
  }
  const entriesById = new Map(entries.map((e) => [e.id, e]));

  // Course links from the Tarjeta 05 lessons.
  const index = new Map<string, VocabularyMeaning[]>();
  const addKey = (key: string, m: VocabularyMeaning) => {
    if (!key) return;
    const list = index.get(key) ?? [];
    if (!list.includes(m)) index.set(key, [...list, m]);
  };
  for (const m of meanings) {
    if (aliases.has(m.id)) continue;
    addKey(withoutArticle(m.es), m);
    for (const part of m.es.split(/\s*\/\s*/)) addKey(withoutArticle(part), m);
  }
  /**
   * Senses for a curriculum term: the exact form first, then the base form of
   * an inflected one (doctora → doctor, muchas → mucho, estos → este).
   */
  const lookup = (term: string): VocabularyMeaning[] => {
    const key = withoutArticle(term);
    const tries = [key, ...baseForms(key)];
    for (const k of tries) {
      const found = index.get(k);
      if (found?.length) {
        // A term with an article ("el café") is a noun.
        const nouns = ARTICLE.test(normalize(term)) ? found.filter((m) => m.pos === "sustantivo") : [];
        // Prefer the regular decks to the Spain-vs-Mexico contrast copies.
        const regular = (nouns.length ? nouns : found).filter((m) => m.source.deckSlug !== CONTRAST_DECK);
        return regular.length ? regular : nouns.length ? nouns : found;
      }
    }
    return [];
  };
  const courseLinks: VocabularyCourseLink[] = [];
  const gaps: CatalogueGap[] = [];
  const skipped: SkippedTerm[] = [];
  for (const t of curriculumTerms as CurriculumTerm[]) {
    const unit = t.lesson.slice(0, 3);
    const skip = TERM_SKIPS[t.term];
    if (skip) {
      skipped.push({ ...t, reason: skip });
      continue;
    }
    const override = COURSE_LINK_OVERRIDES[`${t.lesson}|${t.term}`] ?? TERM_LINKS[t.term];
    if (override === null) continue; // a person decided this term is not a vocabulary target
    let candidates = override ? [meaningsById.get(override)!].filter(Boolean) : lookup(t.term);
    // Drafts are never linked to lessons: they wait for review.
    const drafts = candidates.filter((m) => !PUBLISHABLE_STATUSES.includes(m.status));
    candidates = candidates.filter((m) => PUBLISHABLE_STATUSES.includes(m.status));
    if (!candidates.length && drafts.length) {
      gaps.push({ ...t, reason: "borrador", candidates: drafts.map((m) => m.id) });
      continue;
    }
    if (!candidates.length) {
      gaps.push({ ...t, reason: "sin-entrada" });
      continue;
    }
    // Prefer words over sentences, then the earliest deck level.
    candidates = [...candidates].sort(
      (a, b) =>
        Number(a.pos === "frase") - Number(b.pos === "frase") ||
        (deckLevel.get(a.source.deckSlug) ?? 9) - (deckLevel.get(b.source.deckSlug) ?? 9),
    );
    const distinct = new Set(candidates.map((c) => normalize(c.en)));
    const needsReview = !override && distinct.size > 1;
    if (needsReview) gaps.push({ ...t, reason: "ambiguo", candidates: candidates.map((c) => c.id) });
    courseLinks.push({
      meaningId: candidates[0].id,
      course: UNIT_COURSE[unit],
      unit,
      lesson: t.lesson,
      role: t.role,
      depth: t.depth,
      source: "tarjeta-05",
      ...(needsReview ? { needsReview } : {}),
    });
  }

  // Level from the curriculum: the earliest unit that introduces the sense as
  // a vocabulary target. Units 1–5 use words only to illustrate sounds, so a
  // receptive mention there does not set a level.
  for (const link of courseLinks) {
    if (link.role !== "introduce" || link.needsReview) continue;
    if (link.depth === "receptivo" && Number(link.unit.slice(1)) <= 5) continue;
    const m = meaningsById.get(link.meaningId)!;
    const level = unitLevel(link.unit);
    if (m.level === null || CEFR_ORDER.indexOf(level) < CEFR_ORDER.indexOf(m.level)) {
      m.level = level;
      m.levelSource = "curriculo";
    }
  }

  // Situations come from the pedagogical groups.
  for (const group of GROUPS) {
    if (!group.situationId) continue;
    for (const section of group.sections) {
      for (const id of section.meaningIds) {
        const m = meaningsById.get(id);
        if (m && !m.situationIds.includes(group.situationId)) m.situationIds.push(group.situationId);
      }
    }
  }

  return {
    entries,
    meanings,
    forms,
    examples,
    variants,
    relations: RELATIONS,
    collocations: [...COLLOCATIONS, ...extraCollocations],
    courseLinks,
    groups: [...GROUPS],
    situations: [...SITUATIONS],
    dialogues: [],
    deckLinks: [],
    commonErrors: COMMON_ERRORS,
    changes: CHANGELOG,
    aliases,
    gaps,
    skipped,
    meaningsById,
    entriesById,
  };
}
