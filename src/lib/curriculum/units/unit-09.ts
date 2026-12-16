// Unit 9 — Adjetivos y concordancia (Course PA.2, Pre-A1), and the final check of Pre-A1.
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §3, Unidad 9 (U09.L01–L08).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// "Pre-A1 grammar" (C05-M1): agreement (G04) and position (G120) are taught
// and practised, but reach mastery only through use in A1. Adjectives as
// vocabulary can reach mastery here. U09.L08 is the course-mode final check of
// Pre-A1; its skip mode (D3) is src/lib/curriculum/placement.ts (/comprobacion).
import { aloud, bank, check, fromGuide, meaning, pick, say, sayIt } from "../build";
import type { Lesson, OrderActivity, TypeActivity, Unit } from "../types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_09_CONTENT_KEY = "sobremesa-lesson-content-u09";

const CARD = {
  rojo: "colores-rojo",
  azul: "colores-azul",
  verde: "colores-verde",
  amarillo: "colores-amarillo",
  blanco: "colores-blanco",
  negro: "colores-negro",
  cafeColor: "colores-cafe",
  grande: "descripciones-grande",
  chico: "basico-adjetivos-1-chico",
  bonito: "basico-adjetivos-1-bonito",
  barato: "basico-adjetivos-2-barato",
  feliz: "sentimientos-feliz",
  facil: "basico-adjetivos-1-facil",
  dificil: "basico-adjetivos-2-dificil",
  mucho: "palabras-mucho",
  poco: "palabras-poco",
  nuevo: "descripciones-nuevo",
  viejo: "descripciones-viejo",
  feo: "basico-adjetivos-1-feo",
  caro: "basico-adjetivos-2-caro",
  alto: "basico-adjetivos-1-alto",
  bajo: "basico-adjetivos-1-bajo",
  bueno: "descripciones-bueno",
  malo: "descripciones-malo",
  rico: "basico-adjetivos-1-rico",
  mayor: "basico-adjetivos-1-mayor",
  joven: "basico-adjetivos-1-joven",
  pequeno: "descripciones-pequeno",
  largo: "basico-adjetivos-1-largo",
  comoEs: "v-como-es",
  carro: "basico-transporte-y-direcciones-carro",
  mochila: "basico-escuela-mochila",
  casa: "ciudad-casa",
  silla: "ciudad-silla",
  mesa: "ciudad-mesa",
  manzana: "comida-manzana",
  platano: "mercado-platano",
  tortilla: "basico-comida-tortilla",
  pan: "comida-pan",
  vaso: "basico-cocina-y-utensilios-vaso",
  gato: "animales-gato",
  perro: "animales-perro",
  cuarto: "ciudad-cuarto",
  cama: "ciudad-cama",
  hay: "verbos-hay",
  comoTeLlamas: "saludos-como-te-llamas",
  comoSeLlama: "basico-nombres-y-presentaciones-como-se-llama",
  buenasTardes: "saludos-buenas-tardes",
  muchoGusto: "saludos-mucho-gusto",
  comoSeEscribe: "local-frases-para-aprender-como-se-escribe",
  queso: "comida-queso",
  farmacia: "basico-salud-farmacia",
  llave: "ciudad-llave",
} as const;

export const UNIT_09_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Builders

/** Write a noun phrase with full agreement (TS; Pre-A1 grammar for G04). */
function phrase(id: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, prompt, answers, "G04", explanation, { placeholder: "la… / los…", ...extra });
}

function build(id: string, concept: string, prompt: string, items: string[], explanation: string): OrderActivity {
  return { id, kind: "order", step: 4, activityType: "GU", concept, direction: "productiva", skill: "Es", prompt, items, explanation };
}

function own(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, prompt, answers, concept, explanation, { step: 6, activityType: "OP", placeholder: "tu frase", ...extra });
}

const wrapup = (id: string, learned: string[], comesBack: string[]) => ({ id, kind: "wrapup" as const, step: 7 as const, learned, comesBack });

const gender = (feedback: string) => ({ feedback, tag: "concordancia-genero" });
const number = (feedback: string) => ({ feedback, tag: "concordancia-numero" });

// ---------------------------------------------------------------------------
// U09.L01

