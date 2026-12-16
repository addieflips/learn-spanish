// Unit 5 — Lectura y escritura de palabras sencillas (Course PA.1, Pre-A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §2, Unidad 5 (U05.L01–L09).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Audio: dictations are shown with the pronunciation guide and recorded as TS,
// never DI, as in Units 2 and 4. Reading aloud (LV) is practice until the
// voice check exists (M6), so it's suggested in the explanations but never
// asked for as an answer. U05.L09 is the cumulative check of course PA.1.
import { beforeAccents } from "../answers";
import { aloud, bank, check, fromGuide, meaning, tiles } from "../build";
import type { ChoiceActivity, Lesson, TypeActivity, Unit } from "../types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_05_CONTENT_KEY = "sobremesa-lesson-content-u05";

const CARD = {
  luna: "basico-naturaleza-y-clima-luna",
  cama: "ciudad-cama",
  mano: "cuerpo-mano",
  pelo: "cuerpo-pelo",
  foto: "v-foto",
  plato: "basico-cocina-y-utensilios-plato",
  chocolate: "basico-comida-chocolate",
  fruta: "basico-comida-fruta",
  libro: "basico-escuela-libro",
  grande: "descripciones-grande",
  flor: "naturaleza-flor",
  tres: "tiempo-tres",
  perro: "animales-perro",
  cuchara: "basico-cocina-y-utensilios-cuchara",
  telefono: "basico-la-casa-telefono",
  queso: "comida-queso",
  guitarra: "extra-tiempo-libre-deportes-y-cultura-guitarra",
  platano: "mercado-platano",
  camion: "viaje-camion",
  taza: "basico-cocina-y-utensilios-taza",
  vaso: "basico-cocina-y-utensilios-vaso",
  sopa: "basico-comida-sopa",
  uva: "basico-comida-uva",
  llave: "ciudad-llave",
  verde: "colores-verde",
  gente: "gente-gente",
  hermano: "gente-hermano",
  hijo: "gente-hijo",
  jugo: "mercado-jugo",
  zapatos: "ropa-zapatos",
  hola: "saludos-hola",
  hoy: "tiempo-hoy",
  calle: "viaje-calle",
  comoSeEscribe: "local-frases-para-aprender-como-se-escribe",
  comoTeLlamas: "saludos-como-te-llamas",
  mande: "saludos-mande",
  bano: "ciudad-bano",
  entrada: "v-entrada",
  salida: "viaje-salida",
  abierto: "basico-adjetivos-2-abierto",
  cerrado: "basico-adjetivos-2-cerrado",
  caballero: "extra-personas-y-sociedad-caballero",
  dama: "extra-personas-y-sociedad-dama",
  empujeJale: "local-en-la-calle-empuje-jale",
  sanitarios: "local-en-la-calle-sanitarios",
  prohibidoFumar: "v-prohibido-fumar",
  dondeEsta: "viaje-donde-esta",
  masDespacio: "basico-frases-salvavidas-mas-despacio-por-favor",
  buenasTardes: "saludos-buenas-tardes",
  porFavor: "saludos-por-favor",
  hay: "verbos-hay",
  buenosDias: "saludos-buenos-dias",
} as const;

export const UNIT_05_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Builders

const divisions = (division: string) => {
  const parts = division.split("-");
  return [parts.join("-"), parts.join(" "), parts.join("·"), parts.join(" - ")];
};

/** The word in syllables with the strong one in capitals (TS, F22). */
function strong(id: string, word: string, marked: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  const plain = marked.normalize("NFD").replace(/[́]/g, "").normalize("NFC");
  const forms = new Set<string>();
  for (const m of [marked, plain]) for (const d of divisions(m)) forms.add(d);
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: "F22",
    direction: "productiva",
    skill: "Es",
    prompt: "*Escribe* the word in syllables, with the strong syllable in CAPITALS.",
    cue: word,
    answers: [...forms],
    caseSensitive: true,
    placeholder: "to-MA-te",
    explanation,
    ...extra,
  };
}

/** Divide a written word into syllables (TS, F20). */
function divide(id: string, word: string, division: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: "F20",
    direction: "productiva",
    skill: "Es",
    prompt: "*Escribe* the word divided into syllables, with hyphens.",
    cue: word,
    answers: divisions(division),
    placeholder: "sí-la-bas",
    explanation,
    ...extra,
  };
}

/** Write what a sign means, in English (TM, receptive) — evidence for the word's card. */
function sign(id: string, text: string, card: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TM",
    concept: card,
    direction: "receptiva",
    skill: "Le",
    prompt: "What does this sign mean? *Escribe* it in English.",
    scene: { kind: "sign", style: "street", lines: [text], caption: "A sign in the plaza." },
    answers,
    placeholder: "in English",
    explanation,
    ...extra,
  };
}

/** Which word do you look for? Written in Spanish from the situation (TS, productive). */
function lookFor(id: string, card: string, situation: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: card,
    direction: "productiva",
    skill: "Es",
    prompt: `${situation} *Escribe* the Spanish word you look for on the signs.`,
    answers,
    placeholder: "in Spanish",
    explanation,
    ...extra,
  };
}

/** Type a word or phrase described in words (TS, F27): the marks are the objective. */
function typeIt(id: string, cue: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: "F27",
    direction: "productiva",
    skill: "Es",
    prompt: "*Escribe* it with your own keyboard, every mark included.",
    cue,
    answers,
    caseSensitive: true,
    keepPunctuation: true,
    placeholder: "type it",
    explanation,
    ...extra,
  };
}

function pick(id: string, concept: string, prompt: string, options: string[], answer: number, explanation: string, extra: Partial<ChoiceActivity> = {}): ChoiceActivity {
  return { id, kind: "choice", step: 3, activityType: "OM", concept, direction: "receptiva", skill: "Le", prompt, options, answer, explanation, ...extra };
}

/**
 * ¿Dónde está el baño?, alone or after a greeting, with or without the mark
 * on dónde (taught in Unit 11). After a comma the question starts small.
 */
function whereIs(thing: "el baño" | "la salida"): string[] {
  const out: string[] = [];
  for (const d of ["Dónde", "Donde"]) {
    const q = `¿${d} está ${thing}?`;
    const small = `¿${d.toLowerCase()} está ${thing}?`;
    out.push(q, `Hola, buenas tardes. ${q}`, `Buenas tardes. ${q}`, `Hola. ${q}`, `¡Hola! ${q}`, `Disculpe, ${small}`, `Perdón, ${small}`, `Buenas tardes, ${small}`, `Hola, buenas tardes, ${small}`);
  }
  return out;
}

// ---------------------------------------------------------------------------

