// Curated additions to the catalogue: fields the cards do not carry, chosen by
// a person. Every key is an existing card id; the validator rejects unknown
// ids, so a typo cannot silently do nothing.
//
// The eight entries in ENRICHED are the worked examples of the vocabulary
// standard (docs/SOBREMESA_ESTANDAR_DE_VOCABULARIO.md §15). Everything marked
// [V] waits for specialist validation; until then these entries stay
// "revisado", never "aprobado".
import type {
  VocabularyCollocation,
  VocabularyExample,
  VocabularyForm,
  VocabularyMeaning,
  VocabularyRegionalVariant,
  VocabularyRelation,
} from "./types";

export interface Enrichment {
  meaning?: Partial<Omit<VocabularyMeaning, "id" | "entryId" | "es" | "source">>;
  form?: Partial<Omit<VocabularyForm, "meaningId">>;
  examples?: Omit<VocabularyExample, "id" | "meaningId">[];
  variants?: Omit<VocabularyRegionalVariant, "meaningId">[];
}

const EXAMPLE_REVIEW = {
  by: "estándar de vocabulario (Tarjeta 06)",
  on: "2026-11-25",
  note: "Entrada de ejemplo, ampliada a mano. Pendiente de validación lingüística especializada [V].",
};

export const ENRICHED: Record<string, Enrichment> = {
  "comida-cafe": {
    meaning: {
      definitionEs: "Bebida caliente que se prepara con granos de café tostados y molidos.",
      secondaryEn: ["a (cup of) coffee"],
      countable: false,
      difficulty: 1,
      frequencyBand: "muy-alta",
      priority: "nucleo",
      pronunciation: { guide: "kah-FEH", ipa: "kaˈfe", stressedSyllable: 2, variety: "mx-centro" },
      review: EXAMPLE_REVIEW,
      updatedOn: "2026-11-25",
    },
    form: { gender: "masculino", articleDef: "el", articleIndef: "un", singular: "café", plural: "cafés" },
    examples: [
      {
        es: "¿Me da un café con leche, por favor?",
        en: "Could I have a coffee with milk, please?",
        context: "Pedir en una cafetería o una fonda.",
        situationId: "en-el-cafe",
      },
      { es: "En la mañana tomo café de olla.", en: "In the morning I drink café de olla.", context: "Hablar de la rutina." },
    ],
  },
  "colores-cafe": {
    meaning: {
      definitionEs: "Color como el de la tierra o el chocolate.",
      difficulty: 2,
      frequencyBand: "alta",
      priority: "nucleo",
      warnings: [
        "En México el color se dice «café»; «marrón» se entiende, pero suena a España.",
        "En México se oye «ojos cafés» con plural, aunque «café» como color también se usa invariable [V].",
      ],
      review: EXAMPLE_REVIEW,
      updatedOn: "2026-11-25",
    },
    variants: [{ variety: "es-ES", form: "marrón", preferredInMexico: false, note: "Se entiende; poco natural en México." }],
  },
  "ciudad-mesa": {
    meaning: {
      definitionEs: "Mueble con una superficie plana y patas, para comer, trabajar o poner cosas.",
      countable: true,
      difficulty: 1,
      frequencyBand: "muy-alta",
      priority: "nucleo",
      pronunciation: { guide: "MEH-sah", ipa: "ˈmesa", stressedSyllable: 1, variety: "mx-centro" },
      review: EXAMPLE_REVIEW,
      updatedOn: "2026-11-25",
    },
    form: { gender: "femenino", articleDef: "la", articleIndef: "una", singular: "mesa", plural: "mesas" },
    examples: [
      {
        es: "¿Me ayudas a poner la mesa?",
        en: "Can you help me set the table?",
        context: "En casa, antes de comer.",
        situationId: "en-la-cocina",
      },
    ],
  },
  "basico-verbos-comunes-1-tomar": {
    meaning: {
      definitionEs: "Agarrar algo con la mano. También: beber, y usar un transporte.",
      secondaryEn: ["to drink", "to catch (a bus, the metro)"],
      subPos: "verbo transitivo",
      regular: true,
      difficulty: 2,
      frequencyBand: "muy-alta",
      priority: "nucleo",
      warnings: ["En México «tomar» es lo habitual para bebidas y transporte; «coger» no se usa (tiene otro sentido)."],
      review: EXAMPLE_REVIEW,
      updatedOn: "2026-11-25",
    },
    form: {
      verb: {
        infinitive: "tomar",
        irregular: false,
        keyForms: { yo: "tomo", tú: "tomas", "él/ella/usted": "toma", nosotros: "tomamos", "ellos/ustedes": "toman" },
      },
    },
    examples: [
      { es: "Tomo el camión a las siete.", en: "I catch the bus at seven.", context: "Contar la rutina.", situationId: "por-la-ciudad" },
      { es: "¿Qué vas a tomar?", en: "What are you going to have (to drink)?", context: "En la fonda o con amigos." },
    ],
  },
  "comida-jitomate": {
    meaning: {
      definitionEs: "Fruto rojo y jugoso que se usa en salsas y ensaladas.",
      countable: true,
      difficulty: 2,
      frequencyBand: "alta",
      priority: "nucleo",
      // Central-Mexican reference usage (Tarjeta 04 §10.6, category 1), understood across Mexico;
      // the northern variant is recorded below rather than hiding it.
      regions: ["mx-general"],
      mexicanUse: "general",
      warnings: [
        "Es la forma de referencia (centro de México); en el norte se dice «tomate» para el rojo [V].",
        "En el centro, «tomate» (o «tomate verde») suele ser el tomate verde de la salsa verde [V].",
      ],
      review: EXAMPLE_REVIEW,
      updatedOn: "2026-11-25",
    },
    form: { gender: "masculino", articleDef: "el", articleIndef: "un", singular: "jitomate", plural: "jitomates" },
    examples: [
      {
        es: "Deme un kilo de jitomate, por favor.",
        en: "A kilo of tomatoes, please.",
        context: "Comprar en el mercado.",
        situationId: "en-el-mercado",
      },
    ],
    variants: [
      { variety: "mx-norte", form: "tomate", preferredInMexico: true, note: "Norte de México [V]." },
      { variety: "es-ES", form: "tomate", preferredInMexico: false },
    ],
  },
  "saludos-mande": {
    meaning: {
      definitionEs: "Respuesta cortés cuando alguien te llama o cuando no oíste bien.",
      secondaryEn: ["yes? (when called)"],
      subPos: "fórmula de cortesía",
      difficulty: 1,
      frequencyBand: "muy-alta",
      priority: "nucleo",
      warnings: ["Muy mexicano y cortés. Fuera de México puede sonar extraño; allí se dice «¿Perdón?» o «¿Cómo?»."],
      review: EXAMPLE_REVIEW,
      updatedOn: "2026-11-25",
    },
    examples: [
      {
        es: "—¡Ana! —¿Mande? —Ven, por favor.",
        en: "“Ana!” “Yes?” “Come here, please.”",
        context: "Responder cuando te llaman.",
        situationId: "saludos-y-cortesia",
      },
    ],
    variants: [{ variety: "pan-hispanico", form: "¿Perdón?", preferredInMexico: false, note: "También se usa en México." }],
  },
  "basico-sentimientos-tener-hambre": {
    meaning: {
      definitionEs: "Sentir ganas de comer.",
      subPos: "expresión con tener",
      difficulty: 2,
      frequencyBand: "muy-alta",
      priority: "nucleo",
      warnings: ["Se dice «tengo hambre», no «estoy hambre»: en español el hambre se tiene."],
      review: EXAMPLE_REVIEW,
      updatedOn: "2026-11-25",
    },
    examples: [
      {
        es: "Tengo mucha hambre. ¿Vamos a la fonda?",
        en: "I'm really hungry. Shall we go to the fonda?",
        context: "Proponer ir a comer.",
        situationId: "en-la-fonda",
      },
    ],
  },
  "viaje-camion": {
    meaning: {
      definitionEs: "Vehículo grande de transporte público; también, vehículo para llevar carga.",
      secondaryEn: ["truck"],
      countable: true,
      difficulty: 2,
      frequencyBand: "muy-alta",
      priority: "nucleo",
      warnings: ["En México «camión» es el autobús de la ciudad; en otros países solo significa vehículo de carga."],
      review: EXAMPLE_REVIEW,
      updatedOn: "2026-11-25",
    },
    form: { gender: "masculino", articleDef: "el", articleIndef: "un", singular: "camión", plural: "camiones" },
    examples: [
      {
        es: "¿Este camión pasa por el centro?",
        en: "Does this bus go through the town centre?",
        context: "Preguntar en la parada.",
        situationId: "por-la-ciudad",
      },
    ],
    variants: [
      { variety: "es-ES", form: "autobús", preferredInMexico: false, note: "También se entiende y se usa en México." },
      { variety: "rioplatense", form: "colectivo", preferredInMexico: false },
      { variety: "caribe", form: "guagua", preferredInMexico: false, note: "Cuba, Puerto Rico, República Dominicana [V]." },
    ],
  },
};