const L01: Lesson = {
  id: "U09.L01",
  slug: "u09-l01",
  title: "Qué hacen los adjetivos",
  profile: "GR",
  minutes: "6–8",
  objective: "Find the adjective and the noun it describes in new phrases, and add an adjective to a noun to say which one.",
  version: "1",
  after: ["U08.L09"],
  activities: [
    {
      id: "U09.L01.a01",
      kind: "explain",
      step: 1,
      title: "Three backpacks",
      concepts: ["G108", CARD.comoEs],
      blocks: [
        { kind: "examples", items: [{ es: "la mochila azul" }, { es: "la mochila verde" }, { es: "la mochila negra" }] },
        {
          kind: "text",
          text: "An adjective tells you what a noun is like: its colour, its size, how it looks. In *la mochila azul*, *azul* tells you which backpack. An adjective always belongs to a noun. *¿Qué es?* — *una mochila* (the noun). *¿Cómo es?* (what's it like?) — *azul* (the adjective).",
        },
        { kind: "note", text: "*Un café* is the drink; *una mochila café* is a brown backpack: the same word, two jobs. Next lesson: adjectives change to match their noun." },
      ],
    },
    pick("U09.L01.a02", "G108", "*un gato chico*: which word says what the cat is like?", ["chico", "gato", "un"], 0, "*Chico* (small) describes *gato*."),
    pick("U09.L01.a03", "G108", "In *la casa grande*, *grande* describes…", ["casa", "la"], 0, "The adjective belongs to the noun, *casa*."),
    say("U09.L01.a04", "*El lápiz ___* — the pencil is yellow. *Escribe* the colour.", ["amarillo"], CARD.amarillo, "*el lápiz amarillo*"),
    say("U09.L01.a05", "*El libro ___* — the book is green. *Escribe* the colour.", ["verde"], CARD.verde, "*el libro verde*"),
    say("U09.L01.a06", "*El perro ___* — the dog is brown (Mexico). *Escribe* the colour.", ["café"], CARD.cafeColor, "*el perro café*", {
      accepted: [{ answer: "marrón", feedback: "Right in Spain. In Mexico: *café*.", tag: "variante" }],
    }),
    own("U09.L01.a07", CARD.mochila, "At school there are three backpacks; yours is the green one. *Escribe* which one, so they give it to you.", ["la mochila verde"], "*la mochila verde*", {
      answers: ["la mochila verde", "es la mochila verde", "mi mochila es la verde", "la verde"],
      wrong: [{ answer: "la verde mochila", feedback: "Colour after the noun: *la mochila verde*.", tag: "posicion-adj" }],
      placeholder: "la mochila…",
    }),
    wrapup("U09.L01.a08", ["An adjective says what a noun is like, and belongs to it.", "*¿Qué es?* (the noun) / *¿Cómo es?* (the adjective)."], ["Next: adjectives that change to match."]),
  ],
};

// ---------------------------------------------------------------------------
// U09.L02

const L02: Lesson = {
  id: "U09.L02",
  slug: "u09-l02",
  title: "Adjetivos que cambian: -o, -a, -os, -as",
  profile: "GR",
  minutes: "7–9",
  objective: "Make four-form adjectives agree with the noun's group and number.",
  version: "1",
  after: ["U09.L01"],
  activities: [
    {
      id: "U09.L02.a01",
      kind: "explain",
      step: 1,
      title: "Rojo, roja, rojos, rojas",
      concepts: ["G04", CARD.carro, CARD.barato],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "un carro rojo", en: "masculine, one" },
            { es: "una casa roja", en: "feminine, one" },
            { es: "unos zapatos rojos", en: "masculine, more" },
            { es: "unas sillas rojas", en: "feminine, more" },
          ],
        },
        {
          kind: "text",
          text: "Adjectives ending in *-o* have four forms: *rojo, roja, rojos, rojas*. The adjective copies its noun: masculine or feminine, one or more. English adjectives never change (*a red car, red chairs*); Spanish adjectives do.",
        },
      ],
    },
    {
      id: "U09.L02.a02",
      kind: "explain",
      step: 2,
      title: "It copies the noun's group, not its last letter",
      concepts: ["G04"],
      blocks: [
        { kind: "examples", items: [{ es: "el día bonito" }, { es: "el mapa blanco" }, { es: "la mano blanca" }, { es: "la foto bonita" }, { es: "el agua fría", en: "agua is feminine" }] },
        { kind: "note", text: "To recognise: an adjective describing a masculine and a feminine noun together goes masculine plural: *un perro y una vaca negros*." },
      ],
    },
    check("U09.L02.a03", "G04", "Which is right?", ["el día bonito", "el día bonita"], 0, "*Día* is masculine (*el día*): *bonito*.", {
      wrong: { 1: { feedback: "Copy the group, not the last letter: *el día* is masculine, *bonito*.", tag: "concordancia-genero" } },
    }),
    check("U09.L02.a04", "G04", "Which is right?", ["las sillas rojas", "las sillas roja"], 0, "More than one: *rojas*.", { wrong: { 1: number("The adjective changes for number too: *rojas*.") } }),
    build("U09.L02.a05", "G04", "Build “the yellow bananas”.", ["los", "plátanos", "amarillos"], "*los plátanos amarillos*: all masculine, all plural."),
    phrase("U09.L02.a06", "*el plátano amarillo* → more than one. *Escribe* the phrase.", ["los plátanos amarillos"], "*los plátanos amarillos*", {
      wrong: [{ answer: "los plátanos amarillo", ...number("The adjective goes plural too: *amarillos*.") }],
    }),
    phrase("U09.L02.a07", "Two red apples (the apples). *Escribe* it with *las*.", ["las manzanas rojas"], "*las manzanas rojas*", {
      wrong: [{ answer: "las manzanas rojos", ...gender("*Manzana* is feminine: *rojas*.") }, { answer: "las manzanas roja", ...number("More than one: *rojas*.") }],
    }),
    phrase("U09.L02.a08", "The white hand. *Escribe* it with *la*.", ["la mano blanca"], "*la mano blanca*: *mano* is feminine.", {
      wrong: [{ answer: "la mano blanco", ...gender("*La mano* is feminine: *blanca*.") }],
    }),
    phrase("U09.L02.a09", "A cheap pen (*la pluma*). *Escribe* it with *una*.", ["una pluma barata"], "*una pluma barata*", {
      wrong: [{ answer: "una pluma barato", ...gender("*Pluma* is feminine: *barata*.") }],
    }),
    say("U09.L02.a10", "Fix it: *la mesa negro*. *Escribe* the right phrase.", ["la mesa negra"], "G04", "*la mesa negra*: *mesa* is feminine.", { placeholder: "la mesa…" }),
    own("U09.L02.a11", "G04", "A market list for someone who doesn't know the fruit: the yellow bananas and the red apples. *Escribe* both, joined by *y*.", ["los plátanos amarillos y las manzanas rojas"], "*los plátanos amarillos y las manzanas rojas*", {
      pattern: "^los pl[aá]tanos amarillos,? y las manzanas rojas$|^las manzanas rojas,? y los pl[aá]tanos amarillos$",
      placeholder: "los plátanos…",
    }),
    wrapup("U09.L02.a12", ["*-o* adjectives: *rojo, roja, rojos, rojas*.", "They copy the noun's group: *el día bonito, la mano blanca*."], ["Next: adjectives with only two forms."]),
  ],
};