const L01: Lesson = {
  id: "U05.L01",
  slug: "u05-l01",
  title: "De sílabas a palabras",
  profile: "SL",
  minutes: "6–8",
  objective: "Read and write new words of two and three syllables by putting known syllables together, with the stress in the right place.",
  version: "1",
  after: ["U04.L06"],
  activities: [
    {
      id: "U05.L01.a01",
      kind: "explain",
      step: 1,
      title: "Syllable by syllable",
      concepts: ["F20", "F22", CARD.luna, CARD.mano, CARD.pelo, CARD.foto, CARD.cama],
      blocks: [
        {
          kind: "text",
          text: "Spanish is read syllable by syllable. If you can read *ca* and *sa*, you can read *casa*, and thousands of words you've never seen. Read every vowel fully, then put the stress where the rule says.",
        },
        {
          kind: "examples",
          items: [
            { es: "ca + sa = casa · ga + to = gato · to + ma + te = tomate", en: "known pieces, new words" },
            { es: "casa → cama → cara → caro → carro", en: "change one piece, get another word" },
            { es: "luna · mano · pelo · foto · cama", en: "moon · hand · hair · photo · bed" },
          ],
        },
        {
          kind: "note",
          text: "Some Spanish words are spelled like English words but read with Spanish rules and mean something else: *pie* «PYEH» is foot, *once* «OHN-seh» is eleven, *come* «KOH-meh» is eats. Read them out loud, the Spanish way.",
        },
      ],
    },
    pick("U05.L01.a02", "F22", "How is *tomate* read?", ["«toh-MAH-teh»", "«TOH-mah-teh»", "«toh-MAYT»"], 0, "Ends in a vowel, no mark: second-to-last, and every vowel is said. *to-MA-te*.", {
      wrong: {
        1: { feedback: "No mark, ends in a vowel: the strong syllable is the second-to-last. *to-MA-te*.", tag: "tonica" },
        2: { feedback: "Every vowel is said in Spanish, including the final *e*.", tag: "e-final" },
      },
    }),
    pick("U05.L01.a03", "F01", "The Spanish word *pie* (foot) is read…", ["«PYEH», one syllable", "«pie», like English"], 0, "*pie* is «PYEH»: Spanish letters, Spanish sounds.", {
      wrong: { 1: { feedback: "Spanish words are read the Spanish way: *ie* is «yeh». «PYEH».", tag: "lectura-inglesa" } },
    }),
    tiles("U05.L01.a13", "F20", "Build the word for *moon* from the syllable tiles.", ["lu", "na"], "*lu-na*: two open syllables, *LU-na*."),
    tiles("U05.L01.a14", "F20", "Now build the word for *bed*.", ["ca", "ma"], "*ca-ma*: two open syllables, *CA-ma*."),
    fromGuide("U05.L01.a04", "LAH-tah", "lata", "F01", "*la-ta* (can, tin).", { concept: "F20" }),
    fromGuide("U05.L01.a05", "NOO-doh", "nudo", "F01", "*nu-do* (knot).", { concept: "F20" }),
    fromGuide("U05.L01.a06", "TEH-lah", "tela", "F01", "*te-la* (cloth).", { concept: "F20", wrong: [{ answer: "tila", feedback: "«eh» is *e*: *tela*.", tag: "vocal-e-i" }] }),
    fromGuide("U05.L01.a07", "MOH-toh", "moto", "F01", "*mo-to* (motorbike).", { concept: "F20" }),
    strong("U05.L01.a08", "pelota", "pe-LO-ta", "No mark, ends in a vowel: *pe-LO-ta*.", { step: 6 }),
    strong("U05.L01.a09", "cometa", "co-ME-ta", "No mark, ends in a vowel: *co-ME-ta* (kite, comet).", { step: 6 }),
    strong("U05.L01.a10", "sartén", "sar-TÉN", "The mark shows it: *sar-TÉN* (frying pan).", { step: 6 }),
    {
      id: "U05.L01.a11",
      kind: "type",
      step: 6,
      activityType: "TM",
      concept: "comida-queso",
      direction: "receptiva",
      skill: "Le",
      prompt: "Lupe's shopping list is on the fridge. Read it. *Escribe* in English the item that comes from a cow and is yellow or white.",
      scene: { kind: "sign", style: "menu", lines: ["pan", "leche", "uvas", "queso", "jitomate"], caption: "Lupe's shopping list, in pencil." },
      answers: ["cheese", "the cheese"],
      wrong: [{ answer: "milk", feedback: "*leche* is milk. The yellow or white one is *queso*: cheese.", tag: "significado" }],
      placeholder: "in English",
      explanation: "*queso* is cheese. (*leche*: milk; *pan*: bread; *uvas*: grapes; *jitomate*: tomato.)",
    },
    aloud("U05.L01.a15", "F22", "Put the syllables together and read the new words out loud, with the stress in place.", "tomate, pelota, camino, sábado", ["stress", "vowels"], "*to-MA-te, pe-LO-ta, ca-MI-no*: no mark, so second from the end. *SÁ-ba-do*: the mark."),
    {
      id: "U05.L01.a12",
      kind: "wrapup",
      step: 7,
      learned: ["Read syllable by syllable, every vowel in full, then put the stress where the rule says.", "Change one piece, get another word: *casa, cama, cara*."],
      comesBack: ["Next lesson: longer words and consonant pairs like *pl* and *tr*."],
    },
  ],
};

const L02: Lesson = {
  id: "U05.L02",
  slug: "u05-l02",
  title: "Palabras largas y grupos de consonantes",
  profile: "SL",
  minutes: "7–9",
  objective: "Read and write words with consonant pairs and words of four and five syllables, without adding vowels or splitting the pair.",
  version: "1",
  after: ["U05.L01"],
  activities: [
    {
      id: "U05.L02.a01",
      kind: "explain",
      step: 1,
      title: "Two consonants together",
      concepts: ["F25", CARD.plato, CARD.libro, CARD.fruta, CARD.flor, CARD.grande, CARD.tres],
      blocks: [
        {
          kind: "text",
          text: "Some syllables start with two consonants: *pl, bl, cl, gl, fl, pr, br, tr, dr, cr, gr, fr*. Say them together, with no vowel in between: *tres* is one syllable, not «te-res». They always stay in the same syllable: *li-bro*, *ma-dre*, *ha-blo*.",
        },
        {
          kind: "examples",
          items: [
            { es: "plato · flor · fruta · libro", en: "plate · flower · fruit · book" },
            { es: "tres · grande · crema", en: "three · big · cream" },
          ],
        },
        {
          kind: "text",
          text: "The *r* inside a pair is a single tap, never the trill: *tres*, *fruta*, *grande*. Long words: read them syllable by syllable, then the whole word with its stress: *com-pu-ta-do-ra* → *computadora*.",
        },
        { kind: "note", text: "*tl* goes together in Mexico too: *Ma-za-tlán*." },
      ],
    },
    check("U05.L02.a02", "F25", "How many syllables does *tres* have?", ["1", "2: «te-res»"], 0, "*tr* is said together: one syllable.", {
      wrong: { 1: { feedback: "Don't add a vowel between *t* and *r*: *tres* is one beat.", tag: "grupo-con-vocal" } },
    }),
    pick("U05.L02.a03", "F25", "Which word has a consonant pair: *pato* or *plato*?", ["pato", "plato"], 1, "*plato*: *pl* together. *pato* (duck) has none."),
    fromGuide("U05.L02.a04", "TREE-goh", "trigo", "F25", "*tri-go* (wheat): *tr* together.", {
      wrong: [{ answer: "terigo", feedback: "No vowel between *t* and *r*: *trigo*.", tag: "grupo-con-vocal" }],
    }),
    fromGuide("U05.L02.a05", "FREHN-teh", "frente", "F25", "*fren-te* (forehead, front).", {
      wrong: [{ answer: "fuente", feedback: "*fuente* is a fountain. «frehn» has *fr*: *frente*.", tag: "grupo" }],
    }),
    fromGuide("U05.L02.a06", "KREH-mah", "crema", "F25", "*cre-ma*: before *r*, the k sound is *c*.", {
      wrong: [{ answer: "qrema", feedback: "*qu* only goes before e and i. Before a consonant, *c*.", tag: "qu-c" }],
    }),
    fromGuide("U05.L02.a07", "LEH-trah", "letra", "F25", "*le-tra* (letter).", { step: 6 }),
    fromGuide("U05.L02.a08", "FLAH-koh", "flaco", "F25", "*fla-co* (thin, skinny).", { step: 6 }),
    divide("U05.L02.a09", "computadora", "com-pu-ta-do-ra", "*com-pu-ta-do-ra*: five syllables.", { wrong: [{ answer: "co-mpu-ta-do-ra", feedback: "*m-p* isn't a pair: they split. *com-pu*.", tag: "silaba-consonante" }] }),
    divide("U05.L02.a10", "bicicleta", "bi-ci-cle-ta", "*cl* stays together: *bi-ci-cle-ta*.", { concept: "F25", wrong: [{ answer: "bi-cic-le-ta", feedback: "*c + l* is a pair: it stays together. *bi-ci-cle-ta*.", tag: "silaba-grupo" }] }),
    divide("U05.L02.a11", "temprano", "tem-pra-no", "Three consonants: *pr* stays together, *m* goes back. *tem-pra-no*.", {
      concept: "F25",
      step: 6,
      prompt: "The bakery sign says *Abierto temprano* (open early). *Escribe* *temprano* divided into syllables.",
      scene: { kind: "sign", style: "cafe", lines: ["Panadería La Flor", "Pan dulce", "Abierto temprano"], caption: "The painted sign over a neighbourhood bakery." },
      wrong: [{ answer: "temp-ra-no", feedback: "*p + r* stays together: *tem-pra-no*.", tag: "silaba-grupo" }],
    }),
    meaning("U05.L02.a12", "libro", CARD.libro, ["book", "a book", "the book"], "*libro* is book."),
    aloud("U05.L02.a14", "F25", "Read them out loud without adding a vowel inside the pair: *tres*, not «teres».", "tres, plato, libro, problema", ["stress", "tap"], "*TRES, PLA-to, LI-bro, pro-BLE-ma*: *tr, pl, br, bl* stay together."),
    {
      id: "U05.L02.a13",
      kind: "wrapup",
      step: 7,
      learned: ["*pl, bl, cl, gl, fl, pr, br, tr, dr, cr, gr, fr* stay together, with no vowel in between.", "The *r* in a pair is a single tap."],
      comesBack: ["*plato, libro, fruta, tres* come back with meaning in Unit 6. Next: writing words you hear, when the spelling is predictable."],
    },
  ],
};

