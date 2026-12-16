// Unit 7 — Categorías y estructura de las palabras (Course PA.2, Pre-A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §3, Unidad 7 (U07.L01–L11).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// "Pre-A1 grammar" (C05-M1): each lesson shows the idea with Unit 6 words
// first, then gives its name. Answers about a word's job accept the term
// (adjective, adjetivo) or a description (it describes). Evidence on the
// G concepts is recorded, but no grammar point of this unit is mastered in
// Pre-A1: it reaches mastery through use in A1 (Units 10–12). Vocabulary
// written here still counts for its words.
import { bank, check, meaning, noun, pick, say } from "../build";
import type { Lesson, OrderActivity, TypeActivity, Unit } from "../types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_07_CONTENT_KEY = "sobremesa-lesson-content-u07";

const CARD = {
  gato: "animales-gato",
  perro: "animales-perro",
  vaca: "animales-vaca",
  caballo: "animales-caballo",
  nina: "basico-familia-y-personas-nina",
  abuela: "basico-familia-y-personas-abuela",
  mesa: "ciudad-mesa",
  cocina: "ciudad-cocina",
  cama: "ciudad-cama",
  taza: "basico-cocina-y-utensilios-taza",
  vaso: "basico-cocina-y-utensilios-vaso",
  libro: "basico-escuela-libro",
  celular: "basico-la-casa-celular",
  mochila: "basico-escuela-mochila",
  pan: "comida-pan",
  leche: "mercado-leche",
  cafe: "comida-cafe",
  jugo: "mercado-jugo",
  agua: "comida-agua",
  tortilla: "basico-comida-tortilla",
  frijoles: "basico-comida-frijoles",
  negro: "colores-negro",
  blanco: "colores-blanco",
  rojo: "colores-rojo",
  azul: "colores-azul",
  verde: "colores-verde",
  cafeColor: "colores-cafe",
  comer: "verbos-accion-comer",
  leer: "basico-verbos-comunes-2-leer",
  dormir: "verbos-dormir",
  hablar: "verbos-accion-hablar",
  trabajar: "basico-verbos-comunes-2-trabajar",
  escribir: "basico-verbos-comunes-2-escribir",
  escuchar: "verbos-accion-escuchar",
  vivir: "basico-verbos-comunes-1-vivir",
  caminar: "verbos-accion-caminar",
  estudiar: "basico-verbos-comunes-2-estudiar",
  tomar: "basico-verbos-comunes-1-tomar",
  beber: "basico-verbos-comunes-3-beber",
  trabajo: "ciudad-trabajo",
  amor: "sentimientos-amor",
  ser: "verbos-ser",
  estar: "verbos-estar",
  grande: "descripciones-grande",
  chico: "basico-adjetivos-1-chico",
  bonito: "basico-adjetivos-1-bonito",
  uno: "tiempo-uno",
  yo: "preguntas-yo",
  tu: "preguntas-tu",
  usted: "preguntas-usted",
  elElla: "preguntas-el-ella",
  comoEstas: "saludos-como-estas",
  comoEsta: "basico-como-estas-como-esta",
  aqui: "viaje-aqui",
  alla: "basico-transporte-y-direcciones-alla",
  ahi: "basico-transporte-y-direcciones-ahi",
  hoy: "tiempo-hoy",
  manana: "tiempo-manana",
  bien: "basico-como-estas-bien",
  mal: "basico-como-estas-mal",
  muy: "palabras-muy",
  en: "palabras-en",
  de: "palabras-de",
  con: "palabras-con",
  a: "basico-preposiciones-a",
  para: "palabras-para",
  y: "basico-conectores-y-palabras-utiles-y",
  o: "palabras-o",
  pero: "palabras-pero",
  porFavor: "saludos-por-favor",
  hay: "verbos-hay",
} as const;

export const UNIT_07_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Builders

type Job = "noun" | "verb" | "adjective" | "article" | "pronoun" | "adverb" | "preposition" | "connector";

/** The grammar term or a plain description of the job both count (U07-o5). */
const JOB: Record<Job, { concept: string; pattern: string; term: string; does: string }> = {
  noun: { concept: "G106", pattern: "\\bnoun|sustantivo|\\bnames?\\b|naming|person|thing|animal|place", term: "a noun (*sustantivo*)", does: "it names something" },
  verb: { concept: "G107", pattern: "\\bverb|verbo|action|what happens|happening|what (someone|it|she|he) does|\\bdoes\\b", term: "a verb (*verbo*)", does: "it says what happens" },
  adjective: { concept: "G108", pattern: "adjecti|adjetivo|describ|what .* (is )?like|colou?r", term: "an adjective (*adjetivo*)", does: "it describes" },
  article: { concept: "G03", pattern: "article|art[ií]culo|before (the|a) (noun|name)|goes with (the|a) (noun|name)|^the$|means the", term: "an article (*artículo*)", does: "it goes before a noun" },
  pronoun: { concept: "G109", pattern: "pronoun|pronombre|replac|stands? (in )?for|instead of", term: "a pronoun (*pronombre*)", does: "it stands in for a noun" },
  adverb: { concept: "G110", pattern: "adverb|adverbio|\\bwhen\\b|\\bwhere\\b|\\bhow\\b", term: "an adverb (*adverbio*)", does: "it says where, when, how or how much" },
  preposition: { concept: "G111", pattern: "preposi|links?|relat|connects? (a|the) noun", term: "a preposition (*preposición*)", does: "it links a noun to the rest" },
  connector: { concept: "G112", pattern: "connect|conector|conjunction|joins?|\\band\\b|\\bor\\b|\\bbut\\b|contrast", term: "a connector (*conector*)", does: "it joins words or ideas" },
};

/**
 * What job does a word do in this sentence? (TS conceptual, Pre-A1 grammar.)
 * Any wording that names the job, or the term, is right.
 */
function job(id: string, sentence: string, word: string, kind: Job, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  const j = JOB[kind];
  const others = (Object.keys(JOB) as Job[]).filter((k) => k !== kind);
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: j.concept,
    direction: "productiva",
    skill: "Le",
    prompt: `In *${sentence}*, what job does *${word}* do? Give the name, or say what it does.`,
    answers: [`${j.term.replace(/\*/g, "")}: ${j.does}`],
    pattern: `^(?!.*\\b(not|isn'?t|no)\\b).*(${j.pattern}).*$`,
    wrong: others.flatMap((k) => {
      const name = JOB[k].term.replace(/ \(.*\)$/, "");
      const feedback = `Not here: *${word}* is ${j.term}: ${j.does}.`;
      return [name, name.replace(/^an? /, "")].map((answer) => ({ answer, feedback, tag: "categoria" }));
    }),
    placeholder: "it names… / noun",
    explanation,
    ...extra,
  };
}