// ---------------------------------------------------------------------------
// U09.L03

const L03: Lesson = {
  id: "U09.L03",
  slug: "u09-l03",
  title: "Adjetivos que no cambian de género",
  profile: "GR",
  minutes: "7–9",
  objective: "Use two-form adjectives with masculine and feminine nouns, and make them plural.",
  version: "1",
  after: ["U09.L02"],
  activities: [
    {
      id: "U09.L03.a01",
      kind: "explain",
      step: 1,
      title: "Grande, azul, feliz",
      concepts: ["G04", "G02", CARD.feliz, CARD.facil, CARD.dificil],
      blocks: [
        { kind: "examples", items: [{ es: "un carro grande, una casa grande" }, { es: "el lápiz azul, la silla azul" }, { es: "una niña feliz, un niño feliz" }] },
        {
          kind: "text",
          text: "Adjectives ending in *-e* or a consonant usually have one form for masculine and feminine. They still change for plural, with the noun rules: *-s* after a vowel (*grandes, verdes*), *-es* after a consonant (*azules, difíciles*), and *z* becomes *c* (*feliz → felices*).",
        },
        {
          kind: "note",
          text: "*fácil → fáciles* and *difícil → difíciles* keep the mark; *felices* has none. Some consonant words do change (*español → española*, *trabajador → trabajadora*): Units 10 and 12. *Café* as a colour: *un perro café, una mesa café*; in Mexico, plural *cafés*.",
        },
      ],
    },
    check("U09.L03.a02", "G04", "A big house:", ["una casa grande", "una casa granda"], 0, "*Grande* has one form for both: *una casa grande*.", {
      wrong: { 1: { feedback: "*Grande* doesn't change for feminine.", tag: "concordancia-genero" } },
    }),
    check("U09.L03.a03", "G02", "Blue chairs:", ["sillas azules", "sillas azuls"], 0, "After a consonant: *-es*, *azules*.", { wrong: { 1: { feedback: "After a consonant: *azules*.", tag: "plural-consonante" } } }),
    bank("U09.L03.a12", "G04", "*verde*: four forms or two?", ["four: verdo, verda, verdos, verdas", "two: verde, verdes"], 1, "Adjectives ending in *-e* have two forms: *un libro verde, una casa verde, unos libros verdes*."),
    phrase("U09.L03.a04", "*la silla azul* → more than one. *Escribe* the phrase.", ["las sillas azules"], "*las sillas azules*", {
      listen: { text: "las sillas azules", prompt: "*Escucha*. *Escribe* the phrase.", note: "A noun phrase; the plural -s clearly audible." },
      wrong: [{ answer: "las sillas azuls", feedback: "After a consonant: *azules*.", tag: "plural-consonante" }, { answer: "las sillas azul", ...number("Plural: *azules*.") }],
    }),
    phrase("U09.L03.a05", "*un niño feliz* → more than one. *Escribe* the phrase.", ["unos niños felices"], "*unos niños felices*: *z* → *c*.", {
      wrong: [{ answer: "unos niños felizes", feedback: "*z* → *c*: *felices*.", tag: "plural-z" }],
    }),
    phrase("U09.L03.a06", "*un libro difícil* → more than one. *Escribe* the phrase.", ["unos libros difíciles"], "*unos libros difíciles*, with the mark.", {
      listen: { text: "unos libros difíciles", prompt: "*Escucha*. *Escribe* the phrase.", note: "A noun phrase." },
    }),
    say("U09.L03.a07", "Easy — *escribe* the adjective in Spanish.", ["fácil"], CARD.facil, "*fácil*: *un libro fácil*."),
    say("U09.L03.a08", "Happy — *escribe* the adjective in Spanish.", ["feliz"], CARD.feliz, "*feliz*; plural *felices*."),
    phrase("U09.L03.a09", "A green lime (*el limón*). *Escribe* it with *un*.", ["un limón verde"], "*un limón verde*"),
    own("U09.L03.a10", "G04", "Lost and found: your keys are big. *Escribe* them with *unas*.", ["unas llaves grandes"], "*unas llaves grandes*", {
      wrong: [{ answer: "unas llaves grande", ...number("Plural: *grandes*.") }],
      placeholder: "unas llaves…",
    }),
    wrapup("U09.L03.a11", ["*-e* and consonant adjectives: one form for both groups.", "Plural with the noun rules: *grandes, azules, felices, difíciles*."], ["Next: before or after the noun?"]),
  ],
};

// ---------------------------------------------------------------------------
// U09.L04

