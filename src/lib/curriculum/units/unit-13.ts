// Unit 13 — Comprensión auditiva y lectura cotidiana (Course A1.2, A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §5, Unidad 13 (U13.L01–L14).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Understanding everyday Mexican Spanish: introductions, forms, dates,
// timetables, a fonda, prices, the tianguis, directions, ads, a group chat,
// a forecast and a medicine box. Questions are open and ask for meaning:
// learners may answer in English or Spanish, and the pattern looks for the
// idea, not for a copied word (respuesta-copiada). Data (numbers, dates,
// emails) are written exactly. Every dialogue and voice message is a reading
// version (LG) until reviewed recordings exist; data items carry a listening
// version that becomes dictation (DI) with a reviewed clip. New theme words
// are receptive here and become productive in Unit 14, except the months,
// numbers to 1,000 and the eight fonda words.
import { bank, check, meaning, pick, say, tiles } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { TEXT, W, build, read, wrapup, write } from "./a1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_13_CONTENT_KEY = "sobremesa-lesson-content-u13";

const CARD = {
  esposo: "basico-familia-y-personas-esposo",
  esposa: "basico-familia-y-personas-esposa",
  enfermera: "basico-salud-enfermera",
  barba: "avanzado-cuerpo-y-apariencia-barba",
  bigote: "avanzado-cuerpo-y-apariencia-bigote",
  correoElectronico: "basico-trabajo-y-dinero-correo-electronico",
  arroba: "v-arroba",
  celular: "basico-la-casa-celular",
  domicilio: "v-domicilio",
  firma: "medio-mas-sustantivos-firma",
  nombreCompleto: "v-nombre-completo",
  enero: "basico-tiempo-y-calendario-enero",
  febrero: "basico-tiempo-y-calendario-febrero",
  marzo: "basico-tiempo-y-calendario-marzo",
  abril: "basico-tiempo-y-calendario-abril",
  mayo: "basico-tiempo-y-calendario-mayo",
  septiembre: "basico-tiempo-y-calendario-septiembre",
  octubre: "basico-tiempo-y-calendario-octubre",
  diciembre: "basico-tiempo-y-calendario-diciembre",
  fecha: "basico-tiempo-y-calendario-fecha",
  cumpleanos: "basico-tiempo-y-calendario-cumpleanos",
  horario: "herramientas-horario",
  cita: "basico-salud-cita",
  consultorio: "medio-salud-y-bienestar-consultorio",
  salida: "viaje-salida",
  anden: "extra-tecnologia-viajes-y-emergencias-anden",
  comidaCorrida: "v-comida-corrida",
  aguaDeJamaica: "v-agua-de-jamaica",
  guisado: "v-guisado",
  mesero: "basico-comida-mesero",
  sopa: "basico-comida-sopa",
  tortilla: "basico-comida-tortilla",
  cuenta: "comida-cuenta",
  cien: "tiempo-cien",
  ciento: "basico-numeros-ciento",
  doscientos: "basico-numeros-doscientos",
  trescientos: "basico-numeros-trescientos",
  quinientos: "basico-numeros-quinientos",
  setecientos: "basico-numeros-setecientos",
  novecientos: "basico-numeros-novecientos",
  mil: "basico-numeros-mil",
  total: "medio-mas-sustantivos-total",
  cambio: "dinero-cambio",
  efectivo: "dinero-efectivo",
  elote: "mercado-elote",
  nopal: "basico-comida-nopal",
  cebolla: "comida-cebolla",
  papa: "mercado-papa",
  cilantro: "comida-cilantro",
  kilo: "dinero-kilo",
  tianguis: "basico-lugares-tianguis",
  derecha: "basico-transporte-y-direcciones-derecha",
  izquierda: "basico-transporte-y-direcciones-izquierda",
  derecho: "basico-adjetivos-2-derecho",
  cuadra: "basico-lugares-cuadra",
  esquina: "basico-lugares-esquina",
  parada: "ciudad-parada",
  zocalo: "avanzado-cultura-e-historia-de-mexico-zocalo",
  avenida: "basico-lugares-avenida",
  recamara: "ciudad-recamara",
  sala: "ciudad-sala",
  comedor: "basico-la-casa-comedor",
  refri: "ciudad-refri",
  depa: "v-depa",
  patio: "basico-la-casa-patio",
  seRenta: "v-se-renta",
  mascota: "animales-mascota",
  boleto: "basico-transporte-y-direcciones-boleto",
  palomitas: "v-palomitas",
  pelicula: "v-pelicula",
  sale: "mexico-sale",
  cine: "basico-lugares-cine",
  clima: "tiempo-clima",
  haceCalor: "basico-naturaleza-y-clima-hace-calor",
  haceFrio: "basico-naturaleza-y-clima-hace-frio",
  paraguas: "extra-objetos-y-materiales-paraguas",
  chamarra: "ropa-chamarra",
  fiebre: "basico-salud-fiebre",
  dolorDeCabeza: "medio-salud-y-bienestar-dolor-de-cabeza",
  panDulce: "basico-comida-pan-dulce",
} as const;

export const UNIT_13_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Local builders

/**
 * Data said in words (a phone, an email, a price, a time), written as
 * figures (LG, receptive). Listening version: the data said aloud, recorded
 * as dictation once its clip is reviewed.
 */
function data(id: string, concept: string, prompt: string, said: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "LG",
    concept,
    direction: "receptiva",
    skill: "Le",
    prompt: `${prompt} *Escribe* it in figures.`,
    cue: said,
    answers,
    placeholder: "…",
    explanation,
    listen: { text: said, prompt: `*Escucha*. ${prompt} *Escribe* it in figures.`, note: `«${said}», said clearly at a normal pace.` },
    ...extra,
  };
}

/** A price in words, from the figure (TS, productive); listening version: dictation. */
function price(id: string, figure: string, words: string[], card: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, "*Escribe* this price in words (without *pesos*).", words, card, explanation, {
    cue: figure,
    placeholder: "en palabras",
    listen: { text: `${words[0]} pesos`, prompt: "*Escucha* the price. *Escribe* the number in words.", note: `«${words[0]} pesos», as a seller says it.` },
    ...extra,
  });
}

const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * A date in words (TS, productive): *el 16 de septiembre*. Capitals count
 * here: a month with a capital is wrong (F41). Listening version: dictation.
 */
function date(id: string, figure: string, days: string[], month: string, card: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  const answers = days.flatMap((d) => [`el ${d} de ${month}`, `El ${d} de ${month}`, `${d} de ${month}`]);
  const d = days[0];
  return say(id, "*Escribe* this date the Spanish way: *el* + day + *de* + month.", answers, card, explanation, {
    cue: figure,
    caseSensitive: true,
    placeholder: "el … de …",
    listen: { text: `el ${days[days.length - 1]} de ${month}`, prompt: "*Escucha* the date. *Escribe* it: *el* + day + *de* + month.", note: `«el ${days[days.length - 1]} de ${month}», on its own.` },
    ...extra,
    wrong: [
      { answer: `el ${d} de ${cap(month)}`, feedback: `Months take a small letter: *el ${d} de ${month}*.`, tag: "mes-mayuscula" },
      { answer: `El ${d} de ${cap(month)}`, feedback: `Months take a small letter: *el ${d} de ${month}*.`, tag: "mes-mayuscula" },
      { answer: `el ${month} ${d}`, feedback: `Day first, then *de* + month: *el ${d} de ${month}*.`, tag: "fecha-orden-mes-dia" },
      { answer: `el ${d} ${month}`, feedback: `Don't forget *de*: *el ${d} de ${month}*.`, tag: "fecha-de" },
      ...(extra.wrong ?? []),
    ],
  });
}

const copiedWord = (answer: string, feedback: string) => ({ answer, feedback, tag: "respuesta-copiada" });
const sesentaSetenta = (feedback: string) => ({ feedback, tag: "numero-sesenta-setenta" });
const centena = (feedback: string) => ({ feedback, tag: "centena-irregular" });
const derechoDerecha = (feedback: string) => ({ feedback, tag: "derecho-derecha" });
const para = (feedback: string) => ({ feedback, tag: "hora-para" });
const monthDay = (feedback: string) => ({ feedback, tag: "fecha-orden-mes-dia" });

const READING_NOTE = "Here you read the transcript. Once its recording is reviewed, you'll hear it first.";

// ---------------------------------------------------------------------------
// U13.L01

const THREE = [
  "Rodrigo: Buenas tardes. Me llamo Rodrigo Martínez. Soy de Puebla, pero vivo en la Ciudad de México. Soy maestro de inglés y tengo treinta y cuatro años.",
  "Fernanda: Hola, ¿qué tal? Yo soy Fernanda, pero todos me dicen Fer. Soy estudiante. Vivo con mis papás y con mi hermano.",
  "Amalia: Buenos días. Mi nombre es Amalia Ruiz. Soy de Oaxaca. Soy enfermera y tengo dos hijos.",
];
const MEETING: Block = { kind: "sign", style: "cafe", lines: THREE, caption: "A meeting at a language school (transcript)." };
const LUPITA: Block = {
  kind: "sign",
  style: "cafe",
  lines: [
    "Me llamo Guadalupe, pero en mi casa me dicen Lupita. Vivo en Guadalajara con mi esposo, Javier, y nuestros dos hijos: Sofía tiene ocho años y Mateo tiene cinco.",
    "Mis papás viven en Zacatecas. Mi hermana Claudia vive en Monterrey. Es doctora y tiene una hija. Los domingos hablamos por videollamada.",
  ],
  caption: "La familia de Lupita.",
};
const BETO: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Beto: ¡Hola! Me llamo Alberto, pero me dicen Beto. Soy de Monterrey y soy enfermero. Vivo solo con mi gato, Michi. Tengo veintinueve años."],
  caption: "A fourth person arrives (transcript).",
};