const L03: Lesson = {
  id: "U05.L03",
  slug: "u05-l03",
  title: "Escribir lo que oigo: lo predecible",
  profile: "SL",
  minutes: "7–9",
  objective: "Write new words whose spelling follows from the sound: c/qu, g/gu, r/rr and the accent mark.",
  version: "1",
  after: ["U04.L07", "U05.L01"],
  activities: [
    {
      id: "U05.L03.a01",
      kind: "explain",
      step: 1,
      title: "Four steps",
      concepts: ["F07", "F11", "F12", "F23", CARD.cuchara, CARD.telefono, CARD.camion, CARD.platano],
      blocks: [
        { kind: "text", text: "When Spanish spelling is predictable, you can write words you've never seen:" },
        {
          kind: "examples",
          items: [
            { es: "1 · cu-cha-ra", en: "hear the syllables" },
            { es: "2 · cu-CHA-ra", en: "find the strong one" },
            { es: "3 · c, not qu, before u", en: "choose the letters: ca/que/qui, ga/gue/gui, r/rr" },
            { es: "4 · llana in a vowel: no mark", en: "decide the accent mark" },
          ],
        },
        {
          kind: "text",
          text: "What isn't predictable stays out of this lesson: *b/v, s/c/z, y/ll, h*, and *g/j* before *e, i*. One pattern you can trust: the sound of *jugo* before *a, o, u* is always *j*: *jamón, ajo, juguete*.",
        },
      ],
    },
    {
      id: "U05.L03.a02",
      kind: "type",
      step: 4,
      activityType: "GU",
      concept: "F07",
      direction: "productiva",
      skill: "Es",
      prompt: "Copy the word, looking at it.",
      model: "paquete",
      cue: "paquete",
      answers: ["paquete"],
      placeholder: "copy it",
      explanation: "*pa-QUE-te* (package): *qu* before *e*.",
    },
    fromGuide("U05.L03.a03", "mah-NGEH-rah", "manguera", "F11", "*man-gue-ra* (hose): *gue* keeps the g of *gato* before *e*.", {
      wrong: [{ answer: "mangera", feedback: "*ge* sounds «heh». For the g of *gato* before e, write *gue*.", tag: "gu-g" }],
    }),
    fromGuide("U05.L03.a04", "MAH-kee-nah", "máquina", "F23", "*MÁ-qui-na* (machine): *qu* before *i*, and an esdrújula always has a mark.", {
      wrong: [
        { answer: "maquina", feedback: "Strong on the third-to-last: always a mark. *máquina*.", tag: "tilde-esdrujula" },
        { answer: "mákina", feedback: "*k* is only in a few borrowed words. Before *i*, write *qu*.", tag: "qu-c" },
      ],
    }),
    fromGuide("U05.L03.a05", "hoo-GEH-teh", "juguete", "F11", "*ju-gue-te* (toy): *j* before *u*, *gue* for the g sound before *e*.", {
      wrong: [{ answer: "jugete", feedback: "*ge* sounds «heh». For the g sound before e, write *gue*.", tag: "gu-g" }],
    }),
    fromGuide("U05.L03.a06", "PEH-rah", "pera", "F12", "One tap between vowels: one *r*. *pera* (pear).", {
      wrong: [{ answer: "perra", feedback: "One tap is one *r*. (*perra* is a female dog.)", tag: "r-rr" }],
    }),
    fromGuide("U05.L03.a07", "peh-KEH-nyoh", "pequeño", "F07", "*pe-que-ño* (small): *qu* before *e*, and *ñ*.", {
      wrong: [{ answer: "pequeno", feedback: "«nyoh» needs *ñ*.", tag: "ñ-omitida" }],
    }),
    fromGuide("U05.L03.a08", "kah-MEE-sah", "camisa", "F07", "*ca-MI-sa* (shirt): llana in a vowel, no mark. The *s* is one you've seen in this kind of word; in a new word, «s» could also be *c* or *z*.", {
      step: 6,
      prompt: "This word is said like this; its «s» is written *s*. *Escribe* it.",
      wrong: [{ answer: "camísa", feedback: "Second-to-last and ends in a vowel: the rule gives it, no mark.", tag: "tilde-llana" }],
    }),
    {
      id: "U05.L03.a09",
      kind: "type",
      step: 6,
      activityType: "TS",
      concept: "F23",
      direction: "productiva",
      skill: "Es",
      listen: { text: "cuchara, plátano, queso", prompt: "*Escucha* a friend's voice message with a shopping list. *Escribe* the three things, separated by commas.", note: "A friend reading a short shopping list, with a short pause between the three items." },
      prompt: "A friend sends a voice message with a shopping list. *Escribe* the three things, separated by commas.",
      cue: "koo-CHAH-rah · PLAH-tah-noh · KEH-soh",
      cueKind: "say",
      answers: ["cuchara, plátano, queso"],
      wrong: [{ answer: "cuchara, platano, queso", feedback: "*PLÁ-ta-no* is an esdrújula: always a mark.", tag: "tilde-esdrujula" }],
      placeholder: "word, word, word",
      explanation: "*cuchara* (spoon), *plátano* (banana), *queso* (cheese).",
    },
    {
      id: "U05.L03.a10",
      kind: "wrapup",
      step: 7,
      learned: ["Hear the syllables, find the strong one, choose the letters, decide the mark.", "*ja, jo, ju* are always *j*; *b/v, s/c/z, y/ll, h* aren't predictable."],
      comesBack: ["Next lesson: the spellings you learn word by word, and how to ask."],
    },
  ],
};

