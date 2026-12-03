// The vocabulary data model (Tarjeta 06), split into small entities so that
// each one can grow without touching the others.
//
// Content entities (everything except the learner records at the bottom) live
// in the repository as typed data, reviewed in pull requests and validated in
// CI before they ship (Tarjeta 02 §8, §20.5: content in the repository,
// learner data in the database).
//
// Identity rules (decision R11, approved by Addie on 25 Nov 2026):
//   - The unit of learning is a word *sense* (Blueprint §6.1). Each sense is a
//     VocabularyMeaning, and its id is the id of the card it came from. That
//     id is permanent: it is stored in learners' progress.
//   - A VocabularyEntry groups the senses of one headword (café "coffee" and
//     café "brown"). Entry ids are permanent too (tests/fixtures/entry-ids.json
//     lists every id that has shipped).
//   - Changing a translation, an example or a category never changes an id.

// ---------------------------------------------------------------------------
// Shared vocabularies

export const CEFR_LEVELS = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Cefr = (typeof CEFR_LEVELS)[number];

/** Tarjeta 06 §2A: what kind of item this is. */
export const ENTRY_TYPES = [
  "palabra",
  "expresion",
  "frase",
  "colocacion",
  "construccion",
  /** A sentence frame with a slot: «un cuarto para…», «¿Me da…?» (§16 C5). */
  "patron",
  /** A common question (and the answers it expects): «¿Cómo te llamas?» (§16 C6). */
  "pregunta",
] as const;
export type EntryType = (typeof ENTRY_TYPES)[number];

/**
 * Editorial status. Only "revisado" and "aprobado" can be published or used in
 * a lesson; "borrador" never ships (no AI-written translation reaches learners
 * without review); "archivado" keeps the id alive but hides the item.
 */
export const CONTENT_STATUSES = ["borrador", "revisado", "aprobado", "archivado"] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];
export const PUBLISHABLE_STATUSES: readonly ContentStatus[] = ["revisado", "aprobado"];

export const PARTS_OF_SPEECH = [
  "sustantivo",
  "verbo",
  "adjetivo",
  "adverbio",
  "pronombre",
  "preposicion",
  "conjuncion",
  "interjeccion",
  "numeral",
  "interrogativo",
  "expresion",
  "frase",
] as const;
export type PartOfSpeech = (typeof PARTS_OF_SPEECH)[number];

/**
 * Formality. "vulgar" exists only so such an item can be labelled for
 * recognition at C1 (Tarjeta 04, CU5); it can never be productive, and the
 * validator rejects it below C1.
 */
export const REGISTERS = ["neutro", "formal", "informal", "coloquial", "jerga", "vulgar"] as const;
export type Register = (typeof REGISTERS)[number];

/**
 * Where a form is used. Central-Mexican Spanish is the reference variety;
 * "mx-general" means understood and used across Mexico.
 */
export const VARIETIES = [
  "mx-general",
  "mx-centro",
  "mx-norte",
  "mx-occidente",
  "mx-sureste",
  "mx-yucatan",
  "pan-hispanico",
  "es-ES",
  "rioplatense",
  "caribe",
  "andino",
  "centroamerica",
] as const;
export type Variety = (typeof VARIETIES)[number];

/** How the item sits in Mexican Spanish (Tarjeta 06 §2F). */
export const MEXICAN_USES = ["general", "regional", "poco-usado-en-mexico"] as const;
export type MexicanUse = (typeof MEXICAN_USES)[number];

/**
 * General CEFR progression, or the professional specialization that runs in
 * parallel to it (Tarjeta 06 §16 E; CU4: offered only with a work goal).
 * Professional is never a level: a simple work term can be A2.
 */
export const TRACKS = ["general", "profesional"] as const;
export type Track = (typeof TRACKS)[number];

export type Skill = "Au" | "Or" | "Le" | "Es" | "In";
export type Direction = "receptiva" | "productiva";

// ---------------------------------------------------------------------------
// Content entities

export interface VocabularyEntry {
  /** Permanent id, e.g. "e-cafe". Never reused, never renamed. */
  id: string;
  /** The headword as a learner would look it up (no article). */
  headword: string;
  entryType: EntryType;
  /** Senses of this headword, in teaching order. */
  meaningIds: string[];
  status: ContentStatus;
  createdOn: string;
  updatedOn: string;
}

export interface Pronunciation {
  /** English-reader respelling, stressed syllable in capitals ("keh-REE-ah"). */
  guide: string;
  /** IPA, only where it helps (Tarjeta 06 §2C). */
  ipa?: string;
  /** 1-based index of the stressed syllable, counted from the start. */
  stressedSyllable?: number;
  /** The reference pronunciation; central Mexico unless stated. */
  variety: Variety;
}

export interface Review {
  /** Who reviewed: a person's name or role. Automated checks are not reviewers. */
  by: string;
  on: string;
  note?: string;
}