/** Headword → entry id, to keep an entry id when the headword's spelling changes. */
export const ENTRY_ID_OVERRIDES: Record<string, string> = {
  // Keys are normalised headwords (lower case, no article or ¿?¡! marks), as withoutArticle() gives them.
  // Mexican Spanish pass (roadmap item 8, PR #21): headwords corrected, ids kept.
  elevador: "e-ascensor",
  "boleto redondo": "e-billete",
  "contrato por tiempo indeterminado": "e-contrato-indefinido",
  "cuánto cuestan los jitomates": "e-cuanto-cuestan-los-tomates",
  "medio tiempo": "e-media-jornada",
  "por si las dudas": "e-por-las-dudas",
  "te paso a recoger": "e-te-paso-a-buscar",
  "todo derecho": "e-todo-recto",
};

/**
 * Duplicate sense → primary sense. Progress is stored under the primary id;
 * both card ids stay valid. (The Spain-vs-Mexico contrast deck is aliased
 * automatically.)
 */
export const ALIASES: Record<string, string> = {
  "basico-adjetivos-1-contento": "basico-como-estas-contento-contenta",
  "basico-salud-enfermo": "basico-como-estas-enfermo-enferma",
  "basico-adjetivos-1-ocupado": "basico-como-estas-ocupado-ocupada",
  "avanzado-deportes-futbol": "tiempo-libre-futbol",
  "avanzado-deportes-futbol-americano": "extra-tiempo-libre-deportes-y-cultura-futbol-americano",
  "extra-conectores-y-adverbios-desafortunadamente": "medio-adverbios-desafortunadamen-te",
};

