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
export const ENTRY_TYPES = ["palabra", "expresion", "frase", "colocacion", "construccion"] as const;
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