/** One sense of a word or expression: the concept the learner learns. */
export interface VocabularyMeaning {
  /** Concept id = card id (R11). Permanent. */
  id: string;
  entryId: string;
  /** The Spanish form as taught, without the article (the article is in the form). */
  es: string;
  /** Main meaning in English. */
  en: string;
  /** Other common English renderings of this same sense. */
  secondaryEn?: string[];
  /** A simple Spanish definition, at or below the item's level. */
  definitionEs?: string;
  pos: PartOfSpeech;
  /** e.g. "verbo reflexivo", "sustantivo colectivo", "locución adverbial". */
  subPos?: string;
  /** Nouns: countable (true) or uncountable (false). */
  countable?: boolean;
  /** Verbs: regular (true) or irregular (false). */
  regular?: boolean;

  /**
   * CEFR level. Null until it is assigned for a reason: never guessed
   * (Tarjeta 06 §2E). `levelSource` says where the level came from.
   */
  level: Cefr | null;
  levelSource: "curriculo" | "revision" | "pendiente";
  /** 1 (easy) to 5 (hard), from form, meaning and transfer from English. */
  difficulty?: 1 | 2 | 3 | 4 | 5;
  frequencyBand?: "muy-alta" | "alta" | "media" | "baja";
  priority?: "nucleo" | "apoyo" | "ampliacion";
  /** Meaning ids or grammar codes (G01…) the learner should know first. */
  prerequisites?: string[];
  /** Category ids (see categories.ts); the first is the main one. */
  categoryIds: string[];
  situationIds: string[];

  register: Register;
  /** Varieties where this form is used. */
  regions: Variety[];
  mexicanUse: MexicanUse;
  /** Free-text usage note (the card note), shown to learners. */
  note?: string;
  /** Warnings: double meanings (named, never explained), unnatural in Mexico, etc. */
  warnings?: string[];
  /** True when the item is taught for understanding only (e.g. Spain variants, slang). */
  receptiveOnly?: boolean;
  /** General progression or the parallel professional specialization (§16 E). */
  track: Track;
  /** For phrases and sentences: what the learner does with it (see functions.ts). */
  functionId?: string;
  /**
   * Content version: 1 + the changes recorded for this sense in
   * data/changelog.ts. Evidence can store it so progress is read against the
   * version the learner actually saw.
   */
  version: number;

  pronunciation: Pronunciation;

  status: ContentStatus;
  review?: Review;
  createdOn: string;
  updatedOn: string;

  /** Where the item came from (the existing card and its deck). */
  source: { deckSlug: string; kind: string };
}

export interface VocabularyForm {
  meaningId: string;
  gender?: "masculino" | "femenino" | "comun";
  /** Definite article as taught: el, la, los, las, el / la. */
  articleDef?: string;
  /** Indefinite article: un, una, unos, unas. */
  articleIndef?: string;
  singular?: string;
  plural?: string;
  /** For people and animals with a pair: el doctor / la doctora. */
  masculine?: string;
  feminine?: string;
  /** Verbs: infinitive and the key forms the learner meets first. */
  verb?: { infinitive: string; irregular: boolean; keyForms?: Record<string, string> };
  notes?: string;
}

export interface VocabularyExample {
  id: string;
  meaningId: string;
  es: string;
  en: string;
  /** Where or when you'd say it. */
  context?: string;
  situationId?: string;
  audioId?: string;
}

/**
 * Audio is always recorded by native speakers or pre-generated with a vetted
 * Mexican neural voice (decision D1). Browser speech synthesis is never a
 * source: it was rejected (Tarjeta 02, audio).
 */
export interface VocabularyAudio {
  id: string;
  target: { kind: "meaning" | "form" | "example"; id: string };
  variety: Variety;
  source: "grabacion-nativa" | "voz-neural-pregenerada";
  speed: "normal" | "lenta";
  url: string;
  status: ContentStatus;
}

/** Only where a picture really helps (objects, food, animals, places, visual ideas). */
export interface VocabularyImage {
  id: string;
  meaningId: string;
  src: string;
  alt: string;
  purpose: "objeto" | "alimento" | "animal" | "lugar" | "accion" | "concepto";
  status: ContentStatus;
}

export interface VocabularyCategory {
  id: string;
  nameEs: string;
  nameEn: string;
  /** Set for subcategories. */
  parentId?: string;
}

export const RELATION_TYPES = [
  "familia",
  "sinonimo",
  "antonimo",
  "semantica",
  "falso-amigo",
  "confusion",
  "par-registro",
  "variante-regional",
] as const;
export type RelationType = (typeof RELATION_TYPES)[number];

/** A link between two senses. Symmetric types are stored once. */
export interface VocabularyRelation {
  from: string;
  to: string;
  type: RelationType;
  note?: string;
}

export interface VocabularyCollocation {
  id: string;
  /** The sense the combination is taught with. */
  meaningId: string;
  es: string;
  en: string;
  /** Other senses inside the combination, when they are entries too. */
  withMeaningIds?: string[];
}

export interface VocabularyRegionalVariant {
  meaningId: string;
  variety: Variety;
  /** The form used in that variety (e.g. "coche" in es-ES for "carro"). */
  form: string;
  preferredInMexico: boolean;
  note?: string;
}