const L04: Lesson = {
  id: "U09.L04",
  slug: "u09-l04",
  title: "¿Antes o después del sustantivo?",
  profile: "GR",
  minutes: "6–8",
  objective: "Put describing adjectives after the noun, and numbers and mucho/poco before it; recognise buen, mal, gran before a noun.",
  version: "1",
  after: ["U09.L03"],
  activities: [
    {
      id: "U09.L04.a01",
      kind: "explain",
      step: 1,
      title: "Count before, describe after",
      concepts: ["G120", CARD.mucho, CARD.poco],
      blocks: [
        {
          kind: "text",
          text: "Describing words usually go after the noun: *un carro rojo*. Words that count or say how much go before: *dos carros, muchos carros, pocos carros*. Together: *dos carros rojos*.",
        },
        { kind: "examples", items: [{ es: "muchos libros, muchas sillas", en: "many" }, { es: "poco pan, poca leche", en: "not much" }, { es: "tres sillas blancas" }] },
        {
          kind: "note",
          text: "To recognise: *bueno → buen*, *malo → mal*, *grande → gran* before a noun: *un buen libro, un mal día, una gran familia*. *Una gran casa* is a great house; *una casa grande*, a big one. For now, the adjective after the noun is the safe choice. *Muy* never changes (*muy grande*); *mucho* does (*mucha leche*).",
        },
      ],
    },
    check("U09.L04.a02", "G120", "Which order is right?", ["dos gatos negros", "dos negros gatos", "gatos dos negros"], 0, "Number before, colour after.", {
      wrong: { 1: { feedback: "Colour after the noun: *dos gatos negros*.", tag: "posicion-adj" }, 2: { feedback: "Numbers go before: *dos gatos negros*.", tag: "posicion-numero" } },
    }),
    check("U09.L04.a03", CARD.mucho, "Lots of apples:", ["muchas manzanas", "mucho manzanas", "muy manzanas"], 0, "*Mucho* agrees: *muchas manzanas*.", {
      wrong: { 1: { feedback: "*Mucho* agrees: feminine plural, *muchas*.", tag: "concordancia-genero" }, 2: { feedback: "*Muy* goes with adjectives (*muy grande*). With nouns: *muchas*.", tag: "muy-mucho" } },
    }),
    build("U09.L04.a04", "G120", "Build “two black cats”.", ["dos", "gatos", "negros"], "*dos gatos negros*"),
    phrase("U09.L04.a05", "Four yellow bananas. *Escribe* it with the number in words.", ["cuatro plátanos amarillos"], "*cuatro plátanos amarillos*", {
      wrong: [{ answer: "cuatro amarillos plátanos", feedback: "Colour after the noun.", tag: "posicion-adj" }],
      placeholder: "cuatro…",
    }),
    phrase("U09.L04.a06", "Three green chairs. *Escribe* it in Spanish.", ["tres sillas verdes"], "*tres sillas verdes*", { placeholder: "tres…" }),
    say("U09.L04.a07", "A lot of tortillas. *Escribe* it in Spanish.", ["muchas tortillas"], CARD.mucho, "*muchas tortillas*", {
      wrong: [{ answer: "muchos tortillas", ...gender("*Tortilla* is feminine: *muchas*.") }, { answer: "mucho tortillas", ...gender("*Mucho* agrees: *muchas*.") }],
    }),
    say("U09.L04.a08", "Not much bread. *Escribe* it in Spanish.", ["poco pan"], CARD.poco, "*poco pan*"),
    pick("U09.L04.a09", "G120", "*una gran familia* means…", ["a great family", "a big-sized family"], 0, "*Gran* before the noun: great."),
    own("U09.L04.a10", "G120", "A friend asks what's on the kitchen table: two blue glasses and lots of tortillas. *Escribe* the list, joined by *y*.", ["dos vasos azules y muchas tortillas"], "*dos vasos azules y muchas tortillas*", {
      pattern: "^dos vasos azules,? y muchas tortillas$|^muchas tortillas,? y dos vasos azules$",
      placeholder: "dos vasos…",
    }),
    wrapup("U09.L04.a11", ["Numbers and *mucho/poco* before; describing adjectives after: *dos carros rojos*.", "Recognise *buen, mal, gran*."], ["Next: common adjectives and their opposites."]),
  ],
};

// ---------------------------------------------------------------------------
// U09.L05