const L04: Lesson = {
  id: "U05.L04",
  slug: "u05-l04",
  title: "Mismo sonido, dos escrituras: aprender palabra por palabra",
  profile: "SL",
  minutes: "8–10",
  objective: "Know which sounds have more than one spelling, use strategies to learn each word's spelling, and ask when you aren't sure.",
  version: "1",
  after: ["U05.L03"],
  activities: [
    {
      id: "U05.L04.a01",
      kind: "explain",
      step: 1,
      title: "Five sounds with two spellings",
      concepts: ["F38", CARD.vaso, CARD.taza, CARD.verde, CARD.llave, CARD.calle, CARD.gente, CARD.hermano, CARD.hijo],
      blocks: [
        { kind: "text", text: "Five sounds can be written in two or more ways, and the sound alone won't tell you which:" },
        {
          kind: "examples",
          items: [
            { es: "b / v", en: "bueno, vaso, uva, verde" },
            { es: "s / c / z", en: "sopa, cena, zapato, taza (cup)" },
            { es: "y / ll", en: "yo, playa, llave, calle" },
            { es: "g / j before e, i", en: "gente, página, jitomate, mujer" },
            { es: "h", en: "hola, hoy, hermano (brother), hijo (son)" },
          ],
        },
        {
          kind: "text",
          text: "Native speakers learn these word by word too, and they ask when they aren't sure. In Mexico, where *s, c* and *z* sound the same, those are the spellings people doubt most.",
        },
      ],
    },
    {
      id: "U05.L04.a02",
      kind: "explain",
      step: 1,
      title: "How to learn them",
      concepts: ["F38"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "mirar · decir · tapar · escribir · comprobar", en: "look, say, cover, write, check" },
            { es: "vivir · vida · vivo · llave · llavero · zapato · zapatería", en: "families keep the letter" },
            { es: "La vaca ve la uva verde.", en: "a memorable picture: the cow sees the green grape (all v)" },
          ],
        },
        {
          kind: "note",
          text: "One pattern that holds: before *p* and *b* you write *m*, not *n*: *campo*, *también*. School «rules» for *b* and *v* have too many exceptions to help; learn the word.",
        },
        {
          kind: "dialogue",
          lines: [
            { who: "Recepción", es: "¿Vero se escribe con be grande?", en: "Is Vero spelled with a b?" },
            { who: "Vero", es: "No, con ve chica.", en: "No, with a v." },
          ],
        },
      ],
    },
    {
      id: "U05.L04.a03",
      kind: "type",
      step: 4,
      activityType: "GU",
      concept: "F38",
      direction: "productiva",
      skill: "Es",
      prompt: "Complete the family: *vivir* (to live), *vi__a* (life). *Escribe* the whole word.",
      answers: ["vida"],
      hint: "Families keep their letter: *viv-* has *v*.",
      wrong: [{ answer: "biba", feedback: "Families keep the letter: *vivir*, *vida*.", tag: "b-v" }],
      placeholder: "the word",
      explanation: "*vida*: the family *vivir, vida, vivo* keeps its *v*.",
    },
    pick("U05.L04.a04", "F38", "*ola* without *h* means wave. Hello is…", ["hola", "ola"], 0, "*hola* has a silent *h*; *ola* (wave) is another word.", {
      wrong: { 1: { feedback: "*ola* is a wave. Hello is *hola*, with a silent *h*.", tag: "h-omitida" } },
    }),
    fromGuide("U05.L04.a05", "YAH-beh", "llave", CARD.llave, "*llave* (key): *ll* and *v*, learned with the word.", {
      prompt: "A word you've studied. *Escribe* it: key.",
      wrong: [
        { answer: "yave", feedback: "Right sound! But *llave* is written with *ll* (and *v*).", tag: "y-ll" },
        { answer: "llabe", feedback: "Right sound! But *llave* is written with *v*.", tag: "b-v" },
      ],
    }),
    fromGuide("U05.L04.a06", "SAH-pah-tohs", "zapatos", CARD.zapatos, "*zapatos* (shoes): with *z*, learned with the word.", {
      prompt: "A word you've studied. *Escribe* it: shoes.",
      wrong: [{ answer: "sapatos", feedback: "Right sound! But *zapatos* is written with *z*.", tag: "s-z" }],
    }),
    fromGuide("U05.L04.a07", "TAH-sah", "taza", CARD.taza, "*taza* (cup): with *z*.", {
      prompt: "A word from this lesson. *Escribe* it: cup.",
      wrong: [{ answer: "tasa", feedback: "Right sound! But a cup is *taza*, with *z* (*tasa* is a rate).", tag: "s-z" }],
    }),
    fromGuide("U05.L04.a08", "EE-hoh", "hijo", CARD.hijo, "*hijo* (son): a silent *h*, and *j* before *o*.", {
      prompt: "A word from this lesson. *Escribe* it: son.",
      wrong: [{ answer: "ijo", feedback: "Right sound! But *hijo* starts with a silent *h*.", tag: "h-omitida" }],
    }),
    {
      id: "U05.L04.a09",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F38",
      direction: "productiva",
      skill: "Es",
      prompt: "Someone tells you their name is «BEH-roh» and you don't know if it's *b* or *v*. *Escribe* the question you ask.",
      answers: beforeAccents("¿Con be grande o con ve chica?", "¿Con be o con ve?", "¿Con be grande o ve chica?", "¿Con ve chica o con be grande?", "¿Se escribe con be grande o con ve chica?", "¿Cómo se escribe?", "¿Con be grande?", "¿Con ve chica?"),
      placeholder: "your question",
      explanation: "*¿Con be grande o con ve chica?* (or simply *¿Cómo se escribe?*)",
    },
    {
      id: "U05.L04.a10",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F38",
      direction: "productiva",
      skill: "Es",
      prompt: "You hear the surname «ehr-NAHN-dehs» and wonder if it starts with a silent *h*. *Escribe* the question you ask.",
      answers: beforeAccents("¿Con hache?", "¿Con hache o sin hache?", "¿Se escribe con hache?", "¿Lleva hache?", "¿Cómo se escribe?"),
      placeholder: "your question",
      explanation: "*¿Con hache?* (It does: *Hernández*.)",
    },
    {
      id: "U05.L04.a11",
      kind: "type",
      step: 6,
      activityType: "EC",
      concept: "F38",
      direction: "productiva",
      skill: "In",
      prompt: "A receptionist writes down your street, *Calle Vallarta*, and asks. *Escribe* your reply: clarify the letter.",
      scene: { kind: "dialogue", lines: [{ who: "Recepcionista", es: "¿Vallarta con be grande?" }] },
      answers: beforeAccents("No, con ve chica", "Con ve chica", "No, con ve chica, por favor", "No. Con ve chica", "No, con uve"),
      placeholder: "your reply",
      explanation: "*No, con ve chica.* (*Vallarta*: ve chica, a, doble ele, a, erre, te, a.)",
    },
    {
      id: "U05.L04.a12",
      kind: "wrapup",
      step: 7,
      learned: ["*b/v, s/c/z, y/ll, g/j* (before e, i) and *h* are learned word by word: look, say, cover, write, check.", "When you aren't sure, ask: *¿Con be grande o con ve chica?*, *¿Con hache?*"],
      comesBack: ["Every new word from now on: its spelling comes with it. Next lesson: typing á, ñ, ¿ and ¡."],
    },
  ],
};

const L05: Lesson = {
  id: "U05.L05",
  slug: "u05-l05",
  title: "Escribir en el teléfono y la computadora: á é í ó ú ü ¿ ¡",
  profile: "SL",
  minutes: "5–7",
  objective: "Type vowels with accent marks, ü, ñ, ¿ and ¡, small and capital, on your own device.",
  version: "1",
  after: ["U04.L09"],
  activities: [
    {
      id: "U05.L05.a01",
      kind: "explain",
      step: 1,
      title: "On your phone",
      concepts: ["F27", CARD.comoTeLlamas, CARD.mande],
      blocks: [
        {
          kind: "text",
          text: "Hold down a vowel and pick *á, é, í, ó, ú*. Hold down *u* for *ü*, *n* for *ñ*, *?* for *¿* and *!* for *¡*.",
        },
        {
          kind: "text",
          text: "Add Spanish to your keyboard languages so autocorrect suggests the marks, but check what it changes: it can swap words that differ only by a mark (*tu/tú*, *si/sí*, *esta/está*).",
        },
        { kind: "note", text: "Capitals keep their marks: *Álvaro*, *ÁNGEL*, *Ñ*." },
      ],
    },
    {
      id: "U05.L05.a02",
      kind: "explain",
      step: 1,
      title: "On a computer",
      concepts: ["F27"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Español (México)", en: "with a Latin American keyboard: the ´ key, then the vowel; ¿ and ¡ have their own keys" },
            { es: "Mac, English keyboard", en: "Option + e, then the vowel (á); Option + n, then n (ñ); Option + u, then u (ü); Option + Shift + ? (¿); Option + 1 (¡)" },
            { es: "Windows, English keyboard", en: "add the «US International» layout: ' then the vowel (á), ~ then n (ñ), \" then u (ü), Right Alt + ? (¿), Right Alt + 1 (¡)" },
          ],
        },
        { kind: "note", text: "The lesson's on-screen keys are there if you need them, but try your own keyboard here: you'll use it every day." },
      ],
    },
    {
      id: "U05.L05.a03",
      kind: "type",
      step: 4,
      activityType: "GU",
      concept: "F27",
      direction: "productiva",
      skill: "Es",
      prompt: "Copy it exactly, looking at it.",
      model: "¡Hola! ¿Cómo te llamas?",
      cue: "¡Hola! ¿Cómo te llamas?",
      answers: ["¡Hola! ¿Cómo te llamas?"],
      caseSensitive: true,
      keepPunctuation: true,
      placeholder: "copy it",
      explanation: "*¡Hola! ¿Cómo te llamas?*",
    },
    typeIt("U05.L05.a04", "café, with the mark on the e", ["café"], "*café*: ´ then e."),
    typeIt("U05.L05.a05", "pingüino, with the two dots on the u", ["pingüino"], "*pingüino*: the *ü* makes the u heard."),
    typeIt("U05.L05.a06", "the name Ángel, with a capital Á", ["Ángel"], "*Ángel*: capitals keep their marks.", {
      wrong: [{ answer: "Angel", feedback: "The capital keeps its mark: *Ángel*.", tag: "tilde-mayuscula" }],
    }),
    typeIt("U05.L05.a07", "the question «What is it?»: Qué es, with both signs", ["¿Qué es?"], "*¿Qué es?*"),
    typeIt("U05.L05.a08", "the word mañana", ["mañana"], "*mañana*, with *ñ*.", { step: 6 }),
    {
      id: "U05.L05.a09",
      kind: "type",
      step: 6,
      activityType: "EC",
      concept: "F27",
      direction: "productiva",
      skill: "In",
      prompt: "Write a first message to a language-exchange partner: say hello, give your name, and ask theirs, with every sign. (Start with *¡Hola! Me llamo…*)",
      answers: ["¡Hola! Me llamo Sam. ¿Cómo te llamas?"],
      caseSensitive: true,
      keepPunctuation: true,
      pattern: "^¡Hola! Me llamo [A-ZÁÉÍÓÚÑ][^.?!¿¡,]*(\\. ¿C|, ¿c)ómo te llamas\\?$",
      placeholder: "¡Hola! Me llamo…",
      explanation: "For example: *¡Hola! Me llamo Sam. ¿Cómo te llamas?*",
    },
    {
      id: "U05.L05.a10",
      kind: "wrapup",
      step: 7,
      learned: ["Phone: hold the key. Computer: a Spanish layout or the key combinations for yours.", "Check autocorrect on *tu/tú*, *si/sí*, *esta/está*."],
      comesBack: ["From now on you'll type with marks in every lesson. Next: place names of Mexico."],
    },
  ],
};

