// Pedagogical groupings (Tarjeta 06 §3): words used together in one situation,
// split by what they do, so a lesson or a review can present them as a scene
// rather than a list. Groups never replace categories: a word has categories
// (what it is) and may belong to groups (where it is used together).
//
// Every id is an existing sense; the validator checks them. Situations follow
// the Tarjeta 05 scenes (docs/SOBREMESA_CURRICULO_MAESTRO_A1.md).
import type { VocabularyGroup, VocabularySituation } from "./types";

export const SITUATIONS: VocabularySituation[] = [
  { id: "saludos-y-cortesia", nameEs: "Saludar y ser cortés", nameEn: "Greetings and courtesy" },
  { id: "en-el-cafe", nameEs: "En el café", nameEn: "At the café" },
  { id: "en-la-cocina", nameEs: "En la cocina", nameEn: "In the kitchen" },
  { id: "en-casa", nameEs: "En casa", nameEn: "At home" },
  { id: "en-el-mercado", nameEs: "En el mercado y el tianguis", nameEn: "At the market" },
  { id: "de-compras", nameEs: "De compras", nameEn: "Shopping" },
  { id: "en-la-fonda", nameEs: "En la fonda", nameEn: "At the fonda" },
  { id: "por-la-ciudad", nameEs: "Por la ciudad", nameEn: "Around town" },
  { id: "el-clima-y-la-ropa", nameEs: "El clima y la ropa", nameEn: "Weather and clothes" },
  { id: "en-la-farmacia", nameEs: "En la farmacia", nameEn: "At the pharmacy" },
];

