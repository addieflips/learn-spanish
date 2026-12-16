// Unit 25 — Vidas (Course A2.2, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §3, Unidad 25 (U25.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Telling a life closes the past: years and big numbers, the phase verbs
// (empezar a, acabar de, volver a, dejar de: G49), story connectors (G127),
// a graded biography of Frida Kahlo, the life of someone close, and the
// A2.2 course check (U25.L06), reported skill by skill like the A2.1 check.
// Imperfect and preterite still are not contrasted (B1.1.1): description and
// habits in the imperfect, events in the preterite.
// A2.2 language (CA2-3): short Spanish instructions, English explanations.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6).
import { aloud, bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { IMPF, NO_IMPF_SLIPS, PARA, PRET, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_25_CONTENT_KEY = "sobremesa-lesson-content-u25";

const CARD = {
  mil: "basico-numeros-mil",
  millon: "basico-numeros-millon",
  siglo: "medio-mas-sustantivos-siglo",
  nacer: "basico-verbos-comunes-1-nacer",
  morir: "basico-verbos-comunes-1-morir",
  casarse: "basico-verbos-comunes-3-casarse",
  casarseCon: "avanzado-verbos-con-preposicion-casarse-con",
  divorciarse: "basico-verbos-comunes-3-divorciarse",
  graduarse: "avanzado-educacion-graduarse",
  jubilarse: "avanzado-finanzas-personales-jubilarse",
  ninez: "avanzado-familia-y-crianza-ninez",
  juventud: "medio-vida-y-sociedad-juventud",
  vejez: "medio-vida-y-sociedad-vejez",
  empezar: "basico-verbos-comunes-1-empezar",
  dejarDe: "avanzado-verbos-con-preposicion-dejar-de",
  volverA: "avanzado-verbos-con-preposicion-volver-a",
  fumar: "extra-verbos-3-fumar",
  acaboDeHablar: "frases-medio-hace-acabo-de-hablar-con-ella",
  dejeDeFumar: "frases-medio-hace-deje-de-fumar-hace-un-ano",
  empeceEnero: "frases-medio-hace-empece-a-estudiar-en-enero",
  entonces: "basico-conectores-y-palabras-utiles-entonces",
  despues: "basico-tiempo-y-calendario-despues",
  porFin: "extra-conectores-y-adverbios-por-fin",
  alPrincipio: "medio-tiempo-y-frecuencia-al-principio",
  alFinal: "medio-tiempo-y-frecuencia-al-final",
  primeroLuego: "frases-medio-contar-lo-que-paso-primero-fuimos-al-mercado-y-luego-comi",
  despuesDeComer: "frases-medio-contar-lo-que-paso-despues-de-comer-dimos-una-vuelta-por",
  pintor: "extra-personas-y-sociedad-pintor",
  museo: "basico-lugares-museo",
  accidente: "medio-vida-y-sociedad-accidente",
} as const;

export const UNIT_25_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** A year, in figures or in words: *1907, mil novecientos siete, dos mil diez*. */
const YEAR = `(1[5-9]\\d\\d|20\\d\\d|mil novecientos( ${W}){1,4}|dos mil( ${W}){0,3})`;
/** One phase verb with its preposition and an infinitive (G49). */
const PHASE = {
  empezar: `(empe[cz]|empiez|comen[cz]|comienz)${W} a ${W}(ar|er|ir)(se|me|te)?`,
  acabar: `acab${W} de ${W}(ar|er|ir)(se|me|te)?`,
  volver: `(volv|vuelv)${W} a ${W}(ar|er|ir)(se|me|te)?`,
  dejar: `dej${W} de ${W}(ar|er|ir)(se|me|te)?`,
};
const ANY_PHASE = `(${PHASE.empezar}|${PHASE.acabar}|${PHASE.volver}|${PHASE.dejar})`;
/** No phase verb without its preposition (*empecé estudiar, dejé fumar*). */
const NO_PHASE_SLIPS = `(?!.*${at(`(empe[cz]|empiez|comen[cz]|comienz|acab|dej)${W} ${W}(ar|er|ir)`)})`;
/** One story connector (G127). */
const CONNECTOR = "(primero|al principio|despu[eé]s|luego|m[aá]s tarde|entonces|al d[ií]a siguiente|unos (a[ñn]os|meses|d[ií]as) despu[eé]s|al final|por fin|cuando)";

const calco = (feedback: string) => ({ feedback, tag: "anio-calco" });
const unMil = (feedback: string) => ({ feedback, tag: "un-mil" });
const phasePrep = (feedback: string) => ({ feedback, tag: "perifrasis-preposicion" });

/** A number or year to write out in words (TS). */
const inWords = (id: string, concept: string, figure: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*Escribe* in words: **${figure}**`, answers, explanation, { placeholder: "en palabras", ...extra });

const ACCENT = "The accent mark counts here: *nació, murió, se casó*.";
const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U25.L01

const FAMILY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mariana (Querétaro)", es: "Mi abuelo Ramón nació en 1941 en un rancho de Guanajuato. Se casó con mi abuela en 1963 y se jubiló en 2001." },
    { who: "Mariana", es: "Mi mamá nació en 1968. Se graduó de la universidad en 1990 y un año después se casó con mi papá. Yo nací en 1998." },
    { who: "Mariana", es: "Mi abuelo murió en 2019, a los setenta y ocho años. Hace poco mis papás compraron una casa: costó dos millones de pesos." },
  ],
};

const L01: Lesson = {
  id: "U25.L01",
  slug: "u25-l01",
  title: "Nació en 1907",
  profile: "PE",
  minutes: "9–11",
  objective: "Say and write years and numbers over a thousand, and use the words for the stages of a life.",
  version: "1",
  after: ["U24.L07"],
  activities: [
    {
      id: "U25.L01.a01",
      kind: "explain",
      step: 1,
      title: "Years are just numbers",
      concepts: ["F42", "G21", CARD.mil, CARD.millon, CARD.siglo, CARD.nacer, CARD.morir, CARD.casarse, CARD.casarseCon, CARD.divorciarse, CARD.graduarse, CARD.jubilarse, CARD.ninez, CARD.juventud, CARD.vejez],
      blocks: [
        { kind: "text", text: "Spanish reads a year as one big number, never in pairs like English *nineteen oh-seven*." },
        {
          kind: "examples",
          items: [
            { es: "1907 · mil novecientos siete", en: "not «diecinueve cero siete»" },
            { es: "1985 · mil novecientos ochenta y cinco · 2026 · dos mil veintiséis", en: "" },
            { es: "mil · dos mil · diez mil · cien mil · un millón de pesos", en: "*mil* never takes *un*; *millón* takes *de* before a noun" },
            { es: "$25,000 · veinticinco mil pesos · el siglo XXI (veintiuno)", en: "Mexico writes thousands with a comma; centuries in Roman numerals" },
            { es: "nacer · crecer · graduarse · casarse con · divorciarse · jubilarse · morir", en: "to be born · grow up · graduate · marry · divorce · retire · die" },
            { es: "la niñez · la juventud · la vejez", en: "childhood · youth · old age" },
          ],
        },
        { kind: "note", text: `*Casarse con* someone: *Se casó con Diego.* ✗ *Se casó a Diego.* ${SPEAKING_NOTE}` },
      ],
    },
    pick("U25.L01.a02", "F42", "*Elige*: how do you say **1907**?", ["mil novecientos siete", "diecinueve cero siete", "un mil novecientos siete"], 0, "*Mil novecientos siete*: one number.", {
      wrong: { 1: calco("English reads years in pairs; Spanish reads one number: *mil novecientos siete*."), 2: unMil("*Mil* never takes *un*: *mil novecientos siete*.") },
    }),
    read("U25.L01.a03", CARD.casarse, "*Lee y contesta*: when did Mariana's grandparents get married?", FAMILY, ["(1963|sixty three|sesenta y tres)"], "In 1963.", "*Se casó con mi abuela en 1963.*"),
    read("U25.L01.a04", CARD.jubilarse, "*Lee y contesta*: when did her grandfather retire, and how old was he when he died?", FAMILY, ["2001", "(78|seventy eight|setenta y ocho)"], "He retired in 2001 and died at 78.", "*Se jubiló en 2001… murió en 2019, a los setenta y ocho años.*"),
    inWords("U25.L01.a05", "F42", "1985", ["mil novecientos ochenta y cinco"], "*Mil novecientos ochenta y cinco.*", {
      wrong: [{ answer: "diecinueve ochenta y cinco", ...calco("One number: *mil novecientos ochenta y cinco*.") }, { answer: "un mil novecientos ochenta y cinco", ...unMil("*Mil*, without *un*.") }],
    }),
    inWords("U25.L01.a06", "F42", "2026", ["dos mil veintiséis"], "*Dos mil veintiséis.*", {
      wrong: [{ answer: "veinte veintiséis", ...calco("One number: *dos mil veintiséis*.") }, { answer: "dos miles veintiséis", feedback: "*Mil* doesn't change in the plural: *dos mil*.", tag: "miles-plural" }],
    }),
    inWords("U25.L01.a07", CARD.mil, "$25,000 (pesos)", ["veinticinco mil pesos"], "*Veinticinco mil pesos.*", {
      wrong: [{ answer: "veinticinco miles pesos", feedback: "*Mil* doesn't change: *veinticinco mil*.", tag: "miles-plural" }, { answer: "veinticinco mil de pesos", feedback: "*Mil* goes straight to the noun: *veinticinco mil pesos*.", tag: "millon-de" }],
    }),
    write("U25.L01.a08", CARD.millon, "*Escribe* in Spanish: «a million pesos»", ["un millón de pesos"], "*Un millón de pesos*: *millón* is a noun, so it takes *de*.", {
      wrong: [{ answer: "un millón pesos", feedback: "*Millón* takes *de* before a noun: *un millón de pesos*.", tag: "millon-de" }, { answer: "un mil millón de pesos", ...unMil("*Un millón de pesos.*") }],
    }),
    write("U25.L01.a09", CARD.siglo, "*Escribe* in Spanish: «the twenty-first century»", ["el siglo veintiuno", "el siglo XXI", "el siglo 21"], "*El siglo XXI*, read *veintiuno*.", {
      wrong: [{ answer: "el veintiuno siglo", feedback: "The number goes after: *el siglo veintiuno*.", tag: "orden-numero" }],
    }),
    write("U25.L01.a10", CARD.casarse, "*Escribe* in Spanish: «My parents got married in 1989.»", ["Mis papás se casaron en 1989", "Mis padres se casaron en 1989", "Mis papás se casaron en mil novecientos ochenta y nueve", "Mis padres se casaron en mil novecientos ochenta y nueve"], "*Se casaron en 1989.*", {
      wrong: [{ answer: "Mis papás casaron en 1989", feedback: "*Casarse* is reflexive: *se casaron*.", tag: "reflexivo-sin-pronombre" }],
    }),
    write("U25.L01.a11", CARD.casarseCon, "*Escribe* in Spanish: «My aunt married a Canadian.»", ["Mi tía se casó con un canadiense"], "*Se casó con…*", {
      wrong: [
        { answer: "Mi tía se casó a un canadiense", feedback: "*Casarse con* someone: *se casó con un canadiense*.", tag: "casarse-con" },
        { answer: "Mi tía se casó un canadiense", feedback: "*Casarse con* someone: *se casó con un canadiense*.", tag: "casarse-con" },
        { answer: "Mi tía casó con un canadiense", feedback: "*Casarse* is reflexive: *se casó*.", tag: "reflexivo-sin-pronombre" },
      ],
    }),
    strictAccents(dictation("U25.L01.a12", CARD.nacer, "Frida Kahlo was born in 1907.", ["Frida Kahlo nació en 1907", "Frida Kahlo nació en mil novecientos siete"], "*Nació en 1907.*"), ACCENT),
    own(
      "U25.L01.a13",
      CARD.nacer,
      "*Línea de vida*: five important dates in your family, each with a verb (*nació, se casó, se fue, se jubiló…*).",
      "Mi abuela Carmen nació en 1950 en Veracruz. Creció en un pueblo cerca del mar. En 1971 se casó con mi abuelo. Mi mamá nació en 1974. Mi abuela se jubiló en 2012 y ahora vive con nosotros.",
      `^${words(20)}${times(3, YEAR)}${times(3, PRET)}${notCopy("Mi abuela Carmen nació en 1950 en Veracruz. Creció en un pueblo cerca del mar. En 1971 se casó con mi abuelo. Mi mamá nació en 1974. Mi abuela se jubiló en 2012 y ahora vive con nosotros.")}${PARA}$`,
      "What counts: three years or more and three past-tense verbs.",
      { long: true, wrong: [{ answer: "Mi abuela nació en diecinueve cincuenta.", ...calco("One number: *mil novecientos cincuenta*.") }] },
    ),
    aloud("U25.L01.a15", "F42", "Read the years out loud, as one number each.", "1907, 1985, 2026", ["linking"], "*mil novecientos siete, mil novecientos ochenta y cinco, dos mil veintiséis*."),
    wrapup("U25.L01.a14", ["Years are one number: *mil novecientos siete, dos mil veintiséis*.", "*Mil* without *un*; *un millón de* + noun; *casarse con*."], ["Next: *empezó a pintar, dejó de fumar*."]),
  ],
};

// ---------------------------------------------------------------------------
// U25.L02

const NEWS: Block = {
  kind: "dialogue",
  lines: [{ who: "Gaby (por chat)", es: "¡Hola! Hace siglos que no sé nada de ti. ¿Qué hay de nuevo? ¡Cuéntame!" }],
};

const L02: Lesson = {
  id: "U25.L02",
  slug: "u25-l02",
  title: "Empezó a pintar; dejó de fumar",
  profile: "GR",
  minutes: "8–10",
  objective: "Use *empezar a, acabar de, volver a* and *dejar de* + infinitive.",
  version: "1",
  after: ["U25.L01"],
  activities: [
    {
      id: "U25.L02.a01",
      kind: "explain",
      step: 1,
      title: "Four useful verb pairs",
      concepts: ["G49", CARD.empezar, CARD.dejarDe, CARD.volverA, CARD.fumar, CARD.acaboDeHablar, CARD.dejeDeFumar, CARD.empeceEnero],
      blocks: [
        { kind: "text", text: "The first verb changes; the second stays in the infinitive, after its little word (*a* or *de*)." },
        {
          kind: "examples",
          items: [
            { es: "empezar a + infinitive · Empecé a estudiar español hace un año.", en: "to start doing" },
            { es: "acabar de + infinitive · Acabo de ver a tu hermana.", en: "to have just done (present: *acabo* = just now)" },
            { es: "volver a + infinitive · Nunca volvió a vivir en Coyoacán.", en: "to do again" },
            { es: "dejar de + infinitive · ¿Por qué dejaste de ir al gimnasio?", en: "to stop doing" },
          ],
        },
        { kind: "note", text: "✗ *Empecé estudiar*, ✗ *dejé a fumar*, ✗ *empezó a pintó*. *Acabé de comer* (preterite) means «I finished eating»; for «I've just eaten», *acabo de comer*." },
      ],
    },
    pick("U25.L02.a02", "G49", "*Completa*: *Empecé ___ estudiar español en enero.*", ["a", "de", "en"], 0, "*Empezar a.*", { wrong: { 1: phasePrep("Starting takes *a*: *empecé a estudiar*."), 2: phasePrep("*Empezar a.*") } }),
    pick("U25.L02.a03", "G49", "*Completa*: *Mi papá dejó ___ fumar en 2010.*", ["de", "a"], 0, "*Dejar de.*", { wrong: { 1: phasePrep("Stopping takes *de*: *dejó de fumar*.") } }),
    pick("U25.L02.a04", "G49", "*Completa*: *—¿Quieres un taco? —No, gracias, acabo ___ comer.*", ["de", "a"], 0, "*Acabar de.*", { wrong: { 1: phasePrep("*Acabar de*: *acabo de comer*.") } }),
    bank("U25.L02.a13", "G49", "*Mi hermana empezó ___ correr en enero.*", ["de", "a", "(nothing)"], 1, "*empezar a* + infinitive: *empezó a correr*.", { wrong: { 0: { feedback: "*dejar de*, but *empezar a*.", tag: "perifrasis-a" }, 2: { feedback: "*empezar* needs *a* before the infinitive.", tag: "perifrasis-a" } } }),
    write("U25.L02.a05", "G49", "*Escribe* in Spanish: «I've just arrived.» (a minute ago)", ["Acabo de llegar"], "*Acabo de llegar.*", {
      accepted: [{ answer: "Ya llegué", feedback: "Correct and very Mexican for «I'm here». To say *just*: *acabo de llegar*.", tag: "otra-forma" }],
      wrong: [
        { answer: "Acabo llegar", ...phasePrep("*Acabar de*: *acabo de llegar*.") },
        { answer: "Acabé de llegar", feedback: "*Acabé de…* means «I finished…». «I've just arrived»: *acabo de llegar*.", tag: "acabar-de-tiempo" },
      ],
    }),
    write("U25.L02.a06", "G49", "*Escribe* in Spanish: «She started painting at eighteen.»", ["Empezó a pintar a los dieciocho años", "Empezó a pintar a los 18 años", "Empezó a pintar a los dieciocho", "Empezó a pintar a los 18", "Comenzó a pintar a los dieciocho años", "Comenzó a pintar a los 18 años"], "*Empezó a pintar a los dieciocho años.*", {
      wrong: [
        { answer: "Empezó pintar a los dieciocho años", ...phasePrep("*Empezar a*: *empezó a pintar*.") },
        { answer: "Empezó a pintó a los dieciocho años", feedback: "Only the first verb changes: *empezó a pintar*.", tag: "segundo-verbo-conjugado" },
        { answer: "Empezó a pintando a los dieciocho años", feedback: "After *a*, the infinitive: *empezó a pintar*.", tag: "segundo-verbo-conjugado" },
      ],
    }),
    write("U25.L02.a07", "G49", "*Escribe* in Spanish: «I stopped smoking two years ago.»", ["Dejé de fumar hace dos años", "Hace dos años dejé de fumar", "Dejé de fumar hace 2 años", "Hace 2 años dejé de fumar"], "*Dejé de fumar hace dos años.*", {
      wrong: [{ answer: "Dejé fumar hace dos años", ...phasePrep("*Dejar de*: *dejé de fumar*.") }, { answer: "Dejé a fumar hace dos años", ...phasePrep("Stopping takes *de*: *dejé de fumar*.") }],
    }),
    write("U25.L02.a08", "G49", "*Escribe* in Spanish: «He never lived in Coyoacán again.»", ["Nunca volvió a vivir en Coyoacán", "No volvió a vivir nunca en Coyoacán", "No volvió a vivir en Coyoacán nunca", "Nunca más volvió a vivir en Coyoacán", "Nunca regresó a vivir en Coyoacán"], "*Nunca volvió a vivir en Coyoacán.*", {
      wrong: [{ answer: "Nunca volvió vivir en Coyoacán", ...phasePrep("*Volver a*: *volvió a vivir*.") }],
    }),
    write("U25.L02.a09", "G49", "*Escribe* in Spanish: «Why did you stop going to the gym?» (*tú*)", ["¿Por qué dejaste de ir al gimnasio?", "¿Por qué dejaste de ir al gym?"], "*¿Por qué dejaste de ir…?*", {
      wrong: [{ answer: "¿Por qué dejaste ir al gimnasio?", ...phasePrep("*Dejar de*: *dejaste de ir*.") }],
    }),
    own(
      "U25.L02.a10",
      "G49",
      "Four true sentences about you: one with *empezar a*, one with *acabar de*, one with *volver a* and one with *dejar de*.",
      "Empecé a correr en marzo. Acabo de terminar un libro muy bueno. El año pasado volví a ver a mi mejor amiga de la primaria. Dejé de tomar refresco hace un mes.",
      `^${["empezar", "acabar", "volver", "dejar"].map((k) => `(?=.*${at(PHASE[k as keyof typeof PHASE])})`).join("")}${NO_PHASE_SLIPS}${notCopy("Empecé a correr en marzo. Acabo de terminar un libro muy bueno. El año pasado volví a ver a mi mejor amiga de la primaria. Dejé de tomar refresco hace un mes.")}${PARA}$`,
      "What counts: the four pairs, each with its *a* or *de* and an infinitive.",
      { long: true, wrong: [{ answer: "Empecé correr en marzo. Acabo terminar un libro. Volví ver a mi amiga. Dejé tomar refresco.", ...phasePrep("Each pair keeps its little word: *empecé a, acabo de, volví a, dejé de*.") }] },
    ),
    own(
      "U25.L02.a11",
      "G49",
      "*Contesta* Gaby's message with your news: something that just happened, something you started and something you stopped doing.",
      "¡Hola, Gaby! Acabo de cambiarme de departamento: ahora vivo cerca del centro. En septiembre empecé a tomar clases de baile y dejé de ir al gimnasio porque no tenía tiempo. ¿Y tú?",
      `^(?=.*${at(PHASE.acabar)})(?=.*${at(PHASE.empezar)})(?=.*${at(PHASE.dejar)})${NO_PHASE_SLIPS}${notCopy("¡Hola, Gaby! Acabo de cambiarme de departamento: ahora vivo cerca del centro. En septiembre empecé a tomar clases de baile y dejé de ir al gimnasio porque no tenía tiempo. ¿Y tú?")}${PARA}$`,
      "What counts: *acabo de…*, *empecé a…* and *dejé de…*.",
      { long: true, activityType: "OP", scene: NEWS },
    ),
    wrapup("U25.L02.a12", ["*Empezar a, acabar de, volver a, dejar de* + infinitive.", "*Acabo de llegar* = I've just arrived."], ["Next: *primero, después, al final*: putting a story in order."]),
  ],
};

// ---------------------------------------------------------------------------
// U25.L03

const BARE: Block = {
  kind: "dialogue",
  lines: [{ who: "Nico, sin conectores", es: "Llegué a Guadalajara en 2019. No conocía a nadie. Busqué departamento. Encontré uno en la colonia Americana. Conocí a mis vecinos. Me sentí en casa." }],
};

const L03: Lesson = {
  id: "U25.L03",
  slug: "u25-l03",
  title: "Primero, después, al final: ordenar un relato",
  profile: "GR",
  minutes: "8–10",
  objective: "Put a story in order with sequence connectors and *cuando* + preterite.",
  version: "1",
  after: ["U25.L02"],
  activities: [
    {
      id: "U25.L03.a01",
      kind: "explain",
      step: 1,
      title: "Tell the reader when",
      concepts: ["G127", CARD.entonces, CARD.despues, CARD.porFin, CARD.alPrincipio, CARD.alFinal, CARD.primeroLuego, CARD.despuesDeComer],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "primero · al principio", en: "first · at first (start)" },
            { es: "después · luego · más tarde · entonces · al día siguiente · unos años después", en: "afterwards · then · later · so, then · the next day · a few years later" },
            { es: "al final · por fin", en: "in the end · at last" },
            { es: "Cuando terminó la escuela, se fue a Monterrey.", en: "*cuando* joins two events" },
            { es: "Después de comer, dimos una vuelta.", en: "*después de* + infinitive" },
          ],
        },
        { kind: "note", text: "Put a comma after a connector that opens a sentence: *Después, …* In Mexico *luego* also means «later, in a while» (*luego te llamo*). ✗ *Después comer*: *después de comer*." },
      ],
    },
    build("U25.L03.a02", "G127", "*Ordena* the story by its connectors.", ["Primero estudió Medicina.", "Después empezó a pintar.", "Unos años más tarde se casó.", "Al final volvió a su pueblo."], "*Primero → después → unos años más tarde → al final.*"),
    pick("U25.L03.a03", "G127", "*Completa*: *___ llegó a la ciudad, no conocía a nadie.*", ["Cuando", "Entonces", "Al final"], 0, "*Cuando* joins the two events.", { wrong: { 1: { feedback: "*Entonces* = so, then; to join two events: *cuando*.", tag: "conector" }, 2: { feedback: "*Al final* closes a story; to join two events: *cuando*.", tag: "conector" } } }),
    pick("U25.L03.a04", "G127", "*Completa*: *Buscamos el hotel dos horas. ___ lo encontramos.*", ["Por fin", "Primero", "Cuando"], 0, "*Por fin* = at last.", { wrong: { 1: { feedback: "*Primero* starts a story. After two hours: *por fin*.", tag: "conector" }, 2: { feedback: "*Cuando* needs two events. Here: *por fin*.", tag: "conector" } } }),
    write("U25.L03.a05", "G127", "*Escribe* in Spanish: «the next day»", ["al día siguiente", "el día siguiente"], "*Al día siguiente.*", {
      wrong: [{ answer: "el próximo día", feedback: "A word-for-word translation: *al día siguiente*.", tag: "calco" }],
    }),
    write("U25.L03.a06", "G127", "*Une* with *cuando*: «She finished school. She went to Monterrey.»", ["Cuando terminó la escuela, se fue a Monterrey", "Cuando terminó la escuela se fue a Monterrey", "Se fue a Monterrey cuando terminó la escuela"], "*Cuando terminó la escuela, se fue a Monterrey.*"),
    write("U25.L03.a07", "G127", "*Escribe* in Spanish, with *cuando*: «When I got home, I took a shower.»", ["Cuando llegué a casa, me bañé", "Cuando llegué a casa me bañé", "Me bañé cuando llegué a casa", "Cuando llegué a mi casa, me bañé", "Cuando llegué a mi casa me bañé", "Me bañé cuando llegué a mi casa"], "*Cuando llegué a casa, me bañé.*", {
      wrong: [{ answer: "Cuando llegé a casa, me bañé", feedback: "*Llegar* in *yo*: *llegué*, with *u*.", tag: "ortografico-yo" }],
    }),
    write("U25.L03.a08", "G127", "*Escribe* in Spanish: «After eating, we went for a walk.»", ["Después de comer, dimos una vuelta", "Después de comer dimos una vuelta", "Después de comer, fuimos a dar una vuelta", "Después de comer fuimos a dar una vuelta", "Después de comer, fuimos a caminar", "Después de comer fuimos a caminar"], "*Después de comer, dimos una vuelta.*", {
      wrong: [{ answer: "Después comer, dimos una vuelta", feedback: "*Después de* + infinitive: *después de comer*.", tag: "despues-de" }],
    }),
    own(
      "U25.L03.a09",
      "G127",
      "*Reescribe* Nico's story with at least four connectors (*primero, después, cuando, al final…*).",
      "Llegué a Guadalajara en 2019. Al principio no conocía a nadie. Primero busqué departamento y por fin encontré uno en la colonia Americana. Unos meses después conocí a mis vecinos. Al final me sentí en casa.",
      `^${words(20)}${times(4, CONNECTOR)}${notCopy("Llegué a Guadalajara en 2019. No conocía a nadie. Busqué departamento. Encontré uno en la colonia Americana. Conocí a mis vecinos. Me sentí en casa.", "Llegué a Guadalajara en 2019. Al principio no conocía a nadie. Primero busqué departamento y por fin encontré uno en la colonia Americana. Unos meses después conocí a mis vecinos. Al final me sentí en casa.")}${PARA}$`,
      "What counts: Nico's story with four connectors or more.",
      { long: true, scene: BARE },
    ),
    own(
      "U25.L03.a10",
      "G127",
      "Five sentences, in order: how you came to study Spanish.",
      "Primero viajé a Oaxaca con unos amigos. Cuando llegué, no entendía nada. Entonces compré un libro. Después empecé a ver series en español. Al final encontré Sobremesa.",
      `^${words(20)}${times(3, CONNECTOR)}${times(3, PRET)}${notCopy("Primero viajé a Oaxaca con unos amigos. Cuando llegué, no entendía nada. Entonces compré un libro. Después empecé a ver series en español. Al final encontré Sobremesa.")}${PARA}$`,
      "What counts: three connectors and three past-tense verbs.",
      { long: true },
    ),
    wrapup("U25.L03.a11", ["*Primero / al principio → después, luego, más tarde, entonces → al final, por fin.*", "*Cuando* + preterite joins two events; *después de* + infinitive."], ["Next: the life of Frida Kahlo."]),
  ],
};

// ---------------------------------------------------------------------------
// U25.L04
// Facts checked against standard biographies (birth and death dates, polio,
// the 1925 bus accident, the mirror over her bed, the 1929 marriage, the
// years in the United States, the 1953 exhibition, the Casa Azul museum).

const FRIDA: Block = {
  kind: "dialogue",
  lines: [
    { who: "Biografía · Frida Kahlo (1907–1954)", es: "Frida Kahlo nació el 6 de julio de 1907 en Coyoacán, que hoy es parte de la Ciudad de México. Vivía con sus papás y sus hermanas en una casa azul." },
    { who: "Biografía", es: "A los seis años tuvo polio. Estuvo muchos meses en cama y después caminaba con dificultad. Su papá, que era fotógrafo, la animaba a hacer deporte: nadaba, jugaba fútbol y andaba en bicicleta." },
    { who: "Biografía", es: "En 1922 empezó a estudiar en la Escuela Nacional Preparatoria. Quería ser doctora. Pero en 1925, cuando tenía dieciocho años, tuvo un accidente muy grave: el camión en el que viajaba chocó con un tranvía." },
    { who: "Biografía", es: "Pasó meses en cama. Entonces empezó a pintar. Su mamá le puso un espejo arriba de la cama, y Frida se pintaba a sí misma: así nacieron sus primeros autorretratos." },
    { who: "Biografía", es: "En 1929 se casó con Diego Rivera, un pintor muy famoso. Unos años después vivieron en Estados Unidos: en San Francisco, en Detroit y en Nueva York." },
    { who: "Biografía", es: "Frida pintaba su vida, su cuerpo y México. Usaba vestidos tradicionales de Tehuantepec y flores en el pelo. Más de la tercera parte de sus obras son autorretratos." },
    { who: "Biografía", es: "Al final de su vida estaba muy enferma, pero no dejó de pintar. En 1953 tuvo su primera exposición individual en México: llegó en ambulancia y recibió a la gente desde su cama." },
    { who: "Biografía", es: "Murió el 13 de julio de 1954 en la Casa Azul. Hoy la casa es un museo y la visitan miles de personas cada año." },
  ],
};

const L04: Lesson = {
  id: "U25.L04",
  slug: "u25-l04",
  title: "Frida Kahlo",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a graded biography of about 300 words, using the years as signposts.",
  version: "1",
  after: ["U25.L03"],
  activities: [
    {
      id: "U25.L04.a01",
      kind: "explain",
      step: 1,
      title: "Read with a time line",
      concepts: [CARD.pintor, CARD.museo, CARD.accidente],
      blocks: [
        { kind: "text", text: "Biographies go in order of time. Use the years as signposts, and make a time line in your head while you read." },
        {
          kind: "examples",
          items: [
            { es: "la polio · el accidente · grave", en: "polio · the accident · serious" },
            { es: "el pintor / la pintora · el autorretrato · la obra", en: "the painter · the self-portrait · the work (of art)" },
            { es: "el camión · el tranvía", en: "in Mexico, *camión* = bus (also lorry) · the tram" },
          ],
        },
      ],
    },
    build("U25.L04.a02", "G127", "*Ordena* Frida's time line (read the biography in the next activities if you need to).", ["1907: nació en Coyoacán.", "A los seis años: tuvo polio.", "1925: tuvo un accidente.", "1929: se casó con Diego Rivera.", "1954: murió en la Casa Azul."], "Born 1907, polio at six, the accident in 1925, married in 1929, died in 1954."),
    read("U25.L04.a03", "G35", "*Lee* (soon: listen) *y contesta*: why did she walk with difficulty as a child?", FRIDA, ["polio"], "Because she had polio at six.", "*A los seis años tuvo polio… caminaba con dificultad.*"),
    read("U25.L04.a04", "G38", "*Lee y contesta*: what did she want to be when she started at the Preparatoria?", FRIDA, ["(doctor|medic|medica)"], "A doctor.", "*Quería ser doctora.*"),
    read("U25.L04.a05", "G35", "*Lee y contesta*: what happened in 1925?", FRIDA, ["(accident|crash|choc|bus|camion|tram|tranvia|streetcar)"], "A serious accident: her bus crashed into a tram.", "*Tuvo un accidente muy grave: el camión… chocó con un tranvía.*"),
    read("U25.L04.a06", CARD.pintor, "*Lee y contesta*: why do you think she painted so many self-portraits?", FRIDA, ["(bed|cama|mirror|espejo|alone|sola|herself|misma|body|cuerpo|life|vida|sick|enferm|accident)"], "She spent months in bed with a mirror above her: she was the subject she had closest.", "*Su mamá le puso un espejo arriba de la cama… se pintaba a sí misma.*"),
    read("U25.L04.a07", CARD.accidente, "*Lee*: what does *camión* mean in this biography?", FRIDA, ["bus"], "A bus.", "In Mexico *el camión* is the city bus (and also a lorry); elsewhere *el autobús*.", { activityType: "TM" }),
    read("U25.L04.a08", "G35", "*Lee y contesta*: in which country did she live with Diego in the 1930s? Name one city.", FRIDA, ["(united states|estados unidos|america|eeuu|san francisco|detroit|new york|nueva york)"], "The United States: San Francisco, Detroit and New York.", "*Vivieron en Estados Unidos: en San Francisco, en Detroit y en Nueva York.*"),
    read("U25.L04.a09", CARD.museo, "*Lee y contesta*: how did she arrive at her exhibition in 1953, and why?", FRIDA, ["(ambulanc|bed|cama)"], "In an ambulance: she was very ill, and she greeted people from her bed.", "*Llegó en ambulancia y recibió a la gente desde su cama.*"),
    strictAccents(dictation("U25.L04.a10", CARD.morir, "Frida died in 1954.", ["Frida murió en 1954", "Frida murió en mil novecientos cincuenta y cuatro", "Frida Kahlo murió en 1954"], "*Murió en 1954.*"), ACCENT),
    strictAccents(
      dictation("U25.L04.a11", CARD.casarseCon, "She married Diego Rivera in 1929.", ["Se casó con Diego Rivera en 1929", "Frida se casó con Diego Rivera en 1929", "Se casó con Diego Rivera en mil novecientos veintinueve"], "*Se casó con Diego Rivera en 1929.*", {
        wrong: [{ answer: "Se casó a Diego Rivera en 1929", feedback: "*Casarse con*: *se casó con Diego*.", tag: "casarse-con" }],
      }),
      ACCENT,
    ),
    own(
      "U25.L04.a12",
      "G35",
      "*Escribe* three questions you would ask Frida (*tú* or *usted*).",
      "¿Por qué empezó a pintar? ¿Cómo era la Casa Azul cuando usted era niña? ¿Qué le gustaba hacer en Nueva York?",
      `^${words(9)}(?=(.*?¿){3})${notCopy("¿Por qué empezó a pintar? ¿Cómo era la Casa Azul cuando usted era niña? ¿Qué le gustaba hacer en Nueva York?")}${PARA}$`,
      "What counts: three questions, each with *¿…?*",
      { long: true },
    ),
    wrapup("U25.L04.a13", ["You followed a real biography by its years: 1907, 1925, 1929, 1954.", "*El camión* = the bus, in Mexico."], ["Next: the life of someone important to you."]),
  ],
};

// ---------------------------------------------------------------------------
// U25.L05

const MANUEL: Block = {
  kind: "dialogue",
  lines: [{ who: "Texto de Sofía · Mi abuelo Manuel", es: "Mi abuelo Manuel nació en 1948 en un pueblo de Jalisco. De niño era muy travieso y trabajaba en el campo con su papá. En 1970 se fue a Guadalajara y empezó a trabajar en una fábrica. Unos años después se casó con mi abuela. En 2010 dejó de trabajar. Hoy cuida su jardín y nos cuenta historias del pueblo." }],
};
const PAOLA = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Paola, compañera de clase", es: line }] });

const L05: Lesson = {
  id: "U25.L05",
  slug: "u25-l05",
  title: "Una persona importante",
  profile: "ES",
  minutes: "12–15",
  objective: "Write the short life of someone close to you, and answer a classmate's questions about it.",
  version: "1",
  after: ["U25.L04"],
  activities: [
    {
      id: "U25.L05.a01",
      kind: "explain",
      step: 1,
      title: "A life in five parts",
      concepts: ["G35", "G38", "G49", "G127"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "1. Quién es y por qué es importante.", en: "who they are" },
            { es: "2. Nació en… De niño/a era… y (todos los días)…", en: "birth and childhood: the imperfect describes" },
            { es: "3. En 1970 se fue… Unos años después se casó…", en: "events with years: the preterite" },
            { es: "4. Empezó a… / Dejó de…", en: "a change" },
            { es: "5. Hoy…", en: "today: the present" },
          ],
        },
        { kind: "note", text: `What someone was like is a description: *era alto*, not *fue alto*. ${SPEAKING_NOTE}` },
      ],
    },
    read("U25.L05.a02", "G38", "*Lee y contesta*: what was Manuel like as a child, and what did he do every day?", MANUEL, ["(naughty|travies|mischiev|cheeky)", "(field|campo|farm|work|trabaj)"], "He was very naughty and worked in the fields with his dad.", "*De niño era muy travieso y trabajaba en el campo.*"),
    build("U25.L05.a03", "G127", "*Ordena* Sofía's notes in the five-part plan.", ["Mi abuelo Manuel, la persona más importante de mi vida.", "Nació en 1948; de niño era travieso.", "En 1970 se fue a Guadalajara.", "En 2010 dejó de trabajar.", "Hoy cuida su jardín."], "Who · childhood · events · a change · today."),
    journal(
      "U25.L05.a04",
      "G35",
      "*Journal: Una persona importante* (about 70–100 words), without looking at the model: who, birth and childhood, events with two years, a change (*empezó a / dejó de*) and today. Use three connectors.",
      "Mi abuela Lucía es la persona más importante de mi vida. Nació en 1946 en un rancho de Zacatecas. De niña era muy curiosa y ayudaba a su mamá en la cocina. Primero trabajó en una tienda. Después, en 1968, se casó y se fue a Monterrey. Unos años más tarde empezó a estudiar enfermería. Al final trabajó treinta años en un hospital. Hoy vive con mi tía y todavía cocina los domingos.",
      `^${words(50)}${times(4, PRET)}${times(2, IMPF)}${times(2, YEAR)}(?=.*${at(ANY_PHASE)})${times(3, CONNECTOR)}${NO_IMPF_SLIPS}${NO_PHASE_SLIPS}${notCopy("Mi abuela Lucía es la persona más importante de mi vida. Nació en 1946 en un rancho de Zacatecas. De niña era muy curiosa y ayudaba a su mamá en la cocina. Primero trabajó en una tienda. Después, en 1968, se casó y se fue a Monterrey. Unos años más tarde empezó a estudiar enfermería. Al final trabajó treinta años en un hospital. Hoy vive con mi tía y todavía cocina los domingos.")}${PARA}$`,
      "What counts: about 70 words, four past events, two descriptions or habits, two years, *empezó a / dejó de*, and three connectors.",
    ),
    turn(
      "U25.L05.a05",
      "G38",
      "*Preguntas de la clase.* Paola read your text. *Contesta*: what was the person like when young?",
      "De joven era muy alegre y un poco rebelde. Tocaba la guitarra y siempre tenía muchos amigos.",
      `^${times(2, IMPF)}${NO_IMPF_SLIPS}${PARA}$`,
      "What counts: two descriptions or habits (*era…, tenía…, tocaba…*).",
      { long: true, scene: PAOLA("¡Me encantó tu texto! ¿Y cómo era de joven?"), wrong: [{ answer: "Fue muy alegre.", feedback: "Describing what someone was like: *era muy alegre*.", tag: "preterito-por-descripcion" }] },
    ),
    turn(
      "U25.L05.a06",
      "G35",
      "*Contesta*: the most important thing the person did.",
      "Lo más importante: en 1985 abrió una panadería con mi abuelo. Trabajó ahí cuarenta años.",
      `^${times(1, PRET)}${PARA}$`,
      "What counts: an event in the preterite.",
      { long: true, scene: PAOLA("¿Y qué fue lo más importante que hizo?") },
    ),
    turn(
      "U25.L05.a07",
      "G40",
      "*Contesta*: when was that? A year or *hace…*",
      "Fue en 1985, hace más de cuarenta años.",
      `^(?=.*${at(`(${YEAR}|hace ${W}( ${W}){0,3})`)})${PARA}$`,
      "What counts: a year or *hace* + time.",
      { long: true, scene: PAOLA("¡Qué padre! ¿Y cuándo fue eso?") },
    ),
    wrapup("U25.L05.a08", ["A life: *nació… de niño era… en 1970 se fue… empezó a… hoy…*", "You answered questions about it."], ["Next: the A2.2 course check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U25.L06 — the A2.2 course check

const COOK: Block = {
  kind: "dialogue",
  lines: [
    { who: "Transcripción · La cocinera Teresa", es: "De niña pasaba las tardes en la cocina de mi abuela en Tlaxcala: ella hacía mole y yo lavaba los platos. En 2008 me fui a Puebla a estudiar gastronomía." },
    { who: "Transcripción", es: "Primero trabajé en un hotel. Después, en 2015, abrí una fonda pequeña con mi hermano. Al principio teníamos solo cuatro mesas. Hace tres años dejé de cocinar todos los días: ahora enseño a los cocineros jóvenes." },
    { who: "Transcripción", es: "Mi abuela ya tiene noventa años. Nunca volvió a hacer mole sola: siempre me espera para hacerlo juntas." },
  ],
};
const NERI: Block = {
  kind: "dialogue",
  lines: [{ who: "Biografía · Rodolfo Neri Vela", es: "Rodolfo Neri Vela nació en 1952 en Chilpancingo, Guerrero. Estudió ingeniería en la UNAM y después hizo un doctorado en Inglaterra. En 1985 viajó al espacio en el transbordador Atlantis: fue el primer astronauta mexicano. En la misión ayudó a poner en órbita un satélite mexicano, el Morelos II, y comió tortillas en el espacio. Después escribió muchos libros de ciencia para jóvenes." }],
};
const MARISOL: Block = { kind: "dialogue", lines: [{ who: "Marisol (por chat)", es: "¡Hola! ¿Qué tal tus últimas vacaciones? ¿A dónde fuiste? ¡Cuéntame todo!" }] };
const DANIEL = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Daniel, compañero de trabajo", es: line }] });

const gap = (id: string, concept: string, sentence: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*Completa*: *${sentence}*`, answers, explanation, { placeholder: "…", ...extra });

const L06: Lesson = {
  id: "U25.L06",
  slug: "u25-l06",
  title: "Comprobación del curso A2.2",
  profile: "CP",
  minutes: "20–25",
  objective: "Show, in new situations, what you can do from the course *Lo que pasó* (Units 21–25): understand and tell the past.",
  version: "1",
  after: ["U25.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U25.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación del curso A2.2",
      concepts: [],
      blocks: [
        { kind: "text", text: "This check covers the whole course *Lo que pasó*. Two parts: **reading** (a cook's story and a short biography), then **writing and interaction**. You can stop after Part 1 and come back another day." },
        { kind: "note", text: "Each skill is reported on its own: *Logrado* or *Todavía no*, never a single score. Nothing is locked: anything that needs more practice comes back in your reviews. In the dictations, accent marks and spelling count. Listening joins once the reviewed audio is ready; speaking stays practice." },
      ],
    },
    // Part 1: reading
    read("U25.L06.a02", "G35", "*Parte 1. Lee* (soon: listen) *y contesta*: when did Teresa go to Puebla, and why?", COOK, ["2008", "(study|estudi|gastronom|cook|cocin|chef)"], "In 2008, to study gastronomy.", "*En 2008 me fui a Puebla a estudiar gastronomía.*"),
    read("U25.L06.a03", "G49", "*Lee y contesta*: what changed for Teresa three years ago?", COOK, ["(teach|ensen|stop|dejo|deje|no longer|young|joven)"], "She stopped cooking every day; now she teaches young cooks.", "*Hace tres años dejé de cocinar todos los días: ahora enseño a los cocineros jóvenes.*"),
    read("U25.L06.a04", "G49", "*Lee y contesta*: why do you think her grandmother always waits for her to make mole?", COOK, ["(together|juntas|with her|con ella|company|compan|miss|extran|love|quier|special|especial|tradition|tradicion|memor|recuer|old|age|noventa|90)"], "To make it together: it's their tradition since Teresa was a child (and she is ninety).", "*Siempre me espera para hacerlo juntas.*"),
    read("U25.L06.a05", "G35", "*Lee la biografía y contesta*: why is Rodolfo Neri Vela famous, and when did it happen?", NERI, ["(space|espacio|astronaut|astronauta|atlantis)", "1985"], "He was the first Mexican astronaut: he went to space in 1985.", "*En 1985 viajó al espacio… fue el primer astronauta mexicano.*"),
    // Part 2: writing
    strictAccents(dictation("U25.L06.a06", "G37", "I looked for the hotel and paid in cash.", ["Busqué el hotel y pagué en efectivo"], "*Busqué, pagué*: spelling and accent marks."), "Spelling and accent marks count here: *busqué, pagué*."),
    strictAccents(dictation("U25.L06.a07", "G38", "My grandmother made tortillas by hand.", ["Mi abuela hacía tortillas a mano", "Mi abuela hacía las tortillas a mano"], "*Hacía*: a habit, with an accent mark."), "The accent mark counts here: *hacía*."),
    gap("U25.L06.a08", "G36", "*Parte 2.* El sábado mis primos no ___ a la fiesta. (*venir*)", ["vinieron"], "*Vinieron*.", { wrong: [{ answer: "venieron", feedback: "*Venir* is irregular: *vinieron*.", tag: "irregular-regularizado" }, { answer: "vinimos", feedback: "*Mis primos* = *ellos*: *vinieron*.", tag: "persona-preterito" }] }),
    gap("U25.L06.a09", "G37", "Anoche Pablo ___ muy mal. (*dormir*)", ["durmió"], "*O → u* in *él*: *durmió*.", { wrong: [{ answer: "dormió", feedback: "*-ir* verbs change in *él / ellos*: *durmió*.", tag: "raiz-ir-preterito" }] }),
    gap("U25.L06.a10", "G37", "Yo ___ tarde al trabajo. (*llegar*)", ["llegué"], "*Llegué*.", { wrong: [{ answer: "llegé", feedback: "To keep the hard *g*: *llegué*.", tag: "ortografico-yo" }] }),
    gap("U25.L06.a11", "G38", "De niña, mi mamá ___ en el coro de la iglesia todos los domingos. (*cantar*)", ["cantaba"], "A habit: *cantaba*.", { wrong: [{ answer: "cantó", feedback: "Every Sunday, a habit: *cantaba*.", tag: "preterito-por-habito" }, { answer: "cantía", feedback: "*-ar*: *cantaba*.", tag: "imperfecto-terminacion" }] }),
    gap("U25.L06.a12", "G49", "Acabo ___ hablar con tu hermano.", ["de"], "*Acabar de.*", { wrong: [{ answer: "a", ...phasePrep("*Acabar de*: *acabo de hablar*.") }] }),
    own(
      "U25.L06.a13",
      "G35",
      "*Contesta* Marisol (about 60–80 words): your last holiday. Say when (*hace…*), what the weather was like, and what you did, in order.",
      "¡Hola! Hace dos meses fui a Mérida con mi hermana. Hizo mucho calor, pero no llovió. Primero visitamos el centro y comimos cochinita pibil. Al día siguiente fuimos a un cenote y nadamos toda la tarde. Después rentamos un carro y fuimos a Uxmal. Al final, el último día, compré una hamaca. ¡Fue un viaje increíble!",
      `^${words(40)}(?=.*${at(`hace ${W}( ${W})?`)})(?=.*${at("(hizo|hac[ií]a|llovi[oó]|estuvo|estaba|hubo)")})${times(4, PRET)}${times(2, CONNECTOR)}${NO_PHASE_SLIPS}${notCopy("¡Hola! Hace dos meses fui a Mérida con mi hermana. Hizo mucho calor, pero no llovió. Primero visitamos el centro y comimos cochinita pibil. Al día siguiente fuimos a un cenote y nadamos toda la tarde. Después rentamos un carro y fuimos a Uxmal. Al final, el último día, compré una hamaca. ¡Fue un viaje increíble!")}${PARA}$`,
      "What counts: about 60 words, *hace…*, the weather, four past events and two connectors.",
      { long: true, scene: MARISOL },
    ),
    // Part 2: interaction
    turn(
      "U25.L06.a14",
      "G38",
      "Daniel asks about your childhood. *Contesta*: where you lived and what you used to do.",
      "Vivía en Calgary, en una casa cerca de un parque. En las tardes jugaba hockey con mis vecinos y los domingos íbamos a casa de mis abuelos.",
      `^${times(2, IMPF)}${NO_IMPF_SLIPS}${PARA}$`,
      "What counts: two imperfect forms (*vivía, jugaba, íbamos…*).",
      { long: true, scene: DANIEL("Oye, ¿y tú dónde vivías de niño? ¿Qué hacías en las tardes?"), wrong: [{ answer: "Viví en Calgary y jugué hockey.", feedback: "Habits and descriptions in your childhood: *vivía, jugaba*.", tag: "preterito-por-habito" }] },
    ),
    turn(
      "U25.L06.a15",
      "G36",
      "*Contesta*: your best trip, and two things you did.",
      "Mi mejor viaje fue a Chiapas hace tres años. Fuimos al Cañón del Sumidero en lancha y vimos cocodrilos.",
      `^${times(2, PRET)}${PARA}$`,
      "What counts: two events in the preterite.",
      { long: true, scene: DANIEL("¡Qué bonito! ¿Y cuál fue tu mejor viaje? ¿Qué hiciste?") },
    ),
    wrapup("U25.L06.a16", ["You used the whole A2.2 course in new situations: the preterite, the imperfect for habits and descriptions, *hace*, years and connectors.", "Your result is shown skill by skill, and anything to reinforce comes back in your reviews."], ["Next: Course A2.3, *Resolver la vida diaria*: shopping, favours and errands."]),
  ],
};

export const UNIT_25: Unit = {
  id: "U25",
  slug: "u25",
  number: 25,
  level: "a2",
  course: "A2.2",
  title: "Vidas",
  english: "Lives",
  purpose:
    "Telling a life: years and big numbers, empezar a and dejar de, story connectors, the life of Frida Kahlo, the life of someone important to you, and the A2.2 course check.",
  note: "Facts about real people are kept to well-documented dates and events. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