const L06: Lesson = {
  id: "U05.L06",
  slug: "u05-l06",
  title: "Leer nombres de lugares de México",
  profile: "SL",
  minutes: "6–8",
  objective: "Read ten common Mexican place names, with the stress rules and the special readings of x and tl.",
  version: "1",
  after: ["U02.L10", "U04.L07"],
  activities: [
    {
      id: "U05.L06.a01",
      kind: "explain",
      step: 1,
      title: "Ten places, the usual rules",
      concepts: ["F23", "F18", "F19"],
      blocks: [
        { kind: "text", text: "Most Mexican place names follow the usual rules, so they're good stress practice:" },
        {
          kind: "examples",
          items: [
            { es: "Guadalajara", en: "llana, no mark: gwah-dah-lah-HAH-rah" },
            { es: "Querétaro · Mérida", en: "esdrújulas: always a mark" },
            { es: "Michoacán · Mazatlán", en: "agudas in n: a mark" },
            { es: "Monterrey", en: "aguda with no mark: a final y counts as a consonant" },
            { es: "Chihuahua", en: "the h is silent and hua sounds «wah»: chee-WAH-wah" },
          ],
        },
        {
          kind: "text",
          text: "And the special ones from Unit 2: *Oaxaca* and *Xalapa* with the sound of *j* («wah-HAH-kah»; *Xalapa* is also written *Jalapa*), *Tlaxcala* with an «s» sound for the *x* («tlahs-KAH-lah»), *México* with a *j* sound.",
        },
        { kind: "note", text: "Mexico City is *la Ciudad de México*, often written *CDMX* and read «seh deh EH-meh EH-kees». In speech, the two vowels of *Oaxaca* and *Michoacán* are often said in one syllable." },
      ],
    },
    pick("U05.L06.a02", "F22", "*Monterrey* is said…", ["mohn-teh-RREY", "MOHN-teh-rrey"], 0, "Ends in *y* with no mark: aguda, *Mon-te-RREY*.", {
      wrong: { 1: { feedback: "A final *y* counts as a consonant: strong on the last. *Mon-te-RREY*.", tag: "tonica" } },
    }),
    pick("U05.L06.a03", "F14", "In *Chihuahua*, the *h*…", ["is silent: chee-WAH-wah", "sounds like English h"], 0, "*h* is silent; *hua* sounds «wah».", {
      wrong: { 1: { feedback: "Spanish *h* is silent: «chee-WAH-wah».", tag: "h-pronunciada" } },
    }),
    {
      id: "U05.L06.a04",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F23",
      direction: "productiva",
      skill: "Es",
      prompt: "Why does *Michoacán* have a mark? *Escribe* one word: aguda, llana or esdrújula.",
      cue: "Mi-choa-CÁN",
      answers: ["aguda", "last", "it's aguda", "aguda in n"],
      placeholder: "one word",
      explanation: "Aguda (strong on the last) ending in *n*: it takes a mark.",
    },
    {
      id: "U05.L06.a05",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F23",
      direction: "productiva",
      skill: "Es",
      prompt: "Why does *Guadalajara* have no mark? *Escribe* one word: aguda, llana or esdrújula.",
      cue: "Gua-da-la-JA-ra",
      answers: ["llana", "grave", "second-to-last", "it's llana"],
      placeholder: "one word",
      explanation: "Llana ending in a vowel: the rule gives it, no mark.",
    },
    fromGuide("U05.L06.a06", "keh-REH-tah-roh", "Querétaro", "F23", "*Querétaro*: *qu* before *e*, and an esdrújula takes a mark.", {
      prompt: "A place you've studied. *Escribe* it.",
      wrong: [{ answer: "Queretaro", feedback: "Esdrújula: always a mark. *Querétaro*.", tag: "tilde-esdrujula" }],
    }),
    fromGuide("U05.L06.a07", "mah-saht-LAHN", "Mazatlán", "F19", "*Mazatlán*: *tl* together, and an aguda in *n* with a mark.", {
      prompt: "A place you've studied. *Escribe* it.",
      wrong: [{ answer: "Mazatlan", feedback: "Aguda in *n*: it takes a mark. *Mazatlán*.", tag: "tilde-aguda" }],
    }),
    fromGuide("U05.L06.a08", "wah-HAH-kah", "Oaxaca", "F18", "*Oaxaca*: the *j* sound is written *x* in this name.", {
      prompt: "A place you've studied. *Escribe* it.",
      wrong: [{ answer: "Oajaca", feedback: "Right sound, but this name is written with *x*: *Oaxaca*.", tag: "x-mexico" }],
    }),
    {
      id: "U05.L06.a09",
      kind: "type",
      step: 6,
      activityType: "TS",
      concept: "F18",
      direction: "productiva",
      skill: "Es",
      listen: { text: "Tlaxcala", prompt: "*Escucha* the announcer at the bus terminal. *Escribe* the destination you look for on the board.", note: "A bus-station announcement of one destination." },
      prompt: "At the bus terminal the announcer calls «tlahs-KAH-lah». *Escribe* the destination you look for on the board.",
      scene: { kind: "sign", style: "street", lines: ["Puebla · Tlaxcala · Xalapa · Mérida"], caption: "The departures board at a bus terminal." },
      answers: ["Tlaxcala"],
      placeholder: "the place",
      explanation: "*Tlaxcala*: *tl* together, and here the *x* sounds «s».",
    },
    aloud("U05.L06.a11", "F22", "Read the places out loud, one at a time.", "Monterrey, Chihuahua, Oaxaca, Toluca", ["stress", "silentH"], "*Mon-te-RREY*, *Chi-HUA-hua* (the *h* is silent: «chee-WAH-wah»), *Oa-XA-ca* («wah-HAH-kah»), *To-LU-ca*."),
    {
      id: "U05.L06.a10",
      kind: "wrapup",
      step: 7,
      learned: ["Most place names follow the stress rules: *Guadalajara*, *Querétaro*, *Mazatlán*, *Monterrey*.", "The special ones are learned one by one: *Oaxaca*, *Xalapa*, *Tlaxcala*, *México*."],
      comesBack: ["More places come in Units 13 and 15. Next: words on signs."],
    },
  ],
};