/** Write the word from a sentence that does a given job (TS conceptual). */
function find(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, prompt, answers, concept, explanation, { skill: "Le", placeholder: "la palabra", ...extra });
}

/** Put pieces in order (GU: guided, never counts). */
function build(id: string, concept: string, prompt: string, items: string[], explanation: string): OrderActivity {
  return { id, kind: "order", step: 4, activityType: "GU", concept, direction: "productiva", skill: "Es", prompt, items, explanation };
}

/** A guided phrase of one's own (OP, productive; Pre-A1 grammar). */
function own(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, prompt, answers, concept, explanation, { step: 6, activityType: "OP", placeholder: "tu frase", ...extra });
}

const wrapup = (id: string, learned: string[], comesBack: string[]) => ({ id, kind: "wrapup" as const, step: 7 as const, learned, comesBack });

// ---------------------------------------------------------------------------
// U07.L01

const L01: Lesson = {
  id: "U07.L01",
  slug: "u07-l01",
  title: "Las palabras hacen trabajos distintos",
  profile: "GR",
  minutes: "5–7",
  objective: "Notice that each word in a sentence does a job, and find the word that names, the one that describes and the one that says what happens.",
  version: "1",
  after: ["U06.L11"],
  activities: [
    {
      id: "U07.L01.a01",
      kind: "explain",
      step: 1,
      title: "El gato negro come.",
      concepts: ["G113", CARD.gato, CARD.negro, CARD.comer],
      blocks: [
        { kind: "examples", items: [{ es: "El gato negro come.", en: "the black cat eats" }] },
        {
          kind: "text",
          text: "Each word in this sentence has a job. *Gato* names an animal. *Negro* tells you what it looks like. *Come* tells you what's happening: it eats. *El* comes before the name and points to one specific cat.",
        },
        { kind: "text", text: "In this unit you'll meet each kind of word, one at a time. You don't need to memorise grammar names. What matters is seeing what each word does." },
        { kind: "note", text: "*Come* is a form of *comer* (Unit 6). How verbs change is Unit 10. Notice too: *negro* comes after *gato*, not before." },
      ],
    },
    {
      id: "U07.L01.a02",
      kind: "explain",
      step: 2,
      title: "Same jobs, new words",
      concepts: ["G113", CARD.perro, CARD.blanco, CARD.dormir, CARD.vaca, CARD.nina, CARD.leer],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "El perro blanco duerme.", en: "names: perro · describes: blanco · happens: duerme (sleeps)" },
            { es: "La vaca blanca come.", en: "names: vaca · describes: blanca · happens: come" },
            { es: "La niña lee.", en: "names: niña · happens: lee (reads)" },
          ],
        },
      ],
    },
    build("U07.L01.a03", "G113", "Change one word: build “the white dog eats”.", ["El", "perro", "blanco", "come."], "*El perro blanco come.* Swap a word and the picture changes; the jobs stay the same."),
    find("U07.L01.a04", "G113", "In *El perro blanco duerme.*, which word names something? *Escribe* it.", ["perro"], "*Perro* names the animal.", { accepted: [{ answer: "el perro", feedback: "Right: *perro*, with its *el*." }] }),
    find("U07.L01.a05", "G113", "In *El perro blanco duerme.*, which word describes? *Escribe* it.", ["blanco"], "*Blanco* says what the dog looks like."),
    find("U07.L01.a06", "G113", "In *El perro blanco duerme.*, which word says what's happening? *Escribe* it.", ["duerme"], "*Duerme*: it's sleeping (from *dormir*)."),
    find("U07.L01.a07", "G113", "In *La vaca negra come.*, which word describes? *Escribe* it.", ["negra"], "*Negra* describes the cow. (*negra* with *la vaca*: Unit 9 explains.)", {
      accepted: [{ answer: "negro", feedback: "Right word. Here it's written *negra*, with *la vaca*." }],
    }),
    find("U07.L01.a08", "G113", "In *La niña lee.*, which word names someone? *Escribe* it.", ["niña"], "*Niña* names a person.", { accepted: [{ answer: "la niña", feedback: "Right: *niña*." }] }),
    wrapup("U07.L01.a09", ["Each word in a sentence does a job: some name, some describe, some say what happens."], ["Next: words that name."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L02

const L02: Lesson = {
  id: "U07.L02",
  slug: "u07-l02",
  title: "Palabras que nombran: sustantivos",
  profile: "GR",
  minutes: "6–8",
  objective: "Recognise words that name people, animals, things, places and ideas, and check with the article test.",
  version: "1",
  after: ["U07.L01"],
  activities: [
    {
      id: "U07.L02.a01",
      kind: "explain",
      step: 1,
      title: "Words that name",
      concepts: ["G106", CARD.trabajo, CARD.amor],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "la mamá, el señor, la familia", en: "people" },
            { es: "el perro, la vaca", en: "animals" },
            { es: "la mesa, el libro, el celular", en: "things" },
            { es: "el parque, la tienda, la escuela", en: "places" },
            { es: "el amor, el trabajo, la mañana", en: "ideas and moments: love, work, the morning" },
          ],
        },
        { kind: "text", text: "All these words name something. Words that name are called nouns (*sustantivos*). Some name things you can't touch or see, like *el amor* (love)." },
      ],
    },
    {
      id: "U07.L02.a02",
      kind: "explain",
      step: 2,
      title: "The article test",
      concepts: ["G106"],
      blocks: [
        { kind: "text", text: "Quick test: can you put *el*, *la*, *un* or *una* in front of it? *la mesa*, *el parque*: yes, nouns. *la hoy*? *un muy*? No, so *hoy* and *muy* aren't nouns." },
        { kind: "note", text: "The test helps, but it isn't perfect. People's names, like *Ana*, are nouns even though they don't usually take *el* or *la* (Unit 8)." },
      ],
    },
    pick("U07.L02.a03", "G106", "Which one is a noun?", ["cocina", "hoy", "muy"], 0, "*La cocina*: you can put *la* in front. *La hoy*, *la muy*: no."),
    pick("U07.L02.a04", "G106", "Is *el amor* (love) a noun?", ["Yes: it names an idea.", "No: you can't touch it."], 0, "Nouns can name ideas too: *el amor*, *el trabajo*.", {
      wrong: { 1: { feedback: "Nouns don't have to be things you can touch: *el amor* names an idea.", tag: "categoria" } },
    }),
    pick("U07.L02.a05", "G106", "*Ana* takes no *el* or *la*. Is it a noun?", ["Yes: it names a person.", "No: it fails the article test."], 0, "*Ana* names a person, so it's a noun. The test doesn't work for people's names."),
    bank("U07.L02.a12", "G106", "Which basket does *perro* go in?", ["persona", "animal", "lugar", "cosa"], 1, "*El perro* names an animal, so it's a noun in the animal basket."),
    bank("U07.L02.a13", "G106", "The article test: which word can't take *el* or *la*?", ["mesa", "perro", "muy"], 2, "*la mesa*, *el perro*… but never *el muy*: *muy* isn't a noun."),
    find("U07.L02.a06", "G106", "*La niña come pan.* *Escribe* the two nouns, separated by a comma.", ["niña, pan"], "*Niña* and *pan* name something.", {
      answers: ["niña, pan", "pan, niña", "niña y pan", "la niña, pan", "la niña, el pan"],
    }),
    find("U07.L02.a07", "G106", "*El papá trabaja en el banco.* *Escribe* the two nouns, separated by a comma.", ["papá, banco"], "*Papá* and *banco*.", {
      answers: ["papá, banco", "banco, papá", "papá y banco", "el papá, el banco"],
    }),
    noun("U07.L02.a08", "In a kitchen you see a table. The table", "la mesa", CARD.mesa, "*la mesa*"),
    noun("U07.L02.a09", "A cup on the table. The cup", "la taza", CARD.taza, "*la taza*"),
    own("U07.L02.a10", "G106", "What's in your backpack? *Escribe* one sentence with *Hay…* and two or three things from Unit 6.", ["Hay un libro y una pluma"], "Any things from Unit 6 work: *Hay un libro, una pluma y un celular.*", {
      pattern: "^hay (un|una|dos|tres) [a-záéíóúñ]+.*$",
      placeholder: "Hay un…",
    }),
    wrapup("U07.L02.a11", ["Nouns (*sustantivos*) name people, animals, things, places and ideas.", "Test: can it take *el, la, un, una*? (Not for people's names.)"], ["Next: action words, verbs."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L03

const L03: Lesson = {
  id: "U07.L03",
  slug: "u07-l03",
  title: "Palabras de acción: verbos",
  profile: "GR",
  minutes: "6–8",
  objective: "Recognise words that say what someone does or what situation they're in, and notice that in the dictionary they end in -ar, -er or -ir.",
  version: "1",
  after: ["U07.L01"],
  activities: [
    {
      id: "U07.L03.a01",
      kind: "explain",
      step: 1,
      title: "Words that say what someone does",
      concepts: ["G107", CARD.vivir, CARD.ser, CARD.estar],
      blocks: [
        { kind: "text", text: "*Comer, caminar, leer, escribir* tell you what someone does. Some describe a situation more than an action you can see: *vivir* (to live somewhere), *estar* (to be, as in *¿Cómo estás?*). Words like these are called verbs (*verbos*)." },
        {
          kind: "examples",
          items: [
            { es: "-ar: hablar, trabajar, estudiar, caminar, tomar, escuchar" },
            { es: "-er: comer, beber, leer" },
            { es: "-ir: vivir, escribir, dormir" },
          ],
        },
        { kind: "text", text: "In a dictionary, a Spanish verb appears in one form ending in *-ar*, *-er* or *-ir*. That's the form you learned in Unit 6. It works a bit like English *to eat*." },
        { kind: "note", text: "In a sentence the verb changes with who does it: *La niña lee. El papá trabaja. Ana vive en Puebla.* That's Unit 10. *Es…* comes from *ser*, and *¿Cómo estás?* from *estar*." },
      ],
    },
    pick("U07.L03.a02", "G107", "Which one is a verb?", ["vivir", "la casa", "verde"], 0, "*Vivir* (to live): it says what someone does, and ends in *-ir*."),
    pick("U07.L03.a03", "G107", "*el trabajo* and *trabajar*. Which one is the verb?", ["trabajar", "el trabajo"], 0, "*Trabajar* (to work) is the verb; *el trabajo* (work, a job) names something.", {
      wrong: { 1: { feedback: "*El trabajo* takes *el*: it names something. The verb is *trabajar*.", tag: "categoria" } },
    }),
    build("U07.L03.a04", "G107", "Put the verbs in order: -ar, then -er, then -ir.", ["hablar", "comer", "vivir"], "*hablar* (-ar), *comer* (-er), *vivir* (-ir)."),
    say("U07.L03.a05", "To listen — *escribe* the verb in its dictionary form.", ["escuchar"], CARD.escuchar, "*escuchar* (-ar)."),
    say("U07.L03.a06", "To live — *escribe* the verb in its dictionary form.", ["vivir"], CARD.vivir, "*vivir* (-ir)."),
    say("U07.L03.a07", "To walk — *escribe* the verb in its dictionary form.", ["caminar"], CARD.caminar, "*caminar* (-ar)."),
    find("U07.L03.a08", "G107", "*escuch__*: *escribe* the missing ending (to listen).", ["ar"], "*escuchar*: *-ar*.", { answers: ["ar", "-ar", "escuchar"] }),
    find("U07.L03.a09", "G107", "*beb__*: *escribe* the missing ending (to drink).", ["er"], "*beber*: *-er*.", { answers: ["er", "-er", "beber"] }),
    find("U07.L03.a10", "G107", "*escrib__*: *escribe* the missing ending (to write).", ["ir"], "*escribir*: *-ir*.", { answers: ["ir", "-ir", "escribir"] }),
    own("U07.L03.a11", "G107", "What do you do on Saturdays? *Escribe* three verbs in their dictionary form, separated by commas.", ["dormir, comer, leer"], "Any three verbs from Unit 6, in their dictionary form.", {
      pattern: "^(comer|tomar|dormir|trabajar|estudiar|hablar|leer|escribir|beber|caminar|escuchar|vivir)(,? (y )?(comer|tomar|dormir|trabajar|estudiar|hablar|leer|escribir|beber|caminar|escuchar|vivir)){2,}$",
      placeholder: "dormir, …",
    }),
    wrapup("U07.L03.a12", ["Verbs (*verbos*) say what someone does or what situation they're in.", "Dictionary form: *-ar, -er, -ir*."], ["Unit 10 shows how verbs change. Next: words that describe."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L04

const L04: Lesson = {
  id: "U07.L04",
  slug: "u07-l04",
  title: "Palabras que describen: adjetivos",
  profile: "GR",
  minutes: "6–8",
  objective: "Recognise words that say what someone or something is like, and notice that in Spanish they usually go after the noun.",
  version: "1",
  after: ["U07.L02"],
  activities: [
    {
      id: "U07.L04.a01",
      kind: "explain",
      step: 1,
      title: "Un perro negro, un perro blanco",
      concepts: ["G108", CARD.grande, CARD.chico, CARD.bonito],
      blocks: [
        { kind: "text", text: "*Un perro negro*, *un perro blanco*: what's different? Only the word that describes. Words that tell you what someone or something is like (colour, size, looks) are called adjectives (*adjetivos*)." },
        {
          kind: "examples",
          items: [
            { es: "un gato negro", en: "a black cat" },
            { es: "la mochila azul", en: "the blue backpack" },
            { es: "un perro café", en: "a brown dog (Mexico)" },
            { es: "una casa grande, un perro chico", en: "a big house, a small dog" },
          ],
        },
        { kind: "note", text: "Adjectives usually go after the noun in Spanish. Usually, not always: some go before, and numbers always go before (Unit 9). Notice *un gato negro / una vaca negra*: Units 8 and 9 explain it." },
      ],
    },
    check("U07.L04.a02", "G108", "Which is the usual Spanish order?", ["un perro negro", "un negro perro"], 0, "The adjective usually goes after: *un perro negro*.", {
      wrong: { 1: { feedback: "That's the English order. In Spanish: *un perro negro*.", tag: "adjetivo-antes" } },
    }),
    pick("U07.L04.a03", "G108", "In *una casa grande*, the word that describes is…", ["grande", "casa", "una"], 0, "*Grande* (big) describes the house."),
    build("U07.L04.a04", "G108", "Describe the backpack: put the pieces in order.", ["la", "mochila", "azul"], "*la mochila azul*: noun, then colour."),
    say("U07.L04.a05", "*El celular ___* — the phone is black. *Escribe* the colour.", ["negro"], CARD.negro, "*el celular negro*"),
    say("U07.L04.a06", "*El libro ___* — the book is red. *Escribe* the colour.", ["rojo"], CARD.rojo, "*el libro rojo*"),
    say("U07.L04.a07", "*La pluma ___* — the pen is blue. *Escribe* the colour.", ["azul"], CARD.azul, "*la pluma azul*: *azul* doesn't change."),
    say("U07.L04.a08", "*Un perro ___* — the dog is brown (as people say it in Mexico). *Escribe* the colour.", ["café"], CARD.cafeColor, "*un perro café*", {
      accepted: [{ answer: "marrón", feedback: "Right in Spain. In Mexico: *café*.", tag: "variante" }],
    }),
    own("U07.L04.a09", "G108", "Lost and found at a café: describe your phone so they can find it. *Escribe* a phrase like *un celular negro*.", ["un celular negro"], "Noun, then colour: *un celular negro*, *un celular azul*…", {
      pattern: "^(es )?(un|el|mi) celular (negro|blanco|rojo|azul|verde|amarillo|caf[eé]|gris|rosa|morado|naranja)$",
      wrong: [{ answer: "un negro celular", feedback: "Colour after the noun: *un celular negro*.", tag: "adjetivo-antes" }],
      placeholder: "un celular…",
    }),
    wrapup("U07.L04.a10", ["Adjectives (*adjetivos*) describe.", "They usually go after the noun: *un perro negro*."], ["Unit 9 explains *negro / negra*. Next: the small words before nouns."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L05

const L05: Lesson = {
  id: "U07.L05",
  slug: "u07-l05",
  title: "Palabras que van antes del nombre: artículos",
  profile: "GR",
  minutes: "5–7",
  objective: "Recognise el, la, un, una as words that go with a noun, and sense the difference between something new and something already known.",
  version: "1",
  after: ["U07.L02"],
  activities: [
    {
      id: "U07.L05.a01",
      kind: "explain",
      step: 1,
      title: "Hay un gato… El gato es negro.",
      concepts: ["G03", CARD.uno],
      blocks: [
        { kind: "examples", items: [{ es: "Hay un gato en la casa. El gato es negro.", en: "there's a cat in the house; the cat is black" }] },
        {
          kind: "text",
          text: "Small words like *el, la, un, una* come before a noun. They're called articles (*artículos*). *Un* or *una* introduces something new. *El* or *la* points to something already known or specific. (In English: *a* and *the*.)",
        },
        { kind: "examples", items: [{ es: "Hay un perro en el parque. El perro es café." }, { es: "Hay una taza en la mesa. La taza es azul." }] },
        { kind: "note", text: "Spanish has two of each because nouns come in two groups: Unit 8. *Un café* is “a coffee” or “one coffee”: before a noun it's *un*, not *uno*." },
      ],
    },
    check("U07.L05.a02", "G03", "*Hay un libro en la mesa. El libro es rojo.* In the second sentence, the book is…", ["already known", "new"], 0, "*El libro*: the one we just mentioned."),
    check("U07.L05.a03", "G03", "*Hay ___ perro en el parque.* The dog hasn't been mentioned yet.", ["un", "el"], 0, "Something new: *un perro*."),
    build("U07.L05.a04", "G03", "Put the two sentences in order: first introduce the cat, then talk about it.", ["Hay un gato en la casa.", "El gato es negro."], "First *un* (new), then *el* (known)."),
    find("U07.L05.a05", "G03", "*Hay un libro en la mesa. ___ libro es rojo.* *Escribe* the missing word.", ["El"], "*El libro*: now it's known.", {
      wrong: [{ answer: "Un", feedback: "The book was already mentioned, so *el*.", tag: "articulo-conocido" }],
      placeholder: "el / un",
    }),
    find("U07.L05.a06", "G03", "*Hay ___ vaso en la cocina.* (not mentioned before) *Escribe* the missing word.", ["un"], "Something new: *un vaso*.", {
      wrong: [{ answer: "uno", feedback: "Before a noun, *uno* becomes *un*: *un vaso*.", tag: "uno-un" }, { answer: "el", feedback: "It's new here, so *un*.", tag: "articulo-conocido" }],
      placeholder: "el / un",
    }),
    find("U07.L05.a07", "G03", "*Hay un perro en el parque. ___ perro es café.* *Escribe* the missing word.", ["El"], "*El perro*: the one we mentioned.", { placeholder: "el / un" }),
    wrapup("U07.L05.a08", ["Articles (*artículos*): *el, la, un, una*, before a noun.", "*un/una*: new; *el/la*: known or specific."], ["Unit 8 explains *el* and *la*. Next: words that stand in for a noun."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L06

const L06: Lesson = {
  id: "U07.L06",
  slug: "u07-l06",
  title: "Palabras que reemplazan nombres: pronombres",
  profile: "GR",
  minutes: "6–8",
  objective: "Recognise yo, tú, usted, él, ella, and understand that they stand in for a noun so you don't repeat it.",
  version: "1",
  after: ["U07.L02", "U06.L02"],
  activities: [
    {
      id: "U07.L06.a01",
      kind: "explain",
      step: 1,
      title: "Ana come pan. Ella come pan.",
      concepts: ["G109", CARD.yo, CARD.tu, CARD.usted, CARD.elElla],
      blocks: [
        { kind: "text", text: "Instead of saying *Ana* again, we can say *ella* (she). Words that stand in for a noun are called pronouns (*pronombres*)." },
        {
          kind: "examples",
          items: [
            { es: "yo", en: "I" },
            { es: "tú", en: "you, to a friend" },
            { es: "usted", en: "you, polite (Unit 6)" },
            { es: "él", en: "he" },
            { es: "ella", en: "she" },
            { es: "Beto lee. Él lee.", en: "Beto reads; he reads" },
            { es: "La señora trabaja. Ella trabaja.", en: "the woman works; she works" },
          ],
        },
        { kind: "note", text: "*Él* with a mark is “he”; *el* without it is “the” (Unit 4). They sound the same: only writing and context tell them apart." },
      ],
    },
    {
      id: "U07.L06.a02",
      kind: "explain",
      step: 2,
      title: "No word for “it”",
      concepts: ["G109"],
      blocks: [
        { kind: "text", text: "Spanish has no word for *it* as the subject. For a thing, just leave it out." },
        { kind: "dialogue", lines: [{ who: "Ana", es: "¿Y el libro?" }, { who: "Beto", es: "Es rojo.", en: "it's red" }] },
        { kind: "note", text: "Plurals (*nosotros, ustedes, ellos, ellas*) and the verb forms are Unit 10." },
      ],
    },
    pick("U07.L06.a03", "G109", "*La niña* → which pronoun?", ["ella", "él", "yo"], 0, "*La niña* → *ella*."),
    pick("U07.L06.a04", "G109", "*El papá* → which pronoun?", ["él", "ella", "el"], 0, "*El papá* → *él*, with a mark.", {
      wrong: { 2: { feedback: "*El* without a mark is “the”. “He” is *él*.", tag: "el-él" } },
    }),
    check("U07.L06.a05", "G109", "Talking about a red book. Which is natural Spanish?", ["Es rojo.", "Él es rojo."], 0, "For a thing, no pronoun: *Es rojo.*", {
      wrong: { 1: { feedback: "*Él* is for a person (he). For a thing, leave it out: *Es rojo.*", tag: "it-el" } },
    }),
    bank("U07.L06.a10", "G109", "*Beto come tacos.* → *___ come tacos.*", ["Ella", "Él", "El"], 1, "Beto is a man: *Él*, with its accent mark.", { wrong: { 0: { feedback: "*Ella* is for a woman or girl.", tag: "genero-persona" }, 2: { feedback: "*El* without the mark is the article (*el perro*). The pronoun is *Él*.", tag: "el-él" } } }),
    {
      // The mark is the point here (él / el), so no mark-less answer is accepted.
      ...find("U07.L06.a06", "G109", "*El muchacho camina.* → *___ camina.* *Escribe* the pronoun.", ["Él", "él"], "*Él camina*: he walks.", {
        wrong: [{ answer: "El", feedback: "With a mark: *él* (he). *El* is “the”.", tag: "el-él" }],
        placeholder: "él / ella",
      }),
      accepted: [],
    },
    find("U07.L06.a07", "G109", "*La abuela duerme.* → *___ duerme.* *Escribe* the pronoun.", ["Ella"], "*Ella duerme*: she sleeps.", { answers: ["Ella", "ella"], placeholder: "él / ella" }),
    say(
      "U07.L06.a08",
      "At a party there's a grandmother and a little boy. Ask the grandmother how she is. *Escribe* the question.",
      ["¿Cómo está?"],
      CARD.comoEsta,
      "*¿Cómo está?* (*usted*: older, a stranger). To the boy: *¿Cómo estás?*",
      {
        accepted: [{ answer: "¿Cómo está usted?", feedback: "Right, and very polite." }, { answer: "Cómo está?", feedback: "Right. Open it with *¿*." }],
        wrong: [{ answer: "¿Cómo estás?", feedback: "With an older stranger, *usted*: *¿Cómo está?*", tag: "tu-usted" }],
      },
    ),
    wrapup("U07.L06.a09", ["Pronouns (*pronombres*) stand in for a noun: *yo, tú, usted, él, ella*.", "*él* (he) ≠ *el* (the). No word for “it”: *Es rojo.*"], ["Unit 10 adds the plurals and the verb forms. Next: where, when and how."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L07

const L07: Lesson = {
  id: "U07.L07",
  slug: "u07-l07",
  title: "Palabras que dicen dónde, cuándo y cómo: adverbios",
  profile: "GR",
  minutes: "6–8",
  objective: "Recognise aquí, allá, hoy, mañana, bien, mal, muy, and say whether they answer where, when, how or how much.",
  version: "1",
  after: ["U07.L04", "U06.L10"],
  activities: [
    {
      id: "U07.L07.a01",
      kind: "explain",
      step: 1,
      title: "Where, when, how, how much",
      concepts: ["G110", CARD.aqui, CARD.alla, CARD.hoy, CARD.manana, CARD.bien, CARD.mal, CARD.muy, CARD.ahi],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "El gato está aquí.", en: "where: here" },
            { es: "El parque está allá.", en: "where: over there" },
            { es: "Hoy hay pan.", en: "when: today" },
            { es: "—¿Cómo estás? —Muy bien.", en: "how, how much: very well" },
            { es: "—¿Y tú? —Mal.", en: "how: badly, not well" },
          ],
        },
        {
          kind: "text",
          text: "These words add information about where (*aquí*, *allá*), when (*hoy*, *mañana*), how (*bien*, *mal*) or how much (*muy*). They're called adverbs (*adverbios*). They don't name anything, and they don't change their ending: *muy grande*, *muy bonita*.",
        },
        { kind: "note", text: "In Mexico *allá* and *ahí* (there) are very common. Remember: *mañana* is tomorrow, *la mañana* is the morning." },
      ],
    },
    pick("U07.L07.a02", "G110", "*Hoy* answers which question?", ["when?", "where?", "how?"], 0, "*Hoy*: today, so *when*."),
    pick("U07.L07.a03", "G110", "The cat is right next to you. The cat is…", ["aquí", "allá"], 0, "Near you: *aquí*. Far away: *allá*."),
    check("U07.L07.a04", "G110", "Which is right?", ["una casa muy bonita", "una casa muya bonita"], 0, "*Muy* never changes.", {
      wrong: { 1: { feedback: "*Muy* doesn't change its ending: *muy bonita*.", tag: "muy-cambia" } },
    }),
    bank("U07.L07.a11", "G110", "Which question does *mañana* (tomorrow) answer?", ["¿dónde?", "¿cómo?", "¿cuándo?", "¿cuánto?"], 2, "*Mañana* says when: *¿Cuándo?* — *Mañana.*"),
    say("U07.L07.a05", "*¿Dónde está el libro?* It's right here, next to you. *Escribe* the word.", ["aquí"], CARD.aqui, "*aquí*: here.", {
      accepted: [{ answer: "Está aquí", feedback: "Right: *Está aquí*." }],
    }),
    say("U07.L07.a06", "*¿Cuándo hay escuela?* The calendar shows today. *Escribe* the word.", ["hoy"], CARD.hoy, "*hoy*: today.", { accepted: [{ answer: "Hoy hay escuela", feedback: "Right." }] }),
    say("U07.L07.a07", "*¿Cuándo?* The calendar shows tomorrow. *Escribe* the word.", ["mañana"], CARD.manana, "*mañana*: tomorrow (no *la*)."),
    job("U07.L07.a08", "El parque está allá.", "allá", "adverb", "*Allá* says where: an adverb."),
    say("U07.L07.a09", "A friend texts *¿Cómo estás?* You're very well. Answer and ask back.", ["Muy bien, ¿y tú?"], CARD.muy, "*Muy bien, ¿y tú?*", {
      step: 6,
      activityType: "EC",
      pattern: "^muy bien[,.]? (gracias[,.]? )?¿?y t[uú]\\?$",
      accepted: [{ answer: "Muy bien", feedback: "Right. Ask back too: *¿y tú?*" }],
      placeholder: "Muy bien, …",
    }),
    wrapup("U07.L07.a10", ["Adverbs (*adverbios*) say where (*aquí, allá*), when (*hoy, mañana*), how (*bien, mal*), how much (*muy*).", "They never change their ending."], ["*Aquí* and *allá* come back with *estar* in Unit 10. Next: small linking words."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L08

const L08: Lesson = {
  id: "U07.L08",
  slug: "u07-l08",
  title: "Palabras que relacionan: preposiciones",
  profile: "GR",
  minutes: "6–8",
  objective: "Recognise en, de, con, a, para; understand that they link a noun to the rest; use en, de, con in guided phrases.",
  version: "1",
  after: ["U07.L02", "U06.L06"],
  activities: [
    {
      id: "U07.L08.a01",
      kind: "explain",
      step: 1,
      title: "La taza en la mesa, café con leche",
      concepts: ["G111", CARD.en, CARD.de, CARD.con, CARD.a, CARD.para],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "la taza en la mesa", en: "where: the cup on the table" },
            { es: "café con leche, agua con limón", en: "with what" },
            { es: "un vaso de agua, jugo de manzana", en: "of what, what kind" },
            { es: "el libro de Ana", en: "whose: Ana's book" },
            { es: "caminar a la escuela", en: "to where" },
            { es: "La taza es para la abuela.", en: "for whom" },
          ],
        },
        {
          kind: "text",
          text: "These short words link a noun to the rest of the phrase. They're called prepositions (*preposiciones*). They rarely match English one to one: *en* can be in, on or at (*en la mesa*, on the table; *en la casa*, at home). Spanish has no *'s*: Ana's book is *el libro de Ana*.",
        },
        { kind: "note", text: "Just to see: *a + el* is written *al*, and *de + el* is *del*. Units 10 and 11 teach them." },
      ],
    },
    pick("U07.L08.a02", CARD.en, "*La llave está en la mesa.* The key is…", ["on the table", "under the table", "for the table"], 0, "*En* here is “on”."),
    check("U07.L08.a03", CARD.de, "“Ana's book” in Spanish is…", ["el libro de Ana", "el Ana libro", "Ana libro"], 0, "No *'s*: *el libro de Ana*.", {
      wrong: { 1: { feedback: "Spanish uses *de*: *el libro de Ana*.", tag: "posesivo-ingles" }, 2: { feedback: "Spanish uses *de*: *el libro de Ana*.", tag: "posesivo-ingles" } },
    }),
    build("U07.L08.a04", "G111", "Order: “coffee with milk”.", ["café", "con", "leche"], "*café con leche*"),
    say("U07.L08.a05", "A glass of water: *un vaso ___ agua*. *Escribe* the missing word.", ["de"], CARD.de, "*un vaso de agua*.", {
      wrong: [{ answer: "con", feedback: "*Con* is “with”. A glass *of* water: *de*.", tag: "preposicion" }],
    }),
    say("U07.L08.a06", "Water with lime: *agua ___ limón*. *Escribe* the missing word.", ["con"], CARD.con, "*agua con limón*."),
    say("U07.L08.a07", "Beto's phone. *Escribe* it in Spanish.", ["el celular de Beto"], CARD.de, "*el celular de Beto*.", {
      accepted: [{ answer: "celular de Beto", feedback: "Right. With its article: *el celular de Beto*." }],
      wrong: [{ answer: "Beto celular", feedback: "No *'s* in Spanish: *el celular de Beto*.", tag: "posesivo-ingles" }],
    }),
    say("U07.L08.a08", "The key on the table. *Escribe* it in Spanish.", ["la llave en la mesa"], CARD.en, "*la llave en la mesa*.", {
      accepted: [{ answer: "llave en la mesa", feedback: "Right. With its article: *la llave en la mesa*." }],
    }),
    say("U07.L08.a09", "At the café, order an apple juice politely. *Escribe* what you say.", ["Un jugo de manzana, por favor"], CARD.porFavor, "*Un jugo de manzana, por favor.*", {
      step: 6,
      activityType: "EC",
      pattern: "^(?=.*jugo de manzana)(?=.*por favor).*$",
      wrong: [{ answer: "Un jugo de manzana", feedback: "Add *por favor*.", tag: "cortesia-por-favor" }],
      placeholder: "Un jugo de…",
    }),
    wrapup("U07.L08.a10", ["Prepositions (*preposiciones*) link: *en* (in, on, at), *de* (of, whose), *con* (with), *a* (to), *para* (for).", "*el libro de Ana*: no *'s*."], ["*a, al* in Unit 10; *de* for whose in Unit 11. Next: *y, o, pero*."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L09

const L09: Lesson = {
  id: "U07.L09",
  slug: "u07-l09",
  title: "Palabras que unen: y, o, pero",
  profile: "GR",
  minutes: "5–7",
  objective: "Use y, o, pero to join words or ideas in guided phrases.",
  version: "1",
  after: ["U07.L04"],
  activities: [
    {
      id: "U07.L09.a01",
      kind: "explain",
      step: 1,
      title: "Both, one or the other, a contrast",
      concepts: ["G112", CARD.y, CARD.o, CARD.pero],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "pan y café", en: "both" },
            { es: "¿Café o jugo?", en: "one or the other" },
            { es: "El perro es negro, pero el gato es blanco.", en: "a contrast" },
          ],
        },
        { kind: "text", text: "Words that join words or ideas are called connectors (*conectores*). *Y* sounds like the vowel *i*, «ee»." },
        { kind: "note", text: "To recognise, not to learn yet: *y* becomes *e* before the sound «ee» (*mamá e hija*), and *o* becomes *u* before the sound «oh» (*siete u ocho*). *O* has no accent mark." },
      ],
    },
    pick("U07.L09.a02", CARD.o, "The waiter asks *¿Café o jugo?* He wants you to…", ["choose one", "take both"], 0, "*O*: one or the other."),
    check("U07.L09.a03", CARD.pero, "Which one is a contrast?", ["La casa es chica, pero bonita.", "Pan y café."], 0, "*Pero* contrasts: small, but pretty."),
    build("U07.L09.a04", "G112", "Order: “bread and coffee”.", ["pan", "y", "café"], "*pan y café*"),
    say("U07.L09.a05", "Tortillas and beans: *tortillas ___ frijoles*. *Escribe* the missing word.", ["y"], CARD.y, "*tortillas y frijoles*.", {
      wrong: [{ answer: "pero", feedback: "*Pero* contrasts. To add: *y*.", tag: "pero-por-y" }],
    }),
    say("U07.L09.a06", "Milk or juice? *¿Leche ___ jugo?* *Escribe* the missing word.", ["o"], CARD.o, "*¿Leche o jugo?*", { accepted: [{ answer: "ó", feedback: "Right, but *o* has no accent mark.", tag: "tilde" }] }),
    say("U07.L09.a07", "*El gato es blanco, ___ el perro es café.* *Escribe* the missing word.", ["pero"], CARD.pero, "*pero*: a contrast."),
    own("U07.L09.a08", "G112", "At the café the waiter asks *¿Café o jugo?* Order two things with *y*, politely.", ["Un café y pan, por favor"], "Any two things with *y*: *Un café y pan, por favor.*", {
      pattern: "^(?=.* y )(?=.*por favor).*$",
      accepted: [{ answer: "Un café y pan", feedback: "Right. Add *por favor* to sound friendly." }],
      placeholder: "Un… y…, por favor",
    }),
    wrapup("U07.L09.a09", ["Connectors (*conectores*): *y* (and), *o* (or), *pero* (but)."], ["*Porque* arrives in Unit 11. Next: putting it all together."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L10

const L10: Lesson = {
  id: "U07.L10",
  slug: "u07-l10",
  title: "¿Qué trabajo hace cada palabra?",
  profile: "RI",
  minutes: "8–10",
  objective: "Say what job each word does in new short sentences, and notice that words can change form and, sometimes, job.",
  version: "1",
  after: ["U07.L09"],
  activities: [
    {
      id: "U07.L10.a01",
      kind: "explain",
      step: 1,
      title: "The jobs, all together",
      concepts: ["G113"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el gato, la mesa, Ana", en: "nouns: name" },
            { es: "comer, vivir", en: "verbs: what happens" },
            { es: "negro, grande", en: "adjectives: describe" },
            { es: "el, la, un, una", en: "articles: before a noun" },
            { es: "yo, tú, usted, él, ella", en: "pronouns: stand in for a noun" },
            { es: "aquí, hoy, bien, muy", en: "adverbs: where, when, how" },
            { es: "en, de, con, a, para", en: "prepositions: link" },
            { es: "y, o, pero", en: "connectors: join" },
          ],
        },
      ],
    },
    {
      id: "U07.L10.a02",
      kind: "explain",
      step: 2,
      title: "Words change form, and sometimes job",
      concepts: ["G113", CARD.manana, CARD.cafeColor, CARD.trabajo],
      blocks: [
        { kind: "text", text: "Words change form: *gato → gatos* (more than one), *negro → negra* (*un gato negro*, *una vaca negra*). Units 8 and 9 explain why." },
        {
          kind: "examples",
          items: [
            { es: "la mañana / mañana", en: "the morning (names) / tomorrow (says when)" },
            { es: "el café / un perro café", en: "coffee (names) / a brown dog (describes)" },
            { es: "el trabajo / trabajo", en: "work (names) / I work (a verb form, Unit 10)" },
          ],
        },
        { kind: "text", text: "To know a word's job, look at what it's doing in the sentence, not just at the word." },
      ],
    },
    bank("U07.L10.a12", "G107", "With the table in front of you: in *La niña come pan.*, *come* is…", ["a noun: it names something", "a verb: it says what happens", "an adjective: it describes"], 1, "*come* (eats) is what happens: a verb."),
    job("U07.L10.a03", "El perro café duerme en la cama.", "café", "adjective", "Here *café* describes the dog: brown. In *Hay café en la cocina*, it names the drink."),
    job("U07.L10.a04", "Hay café en la cocina.", "café", "noun", "Here *café* names the drink."),
    job("U07.L10.a05", "Hay escuela mañana en la mañana.", "mañana", "adverb", "The first *mañana*, without *la*, says when: tomorrow.", {
      prompt: "In *Hay escuela mañana en la mañana.*, what job does the first *mañana* (no *la*) do? Give the name, or say what it does.",
    }),
    job("U07.L10.a06", "Ana y Beto caminan en el parque.", "y", "connector", "*Y* joins *Ana* and *Beto*."),
    job("U07.L10.a07", "Ana y Beto caminan en el parque.", "caminan", "verb", "*Caminan* says what happens: they walk (from *caminar*)."),
    job("U07.L10.a08", "Ana y Beto caminan en el parque.", "en", "preposition", "*En* links *el parque* to the rest: where."),
    meaning("U07.L10.a09", "mañana en la mañana", CARD.manana, ["tomorrow morning", "tomorrow in the morning"], "*mañana* (tomorrow) + *en la mañana* (in the morning).", {
      prompt: "*Escribe* what this means, in English.",
      wrong: [{ answer: "morning in the morning", feedback: "*Mañana* without *la* is tomorrow: tomorrow morning.", tag: "mañana-la-mañana" }],
    }),
    own("U07.L10.a10", "G113", "A park: a black dog and a white cat. *Escribe* one sentence with *Hay…* that has a word that names, one that describes and one that joins.", ["Hay un perro negro y un gato blanco"], "*Hay un perro negro y un gato blanco.*", {
      pattern: "^hay (un|una) perro negro y (un|una) gato blanco$|^hay (un|una) gato blanco y (un|una) perro negro$",
      accepted: [
        { answer: "Hay un negro perro y un blanco gato", feedback: "Right words. Colours usually go after: *un perro negro*.", tag: "adjetivo-antes" },
      ],
      placeholder: "Hay un perro…",
    }),
    wrapup("U07.L10.a11", ["Eight jobs: name, happen, describe, article, stand in, where/when/how, link, join.", "A word's job depends on the sentence: *mañana / la mañana*, *el café / un perro café*."], ["Next: the check of Unit 7, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U07.L11

const L11: Lesson = {
  id: "U07.L11",
  slug: "u07-l11",
  title: "Comprobación de la Unidad 7",
  profile: "CP",
  minutes: "8–10",
  objective: "Show, without help, what job words do in new sentences, and build short phrases with words of different kinds.",
  version: "1",
  after: ["U07.L10"],
  spacedDays: 1,
  activities: [
    {
      id: "U07.L11.a01",
      kind: "explain",
      step: 1,
      title: "The check of Unit 7",
      concepts: [],
      blocks: [
        { kind: "text", text: "New sentences with words you know. When asked for a word's job, give its name (*adjective*) or say what it does (*it describes*): both count." },
        { kind: "note", text: "The result tells you what to review. It isn't a pass or fail, and your place is saved if you stop." },
      ],
    },
    job("U07.L11.a02", "La abuela vive en una casa verde.", "verde", "adjective", "*Verde* describes the house."),
    job("U07.L11.a03", "La abuela vive en una casa verde.", "vive", "verb", "*Vive* says what happens: she lives (from *vivir*)."),
    job("U07.L11.a04", "La abuela vive en una casa verde.", "abuela", "noun", "*Abuela* names a person."),
    job("U07.L11.a05", "El caballo come en el rancho.", "El", "article", "*El* goes before *caballo*: an article (no mark: not *él*).", {
      wrong: [{ answer: "pronoun", feedback: "Without a mark, *el* is “the”, an article. *Él* (he) has a mark.", tag: "el-él" }],
    }),
    job("U07.L11.a06", "El hermano de Lupe trabaja aquí.", "aquí", "adverb", "*Aquí* says where."),
    job("U07.L11.a07", "La niña come pan. Ella come pan.", "Ella", "pronoun", "*Ella* stands in for *la niña*."),
    say("U07.L11.a08", "A glass of milk: *un vaso ___ leche*. *Escribe* the missing word.", ["de"], CARD.de, "*un vaso de leche*."),
    say("U07.L11.a09", "*¿Leche ___ agua?* (choose one) *Escribe* the missing word.", ["o"], CARD.o, "*¿Leche o agua?*"),
    say("U07.L11.a10", "*La casa es chica, ___ bonita.* *Escribe* the missing word.", ["pero"], CARD.pero, "*pero*: a contrast.", {
      wrong: [{ answer: "y", feedback: "Small but pretty is a contrast: *pero*.", tag: "pero-por-y" }],
    }),
    say("U07.L11.a11", "To write — *escribe* the verb in its dictionary form.", ["escribir"], CARD.escribir, "*escribir* (-ir)."),
    noun("U07.L11.a12", "The kitchen", "la cocina", CARD.cocina, "*la cocina*"),
    own("U07.L11.a13", "G108", "A black cat and a brown dog. *Escribe* the two phrases joined by *y*.", ["un gato negro y un perro café"], "*un gato negro y un perro café*", {
      pattern: "^(hay )?(un|el) gato negro y (un|el) perro caf[eé]$",
      wrong: [{ answer: "un negro gato y un café perro", feedback: "Colours usually go after: *un gato negro*.", tag: "adjetivo-antes" }],
      placeholder: "un gato…",
    }),
    own("U07.L11.a14", "G111", "Leave a note for your roommate: there's bread and milk on the table. Use *Hay…*, *y* and *en*.", ["Hay pan y leche en la mesa"], "*Hay pan y leche en la mesa.*", {
      pattern: "^hay (el |un )?pan y (la |una )?leche en la mesa$|^hay (la |una )?leche y (el |un )?pan en la mesa$",
      placeholder: "Hay pan…",
    }),
    wrapup("U07.L11.a15", ["What job a word does, in new sentences.", "Phrases with *de, en, y, o, pero* and colours after the noun."], ["Unit 8: why nouns take *el* or *la*, and how they become plural."]),
  ],
};

export const UNIT_07: Unit = {
  id: "U07",
  slug: "u07",
  number: 7,
  level: "pre-a1",
  course: "PA.2",
  title: "Categorías y estructura de las palabras",
  english: "What words do",
  purpose:
    "Words do different jobs: some name, some say what happens, some describe, some stand in for a name, some say where or when, some link and some join. You meet each job with words from Unit 6, then its name, and build short phrases like café con leche or un gato negro.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11],
};
