// Unit 19 — Comparar (Course A2.1, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §2, Unidad 19 (U19.L01–L08).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Comparing in order to choose (G33): more and less than, as … as, the
// irregular mejor, peor, mayor, menor, the superlative and -ísimo; then qué
// or cuál (G125), the question A1 left open. A blog comparing two cities to
// read, a phone shop scenario, and the unit check.
//
// A2.1 language (CA2-3): short Spanish instructions, English explanations.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6).
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { LINE, PARA, at, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_19_CONTENT_KEY = "sobremesa-lesson-content-u19";

const CARD = {
  caro: "basico-adjetivos-2-caro",
  barato: "basico-adjetivos-2-barato",
  comodo: "medio-adjetivos-utiles-1-comodo",
  incomodo: "medio-adjetivos-utiles-1-incomodo",
  rapido: "descripciones-rapido",
  lento: "descripciones-lento",
  seguro: "basico-adjetivos-2-seguro",
  peligroso: "basico-adjetivos-2-peligroso",
  trafico: "medio-viajes-trafico",
  gente: "gente-gente",
  mejor: "descripciones-mejor",
  peor: "descripciones-peor",
  mayor: "basico-adjetivos-1-mayor",
  menor: "basico-adjetivos-1-menor",
  padrisimo: "medio-para-conversar-esta-padrisimo",
  cual: "preguntas-cual",
  recomienda: "basico-pedir-y-comprar-que-me-recomienda",
  bateria: "extra-objetos-y-materiales-bateria",
  camara: "extra-tecnologia-viajes-y-emergencias-camara",
  pantalla: "medio-trabajo-y-oficina-pantalla",
  memoria: "medio-ideas-abstractas-memoria",
  tradicional: "extra-adjetivos-2-tradicional",
  montana: "naturaleza-montana",
  renta: "medio-casa-y-vida-diaria-renta",
  clima: "tiempo-clima",
} as const;

export const UNIT_19_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** More or less than: *más caro que, más tiempo que, trabaja más que*. */
const MORE = `(m[aá]s|menos)( ${W}){0,2} que`;
/** As … as: *tan alto como, tanta gente como, tanto como*. */
const SAME = `(tan ${W}( ${W})? como|tant[oa]s?( ${W}){0,2} como)`;
/** Irregular comparatives with *que*. */
const IRREG = "(mejor|peor|mejores|peores|mayor|menor|mayores|menores) que";
/** Any comparison. */
const COMPARE = `(${MORE}|${SAME}|${IRREG})`;
/** The most / least … of: *el más barato de, la mejor de*. */
const SUPER = `(el|la|los|las)( ${W})? (m[aá]s|menos) ${W}( ${W})? de|(el|la|los|las) (mejor|peor|mejores|peores)( ${W}){0,2} de`;
/** -ísimo. */
const ISIMO = `${W}[ií]sim[oa]s?`;
/** The tagged slips. */
const NO_SLIPS = `(?!.*${at("m[aá]s (mejor|peor|mejores|peores|mayor|menor)")})(?!.*${at(`tan ${W} que`)})(?!.*${at("que m[ií]")})(?!.*${at(`muy ${W}[ií]sim[oa]s?`)})(?!.*${at("m[aá]s que (\\d+|cien|mil|dos|tres|cinco|diez)")})`;
const NO_SUPER_EN = `(?!.*${at(`(el|la|los|las)( ${W})? m[aá]s ${W} en`)})`;

const deQue = (feedback: string) => ({ feedback, tag: "comparativo-de-que" });
const masMejor = (feedback: string) => ({ feedback, tag: "mas-mejor" });
const tanQue = (feedback: string) => ({ feedback, tag: "tan-que" });
const superEn = (feedback: string) => ({ feedback, tag: "superlativo-en" });
const queCual = (feedback: string) => ({ feedback, tag: "que-cual" });
const agree = (feedback: string) => ({ feedback, tag: "comparativo-concordancia" });

/** Fill one gap (TS). */
const gap = (id: string, concept: string, sentence: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*Completa*: *${sentence}*`, answers, explanation, { placeholder: "…", ...extra });

const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U19.L01

const FLATS: Block = {
  kind: "sign",
  style: "street",
  lines: ["Se renta · Depa A · Narvarte", "2 recámaras · $9,500 al mes · a 5 minutos del metro", "Se renta · Depa B · Coyoacán", "3 recámaras · $12,000 al mes · a 20 minutos del metro"],
  caption: "Two flats for rent",
};

const L01: Lesson = {
  id: "U19.L01",
  slug: "u19-l01",
  title: "Más caro que, menos rápido que",
  profile: "GR",
  minutes: "8–10",
  objective: "Compare with *más / menos* + an adjective, a noun or a verb + *que*.",
  version: "1",
  after: ["U18.L07"],
  activities: [
    {
      id: "U19.L01.a01",
      kind: "explain",
      step: 1,
      title: "Más … que, menos … que",
      concepts: ["G33", CARD.caro, CARD.barato, CARD.comodo, CARD.incomodo, CARD.rapido, CARD.lento, CARD.seguro, CARD.peligroso, CARD.trafico],
      blocks: [
        { kind: "text", text: "Spanish doesn't add *-er*. Use *más* (more) or *menos* (less) + the word + *que* (than). The adjective still agrees with what it describes." },
        {
          kind: "examples",
          items: [
            { es: "El metro es más rápido que el camión.", en: "The metro is faster than the bus." },
            { es: "Las tortas son más baratas que las pizzas.", en: "Tortas are cheaper than pizzas (*baratas* agrees)." },
            { es: "Mi hermana tiene más paciencia que yo.", en: "with a thing: *más paciencia que*" },
            { es: "Mi papá trabaja más que yo.", en: "with a verb: *trabaja más que*" },
            { es: "Cuesta más de quinientos pesos.", en: "with a number: *más de*" },
          ],
        },
        { kind: "note", text: "*Que yo, que tú*, never *que mí*. *Más bueno* becomes *mejor* (Lesson 3). *El tuyo* (yours) is a chunk for now: Unit 20 explains it." },
      ],
    },
    pick("U19.L01.a02", "G33", "*Completa*: *El metro es ___ rápido ___ el camión.*", ["más … que", "más … de", "tan … que"], 0, "*Más rápido que*.", { wrong: { 1: deQue("Comparing two things: *que*. *De* is for numbers."), 2: tanQue("*Tan* goes with *como*; *más* goes with *que*.") } }),
    pick("U19.L01.a03", "G33", "*Completa*: *Cuesta ___ quinientos pesos.*", ["más de", "más que"], 0, "With a number: *más de*.", { wrong: { 1: deQue("With a number: *más de quinientos*.") } }),
    build("U19.L01.a04", "G33", "*Ordena*.", ["Las tortas", "son", "más baratas", "que", "las pizzas."], "*Las tortas son más baratas que las pizzas.*"),
    read("U19.L01.a05", "G33", "*Lee y contesta*: which flat is more expensive?", FLATS, ["(^b$|depa b|coyoac|second|segundo|12)"], "Flat B, in Coyoacán.", "*$12,000* is more than *$9,500*: *el depa B es más caro que el depa A*.", { not: "narvarte|depa a" }),
    read("U19.L01.a06", "G33", "*Lee y contesta*: which is closer to the metro?", FLATS, ["(^a$|depa a|narvarte|first|primer|5)"], "Flat A, in Narvarte.", "*El depa A está más cerca del metro*: 5 minutes.", { not: "coyoac|depa b" }),
    gap("U19.L01.a07", "G33", "Mi hermana tiene más paciencia ___ yo.", ["que"], "Comparing: *que*.", { wrong: [{ answer: "de", ...deQue("Comparing two people: *que*.") }] }),
    gap("U19.L01.a08", "G33", "El celular cuesta más ___ tres mil pesos.", ["de"], "With a number: *más de*.", { wrong: [{ answer: "que", ...deQue("With a number: *más de*.") }] }),
    write("U19.L01.a09", "G33", "*Escribe* in Spanish: «The metro is faster than the bus.»", ["El metro es más rápido que el camión"], "*El metro es más rápido que el camión.* (*Camión* is a city bus in Mexico.)", {
      accepted: [{ answer: "El metro es más rápido que el autobús", feedback: "Correct. In Mexico a city bus is usually *el camión*.", tag: "variante-regional" }],
      wrong: [{ answer: "El metro es más rápido de el camión", ...deQue("Comparing: *que*: *más rápido que el camión*.") }],
    }),
    write("U19.L01.a10", "G33", "*Escribe* in Spanish: «Tortas are cheaper than pizzas.»", ["Las tortas son más baratas que las pizzas"], "*Más baratas*: it agrees with *las tortas*.", {
      wrong: [{ answer: "Las tortas son más barato que las pizzas", ...agree("It agrees with *las tortas*: *más baratas*.") }],
    }),
    own(
      "U19.L01.a11",
      "G33",
      "Your city and another one you know: *escribe* two or three comparisons (an adjective, a thing or a verb).",
      "Puebla es más tranquila que la Ciudad de México. Aquí hay menos tráfico que allá y la gente camina más.",
      `^${times(2, `(${MORE}|m[aá]s|menos)`)}(?=.*${at(MORE)})${NO_SLIPS}${notCopy("Puebla es más tranquila que la Ciudad de México. Aquí hay menos tráfico que allá y la gente camina más.")}${PARA}$`,
      "What counts: *más / menos … que*, with the adjective agreeing.",
      { long: true, wrong: [{ answer: "Mi ciudad es más grande de Toluca.", ...deQue("Comparing: *más grande que Toluca*.") }] },
    ),
    turn(
      "U19.L01.a12",
      "G33",
      "A friend asks how to get downtown. *Contesta* with two comparisons.",
      "Mejor en metro: es más rápido que el camión y es más barato. Pero hay más gente.",
      `^${times(2, `(${MORE}|m[aá]s ${W}|menos ${W}|mejor|peor)`)}${NO_SLIPS}${PARA}$`,
      "What counts: two comparisons (*más rápido, más barato, menos tráfico…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Majo", es: "¿Qué me recomiendas para ir al centro: metro o camión?" }] } },
    ),
    wrapup("U19.L01.a13", ["*Más / menos* + word + *que*; the adjective agrees (*más baratas*).", "*Más de* + a number; *que yo, que tú*."], ["Next: *tan … como, tanto … como*."]),
  ],
};

// ---------------------------------------------------------------------------
// U19.L02

const L02: Lesson = {
  id: "U19.L02",
  slug: "u19-l02",
  title: "Tan… como, tanto… como",
  profile: "GR",
  minutes: "7–9",
  objective: "Say «as … as» with adjectives, nouns and verbs.",
  version: "1",
  after: ["U19.L01"],
  activities: [
    {
      id: "U19.L02.a01",
      kind: "explain",
      step: 1,
      title: "As … as",
      concepts: ["G33", CARD.gente],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Mi hijo es tan alto como yo.", en: "*tan* + adjective + *como*" },
            { es: "No hay tanto tráfico como en la Ciudad de México.", en: "*tanto* agrees with the thing: *tanto tráfico*" },
            { es: "tanta gente · tantos libros · tantas horas", en: "*tanta, tantos, tantas*" },
            { es: "Trabajo tanto como tú.", en: "with a verb: *tanto como*" },
          ],
        },
        { kind: "note", text: "*No tan … como* softens a criticism: *No es tan bonito como en las fotos.* ✗ *tan … que* (that's a mix with *más … que*) · ✗ *tanto alto* · ✗ *tanto gente*." },
      ],
    },
    pick("U19.L02.a02", "G33", "*Completa*: *Mi hijo es ___ alto ___ yo.*", ["tan … como", "tanto … como", "tan … que"], 0, "*Tan* + adjective + *como*.", { wrong: { 1: { feedback: "Before an adjective, *tan*: *tan alto como*.", tag: "tanto-tan" }, 2: tanQue("*Tan* goes with *como*.") } }),
    pick("U19.L02.a03", "G33", "*Completa*: *Hoy no hay ___ gente como ayer.*", ["tanta", "tanto", "tan"], 0, "*La gente*: *tanta gente*.", { wrong: { 1: agree("*Gente* is feminine: *tanta gente*."), 2: { feedback: "Before a noun, *tanto / tanta*: *tanta gente*.", tag: "tanto-tan" } } }),
    bank("U19.L02.a11", "G33", "*No tengo ___ paciencia como tú.*", ["tan", "tanto", "tanta"], 2, "Before a noun, *tanto* agrees: *paciencia* is feminine singular, so *tanta*.", { wrong: { 0: { feedback: "*tan* goes before adjectives and adverbs; before a noun, *tanto/a/os/as*.", tag: "tanto-tan" }, 1: { feedback: "*paciencia* is feminine: *tanta*.", tag: "tanto-tan" } } }),
    gap("U19.L02.a04", "G33", "En Guadalajara no hay ___ tráfico como en la Ciudad de México.", ["tanto"], "*El tráfico*: *tanto tráfico*.", { wrong: [{ answer: "tan", feedback: "Before a noun: *tanto tráfico*.", tag: "tanto-tan" }] }),
    gap("U19.L02.a05", "G33", "No tengo ___ horas libres como tú.", ["tantas"], "*Las horas*: *tantas horas*.", { wrong: [{ answer: "tanto", ...agree("*Horas* is feminine plural: *tantas*.") }] }),
    gap("U19.L02.a06", "G33", "Trabajo ___ tú.", ["tanto como"], "With a verb: *tanto como*.", { wrong: [{ answer: "tan como", feedback: "With a verb: *tanto como*.", tag: "tanto-tan" }] }),
    write("U19.L02.a07", "G33", "*Escribe* in Spanish: «My son is as tall as me.»", ["Mi hijo es tan alto como yo"], "*Tan alto como yo.*", {
      wrong: [
        { answer: "Mi hijo es tan alto que yo", ...tanQue("*Tan* goes with *como*: *tan alto como yo*.") },
        { answer: "Mi hijo es tanto alto como yo", feedback: "Before an adjective: *tan alto*.", tag: "tanto-tan" },
      ],
    }),
    own(
      "U19.L02.a08",
      "G33",
      "Your family or friends: *escribe* two sentences with *tan / tanto … como*, one with *no … tan*.",
      "Mi hermana es tan alta como mi papá. Mi primo no es tan serio como parece.",
      `^(?=.*${at(SAME)})(?=.*${at("no (es|son|est[aá]|est[aá]n|hay|tiene|tienen) (tan|tant[oa]s?)")})${NO_SLIPS}${notCopy("Mi hermana es tan alta como mi papá. Mi primo no es tan serio como parece.")}${PARA}$`,
      "What counts: *tan / tanto … como*, and one *no … tan*.",
      { long: true, wrong: [{ answer: "Mi hermana es tan alta que mi papá. Mi primo no es tan serio.", ...tanQue("*Tan alta como mi papá*.") }] },
    ),
    own(
      "U19.L02.a09",
      "G33",
      "A short review of a restaurant, compared with another one you know (two or three sentences).",
      "La comida de La Abuela no es tan buena como en el Rincón, pero es más barata. El servicio es tan rápido como allá.",
      `^${words(12)}${times(2, COMPARE)}${NO_SLIPS}${notCopy("La comida de La Abuela no es tan buena como en el Rincón, pero es más barata. El servicio es tan rápido como allá.")}${PARA}$`,
      "What counts: two comparisons (*tan … como, más … que*).",
      { long: true },
    ),
    wrapup("U19.L02.a10", ["*Tan* + adjective + *como*; *tanto / tanta / tantos / tantas* + noun + *como*; verb + *tanto como*.", "*No tan … como* softens."], ["Next: *mejor, peor, mayor, menor*."]),
  ],
};

// ---------------------------------------------------------------------------
// U19.L03

const GRANDMA: Block = {
  kind: "dialogue",
  lines: [
    { who: "Abuela Rosa", es: "Mis nietos son muy diferentes. Pablo es el mayor: tiene quince años. Sofi es la menor, tiene ocho." },
    { who: "Abuela Rosa", es: "Sofi cocina mejor que su hermano, ¡hace unas quesadillas riquísimas!" },
    { who: "Abuela Rosa", es: "Pablo juega fútbol muy bien, pero en la escuela va peor que el año pasado." },
  ],
};

const L03: Lesson = {
  id: "U19.L03",
  slug: "u19-l03",
  title: "Mejor, peor, mayor, menor",
  profile: "GR",
  minutes: "7–9",
  objective: "Use the irregular comparatives *mejor, peor, mayor, menor*.",
  version: "1",
  after: ["U19.L02"],
  activities: [
    {
      id: "U19.L03.a01",
      kind: "explain",
      step: 1,
      title: "Four irregular words",
      concepts: ["G33", CARD.mejor, CARD.peor, CARD.mayor, CARD.menor],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "bueno → mejor · malo → peor", en: "better · worse (not *más bueno, más malo*)" },
            { es: "mayor · menor", en: "older · younger: *mi hermano mayor, mi hermana menor*" },
            { es: "Los tacos de aquí son mejores que los de allá.", en: "plural: *mejores, peores, mayores, menores*" },
            { es: "Juan cocina mejor que su esposa.", en: "with a verb, *mejor* never changes" },
          ],
        },
        { kind: "note", text: "You'll hear *más bueno* in very informal speech; use *mejor*. Never *más mejor*. In Mexico people also say *mi hermano más grande / más chico* for older / younger: that's correct." },
      ],
    },
    pick("U19.L03.a02", "G33", "*Completa*: *Los tacos de aquí son ___ que los de allá.*", ["mejores", "más mejores", "mejor"], 0, "Plural, with *los tacos*: *mejores*.", { wrong: { 1: masMejor("*Mejor* already means «more good»: *mejores*."), 2: agree("With *los tacos*: *mejores*.") } }),
    pick("U19.L03.a03", "G33", "*Completa*: *Mis hermanas cantan ___ que yo.*", ["mejor", "mejores"], 0, "With a verb, *mejor* doesn't change.", { wrong: { 1: { feedback: "With a verb (*cantan*), *mejor* doesn't change.", tag: "mejor-adverbio" } } }),
    bank("U19.L03.a13", "G33", "*Mi hermano ___ tiene veinte años; yo tengo veinticinco.*", ["mayor", "menor", "peor"], 1, "He's younger than you: *mi hermano menor*."),
    read("U19.L03.a04", CARD.mayor, "*Lee y contesta*: who is older, Pablo or Sofi?", GRANDMA, ["pablo"], "Pablo (15).", "*Pablo es el mayor.*", { not: "sofi" }),
    read("U19.L03.a05", CARD.mejor, "*Lee y contesta*: who cooks better?", GRANDMA, ["sofi"], "Sofi.", "*Sofi cocina mejor que su hermano.*", { not: "pablo" }),
    read("U19.L03.a06", CARD.peor, "*Lee y contesta*: how is Pablo doing at school?", GRANDMA, ["(worse|peor|bad|not well|badly)"], "Worse than last year.", "*Va peor que el año pasado.*"),
    write("U19.L03.a07", "G33", "*Escribe* in Spanish: «My younger sister lives in Querétaro.»", ["Mi hermana menor vive en Querétaro"], "*Mi hermana menor.*", {
      accepted: [{ answer: "Mi hermana más chica vive en Querétaro", feedback: "Correct and very Mexican. *Menor* works everywhere.", tag: "variante-regional" }],
      wrong: [{ answer: "Mi hermana más menor vive en Querétaro", ...masMejor("*Menor* already compares: *mi hermana menor*.") }],
    }),
    write("U19.L03.a08", "G33", "*Escribe* in Spanish: «Today I feel worse.»", ["Hoy me siento peor", "Me siento peor hoy"], "*Peor*.", { wrong: [{ answer: "Hoy me siento más mal", ...masMejor("*Más mal* becomes *peor*: *hoy me siento peor*.") }] }),
    write("U19.L03.a09", "G33", "*Escribe* in Spanish: «She sings better than me.»", ["Canta mejor que yo", "Ella canta mejor que yo"], "*Mejor que yo.*", {
      wrong: [
        { answer: "Canta mejor que mí", feedback: "After *que*: *yo*. *Canta mejor que yo.*", tag: "que-mi" },
        { answer: "Canta más bien que yo", ...masMejor("*Más bien* becomes *mejor*: *canta mejor que yo*.") },
      ],
    }),
    own(
      "U19.L03.a10",
      "G33",
      "Your brothers, sisters or cousins: *escribe* two sentences with *mayor, menor, mejor* or *peor*.",
      "Mi hermano mayor vive en Monterrey. Mi prima menor baila mejor que todos.",
      `^${times(2, "(mayor|menor|mayores|menores|mejor|peor|mejores|peores)")}${NO_SLIPS}${notCopy("Mi hermano mayor vive en Monterrey. Mi prima menor baila mejor que todos.")}${PARA}$`,
      "What counts: two irregular comparatives, without *más*.",
      { long: true },
    ),
    turn(
      "U19.L03.a11",
      "G33",
      "A tourist asks you where to eat in your city. *Contesta*: recommend a place and say why it's better than another.",
      "Te recomiendo la fonda de doña Mari. La comida es mejor que en los restaurantes del centro y más barata.",
      `^(?=.*${at("(mejor|mejores)")})(?=.*${at("que")})${NO_SLIPS}${PARA}$`,
      "What counts: *mejor (que)*, without *más*.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Turista", es: "¡Hola! ¿Dónde se come bien por aquí?" }] } },
    ),
    wrapup("U19.L03.a12", ["*Mejor, peor, mayor, menor* (plural *-es*), never with *más*.", "With a verb, *mejor / peor* don't change."], ["Next: *el más barato*, *riquísimo*."]),
  ],
};

// ---------------------------------------------------------------------------
// U19.L04

const isimo = (id: string, adjective: string, english: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G33", `*${adjective}* (${english}) → *escribe* the *-ísimo* form.`, [answer], explanation, { placeholder: "…ísimo", ...extra });

const L04: Lesson = {
  id: "U19.L04",
  slug: "u19-l04",
  title: "El más barato; riquísimo",
  profile: "GR",
  minutes: "8–10",
  objective: "Say which is the most or the least … of a group, and use *-ísimo* to intensify.",
  version: "1",
  after: ["U19.L03"],
  activities: [
    {
      id: "U19.L04.a01",
      kind: "explain",
      step: 1,
      title: "The most, and -ísimo",
      concepts: ["G33", CARD.padrisimo],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Este es el celular más barato de la tienda.", en: "*el / la / los / las* + *más* + adjective + *de* (not *en*)" },
            { es: "Mi abuela es la persona más paciente de la familia.", en: "" },
            { es: "Los tacos al pastor están riquísimos.", en: "*-ísimo* = very: *riquísimos*" },
            { es: "caro → carísimo · rico → riquísimo · largo → larguísimo", en: "drop the last vowel; *c → qu*, *g → gu*" },
          ],
        },
        { kind: "note", text: "✗ *el más barato en la tienda* · ✗ *el más mejor* · ✗ *muy riquísimo* (*-ísimo* already says *muy*). In Mexico you'll also hear *bien rico*, *súper barato* and *padrísimo* (great): colloquial, to understand." },
      ],
    },
    pick("U19.L04.a02", "G33", "*Completa*: *Es el celular más barato ___ la tienda.*", ["de", "en"], 0, "The group goes after *de*.", { wrong: { 1: superEn("The group goes after *de*: *el más barato de la tienda*.") } }),
    pick("U19.L04.a03", "G33", "The tacos are delicious. Which one?", ["Están riquísimos.", "Están muy riquísimos.", "Están ricísimos."], 0, "*Rico → riquísimo*.", { wrong: { 1: { feedback: "*-ísimo* already means *muy*: *riquísimos*.", tag: "muy-isimo" }, 2: { feedback: "*C* becomes *qu*: *riquísimos*.", tag: "ortografia-isimo" } } }),
    build("U19.L04.a04", "G33", "*Ordena*.", ["Este", "es", "el celular", "más barato", "de la tienda."], "*Este es el celular más barato de la tienda.*"),
    isimo("U19.L04.a05", "caro", "expensive", "carísimo", "*Carísimo*."),
    isimo("U19.L04.a06", "rico", "delicious", "riquísimo", "*C → qu*: *riquísimo*.", { wrong: [{ answer: "ricísimo", feedback: "*C* becomes *qu*: *riquísimo*.", tag: "ortografia-isimo" }] }),
    isimo("U19.L04.a07", "largo", "long", "larguísimo", "*G → gu*: *larguísimo*.", { wrong: [{ answer: "largísimo", feedback: "*G* becomes *gu*: *larguísimo*.", tag: "ortografia-isimo" }] }),
    isimo("U19.L04.a08", "mucho", "a lot", "muchísimo", "*Muchísimo*."),
    write("U19.L04.a09", "G33", "*Escribe* in Spanish: «My grandmother is the most patient person in the family.»", ["Mi abuela es la persona más paciente de la familia"], "*La persona más paciente de la familia.*", {
      wrong: [{ answer: "Mi abuela es la persona más paciente en la familia", ...superEn("The group goes after *de*: *de la familia*.") }],
    }),
    own(
      "U19.L04.a10",
      "G33",
      "Your family, your city or your food: *escribe* a sentence with *el / la más … de*.",
      "Mi tío Beto es el más platicador de la familia.",
      `^(?=.*${at(`(${SUPER})`)})${NO_SUPER_EN}${NO_SLIPS}${notCopy("Mi tío Beto es el más platicador de la familia.")}${LINE}$`,
      "What counts: *el / la más … de* (or *el mejor de*).",
      { wrong: [{ answer: "Mi tío es el más alto en la familia.", ...superEn("*De la familia*.") }] },
    ),
    own(
      "U19.L04.a11",
      "G33",
      "A five-star review of a *taquería*: one *el / la más … de* and two *-ísimo*.",
      "¡Los mejores tacos de la colonia! La salsa está riquísima y los precios son baratísimos. El servicio es rapidísimo.",
      `^(?=.*${at(`(${SUPER})`)})${times(2, ISIMO)}${NO_SUPER_EN}${NO_SLIPS}${notCopy("¡Los mejores tacos de la colonia! La salsa está riquísima y los precios son baratísimos. El servicio es rapidísimo.")}${PARA}$`,
      "What counts: a superlative with *de* and two *-ísimo*.",
      { long: true },
    ),
    wrapup("U19.L04.a12", ["*El / la más … de*; *el mejor de*.", "*-ísimo* = very: *riquísimo, larguísimo*, never with *muy*."], ["Next: *¿qué?* or *¿cuál?*"]),
  ],
};

// ---------------------------------------------------------------------------
// U19.L05

const question = (id: string, given: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G125", `*Escribe* the question (*tú*) for this answer: *${given}*`, answers, explanation, { placeholder: "¿…?", ...extra });

const L05: Lesson = {
  id: "U19.L05",
  slug: "u19-l05",
  title: "¿Qué o cuál?",
  profile: "GR",
  minutes: "7–9",
  objective: "Choose between *qué* and *cuál / cuáles* in questions.",
  version: "1",
  after: ["U19.L04"],
  activities: [
    {
      id: "U19.L05.a01",
      kind: "explain",
      step: 1,
      title: "Three rules",
      concepts: ["G125", CARD.cual],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¿Qué color prefieres? · ¿Qué camión tomo?", en: "1. Before a noun: *qué*" },
            { es: "¿Cuál es tu dirección? · ¿Cuál es tu número?", en: "2. Before *es / son*, for a piece of information: *cuál* (English says *what*)" },
            { es: "¿Qué es un tlacoyo?", en: "…but for a definition: *qué es*" },
            { es: "Tengo dos. ¿Cuál quieres? · ¿Cuáles son tus apellidos?", en: "3. Choosing from a group, no noun: *cuál / cuáles*" },
          ],
        },
        { kind: "note", text: "✗ *¿Qué es tu nombre?* (that's English *what is*). In Mexico you'll hear *¿Cuál camión tomo?* (cuál + noun): it's common in speech; in writing, use *qué*." },
      ],
    },
    pick("U19.L05.a02", "G125", "*Completa*: *¿___ es tu dirección?*", ["Cuál", "Qué"], 0, "A piece of information with *es*: *cuál*.", { wrong: { 1: queCual("Asking for a piece of information with *es*: *¿Cuál es tu dirección?*") } }),
    pick("U19.L05.a03", "G125", "*Completa*: *¿___ es el mole?* (you've never heard of it)", ["Qué", "Cuál"], 0, "A definition: *¿Qué es el mole?*", { wrong: { 1: queCual("For a definition: *¿Qué es…?*") } }),
    pick("U19.L05.a04", "G125", "*Completa*: *¿___ color prefieres?*", ["Qué", "Cuál"], 0, "Before a noun: *qué*.", { wrong: { 1: queCual("Before a noun: *¿Qué color…?* (*¿Cuál color?* is heard in Mexico; in writing, *qué*.)") } }),
    question("U19.L05.a05", "Mi dirección es Calle Pino 23.", ["¿Cuál es tu dirección?"], "*¿Cuál es tu dirección?*", { accepted: [{ answer: "¿Cuál es su dirección?", feedback: "Correct, with *usted*. With *tú*: *tu dirección*.", tag: "tu-usted" }], wrong: [{ answer: "¿Qué es tu dirección?", ...queCual("For a piece of information: *¿Cuál es tu dirección?*") }] }),
    question("U19.L05.a06", "Un tlacoyo es una tortilla gruesa con frijoles.", ["¿Qué es un tlacoyo?"], "A definition: *¿Qué es un tlacoyo?*", { wrong: [{ answer: "¿Cuál es un tlacoyo?", ...queCual("For a definition: *¿Qué es…?*") }] }),
    question("U19.L05.a07", "Quiero ver la película de terror.", ["¿Qué película quieres ver?"], "Before a noun: *¿Qué película…?*", { accepted: [{ answer: "¿Cuál película quieres ver?", feedback: "Common in Mexican speech. In writing: *¿Qué película quieres ver?*", tag: "variante-regional" }] }),
    question("U19.L05.a08", "Tengo dos tazas: la roja y la azul. (Ask which one they want.)", ["¿Cuál quieres?"], "Choosing, no noun: *¿Cuál quieres?*", { wrong: [{ answer: "¿Qué quieres?", ...queCual("Choosing from the two: *¿Cuál quieres?*") }] }),
    question("U19.L05.a09", "Mis apellidos son García López.", ["¿Cuáles son tus apellidos?"], "Plural: *¿Cuáles son…?*", { wrong: [{ answer: "¿Cuál son tus apellidos?", feedback: "With *son*: *¿Cuáles son…?*", tag: "cual-plural" }, { answer: "¿Qué son tus apellidos?", ...queCual("*¿Cuáles son tus apellidos?*") }] }),
    own(
      "U19.L05.a10",
      "G125",
      "Getting to know someone: *escribe* two questions, one with *¿cuál…?* and one with *¿qué* + a noun?",
      "¿Cuál es tu comida favorita? ¿Qué música te gusta?",
      `^(?=.*¿cu[aá]l(es)? )(?=.*¿qu[eé] ${W})(?!.*¿qu[eé] (es|son) (tu|tus|su|sus) )${notCopy("¿Cuál es tu comida favorita? ¿Qué música te gusta?")}${PARA}$`,
      "What counts: *¿Cuál es…?* and *¿Qué* + noun…?",
      { long: true, wrong: [{ answer: "¿Qué es tu comida favorita? ¿Qué música te gusta?", ...queCual("*¿Cuál es tu comida favorita?*") }] },
    ),
    turn(
      "U19.L05.a11",
      "G125",
      "At a phone shop, two models. *Escribe* two questions to help you decide.",
      "¿Cuál tiene mejor cámara? ¿Qué colores hay?",
      `^(?=(.*?¿){2})(?=.*¿(qu[eé]|cu[aá]l|cu[aá]les) )(?!.*¿qu[eé] (es|son) (tu|tus|su|sus) )${PARA}$`,
      "What counts: two questions, with *qué* or *cuál* where they belong.",
      { long: true, scene: { kind: "sign", style: "street", lines: ["Celulares · modelo Nube 5 · modelo Brisa 3"], caption: "A phone shop" } },
    ),
    wrapup("U19.L05.a12", ["*Qué* + noun; *cuál es* for a piece of information; *qué es* for a definition; *cuál / cuáles* to choose."], ["Next: a blog comparing two cities."]),
  ],
};

// ---------------------------------------------------------------------------
// U19.L06

const BLOG: Block = {
  kind: "dialogue",
  lines: [
    { who: "Blog de Ana Laura", es: "Viví tres años en Monterrey y cuatro en Guadalajara. Mucha gente me pregunta: ¿cuál es mejor? No es fácil contestar." },
    { who: "Monterrey", es: "Monterrey es más industrial que Guadalajara y tiene unas montañas preciosas. En verano hace muchísimo calor, más que en Guadalajara. La comida típica es el cabrito. La gente habla más golpeado: fuerte y directo, pero es muy amable." },
    { who: "Guadalajara", es: "Guadalajara es más tradicional: es la tierra del mariachi y de las tortas ahogadas. El clima es más agradable y no hace tanto calor como en Monterrey. El tráfico es parecido en las dos ciudades: hay mucho en las horas pico." },
    { who: "La renta", es: "La renta es un poco más cara en Monterrey. Un departamento de dos recámaras cuesta como doce mil pesos; en Guadalajara, como diez mil." },
    { who: "Mi opinión", es: "Las dos son ciudades buenísimas, pero para vivir prefiero Guadalajara: el clima es mejor y la vida es más tranquila." },
  ],
};

const L06: Lesson = {
  id: "U19.L06",
  slug: "u19-l06",
  title: "Dos ciudades",
  profile: "CO",
  minutes: "9–11",
  objective: "Understand a comparison between two cities: the main idea, the pros and cons, and the writer's opinion.",
  version: "1",
  after: ["U19.L05"],
  activities: [
    {
      id: "U19.L06.a01",
      kind: "explain",
      step: 1,
      title: "Two columns",
      concepts: [CARD.tradicional, CARD.montana, CARD.renta, CARD.clima],
      blocks: [
        { kind: "text", text: "Before reading, imagine two columns: Guadalajara / Monterrey. As you read, put each fact in its column. The last paragraph usually gives the writer's opinion." },
        { kind: "examples", items: [{ es: "industrial · tradicional", en: "" }, { es: "la montaña · la renta · el clima", en: "the mountain · the rent · the climate" }, { es: "la torta ahogada · el cabrito", en: "a sandwich «drowned» in sauce (Guadalajara) · roast kid goat (Monterrey)" }, { es: "hablar golpeado", en: "to speak in a strong, direct way (a common perception of the north, not a judgement)" }] },
      ],
    },
    pick("U19.L06.a02", "G33", "*Lee*: which city is more traditional?", ["Guadalajara", "Monterrey"], 0, "*Guadalajara es más tradicional.*", { scene: BLOG }),
    bank("U19.L06.a11", "G33", "Fill the two columns: Monterrey is hotter than Guadalajara. *Monterrey es ___ caluroso que Guadalajara.*", ["más", "tan", "menos"], 0, "To say *hotter than*: *más caluroso que*."),
    read("U19.L06.a03", "G33", "*Lee y contesta*: which city is hotter in summer?", BLOG, ["monterrey"], "Monterrey.", "*En verano hace muchísimo calor, más que en Guadalajara.*", { not: "guadalajara" }),
    read("U19.L06.a04", CARD.renta, "*Lee y contesta*: how much is a two-bedroom flat in Guadalajara?", BLOG, ["(10|diez|ten)"], "About 10,000 pesos.", "*En Guadalajara, como diez mil.*", { not: "12|doce|twelve" }),
    read("U19.L06.a05", "G33", "*Lee y contesta*: what is the text about, in one line?", BLOG, ["(monterrey|guadalajara|two cities|dos ciudades|cities|ciudades)"], "Comparing Monterrey and Guadalajara as places to live.", "The writer compares the two cities she lived in."),
    read("U19.L06.a06", "G33", "*Lee y contesta*: which city does the writer prefer, and why?", BLOG, ["guadalajara", "(climate|clima|weather|calm|tranquil|quiet|relaxed|peaceful)"], "Guadalajara: better climate and a calmer life.", "*Prefiero Guadalajara: el clima es mejor y la vida es más tranquila.*"),
    read("U19.L06.a07", "G33", "*Lee y contesta*: what does she mean by *habla más golpeado*?", BLOG, ["(strong|loud|direct|fuerte|directo|harsh|blunt|forceful|firm)"], "People speak strongly and directly.", "She explains it herself: *fuerte y directo*. A perception, not a criticism: *pero es muy amable*."),
    read("U19.L06.a08", CARD.trafico, "*Lee*: what does *El tráfico es parecido* mean?", BLOG, ["(similar|same|alike|like)"], "The traffic is similar.", "*Parecido* = similar.", { activityType: "TM" }),
    own(
      "U19.L06.a09",
      "G33",
      "A six-month job in one of the two cities: which do you choose, and why? Two comparisons.",
      "Prefiero Monterrey: la renta es más cara, pero tengo más oportunidades de trabajo. Además, las montañas son más bonitas que en Guadalajara.",
      `^(?=.*(monterrey|guadalajara))${times(2, `(${COMPARE}|m[aá]s ${W}|menos ${W}|mejor|peor)`)}${NO_SLIPS}${notCopy("Prefiero Monterrey: la renta es más cara, pero tengo más oportunidades de trabajo. Además, las montañas son más bonitas que en Guadalajara.")}${PARA}$`,
      "What counts: a city and two comparisons.",
      { long: true },
    ),
    wrapup("U19.L06.a10", ["You sorted facts into two columns and found the writer's opinion in the last paragraph."], ["Next: choosing a phone with a seller."]),
  ],
};

// ---------------------------------------------------------------------------
// U19.L07

const PHONES: Block = {
  kind: "sign",
  style: "street",
  lines: ["Nube 5 · cámara 50 MP · batería 2 días · pantalla 6.1″ · $4,800", "Brisa 3 · cámara 12 MP · batería 3 días · pantalla 6.5″ · $3,600"],
  caption: "Two phones. Your budget for your mum: $4,000",
};
const SELLER = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Vendedor", es: line }] });
const NO_TU = `(?!.*${at("(t[uú]|tienes|puedes|quieres|recomiendas|sabes|eres)")})`;

const L07: Lesson = {
  id: "U19.L07",
  slug: "u19-l07",
  title: "¿Cuál compro?",
  profile: "ES",
  minutes: "10–12",
  objective: "Compare two products with a seller and decide, with a reason.",
  version: "1",
  after: ["U19.L06"],
  activities: [
    {
      id: "U19.L07.a01",
      kind: "explain",
      step: 1,
      title: "Asking, comparing, deciding",
      concepts: ["G33", "G125", CARD.recomienda, CARD.bateria, CARD.camara, CARD.pantalla, CARD.memoria],
      blocks: [
        { kind: "examples", items: [{ es: "¿Cuál me recomienda? · ¿Cuál es mejor para…?", en: "Which do you recommend? · Which is better for…?" }, { es: "Este es más…, pero el otro…", en: "comparing" }, { es: "Me llevo este.", en: "I'll take this one (Mexico)." }] },
        { kind: "dialogue", lines: [{ who: "Clienta", es: "¿Cuál me recomienda, joven?" }, { who: "Vendedor", es: "Este tiene mejor cámara, pero el otro tiene más batería." }, { who: "Clienta", es: "¿Y cuál es más barato?" }, { who: "Vendedor", es: "Este, por quinientos pesos menos." }, { who: "Clienta", es: "Me llevo el más barato." }] },
        { kind: "note", text: `The seller is *usted*. *A meses sin intereses* (in interest-free instalments) is what shops in Mexico offer. ${SPEAKING_NOTE}` },
      ],
    },
    build("U19.L07.a02", "G33", "*Ordena* the conversation.", ["¿Cuál me recomienda?", "Este tiene mejor cámara, pero el otro tiene más batería.", "¿Y cuál es más barato?", "Me llevo el más barato."], "Ask, compare, ask again, decide."),
    turn("U19.L07.a03", "G125", "*En la tienda.* You're buying a phone for your mum. Ask the seller which one he recommends.", "Buenas tardes. ¿Cuál me recomienda para mi mamá?", `^(?=.*¿cu[aá]l )${NO_TU}${PARA}$`, "*¿Cuál me recomienda?*: *cuál* to choose; *usted*.", {
      scene: PHONES,
      wrong: [{ answer: "¿Qué me recomiendas?", feedback: "The seller is *usted*, and you're choosing between two: *¿Cuál me recomienda?*", tag: "que-cual" }],
    }),
    turn("U19.L07.a04", "G125", "He doesn't say the price. Ask.", "¿Y cuánto cuesta cada uno?", `^(?=.*(cu[aá]nto cuesta|cu[aá]nto cuestan|qu[eé] precio|cu[aá]l es (el|m[aá]s) (precio|barato)|cu[aá]nto (es|son|vale)))${NO_TU}${PARA}$`, "*¿Cuánto cuesta? / ¿Cuál es más barato?*", { scene: SELLER("El Nube 5 tiene mejor cámara que el Brisa 3. Es el mejor de la tienda.") }),
    turn(
      "U19.L07.a05",
      "G33",
      "Compare the two phones for your mum: two comparisons.",
      "El Nube 5 es más caro, pero el Brisa 3 tiene más batería y la pantalla es más grande.",
      `^${times(2, `(${COMPARE}|m[aá]s ${W}|menos ${W}|mejor|peor)`)}${NO_SLIPS}${PARA}$`,
      "What counts: two comparisons (one can be *mejor / peor*).",
      { long: true, scene: SELLER("El Nube 5 cuesta cuatro mil ochocientos, y el Brisa 3, tres mil seiscientos.") },
    ),
    turn("U19.L07.a06", "G125", "Ask one more thing, with *¿Qué* + a noun?", "¿Qué colores tiene el Brisa 3?", `^(?=.*¿qu[eé] ${W})(?!.*¿qu[eé] (es|son) (tu|tus|su|sus) )${NO_TU}${PARA}$`, "*¿Qué* + noun: *¿Qué colores…? ¿Qué memoria…?*", { scene: SELLER("¿Algo más que quiera saber?") }),
    turn(
      "U19.L07.a07",
      "G33",
      "Decide, with a reason. (Remember the budget: $4,000.)",
      "Me llevo el Brisa 3 porque es más barato y tiene mejor batería.",
      `^(?=.*${at("me llevo")})(?=.*${at("(porque|es que|ya que)")})${NO_SLIPS}${PARA}$`,
      "What counts: *me llevo…* and a reason.",
      { long: true, scene: SELLER("Entonces, ¿cuál se lleva?"), wrong: [{ answer: "Me llevo el Brisa 3.", feedback: "Add a reason: *…porque es más barato*.", tag: "respuesta-incompleta" }] },
    ),
    own(
      "U19.L07.a08",
      "G33",
      "Message your sister: which phone you bought for Mum, and why (two comparisons).",
      "¡Hola! Le compré a mamá el Brisa 3. No tiene tan buena cámara como el otro, pero es más barato y la batería dura más.",
      `^${words(10)}${times(2, `(${COMPARE}|m[aá]s ${W}|menos ${W}|mejor|peor)`)}${NO_SLIPS}${notCopy("¡Hola! Le compré a mamá el Brisa 3. No tiene tan buena cámara como el otro, pero es más barato y la batería dura más.")}${PARA}$`,
      "What counts: two comparisons and the phone you chose. (*Compré* is the past: Unit 21. *Me llevo / voy a comprar* work too.)",
      { long: true, scene: PHONES },
    ),
    wrapup("U19.L07.a09", ["You asked with *cuál* and *qué*, compared and decided with a reason: *Me llevo… porque…*"], ["Next: the Unit 19 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U19.L08

const HOTELS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Reseña · Hotel Casa Azul", es: "Está en el centro, a dos cuadras de la plaza. Las habitaciones son más pequeñas que en otros hoteles, pero el desayuno es riquísimo. $1,200 la noche." },
    { who: "Reseña · Hotel Los Almendros", es: "Está más lejos del centro, pero tiene la alberca más grande de Mérida. Es más caro: $1,800 la noche. El servicio es tan bueno como en Casa Azul." },
  ],
};
const COUPLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Él", es: "El depa de la Roma es más bonito, pero el de la Narvarte es más barato y está más cerca de mi trabajo." },
    { who: "Ella", es: "Sí, y el de la Roma no tiene tanta luz como el otro." },
    { who: "Él", es: "Entonces, ¿el de la Narvarte?" },
    { who: "Ella", es: "Sí, el de la Narvarte." },
  ],
};

const L08: Lesson = {
  id: "U19.L08",
  slug: "u19-l08",
  title: "Comprobación de la Unidad 19",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 19: comparing, the superlative, *qué / cuál*, and recommending one option.",
  version: "1",
  after: ["U19.L07"],
  spacedDays: 1,
  activities: [
    {
      id: "U19.L08.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "New situations, no hints. Answer what you can; nothing is locked, and anything that needs more practice comes back in your reviews." },
        { kind: "note", text: "*Lee y contesta · Completa · Escribe*." },
      ],
    },
    read("U19.L08.a02", "G33", "*Lee y contesta*: which hotel is cheaper?", HOTELS, ["(casa azul|azul|first|primer)"], "Casa Azul.", "*$1,200* against *$1,800*.", { not: "almendros" }),
    read("U19.L08.a03", "G33", "*Lee y contesta*: what's the best thing about Los Almendros?", HOTELS, ["(pool|alberca|swimming)"], "The biggest pool in Mérida.", "*La alberca más grande de Mérida.*"),
    read("U19.L08.a04", "G33", "*Lee y contesta*: how is the service in the two hotels?", HOTELS, ["(same|equal|as good|igual|tan bueno|both|similar|good)"], "Equally good.", "*Tan bueno como en Casa Azul.*", { not: "better|worse|mejor|peor" }),
    read("U19.L08.a05", "G33", "*Lee y contesta*: which flat does the couple choose, and why?", COUPLE, ["narvarte", "(cheap|barato|close|cerca|near|light|luz|work|trabajo)"], "The one in Narvarte: cheaper, closer to his work and with more light.", "*Más barato, más cerca, y el otro no tiene tanta luz.*"),
    gap("U19.L08.a06", "G33", "El metro es más rápido ___ el camión.", ["que"], "*Que*.", { wrong: [{ answer: "de", ...deQue("Comparing: *que*.") }] }),
    gap("U19.L08.a07", "G33", "La bolsa cuesta más ___ mil pesos.", ["de"], "With a number: *de*.", { wrong: [{ answer: "que", ...deQue("With a number: *más de*.") }] }),
    gap("U19.L08.a08", "G33", "Es la ciudad más bonita ___ México.", ["de"], "Superlative: *de*.", { wrong: [{ answer: "en", ...superEn("*La más bonita de México*.") }] }),
    gap("U19.L08.a09", "G125", "¿___ es tu número de celular?", ["Cuál"], "*¿Cuál es…?*", { wrong: [{ answer: "Qué", ...queCual("For a piece of information: *¿Cuál es…?*") }] }),
    gap("U19.L08.a10", "G33", "Mi hermano ___ tiene veinte años; yo tengo dieciocho. (older)", ["mayor"], "*Mayor*.", { accepted: [{ answer: "más grande", feedback: "Correct and very Mexican. *Mayor* works everywhere.", tag: "variante-regional" }], wrong: [{ answer: "más mayor", ...masMejor("*Mayor* already compares.") }] }),
    gap("U19.L08.a11", "G33", "Hoy no hay ___ gente como ayer.", ["tanta"], "*Tanta gente*.", { wrong: [{ answer: "tanto", ...agree("*Gente* is feminine: *tanta*.") }] }),
    own(
      "U19.L08.a12",
      "G33",
      "A friend is going to Mérida. Recommend one of the two hotels, with at least three comparisons.",
      "Te recomiendo Casa Azul. Es más barato que Los Almendros y está más cerca del centro. Las habitaciones son más pequeñas, pero el desayuno es el mejor de la zona.",
      `^${words(15)}${times(3, `(${COMPARE}|m[aá]s ${W}|menos ${W}|mejor|peor|${SUPER})`)}${NO_SLIPS}${NO_SUPER_EN}${notCopy("Te recomiendo Casa Azul. Es más barato que Los Almendros y está más cerca del centro. Las habitaciones son más pequeñas, pero el desayuno es el mejor de la zona.")}${PARA}$`,
      "What counts: three comparisons, with *que / de* right.",
      { long: true, scene: HOTELS },
    ),
    wrapup("U19.L08.a13", ["You used Unit 19 in new situations: comparing, *el más … de*, *qué / cuál*, recommending.", "Anything that needs more practice comes back in your reviews."], ["Next: Unit 20, *Mi gente*: people, *saber / conocer*, and the A2.1 course check."]),
  ],
};

export const UNIT_19: Unit = {
  id: "U19",
  slug: "u19",
  number: 19,
  level: "a2",
  course: "A2.1",
  title: "Comparar",
  english: "Comparing",
  purpose:
    "Compare in order to choose: más / menos … que, tan … como, mejor, peor, mayor, menor, el más … de and -ísimo, and qué or cuál in questions. Then read a blog comparing two cities and choose a phone with a seller.",
  note: "Prices are illustrative (2026). Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08],
};