const L07: Lesson = {
  id: "U05.L07",
  slug: "u05-l07",
  title: "Palabras en contexto: letreros",
  profile: "CO",
  minutes: "6–8",
  objective: "Understand the most common words on public signs and decide what to do.",
  version: "1",
  after: ["U05.L01"],
  activities: [
    {
      id: "U05.L07.a01",
      kind: "explain",
      step: 1,
      title: "Signs in the plaza",
      concepts: [CARD.entrada, CARD.salida, CARD.bano, CARD.abierto, CARD.cerrado, CARD.empujeJale, CARD.sanitarios, CARD.prohibidoFumar],
      blocks: [
        { kind: "text", text: "Signs use very few words, and the place tells you a lot: a door, an arrow, a picture. Read the word, look at where it is, and decide what to do." },
        {
          kind: "examples",
          items: [
            { es: "Entrada · Salida", en: "entrance · exit" },
            { es: "Abierto · Cerrado", en: "open · closed" },
            { es: "Empuje · Jale", en: "push · pull (on doors)" },
            { es: "Baños · Sanitarios", en: "toilets, restrooms" },
            { es: "Damas · Caballeros", en: "ladies · gentlemen (also Mujeres · Hombres)" },
            { es: "Prohibido fumar", en: "no smoking" },
          ],
        },
        {
          kind: "note",
          text: "*Jale* (from *jalar*, to pull) is what you'll see in Mexico; other countries write *Tire* or *Hale*. False friend: *salida* is the exit; *éxito* means success. *Baños* has an *-s* because there are several: plurals come in Unit 8.",
        },
      ],
    },
    pick("U05.L07.a02", CARD.empujeJale, "The café door says *Jale*. You…", ["pull", "push"], 0, "*Jale* is pull. *Empuje* is push.", {
      wrong: { 1: { feedback: "*Jale* doesn't look like anything in English: it means pull. Push is *Empuje*.", tag: "jale" } },
    }),
    pick("U05.L07.a03", CARD.salida, "You want to leave the building. You look for…", ["Salida", "Éxito", "Entrada"], 0, "*Salida* is the exit.", {
      wrong: { 1: { feedback: "*éxito* means success, a false friend. The exit is *Salida*.", tag: "falso-amigo" } },
    }),
    bank("U05.L07.a12", "local-en-la-calle-empuje-jale", "Inside the café, the door says *Jale* on your side. The sign on the outside says…", ["Salida", "Cerrado", "Empuje"], 2, "One side says *Jale* (pull), the other *Empuje* (push)."),
    sign("U05.L07.a04", "Cerrado", CARD.cerrado, ["closed", "it's closed", "it is closed", "shut"], "*Cerrado*: closed.", {
      scene: { kind: "sign", style: "street", lines: ["Farmacia", "Cerrado"], caption: "A card hanging on the pharmacy door." },
    }),
    sign("U05.L07.a05", "Abierto", CARD.abierto, ["open", "it's open", "it is open"], "*Abierto*: open.", {
      scene: { kind: "sign", style: "cafe", lines: ["Café La Esquina", "Abierto"], caption: "A wooden sign on the café door." },
    }),
    sign("U05.L07.a06", "Prohibido fumar", CARD.prohibidoFumar, ["no smoking", "smoking is prohibited", "smoking prohibited", "smoking forbidden", "don't smoke", "do not smoke"], "*Prohibido fumar*: no smoking."),
    sign("U05.L07.a07", "Sanitarios", CARD.sanitarios, ["toilets", "restrooms", "toilet", "restroom", "bathroom", "bathrooms", "washrooms", "loos"], "*Sanitarios* means toilets, like *Baños*.", { step: 6 }),
    lookFor("U05.L07.a08", CARD.bano, "You need the restroom.", ["baño", "baños", "sanitarios", "el baño", "los baños"], "*baño* (or *sanitarios*).", {
      wrong: [{ answer: "bano", feedback: "It needs *ñ*: *baño*.", tag: "ñ-omitida" }],
    }),
    lookFor("U05.L07.a09", CARD.salida, "You want to leave.", ["salida", "la salida"], "*salida*.", {
      wrong: [{ answer: "éxito", feedback: "*éxito* is success. The exit is *salida*.", tag: "falso-amigo" }],
    }),
    lookFor("U05.L07.a10", CARD.entrada, "You're outside the market and want to go in.", ["entrada", "la entrada"], "*entrada*.", { step: 6 }),
    {
      id: "U05.L07.a11",
      kind: "wrapup",
      step: 7,
      learned: ["*Entrada, Salida, Abierto, Cerrado, Empuje, Jale, Baños, Sanitarios, Prohibido fumar*.", "*Jale* is pull; *salida* is the exit, not *éxito*."],
      comesBack: ["Signs return in Unit 13. Next lesson: reading a short sentence, and asking where the restroom is."],
    },
  ],
};

const L08: Lesson = {
  id: "U05.L08",
  slug: "u05-l08",
  title: "Leer en voz alta una frase corta",
  profile: "SL",
  minutes: "6–8",
  objective: "Read a short question or statement as one piece, with the right melody, and write it with its signs.",
  version: "1",
  after: ["U04.L09", "U05.L07"],
  activities: [
    {
      id: "U05.L08.a01",
      kind: "explain",
      step: 1,
      title: "One piece, one melody",
      concepts: ["F28", "F29", CARD.dondeEsta, CARD.hay],
      blocks: [
        {
          kind: "text",
          text: "Read a sentence as one piece, not word by word. Words join: a final consonant links to the next vowel (*los otros* → «loh-SOH-trohs»), and vowels that meet across words are said in one breath.",
        },
        {
          kind: "examples",
          items: [
            { es: "¿Dónde está el baño?", en: "«DOHN-dehs-TAHEL-BAH-nyoh» · where's the restroom? ↘" },
            { es: "¿Hay baño?", en: "is there a restroom? ↗" },
            { es: "Está abierto.", en: "«ehs-tah-BYEHR-toh» · it's open ↘" },
            { es: "Es un taco.", en: "«eh-soon-TAH-koh» · it's a taco ↘" },
          ],
        },
        {
          kind: "text",
          text: "A yes/no question goes up at the end (↗). A question with a word like *dónde* usually goes down (↘), and so does a statement. Read each example out loud, as one piece.",
        },
        { kind: "note", text: "Learn *¿Dónde está…?* as a block for now: *está* comes from *estar*, in Unit 10." },
      ],
    },
    check("U05.L08.a02", "F28", "*¿Hay baño?* is a yes/no question. At the end, the melody…", ["goes up ↗", "goes down ↘"], 0, "Yes/no questions go up at the end."),
    check("U05.L08.a03", "F28", "*¿Dónde está el baño?* has a question word. At the end, the melody usually…", ["goes down ↘", "goes up ↗"], 0, "Questions with *dónde*, *cómo*, *qué* usually go down.", {
      wrong: { 1: { feedback: "Not a serious slip, but it sounds surprised. With *dónde*, the melody usually goes down.", tag: "entonacion" } },
    }),
    {
      id: "U05.L08.a04",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F26",
      direction: "productiva",
      skill: "Es",
      listen: { text: "¿Dónde está la salida?", prompt: "*Escucha*. *Escribe* the question with its signs and marks.", note: "A question with a question word: the melody falls at the end." },
      prompt: "*Escribe* this question with its signs and marks.",
      cue: "DOHN-deh ehs-TAH lah sah-LEE-dah",
      cueKind: "say",
      answers: ["¿Dónde está la salida?", "¿Donde está la salida?"],
      caseSensitive: true,
      keepPunctuation: true,
      wrong: [{ answer: "¿Dónde esta la salida?", feedback: "*es-TÁ*: aguda in a vowel, so a mark.", tag: "tilde-aguda" }],
      placeholder: "¿…?",
      explanation: "*¿Dónde está la salida?*",
    },
    {
      id: "U05.L08.a05",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F26",
      direction: "productiva",
      skill: "Es",
      listen: { text: "Está cerrado.", prompt: "*Escucha*. *Escribe* the statement with its capital, marks and full stop.", note: "A plain statement, falling at the end." },
      prompt: "*Escribe* this statement with its capital, marks and full stop.",
      cue: "ehs-TAH SEH-rrah-doh",
      cueKind: "say",
      answers: ["Está cerrado."],
      caseSensitive: true,
      keepPunctuation: true,
      wrong: [{ answer: "Esta cerrado.", feedback: "*es-TÁ*: aguda in a vowel, so a mark.", tag: "tilde-aguda" }],
      placeholder: "Capital… .",
      explanation: "*Está cerrado.*",
    },
    {
      id: "U05.L08.a06",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F26",
      direction: "productiva",
      skill: "Es",
      listen: { text: "¿Hay baño?", prompt: "*Escucha*. *Escribe* the question with its signs.", note: "A yes/no question: the melody rises at the end." },
      prompt: "*Escribe* this question with its signs.",
      cue: "eye BAH-nyoh",
      cueKind: "say",
      answers: ["¿Hay baño?"],
      caseSensitive: true,
      keepPunctuation: true,
      placeholder: "¿…?",
      explanation: "*¿Hay baño?* (*hay*: there is; the *h* is silent.)",
    },
    {
      id: "U05.L08.a07",
      kind: "type",
      step: 6,
      activityType: "TS",
      concept: CARD.dondeEsta,
      direction: "productiva",
      skill: "Es",
      prompt: "It's 4 p.m. in the plaza. You walk up to someone at the café. Greet them and ask where the restroom is. *Escribe* what you say.",
      answers: whereIs("el baño"),
      caseSensitive: true,
      keepPunctuation: true,
      wrong: [
        { answer: "Dónde está el baño?", feedback: "Open the question with *¿*.", tag: "signo-apertura" },
        { answer: "Buenos días. ¿Dónde está el baño?", feedback: "At 4 p.m. it's *buenas tardes*.", tag: "saludo-hora" },
      ],
      placeholder: "Hola, buenas tardes…",
      explanation: "*Hola, buenas tardes. ¿Dónde está el baño?* The answer might be *Allá, a la derecha* (over there, on the right), with a gesture.",
    },
    aloud("U05.L08.a09", "F28", "Read the two lines out loud as one piece each: the first goes up at the end, the second comes down.", "¿Hay baño? ¿Dónde está el baño?", ["melody", "linking"], "*¿Hay baño?* is yes/no: up at the end. *¿Dónde está el baño?* has a question word: usually down."),
    {
      id: "U05.L08.a08",
      kind: "wrapup",
      step: 7,
      learned: ["Read a sentence as one piece: words join.", "Yes/no questions go up; *dónde* questions and statements go down.", "*¿Dónde está el baño?*"],
      comesBack: ["*¿Dónde está…?* comes back with *estar* in Unit 10. Next: the check of the whole first course, after at least a day."],
    },
  ],
};