export const COURSE_ROLES = ["introduce", "practica", "recicla", "evalua", "expone"] as const;
export type CourseRole = (typeof COURSE_ROLES)[number];

/** Where a sense is taught or reused in the curriculum (Tarjeta 05 lesson ids). */
export interface VocabularyCourseLink {
  meaningId: string;
  course: string;
  unit: string;
  lesson?: string;
  role: CourseRole;
  /** The depth this lesson aims for. */
  depth: "productivo" | "receptivo";
  skill?: Skill;
  situationId?: string;
  activityId?: string;
  /** Where the link came from, e.g. "tarjeta-05". */
  source: string;
  /** True when the match between the lesson's word and the card needs a person to confirm it. */
  needsReview?: boolean;
}

export interface VocabularySituation {
  id: string;
  nameEs: string;
  nameEn: string;
}

/**
 * A pedagogical grouping: words that are used together in one situation,
 * split by what they do (Tarjeta 06 §3, "Agrupación pedagógica").
 */
export interface VocabularyGroup {
  id: string;
  titleEs: string;
  titleEn: string;
  situationId?: string;
  level?: Cefr;
  sections: { kind: GroupSectionKind; meaningIds: string[] }[];
}

export const GROUP_SECTION_KINDS = [
  "personas",
  "objetos",
  "alimentos",
  "lugares",
  "acciones",
  "descripciones",
  "cuerpo",
  "salud",
  "expresiones",
] as const;
export type GroupSectionKind = (typeof GROUP_SECTION_KINDS)[number];

// ---------------------------------------------------------------------------
// Tarjeta 06 §16 (3 Dec 2026): dialogues, decks as views, common errors, versions

/** A communicative function (§16 C8): what a phrase is for. */
export interface CommunicativeFunction {
  id: string;
  nameEs: string;
  nameEn: string;
}

/**
 * A dialogue is not a word (§16 C7): it has speakers and lines. It lives in a
 * lesson; this index links each line to the senses it uses, so the words in
 * a dialogue can be found, reviewed and reused.
 */
export interface VocabularyDialogue {
  /** `${activityId}#d${n}`: permanent as long as the activity id is. */
  id: string;
  lessonId: string;
  unit: string;
  level: Cefr | null;
  track: Track;
  lines: {
    who: string;
    es: string;
    en?: string;
    /** Senses the line's own lesson teaches or practises: a reliable match. */
    meaningIds: string[];
    /**
     * Other known words found by spelling (one clear sense, taught at or below
     * this level). Automatic: good for suggesting review in context, but a
     * person confirms before it's shown as a definition (cuarto «room» vs
     * «un cuarto de cebolla»).
     */
    knownIds?: string[];
  }[];
}

/**
 * A deck is a way of presenting senses, not their identity (§16 D). The deck
 * files still hold the card text; this view says which senses a deck shows
 * and which units teach them, so a deck can be suggested next to a lesson.
 */
export interface VocabularyDeckLink {
  deckSlug: string;
  /** The senses the deck shows (an alias counts as its primary sense). */
  meaningIds: string[];
  track: Track;
  /** Units whose lessons use at least DECK_UNIT_MIN of the deck's senses, most first. */
  units: { unit: string; course: string; count: number }[];
}

export const COMMON_ERROR_KINDS = [
  "falso-amigo",
  "traduccion-literal",
  "genero",
  "articulo",
  "estructura",
  "ser-estar",
  "pronunciacion",
  "sin-equivalente",
] as const;
export type CommonErrorKind = (typeof COMMON_ERROR_KINDS)[number];

/**
 * An English-transfer error (Tarjeta 06 §6). Written as `borrador` and
 * published only after a person reviews it (decision of 3 Dec 2026: human
 * review before any false friend or common error reaches learners).
 */
export interface VocabularyCommonError {
  id: string;
  kind: CommonErrorKind;
  /** The habit, in a few words: «actually → actualmente». */
  error: string;
  /** Why English speakers make it, at a learner's level (English). */
  why: string;
  /** What to say instead. */
  correct: string;
  wrongExample: string;
  fixedExample: string;
  /** Activity code (mastery.ts) that best practises the contrast. */
  activity: string;
  /** Senses involved; review brings them back together. */
  meaningIds: string[];
  /** Lesson error tags (`wrong[].tag`) that mean this error. */
  errorTags: string[];
  level: Cefr;
  status: ContentStatus;
  review?: Review;
}

/**
 * One recorded change to a sense (§13 «registro de cambios importantes»).
 * The test in tests/unit/vocabulary-versions.test.ts fails when a sense's
 * meaning, pronunciation or examples change without an entry here.
 */
export interface VocabularyChange {
  meaningId: string;
  on: string;
  fields: ("sentido" | "pronunciacion" | "ejemplos")[];
  /** What changed and why. */
  summary: string;
  /** A change of meaning: activities that use the sense must be checked. */
  significant: boolean;
  /** The text before the change, kept for history. */
  before?: string;
}