const L01: Lesson = {
  id: "U13.L01",
  slug: "u13-l01",
  title: "Gente que se presenta",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand three people introducing themselves and a short text about a family, and answer, without options, who each person is, where they're from, what they do and who they live with.",
  version: "1",
  after: ["U12.L13"],
  activities: [
    {
      id: "U13.L01.a01",
      kind: "explain",
      step: 1,
      title: "The big picture, then the details",
      concepts: ["G06", CARD.esposo, CARD.esposa, CARD.enfermera],
      blocks: [
        { kind: "text", text: "First read (or listen) once for the big picture: who is speaking and what are they doing? Then go again for details: where they're from, what they do, how old they are. You don't need every word. Use the words you know to build the meaning." },
        {
          kind: "examples",
          items: [
            { es: "mi esposo, mi esposa", en: "my husband, my wife" },
            { es: "el enfermero, la enfermera", en: "nurse" },
            { es: "Mi nombre es Amalia.", en: "= Me llamo Amalia." },
            { es: "Todos me dicen Fer.", en: "Everyone calls me Fer." },
          ],
        },
        { kind: "text", text: "In this unit, answer in English or in Spanish, in a word or a short phrase. What counts is that the answer means the right thing: a word copied from the text that doesn't answer the question doesn't count." },
        { kind: "note", text: `*Lupe* and *Lupita* are affectionate forms of *Guadalupe*, a very common name in Mexico. ${READING_NOTE}` },
      ],
    },
    check("U13.L01.a02", "G06", "Read the three introductions once. Who are these people?", ["Three people introducing themselves", "Three friends talking about a fourth", "A teacher and two students in class"], 0, "Three people say who they are: name, origin, work.", { scene: MEETING }),
    pick("U13.L01.a03", "G119", "*Todos me dicen Fer* means…", ["Everyone calls me Fer.", "Everyone tells me Fer.", "My name is Fernanda."], 0, "*Me dicen* = people call me.", {
      wrong: { 1: { feedback: "Here *me dicen* means «they call me»: a nickname.", tag: "me-dicen" } },
    }),
    bank("U13.L01.a15", "G119", "*Me llamo Fernanda, pero todos me ___ Fer.*", ["dice", "dicen", "llamo"], 1, "*todos* (everyone) takes *dicen*: *todos me dicen Fer*."),
    read("U13.L01.a04", "G06", "Where is Rodrigo from?", MEETING, ["puebla"], "From Puebla.", "*Soy de Puebla.* He lives in Mexico City, but he's from Puebla.", {
      not: "ciudad de mexico|mexico city|cdmx",
      wrong: [copiedWord("Ciudad de México", "That's where he lives. Where is he *from*? *Soy de…*")],
    }),
    read("U13.L01.a05", "G06", "Where does Rodrigo live?", MEETING, ["ciudad de mexico|mexico city|cdmx|capital|df"], "In Mexico City.", "*…pero vivo en la Ciudad de México.*", {
      wrong: [copiedWord("Puebla", "That's where he's from. Where does he *live*? *Vivo en…*")],
    }),
    read("U13.L01.a06", "G06", "What does Amalia do?", MEETING, ["enfermer|nurse"], "She's a nurse.", "*Soy enfermera.*"),
    read("U13.L01.a07", "G09", "Who does Fer live with?", MEETING, ["pap|parent|mom|dad|famil|padres", "herman|brother"], "With her parents and her brother.", "*Vivo con mis papás y con mi hermano.*"),
    read("U13.L01.a08", "G21", "How old is Rodrigo?", MEETING, ["34|treinta y cuatro|thirty.four"], "34.", "*Tengo treinta y cuatro años.*", { not: "24|44|veinticuatro|cuarenta" }),
    read("U13.L01.a09", "G09", "The family text. How many children do Lupita and Javier have?", LUPITA, ["(^|\\D)2(\\D|$)|dos|two"], "Two.", "*…nuestros dos hijos: Sofía… y Mateo…*"),
    read("U13.L01.a10", "G06", "Who lives in Monterrey?", LUPITA, ["claudia|herman|sister"], "Her sister Claudia.", "*Mi hermana Claudia vive en Monterrey.*"),
    read("U13.L01.a11", "G11", "How does Lupita talk to her sister on Sundays?", LUPITA, ["video"], "By video call.", "*Los domingos hablamos por videollamada.*"),
    read("U13.L01.a12", "G119", "Are Guadalupe and Lupita two different people?", LUPITA, ["^no|same|misma|one person|una persona|nickname|apodo|una sola"], "No, the same person.", "*Me llamo Guadalupe, pero en mi casa me dicen Lupita*: one person, two forms of the name.", {
      wrong: [{ answer: "Yes", feedback: "*Me dicen Lupita*: it's her nickname. One person.", tag: "me-dicen" }],
    }),
    read("U13.L01.a13", "G06", "A fourth person. What does Beto do, and who does he live with?", BETO, ["enfermer|nurse", "gat|cat|michi|solo|alone|by himself"], "He's a nurse and lives alone with his cat.", "*Soy enfermero. Vivo solo con mi gato.*"),
    wrapup("U13.L01.a14", ["Read or listen once for the big picture, then again for details.", "*Mi nombre es…* = *Me llamo…*; *me dicen…* = people call me."], ["Next: who is who, from descriptions."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L02

const PARTY: Block = {
  kind: "sign",
  style: "cafe",
  lines: [
    "1 · a tall, slim woman, long straight hair, glasses",
    "2 · a short man with a moustache, smiling",
    "3 · an older woman, short curly hair",
    "4 · a tall man with a beard",
    "5 · a young woman, short hair",
    "6 · a short woman, long curly hair",
  ],
  caption: "A family party: six guests.",
};
const DESCRIPTIONS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Paola", es: "Mi prima Andrea es alta y delgada. Tiene el pelo largo y lacio, y usa lentes." },
    { who: "Paola", es: "Mi tío Raúl es bajo, tiene bigote y es muy simpático: siempre está contento." },
    { who: "Paola", es: "La señora de pelo chino y corto es mi abuela Toña. Tiene ochenta años." },
  ],
};
const NEIGHBOURS: Block = {
  kind: "sign",
  style: "street",
  lines: ["Don Chucho tiene barba blanca y es muy alto.", "Marisol, la vecina del 5, es baja y tiene el pelo chino.", "Iván es joven, usa lentes y tiene bigote."],
  caption: "Three neighbours.",
};
const guest = (n: number) => `(^|\\D)${n}(\\D|$)`;

const L02: Lesson = {
  id: "U13.L02",
  slug: "u13-l02",
  title: "¿Quién es quién?",
  profile: "CO",
  minutes: "7–9",
  objective: "Identify people from a spoken or written description, and say which detail proves it.",
  version: "1",
  after: ["U13.L01"],
  activities: [
    {
      id: "U13.L02.a01",
      kind: "explain",
      step: 1,
      title: "The words that do the work",
      concepts: ["G04", CARD.barba, CARD.bigote],
      blocks: [
        { kind: "text", text: "In a description, a few words do most of the work: *alto, lentes, pelo largo*. Look for those. The ending helps too: *alta* points to a woman, *alto* to a man." },
        {
          kind: "examples",
          items: [
            { es: "el pelo lacio", en: "straight hair" },
            { es: "el pelo chino", en: "curly hair (in Mexico)" },
            { es: "la barba", en: "beard" },
            { es: "el bigote", en: "moustache" },
          ],
        },
        { kind: "note", text: `*Chino* for hair means curly, not Chinese. ${READING_NOTE}` },
      ],
    },
    pick("U13.L02.a02", "G04", "*Tiene el pelo chino* means…", ["She has curly hair.", "She has Chinese hair.", "She has black hair."], 0, "In Mexico, *pelo chino* = curly hair.", { wrong: { 1: { feedback: "For hair, *chino* means curly.", tag: "pelo-chino" } } }),
    meaning("U13.L02.a03", "la barba", CARD.barba, ["beard", "a beard", "the beard"], "*la barba*: beard."),
    meaning("U13.L02.a04", "el bigote", CARD.bigote, ["moustache", "mustache", "a moustache", "a mustache", "the moustache", "the mustache"], "*el bigote*: moustache."),
    read("U13.L02.a05", "G04", "Paola describes her family. Which guest (1–6) is Andrea? Write the number and the detail that proves it.", DESCRIPTIONS, [guest(1), "lente|glass|lacio|straight|alta|tall"], "1, she wears glasses.", "*Alta y delgada… pelo largo y lacio… usa lentes*: guest 1.", {
      not: guest(6),
      scene: { kind: "dialogue", lines: [...(DESCRIPTIONS as { lines: { who: string; es: string }[] }).lines, ...PARTY_LINES()] },
    }),
    read("U13.L02.a06", "G04", "Which guest is uncle Raúl? Number and detail.", DESCRIPTIONS, [guest(2), "bigote|moustache|mustache|bajo|short"], "2, he has a moustache.", "*Es bajo, tiene bigote*: guest 2.", {
      scene: { kind: "dialogue", lines: [...(DESCRIPTIONS as { lines: { who: string; es: string }[] }).lines, ...PARTY_LINES()] },
    }),
    read("U13.L02.a07", "G04", "Which guest is grandma Toña? Number and detail.", DESCRIPTIONS, [guest(3), "chino|curly|corto|short|80|ochenta|older|mayor"], "3, short curly hair.", "*Pelo chino y corto… ochenta años*: guest 3. Guest 6 has curly hair too, but long.", {
      not: guest(6),
      wrong: [{ answer: "6, curly hair", feedback: "Guest 6's curly hair is long. Toña's is *chino y corto*: guest 3.", tag: "rasgo-distintivo" }],
      scene: { kind: "dialogue", lines: [...(DESCRIPTIONS as { lines: { who: string; es: string }[] }).lines, ...PARTY_LINES()] },
    }),
    read("U13.L02.a08", "G09", "Three neighbours. Who has a beard?", NEIGHBOURS, ["chucho"], "Don Chucho.", "*Don Chucho tiene barba blanca.*"),
    read("U13.L02.a09", "G06", "What is Marisol like? Two details.", NEIGHBOURS, ["baja|short", "chino|curly"], "Short, with curly hair.", "*Es baja y tiene el pelo chino.*"),
    read("U13.L02.a10", "G09", "Who wears glasses?", NEIGHBOURS, ["ivan"], "Iván.", "*Iván… usa lentes.*", { not: "chucho|marisol" }),
    read(
      "U13.L02.a11",
      "G04",
      "A guessing game. *Es una mujer joven. Tiene el pelo corto. No usa lentes.* Which guest (1–6) is it, and why?",
      PARTY,
      [guest(5), "joven|young|corto|short|lente|glass"],
      "5, she's young with short hair.",
      "*Mujer joven, pelo corto*: guest 5. Guest 3 has short hair too, but she's older.",
      { not: guest(3) },
    ),
    wrapup("U13.L02.a12", ["Look for the words that tell people apart: *lentes, barba, bigote, pelo chino / lacio*.", "*Alta* points to a woman; *alto* to a man."], ["Next: forms, phone numbers and emails."]),
  ],
};

function PARTY_LINES() {
  return (PARTY as { lines: string[] }).lines.map((es) => ({ who: "Guest", es }));
}

// ---------------------------------------------------------------------------
// U13.L03

const COUNTER: Block = {
  kind: "dialogue",
  lines: [
    { who: "Recepción", es: "Buenos días. ¿Me da su nombre completo, por favor?" },
    { who: "Señora", es: "María Guadalupe Hernández López." },
    { who: "Recepción", es: "¿Hernández con zeta al final?" },
    { who: "Señora", es: "Sí." },
    { who: "Recepción", es: "¿Y su celular?" },
    { who: "Señora", es: "Cincuenta y cinco, cuarenta y dos, dieciocho, setenta, cero tres." },
    { who: "Recepción", es: "¿Tiene correo electrónico?" },
    { who: "Señora", es: "Sí: lupe, guion bajo, hernandez, arroba, correo, punto, eme equis." },
  ],
};
const FORM: Block = {
  kind: "sign",
  style: "clinic",
  lines: [
    "Nombre(s): Ana Sofía",
    "Apellido paterno: Torres",
    "Apellido materno: Medina",
    "Fecha de nacimiento: 03/04/1995",
    "Celular: 33 1845 2290",
    "Domicilio: Calle Pino 24, Guadalajara",
  ],
  caption: "Centro Deportivo Las Palmas · Registro.",
};

const L03: Lesson = {
  id: "U13.L03",
  slug: "u13-l03",
  title: "Datos personales: formularios y correos",
  profile: "CO/PE",
  minutes: "9–11",
  objective: "Understand what a counter clerk is asking for, read a Mexican form, and write down names with two surnames, phone numbers and emails.",
  version: "1",
  after: ["U13.L02"],
  activities: [
    {
      id: "U13.L03.a01",
      kind: "explain",
      step: 1,
      title: "What are they asking for?",
      concepts: ["F42", "F02", CARD.arroba, CARD.domicilio, CARD.nombreCompleto],
      blocks: [
        { kind: "text", text: "At a counter, the question tells you which piece of data they need: *¿Cuál es su teléfono?* asks for a number, *¿Cómo se escribe?* asks you to spell. *¿Cuál?* is the question word for data: *¿Cuál es su correo?* (not *¿Qué es su teléfono?*). *¿Me da su…?* = could you give me your…?" },
        { kind: "text", text: "Two surnames: almost everyone in Mexico has two, first the father's, then the mother's (*Hernández López*). Forms ask for *apellido paterno* and *apellido materno*; people usually go by the first (*la señora Hernández*). Married women usually keep their own surnames on documents." },
        {
          kind: "examples",
          items: [
            { es: "@ arroba · . punto · _ guion bajo · - guion", en: "emails: no accent marks, no ñ" },
            { es: "55 42 18 70 03", en: "cincuenta y cinco, cuarenta y dos, dieciocho, setenta, cero tres" },
            { es: "el domicilio", en: "address (on forms)" },
            { es: "la firma", en: "signature" },
          ],
        },
        { kind: "note", text: `Phone numbers have ten digits and are usually read in pairs (you'll also hear them digit by digit). The *CURP* is a personal ID code many forms ask for: just to know. ${READING_NOTE}` },
      ],
    },
    check("U13.L03.a02", "F42", "*¿Cuál es su teléfono?* asks for…", ["a phone number", "the brand of your phone", "where your phone is"], 0, "*¿Cuál es su…?* asks for a piece of data: here, a number."),
    check("U13.L03.a03", "F42", "*María Guadalupe Hernández López.* Her *apellido paterno* is…", ["Hernández", "López", "Guadalupe"], 0, "First surname = father's: *Hernández*.", {
      wrong: { 1: { feedback: "*López* is the second surname, her mother's (*materno*).", tag: "apellido-orden" }, 2: { feedback: "*Guadalupe* is her second first name.", tag: "apellido-orden" } },
    }),
    pick("U13.L03.a04", CARD.domicilio, "*¿Me da su domicilio?* asks for…", ["your address", "your signature", "your date of birth"], 0, "*El domicilio*: the address on forms."),
    bank("U13.L03.a15", "v-domicilio", "A form asks for your *domicilio*. From the bank, what goes there?", ["ana.ruiz@correo.mx", "Calle Hidalgo 45", "33 12 45 67 89"], 1, "*Domicilio* is the address: *Calle Hidalgo 45*."),
    write("U13.L03.a05", CARD.arroba, "How do you say *@* in Spanish?", ["arroba"], "*arroba*.", { placeholder: "…" }),
    write("U13.L03.a06", "F02", "And *_* (in an email)?", ["guion bajo"], "*guion bajo*.", {
      accepted: [{ answer: "guión bajo", feedback: "Right. Today it's written without the mark: *guion*.", tag: "tilde" }],
      placeholder: "…",
    }),
    data("U13.L03.a07", "F42", "The clerk asks for her cell phone (transcript above).", "cincuenta y cinco, cuarenta y dos, dieciocho, setenta, cero tres", ["55 42 18 70 03"], "*55 42 18 70 03*: in pairs.", {
      scene: COUNTER,
      pattern: "^\\D*55\\D?42\\D?18\\D?70\\D?03\\D*$",
      wrong: [{ answer: "55 42 18 60 03", ...sesentaSetenta("*setenta* is 70; *sesenta* is 60.") }],
    }),
    write("U13.L03.a08", CARD.correoElectronico, "Her email, from the transcript: *lupe, guion bajo, hernandez, arroba, correo, punto, eme equis*. *Escribe* it.", ["lupe_hernandez@correo.mx"], "*lupe_hernandez@correo.mx*: no accent marks in emails.", {
      scene: COUNTER,
      skill: "Le",
      direction: "productiva",
      wrong: [
        { answer: "lupe_hernández@correo.mx", feedback: "Emails never take accent marks: *hernandez*.", tag: "correo-tilde" },
        { answer: "lupehernandez@correo.mx", feedback: "*guion bajo* is *_*: *lupe_hernandez*.", tag: "correo-simbolo" },
        { answer: "lupe-hernandez@correo.mx", feedback: "*guion bajo* is the low one: *_*.", tag: "correo-simbolo" },
      ],
      listen: { text: "lupe, guion bajo, hernandez, arroba, correo, punto, eme equis", prompt: "*Escucha* the email. *Escribe* it.", note: "An email address dictated at a counter, piece by piece." },
      placeholder: "…@…",
    }),
    data("U13.L03.a09", "F42", "A new phone number.", "ochenta y uno, treinta y tres, cero cinco, sesenta y siete, noventa", ["81 33 05 67 90"], "*81 33 05 67 90*.", {
      pattern: "^\\D*81\\D?33\\D?05\\D?67\\D?90\\D*$",
      wrong: [
        { answer: "81 33 05 76 90", feedback: "*sesenta y siete* is 67: tens first.", tag: "numero-pares" },
        { answer: "81 33 05 77 90", ...sesentaSetenta("*sesenta* is 60: 67.") },
      ],
    }),
    write("U13.L03.a10", CARD.arroba, "A new email: *beto, punto, ramos, arroba, correo, punto, com*. *Escribe* it.", ["beto.ramos@correo.com"], "*beto.ramos@correo.com*.", {
      skill: "Le",
      direction: "productiva",
      wrong: [{ answer: "beto_ramos@correo.com", feedback: "*punto* is a dot: *beto.ramos*.", tag: "correo-simbolo" }],
      listen: { text: "beto, punto, ramos, arroba, correo, punto, com", prompt: "*Escucha* the email. *Escribe* it.", note: "An email address dictated piece by piece." },
      placeholder: "…@…",
    }),
    read("U13.L03.a11", "F42", "A filled-in form. What is her *apellido materno*?", FORM, ["medina"], "Medina.", "*Apellido materno: Medina* (her mother's surname).", {
      not: "torres",
      wrong: [{ answer: "Torres", feedback: "*Torres* is the *paterno*. The *materno* is the second: *Medina*.", tag: "apellido-orden" }],
    }),
    read("U13.L03.a12", CARD.domicilio, "Where does she live?", FORM, ["pino|guadalajara"], "Calle Pino 24, Guadalajara.", "*Domicilio: Calle Pino 24, Guadalajara.*"),
    {
      ...write(
        "U13.L03.a13",
        CARD.arroba,
        "Your registration for a cooking course at the Casa de Cultura. Say an email the Spanish way, as you'd spell it at a counter (yours, or a made-up one): *ana, punto, ruiz, arroba…*",
        ["ana, punto, ruiz, arroba, correo, punto, com"],
        "*… arroba … punto com*: @ is *arroba*, . is *punto*.",
        { pattern: `^(?=.*arroba)(?=.*punto)(?!.*@)${TEXT}$`, wrong: [{ answer: "ana.ruiz@correo.com", feedback: "Now say it in words: *ana, punto, ruiz, arroba…*", tag: "correo-palabras" }], placeholder: "…, arroba, …" },
      ),
      step: 6,
      activityType: "TS",
    },
    wrapup("U13.L03.a14", ["*¿Cuál es su…?* asks for a piece of data; *¿Me da su…?* asks you to give it.", "Two surnames: *paterno*, then *materno*.", "*arroba, punto, guion bajo*; phone numbers in pairs."], ["Next: days, months and dates."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L04

const INVITATION: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["¡Fiesta de cumpleaños de Sofía!", "Sábado 17 de octubre, 5:00 p. m.", "Calle Pino 24, colonia Del Valle", "Confirma con Lupita: 33 1845 2290"],
  caption: "An invitation.",
};
const CHANGE: Block = {
  kind: "dialogue",
  lines: [{ who: "Lupita (mensaje de voz)", es: "Hola, soy Lupita. La fiesta de Sofía cambia: ya no es el sábado 17, es el domingo 18 de octubre, a la misma hora. ¡Nos vemos!" }],
};

const L04: Lesson = {
  id: "U13.L04",
  slug: "u13-l04",
  title: "Días, meses y fechas",
  profile: "PE+CO",
  minutes: "9–11",
  objective: "Understand and write dates, say what day it is, and read a calendar and an invitation to answer when, at what time and where.",
  version: "1",
  after: ["U13.L03"],
  activities: [
    {
      id: "U13.L04.a01",
      kind: "explain",
      step: 1,
      title: "El 16 de septiembre",
      concepts: ["G25", "F41", CARD.fecha, CARD.cumpleanos],
      blocks: [
        { kind: "text", text: "The twelve months take a small letter, like the days: *enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre*." },
        { kind: "text", text: "A date is *el* + number + *de* + month: *el 16 de septiembre*. With the day of the week: *Hoy es martes 3 de marzo.* For the 1st you'll hear *el primero de mayo* a lot, and also *el uno de mayo*." },
        {
          kind: "examples",
          items: [
            { es: "—¿Qué día es hoy? —Hoy es viernes 16 de octubre." },
            { es: "Mi cumpleaños es el 2 de febrero.", en: "my birthday" },
            { es: "16 de septiembre", en: "Independence Day" },
            { es: "1 y 2 de noviembre", en: "Día de Muertos" },
          ],
        },
        { kind: "note", text: "In Mexico dates are written day/month/year: *03/04* is the 3rd of April, not March 4. Years (*dos mil veintiséis*) are read only in figures for now: numbers over a thousand come in A2." },
      ],
    },
    check("U13.L04.a02", "G25", "On a Mexican form, *03/04* is…", ["3 April", "4 March"], 0, "Day first: the 3rd of April.", { wrong: { 1: monthDay("In Mexico the day comes first: *03/04* = 3 April.") } }),
    check("U13.L04.a03", "G25", "Which is right?", ["el 16 de septiembre", "el septiembre 16", "el 16 septiembre"], 0, "*el* + day + *de* + month.", {
      wrong: { 1: monthDay("Day first: *el 16 de septiembre*."), 2: { feedback: "Don't forget *de*.", tag: "fecha-de" } },
    }),
    build("U13.L04.a04", "F41", "Put these months in order.", ["marzo", "abril", "mayo", "junio"], "*marzo, abril, mayo, junio*."),
    date("U13.L04.a05", "16/09", ["16", "dieciséis"], "septiembre", CARD.septiembre, "*el 16 de septiembre*: Independence Day."),
    date("U13.L04.a06", "02/02", ["2", "dos"], "febrero", CARD.febrero, "*el 2 de febrero*."),
    date("U13.L04.a07", "01/05", ["1", "primero", "uno", "1.º", "1o"], "mayo", CARD.mayo, "*el primero de mayo* (or *el uno de mayo*)."),
    date("U13.L04.a08", "25/12", ["25", "veinticinco"], "diciembre", CARD.diciembre, "*el 25 de diciembre*."),
    date("U13.L04.a09", "03/04", ["3", "tres"], "abril", CARD.abril, "*el 3 de abril*: day first.", {
      wrong: [{ answer: "el 4 de marzo", ...monthDay("Day first in Mexico: *03/04* = *el 3 de abril*.") }],
    }),
    write("U13.L04.a10", "G25", "“Today is Tuesday, March 3.”", ["Hoy es martes 3 de marzo.", "Hoy es martes tres de marzo.", "Hoy es el martes 3 de marzo.", "Hoy es martes, 3 de marzo."], "*Hoy es martes 3 de marzo.*", {
      wrong: [{ answer: "Hoy es martes marzo 3.", ...monthDay("Day, then *de* + month: *martes 3 de marzo*.") }],
      placeholder: "Hoy es…",
    }),
    read("U13.L04.a11", "G25", "What day is the party, and at what time?", INVITATION, ["17|diecisiete|seventeen|sabado|saturday", "5|cinco|five"], "Saturday the 17th of October, at 5.", "*Sábado 17 de octubre, 5:00 p. m.*"),
    read("U13.L04.a12", "G22", "Where is it?", INVITATION, ["pino|del valle"], "Calle Pino 24, colonia Del Valle.", "*Calle Pino 24, colonia Del Valle*. A *colonia* is a neighbourhood in a Mexican city."),
    read("U13.L04.a13", "G25", "Who do you write to, to confirm?", INVITATION, ["lupita"], "Lupita.", "*Confirma con Lupita.*", { not: "sofia" }),
    read("U13.L04.a14", "G25", "A voice message from Lupita. What's the new date?", CHANGE, ["18|dieciocho|eighteen|domingo|sunday"], "Sunday the 18th of October.", "*Ya no es el sábado 17, es el domingo 18 de octubre.*", {
      not: "17|diecisiete|sabado|saturday",
      wrong: [copiedWord("sábado 17", "*Ya no es el sábado 17*: that's the old date. Read to the end.")],
    }),
    write("U13.L04.a15", CARD.cumpleanos, "Your birthday (or a made-up one): *Mi cumpleaños es el…*", ["Mi cumpleaños es el 2 de febrero."], "*Mi cumpleaños es el* + day + *de* + month, small letter.", {
      step: 6,
      caseSensitive: true,
      pattern: `^[Mm]i cumplea[ñn]os es el (\\d{1,2}|primero|uno|1\\.º|${W}( y ${W})?) de (${MONTHS.join("|")})$`,
      wrong: [{ answer: "Mi cumpleaños es el 2 de Febrero.", feedback: "Months take a small letter: *febrero*.", tag: "mes-mayuscula" }],
      placeholder: "Mi cumpleaños es el…",
    }),
    wrapup("U13.L04.a16", ["*el* + day + *de* + month; months with a small letter.", "In Mexico: day/month/year (*03/04* = 3 April)."], ["Next: opening hours and timetables."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L05

const PHARMACY: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Farmacia San Pablo", "Horario: lunes a viernes de 9:00 a 18:00 hrs.", "Sábados de 10:00 a 14:00 hrs.", "Domingos cerrado."],
  caption: "On the pharmacy door.",
};
const KARINA: Block = {
  kind: "dialogue",
  lines: [{ who: "Karina (mensaje de voz)", es: "Buenas tardes, habla Karina, del consultorio del doctor Ramírez. Su cita es el jueves 14 a las cuatro y media de la tarde. Gracias." }],
};
const BUS: Block = { kind: "dialogue", lines: [{ who: "Anuncio", es: "Autobús con destino a Puebla, salida a las diez cuarenta y cinco, andén tres." }] };
const DENTIST: Block = {
  kind: "dialogue",
  lines: [{ who: "Consultorio dental (mensaje de voz)", es: "Buenos días, le hablamos del consultorio dental. Su cita es el lunes 9 a un cuarto para las once. Por favor, llegue diez minutos antes." }],
};
const TWO_PLACES: Block = {
  kind: "sign",
  style: "street",
  lines: ["Museo de la Ciudad: martes a domingo de 10:00 a 17:00 hrs. Lunes cerrado.", "Biblioteca Pública: lunes a sábado de 9:00 a 14:00 hrs. Domingo cerrado."],
  caption: "Two timetables.",
};

const L05: Lesson = {
  id: "U13.L05",
  slug: "u13-l05",
  title: "Horarios",
  profile: "CO",
  minutes: "8–10",
  objective: "Read opening-hours signs and understand times in announcements and voice messages, to know whether a place is open or when to arrive.",
  version: "1",
  after: ["U13.L04"],
  activities: [
    {
      id: "U13.L05.a01",
      kind: "explain",
      step: 1,
      title: "De lunes a viernes, de 9 a 6",
      concepts: ["G25", CARD.horario, CARD.cita, CARD.consultorio, CARD.salida, CARD.anden],
      blocks: [
        { kind: "text", text: "A timetable reads with *de… a…*: *de lunes a viernes de 9 a 6* (from… to…). Many signs use the 24-hour clock (*18:00 hrs.*): people usually say *las seis de la tarde*; formal announcements say *las dieciocho horas*." },
        {
          kind: "examples",
          items: [
            { es: "un cuarto para las once", en: "10:45" },
            { es: "diez para las ocho", en: "7:50" },
            { es: "la cita · el consultorio", en: "appointment · doctor's office" },
            { es: "la salida · el andén", en: "departure · platform" },
            { es: "Habla Karina.", en: "This is Karina (on the phone)." },
          ],
        },
        { kind: "note", text: `*L–V* (lunes a viernes), *hrs.*, *a. m.*, *p. m.*: just to read. At bus stations it's *autobús*; *camión* is the city bus, and in Mexico often the intercity one too. ${READING_NOTE}` },
      ],
    },
    check("U13.L05.a02", "G25", "*18:00 hrs.* is…", ["6 in the evening", "8 in the evening", "6 in the morning"], 0, "18 − 12 = 6: *las seis de la tarde*."),
    pick("U13.L05.a03", "G25", "*Un cuarto para las once* is…", ["10:45", "11:15"], 0, "*Para* = before: a quarter before eleven.", { wrong: { 1: para("*Para* means before: 10:45.") } }),
    bank("U13.L05.a15", "G25", "With help: *20:00 hrs.* is 8…", ["de la mañana", "de la tarde", "de la noche"], 2, "20:00 is 8 p.m.: *las ocho de la noche*."),
    read("U13.L05.a04", CARD.horario, "It's 3 p.m. on Saturday. Is the pharmacy open? Why?", PHARMACY, ["^no|cerrad|closed|not open|no est", "2|dos|two|14"], "No, on Saturdays it closes at 2.", "*Sábados de 10:00 a 14:00*: it closed at 2."),
    read("U13.L05.a05", CARD.horario, "It's 5 p.m. on Wednesday. Is it open?", PHARMACY, ["^s(i|í)|^yes|abiert|open"], "Yes, until 6.", "*Lunes a viernes de 9:00 a 18:00*: open until 6.", { not: "^no|cerrad|closed" }),
    read("U13.L05.a06", CARD.horario, "And on Sunday?", PHARMACY, ["cerrad|closed|^no"], "Closed.", "*Domingos cerrado.*", { not: "abiert|^open" }),
    read("U13.L05.a07", CARD.cita, "A voice message. What day is the appointment?", KARINA, ["jueves|thursday|14|catorce|fourteen"], "Thursday the 14th.", "*Su cita es el jueves 14…*"),
    data("U13.L05.a08", CARD.cita, "At what time?", "a las cuatro y media de la tarde", ["4:30", "16:30"], "*las cuatro y media de la tarde*: 4:30 p.m.", {
      scene: KARINA,
      pattern: "^\\D*(4|16)[:.]30\\D*$",
      wrong: [{ answer: "4:15", feedback: "*y media* is half past: 4:30.", tag: "hora-media" }],
    }),
    data("U13.L05.a09", CARD.salida, "At the bus station. When does the bus to Puebla leave?", "salida a las diez cuarenta y cinco", ["10:45"], "*diez cuarenta y cinco*: 10:45.", { scene: BUS, pattern: "^\\D*10[:.]45\\D*$" }),
    read("U13.L05.a10", CARD.anden, "Which platform (*andén*)?", BUS, ["(^|\\D)3(\\D|$)|tres|three"], "3.", "*andén tres*."),
    data("U13.L05.a11", "G25", "A message from the dentist. What time is the appointment?", "a un cuarto para las once", ["10:45"], "*un cuarto para las once* = 10:45.", {
      scene: DENTIST,
      pattern: "^\\D*10[:.]45\\D*$",
      wrong: [{ answer: "11:15", ...para("*Para* = before eleven: 10:45.") }],
    }),
    read("U13.L05.a12", "G25", "What else does the dentist ask?", DENTIST, ["10|diez|ten", "antes|early|before|minut"], "To arrive ten minutes early.", "*Llegue diez minutos antes.*"),
    read(
      "U13.L05.a13",
      CARD.horario,
      "Two timetables. You want to visit both places on the same day. Which day, and between what times?",
      TWO_PLACES,
      ["martes|miercoles|jueves|viernes|sabado|tuesday|wednesday|thursday|friday|saturday", "10|diez|ten|14|2|dos|two"],
      "Tuesday to Saturday, between 10 and 2.",
      "The museum is closed on Mondays and the library on Sundays. Both are open Tuesday to Saturday, from 10 to 2.",
      { not: "^(el )?(lunes|monday|domingo|sunday)" },
    ),
    wrapup("U13.L05.a14", ["*de… a…*: from… to…; *18:00 hrs.* = six in the evening.", "*un cuarto para las once* = 10:45."], ["Next: Carlos's day."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L06

const CARLOS: Block = {
  kind: "sign",
  style: "street",
  lines: [
    "Carlos vive en Iztapalapa y trabaja en una oficina en el centro. Se levanta a las seis. Desayuna un café y pan dulce. A las seis y media toma el camión y después el metro. Llega al trabajo a las ocho.",
    "A las dos y media come en una fonda cerca de la oficina. Sale del trabajo a las seis. En la noche cena con su familia, ve la tele y lee un poco. Se duerme a las once.",
  ],
  caption: "Un día de Carlos (transcript).",
};
const SATURDAY: Block = {
  kind: "sign",
  style: "street",
  lines: ["Carlos: Los sábados no trabajo. Me levanto tarde, a las nueve. Desayuno con mis hijos: chilaquiles y café. En la tarde vamos al parque. En la noche vemos una película en casa y me duermo a las doce."],
  caption: "Carlos talks about his Saturday (transcript).",
};
const ROSA: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Rosa es enfermera. Trabaja en la noche, de las diez de la noche a las seis de la mañana. Llega a su casa a las siete y duerme de las ocho de la mañana a las tres de la tarde. En la tarde va al mercado y come con su hermana. A las nueve de la noche sale para el hospital."],
  caption: "Rosa's day, Monday to Friday.",
};

const L06: Lesson = {
  id: "U13.L06",
  slug: "u13-l06",
  title: "Un día de Carlos",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand a routine told in the third and first person: say what the text is about, put what happens in order, and answer details of time, place and transport.",
  version: "1",
  after: ["U13.L05"],
  activities: [
    {
      id: "U13.L06.a01",
      kind: "explain",
      step: 1,
      title: "The main idea, then the details",
      concepts: ["G11", "G12", CARD.panDulce],
      blocks: [
        { kind: "text", text: "The main idea is what the whole text is about: Carlos's normal workday. Details answer *when, where, how*. Words like *primero, después, luego, en la noche* tell you the order. *Luego* here means «then»." },
        {
          kind: "examples",
          items: [
            { es: "Se levanta a las seis.", en: "He gets up at six." },
            { es: "Se duerme a las once.", en: "He falls asleep at eleven." },
            { es: "Toma el camión.", en: "He takes the bus (in Mexico, *camión* is the city bus)." },
            { es: "Ve la tele.", en: "He watches TV (*ve*, from *ver*)." },
          ],
        },
        { kind: "note", text: `*Se levanta, se duerme*: learn them as chunks for now; this kind of verb comes in A2. *Pan dulce* is the sweet bread of Mexican bakeries (*conchas, orejas…*), often with coffee at breakfast or dinner. ${READING_NOTE}` },
      ],
    },
    pick("U13.L06.a02", "G11", "Read the text once. Which title fits it best?", ["Un día normal de Carlos", "Carlos va al cine", "La familia de Carlos"], 0, "The whole text follows his workday, from six in the morning to eleven at night.", { scene: CARLOS }),
    pick("U13.L06.a03", "G11", "*Toma el camión* means…", ["He takes the bus.", "He takes the truck.", "He drives a lorry."], 0, "In Mexico *el camión* is the city bus.", {
      wrong: { 1: { feedback: "In Mexico *camión* is the bus people ride.", tag: "camion" }, 2: { feedback: "*Toma* = he takes; *el camión* = the bus.", tag: "camion" } },
    }),
    read("U13.L06.a04", "G11", "What is the text about? One short sentence.", CARLOS, ["day|dia|routine|rutina|work|trabaj|normal|schedule|horario"], "Carlos's normal workday.", "The main idea covers the whole text: his workday. *He takes the bus* is only one detail.", {
      wrong: [{ answer: "He takes the bus.", feedback: "That's a detail. What is the whole text about? His…", tag: "idea-principal" }],
    }),
    build("U13.L06.a05", "G11", "Put Carlos's day in order.", ["Se levanta.", "Toma el camión.", "Llega al trabajo.", "Come en una fonda.", "Cena con su familia."], "*Se levanta → toma el camión → llega al trabajo → come → cena.*"),
    read("U13.L06.a06", "G25", "At what time does he get to work?", CARLOS, ["(^|\\D)8(\\D|$)|ocho|eight"], "At eight.", "*Llega al trabajo a las ocho.*", {
      not: "6|seis|six",
    }),
    read("U13.L06.a07", "G11", "What transport does he use?", CARLOS, ["cami|bus", "metro|subway|underground|tube"], "The bus and then the metro.", "*Toma el camión y después el metro.*"),
    read("U13.L06.a08", "G12", "Where does he eat at midday?", CARLOS, ["fonda|restaurant|diner|eatery|cafe"], "In a fonda near the office.", "*Come en una fonda cerca de la oficina.* A *fonda* is a small family restaurant.", {
      not: "casa|home",
      wrong: [copiedWord("oficina", "He works at the office. Where does he *eat*? *Come en…*")],
    }),
    read("U13.L06.a09", "G12", "What does he do after dinner? Two things.", CARLOS, ["tele|tv", "lee|read"], "He watches TV and reads a little.", "*Cena…, ve la tele y lee un poco.*"),
    pick("U13.L06.a10", "G12", "*Come en una fonda.* Here *come* means…", ["he eats", "come here", "I eat"], 0, "*Come* is *comer* with *él*: he eats. *Como* is «I eat».", {
      wrong: { 1: { feedback: "Not English «come»: *comer*, he eats.", tag: "come-como" }, 2: { feedback: "«I eat» is *como*. *Come*: he eats.", tag: "come-como" } },
    }),
    read(
      "U13.L06.a11",
      "G11",
      "Carlos's Saturday. Write two differences from his workday: one about the morning, one about the afternoon or evening.",
      SATURDAY,
      ["9|nueve|nine|levanta tarde|late|no trabaj|n.t work|not work|no work|day off|chilaquiles|hijos|kids|children", "park|parque|pelicula|movie|film|12|doce|twelve|midnight"],
      "He gets up at nine, and in the afternoon he goes to the park.",
      "*Me levanto tarde, a las nueve… En la tarde vamos al parque. En la noche vemos una película… me duermo a las doce.*",
    ),
    read("U13.L06.a12", "G09", "On Saturday, who does he have breakfast with?", SATURDAY, ["hijos|kids|children|sons|famil"], "With his children.", "*Desayuno con mis hijos.*"),
    read("U13.L06.a13", "G11", "A new text. What does Rosa do, and when does she work?", ROSA, ["enfermer|nurse", "noche|night"], "She's a nurse and works at night.", "*Rosa es enfermera. Trabaja en la noche.*"),
    read(
      "U13.L06.a14",
      "G25",
      "Carlos leaves work at six. On a weekday, at what time can Rosa and Carlos meet for a coffee?",
      ROSA,
      ["(^|\\D)(6|7|8)(\\D|$)|seis|siete|ocho|six|seven|eight|after work|evening"],
      "Between 6 and 9 in the evening.",
      "Rosa sleeps until three and leaves for the hospital at nine; Carlos finishes at six. So between six and nine in the evening.",
      { not: "(^|\\D)(10|11|12)(\\D|$)|diez|once|doce|ten|eleven|morning|manana" },
    ),
    wrapup("U13.L06.a15", ["Main idea first (what the whole text is about), then details: when, where, how.", "*primero, después, luego, en la noche* give the order.", "*se levanta, se duerme* = gets up, falls asleep."], ["Next: the fonda, its menu and an order."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L07

const FONDA: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mesero", es: "Buenas tardes. ¿Qué va a querer?" },
    { who: "Clienta", es: "¿Qué hay de guisado?" },
    { who: "Mesero", es: "Pollo en mole, bistec a la mexicana y chiles rellenos." },
    { who: "Clienta", es: "Un pollo en mole, por favor." },
    { who: "Mesero", es: "¿Y de tomar?" },
    { who: "Clienta", es: "Un agua de jamaica." },
    { who: "Clienta (más tarde)", es: "Joven, ¿me trae la cuenta, por favor?" },
    { who: "Mesero", es: "Sí, son noventa y cinco pesos." },
  ],
};
const SECOND_CUSTOMER: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mesera", es: "¿Qué va a querer, joven?" },
    { who: "Cliente", es: "Una comida corrida, por favor. De sopa, crema de elote." },
    { who: "Mesera", es: "¿Y de guisado?" },
    { who: "Cliente", es: "Chiles rellenos." },
    { who: "Mesera", es: "¿Y de tomar?" },
    { who: "Cliente", es: "Una horchata, por favor." },
  ],
};
const BOARD: Block = {
  kind: "sign",
  style: "menu",
  lines: ["Fonda Doña Mary · Comida corrida $85", "Sopa: de fideo o de verduras · Arroz", "Guisados: tinga de pollo o picadillo", "Agua del día: limón"],
  caption: "The board outside another fonda.",
};
const fondaWord = (id: string, cue: string, answers: string[], card: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  say(id, "*Escribe* the fonda word (with *el, la* or *las* if you like).", answers, card, explanation, { cue, ...extra });

const L07: Lesson = {
  id: "U13.L07",
  slug: "u13-l07",
  title: "En la fonda: el menú y el pedido",
  profile: "PE+CO",
  minutes: "10–12",
  objective: "Write the eight fonda words, and understand an order: what the customer eats, drinks and pays.",
  version: "1",
  after: ["U13.L06"],
  activities: [
    {
      id: "U13.L07.a01",
      kind: "explain",
      step: 1,
      title: "La fonda",
      concepts: [CARD.comidaCorrida, CARD.aguaDeJamaica, CARD.guisado, CARD.mesero, CARD.sopa, CARD.tortilla, CARD.cuenta],
      blocks: [
        { kind: "text", text: "A *fonda* is a small, often family-run restaurant. At midday many serve *la comida corrida*: a set menu at a fixed price with *sopa*, rice or pasta, a *guisado* (the main dish), *tortillas*, a drink and sometimes dessert." },
        {
          kind: "examples",
          items: [
            { es: "la comida corrida", en: "the set lunch of the day" },
            { es: "el guisado", en: "the main dish, a stew or cooked dish" },
            { es: "el agua de jamaica", en: "a cold drink made from hibiscus flowers" },
            { es: "el mesero, la mesera", en: "waiter, waitress (in Mexico)" },
            { es: "la sopa · las tortillas · la cuenta", en: "soup · tortillas · the bill" },
          ],
        },
        { kind: "note", text: `*Agua de jamaica* is not water from Jamaica: *jamaica* is the hibiscus flower. *Camarero* is the word in Spain; in Mexico it's *mesero*. In many fondas there's no paper menu: the waiter says the *guisados* from memory. ${READING_NOTE}` },
      ],
    },
    fondaWord("U13.L07.a02", "the set lunch of the day", ["comida corrida", "la comida corrida", "una comida corrida"], CARD.comidaCorrida, "*la comida corrida*."),
    fondaWord("U13.L07.a03", "the cold hibiscus drink", ["agua de jamaica", "el agua de jamaica", "un agua de jamaica"], CARD.aguaDeJamaica, "*el agua de jamaica* (*el* because *agua* starts with a stressed *a*).", {
      wrong: [{ answer: "la agua de jamaica", feedback: "*Agua* takes *el*: *el agua de jamaica*.", tag: "el-agua" }],
    }),
    fondaWord("U13.L07.a04", "the main dish of the set lunch", ["guisado", "el guisado", "un guisado"], CARD.guisado, "*el guisado*."),
    fondaWord("U13.L07.a05", "waiter", ["mesero", "el mesero"], CARD.mesero, "*el mesero*.", {
      accepted: [{ answer: "camarero", feedback: "Right in Spain. In Mexico it's *mesero*.", tag: "variante" }, { answer: "el camarero", feedback: "Right in Spain. In Mexico it's *el mesero*.", tag: "variante" }],
    }),
    fondaWord("U13.L07.a06", "waitress", ["mesera", "la mesera"], CARD.mesero, "*la mesera*.", {
      accepted: [{ answer: "camarera", feedback: "Right in Spain. In Mexico it's *mesera*.", tag: "variante" }, { answer: "la camarera", feedback: "Right in Spain. In Mexico it's *la mesera*.", tag: "variante" }],
    }),
    fondaWord("U13.L07.a07", "soup", ["sopa", "la sopa"], CARD.sopa, "*la sopa*."),
    fondaWord("U13.L07.a08", "the flat corn rounds that come with every meal (plural)", ["tortillas", "las tortillas"], CARD.tortilla, "*las tortillas*."),
    fondaWord("U13.L07.a09", "the bill", ["cuenta", "la cuenta"], CARD.cuenta, "*la cuenta*: *¿Me trae la cuenta, por favor?*"),
    check("U13.L07.a10", "G14", "The waiter asks *¿Qué va a querer?* He means…", ["What would you like?", "What will you want tomorrow?", "Who is going to come?"], 0, "It's the usual question when taking an order, not a question about the future.", {
      wrong: { 1: { feedback: "*¿Qué va a querer?* is simply «what would you like?», right now.", tag: "ir-a-futuro" } },
    }),
    read("U13.L07.a11", CARD.guisado, "The order. What does the customer have as her main dish?", FONDA, ["mole|pollo|chicken"], "Chicken in mole.", "*Un pollo en mole, por favor.* The other two were only what was on offer.", {
      not: "bistec|steak|relleno",
    }),
    read("U13.L07.a12", CARD.aguaDeJamaica, "And to drink?", FONDA, ["jamaica|hibiscus"], "An agua de jamaica.", "*¿Y de tomar?* (to drink) *—Un agua de jamaica.*", { not: "horchata" }),
    read("U13.L07.a13", CARD.cuenta, "How much does she pay?", FONDA, ["95|noventa y cinco|ninety.five"], "95 pesos.", "*Son noventa y cinco pesos.* She calls the waiter *joven*: in Mexico that's polite, whatever his age.", {
      not: "85|ochenta|eighty",
    }),
    read("U13.L07.a14", CARD.comidaCorrida, "A second customer. Write his whole order: soup, main dish and drink.", SECOND_CUSTOMER, ["elote|corn", "chile|relleno|stuffed|pepper", "horchata"], "Corn soup, chiles rellenos and an horchata.", "*De sopa, crema de elote… Chiles rellenos… Una horchata.*"),
    read("U13.L07.a15", CARD.guisado, "Another fonda's board. What is there as *guisado* today, and how much is the *comida corrida*?", BOARD, ["tinga|picadillo", "85|ochenta y cinco|eighty.five"], "Tinga or picadillo; $85.", "*Guisados: tinga de pollo o picadillo · Comida corrida $85.*", {
      not: "95|noventa",
    }),
    wrapup("U13.L07.a16", ["*comida corrida, guisado, sopa, tortillas, agua de jamaica, mesero/mesera, la cuenta*.", "*¿Qué va a querer? ¿Y de tomar?*: the waiter's questions. *Joven*: how you call the waiter."], ["Next: prices from 100 to 1,000."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L08

const TICKET: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Tiendita Doña Lety", "1 leche $29.00", "1 kg tortilla $24.00", "2 jugos $38.00", "TOTAL $91.00", "EFECTIVO $100.00", "CAMBIO $9.00"],
  caption: "A receipt from the corner shop.",
};
const WEEK: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Tiendita: TOTAL $91.00", "Mercado: TOTAL $145.00", "Farmacia: TOTAL $230.00"],
  caption: "Your three receipts this week.",
};

const L08: Lesson = {
  id: "U13.L08",
  slug: "u13-l08",
  title: "¿Cuánto es? Precios en pesos",
  profile: "PE+CO",
  minutes: "9–11",
  objective: "Write prices in pesos from 100 to 1,000, read a receipt, and work out a total and the change.",
  version: "1",
  after: ["U13.L07"],
  activities: [
    {
      id: "U13.L08.a01",
      kind: "explain",
      step: 1,
      title: "Cien, ciento, quinientos",
      concepts: ["G21", "F42", CARD.cien, CARD.ciento, CARD.doscientos, CARD.quinientos, CARD.setecientos, CARD.novecientos, CARD.mil, CARD.total, CARD.cambio, CARD.efectivo],
      blocks: [
        { kind: "text", text: "*Cien* is exactly 100. From 101 to 199 it's *ciento*: *ciento veinte*. The hundreds are regular (*doscientos, trescientos, cuatrocientos, seiscientos, ochocientos*) except three: *quinientos* (500), *setecientos* (700), *novecientos* (900). 1,000 is *mil*." },
        { kind: "text", text: "*Y* only goes between the tens and the units: *ciento cincuenta y cinco*, never *ciento y cincuenta*. The hundreds agree: *doscientas tortillas*, but always *doscientos pesos*." },
        {
          kind: "examples",
          items: [
            { es: "—¿Cuánto le debo? —Son trescientos ochenta.", en: "How much do I owe you? It's 380." },
            { es: "el total · el efectivo · el cambio", en: "the total · cash · the change" },
            { es: "$1,000.00", en: "mil pesos: comma for thousands, point for centavos" },
          ],
        },
        { kind: "note", text: "In Mexico *$* means pesos, not dollars. Prices here are examples and change over time. *La propina* (tip) isn't always included; customs vary." },
      ],
    },
    check("U13.L08.a02", CARD.cien, "100 pesos is…", ["cien pesos", "ciento pesos"], 0, "Exactly 100 is *cien*; *ciento* only with more after it (*ciento veinte*).", {
      wrong: { 1: { feedback: "On its own, 100 is *cien*.", tag: "cien-ciento" } },
    }),
    check("U13.L08.a03", CARD.quinientos, "500 is…", ["quinientos", "cincocientos"], 0, "One of the three irregular hundreds: *quinientos*.", {
      wrong: { 1: centena("500 is irregular: *quinientos*.") },
    }),
    pick("U13.L08.a04", "G21", "The seller says *trescientos setenta*. The price is…", ["$370", "$270", "$360"], 0, "*tres*cientos = 300, *setenta* = 70.", {
      wrong: { 1: { feedback: "*Tres*cientos: 300.", tag: "centena" }, 2: sesentaSetenta("*Setenta* is 70; *sesenta* is 60.") },
    }),
    build("U13.L08.a05", "G21", "Build 155.", ["ciento", "cincuenta", "y", "cinco"], "*ciento cincuenta y cinco*: *y* only before the units."),
    price("U13.L08.a06", "$120", ["ciento veinte"], CARD.ciento, "*ciento veinte*.", {
      wrong: [
        { answer: "cien veinte", feedback: "From 101 on it's *ciento*: *ciento veinte*.", tag: "cien-ciento" },
        { answer: "cien y veinte", feedback: "*ciento veinte*, with no *y*.", tag: "cien-ciento" },
        { answer: "ciento y veinte", feedback: "No *y* after the hundreds: *ciento veinte*.", tag: "numero-y" },
      ],
    }),
    price("U13.L08.a07", "$380", ["trescientos ochenta"], CARD.trescientos, "*trescientos ochenta*.", {
      wrong: [{ answer: "trescientos y ochenta", feedback: "No *y* after the hundreds.", tag: "numero-y" }],
    }),
    price("U13.L08.a08", "$555", ["quinientos cincuenta y cinco"], CARD.quinientos, "*quinientos cincuenta y cinco*.", {
      wrong: [{ answer: "cincocientos cincuenta y cinco", ...centena("500 is *quinientos*.") }],
    }),
    price("U13.L08.a09", "$700", ["setecientos"], CARD.setecientos, "*setecientos*.", {
      wrong: [{ answer: "sietecientos", ...centena("700 is *setecientos*: no *i*.") }],
    }),
    price("U13.L08.a10", "$960", ["novecientos sesenta"], CARD.novecientos, "*novecientos sesenta*.", {
      wrong: [
        { answer: "nuevecientos sesenta", ...centena("900 is *novecientos*.") },
        { answer: "novecientos setenta", ...sesentaSetenta("60 is *sesenta*; *setenta* is 70.") },
      ],
    }),
    price("U13.L08.a11", "$1,000", ["mil"], CARD.mil, "*mil*: just *mil*, without *un*.", {
      wrong: [{ answer: "un mil", feedback: "Just *mil*.", tag: "mil" }],
    }),
    read("U13.L08.a12", CARD.cambio, "A receipt. What's the total, and how much change?", TICKET, ["91|noventa y uno|ninety.one", "(^|\\D)9(\\D|$)|nueve|nine"], "Total $91, change $9.", "*TOTAL $91.00 · EFECTIVO $100.00 · CAMBIO $9.00.*"),
    read("U13.L08.a13", CARD.total, "What's the most expensive line?", TICKET, ["jugo|juice"], "The two juices ($38).", "*2 jugos $38.00*: more than the milk ($29) or the tortillas ($24).", { not: "leche|milk|tortilla" }),
    check("U13.L08.a14", "F42", "On a Mexican receipt, *$* means…", ["pesos", "dollars"], 0, "In Mexico *$* is the peso sign.", { wrong: { 1: { feedback: "In Mexico *$* means pesos.", tag: "pesos-dolares" } } }),
    read("U13.L08.a15", "G21", "You have $500 for the week. How much is left after these three receipts?", WEEK, ["(^|\\D)34(\\D|$)|treinta y cuatro|thirty.four"], "$34.", "91 + 145 + 230 = 466; 500 − 466 = 34: *treinta y cuatro pesos*."),
    wrapup("U13.L08.a16", ["*cien* (100), *ciento* + more (101–199).", "*quinientos, setecientos, novecientos*; *mil*.", "*$* = pesos; *el total, el efectivo, el cambio*."], ["Next: the market and the tianguis."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L09

const STALL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Vendedor", es: "¡Pásele, güera! ¿Qué le damos?" },
    { who: "Clienta", es: "¿A cómo el aguacate?" },
    { who: "Vendedor", es: "A sesenta el kilo. Está bien bueno." },
    { who: "Clienta", es: "Quiero medio kilo, por favor." },
    { who: "Vendedor", es: "¿Algo más?" },
    { who: "Clienta", es: "Un kilo de jitomate y unos nopales." },
    { who: "Vendedor", es: "¿Qué más le doy?" },
    { who: "Clienta", es: "Es todo. ¿Cuánto es?" },
    { who: "Vendedor", es: "Son setenta y cinco, güera." },
  ],
};
const SECOND_STALL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Vendedora", es: "¿Qué va a llevar, joven?" },
    { who: "Cliente", es: "Un kilo de papa, una cebolla y un manojo de cilantro." },
    { who: "Vendedora", es: "¿Algo más?" },
    { who: "Cliente", es: "No, es todo." },
    { who: "Vendedora", es: "Son cuarenta y ocho, joven." },
  ],
};
const THREE_STALLS: Block = {
  kind: "sign",
  style: "street",
  lines: ["Puesto 1: —El aguacate, a ochenta el kilo.", "Puesto 2: —¡Pásele! Aguacate a cincuenta y cinco el kilo, güera.", "Puesto 3: —¿Aguacate? A setenta el kilo, joven."],
  caption: "Three stalls at the tianguis.",
};

const L09: Lesson = {
  id: "U13.L09",
  slug: "u13-l09",
  title: "En el mercado y el tianguis",
  profile: "CO",
  minutes: "9–11",
  objective: "Pick out the product, the quantity and the price in a market conversation, and recognise how sellers talk to customers.",
  version: "1",
  after: ["U13.L08"],
  activities: [
    {
      id: "U13.L09.a01",
      kind: "explain",
      step: 1,
      title: "Product, quantity, price",
      concepts: ["P06", CARD.tianguis, CARD.elote, CARD.nopal, CARD.cebolla, CARD.papa, CARD.cilantro, CARD.kilo],
      blocks: [
        { kind: "text", text: "Markets are fast and noisy. You won't catch everything, and you don't need to. Listen for the product, the quantity and the price. A *tianguis* is an open-air market set up on a street one fixed day a week (the word comes from Nahuatl)." },
        {
          kind: "examples",
          items: [
            { es: "¿A cómo el aguacate?", en: "How much (per kilo) are the avocados?" },
            { es: "medio kilo · un cuarto", en: "half a kilo · a quarter kilo" },
            { es: "¿Qué le damos? · ¿Algo más? · ¿Qué más le doy?", en: "the seller's questions" },
            { es: "el elote · los nopales · la cebolla · la papa · el cilantro", en: "corn · cactus pads · onion · potato · coriander" },
          ],
        },
        { kind: "text", text: "Sellers call customers *joven* (polite, any age), *güero/güera* (literally «fair-haired», but said to all kinds of customers as a friendly address), *seño* or *marchante*. *¡Pásele!* = come on in. Just recognise them for now: Unit 15 explains when to use *güera* yourself." },
        { kind: "note", text: `*Bien bueno* = really good. *La papa* (potato) and *el papá* (dad) differ only in stress. ${READING_NOTE}` },
      ],
    },
    pick("U13.L09.a02", "P06", "*¡Pásele!* means…", ["Come on in!", "Pass!", "Go away!"], 0, "*¡Pásele!*: the seller invites you to come and look.", { wrong: { 1: { feedback: "Not «pass»: «come on in».", tag: "vocativo" } } }),
    pick("U13.L09.a03", "P06", "The seller calls a customer *güera*. It's…", ["a friendly way to address a customer", "a comment on her hair"], 0, "Sellers say *güera* to many customers, whatever they look like.", {
      wrong: { 1: { feedback: "From a seller, *güera* is just a friendly way to address someone.", tag: "vocativo" } },
    }),
    pick("U13.L09.a04", CARD.kilo, "*¿A cómo el aguacate?* means…", ["How much are the avocados (per kilo)?", "How are the avocados?"], 0, "*¿A cómo…?*: the market's price question.", {
      wrong: { 1: { feedback: "*¿A cómo…?* asks for the price, not «how».", tag: "a-como" } },
    }),
    pick("U13.L09.a05", CARD.papa, "*Un kilo de papa*: *la papa* is…", ["potato", "dad"], 0, "*la papa* = potato; *el papá* = dad.", { wrong: { 1: { feedback: "Stress on the first syllable, *PA-pa*: potato.", tag: "papa-papa" } } }),
    bank("U13.L09.a16", "comida-cebolla", "The picture shows onions. *Un kilo de ___, por favor.*", ["cilantro", "cebolla", "elote"], 1, "*la cebolla* is onion. At the market you ask by the kilo: *un kilo de cebolla*."),
    meaning("U13.L09.a06", "los nopales", CARD.nopal, ["cactus", "cactus pads", "cactus paddles", "cactus leaves", "nopales", "prickly pear cactus", "the cactus pads", "cactus pad", "nopal"], "*los nopales*: the pads of the prickly pear cactus, eaten as a vegetable."),
    meaning("U13.L09.a07", "el elote", CARD.elote, ["corn", "corn on the cob", "sweetcorn", "sweet corn", "ear of corn", "an ear of corn", "corncob", "maize", "the corn"], "*el elote*: corn on the cob."),
    read("U13.L09.a08", CARD.kilo, "The first purchase. What does she buy? Name the three products.", STALL, ["aguacate|avocado", "jitomate|tomato", "nopal|cactus"], "Avocado, tomatoes and nopales.", "*Medio kilo* of avocado, *un kilo de jitomate y unos nopales*."),
    read("U13.L09.a09", CARD.kilo, "How much avocado?", STALL, ["medio|half|1/2|500"], "Half a kilo.", "*Quiero medio kilo.*", { not: "(^|\\D)1 kilo|un kilo|one kilo" }),
    read("U13.L09.a10", "G21", "How much does she pay in total?", STALL, ["75|setenta y cinco|seventy.five"], "75 pesos.", "*Son setenta y cinco.* (The avocado was *a sesenta el kilo*: 60 per kilo, not the total.)", {
      not: "(^|\\D)(60|65)(\\D|$)|sesenta",
      wrong: [{ answer: "65", ...sesentaSetenta("*Setenta y cinco*: 75.") }],
    }),
    read("U13.L09.a11", "P06", "Which word does the seller use to call her?", STALL, ["guera"], "Güera.", "*¡Pásele, güera!*: a friendly address, not a comment on her looks."),
    read(
      "U13.L09.a12",
      CARD.cebolla,
      "A second purchase. Write the products and the total.",
      SECOND_STALL,
      ["papa|potato", "cebolla|onion", "cilantro|coriander", "48|cuarenta y ocho|forty.eight"],
      "Potatoes, an onion and coriander: 48 pesos.",
      "*Un kilo de papa, una cebolla y un manojo de cilantro… Son cuarenta y ocho.*",
    ),
    read("U13.L09.a13", "P06", "And what does this seller call the customer?", SECOND_STALL, ["joven"], "Joven.", "*¿Qué va a llevar, joven?*"),
    read(
      "U13.L09.a14",
      CARD.tianguis,
      "You need avocados. At which stall do you buy them, and why?",
      THREE_STALLS,
      ["(^|\\D)2(\\D|$)|dos|two|second|segundo", "barat|cheap|55|cincuenta y cinco|less|menos|lowest"],
      "Stall 2, it's the cheapest.",
      "Stall 2 sells at 55 a kilo; the others at 80 and 70.",
    ),
    wrapup("U13.L09.a15", ["Listen for product, quantity, price.", "*¿A cómo…?* = how much per…; *medio kilo*.", "*joven, güera, ¡Pásele!*: recognise them; they are friendly."], ["Next: following directions."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L10

const ASKING: Block = {
  kind: "dialogue",
  lines: [
    { who: "Turista", es: "Disculpe, ¿dónde está la parada del camión?" },
    { who: "Señor", es: "Mire: siga derecho dos cuadras. En la esquina, dé vuelta a la izquierda. La parada está enfrente del banco." },
    { who: "Turista", es: "Muchas gracias." },
    { who: "Señor", es: "De nada." },
  ],
};
const FRIEND: Block = {
  kind: "sign",
  style: "street",
  lines: ["Iván: Sales del metro Coyoacán, cruzas la avenida y caminas tres cuadras. En la esquina de la farmacia das vuelta a la derecha. Mi casa está al lado de la tiendita."],
  caption: "A message from a friend.",
};
const TO_ZOCALO: Block = {
  kind: "dialogue",
  lines: [
    { who: "Turista", es: "Disculpe, ¿el zócalo?" },
    { who: "Señora", es: "Sí, mire: cruce la calle y siga derecho por la avenida Juárez. Camine cuatro cuadras y dé vuelta a la izquierda. El zócalo está ahí, enfrente de la iglesia." },
  ],
};

const L10: Lesson = {
  id: "U13.L10",
  slug: "u13-l10",
  title: "Siga derecho: entender indicaciones",
  profile: "CO",
  minutes: "8–10",
  objective: "Follow spoken and written directions step by step and say where you arrive.",
  version: "1",
  after: ["U13.L09"],
  activities: [
    {
      id: "U13.L10.a01",
      kind: "explain",
      step: 1,
      title: "Siga, dé vuelta, cruce",
      concepts: ["G28", CARD.derecha, CARD.izquierda, CARD.derecho, CARD.cuadra, CARD.esquina, CARD.parada, CARD.zocalo, CARD.avenida],
      blocks: [
        { kind: "text", text: "To give directions, people use command forms like *siga* (keep going), *dé vuelta* (turn), *cruce* (cross), *camine* (walk). Learn them as chunks for now; you'll study commands later. Between friends, directions often come in the present: *sales del metro y caminas dos cuadras*." },
        {
          kind: "examples",
          items: [
            { es: "siga derecho", en: "keep going straight" },
            { es: "dé vuelta a la derecha / a la izquierda", en: "turn right / left" },
            { es: "a dos cuadras · en la esquina", en: "two blocks away · on the corner" },
            { es: "la parada del camión · el zócalo", en: "the bus stop · the main square" },
          ],
        },
        { kind: "text", text: "Careful: *derecho* = straight ahead; *derecha* = right. *Dé* (turn) has an accent mark to tell it apart from *de* (of, from). In Mexico you'll also hear *voltee a la derecha*. A *cuadra* is a block, from corner to corner; the *zócalo* is a city's main square." },
        { kind: "note", text: READING_NOTE },
      ],
    },
    check("U13.L10.a02", "G28", "*Siga derecho* means…", ["Keep going straight.", "Turn right.", "Follow the sign."], 0, "*Derecho* = straight ahead.", {
      wrong: { 1: derechoDerecha("Right is *derecha*. *Derecho*: straight on."), 2: { feedback: "*Siga* is from *seguir*, to keep going.", tag: "siga" } },
    }),
    check("U13.L10.a03", "G28", "*Dé vuelta a la izquierda* means…", ["Turn left.", "Turn right.", "Go back."], 0, "*izquierda* = left."),
    pick("U13.L10.a04", "G28", "Why does *dé* in *dé vuelta* have an accent mark?", ["To tell it apart from *de* (of, from)", "Because it's a question"], 0, "Like *tú/tu* and *sí/si*: the mark separates two words."),
    bank("U13.L10.a16", "G28", "Follow the map (*usted*): two blocks straight, then right. *Siga derecho dos cuadras y ___ a la derecha.*", ["pare", "siga", "dé vuelta"], 2, "To turn: *dé vuelta*. *Siga* is keep going; *pare* is stop."),
    meaning("U13.L10.a05", "la cuadra", CARD.cuadra, ["block", "a block", "city block", "the block"], "*la cuadra*: a block, from corner to corner."),
    read("U13.L10.a06", CARD.cuadra, "How many blocks does the tourist go straight on?", ASKING, ["(^|\\D)2(\\D|$)|dos|two"], "Two.", "*Siga derecho dos cuadras.*"),
    read("U13.L10.a07", CARD.izquierda, "At the corner, which way does the tourist turn?", ASKING, ["izquierd|left"], "Left.", "*En la esquina, dé vuelta a la izquierda.*", {
      not: "derech|right",
      wrong: [{ answer: "right", ...derechoDerecha("*izquierda* is left.") }],
    }),
    read("U13.L10.a08", CARD.parada, "Where exactly is the bus stop?", ASKING, ["banco|bank"], "In front of the bank.", "*La parada está enfrente del banco.*"),
    read("U13.L10.a09", CARD.cuadra, "A friend's message. How many blocks do you walk from the metro?", FRIEND, ["(^|\\D)3(\\D|$)|tres|three"], "Three.", "*…y caminas tres cuadras.*"),
    read("U13.L10.a10", CARD.esquina, "At the corner where you turn: what is there, and which way do you turn?", FRIEND, ["farmacia|pharmacy|chemist|drugstore", "derech|right"], "The pharmacy; you turn right.", "*En la esquina de la farmacia das vuelta a la derecha.*", {
      not: "izquierd|left",
    }),
    read("U13.L10.a11", "G22", "What is next to Iván's house?", FRIEND, ["tiendita|tienda|shop|store"], "The corner shop.", "*Mi casa está al lado de la tiendita.*", { not: "farmacia|pharmacy" }),
    read("U13.L10.a12", CARD.avenida, "New directions. Which avenue do you walk along?", TO_ZOCALO, ["juarez"], "Avenida Juárez.", "*Siga derecho por la avenida Juárez.*"),
    read("U13.L10.a13", "G28", "After four blocks, which way do you turn?", TO_ZOCALO, ["izquierd|left"], "Left.", "*Camine cuatro cuadras y dé vuelta a la izquierda.*", {
      not: "derech|right",
      wrong: [{ answer: "straight", ...derechoDerecha("You walk straight first; after four blocks you turn: *a la izquierda*.") }],
    }),
    read("U13.L10.a14", CARD.zocalo, "Where do you arrive, and what is in front of it?", TO_ZOCALO, ["zocalo|main square|plaza|square", "iglesia|church"], "The zócalo, in front of the church.", "*El zócalo está ahí, enfrente de la iglesia.*"),
    wrapup("U13.L10.a15", ["*siga derecho, dé vuelta, cruce, camine*: directions as chunks.", "*derecho* (straight) is not *derecha* (right).", "*la cuadra, la esquina, la parada del camión*."], ["Next: ads and signs."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L11

const AD_A = ["SE RENTA DEPA · Col. Narvarte", "2 recámaras, sala-comedor, cocina, 1 baño, patio de servicio", "3.er piso, sin elevador. Cerca del metro.", "$9,500 al mes · Informes: 55 3210 4567"];
const AD_B = ["SE RENTA CUARTO amueblado para estudiante", "Cama, escritorio, refri compartido", "Incluye luz, agua e internet", "$4,000 al mes · No mascotas"];
const ADA: Block = { kind: "sign", style: "street", lines: AD_A, caption: "Ad A." };
const ADB: Block = { kind: "sign", style: "street", lines: AD_B, caption: "Ad B." };
const BOTH_ADS: Block = { kind: "sign", style: "street", lines: [...AD_A.map((l) => `A · ${l}`), ...AD_B.map((l) => `B · ${l}`)], caption: "Two ads." };

const L11: Lesson = {
  id: "U13.L11",
  slug: "u13-l11",
  title: "Letreros y anuncios: se renta depa",
  profile: "CO",
  minutes: "8–10",
  objective: "Read rental ads and public signs to find what you need and decide which one suits you.",
  version: "1",
  after: ["U13.L10"],
  activities: [
    {
      id: "U13.L11.a01",
      kind: "explain",
      step: 1,
      title: "Ads skip words",
      concepts: ["G47", "G122", CARD.recamara, CARD.sala, CARD.comedor, CARD.refri, CARD.depa, CARD.patio, CARD.seRenta, CARD.mascota],
      blocks: [
        { kind: "text", text: "Ads skip words. *2 recámaras, 1 baño* means «it has two bedrooms and one bathroom». Look for what you need first: price, rooms, place. *Se renta* = for rent; *se vende* = for sale. Learn them as chunks." },
        {
          kind: "examples",
          items: [
            { es: "la recámara", en: "bedroom (Mexico)" },
            { es: "el depa", en: "flat, apartment (short for *departamento*)" },
            { es: "el refri", en: "fridge (short for *refrigerador*)" },
            { es: "la sala · el comedor · el patio", en: "living room · dining room · yard" },
            { es: "3.er piso · amueblado · incluye · al mes", en: "3rd floor · furnished · includes · a month" },
          ],
        },
        { kind: "text", text: "Signs in Mexico often use *Favor de* + infinitive: *Favor de cerrar la puerta* = please close the door. *No mascotas* = no pets." },
      ],
    },
    pick("U13.L11.a02", "G47", "*SE RENTA* on a window means…", ["For rent", "Rent yourself", "Sold"], 0, "*Se renta* = for rent; *se vende* = for sale.", { wrong: { 1: { feedback: "It's a chunk: «for rent».", tag: "se-renta" } } }),
    pick("U13.L11.a03", "G122", "*Favor de cerrar la puerta* means…", ["Please close the door.", "Do me a favour: the door."], 0, "*Favor de* + infinitive = please (do something).", { wrong: { 1: { feedback: "*Favor de…* = please…", tag: "favor-de" } } }),
    bank("U13.L11.a15", "v-se-renta", "*Se renta depa, 2 recámaras, $8,500, col. Roma.* Which part is the price?", ["2 recámaras", "$8,500", "col. Roma"], 1, "The rent is *$8,500*; *2 recámaras* are the bedrooms and *col. Roma* the neighbourhood."),
    read("U13.L11.a04", CARD.recamara, "Ad A. How many bedrooms?", ADA, ["(^|\\D)2(\\D|$)|dos|two"], "Two.", "*2 recámaras*. The *sala-comedor* is the living and dining room, not a bedroom.", {
      not: "(^|\\D)3(\\D|$)|tres|three",
      wrong: [{ answer: "3", feedback: "*2 recámaras*: the *sala* is a living room, not a bedroom.", tag: "recamara" }],
    }),
    read("U13.L11.a05", CARD.depa, "Is there a lift?", ADA, ["^no|sin|without|stairs|escalera"], "No.", "*Sin elevador*: on the third floor, so there are stairs.", { not: "^(yes|si)" }),
    read("U13.L11.a06", CARD.depa, "How much is the rent?", ADA, ["9.?500|nueve mil"], "$9,500 a month.", "*$9,500 al mes*. Amounts over 1,000 are only read in figures for now."),
    read("U13.L11.a07", CARD.seRenta, "Ad B. What does the rent include?", ADB, ["luz|light|electric|power", "agua|water", "internet|wifi|wi.fi"], "Electricity, water and internet.", "*Incluye luz, agua e internet.*"),
    read("U13.L11.a08", CARD.refri, "Does the room have a fridge?", ADB, ["^si|^yes|compartid|shared"], "Yes, a shared one.", "*Refri compartido*: a shared fridge.", { not: "^no" }),
    read("U13.L11.a09", CARD.mascota, "Are pets allowed?", ADB, ["^no|not allowed|no mascotas|no pets"], "No.", "*No mascotas*, at the very end of the ad.", { not: "^(yes|si)" }),
    meaning("U13.L11.a10", "la recámara", CARD.recamara, ["bedroom", "a bedroom", "the bedroom"], "*la recámara*: bedroom, in Mexico."),
    meaning("U13.L11.a11", "Favor de no estacionarse", "G122", ["please do not park", "please don't park", "no parking", "do not park", "don't park", "please do not park here", "please don't park here", "do not park here", "no parking please"], "*Favor de no estacionarse*: please don't park (here).", {
      prompt: "*Escribe* what this sign means, in English.",
      pattern: "^(?=.*park)(?=.*(no|not|don.t)).{1,60}$",
      wrong: [{ answer: "a favour for parking", feedback: "*Favor de no…* = please don't…", tag: "favor-de" }],
    }),
    meaning("U13.L11.a12", "Se vende", "G47", ["for sale", "on sale", "it's for sale", "for sale here"], "*Se vende*: for sale.", {
      prompt: "*Escribe* what this sign means, in English.",
      wrong: [{ answer: "for rent", feedback: "That's *se renta*. *Se vende* = for sale.", tag: "se-renta" }],
    }),
    read(
      "U13.L11.a13",
      CARD.mascota,
      "You're a student and you have a cat. Which ad suits you, A or B? Why?",
      BOTH_ADS,
      ["^(el )?(anuncio |ad )?a(\\W|$)|^(the )?first|^(el )?primer|^(el )?depa|narvarte", "gat|cat|mascota|pet"],
      "A, because B doesn't allow pets.",
      "Ad B says *No mascotas*, so with a cat only A works.",
      { not: "^(el )?(anuncio |ad )?b(\\W|$)" },
    ),
    wrapup("U13.L11.a14", ["Look for price, rooms and place first.", "*Se renta, se vende*; *Favor de* + infinitive = please….", "*recámara, depa, refri, sala, comedor*."], ["Next: a group chat making plans."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L12

const COUSINS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Dani", es: "¿Vamos al cine el sábado? Hay una película de terror nueva." },
    { who: "Memo", es: "¿A q hora?" },
    { who: "Dani", es: "A las 6 en el cine de la plaza. ¿Te late?" },
    { who: "Memo", es: "Sale." },
    { who: "Paola", es: "Yo no puedo el sábado, tengo que trabajar. ¿El domingo?" },
    { who: "Dani", es: "Va, el domingo a las 5. Nos vemos a las 4:30 en la entrada del metro." },
    { who: "Paola", es: "Perfecto. Yo compro los boletos." },
    { who: "Memo", es: "Lleven dinero para las palomitas." },
  ],
};
const WORK_CHAT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Itzel", es: "¿La junta es el jueves a las 10?" },
    { who: "Lalo", es: "No, xq el jefe no está el jueves. Es el viernes a las 3." },
    { who: "Itzel", es: "Va. Yo reservo la sala de juntas." },
    { who: "Lalo", es: "Sale. Yo llevo la presentación. Avísenme si no pueden." },
    { who: "Ana", es: "Yo tmb voy." },
  ],
};
const SOFI: Block = { kind: "dialogue", lines: [{ who: "Sofi", es: "¡Mañana hay fiesta en mi casa! ¿Vienes?" }] };

const L12: Lesson = {
  id: "U13.L12",
  slug: "u13-l12",
  title: "Mensajes del grupo: planes",
  profile: "CO",
  minutes: "8–10",
  objective: "Follow a group chat making plans to the end: what's proposed, what changes, the final plan, when and where, and who does what.",
  version: "1",
  after: ["U13.L11"],
  activities: [
    {
      id: "U13.L12.a01",
      kind: "explain",
      step: 1,
      title: "Read to the end",
      concepts: ["P09", "P10", CARD.boleto, CARD.palomitas, CARD.pelicula, CARD.sale, CARD.cine],
      blocks: [
        { kind: "text", text: "In a group chat, plans change. Read to the end before you answer: the last messages usually have the final plan." },
        {
          kind: "examples",
          items: [
            { es: "¿Te late?", en: "Do you fancy it? (Mexico, friends)" },
            { es: "Sale.", en: "OK, deal. (not «leaves»)" },
            { es: "Va.", en: "OK. (not «goes»)" },
            { es: "los boletos · las palomitas · la película", en: "tickets · popcorn · film" },
            { es: "Lleven… · Avísenme…", en: "Bring… · Let me know… (to several people)" },
          ],
        },
        { kind: "note", text: "*¿Te late?, sale, va* are friendly and informal: just recognise them for now. In other countries tickets are often *entradas*; in Mexico, *boletos*. In messages you'll see *q* (que), *xq* (porque) and *tmb* (también): fine with friends, never in a formal text." },
      ],
    },
    pick("U13.L12.a02", "P10", "Dani writes *Va, el domingo a las 5.* Here *va* means…", ["OK", "goes"], 0, "Among friends, *va* = OK.", { wrong: { 1: { feedback: "Here *va* just means «OK».", tag: "va-sale" } } }),
    pick("U13.L12.a03", "P10", "Memo answers *Sale.* He means…", ["OK, deal.", "He's leaving."], 0, "*Sale* = OK, deal.", { wrong: { 1: { feedback: "Here *sale* means «deal», not «leaves».", tag: "va-sale" } } }),
    pick("U13.L12.a04", "P09", "*¿Te late?* means…", ["Do you fancy it?", "Are you late?"], 0, "*¿Te late?*: an informal way to invite, in Mexico."),
    tiles("U13.L12.a16", "P10", "Put the group messages in order: a plan, a change, an OK.", ["¿Vamos al cine el sábado?", "No puedo el sábado. ¿El domingo?", "Va, el domingo a las 5."], "First the plan, then the change (*¿El domingo?*), then *Va*: OK."),
    read("U13.L12.a05", "P09", "Read the whole chat. What's the final plan: what, and which day?", COUSINS, ["cine|movie|film|pelicula", "domingo|sunday"], "The cinema on Sunday.", "Paola can't on Saturday, so: *Va, el domingo a las 5*.", {
      wrong: [{ answer: "cine el sábado", feedback: "That was the first plan. Read to the end: it changes.", tag: "plan-final" }],
    }),
    read("U13.L12.a06", "G23", "Why does the day change?", COUSINS, ["paola", "trabaj|work"], "Paola has to work on Saturday.", "*Yo no puedo el sábado, tengo que trabajar.*"),
    read("U13.L12.a07", "G25", "At what time and where do they meet?", COUSINS, ["4:30|4\\.30|cuatro y media|half past four|four.thirty", "metro"], "At 4:30 at the metro entrance.", "*Nos vemos a las 4:30 en la entrada del metro.* The film is at 5.", {
      wrong: [{ answer: "A las 6 en el cine", feedback: "That was the first plan. They meet at 4:30, at the metro.", tag: "plan-final" }],
    }),
    read("U13.L12.a08", CARD.boleto, "Who buys the tickets?", COUSINS, ["paola"], "Paola.", "*Yo compro los boletos*, says Paola.", { not: "dani|memo" }),
    read("U13.L12.a09", CARD.palomitas, "What does Memo ask everyone to bring?", COUSINS, ["dinero|money|cash"], "Money for popcorn.", "*Lleven dinero para las palomitas.*"),
    pick("U13.L12.a10", "P10", "*q, xq, tmb* in messages are…", ["fine among friends, not in a formal text", "correct in any text"], 0, "Message shorthand: for friends only.", { wrong: { 1: { feedback: "They're only for informal messages.", tag: "abreviaturas" } } }),
    read("U13.L12.a11", "G25", "A work chat. When is the meeting, in the end?", WORK_CHAT, ["viernes|friday", "(^|\\D)(3|15)(\\D|$)|tres|three"], "Friday at 3.", "*Es el viernes a las 3.*", { not: "jueves|thursday" }),
    read("U13.L12.a12", "G17", "Why isn't it on Thursday?", WORK_CHAT, ["jefe|boss|manager"], "The boss isn't there on Thursday.", "*xq* (porque) *el jefe no está el jueves.*"),
    read("U13.L12.a13", "P09", "What does Itzel do, and what does Lalo do?", WORK_CHAT, ["reserv|book|sala|room", "present|slides"], "Itzel books the room; Lalo brings the presentation.", "*Yo reservo la sala de juntas.* *Yo llevo la presentación.*"),
    read("U13.L12.a14", "P09", "Sofi writes to you. What do you still need to know to decide? Name two things.", SOFI, ["hora|time|when|cuando", "where|donde|address|direccion|domicilio|who|quien|bring|llevar"], "The time, and her address.", "*Mañana* and *en mi casa* are there; the time and the address aren't. You'll write the answer in Unit 14."),
    wrapup("U13.L12.a15", ["Read to the end: the final plan is usually in the last messages.", "*¿Te late? Sale. Va.*: recognise them among friends."], ["Next: the weather and the pharmacy."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L13

const FORECAST: Block = {
  kind: "sign",
  style: "street",
  lines: [
    "El clima para hoy, martes.",
    "Ciudad de México: en la mañana hace fresco y está nublado; en la tarde llueve. Máxima de 23 grados. Lleve paraguas.",
    "Monterrey: hace mucho calor y sol. 37 grados.",
    "Mérida: hace calor y está nublado.",
  ],
  caption: "The forecast (transcript).",
};
const BOX: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Paracetamol 500 mg · 10 tabletas", "Para el dolor de cabeza y la fiebre", "Adultos: tome una tableta cada 8 horas", "No tome más de 3 tabletas al día", "No se deje al alcance de los niños"],
  caption: "A medicine box: a teaching text, not medical advice.",
};
const BOX2: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Tabletas para el dolor de estómago", "Adultos: tome una tableta cada 6 horas", "No tome más de 4 tabletas al día"],
  caption: "Another box: a teaching text, not medical advice.",
};
const MERIDA: Block = {
  kind: "sign",
  style: "street",
  lines: ["Fin de semana en Mérida: el sábado hace mucho calor y sol, 35 grados. El domingo hace calor y llueve en la tarde."],
  caption: "The weekend forecast.",
};

const L13: Lesson = {
  id: "U13.L13",
  slug: "u13-l13",
  title: "El clima y la farmacia",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a short forecast and a medicine box to decide what to take with you and when the next dose is.",
  version: "1",
  after: ["U13.L12"],
  activities: [
    {
      id: "U13.L13.a01",
      kind: "explain",
      step: 1,
      title: "Hace calor; tome una tableta",
      concepts: ["G28", "G13", CARD.clima, CARD.haceCalor, CARD.haceFrio, CARD.paraguas, CARD.chamarra, CARD.fiebre, CARD.dolorDeCabeza],
      blocks: [
        { kind: "text", text: "The weather is said with *hace*: *hace calor, hace frío, hace sol, hace viento, hace fresco*; also *llueve* (it rains) and *está nublado* (it's cloudy). Temperatures are in degrees Celsius. In Mexico City, in the rainy season, it rains almost every afternoon." },
        { kind: "text", text: "A medicine box uses the same command forms as directions: *tome* (take), *no tome* (don't take). *Cada ocho horas* = every eight hours, three times a day." },
        {
          kind: "examples",
          items: [
            { es: "Lleve paraguas.", en: "Take an umbrella (*sombrilla* is also used in Mexico)." },
            { es: "la chamarra · el suéter", en: "jacket (Mexico) · sweater" },
            { es: "el dolor de cabeza · la fiebre", en: "headache · fever" },
            { es: "No se deje al alcance de los niños.", en: "Keep out of reach of children." },
          ],
        },
        { kind: "note", text: `*Máxima* in a forecast is the highest temperature, not a dose. The boxes here are teaching texts, not medical advice. ${READING_NOTE}` },
      ],
    },
    pick("U13.L13.a02", CARD.haceCalor, "*Hace calor* means…", ["It's hot.", "It makes heat."], 0, "Weather goes with *hace*: *hace calor* = it's hot.", { wrong: { 1: { feedback: "It's a chunk: «it's hot».", tag: "hace-clima" } } }),
    bank("U13.L13.a16", "ropa-chamarra", "The forecast says *Hace frío*. What do you take?", ["la playera", "la chamarra", "las sandalias"], 1, "When it's cold, *la chamarra* (jacket, in Mexico)."),
    read("U13.L13.a03", CARD.clima, "Where does it rain today?", FORECAST, ["ciudad de mexico|mexico city|cdmx|capital"], "In Mexico City, in the afternoon.", "*Ciudad de México… en la tarde llueve.*", { not: "monterrey|merida" }),
    read("U13.L13.a04", CARD.clima, "What's the temperature in Monterrey?", FORECAST, ["37|treinta y siete|thirty.seven"], "37 degrees.", "*Monterrey: hace mucho calor y sol. 37 grados.*"),
    read("U13.L13.a05", CARD.paraguas, "You're going to Mexico City. What do you take, and why?", FORECAST, ["paraguas|umbrella|sombrilla", "llueve|lluvia|rain"], "An umbrella, because it rains in the afternoon.", "*En la tarde llueve… Lleve paraguas.*"),
    check("U13.L13.a06", "G28", "*Una tableta cada 8 horas* means…", ["every 8 hours: three times a day", "8 times a day"], 0, "24 hours ÷ 8 = 3 times a day.", { wrong: { 1: { feedback: "*Cada 8 horas* = every 8 hours: 3 times a day.", tag: "cada-horas" } } }),
    read("U13.L13.a07", CARD.dolorDeCabeza, "The box. What is it for?", BOX, ["cabeza|head", "fiebre|fever|temperature"], "Headache and fever.", "*Para el dolor de cabeza y la fiebre.*"),
    read("U13.L13.a08", "G28", "How many tablets a day, at most?", BOX, ["(^|\\D)3(\\D|$)|tres|three"], "Three.", "*No tome más de 3 tabletas al día.*", { not: "(^|\\D)(8|10)(\\D|$)|ocho|eight|diez|ten" }),
    read("U13.L13.a09", "G25", "You take the first at 7 in the morning. At what time do you take the second?", BOX, ["(^|\\D)(3|15)(\\D|$)|tres|three"], "At 3 in the afternoon.", "7 + 8 = 15: *a las tres de la tarde*."),
    meaning("U13.L13.a10", "No se deje al alcance de los niños.", "G28", ["Keep out of reach of children.", "keep out of the reach of children", "keep away from children", "keep out of children's reach"], "*No se deje al alcance de los niños* = keep out of reach of children.", {
      prompt: "*Escribe* what this line on the box means, in English.",
      pattern: "^(?=.*(child|kid))(?=.*(reach|away|out of)).{1,80}$",
    }),
    pick("U13.L13.a11", "G28", "*Tome una tableta* means…", ["Take a tablet.", "Take a tablet home."], 0, "*Tome* = take (a command, like *siga*).", { wrong: { 1: { feedback: "*Tome* is «take»: nothing about home.", tag: "tome" } } }),
    read("U13.L13.a12", "G28", "Another box. How many tablets a day, at most?", BOX2, ["(^|\\D)4(\\D|$)|cuatro|four"], "Four.", "*No tome más de 4 tabletas al día.*", { not: "(^|\\D)6(\\D|$)|seis|six" }),
    read("U13.L13.a13", "G25", "You take one at 7 a.m. When can you take the next one?", BOX2, ["(^|\\D)(1|13)(\\D|$)|la una|one p|one in the|1 p"], "At 1 p.m.", "7 + 6 = 13: *a la una de la tarde*."),
    read(
      "U13.L13.a14",
      CARD.chamarra,
      "A weekend in Mérida. What do you take, and why? Use words from the forecast.",
      MERIDA,
      ["paraguas|umbrella|sombrilla|playera|shorts|t.shirt|ligera|light|sandal|fresc|cool|summer|gorra|hat|sunscreen|bloqueador", "calor|hot|heat|llueve|lluvia|rain|sol|sun|35"],
      "Light clothes for the heat, and an umbrella because it rains on Sunday.",
      "*Hace mucho calor y sol… el domingo llueve en la tarde*: light clothes and an umbrella. You'll name clothes yourself in Unit 14.",
    ),
    wrapup("U13.L13.a15", ["*hace calor / frío / sol, llueve, está nublado*.", "*tome, no tome*; *cada 8 horas* = 3 times a day."], ["Next: the Unit 13 check."]),
  ],
};

// ---------------------------------------------------------------------------
// U13.L14 — the check: new situations only.

const SHOP: Block = {
  kind: "dialogue",
  lines: [
    { who: "Cliente", es: "Buenas, ¿me da un litro de leche, un pan de caja y unas galletas?" },
    { who: "Tendero", es: "Sí. ¿Algo más?" },
    { who: "Cliente", es: "No, es todo. ¿Cuánto es?" },
    { who: "Tendero", es: "Son ciento sesenta y siete." },
  ],
};
const LIBRARY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Biblioteca", es: "¿Su nombre completo?" },
    { who: "Joven", es: "Daniel Ramírez Soto." },
    { who: "Biblioteca", es: "¿Su celular?" },
    { who: "Joven", es: "Treinta y tres, veintiuno, sesenta, cuarenta y cuatro, diecisiete." },
    { who: "Biblioteca", es: "¿Y su correo?" },
    { who: "Joven", es: "dani, punto, ramirez, arroba, correo, punto, com." },
  ],
};
const MARIANA: Block = {
  kind: "dialogue",
  lines: [{ who: "Mariana (mensaje de voz)", es: "Hola, soy Mariana. Para llegar a mi casa: sales del metro y das vuelta a la derecha. Sigues derecho tres cuadras. En la esquina del mercado das vuelta a la izquierda. Mi casa es la azul, enfrente del parque." }],
};
const NOTICE: Block = {
  kind: "sign",
  style: "street",
  lines: ["AVISO A LOS VECINOS", "Corte de agua el martes 8, de 9:00 a 15:00 hrs.", "Favor de guardar agua desde el lunes.", "Atentamente, la Administración"],
  caption: "A notice in the building.",
};
const ECONOMICA: Block = {
  kind: "sign",
  style: "menu",
  lines: ["Cocina Económica Los Arcos · Comida corrida $90", "Sopa: de lentejas o de fideo · Arroz", "Guisados: enchiladas verdes o pollo con verduras", "Agua del día: horchata"],
  caption: "A fonda you don't know.",
};
const NEW_ORDER: Block = {
  kind: "dialogue",
  lines: [
    { who: "Mesera", es: "¿Qué va a querer, joven?" },
    { who: "Cliente", es: "Una comida corrida. De sopa, lentejas." },
    { who: "Mesera", es: "¿Y de guisado?" },
    { who: "Cliente", es: "Enchiladas verdes, por favor." },
    { who: "Mesera", es: "¿Y de tomar?" },
    { who: "Cliente", es: "Un agua de horchata." },
  ],
};

const L14: Lesson = {
  id: "U13.L14",
  slug: "u13-l14",
  title: "Comprobación de la Unidad 13",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, with new situations, that you can understand everyday Spanish: a purchase, a form, directions, a notice, a menu and an order.",
  version: "1",
  after: ["U13.L13"],
  spacedDays: 1,
  activities: [
    {
      id: "U13.L14.a01",
      kind: "explain",
      step: 1,
      title: "Un día de trámites",
      concepts: ["G21", "F42", "G28", "G25"],
      blocks: [
        { kind: "text", text: "New situations, nothing new to learn. Answer in English or Spanish, except data (numbers, dates, names, emails): write those exactly. No hints here: this check is one piece of evidence, and nothing gets locked." },
        { kind: "note", text: READING_NOTE },
      ],
    },
    read("U13.L14.a02", CARD.total, "At the corner shop. What does the customer buy? Three things.", SHOP, ["leche|milk", "pan|bread", "galleta|cookie|biscuit"], "Milk, sliced bread and biscuits.", "*Un litro de leche, un pan de caja y unas galletas.*"),
    data("U13.L14.a03", "G21", "How much does he pay?", "ciento sesenta y siete", ["167"], "*ciento sesenta y siete*: 167.", {
      scene: SHOP,
      pattern: "^\\D*167\\D*$",
      wrong: [{ answer: "177", ...sesentaSetenta("*sesenta* is 60: 167.") }],
    }),
    read("U13.L14.a04", "F42", "At the library. What is his *apellido paterno*?", LIBRARY, ["ramirez"], "Ramírez.", "*Daniel Ramírez Soto*: first surname, the father's: *Ramírez*.", {
      not: "soto",
      wrong: [{ answer: "Soto", feedback: "*Soto* is the second surname (*materno*). The first: *Ramírez*.", tag: "apellido-orden" }],
    }),
    data("U13.L14.a05", "F42", "His cell phone.", "treinta y tres, veintiuno, sesenta, cuarenta y cuatro, diecisiete", ["33 21 60 44 17"], "*33 21 60 44 17*.", {
      scene: LIBRARY,
      pattern: "^\\D*33\\D?21\\D?60\\D?44\\D?17\\D*$",
      wrong: [{ answer: "33 21 70 44 17", ...sesentaSetenta("*sesenta* is 60.") }],
    }),
    write("U13.L14.a06", CARD.arroba, "His email: *dani, punto, ramirez, arroba, correo, punto, com*. *Escribe* it.", ["dani.ramirez@correo.com"], "*dani.ramirez@correo.com*.", {
      scene: LIBRARY,
      skill: "Le",
      direction: "productiva",
      wrong: [
        { answer: "dani.ramírez@correo.com", feedback: "Emails never take accent marks: *ramirez*.", tag: "correo-tilde" },
        { answer: "dani_ramirez@correo.com", feedback: "*punto* is a dot: *dani.ramirez*.", tag: "correo-simbolo" },
      ],
      listen: { text: "dani, punto, ramirez, arroba, correo, punto, com", prompt: "*Escucha* the email. *Escribe* it.", note: "An email address dictated piece by piece." },
      placeholder: "…@…",
    }),
    read("U13.L14.a07", CARD.izquierda, "Mariana's voice message. At the market corner, which way do you turn?", MARIANA, ["izquierd|left"], "Left.", "*En la esquina del mercado das vuelta a la izquierda.*", {
      not: "derech|right",
      wrong: [{ answer: "right", ...derechoDerecha("At the metro you turn right; at the market, *a la izquierda*.") }],
    }),
    read("U13.L14.a08", "G22", "Which house is hers, and what's in front of it?", MARIANA, ["azul|blue|parque|park"], "The blue one, in front of the park.", "*Mi casa es la azul, enfrente del parque.*", { not: "mercado|market" }),
    read("U13.L14.a09", "G122", "A notice. What is it about?", NOTICE, ["agua|water", "corte|cut|no water|sin agua|off|without|outage"], "The water will be cut off.", "*Corte de agua*: there won't be water for a few hours."),
    read("U13.L14.a10", "G25", "Which day, and from what time to what time?", NOTICE, ["martes|tuesday", "9|nueve|nine", "15|3|tres|three"], "Tuesday the 8th, from 9 to 3.", "*El martes 8, de 9:00 a 15:00 hrs.* 15:00 is three in the afternoon."),
    read("U13.L14.a11", CARD.guisado, "A new menu. What is there as *guisado*, and how much is the *comida corrida*?", ECONOMICA, ["enchilada|pollo|chicken", "90|noventa|ninety"], "Enchiladas verdes or chicken with vegetables; $90.", "*Guisados: enchiladas verdes o pollo con verduras · Comida corrida $90.*"),
    read("U13.L14.a12", CARD.comidaCorrida, "A customer orders. Write his whole order: soup, main dish and drink.", NEW_ORDER, ["lenteja|lentil", "enchilada", "horchata"], "Lentil soup, enchiladas verdes and an horchata.", "*De sopa, lentejas… Enchiladas verdes… Un agua de horchata.*"),
    price("U13.L14.a13", "$590", ["quinientos noventa"], CARD.quinientos, "*quinientos noventa*.", {
      wrong: [{ answer: "cincocientos noventa", ...centena("500 is *quinientos*.") }],
    }),
    date("U13.L14.a14", "08/03", ["8", "ocho"], "marzo", CARD.marzo, "*el 8 de marzo*: day first.", {
      wrong: [{ answer: "el 3 de agosto", ...monthDay("Day first in Mexico: *08/03* = *el 8 de marzo*.") }],
    }),
    wrapup("U13.L14.a15", ["You understood a purchase, a form, directions, a notice, a menu and an order.", "Each answer is one piece of evidence: what you understand comes back in new situations."], ["Next: Unit 14, speaking and writing in the same situations."]),
  ],
};

export const UNIT_13: Unit = {
  id: "U13",
  slug: "u13",
  number: 13,
  level: "a1",
  course: "A1.2",
  title: "Comprensión auditiva y lectura cotidiana",
  english: "Understanding everyday Spanish",
  purpose:
    "Understand the Spanish of daily life in Mexico: people introducing themselves, forms, dates and timetables, a routine, a fonda, prices, the market, directions, ads, a group chat, a forecast and a medicine box. Answer in English or Spanish; write data exactly.",
  note: "Dialogues and voice messages are read here as transcripts; once their recordings are reviewed you'll hear them first, and prices, dates and emails become dictation. The medicine boxes are teaching texts, not medical advice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14],
};