export const GROUPS: VocabularyGroup[] = [
  {
    // The example in Tarjeta 06 §3.
    id: "grupo-la-cocina",
    titleEs: "La cocina",
    titleEn: "The kitchen",
    situationId: "en-la-cocina",
    sections: [
      {
        kind: "objetos",
        meaningIds: [
          "basico-cocina-y-utensilios-plato",
          "basico-cocina-y-utensilios-vaso",
          "basico-cocina-y-utensilios-cuchara",
          "basico-cocina-y-utensilios-tenedor",
          "basico-cocina-y-utensilios-taza",
          "ciudad-mesa",
        ],
      },
      { kind: "alimentos", meaningIds: ["basico-comida-arroz", "comida-pollo", "comida-verduras"] },
      {
        kind: "acciones",
        meaningIds: [
          "basico-verbos-comunes-3-cocinar",
          "basico-verbos-comunes-2-cortar",
          "verbos-servir",
          "basico-verbos-comunes-1-lavar",
        ],
      },
      { kind: "descripciones", meaningIds: ["basico-adjetivos-1-caliente", "basico-adjetivos-1-frio", "basico-adjetivos-2-salado"] },
      { kind: "expresiones", meaningIds: ["basico-sentimientos-tener-hambre"] },
    ],
  },
  {
    id: "grupo-en-el-cafe",
    titleEs: "En el café",
    titleEn: "At the café",
    situationId: "en-el-cafe",
    level: "Pre-A1",
    sections: [
      {
        kind: "alimentos",
        meaningIds: ["comida-cafe", "comida-agua", "mercado-jugo", "comida-pan", "mercado-leche", "basico-comida-tortilla"],
      },
      {
        kind: "objetos",
        meaningIds: ["basico-cocina-y-utensilios-taza", "basico-cocina-y-utensilios-vaso", "basico-cocina-y-utensilios-plato"],
      },
      { kind: "expresiones", meaningIds: ["comida-cuenta", "saludos-por-favor", "saludos-gracias"] },
    ],
  },
  {
    id: "grupo-en-el-mercado",
    titleEs: "En el mercado",
    titleEn: "At the market",
    situationId: "en-el-mercado",
    level: "Pre-A1",
    sections: [
      {
        kind: "alimentos",
        meaningIds: [
          "basico-comida-fruta",
          "comida-jitomate",
          "comida-aguacate",
          "basico-comida-frijoles",
          "mercado-chile",
          "mercado-platano",
          "comida-manzana",
          "comida-limon",
        ],
      },
      { kind: "descripciones", meaningIds: ["basico-adjetivos-2-barato", "basico-adjetivos-2-caro"] },
      { kind: "expresiones", meaningIds: ["basico-preguntas-utiles-cuanto-cuesta", "dinero-kilo", "dinero-precio"] },
    ],
  },
  {
    id: "grupo-en-casa",
    titleEs: "En casa",
    titleEn: "At home",
    situationId: "en-casa",
    level: "Pre-A1",
    sections: [
      { kind: "lugares", meaningIds: ["ciudad-casa", "ciudad-cocina", "ciudad-bano", "ciudad-recamara", "ciudad-sala"] },
      {
        kind: "objetos",
        meaningIds: [
          "ciudad-cama",
          "ciudad-mesa",
          "ciudad-silla",
          "ciudad-puerta",
          "ciudad-ventana",
          "basico-la-casa-refrigerador",
        ],
      },
    ],
  },
  {
    id: "grupo-de-compras",
    titleEs: "De compras",
    titleEn: "Shopping",
    situationId: "de-compras",
    level: "A1",
    sections: [
      { kind: "acciones", meaningIds: ["basico-verbos-comunes-2-comprar", "dinero-pagar", "basico-verbos-comunes-2-vender"] },
      {
        kind: "objetos",
        meaningIds: ["dinero-cambio", "dinero-efectivo", "dinero-tarjeta", "basico-cocina-y-utensilios-bolsa"],
      },
      { kind: "descripciones", meaningIds: ["basico-adjetivos-2-barato", "basico-adjetivos-2-caro"] },
      { kind: "expresiones", meaningIds: ["basico-preguntas-utiles-cuanto-cuesta", "dinero-precio"] },
    ],
  },
  {
    id: "grupo-en-la-fonda",
    titleEs: "En la fonda",
    titleEn: "At the fonda",
    situationId: "en-la-fonda",
    level: "A1",
    sections: [
      { kind: "personas", meaningIds: ["basico-comida-mesero"] },
      { kind: "alimentos", meaningIds: ["basico-comida-sopa", "basico-comida-tortilla", "comida-agua", "basico-comida-arroz"] },
      {
        kind: "expresiones",
        meaningIds: ["comida-cuenta", "basico-sentimientos-tener-hambre", "saludos-por-favor", "saludos-gracias"],
      },
    ],
  },
  {
    id: "grupo-por-la-ciudad",
    titleEs: "Por la ciudad",
    titleEn: "Around town",
    situationId: "por-la-ciudad",
    level: "A1",
    sections: [
      {
        kind: "lugares",
        meaningIds: [
          "viaje-calle",
          "basico-lugares-esquina",
          "basico-lugares-cuadra",
          "basico-lugares-parque",
          "basico-salud-farmacia",
          "ciudad-banco",
          "ciudad-mercado",
          "ciudad-tienda",
          "ciudad-parada",
          "dinero-metro",
        ],
      },
      { kind: "objetos", meaningIds: ["viaje-camion"] },
      {
        kind: "descripciones",
        meaningIds: ["basico-transporte-y-direcciones-derecha", "basico-transporte-y-direcciones-izquierda"],
      },
      { kind: "acciones", meaningIds: ["basico-verbos-comunes-1-tomar"] },
    ],
  },
  {
    id: "grupo-saludos-y-cortesia",
    titleEs: "Saludar y ser cortés",
    titleEn: "Greetings and courtesy",
    situationId: "saludos-y-cortesia",
    level: "Pre-A1",
    sections: [
      {
        kind: "expresiones",
        meaningIds: [
          "saludos-hola",
          "saludos-buenos-dias",
          "saludos-gracias",
          "saludos-por-favor",
          "saludos-de-nada",
          "basico-palabras-de-cortesia-con-permiso",
          "saludos-perdon",
          "basico-palabras-de-cortesia-disculpe",
          "saludos-mande",
          "saludos-mucho-gusto",
          "saludos-adios",
          "saludos-hasta-luego",
        ],
      },
    ],
  },
  {
    id: "grupo-el-clima-y-la-ropa",
    titleEs: "El clima y la ropa",
    titleEn: "Weather and clothes",
    situationId: "el-clima-y-la-ropa",
    level: "A1",
    sections: [
      { kind: "expresiones", meaningIds: ["basico-naturaleza-y-clima-hace-calor", "basico-naturaleza-y-clima-hace-frio"] },
      {
        kind: "objetos",
        meaningIds: [
          "ropa-chamarra",
          "ropa-sueter",
          "ropa-playera",
          "basico-ropa-sombrero",
          "extra-objetos-y-materiales-paraguas",
        ],
      },
    ],
  },
  {
    id: "grupo-en-la-farmacia",
    titleEs: "En la farmacia",
    titleEn: "At the pharmacy",
    situationId: "en-la-farmacia",
    level: "A1",
    sections: [
      { kind: "lugares", meaningIds: ["basico-salud-farmacia"] },
      { kind: "personas", meaningIds: ["basico-salud-doctor"] },
      { kind: "cuerpo", meaningIds: ["cuerpo-cabeza", "cuerpo-estomago"] },
      { kind: "salud", meaningIds: ["basico-salud-fiebre", "basico-salud-tos", "basico-salud-gripa", "basico-salud-pastilla"] },
    ],
  },
];