const L05: Lesson = {
  id: "U09.L05",
  slug: "u09-l05",
  title: "Adjetivos frecuentes y sus contrarios",
  profile: "PE",
  minutes: "8–10",
  objective: "Remember and use common adjectives in pairs of opposites, choosing the one that fits the context.",
  version: "1",
  after: ["U09.L04"],
  activities: [
    {
      id: "U09.L05.a01",
      kind: "explain",
      step: 1,
      title: "Pairs of opposites",
      concepts: [CARD.nuevo, CARD.viejo, CARD.caro, CARD.barato, CARD.alto, CARD.bajo, CARD.bonito, CARD.feo, CARD.bueno, CARD.malo, CARD.joven, CARD.mayor, CARD.rico],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "nuevo / viejo", en: "new / old: *un carro nuevo, un carro viejo*" },
            { es: "caro / barato", en: "expensive / cheap" },
            { es: "alto / bajo", en: "tall, high / short, low" },
            { es: "bonito / feo", en: "pretty, nice / ugly" },
            { es: "bueno / malo", en: "good / bad" },
            { es: "joven / mayor", en: "young / older (people)" },
            { es: "rico", en: "delicious (food); rich (people)" },
          ],
        },
      ],
    },
    {
      id: "U09.L05.a02",
      kind: "explain",
      step: 2,
      title: "Choosing the right word",
      concepts: [CARD.mayor, CARD.chico, CARD.pequeno, CARD.largo],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "una señora mayor", en: "with people, *mayor*; *viejo* can sound rude" },
            { es: "el pan rico", en: "delicious bread" },
            { es: "una mesa alta", en: "a high table; *un señor alto*, a tall man" },
            { es: "chico / pequeño", en: "small: *chico* is most common in Mexican conversation" },
            { es: "largo", en: "long, not large (*large* = *grande*)" },
          ],
        },
        { kind: "note", text: "*Feo* about things is fine; about a person it's rude. *Joven* has a *j* like *jugo*; plural *jóvenes*, with a mark." },
      ],
    },
    pick("U09.L05.a03", CARD.mayor, "Politely, an elderly woman is…", ["una señora mayor", "una señora vieja"], 0, "With people, *mayor* is the polite choice.", {
      wrong: { 1: { feedback: "*Vieja* about a person can sound rude. Say *mayor*.", tag: "registro-viejo" } },
    }),
    pick("U09.L05.a04", CARD.largo, "*Una calle larga* is…", ["a long street", "a large street"], 0, "*Largo* = long. Large is *grande*."),
    bank("U09.L05.a14", "basico-adjetivos-1-chico", "*un perro grande* → the opposite: *un perro ___*", ["chica", "chico", "chicos"], 1, "*perro* is masculine and singular, so *chico*.", { wrong: { 0: { feedback: "*perro* is masculine: *chico*.", tag: "concordancia-adj" }, 2: { feedback: "One dog: singular *chico*.", tag: "concordancia-adj" } } }),
    say("U09.L05.a05", "*una mesa alta* → the opposite. *Escribe* it.", ["una mesa baja"], CARD.bajo, "*una mesa baja*", {
      wrong: [{ answer: "una mesa bajo", ...gender("*Mesa* is feminine: *baja*.") }],
    }),
    say("U09.L05.a06", "*unas casas viejas* → the opposite. *Escribe* it.", ["unas casas nuevas"], CARD.nuevo, "*unas casas nuevas*", {
      wrong: [{ answer: "unas casas nuevos", ...gender("*Casa* is feminine: *nuevas*.") }],
    }),
    say("U09.L05.a07", "*un libro caro* → the opposite. *Escribe* it.", ["un libro barato"], CARD.barato, "*un libro barato*"),
    say("U09.L05.a08", "*un café malo* → the opposite. *Escribe* it.", ["un café bueno"], CARD.bueno, "*un café bueno* (or *un buen café*).", {
      answers: ["un café bueno", "un buen café"],
    }),
    say("U09.L05.a09", "Young — *escribe* the adjective in Spanish.", ["joven"], CARD.joven, "*joven*: *un muchacho joven*."),
    say("U09.L05.a10", "Delicious (about food) — *escribe* the adjective in Spanish.", ["rico"], CARD.rico, "*rico*: *el pan rico*.", {
      answers: ["rico", "rica"],
      accepted: [{ answer: "delicioso", feedback: "Right. In everyday Mexican Spanish, *rico* is the usual word." }],
    }),
    say("U09.L05.a11", "Ugly (about a thing) — *escribe* the adjective in Spanish.", ["feo"], CARD.feo, "*feo*: *una casa fea*.", { answers: ["feo", "fea"] }),
    own("U09.L05.a12", CARD.alto, "At a family party, point someone to your uncle: the tall man. *Escribe* the phrase with *el*.", ["el señor alto"], "*el señor alto* (or *el tío alto*, *el hombre alto*)", {
      answers: ["el señor alto", "el tío alto", "el hombre alto"],
      wrong: [{ answer: "el señor grande", feedback: "In Mexico *grande* about a person can mean grown-up. Tall: *alto*.", tag: "grande-alto" }],
      placeholder: "el señor…",
    }),
    aloud("U09.L05.a15", "basico-adjetivos-1-chico", "Read the pairs of opposites out loud.", "grande, chico; largo, corto; nuevo, viejo", ["vowels", "tap"], "*GRAN-de, CHI-co; LAR-go, COR-to; NUE-vo, VIE-jo*: *r* before a consonant is one tap."),
    wrapup("U09.L05.a13", ["*nuevo/viejo, caro/barato, alto/bajo, bonito/feo, bueno/malo, joven/mayor, rico*.", "People: *mayor*, not *viejo*. *Largo* = long."], ["Next: describing with whole sentences."]),
  ],
};

// ---------------------------------------------------------------------------
// U09.L06