export const RELATIONS: VocabularyRelation[] = [
  { from: "comida-cafe", to: "colores-cafe", type: "confusion", note: "Misma palabra: la bebida y el color." },
  { from: "basico-verbos-comunes-1-tomar", to: "local-ojo-espana-y-doble-sentido-agarrar-tomar", type: "sinonimo" },
  { from: "basico-adjetivos-2-barato", to: "basico-adjetivos-2-caro", type: "antonimo" },
  { from: "basico-adjetivos-1-caliente", to: "basico-adjetivos-1-frio", type: "antonimo" },
  { from: "basico-transporte-y-direcciones-derecha", to: "basico-transporte-y-direcciones-izquierda", type: "antonimo" },
  {
    from: "basico-transporte-y-direcciones-derecha",
    to: "basico-transporte-y-direcciones-izquierda",
    type: "confusion",
    note: "Se confunden al seguir indicaciones.",
  },
  { from: "saludos-perdon", to: "basico-palabras-de-cortesia-disculpe", type: "semantica" },
  { from: "basico-palabras-de-cortesia-con-permiso", to: "basico-palabras-de-cortesia-disculpe", type: "semantica" },
];

export const COLLOCATIONS: VocabularyCollocation[] = [
  { id: "col-tomar-un-cafe", meaningId: "basico-verbos-comunes-1-tomar", es: "tomar un café", en: "to have a coffee", withMeaningIds: ["comida-cafe"] },
  { id: "col-tomar-el-camion", meaningId: "basico-verbos-comunes-1-tomar", es: "tomar el camión", en: "to catch the bus", withMeaningIds: ["viaje-camion"] },
  { id: "col-tomar-agua", meaningId: "basico-verbos-comunes-1-tomar", es: "tomar agua", en: "to drink water", withMeaningIds: ["comida-agua"] },
  { id: "col-cafe-con-leche", meaningId: "comida-cafe", es: "café con leche", en: "coffee with milk", withMeaningIds: ["mercado-leche"] },
  { id: "col-cafe-de-olla", meaningId: "comida-cafe", es: "café de olla", en: "café de olla (spiced pot coffee)" },
  { id: "col-poner-la-mesa", meaningId: "ciudad-mesa", es: "poner la mesa", en: "to set the table" },
  { id: "col-levantar-la-mesa", meaningId: "ciudad-mesa", es: "levantar la mesa", en: "to clear the table" },
  { id: "col-tener-mucha-hambre", meaningId: "basico-sentimientos-tener-hambre", es: "tener mucha hambre", en: "to be very hungry" },
  { id: "col-salsa-de-jitomate", meaningId: "comida-jitomate", es: "salsa de jitomate", en: "tomato sauce" },
  { id: "col-parada-del-camion", meaningId: "viaje-camion", es: "la parada del camión", en: "the bus stop", withMeaningIds: ["ciudad-parada"] },
];

/**
 * "lesson|term" → the sense a person chose for that curriculum term, or null
 * when the term is not a vocabulary target (e.g. a metalinguistic word).
 */
export const COURSE_LINK_OVERRIDES: Record<string, string | null> = {
  // café: the drink in the sound and food lessons, the colour in the colour lessons.
  "U03.L05|café": "comida-cafe",
  "U04.L05|café": "comida-cafe",
  "U04.L08|café": "comida-cafe",
  "U06.L05|café": "colores-cafe",
  "U06.L06|el café": "comida-cafe",
  "U06.L11|café": "comida-cafe",
  "U09.L03|café": "colores-cafe",
  // bueno: the adjective, not the Mexican «¿Bueno?» on the phone.
  "U04.L03|bueno": "descripciones-bueno",
  "U09.L04|bueno": "descripciones-bueno",
  "U09.L05|bueno": "descripciones-bueno",
  // ¿verdad? as a tag question.
  "U11.L04|¿verdad?": "medio-para-conversar-verdad",
};