/**
 * Tarjeta 07 (currículo de pronunciación §4.2): the routine for reading a
 * word never seen before. Real Mexican words that don't appear earlier in
 * the course. Placed before the course check; new id, no existing id changes.
 */
const L10: Lesson = {
  id: "U05.L10",
  slug: "u05-l10",
  title: "Leer una palabra que nunca has visto",
  profile: "SL",
  minutes: "7–9",
  objective: "Read a word you've never seen by following four steps: look, split, place the strength, say it. Listen only afterwards.",
  version: "1",
  after: ["U05.L08"],
  activities: [
    {
      id: "U05.L10.a01",
      kind: "explain",
      step: 1,
      title: "Four steps for any new word",
      concepts: ["F04", "F20", "F21", "F22", "F45"],
      blocks: [
        {
          kind: "text",
          text: "Spanish spelling tells you how to read almost any word, even one you've never seen. Here is the routine, with *chapulín* (a grasshopper; roasted, they're a snack in Oaxaca).",
        },
        {
          kind: "examples",
          items: [
            { es: "1 · Mira: ch", en: "Look for letter teams first: ch, ll, rr, qu, gu, gü, and c or g before e, i" },
            { es: "2 · Corta: cha-pu-lín", en: "Split into syllables; decide if two vowels go together" },
            { es: "3 · La fuerza: cha-pu-LÍN", en: "A mark shows it. No mark? Ends in a vowel, n or s → second-to-last; anything else → last" },
            { es: "4 · Dila: «chah-poo-LEEN»", en: "Say the whole word. Only then, if there's a recording, listen and fix one thing" },
          ],
        },
        { kind: "note", text: "Don't wait for the audio: read first. Listening afterwards is for checking, not for reading for you." },
      ],
    },
    check("U05.L10.a02", "F04", "*quesadilla*: which letter teams do you find first?", ["*qu* and *ll*", "None: every letter is read on its own"], 0, "*qu* (silent *u*) and *ll*, one sound each: *que-sa-di-lla*.", {
      step: 3,
      wrong: { 1: { feedback: "Reading letter by letter gives «kwe…» and «l-l». Find the teams first: *qu* and *ll*.", tag: "lectura-inglesa" } },
    }),
    {
      id: "U05.L10.a03",
      kind: "syllables",
      step: 4,
      activityType: "GU",
      concept: "F20",
      direction: "productiva",
      skill: "Le",
      prompt: "Split *guajolote* (turkey, from Nahuatl) into syllables.",
      word: "guajolote",
      explanation: "*gua-jo-lo-te*: *gua* is one syllable (the *u* is said before *a*), then one consonant at a time.",
      modelAfter: "guajolote",
    },
    {
      id: "U05.L10.a04",
      kind: "syllables",
      step: 5,
      activityType: "TS",
      concept: "F22",
      direction: "productiva",
      skill: "Le",
      prompt: "*tianguis* (an open-air street market). Split it, then tap the strong syllable.",
      word: "tianguis",
      markStress: true,
      explanation: "*TIAN-guis*: *ia* stays together; *gui* has a silent *u*; ends in *s*, so second-to-last.",
      modelAfter: "tianguis",
    },
    {
      id: "U05.L10.a05",
      kind: "syllables",
      step: 5,
      activityType: "TS",
      concept: "F22",
      direction: "productiva",
      skill: "Le",
      prompt: "*jícara* (a bowl made from a gourd). Split it, then tap the strong syllable.",
      word: "jícara",
      markStress: true,
      explanation: "*JÍ-ca-ra*: the mark shows the strength, three from the end.",
      modelAfter: "jícara",
    },
    {
      id: "U05.L10.a06",
      kind: "syllables",
      step: 5,
      activityType: "TS",
      concept: "F21",
      direction: "productiva",
      skill: "Le",
      prompt: "*papelería* (a stationery shop). Split it into syllables.",
      word: "papelería",
      explanation: "*pa-pe-le-rí-a*: the mark on *í* keeps it apart from *a*.",
      modelAfter: "papelería",
    },
    strong("U05.L10.a07", "aguacate", "a-gua-CA-te", "*a-gua-CA-te*: *gua* is one syllable; ends in a vowel, no mark → second-to-last.", { modelAfter: "aguacate" }),
    {
      id: "U05.L10.a08",
      kind: "speak",
      step: 6,
      activityType: "LV",
      concept: "F22",
      direction: "productiva",
      skill: "Or",
      prompt: "Read them out loud, one at a time. Record yourself if you like: it stays on your device.",
      text: "tianguis, jícara, papelería, aguacate",
      criteria: ["stress", "vowels"],
      explanation: "*TIAN-guis, JÍ-ca-ra, pa-pe-le-RÍ-a, a-gua-CA-te*.",
      modelAfter: "tianguis, jícara, papelería, aguacate",
    },
    {
      id: "U05.L10.a09",
      kind: "wrapup",
      step: 7,
      learned: ["Look for teams, split, place the strength, say it: then listen.", "Spelling tells you how to read almost any Spanish word."],
      comesBack: ["Practise with more new words in Explore → Sonidos. Next: the check of the whole first course."],
    },
  ],
};