const L06: Lesson = {
  id: "U09.L06",
  slug: "u09-l06",
  title: "Describir con frases completas",
  profile: "GR",
  minutes: "7–9",
  objective: "Write descriptive phrases and sentences with full agreement, including La casa es grande / Las casas son grandes.",
  version: "1",
  after: ["U09.L05"],
  activities: [
    {
      id: "U09.L06.a01",
      kind: "explain",
      step: 1,
      title: "Es, son: it still matches",
      concepts: ["G04"],
      blocks: [
        {
          kind: "text",
          text: "Everything that goes with a noun matches it: article, noun and adjective. *La casa blanca*: all feminine, all singular. It stays true after *es* (is) or *son* (are): *La casa es blanca. Las casas son blancas.*",
        },
        {
          kind: "examples",
          items: [
            { es: "La mesa es blanca. Las sillas son azules." },
            { es: "El perro es grande y negro.", en: "two adjectives with *y*" },
            { es: "El carro es viejo, pero es bonito.", en: "a contrast with *pero*" },
          ],
        },
        { kind: "note", text: "*Es* and *son* are forms of a verb you'll study in Unit 10. For now: *es* for one thing, *son* for more than one. Here they only describe what something is like." },
      ],
    },
    check("U09.L06.a02", "G04", "Which is right?", ["La mesa es blanca.", "La mesa es blanco."], 0, "After *es*, the adjective still describes the table: *blanca*.", {
      wrong: { 1: gender("After *es*, the adjective still describes *la mesa*: *blanca*.") },
    }),
    check("U09.L06.a03", "G04", "Which is right?", ["Las casas son grandes.", "Las casas es grandes."], 0, "More than one: *son*.", { wrong: { 1: number("More than one: *son*.") } }),
    build("U09.L06.a04", "G04", "Build “the boys are tall”.", ["Los", "niños", "son", "altos."], "*Los niños son altos.*"),
    phrase("U09.L06.a05", "*El niño es alto.* → about a girl. *Escribe* the sentence.", ["La niña es alta."], "*La niña es alta.*", { placeholder: "La niña…" }),
    phrase("U09.L06.a06", "*La niña es alta.* → about several girls. *Escribe* the sentence.", ["Las niñas son altas."], "*Las niñas son altas.*", {
      wrong: [{ answer: "Las niñas es altas", ...number("More than one: *son*.") }, { answer: "Las niñas son alta", ...number("Plural: *altas*.") }],
      placeholder: "Las niñas…",
    }),
    phrase("U09.L06.a07", "The bananas are cheap. *Escribe* the sentence.", ["Los plátanos son baratos."], "*Los plátanos son baratos.*", {
      listen: { text: "Los plátanos son baratos.", prompt: "*Escucha*. *Escribe* the sentence.", note: "A short description." },
      placeholder: "Los plátanos…",
    }),
    phrase("U09.L06.a08", "The book is difficult. *Escribe* the sentence.", ["El libro es difícil."], "*El libro es difícil.*", { placeholder: "El libro…" }),
    own("U09.L06.a09", CARD.cuarto, "A friend asks about your room: it's small, but pretty. *Escribe* the sentence with *pero*.", ["El cuarto es chico, pero es bonito."], "*El cuarto es chico, pero es bonito.*", {
      pattern: "^(el|mi) cuarto es (chico|peque[ñn]o),? pero (es )?bonito$",
      wrong: [{ answer: "El cuarto es chica, pero es bonita", ...gender("*Cuarto* is masculine: *chico*, *bonito*.") }],
      placeholder: "El cuarto es…",
    }),
    aloud("U09.L06.a11", "G04", "Read the two sentences out loud, as one piece each.", "La casa es grande. Las casas son grandes.", ["linking"], "Join the words: *la-ca-sa-es-GRAN-de*, *las-ca-sas-son-GRAN-des*."),
    wrapup("U09.L06.a10", ["Article, noun and adjective all match, also after *es/son*.", "*es* for one, *son* for more than one."], ["Next: describing a whole scene."]),
  ],
};

// ---------------------------------------------------------------------------
// U09.L07