const L09: Lesson = {
  id: "U05.L09",
  slug: "u05-l09",
  title: "Comprobación del curso PA.1",
  profile: "CP",
  minutes: "12–15",
  objective: "Show, without help, what you can do with letters, sounds, stress and accent marks, reading and writing, on new words, names and situations.",
  version: "1",
  after: ["U05.L08"],
  spacedDays: 1,
  activities: [
    {
      id: "U05.L09.a01",
      kind: "explain",
      step: 1,
      title: "The check of Letras y sonidos",
      concepts: [],
      blocks: [
        {
          kind: "text",
          text: "Five short parts: letters, sounds, syllables and accent marks, reading, and writing with signs, then a short scene. No hints and no options. Some words aren't real, and they're marked: they check reading, not memory.",
        },
        {
          kind: "note",
          text: "The result tells you what to review, area by area. It isn't a pass or fail, and it doesn't decide anything on its own. You can stop halfway and come back: your place is saved.",
        },
      ],
    },
    {
      id: "U05.L09.a02",
      kind: "type",
      step: 5,
      activityType: "TM",
      concept: "F02",
      direction: "receptiva",
      skill: "Le",
      listen: { text: "ye, o, ele, a, ene, de, a", prompt: "1 · Letters. *Escucha*: someone spells their name with the Mexican letter names. *Escribe* the name.", note: "Spelling «Yolanda» letter by letter, with a short pause between letter names." },
      prompt: "1 · Letters. Someone spells their name with the Mexican letter names. *Escribe* the name.",
      cue: "ye, o, ele, a, ene, de, a",
      answers: ["Yolanda"],
      placeholder: "the name",
      explanation: "*Yolanda*.",
    },
    {
      id: "U05.L09.a03",
      kind: "type",
      step: 5,
      activityType: "TM",
      concept: "F02",
      direction: "receptiva",
      skill: "Le",
      listen: { text: "ge, i, ese, e, ele, a", prompt: "*Escucha*: someone spells another name. *Escribe* it.", note: "Spelling «Gisela» letter by letter, with a short pause between letter names." },
      prompt: "And this name.",
      cue: "ge, i, ese, e, ele, a",
      answers: ["Gisela"],
      placeholder: "the name",
      explanation: "*Gisela*: *ge* is g.",
      wrong: [{ answer: "Jisela", feedback: "*ge* is the letter g; *jota* is j.", tag: "nombre-letra-ingles" }],
    },
    fromGuide("U05.L09.a04", "FLEH-koh", "fleco", "F25", "2 · Sounds. *fle-co* (fringe): *fl* together, *c* before *o*.", {
      prompt: "2 · Sounds. This word is said like this. *Escribe* it.",
      wrong: [{ answer: "fleko", feedback: "*k* is only in a few borrowed words. Before *o*, write *c*.", tag: "qu-c" }],
    }),
    fromGuide("U05.L09.a05", "MWEH-kah", "mueca", "F21", "*mue-ca* (grimace): the diphthong *ue*, *c* before *a*."),
    fromGuide("U05.L09.a07", "FLEH-poh", "flepo", "F25", "*fle-po*. (Not a real word: it checks reading, not memory.)", {
      prompt: "This made-up word is said like this. *Escribe* it.",
    }),
    fromGuide("U05.L09.a08", "geh-RREH-roh", "guerrero", "F11", "*gue-rre-ro* (warrior): *gue* for the g sound before *e*, *rr* for the trill.", {
      wrong: [
        { answer: "gerrero", feedback: "*ge* sounds «heh». For the g sound before e, write *gue*.", tag: "gu-g" },
        { answer: "guerero", feedback: "The trill between vowels needs *rr*.", tag: "r-rr" },
      ],
    }),
    {
      id: "U05.L09.a09",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F20",
      direction: "productiva",
      skill: "Es",
      prompt: "3 · Syllables and accent marks. *Escribe* the word divided into syllables.",
      cue: "plumero",
      answers: ["plu-me-ro", "plu me ro", "plu·me·ro"],
      wrong: [{ answer: "p-lu-me-ro", feedback: "*pl* stays together.", tag: "silaba-grupo" }],
      placeholder: "sí-la-bas",
      explanation: "*plu-me-ro* (feather duster).",
    },
    strong("U05.L09.a10", "Colima", "Co-LI-ma", "No mark, ends in a vowel: *Co-LI-ma*, a state on the Pacific.", {
      answers: ["Co-LI-ma", "co-LI-ma", "Co LI ma", "co LI ma"],
    }),
    fromGuide("U05.L09.a11", "kah-RREH-tah", "carreta", "F23", "Llana in a vowel: no mark. *carreta* (cart).", {
      wrong: [{ answer: "carréta", feedback: "*ca-RRE-ta* is what the rule guesses: no mark.", tag: "tilde-mal-colocada" }],
    }),
    fromGuide("U05.L09.a12", "kah-lehn-DAH-ryoh", "calendario", "F23", "Llana in a vowel: no mark. *calendario*."),
    fromGuide("U05.L09.a13", "peh-ROO", "Perú", "F23", "Aguda in a vowel: *Perú*.", {
      wrong: [{ answer: "Peru", feedback: "Strong on the last, ends in a vowel: it takes a mark.", tag: "tilde-omitida" }],
    }),
    {
      id: "U05.L09.a14",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F24",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the missing word (you).",
      cue: "Yo, café. ¿Y ___?",
      answers: ["tú"],
      wrong: [{ answer: "tu", feedback: "«you» is *tú*; *tu* is «your».", tag: "diacritica" }],
      placeholder: "one word",
      explanation: "*¿Y tú?*",
    },
    sign("U05.L09.a15", "Salida de emergencia", CARD.salida, ["emergency exit", "the emergency exit", "exit", "fire exit"], "4 · Reading. *Salida de emergencia*: emergency exit.", {
      prompt: "4 · Reading. What does this sign mean? *Escribe* it in English.",
    }),
    {
      id: "U05.L09.a16",
      kind: "type",
      step: 6,
      activityType: "EC",
      concept: "P04",
      direction: "productiva",
      skill: "In",
      prompt: "5 · A scene. It's 10 a.m. at a ticket window. The clerk greets you and says something too fast. *Escribe* your reply: greet them back, then ask them to repeat.",
      scene: { kind: "dialogue", lines: [{ who: "Taquillera", es: "Buenos días. ¿Nombre y apellido, por favor?" }] },
      answers: (() => {
        const greet = ["Buenos días", "¡Buenos días!", "Hola, buenos días", "Buen día"];
        const ask = ["¿Mande?", "¿Cómo?", "Otra vez, por favor", "¿Otra vez, por favor?", "Más despacio, por favor", "¿Perdón?"];
        const out: string[] = [];
        for (const g of greet) {
          if (g.endsWith("!")) {
            for (const a of ask) out.push(`${g} ${a}`);
            continue;
          }
          for (const a of ask) {
            const small = a.charAt(0) === "¿" ? a.charAt(0) + a.charAt(1).toLowerCase() + a.slice(2) : a.toLowerCase();
            out.push(`${g}. ${a}`, `${g}, ${small}`, `${g} ${a}`);
          }
        }
        return out;
      })(),
      wrong: [{ answer: "Buenas tardes. ¿Mande?", feedback: "At 10 a.m. it's *buenos días*.", tag: "saludo-hora" }],
      placeholder: "your reply",
      explanation: "For example: *Buenos días. ¿Mande?*",
    },
    {
      id: "U05.L09.a17",
      kind: "wrapup",
      step: 7,
      learned: ["You've finished the first course, *Letras y sonidos*: letters, sounds, syllables, stress, accent marks, reading and writing new words."],
      comesBack: [
        "Anything that needs more practice comes back in review, area by area.",
        "Next is the second course, *Palabras y cómo funcionan*: everyday vocabulary, starting with Unit 6.",
      ],
    },
  ],
};

export const UNIT_05: Unit = {
  id: "U05",
  slug: "u05",
  number: 5,
  level: "pre-a1",
  course: "PA.1 · Letras y sonidos",
  title: "Lectura y escritura de palabras sencillas",
  english: "Reading and writing simple words",
  purpose:
    "Putting letters, sounds, syllables and accent marks together to read and write words you've never seen, typing Spanish marks, Mexican place names, signs, and your first full sentence. Ends with the check of the first course.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L10, L09],
};