const L07: Lesson = {
  id: "U09.L07",
  slug: "u09-l07",
  title: "Una escena para describir",
  profile: "RI",
  minutes: "10–12",
  objective: "Describe a new scene in writing with noun phrases and Hay…, Es…, Son…",
  version: "1",
  after: ["U09.L06"],
  activities: [
    {
      id: "U09.L07.a01",
      kind: "explain",
      step: 1,
      title: "Name it, count it, describe it, join it",
      concepts: ["G04", "G120"],
      blocks: [
        { kind: "text", text: "1. Name it (article + noun). 2. Count it (a number, or *mucho/poco*). 3. Describe it (an adjective that matches). 4. Join ideas with *y* or *pero*." },
        { kind: "sign", style: "cafe", lines: ["En la cocina hay una mesa grande.", "La mesa es café.", "Hay cuatro sillas azules.", "En la mesa hay dos vasos y muchas tortillas.", "El gato negro es chico."], caption: "A model: a kitchen." },
      ],
    },
    {
      id: "U09.L07.a02",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: CARD.perro,
      direction: "receptiva",
      skill: "Le",
      prompt: "Read about a park. What colour is the dog? *Escribe* it in Spanish.",
      scene: { kind: "sign", style: "street", lines: ["En el parque hay un perro negro y dos gatos blancos.", "Hay muchas flores rojas.", "La banca es verde."], caption: "Parque Juárez." },
      answers: ["negro"],
      placeholder: "el color",
      explanation: "*un perro negro*",
    },
    {
      id: "U09.L07.a03",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G04",
      direction: "receptiva",
      skill: "Le",
      prompt: "Same park. How many cats are there, and what colour are they? *Escribe* it in Spanish.",
      scene: { kind: "sign", style: "street", lines: ["En el parque hay un perro negro y dos gatos blancos.", "Hay muchas flores rojas.", "La banca es verde."], caption: "Parque Juárez." },
      answers: ["dos gatos blancos", "dos, blancos", "dos blancos", "2 gatos blancos"],
      placeholder: "dos…",
      explanation: "*dos gatos blancos*",
    },
    bank("U09.L07.a10", "G04", "A similar park: two white cats. *Hay dos gatos ___.*", ["blanco", "blancas", "blancos"], 2, "*gatos* is masculine plural, so *blancos*.", { wrong: { 0: { feedback: "Two cats: plural *blancos*.", tag: "concordancia-adj" }, 1: { feedback: "*gatos* is masculine: *blancos*.", tag: "concordancia-adj" } } }),
    phrase("U09.L07.a04", "The market: there are many red chiles. *Escribe* it with *Hay*.", ["Hay muchos chiles rojos."], "*Hay muchos chiles rojos.*", {
      wrong: [{ answer: "Hay muchos rojos chiles", feedback: "Colour after the noun.", tag: "posicion-adj" }],
      placeholder: "Hay…",
    }),
    phrase("U09.L07.a05", "The market: the avocados are cheap. *Escribe* the sentence.", ["Los aguacates son baratos."], "*Los aguacates son baratos.*", { placeholder: "Los aguacates…" }),
    phrase("U09.L07.a06", "The market: there's a big table. *Escribe* it with *Hay*.", ["Hay una mesa grande."], "*Hay una mesa grande.*", {
      wrong: [{ answer: "Hay mesa grande", feedback: "With *hay*, use *una*: *Hay una mesa grande*.", tag: "hay-articulo" }],
      placeholder: "Hay…",
    }),
    phrase("U09.L07.a07", "The market: the bananas are yellow, but the limes are green. *Escribe* the sentence with *pero*.", ["Los plátanos son amarillos, pero los limones son verdes."], "*Los plátanos son amarillos, pero los limones son verdes.*", {
      placeholder: "Los plátanos…",
    }),
    own(
      "U09.L07.a08",
      "G04",
      "Three almost identical pictures; yours has two small white cats. *Escribe* the description that picks it out, with *Hay*.",
      ["Hay dos gatos blancos chicos."],
      "*Hay dos gatos blancos chicos* (or *dos gatos chicos y blancos*): number, colour and size all exact.",
      {
        pattern: "^hay dos gatos (blancos chicos|chicos blancos|blancos y chicos|chicos y blancos|blancos peque[ñn]os|peque[ñn]os blancos|peque[ñn]os y blancos|blancos y peque[ñn]os)$",
        placeholder: "Hay dos…",
      },
    ),
    aloud("U09.L07.a11", "G04", "Read the scene out loud.", "Hay dos gatos blancos. El parque es grande y bonito.", ["linking", "vowels"], "*Hay dos GA-tos BLAN-cos. El PAR-que es GRAN-de y bo-NI-to.*"),
    sayIt("U09.L07.a12", "G04", "Now look at a room near you. Say two sentences about it out loud: one with *Hay…*, one with *Es…* or *Son…*", "Hay una mesa. Las sillas son nuevas.", ["linking"], "Any true sentences work, for example: *Hay una mesa. Las sillas son nuevas.* Check the agreement."),
    wrapup("U09.L07.a09", ["Name, count, describe, join: a whole scene in Spanish."], ["Next: the final check of Pre-A1, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U09.L08

const L08: Lesson = {
  id: "U09.L08",
  slug: "u09-l08",
  title: "Comprobación final de Pre-A1",
  profile: "CP",
  minutes: "15–20",
  objective: "Show, without help and with new material, what you can do across all of Pre-A1: letters and sounds, accent marks, reading, words, agreement and a short introduction.",
  version: "1",
  after: ["U09.L07"],
  spacedDays: 1,
  activities: [
    {
      id: "U09.L08.a01",
      kind: "explain",
      step: 1,
      title: "The final check of Pre-A1",
      concepts: [],
      blocks: [
        { kind: "text", text: "Six short parts, all with new material: letters and sounds, accent marks, reading, words, agreement, and a short introduction on a workshop sign-up form." },
        { kind: "note", text: "You can't fail it, and nothing gets locked: whatever the result, you can open any lesson. The result tells you what to review, area by area. Your place is saved if you stop." },
      ],
    },
    // 1. Letters and sounds
    fromGuide("U09.L08.a02", "keh-SAH-dee-yah", "quesadilla", "F38", "*quesadilla*: *qu* before *e*, *ll* for «y».", {
      wrong: [{ answer: "kesadilla", feedback: "«keh» before *e* is written *qu*: *quesadilla*.", tag: "qu-c" }],
    }),
    fromGuide("U09.L08.a03", "HEE-rah-fah", "jirafa", "F38", "*jirafa*: «h» before *i* is *j* here (word by word).", {
      accepted: [{ answer: "girafa", feedback: "Same sound; this word is spelled with *j*: *jirafa*.", tag: "ortografia-palabra" }],
    }),
    // 2. Syllables and accent marks
    fromGuide("U09.L08.a04", "KAH-feh-teh-REE-ah", "cafetería", "F23", "*cafetería*: the *í* is stressed and doesn't join *a*, so it takes a mark.", {
      accepted: [],
      wrong: [{ answer: "cafeteria", feedback: "The stressed *í* breaks the diphthong: *cafetería*.", tag: "tilde-omitida" }],
    }),
    say("U09.L08.a05", "*Escribe* this question with its signs: *where is the pharmacy?*", ["¿Dónde está la farmacia?"], "F26", "*¿Dónde está la farmacia?*", {
      caseSensitive: true,
      keepPunctuation: true,
      wrong: [{ answer: "Dónde está la farmacia?", feedback: "Open the question with *¿*.", tag: "signo-apertura" }],
      placeholder: "¿…?",
    }),
    // 3. Reading
    {
      id: "U09.L08.a06",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: CARD.queso,
      direction: "receptiva",
      skill: "Le",
      prompt: "Read the stall's sign. How much is a kilo of cheese? *Escribe* the price in figures.",
      scene: { kind: "sign", style: "menu", lines: ["Queso fresco: $120 el kilo", "Crema: $45", "Tortillas: $22 el kilo"], caption: "A cheese stall at the market." },
      answers: ["120", "$120", "120 pesos", "ciento veinte"],
      placeholder: "$",
      explanation: "*Queso fresco: $120 el kilo*.",
    },
    // 4. Vocabulary
    say("U09.L08.a07", "The window — *escribe* it in Spanish, with its article.", ["la ventana"], "ciudad-ventana", "*la ventana*", {
      wrong: [{ answer: "el ventana", feedback: "*la ventana*.", tag: "genero-articulo" }],
      listen: { text: "la ventana", prompt: "*Escucha*. *Escribe* it with its article.", note: "A new voice." },
    }),
    say("U09.L08.a08", "The hand — *escribe* it in Spanish, with its article.", ["la mano"], "cuerpo-mano", "*la mano*", { wrong: [{ answer: "el mano", feedback: "*la mano*: an exception.", tag: "genero-articulo" }] }),
    say("U09.L08.a09", "The coffee — *escribe* it in Spanish, with its article.", ["el café"], "comida-cafe", "*el café*"),
    // 5. Words and agreement
    {
      ...say("U09.L08.a10", "In *La casa vieja es bonita.*, *escribe* the noun.", ["casa"], "G106", "*casa* names something.", { skill: "Le" }),
      accepted: [{ answer: "la casa", feedback: "Right: *casa*." }],
    },
    phrase("U09.L08.a11", "Three green apples. *Escribe* it in Spanish.", ["tres manzanas verdes"], "*tres manzanas verdes*", {
      wrong: [{ answer: "tres verdes manzanas", feedback: "Colour after the noun.", tag: "posicion-adj" }],
    }),
    phrase("U09.L08.a12", "*la casa blanca* → more than one. *Escribe* the phrase.", ["las casas blancas"], "*las casas blancas*", {
      wrong: [{ answer: "las casas blanca", ...number("Plural: *blancas*.") }, { answer: "los casas blancas", feedback: "*Casa* is feminine: *las*.", tag: "genero-articulo" }],
    }),
    phrase("U09.L08.a13", "The day is pretty. *Escribe* the sentence.", ["El día es bonito."], "*El día es bonito*: *día* is masculine.", {
      wrong: [{ answer: "El día es bonita", ...gender("*Día* is masculine: *bonito*.") }],
    }),
    // 6. Communication
    say("U09.L08.a14", "It's 5 p.m. Greet the woman at the community centre desk and ask her name (*usted*).", ["Buenas tardes. ¿Cómo se llama?"], CARD.comoSeLlama, "*Buenas tardes. ¿Cómo se llama?*", {
      step: 6,
      activityType: "EC",
      pattern: "^(hola,? )?buenas tardes[.,!]? ¿?c[oó]mo se llama( usted)?\\?$",
      wrong: [{ answer: "Buenos días. ¿Cómo se llama?", feedback: "At 5 p.m.: *buenas tardes*.", tag: "saludo-hora" }, { answer: "Buenas tardes. ¿Cómo te llamas?", feedback: "With her: *usted*, *¿Cómo se llama?*", tag: "tu-usted" }],
      placeholder: "Buenas tardes…",
    }),
    say(
      "U09.L08.a15",
      "The sign-up form for a neighbourhood workshop: introduce yourself in writing with *Me llamo…* and *Mucho gusto*.",
      ["Me llamo Ana. Mucho gusto."],
      CARD.muchoGusto,
      "*Me llamo… Mucho gusto.* Any name works.",
      {
        step: 6,
        activityType: "EC",
        // Case-sensitive (capitals for the name), so the fixed words allow either case.
        pattern: "^([Bb]uenas tardes[.,!]? )?[Mm]e llamo [A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [A-ZÁÉÍÓÚÑ][a-záéíóúñü]+)*[.,!]? [Mm]ucho gusto$",
        caseSensitive: true,
        placeholder: "Me llamo…",
      },
    ),
    wrapup("U09.L08.a16", ["Letters and sounds, accent marks, reading, words with their article, agreement, and an introduction: all of Pre-A1."], ["Next is A1: Unit 10 starts building sentences with verbs."]),
  ],
};

export const UNIT_09: Unit = {
  id: "U09",
  slug: "u09",
  number: 9,
  level: "pre-a1",
  course: "PA.2",
  title: "Adjetivos y concordancia",
  english: "Describing words",
  purpose:
    "Describe people, animals, things and places, with adjectives that match their noun: un carro rojo, una casa roja, unas sillas azules. Then describe a whole scene, and finish Pre-A1 with its final check.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08],
};
