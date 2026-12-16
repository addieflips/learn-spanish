// Unit 6 — Vocabulario cotidiano fundamental (Course PA.2, Pre-A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §3, Unidad 6 (U06.L01–L12).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Words are learned in scenes, each noun with its el/la. Until illustrations
// arrive, "from an image" is "from the English meaning" in a described scene:
// still recall without options (TS). El/la, -o/-a and -s are only noticed
// (C05-M1): a wrong or missing article is tagged «articulo» and the word still
// counts. Regional variants (tomate, banana, bolígrafo, marrón, beber) are
// accepted with a note, never marked wrong (Tarjeta 04 §10.6).
import { bank, check, meaning, noun, pick, say, sayIt, tiles } from "../build";
import type { Lesson, OrderActivity, TypeActivity, Unit } from "../types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_06_CONTENT_KEY = "sobremesa-lesson-content-u06";

const CARD = {
  // L01 courtesy
  gracias: "saludos-gracias",
  muchasGracias: "basico-palabras-de-cortesia-muchas-gracias",
  deNada: "saludos-de-nada",
  porFavor: "saludos-por-favor",
  conPermiso: "basico-palabras-de-cortesia-con-permiso",
  disculpe: "basico-palabras-de-cortesia-disculpe",
  perdon: "saludos-perdon",
  aquiTiene: "v-aqui-tiene",
  // L02 introductions
  comoTeLlamas: "saludos-como-te-llamas",
  comoSeLlama: "basico-nombres-y-presentaciones-como-se-llama",
  muchoGusto: "saludos-mucho-gusto",
  igualmente: "basico-nombres-y-presentaciones-igualmente",
  comoEstas: "saludos-como-estas",
  comoEsta: "basico-como-estas-como-esta",
  yUsted: "basico-como-estas-y-usted",
  adios: "saludos-adios",
  hastaLuego: "saludos-hasta-luego",
  nosVemos: "saludos-nos-vemos",
  queLeVayaBien: "local-cortesia-y-rituales-que-le-vaya-bien",
  queOnda: "mexico-que-onda",
  // L03 people and family
  senor: "basico-familia-y-personas-senor",
  senora: "basico-familia-y-personas-senora",
  nino: "gente-nino",
  nina: "basico-familia-y-personas-nina",
  amigo: "gente-amigo",
  amiga: "basico-familia-y-personas-amiga",
  mama: "basico-familia-y-personas-mama",
  papa: "basico-familia-y-personas-papa",
  hermano: "gente-hermano",
  hermana: "gente-hermana",
  familia: "basico-familia-y-personas-familia",
  hijo: "gente-hijo",
  abuela: "basico-familia-y-personas-abuela",
  abuelo: "basico-familia-y-personas-abuelo",
  papas: "basico-familia-y-personas-papas",
  // L04 numbers
  cero: "basico-numeros-cero",
  uno: "tiempo-uno",
  dos: "tiempo-dos",
  tres: "tiempo-tres",
  cuatro: "tiempo-cuatro",
  cinco: "tiempo-cinco",
  seis: "tiempo-seis",
  siete: "tiempo-siete",
  ocho: "tiempo-ocho",
  nueve: "tiempo-nueve",
  diez: "tiempo-diez",
  cuantos: "basico-palabras-para-preguntar-cuantos",
  // L05 colours and things
  rojo: "colores-rojo",
  azul: "colores-azul",
  verde: "colores-verde",
  amarillo: "colores-amarillo",
  blanco: "colores-blanco",
  negro: "colores-negro",
  cafeColor: "colores-cafe",
  celular: "basico-la-casa-celular",
  llave: "ciudad-llave",
  mochila: "basico-escuela-mochila",
  libro: "basico-escuela-libro",
  pluma: "basico-escuela-pluma",
  lapiz: "basico-escuela-lapiz",
  cartera: "basico-ropa-cartera",
  // L06 café
  cafe: "comida-cafe",
  agua: "comida-agua",
  jugo: "mercado-jugo",
  pan: "comida-pan",
  leche: "mercado-leche",
  taza: "basico-cocina-y-utensilios-taza",
  vaso: "basico-cocina-y-utensilios-vaso",
  plato: "basico-cocina-y-utensilios-plato",
  tortilla: "basico-comida-tortilla",
  cuenta: "comida-cuenta",
  algoMas: "v-algo-mas",
  panDulce: "basico-comida-pan-dulce",
  // L07 market
  fruta: "basico-comida-fruta",
  jitomate: "comida-jitomate",
  aguacate: "comida-aguacate",
  frijoles: "basico-comida-frijoles",
  chile: "mercado-chile",
  platano: "mercado-platano",
  manzana: "comida-manzana",
  limon: "comida-limon",
  kilo: "dinero-kilo",
  tomate: "basico-comida-tomate",
  // L08 home
  casa: "ciudad-casa",
  cuarto: "ciudad-cuarto",
  cocina: "ciudad-cocina",
  bano: "ciudad-bano",
  cama: "ciudad-cama",
  mesa: "ciudad-mesa",
  silla: "ciudad-silla",
  puerta: "ciudad-puerta",
  ventana: "ciudad-ventana",
  hay: "verbos-hay",
  recamara: "ciudad-recamara",
  // L09 neighbourhood and animals
  tienda: "ciudad-tienda",
  mercado: "ciudad-mercado",
  escuela: "ciudad-escuela",
  parque: "basico-lugares-parque",
  banco: "ciudad-banco",
  farmacia: "basico-salud-farmacia",
  calle: "viaje-calle",
  perro: "animales-perro",
  gato: "animales-gato",
  pajaro: "animales-pajaro",
  caballo: "animales-caballo",
  vaca: "animales-vaca",
  pez: "animales-pez",
  pescado: "basico-comida-pescado",
  camion: "viaje-camion",
  // L10 days
  dia: "tiempo-dia",
  lunes: "basico-tiempo-y-calendario-lunes",
  martes: "basico-tiempo-y-calendario-martes",
  miercoles: "basico-tiempo-y-calendario-miercoles",
  jueves: "basico-tiempo-y-calendario-jueves",
  viernes: "basico-tiempo-y-calendario-viernes",
  sabado: "basico-tiempo-y-calendario-sabado",
  domingo: "basico-tiempo-y-calendario-domingo",
  hoy: "tiempo-hoy",
  manana: "tiempo-manana",
  tarde: "tiempo-tarde",
  noche: "basico-tiempo-y-calendario-noche",
  queDiaEsHoy: "v-que-dia-es-hoy",
  ayer: "tiempo-ayer",
  // L11 actions
  comer: "verbos-accion-comer",
  tomar: "basico-verbos-comunes-1-tomar",
  dormir: "verbos-dormir",
  trabajar: "basico-verbos-comunes-2-trabajar",
  estudiar: "basico-verbos-comunes-2-estudiar",
  hablar: "verbos-accion-hablar",
  leer: "basico-verbos-comunes-2-leer",
  escribir: "basico-verbos-comunes-2-escribir",
  beber: "basico-verbos-comunes-3-beber",
  caminar: "verbos-accion-caminar",
  escuchar: "verbos-accion-escuchar",
  vivir: "basico-verbos-comunes-1-vivir",
} as const;

export const UNIT_06_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Builders

/** Put a short exchange or phrase in order from given pieces (GU: guided, never counts). */
function build(id: string, concept: string, prompt: string, items: string[], explanation: string): OrderActivity {
  return { id, kind: "order", step: 4, activityType: "GU", concept, direction: "productiva", skill: "Es", prompt, items, explanation };
}

/** A written turn in a scenario (EC, productive): any answer that does the job counts. */
function turn(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, prompt, answers, concept, explanation, { step: 6, activityType: "EC", placeholder: "lo que dices", ...extra });
}

/** Write a number in words, from the figure (TS); listening version: dictation. */
function inWords(id: string, figure: string, word: string, card: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, "*Escribe* this number in words.", [word], card, explanation, {
    cue: figure,
    placeholder: "en palabras",
    listen: { text: word, prompt: "*Escucha* the number. *Escribe* it in words.", note: `The number «${word}» on its own.` },
    ...extra,
  });
}

/** Write a day of the week (TS, F41 and the day's card): small letter, accent marks that count. */
function day(id: string, prompt: string, word: string, card: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  const capital = word.charAt(0).toUpperCase() + word.slice(1);
  return say(id, prompt, [word], card, explanation, {
    caseSensitive: true,
    placeholder: "el día",
    wrong: [{ answer: capital, feedback: `Days take a small letter in Spanish: *${word}*.`, tag: "dia-mayuscula" }],
    ...extra,
  });
}

// ---------------------------------------------------------------------------
// U06.L01

const L01: Lesson = {
  id: "U06.L01",
  slug: "u06-l01",
  title: "Gracias, por favor, con permiso",
  profile: "PE",
  minutes: "6–8",
  objective: "Use the right courtesy phrase when you pass, ask, thank and apologise.",
  version: "1",
  after: ["U03.L07", "U05.L09"],
  activities: [
    {
      id: "U06.L01.a01",
      kind: "explain",
      step: 1,
      title: "One English “excuse me”, three Spanish ones",
      concepts: ["P03", CARD.conPermiso, CARD.disculpe, CARD.perdon],
      blocks: [
        { kind: "text", text: "English *excuse me* covers several situations. Spanish uses a different phrase for each one." },
        {
          kind: "examples",
          items: [
            { es: "Con permiso.", en: "before you pass between people, get off a full bus, or leave the table" },
            { es: "Disculpe, ¿dónde está el baño?", en: "to get a stranger's attention politely, or for a small apology" },
            { es: "¡Perdón!", en: "after you bump into someone or make a small mistake" },
          ],
        },
        {
          kind: "text",
          text: "After *Con permiso*, people usually answer *Pase* or *Adelante* (go ahead). In Mexico you'll also hear *Propio*, mostly from older people.",
        },
        { kind: "note", text: "*Disculpe* is for *usted* (Lesson 2). With a friend it's *disculpa*: just recognise it for now." },
      ],
    },
    {
      id: "U06.L01.a02",
      kind: "explain",
      step: 1,
      title: "Asking and thanking",
      concepts: ["P03", CARD.porFavor, CARD.gracias, CARD.muchasGracias, CARD.deNada, CARD.aquiTiene],
      blocks: [
        {
          kind: "text",
          text: "*Por favor* goes with almost every request, at the end or at the start: *Agua, por favor.* *Gracias* or *Muchas gracias* is answered with *De nada*.",
        },
        {
          kind: "dialogue",
          lines: [
            { who: "Tú", es: "Agua, por favor.", en: "Water, please." },
            { who: "Tendero", es: "Aquí tiene.", en: "Here you are." },
            { who: "Tú", es: "Gracias.", en: "Thank you." },
            { who: "Tendero", es: "De nada.", en: "You're welcome." },
          ],
        },
        {
          kind: "note",
          text: "In Mexico these phrases aren't over-formal: they're expected. A request without *por favor* can sound abrupt. *Gracias* is said «GRAH-syahs»: a tapped r, and an s, never «sh».",
        },
      ],
    },
    pick("U06.L01.a03", "P03", "A full bus. Your stop is coming and people stand between you and the door. You say…", ["Con permiso.", "¡Perdón!", "De nada."], 0, "*Con permiso* before you pass. Someone will answer *Pase*.", {
      wrong: { 1: { feedback: "People would understand, but *perdón* is for after a bump or a mistake. Before passing, *con permiso*.", tag: "cortesia-situacion" } },
    }),
    pick("U06.L01.a04", "P03", "Someone says *Con permiso* to get past you. You answer…", ["Pase.", "De nada.", "Gracias."], 0, "*Pase* (or *Adelante*): go ahead.", {
      wrong: { 1: { feedback: "*De nada* answers *gracias*. To someone who wants to pass: *Pase*.", tag: "cortesia-situacion" } },
    }),
    build("U06.L01.a05", "P03", "Put the exchange at the corner shop in order.", ["Agua, por favor.", "Aquí tiene.", "Gracias.", "De nada."], "Ask, receive, thank, and the answer to thanks."),
    say("U06.L01.a06", "On the metro, you need to get past someone to reach the door. *Escribe* what you say.", ["Con permiso"], CARD.conPermiso, "*Con permiso.* In Mexico you'll also hear just *Permiso*.", {
      accepted: [{ answer: "Permiso", feedback: "Right: *Permiso* on its own is common too. The full phrase is *Con permiso*." }],
      wrong: [{ answer: "Perdón", feedback: "Understood, but before passing it's *Con permiso*. *Perdón* is for after a bump.", tag: "cortesia-situacion" }],
    }),
    say("U06.L01.a07", "On the street, you bump into someone by accident. *Escribe* what you say.", ["Perdón"], CARD.perdon, "*¡Perdón!* after a bump or a small mistake.", {
      accepted: [{ answer: "Disculpe", feedback: "Right too: *Disculpe* works as a small apology. After a bump, *¡Perdón!* is the quickest." }],
      wrong: [{ answer: "Con permiso", feedback: "*Con permiso* is before you pass. After a bump: *¡Perdón!*", tag: "cortesia-situacion" }],
    }),
    say("U06.L01.a08", "At the corner shop, ask for water. Be polite. *Escribe* what you say.", ["Agua, por favor"], CARD.porFavor, "*Agua, por favor.* (*Un agua, por favor* is fine too.)", {
      pattern: "^(?=.*\\bagua\\b)(?=.*por favor).*$",
      wrong: [{ answer: "Agua", feedback: "Add *por favor*: in Mexico a request without it can sound abrupt.", tag: "cortesia-por-favor" }],
      placeholder: "…, por favor",
    }),
    say("U06.L01.a09", "Someone tells you *¡Muchas gracias!* *Escribe* your answer.", ["De nada"], CARD.deNada, "*De nada*: you're welcome."),
    say("U06.L01.a10", "The shopkeeper hands you your change. Thank them. *Escribe* what you say.", ["Gracias", "Muchas gracias"], CARD.gracias, "*Gracias* or *Muchas gracias*."),
    turn(
      "U06.L01.a11",
      CARD.disculpe,
      "In an office, you need the restroom. Get a stranger's attention politely and ask where it is. *Escribe* what you say.",
      ["Disculpe, ¿dónde está el baño?"],
      "*Disculpe, ¿dónde está el baño?* *Perdón, ¿dónde está el baño?* also works.",
      {
        pattern: "^(disculpe|perd[oó]n|perdone)\\s*,?\\s*¿?\\s*d[oó]nde est[aá] el baño\\s*\\?$",
        wrong: [{ answer: "¿Dónde está el baño?", feedback: "Good question. Start with *Disculpe* to get their attention politely.", tag: "cortesia-situacion" }],
        placeholder: "Disculpe, ¿…?",
      },
    ),
    turn(
      "U06.L01.a12",
      "P03",
      "Una mañana en la ciudad: you're getting off a crowded bus. Write the missing line.",
      ["Con permiso"],
      "*Con permiso.* — *Pase.*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Tú", es: "…" }, { who: "Señora", es: "Pase, pase." }] },
        accepted: [{ answer: "Permiso", feedback: "Right: *Permiso* is common too." }],
        wrong: [{ answer: "Perdón", feedback: "Before passing, *Con permiso*.", tag: "cortesia-situacion" }],
      },
    ),
    sayIt("U06.L01.a14", "P03", "A full bus. Your stop is coming and people stand between you and the door. Say it out loud.", "Con permiso.", ["vowels"], "*Con permiso*: «kohn pehr-MEE-soh». The answer you'll hear: *Pásele* or *Adelante*."),
    {
      id: "U06.L01.a13",
      kind: "wrapup",
      step: 7,
      learned: ["*Con permiso* before passing, *Disculpe* to get attention, *Perdón* after a bump.", "*… por favor* with requests; *Gracias* → *De nada*."],
      comesBack: ["These phrases are in every scene from now on. Next: introducing yourself with *tú* or *usted*."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L02

const L02: Lesson = {
  id: "U06.L02",
  slug: "u06-l02",
  title: "¿Cómo te llamas? ¿Cómo se llama?",
  profile: "PE",
  minutes: "7–9",
  objective: "Introduce yourself, greet and say goodbye, choosing tú or usted in clear situations.",
  version: "1",
  after: ["U01.L09", "U06.L01"],
  activities: [
    {
      id: "U06.L02.a01",
      kind: "explain",
      step: 1,
      title: "Two ways to say “you”",
      concepts: ["P02", CARD.comoTeLlamas, CARD.comoSeLlama, CARD.comoEstas, CARD.comoEsta],
      blocks: [
        {
          kind: "text",
          text: "Spanish has two ways to say *you* to one person. *Tú* is for friends, family, children and people your age in relaxed settings. *Usted* is for people you don't know, older people, and in shops, offices and services.",
        },
        {
          kind: "examples",
          items: [
            { es: "¿Cómo te llamas?", en: "what's your name? (tú)" },
            { es: "¿Cómo se llama?", en: "what's your name? (usted)" },
            { es: "¿Cómo estás?", en: "how are you? (tú)" },
            { es: "¿Cómo está?", en: "how are you? (usted)" },
          ],
        },
        {
          kind: "note",
          text: "In Mexico *usted* is common and warm, not cold. When in doubt, use *usted*. To talk to several people, Mexico always uses *ustedes*. Notice the pairs (*te/se*, *estás/está*); Unit 10 explains them.",
        },
      ],
    },
    {
      id: "U06.L02.a02",
      kind: "explain",
      step: 1,
      title: "Hello, nice to meet you, see you",
      concepts: ["P02", CARD.muchoGusto, CARD.igualmente, CARD.yUsted, CARD.adios, CARD.hastaLuego, CARD.nosVemos, CARD.queLeVayaBien, CARD.queOnda],
      blocks: [
        {
          kind: "dialogue",
          lines: [
            { who: "Lupe", es: "Hola, ¿cómo te llamas?", en: "at a language exchange (tú)" },
            { who: "Sam", es: "Me llamo Sam. ¿Y tú?" },
            { who: "Lupe", es: "Lupe. Mucho gusto." },
            { who: "Sam", es: "Igualmente." },
            { who: "Lupe", es: "Nos vemos." },
          ],
        },
        {
          kind: "dialogue",
          lines: [
            { who: "Recepcionista", es: "Buenos días. ¿Cómo se llama?", en: "at a clinic's front desk (usted)" },
            { who: "Sam", es: "Me llamo Sam Lee." },
            { who: "Recepcionista", es: "Mucho gusto. ¿Cómo está?" },
            { who: "Sam", es: "Bien, gracias. ¿Y usted?" },
            { who: "Recepcionista", es: "Muy bien. Que le vaya bien." },
            { who: "Sam", es: "Gracias, igualmente." },
          ],
        },
        {
          kind: "note",
          text: "*Mucho gusto* is said by everyone, men and women; the answer is *Igualmente*. Goodbyes: *Adiós*, *Hasta luego*, *Nos vemos*. *¿Qué onda?* is a casual hello among young friends: recognise it, but don't use it with strangers or older people.",
        },
      ],
    },
    pick("U06.L02.a03", "P02", "An older woman at a hotel front desk. Which question fits?", ["¿Cómo se llama?", "¿Cómo te llamas?"], 0, "Stranger, older, a service: *usted*. *¿Cómo se llama?*", {
      wrong: { 1: { feedback: "*Tú* with an older stranger sounds too familiar. Use *usted*: *¿Cómo se llama?*", tag: "tu-usted" } },
    }),
    pick("U06.L02.a04", "P02", "A boy of about eight at the park. Which question fits?", ["¿Cómo te llamas?", "¿Cómo se llama?"], 0, "Children: *tú*. *¿Cómo te llamas?*", {
      wrong: { 1: { feedback: "Not wrong, but very formal for a child. With children, *tú*: *¿Cómo te llamas?*", tag: "tu-usted" } },
    }),
    pick("U06.L02.a05", CARD.queOnda, "*¿Qué onda?* is…", ["a casual hello among young friends", "a polite greeting for anyone", "a way to say goodbye"], 0, "*¿Qué onda?* is very informal. Recognise it; with strangers, *Buenos días* or *Buenas tardes*."),
    build("U06.L02.a06", "P02", "Put the introduction in order.", ["Hola, ¿cómo te llamas?", "Me llamo Sam. ¿Y tú?", "Lupe. Mucho gusto.", "Igualmente."], "Question, answer and return question, *mucho gusto*, *igualmente*."),
    say("U06.L02.a07", "A new classmate your age. Ask their name. *Escribe* the question.", ["¿Cómo te llamas?"], CARD.comoTeLlamas, "*¿Cómo te llamas?* with someone your age in a relaxed setting.", {
      accepted: [
        { answer: "Cómo te llamas?", feedback: "Right question. Open it with *¿*." },
        { answer: "¿Cómo se llama?", feedback: "Polite and fine, but with a classmate your age *tú* is usual: *¿Cómo te llamas?*", tag: "tu-usted" },
      ],
      wrong: [{ answer: "¿Cómo te llama?", feedback: "Keep the pair together: *¿Cómo te llamas?* (tú) or *¿Cómo se llama?* (usted).", tag: "tu-usted" }],
    }),
    say("U06.L02.a08", "The receptionist at a doctor's office. Ask her name. *Escribe* the question.", ["¿Cómo se llama?"], CARD.comoSeLlama, "*¿Cómo se llama?* with *usted*: a stranger, at work.", {
      accepted: [{ answer: "Cómo se llama?", feedback: "Right question. Open it with *¿*." }],
      wrong: [{ answer: "¿Cómo te llamas?", feedback: "With a receptionist, *usted*: *¿Cómo se llama?*", tag: "tu-usted" }],
    }),
    say("U06.L02.a09", "Someone says *Mucho gusto*. *Escribe* your answer.", ["Igualmente", "Mucho gusto"], CARD.igualmente, "*Igualmente* (likewise) is the natural answer. *El gusto es mío* is more formal.", {
      accepted: [{ answer: "Mucho gusto también", feedback: "Understood. The natural answer is *Igualmente*." }, { answer: "El gusto es mío", feedback: "Right, and a little formal. *Igualmente* is the everyday answer." }],
    }),
    say("U06.L02.a10", "An older neighbour asks *¿Cómo está?* Say you're fine, thank them, and ask back. *Escribe* your answer.", ["Bien, gracias. ¿Y usted?"], CARD.yUsted, "*Bien, gracias. ¿Y usted?* *Usted* because they asked with *está*.", {
      pattern: "^(muy )?bien,? gracias[.,]? ¿?y usted\\?$",
      wrong: [{ answer: "Bien, gracias. ¿Y tú?", feedback: "They used *usted* (*¿Cómo está?*), so ask back with *usted*: *¿Y usted?*", tag: "tu-usted" }],
      placeholder: "Bien, …",
    }),
    say("U06.L02.a11", "You're leaving a friend's house; you'll see them soon. *Escribe* a goodbye.", ["Nos vemos", "Hasta luego", "Adiós"], CARD.nosVemos, "*Nos vemos*, *Hasta luego* or *Adiós* all work."),
    turn(
      "U06.L02.a12",
      CARD.comoSeLlama,
      "At a hotel front desk, the receptionist (an older woman) has just said *Buenas tardes*. Greet her and ask her name. *Escribe* what you say.",
      ["Buenas tardes. ¿Cómo se llama?"],
      "*Buenas tardes. ¿Cómo se llama?* Greeting for the time of day, then *usted*.",
      {
        pattern: "^(hola,? )?buenas tardes[.,!]? ¿?c[oó]mo se llama( usted)?\\?$",
        wrong: [{ answer: "Buenas tardes. ¿Cómo te llamas?", feedback: "Good greeting. With her, *usted*: *¿Cómo se llama?*", tag: "tu-usted" }],
        placeholder: "Buenas tardes…",
      },
    ),
    sayIt("U06.L02.a14", "P02", "At the hotel front desk, introduce yourself to the older receptionist and ask her name. Say it out loud.", "Buenas tardes. Me llamo… ¿Cómo se llama?", ["melody", "linking"], "With *usted*: *¿Cómo se llama?* Any greeting for the time of day works, and use your own name."),
    {
      id: "U06.L02.a13",
      kind: "wrapup",
      step: 7,
      learned: ["*Tú* with friends, family, children; *usted* with strangers, older people, services. In doubt, *usted*.", "*Mucho gusto* → *Igualmente*; *Bien, gracias. ¿Y usted?*", "*Adiós, Hasta luego, Nos vemos*."],
      comesBack: ["*Tú* and *usted* come back in Unit 10. Next: people and family."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L03

const L03: Lesson = {
  id: "U06.L03",
  slug: "u06-l03",
  title: "Personas y familia",
  profile: "PE",
  minutes: "7–9",
  objective: "Name the people in a family, and people by age, each with el or la.",
  version: "1",
  after: ["U06.L02"],
  activities: [
    {
      id: "U06.L03.a01",
      kind: "explain",
      step: 1,
      title: "Sunday lunch at grandma's",
      concepts: [CARD.familia, CARD.mama, CARD.papa, CARD.hermano, CARD.hermana, CARD.nino, CARD.nina, CARD.abuela, CARD.abuelo],
      blocks: [
        { kind: "text", text: "Lupe shows a family photo from Sunday lunch at her grandmother's house." },
        {
          kind: "examples",
          items: [
            { es: "Es la familia de Lupe.", en: "it's Lupe's family" },
            { es: "Es la abuela, doña Carmen.", en: "it's grandma, doña Carmen" },
            { es: "Es el abuelo, don Rafael.", en: "it's grandpa, don Rafael" },
            { es: "Es la mamá. Es el papá.", en: "it's mom; it's dad" },
            { es: "Beto es el hermano. Lupe es la hermana.", en: "Beto is the brother; Lupe is the sister" },
            { es: "Lupe es la niña. Beto es el niño.", en: "in an old photo: Lupe is the girl, Beto the boy" },
          ],
        },
        {
          kind: "note",
          text: "In everyday Mexican Spanish it's *mamá* and *papá*; *madre* and *padre* are more formal. *Don* and *doña* + a first name show respect to an older person.",
        },
      ],
    },
    {
      id: "U06.L03.a02",
      kind: "explain",
      step: 2,
      title: "Notice: el and la, -o and -a",
      concepts: [CARD.senor, CARD.senora, CARD.amigo, CARD.amiga, CARD.hijo],
      blocks: [
        { kind: "text", text: "Many words come in pairs. Words with *el* often end in *-o*, and words with *la* in *-a*. Not always: *el papá* ends in *-á*. So learn each word with its *el* or *la*." },
        {
          kind: "examples",
          items: [
            { es: "el niño / la niña", en: "boy / girl, child" },
            { es: "el hermano / la hermana", en: "brother / sister" },
            { es: "el amigo / la amiga", en: "friend" },
            { es: "el señor / la señora", en: "man, sir / woman, ma'am" },
            { es: "el hijo / la hija", en: "son / daughter" },
          ],
        },
        {
          kind: "note",
          text: "*El niño* is any child (a boy); *el hijo* is someone's son. *Hermano* and *hija*: the *h* is silent, and the *j* is a breathy h («EE-hah»). *Los papás* means the parents.",
        },
      ],
    },
    check("U06.L03.a03", CARD.papa, "Which one is right?", ["el papá", "la papá"], 0, "*El papá*, even though it ends in *-á*. That's why each word is learned with its article.", {
      wrong: { 1: { feedback: "The ending fools you here: it's *el papá*.", tag: "articulo" } },
    }),
    pick("U06.L03.a04", CARD.hijo, "*El hijo* means…", ["son", "child (any child)", "brother"], 0, "*El hijo*: someone's son. Any child is *el niño* / *la niña*."),
    bank("U06.L03.a15", "basico-familia-y-personas-abuelo", "Label the family tree. Your dad's dad is…", ["el papá", "el abuelo", "el hijo"], 1, "Your parents' father is *el abuelo*; their mother is *la abuela*."),
    noun("U06.L03.a05", "Mom", "la mamá", CARD.mama, "*la mamá*", { answers: ["mamá"] }),
    noun("U06.L03.a06", "The brother", "el hermano", CARD.hermano, "*el hermano*: the *h* is silent."),
    noun("U06.L03.a07", "The sister", "la hermana", CARD.hermana, "*la hermana*"),
    noun("U06.L03.a08", "The girl (a child)", "la niña", CARD.nina, "*la niña*, with ñ.", {
      wrong: [{ answer: "la nina", feedback: "It needs *ñ*: *niña*.", tag: "ñ-omitida" }],
    }),
    noun("U06.L03.a09", "The friend (a man)", "el amigo", CARD.amigo, "*el amigo*; a woman friend is *la amiga*."),
    noun("U06.L03.a10", "The family", "la familia", CARD.familia, "*la familia*"),
    noun("U06.L03.a11", "The man (an adult; also “sir”)", "el señor", CARD.senor, "*el señor*; a woman is *la señora*.", {
      wrong: [{ answer: "el senor", feedback: "It needs *ñ*: *señor*.", tag: "ñ-omitida" }],
    }),
    meaning("U06.L03.a12", "la abuela", CARD.abuela, ["grandmother", "grandma", "the grandmother", "granny"], "*la abuela*: grandmother. *El abuelo*: grandfather."),
    {
      id: "U06.L03.a13",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: CARD.papas,
      direction: "receptiva",
      skill: "Le",
      prompt: "A friend writes about a photo. Who is Rosa? *Escribe* the answer in English.",
      scene: {
        kind: "dialogue",
        lines: [{ who: "Dani", es: "Es mi familia. Es mi mamá, Rosa. Es mi papá, Luis. Y es mi hermano, Toño." }],
      },
      answers: ["his mother", "her mother", "the mother", "mother", "mom", "his mom", "her mom", "dani's mom", "dani's mother", "my mom", "the mom"],
      placeholder: "in English",
      explanation: "*Es mi mamá, Rosa*: Rosa is Dani's mom. (*mi* = my.)",
    },
    {
      id: "U06.L03.a14",
      kind: "wrapup",
      step: 7,
      learned: ["*el señor, la señora, el niño, la niña, el amigo, la amiga, la mamá, el papá, el hermano, la hermana, la familia*", "Words with *el* often end in *-o*, with *la* in *-a*, but not always (*el papá*)."],
      comesBack: ["Unit 8 explains *el* and *la*. Next: numbers from 0 to 10."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L04

const L04: Lesson = {
  id: "U06.L04",
  slug: "u06-l04",
  title: "Los números del 0 al 10",
  profile: "PE",
  minutes: "6–8",
  objective: "Count from 0 to 10, write numbers in figures and in words, and answer ¿Cuántos…?",
  version: "1",
  after: ["U06.L03"],
  activities: [
    {
      id: "U06.L04.a01",
      kind: "explain",
      step: 1,
      title: "Cero to diez",
      concepts: ["F42", CARD.cero, CARD.uno, CARD.dos, CARD.tres, CARD.cuatro, CARD.cinco, CARD.seis, CARD.siete, CARD.ocho, CARD.nueve, CARD.diez],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "0 cero", en: "«SEH-roh»" },
            { es: "1 uno", en: "«OO-noh»" },
            { es: "2 dos", en: "«dohs»" },
            { es: "3 tres", en: "«trehs»" },
            { es: "4 cuatro", en: "«KWAH-troh»" },
            { es: "5 cinco", en: "«SEEN-koh»" },
            { es: "6 seis", en: "«seys»: one syllable" },
            { es: "7 siete", en: "«SYEH-teh»" },
            { es: "8 ocho", en: "«OH-choh»" },
            { es: "9 nueve", en: "«NWEH-beh»" },
            { es: "10 diez", en: "«dyehs»: one syllable" },
          ],
        },
        {
          kind: "note",
          text: "Spellings to learn word by word (Unit 5): *cinco* with c, *seis* with s, *nueve* with v, *diez* with z. *Nueve* (nine) is not *nuevo* (new).",
        },
      ],
    },
    {
      id: "U06.L04.a02",
      kind: "explain",
      step: 2,
      title: "Uno becomes un or una",
      concepts: [CARD.uno, CARD.cuantos],
      blocks: [
        { kind: "text", text: "Before a word, *uno* changes: *un gato*, *una casa*. You only say *uno* when you count or answer." },
        {
          kind: "examples",
          items: [
            { es: "un perro, dos perros", en: "one dog, two dogs" },
            { es: "una niña", en: "one girl" },
            { es: "¿Cuántos tacos? — Tres.", en: "how many tacos? — three" },
            { es: "¿Cuántos? — Uno.", en: "how many? — one" },
          ],
        },
        { kind: "note", text: "Notice *¿Cuántas casas?* with *-as* for *la*-words. No rule yet: just notice it." },
      ],
    },
    pick("U06.L04.a03", CARD.nueve, "Which one is 9?", ["nueve", "nuevo", "diez"], 0, "*Nueve* is 9. *Nuevo* means new."),
    check("U06.L04.a04", CARD.uno, "Which is right?", ["un gato", "uno gato"], 0, "Before a word, *uno* becomes *un*: *un gato*.", {
      wrong: { 1: { feedback: "*Uno* is for counting. Before a word: *un gato*.", tag: "uno-un" } },
    }),
    bank("U06.L04.a15", "tiempo-tres", "Count the cups on the table: ☕ ☕ ☕. *Hay ___ tazas.*", ["dos", "trece", "tres"], 2, "Three cups: *tres tazas*. (*trece* is 13.)"),
    inWords("U06.L04.a05", "5", "cinco", CARD.cinco, "*cinco*, with c (not *sinco*).", { wrong: [{ answer: "sinco", feedback: "Same sound, other letter: *cinco* is written with c.", tag: "ortografia-palabra" }] }),
    inWords("U06.L04.a06", "9", "nueve", CARD.nueve, "*nueve*, with v.", {
      wrong: [
        { answer: "nuebe", feedback: "Same sound, other letter: *nueve* is written with v.", tag: "ortografia-palabra" },
        { answer: "nuevo", feedback: "*Nuevo* means new. Nine is *nueve*.", tag: "nueve-nuevo" },
      ],
    }),
    inWords("U06.L04.a07", "10", "diez", CARD.diez, "*diez*, with z (not *dies*).", { wrong: [{ answer: "dies", feedback: "Same sound, other letter: *diez* is written with z.", tag: "ortografia-palabra" }] }),
    inWords("U06.L04.a08", "6", "seis", CARD.seis, "*seis*: one syllable, «seys»."),
    inWords("U06.L04.a09", "7", "siete", CARD.siete, "*siete*"),
    inWords("U06.L04.a10", "4", "cuatro", CARD.cuatro, "*cuatro*"),
    meaning("U06.L04.a11", "ocho", CARD.ocho, ["8", "eight"], "*ocho*: 8.", { prompt: "*Escribe* this number in figures." , placeholder: "0–10" }),
    meaning("U06.L04.a12", "cero", CARD.cero, ["0", "zero"], "*cero*: 0.", { prompt: "*Escribe* this number in figures.", placeholder: "0–10" }),
    turn(
      "U06.L04.a13",
      CARD.cuantos,
      "At the corner shop, the shopkeeper counts what you're buying. How many limes? *Escribe* the number in words.",
      ["tres"],
      "*Tres limones*: three.",
      { scene: { kind: "dialogue", lines: [{ who: "Tendero", es: "Dos aguas, un pan y tres limones." }, { who: "Tendero", es: "¿Cuántos limones? ¿Tres?" }] } },
    ),
    sayIt("U06.L04.a16", "tiempo-tres", "Count out loud from cero to diez, then back down to cero.", "cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez", ["vowels", "tap"], "*cuatro* and *tres* have one tap; *siete*: «SYEH-teh»."),
    {
      id: "U06.L04.a14",
      kind: "wrapup",
      step: 7,
      learned: ["*cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez*", "*un gato, una casa*; *uno* when counting.", "*¿Cuántos…?*"],
      comesBack: ["Numbers 11–100 arrive in Unit 11, and phone numbers too. Next: colours and the things you carry."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L05

const L05: Lesson = {
  id: "U06.L05",
  slug: "u06-l05",
  title: "Colores y cosas que llevo",
  profile: "PE",
  minutes: "7–9",
  objective: "Name the things you carry and their colours, and identify things with ¿Qué es? — Es un/una…",
  version: "1",
  after: ["U06.L04"],
  activities: [
    {
      id: "U06.L05.a01",
      kind: "explain",
      step: 1,
      title: "Lost and found",
      concepts: [CARD.celular, CARD.llave, CARD.mochila, CARD.libro, CARD.pluma, CARD.lapiz, CARD.cartera],
      blocks: [
        { kind: "text", text: "You empty your backpack onto the lost-and-found table at a school. The person in charge asks *¿Qué es?* (what is it?)." },
        {
          kind: "examples",
          items: [
            { es: "Es un celular.", en: "it's a cell phone" },
            { es: "Es una pluma.", en: "it's a pen" },
            { es: "Es un libro. Es un lápiz.", en: "a book; a pencil" },
            { es: "Es una mochila.", en: "a backpack" },
            { es: "Son las llaves.", en: "the keys (*-s*: more than one)" },
          ],
        },
        {
          kind: "note",
          text: "In Mexico a pen is *la pluma* (it also means feather); *bolígrafo* is understood. A phone is *el celular*. *La cartera* is a wallet. *La computadora* is a computer.",
        },
      ],
    },
    {
      id: "U06.L05.a02",
      kind: "explain",
      step: 2,
      title: "¿De qué color es?",
      concepts: [CARD.rojo, CARD.azul, CARD.verde, CARD.amarillo, CARD.blanco, CARD.negro, CARD.cafeColor],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "rojo", en: "red" },
            { es: "azul", en: "blue" },
            { es: "verde", en: "green" },
            { es: "amarillo", en: "yellow: «ah-mah-REE-yoh»" },
            { es: "blanco", en: "white" },
            { es: "negro", en: "black" },
            { es: "café", en: "brown, in Mexico (marrón in Spain)" },
          ],
        },
        { kind: "text", text: "The colour goes after the thing: *la mochila azul*, *el libro verde*. Notice *el celular negro* but *la mochila negra*, while *azul*, *verde* and *café* don't change. Unit 9 explains it." },
        { kind: "note", text: "*Café* is a drink (Lesson 6) and a colour: two meanings. You'll also see *gris*, *rosa*, *morado* and *naranja*: no need to learn them yet." },
      ],
    },
    check("U06.L05.a03", CARD.mochila, "Which is the Spanish order?", ["la mochila azul", "la azul mochila"], 0, "The colour goes after: *la mochila azul*.", {
      wrong: { 1: { feedback: "That's the English order. In Spanish the colour comes after: *la mochila azul*.", tag: "color-antepuesto" } },
    }),
    pick("U06.L05.a04", CARD.cafeColor, "*Una mochila café* is…", ["a brown backpack", "a coffee backpack", "a black backpack"], 0, "*Café* as a colour is brown, in Mexico."),
    tiles("U06.L05.a16", "basico-escuela-libro", "Someone points at a green book. Answer *¿Qué es?* with the tiles.", ["Es", "un", "libro", "verde"], "*Es un libro verde*: the block *Es un…*, the thing, then its colour."),
    say("U06.L05.a05", "Red — *escribe* the colour in Spanish.", ["rojo", "roja"], CARD.rojo, "*rojo* (*roja* with a *la*-word)."),
    say("U06.L05.a06", "Blue — *escribe* the colour in Spanish.", ["azul"], CARD.azul, "*azul*: the same with *el* and *la*."),
    say("U06.L05.a07", "Yellow — *escribe* the colour in Spanish.", ["amarillo", "amarilla"], CARD.amarillo, "*amarillo*, with ll."),
    say("U06.L05.a08", "Brown, as people say it in Mexico — *escribe* the colour in Spanish.", ["café"], CARD.cafeColor, "*café* (with a mark: *ca-FÉ*).", {
      accepted: [{ answer: "marrón", feedback: "Right in Spain. In Mexico, brown is *café*.", tag: "variante" }],
    }),
    say("U06.L05.a09", "Black — *escribe* the colour in Spanish.", ["negro", "negra"], CARD.negro, "*negro* (*negra* with a *la*-word)."),
    noun("U06.L05.a10", "The cell phone", "el celular", CARD.celular, "*el celular*", { accepted: [{ answer: "el móvil", feedback: "*Móvil* is Spain. In Mexico: *el celular*.", tag: "variante" }] }),
    noun("U06.L05.a11", "The backpack", "la mochila", CARD.mochila, "*la mochila*"),
    noun("U06.L05.a12", "The pencil", "el lápiz", CARD.lapiz, "*el lápiz*: the final *z* says nothing about *el* or *la*.", {
      wrong: [{ answer: "el lapis", feedback: "*Lápiz* ends in z.", tag: "ortografia-palabra" }],
    }),
    say(
      "U06.L05.a13",
      "Someone holds up a pen and asks *¿Qué es?* Answer with the block *Es un…* or *Es una…*.",
      ["Es una pluma"],
      CARD.pluma,
      "*Es una pluma.* In Mexico, a pen is *la pluma*.",
      {
        accepted: [
          { answer: "Es un bolígrafo", feedback: "Understood everywhere. In Mexico people say *una pluma*.", tag: "variante" },
          { answer: "Una pluma", feedback: "Right word. Practise the whole block: *Es una pluma*." },
          { answer: "Es un pluma", feedback: "Right word: it's *una pluma* (a *la*-word).", tag: "articulo" },
        ],
        placeholder: "Es un… / Es una…",
      },
    ),
    turn(
      "U06.L05.a14",
      CARD.mochila,
      "At lost and found: *¿Qué perdió?* (what did you lose?). You lost a blue backpack. *Escribe* your answer with *Es una…*.",
      ["Es una mochila azul"],
      "*Es una mochila azul.* Thing first, then colour.",
      {
        accepted: [{ answer: "Una mochila azul", feedback: "Right. The full block: *Es una mochila azul*." }],
        wrong: [{ answer: "Es una azul mochila", feedback: "The colour goes after the thing: *una mochila azul*.", tag: "color-antepuesto" }],
        placeholder: "Es una…",
      },
    ),
    {
      id: "U06.L05.a15",
      kind: "wrapup",
      step: 7,
      learned: ["*rojo, azul, verde, amarillo, blanco, negro, café*", "*el celular, las llaves, la mochila, el libro, la pluma, el lápiz*", "*¿Qué es? — Es un… / Es una…*; the colour goes after."],
      comesBack: ["Unit 9 explains *negro / negra*. Next: ordering at a café."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L06

const L06: Lesson = {
  id: "U06.L06",
  slug: "u06-l06",
  title: "En el café",
  profile: "PE",
  minutes: "7–9",
  objective: "Name what you order at a café or breakfast, and ask for it — and for the bill — with por favor.",
  version: "1",
  after: ["U06.L05"],
  activities: [
    {
      id: "U06.L06.a01",
      kind: "explain",
      step: 1,
      title: "A neighbourhood café in the morning",
      concepts: [CARD.cafe, CARD.agua, CARD.jugo, CARD.pan, CARD.leche, CARD.taza, CARD.vaso, CARD.plato, CARD.tortilla, CARD.cuenta],
      blocks: [
        { kind: "sign", style: "menu", lines: ["Café americano", "Café con leche", "Café de olla", "Jugo de naranja", "Pan dulce", "Huevos con tortillas"], caption: "The menu on the café wall." },
        {
          kind: "examples",
          items: [
            { es: "el café, la leche, el jugo, el agua", en: "coffee, milk, juice, water" },
            { es: "el pan, la tortilla", en: "bread; tortilla" },
            { es: "una taza de café, un vaso de agua, un plato", en: "a cup of coffee, a glass of water, a plate" },
            { es: "la cuenta", en: "the bill" },
          ],
        },
        {
          kind: "note",
          text: "In Mexico it's *el jugo* (*zumo* is Spain). *La tortilla* is the corn (or flour) tortilla, not the Spanish potato omelette. *Café de olla*, coffee brewed in a clay pot with cinnamon, is a Mexican classic.",
        },
      ],
    },
    {
      id: "U06.L06.a02",
      kind: "explain",
      step: 2,
      title: "Ordering, and el agua",
      concepts: [CARD.agua, CARD.porFavor, CARD.algoMas, CARD.cuenta],
      blocks: [
        {
          kind: "dialogue",
          lines: [
            { who: "Tú", es: "Buenos días. Un café con leche y un pan, por favor." },
            { who: "Mesera", es: "¿Algo más?", en: "anything else?" },
            { who: "Tú", es: "Un jugo, por favor." },
            { who: "Tú", es: "La cuenta, por favor.", en: "later: the bill, please" },
            { who: "Mesera", es: "Aquí tiene." },
            { who: "Tú", es: "Gracias." },
          ],
        },
        { kind: "note", text: "*Agua* uses *el*, but it's a *la*-word: a sound rule you'll learn in Unit 8. For now, learn it as *el agua*." },
      ],
    },
    check("U06.L06.a03", CARD.agua, "Which is right?", ["el agua", "la agua"], 0, "*El agua*. Unit 8 explains why.", {
      wrong: { 1: { feedback: "It looks right, but it's *el agua*.", tag: "el-agua" } },
    }),
    pick("U06.L06.a04", CARD.tortilla, "In Mexico, *una tortilla* is…", ["a flat corn or flour bread", "a potato omelette"], 0, "In Mexico, *la tortilla* is corn (or flour). The potato omelette is Spain's *tortilla española*."),
    pick("U06.L06.a05", CARD.cuenta, "*La cuenta, por favor* means…", ["The bill, please.", "The account, please.", "Count, please."], 0, "At a café, *la cuenta* is the bill."),
    noun("U06.L06.a06", "The coffee", "el café", CARD.cafe, "*el café*, with a mark: *ca-FÉ*."),
    noun("U06.L06.a07", "The water", "el agua", CARD.agua, "*el agua*.", {
      accepted: [{ answer: "la agua", feedback: "Right word. It's *el agua*: Unit 8 explains why.", tag: "el-agua" }],
    }),
    noun("U06.L06.a08", "The juice", "el jugo", CARD.jugo, "*el jugo*", { accepted: [{ answer: "el zumo", feedback: "*Zumo* is Spain. In Mexico: *el jugo*.", tag: "variante" }] }),
    noun("U06.L06.a09", "The milk", "la leche", CARD.leche, "*la leche*: say the final *e*, «LEH-cheh»."),
    noun("U06.L06.a10", "The bread", "el pan", CARD.pan, "*el pan*"),
    noun("U06.L06.a11", "The cup (for coffee)", "la taza", CARD.taza, "*la taza*: *una taza de café*."),
    noun("U06.L06.a12", "The glass (for water)", "el vaso", CARD.vaso, "*el vaso*: *un vaso de agua*."),
    noun("U06.L06.a13", "The bill (at a café)", "la cuenta", CARD.cuenta, "*la cuenta*"),
    turn("U06.L06.a14", CARD.cafe, "Order a coffee, politely. *Escribe* what you say to the waiter.", ["Un café, por favor"], "*Un café, por favor.*", {
      pattern: "^(?=.*caf[eé])(?=.*por favor).*$",
      wrong: [{ answer: "Un café", feedback: "Add *por favor*.", tag: "cortesia-por-favor" }],
      placeholder: "…, por favor",
    }),
    turn("U06.L06.a15", CARD.cuenta, "You've finished. Ask for the bill. *Escribe* what you say.", ["La cuenta, por favor"], "*La cuenta, por favor.*", {
      pattern: "^(?=.*\\bcuenta\\b)(?=.*por favor).*$",
      wrong: [{ answer: "La cuenta", feedback: "Add *por favor*.", tag: "cortesia-por-favor" }],
      placeholder: "…, por favor",
    }),
    {
      id: "U06.L06.a16",
      kind: "wrapup",
      step: 7,
      learned: ["*el café, el agua, el jugo, el pan, la leche, la taza, el vaso, el plato, la tortilla, la cuenta*", "*Un café, por favor.* *La cuenta, por favor.*"],
      comesBack: ["The café comes back as the fonda in Units 13 and 14. Next: the market."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L07

const L07: Lesson = {
  id: "U06.L07",
  slug: "u06-l07",
  title: "En el mercado",
  profile: "PE",
  minutes: "7–9",
  objective: "Name basic fruit and vegetables at a Mexican market and ask for them by the kilo or by number.",
  version: "1",
  after: ["U06.L04", "U06.L06"],
  activities: [
    {
      id: "U06.L07.a01",
      kind: "explain",
      step: 1,
      title: "A fruit and vegetable stall",
      concepts: [CARD.fruta, CARD.jitomate, CARD.aguacate, CARD.frijoles, CARD.chile, CARD.platano, CARD.manzana, CARD.limon, CARD.kilo],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el jitomate", en: "(red) tomato · «hee-toh-MAH-teh»" },
            { es: "el aguacate", en: "avocado · «ah-gwah-KAH-teh»" },
            { es: "el limón", en: "lime: small and green" },
            { es: "el plátano", en: "banana" },
            { es: "la manzana", en: "apple" },
            { es: "el chile", en: "chili pepper · «CHEE-leh»" },
            { es: "los frijoles", en: "beans: almost always plural" },
            { es: "la fruta", en: "fruit" },
          ],
        },
        {
          kind: "note",
          text: "Regional: in central Mexico the red tomato is *el jitomate*, and *el tomate* (or *tomate verde*) is the green tomatillo of salsa verde. In the north and in other countries, *tomate* is the red one. *Jitomate*, *aguacate*, *chile* and *tomate* come from Nahuatl.",
        },
      ],
    },
    {
      id: "U06.L07.a02",
      kind: "explain",
      step: 2,
      title: "Asking at the stall",
      concepts: [CARD.kilo, CARD.porFavor],
      blocks: [
        {
          kind: "dialogue",
          lines: [
            { who: "Tú", es: "Buenas tardes. Un kilo de jitomate, por favor." },
            { who: "Señora", es: "¿Algo más?" },
            { who: "Tú", es: "Cinco limones y un aguacate." },
            { who: "Señora", es: "Aquí tiene." },
          ],
        },
        { kind: "note", text: "Notice the *-s* for more than one: *cinco limones*, *tres aguacates*. *Medio kilo* is half a kilo." },
      ],
    },
    pick("U06.L07.a03", CARD.limon, "At a Mexican market you ask for *limones*. You get…", ["small green limes", "big yellow lemons"], 0, "In Mexico, *el limón* is the small green lime."),
    pick("U06.L07.a04", CARD.jitomate, "In Mexico City you want red tomatoes. The safest word is…", ["jitomate", "tomate"], 0, "In central Mexico, *tomate* can get you the green tomatillo. Ask for *jitomate*."),
    bank("U06.L07.a15", "basico-comida-fruta", "Sort the bag: which one is *not* a fruit?", ["el plátano", "los frijoles", "la manzana"], 1, "*Los frijoles* (beans) aren't fruit; *el plátano* and *la manzana* are."),
    noun("U06.L07.a05", "The (red) tomato, as it's called in central Mexico", "el jitomate", CARD.jitomate, "*el jitomate*: «hee-toh-MAH-teh».", {
      accepted: [{ answer: "el tomate", feedback: "Correct in many places. In central Mexico, *tomate* is often the green tomatillo; for the red one, *jitomate*.", tag: "variante" }],
    }),
    noun("U06.L07.a06", "The avocado", "el aguacate", CARD.aguacate, "*el aguacate*: strong syllable *CA*."),
    noun("U06.L07.a07", "The lime", "el limón", CARD.limon, "*el limón*, with a mark."),
    noun("U06.L07.a08", "The banana", "el plátano", CARD.platano, "*el plátano*: strong syllable *PLÁ*, with a mark.", {
      accepted: [{ answer: "la banana", feedback: "Right in many countries. In Mexico: *el plátano*.", tag: "variante" }],
    }),
    noun("U06.L07.a09", "The apple", "la manzana", CARD.manzana, "*la manzana*"),
    noun("U06.L07.a10", "The beans (they're almost always plural)", "los frijoles", CARD.frijoles, "*los frijoles*"),
    noun("U06.L07.a11", "The fruit", "la fruta", CARD.fruta, "*la fruta*"),
    turn("U06.L07.a12", CARD.kilo, "Ask the woman at the stall for a kilo of red tomatoes, politely. *Escribe* what you say.", ["Un kilo de jitomate, por favor"], "*Un kilo de jitomate, por favor.*", {
      pattern: "^(?=.*\\bkilo\\b)(?=.*(ji)?tomates?)(?=.*por favor).*$",
      wrong: [{ answer: "Un kilo de jitomate", feedback: "Add *por favor*.", tag: "cortesia-por-favor" }],
      placeholder: "Un kilo de…",
    }),
    turn("U06.L07.a13", CARD.aguacate, "For guacamole you need three avocados. Ask for them. *Escribe* what you say.", ["Tres aguacates, por favor"], "*Tres aguacates, por favor.* Notice the *-s*.", {
      pattern: "^(?=.*tres aguacates?)(?=.*por favor).*$",
      accepted: [{ answer: "Tres aguacates", feedback: "Right. Add *por favor* to sound friendly." }],
      placeholder: "Tres…",
    }),
    {
      id: "U06.L07.a14",
      kind: "wrapup",
      step: 7,
      learned: ["*la fruta, el jitomate, el aguacate, los frijoles, el chile, el plátano, la manzana, el limón, el kilo*", "*Un kilo de jitomate, por favor.*", "*Limón* is a lime; *jitomate* the red tomato (central Mexico)."],
      comesBack: ["The market comes back in Units 13 and 14. Next: Lupe's house, and *hay*."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L08

const L08: Lesson = {
  id: "U06.L08",
  slug: "u06-l08",
  title: "En casa",
  profile: "PE",
  minutes: "7–9",
  objective: "Name the rooms and basic furniture of a house, and say what there is in a room with Hay…",
  version: "1",
  after: ["U06.L04"],
  activities: [
    {
      id: "U06.L08.a01",
      kind: "explain",
      step: 1,
      title: "Lupe's house on a video call",
      concepts: [CARD.casa, CARD.cuarto, CARD.cocina, CARD.bano, CARD.cama, CARD.mesa, CARD.silla, CARD.puerta, CARD.ventana, CARD.recamara],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "la casa", en: "the house, home" },
            { es: "la cocina", en: "the kitchen" },
            { es: "el baño", en: "the bathroom" },
            { es: "el cuarto", en: "the room; the bedroom" },
            { es: "la cama, la mesa, la silla", en: "bed, table, chair" },
            { es: "la puerta, la ventana", en: "door, window" },
          ],
        },
        { kind: "note", text: "*El cuarto* is any room, and in everyday speech the bedroom. *La recámara* is the Mexican word for bedroom; *la sala* is the living room." },
      ],
    },
    {
      id: "U06.L08.a02",
      kind: "explain",
      step: 2,
      title: "Hay: there is, there are",
      concepts: [CARD.hay],
      blocks: [
        { kind: "text", text: "*Hay* means both *there is* and *there are*, and it doesn't change. The *h* is silent: one syllable, «eye»." },
        {
          kind: "examples",
          items: [
            { es: "En la cocina hay una mesa y cuatro sillas.", en: "in the kitchen there's a table and four chairs" },
            { es: "Hay una cama en el cuarto.", en: "there's a bed in the room" },
            { es: "¿Hay baño? — Sí, hay un baño.", en: "is there a bathroom? — yes, there's one" },
          ],
        },
        { kind: "note", text: "Don't mix blocks: not *Es hay*. *Es una mesa* (it's a table) / *Hay una mesa* (there's a table)." },
      ],
    },
    pick("U06.L08.a03", CARD.hay, "*Hay dos sillas* means…", ["There are two chairs.", "There is one chair.", "It's two chairs."], 0, "*Hay*: there is / there are."),
    check("U06.L08.a04", CARD.hay, "Which is right?", ["Hay una cama.", "Es hay una cama."], 0, "*Hay una cama.* *Hay* on its own does the work.", {
      wrong: { 1: { feedback: "Use one block: *Hay una cama* (there's a bed).", tag: "bloque-mezclado" } },
    }),
    bank("U06.L08.a15", "verbos-hay", "Two chairs in the kitchen. Complete with a tile: *Hay ___ sillas.*", ["dos", "una", "un"], 0, "*Hay dos sillas*: *hay* works for one thing and for many."),
    noun("U06.L08.a05", "The kitchen", "la cocina", CARD.cocina, "*la cocina*; to cook is *cocinar*."),
    noun("U06.L08.a06", "The bed", "la cama", CARD.cama, "*la cama*"),
    noun("U06.L08.a07", "The chair", "la silla", CARD.silla, "*la silla*, with ll."),
    noun("U06.L08.a08", "The door", "la puerta", CARD.puerta, "*la puerta*"),
    noun("U06.L08.a09", "The window", "la ventana", CARD.ventana, "*la ventana*, with v."),
    noun("U06.L08.a10", "The room (or the bedroom)", "el cuarto", CARD.cuarto, "*el cuarto*", {
      accepted: [{ answer: "la recámara", feedback: "Right for bedroom: *la recámara* is very Mexican. *El cuarto* is any room." }],
    }),
    noun("U06.L08.a11", "The table", "la mesa", CARD.mesa, "*la mesa*"),
    say("U06.L08.a12", "In a room there's one bed. Say it with *Hay*. *Escribe* the sentence.", ["Hay una cama"], CARD.hay, "*Hay una cama.*", {
      accepted: [{ answer: "Hay un cama", feedback: "Right. It's *una cama* (a *la*-word).", tag: "articulo" }],
      wrong: [{ answer: "Es una cama", feedback: "*Es una cama* is “it's a bed”. For “there's a bed”: *Hay una cama*.", tag: "bloque-mezclado" }],
      placeholder: "Hay…",
    }),
    turn(
      "U06.L08.a13",
      CARD.hay,
      "A friend wants to rent a room and texts *¿Hay ventana?* The room in the photo has a window. *Escribe* your answer.",
      ["Sí, hay una ventana"],
      "*Sí, hay una ventana.* (*Sí, hay* alone also answers.)",
      { pattern: "^s[ií],? hay( una| 1| dos| 2)? ventanas?$", placeholder: "Sí, hay…" },
    ),
    {
      id: "U06.L08.a14",
      kind: "wrapup",
      step: 7,
      learned: ["*la casa, el cuarto, la cocina, el baño, la cama, la mesa, la silla, la puerta, la ventana*", "*Hay…*: there is, there are."],
      comesBack: ["*Hay* comes back in Unit 11. Next: the neighbourhood and animals."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L09

const L09: Lesson = {
  id: "U06.L09",
  slug: "u06-l09",
  title: "Lugares y animales del barrio",
  profile: "PE",
  minutes: "7–9",
  objective: "Name places in a neighbourhood and common animals, and say what there is in a place.",
  version: "1",
  after: ["U06.L08"],
  activities: [
    {
      id: "U06.L09.a01",
      kind: "explain",
      step: 1,
      title: "Lupe's neighbourhood",
      concepts: [CARD.tienda, CARD.mercado, CARD.escuela, CARD.parque, CARD.banco, CARD.farmacia, CARD.calle, CARD.camion],
      blocks: [
        { kind: "sign", style: "street", lines: ["Farmacia", "Escuela Primaria", "Parque Hidalgo", "Mercado"], caption: "Signs on Lupe's street." },
        {
          kind: "examples",
          items: [
            { es: "la tienda, el mercado", en: "shop; market" },
            { es: "la escuela, el parque", en: "school; park" },
            { es: "el banco, la farmacia", en: "bank; pharmacy · «fahr-MAH-syah»" },
            { es: "la calle", en: "street" },
            { es: "En el barrio hay una escuela, un parque y una farmacia.", en: "in the neighbourhood there's a school, a park and a pharmacy" },
          ],
        },
        {
          kind: "note",
          text: "In Mexico, *la tiendita* is the little corner shop. *El camión* is the city bus, and *el carro* is a car. In the park, a bench is *la banca*; *el banco* is the bank.",
        },
      ],
    },
    {
      id: "U06.L09.a02",
      kind: "explain",
      step: 1,
      title: "A weekend on a ranch",
      concepts: [CARD.perro, CARD.gato, CARD.pajaro, CARD.caballo, CARD.vaca, CARD.pez, CARD.pescado],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el perro, el gato", en: "dog, cat" },
            { es: "el pájaro", en: "bird · «PAH-hah-roh»" },
            { es: "el caballo, la vaca", en: "horse, cow" },
            { es: "el pez", en: "fish (alive)" },
            { es: "En el rancho hay caballos y vacas.", en: "on the ranch there are horses and cows" },
          ],
        },
        { kind: "note", text: "*El pez* swims; the fish you eat is *el pescado*. Words that don't end in *-o* or *-a* (*el parque*, *la calle*, *el pez*) need their article learned with them." },
      ],
    },
    pick("U06.L09.a03", CARD.pescado, "At a restaurant you want fish to eat. You ask for…", ["pescado", "pez"], 0, "To eat: *el pescado*. *El pez* is the live one."),
    pick("U06.L09.a04", CARD.banco, "In the park, you sit on…", ["la banca", "el banco"], 0, "In Mexico a bench is *la banca*; *el banco* is the bank."),
    noun("U06.L09.a05", "The shop", "la tienda", CARD.tienda, "*la tienda*; the little corner shop is *la tiendita*."),
    noun("U06.L09.a06", "The school", "la escuela", CARD.escuela, "*la escuela*"),
    noun("U06.L09.a07", "The park", "el parque", CARD.parque, "*el parque*"),
    noun("U06.L09.a08", "The pharmacy", "la farmacia", CARD.farmacia, "*la farmacia*: strong syllable *MA*, no mark."),
    noun("U06.L09.a09", "The street", "la calle", CARD.calle, "*la calle*"),
    noun("U06.L09.a10", "The dog", "el perro", CARD.perro, "*el perro*, with the rolled rr."),
    noun("U06.L09.a11", "The bird", "el pájaro", CARD.pajaro, "*el pájaro*: strong syllable *PÁ*, so a mark."),
    noun("U06.L09.a12", "The horse", "el caballo", CARD.caballo, "*el caballo*, with ll."),
    noun("U06.L09.a13", "The fish (alive, in the water)", "el pez", CARD.pez, "*el pez*", {
      accepted: [{ answer: "el pescado", feedback: "That's fish to eat. Alive, in the water: *el pez*.", tag: "pez-pescado" }],
    }),
    {
      id: "U06.L09.a14",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: CARD.farmacia,
      direction: "receptiva",
      skill: "Le",
      prompt: "A neighbour writes about the street. Which place is next to the park? *Escribe* it in English.",
      scene: { kind: "dialogue", lines: [{ who: "Vecino", es: "En mi calle hay una tienda y una escuela. Y aquí, en el parque, hay una farmacia." }] },
      answers: ["pharmacy", "a pharmacy", "the pharmacy", "drugstore", "a drugstore", "the drugstore", "chemist", "a chemist"],
      placeholder: "in English",
      explanation: "*En el parque, hay una farmacia*: a pharmacy.",
    },
    turn("U06.L09.a15", CARD.hay, "What's in your neighbourhood? *Escribe* one sentence with *Hay…* and a place from this lesson.", ["Hay un parque"], "Any place from the lesson works: *Hay un parque*, *Hay una farmacia*…", {
      pattern: "^hay (un|una|dos|tres|cuatro|cinco|[0-9]+) ?(tiendas?|tienditas?|mercados?|escuelas?|parques?|bancos?|farmacias?|calles?|caf[eé]s?)( y .*)?$",
      placeholder: "Hay…",
    }),
    {
      id: "U06.L09.a16",
      kind: "wrapup",
      step: 7,
      learned: ["*la tienda, el mercado, la escuela, el parque, el banco, la farmacia, la calle*", "*el perro, el gato, el pájaro, el caballo, la vaca, el pez*", "*el pez* alive, *el pescado* to eat."],
      comesBack: ["Places come back with *voy al mercado* in Unit 10. Next: days of the week."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L10

const L10: Lesson = {
  id: "U06.L10",
  slug: "u06-l10",
  title: "Hoy, mañana: días y partes del día",
  profile: "PE",
  minutes: "7–9",
  objective: "Say what day it is, write the days with a small letter, and tell mañana from la mañana.",
  version: "1",
  after: ["U03.L07", "U06.L02"],
  activities: [
    {
      id: "U06.L10.a01",
      kind: "explain",
      step: 1,
      title: "The calendar on Lupe's fridge",
      concepts: ["F41", CARD.dia, CARD.lunes, CARD.martes, CARD.miercoles, CARD.jueves, CARD.viernes, CARD.sabado, CARD.domingo, CARD.queDiaEsHoy],
      blocks: [
        { kind: "sign", style: "cafe", lines: ["lunes: escuela", "miércoles: trabajo", "sábado en la mañana: mercado", "domingo: comida con la abuela"], caption: "Lupe's week." },
        {
          kind: "examples",
          items: [
            { es: "lunes, martes, miércoles, jueves, viernes, sábado, domingo", en: "Monday … Sunday" },
            { es: "¿Qué día es hoy? — Hoy es martes.", en: "what day is it today? — today is Tuesday" },
            { es: "el lunes", en: "on Monday: no word for “on”" },
          ],
        },
        {
          kind: "note",
          text: "Days take a small letter: *lunes*, not *Lunes*, unless they start a sentence. *Miércoles* and *sábado* have accent marks. *El día* (day) takes *el* even though it ends in *-a*: that's why it's *buenos días*.",
        },
      ],
    },
    {
      id: "U06.L10.a02",
      kind: "explain",
      step: 2,
      title: "Mañana or la mañana?",
      concepts: [CARD.manana, CARD.tarde, CARD.noche, CARD.hoy, CARD.ayer],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "mañana", en: "tomorrow" },
            { es: "la mañana", en: "the morning" },
            { es: "mañana en la mañana", en: "tomorrow morning" },
            { es: "en la tarde, en la noche", en: "in the afternoon, at night" },
            { es: "hoy, ayer", en: "today, yesterday" },
          ],
        },
        { kind: "note", text: "Greetings follow the parts of the day: *buenos días* in the morning, *buenas tardes* from midday, *buenas noches* after dark. *Tarde* also means late." },
      ],
    },
    pick("U06.L10.a03", CARD.manana, "*Nos vemos mañana.* When do you see each other?", ["tomorrow", "this morning"], 0, "*Mañana* on its own: tomorrow."),
    check("U06.L10.a04", "F41", "Which is written right in the middle of a sentence?", ["Hoy es lunes.", "Hoy es Lunes."], 0, "Days take a small letter: *lunes*.", {
      wrong: { 1: { feedback: "In Spanish, days take a small letter.", tag: "dia-mayuscula" } },
    }),
    build("U06.L10.a05", CARD.dia, "Put the days in order, starting on Monday.", ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"], "In Mexico the week starts on *lunes*."),
    day("U06.L10.a06", "Wednesday — *escribe* the day in Spanish.", "miércoles", CARD.miercoles, "*miércoles*: «MYEHR-koh-lehs», with a mark."),
    day("U06.L10.a07", "Saturday — *escribe* the day in Spanish.", "sábado", CARD.sabado, "*sábado*, with a mark on *SÁ*."),
    day("U06.L10.a08", "Thursday — *escribe* the day in Spanish.", "jueves", CARD.jueves, "*jueves*"),
    day("U06.L10.a09", "Sunday — *escribe* the day in Spanish.", "domingo", CARD.domingo, "*domingo*"),
    day("U06.L10.a10", "Today is Tuesday. Someone asks *¿Qué día es hoy?* *Escribe* your answer.", "Hoy es martes", CARD.queDiaEsHoy, "*Hoy es martes.* Capital *H* to start; small *m*.", {
      answers: ["Hoy es martes", "hoy es martes", "Martes", "martes"],
      wrong: [{ answer: "Hoy es Martes", feedback: "Days take a small letter: *Hoy es martes*.", tag: "dia-mayuscula" }],
      placeholder: "Hoy es…",
    }),
    day("U06.L10.a11", "Today is Friday. What day is tomorrow? Answer with *Mañana es…*.", "Mañana es sábado", CARD.sabado, "*Mañana es sábado.*", {
      answers: ["Mañana es sábado", "mañana es sábado", "Sábado", "sábado"],
      wrong: [{ answer: "Mañana es Sábado", feedback: "Days take a small letter: *sábado*.", tag: "dia-mayuscula" }],
      placeholder: "Mañana es…",
    }),
    meaning("U06.L10.a12", "el sábado en la mañana", CARD.manana, ["saturday morning", "on saturday morning", "saturday in the morning", "on saturday in the morning", "in the morning on saturday"], "*La mañana*, with *la*, is the morning: Saturday morning.", {
      prompt: "*Escribe* what this means, in English.",
      wrong: [{ answer: "saturday tomorrow", feedback: "With *la*, *la mañana* is the morning: Saturday morning.", tag: "manana-la-manana" }],
    }),
    turn("U06.L10.a13", CARD.viernes, "Your friend asks when you'll see each other. Say *see you on Friday* with *Nos vemos el…*.", ["Nos vemos el viernes"], "*Nos vemos el viernes.* *El* does the job of “on”.", {
      caseSensitive: false,
      wrong: [{ answer: "Nos vemos en viernes", feedback: "No *en* with days: *el viernes*.", tag: "en-dia" }],
      placeholder: "Nos vemos el…",
    }),
    {
      id: "U06.L10.a14",
      kind: "wrapup",
      step: 7,
      learned: ["*lunes … domingo*, with a small letter; *miércoles*, *sábado* with marks.", "*¿Qué día es hoy? — Hoy es…*", "*mañana* = tomorrow; *la mañana* = the morning."],
      comesBack: ["Days and months come back in Units 12 and 13. Next: action words."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L11

const L11: Lesson = {
  id: "U06.L11",
  slug: "u06-l11",
  title: "Palabras de acción: lo que hacemos",
  profile: "PE",
  minutes: "7–9",
  objective: "Recognise twelve everyday actions, and write the eight main ones from their meaning.",
  version: "1",
  after: ["U06.L10"],
  activities: [
    {
      id: "U06.L11.a01",
      kind: "explain",
      step: 1,
      title: "A day at the community centre",
      concepts: [CARD.comer, CARD.tomar, CARD.dormir, CARD.trabajar, CARD.estudiar, CARD.hablar, CARD.leer, CARD.escribir],
      blocks: [
        { kind: "text", text: "These are action words in their dictionary form: *comer* (to eat), *hablar* (to speak). Unit 10 shows how they change (*como, comes…*). For now, learn what they mean, with the words that go with them." },
        {
          kind: "examples",
          items: [
            { es: "comer tacos", en: "to eat tacos" },
            { es: "tomar agua, tomar café", en: "to drink water, coffee" },
            { es: "leer un libro", en: "to read a book" },
            { es: "escribir en la computadora", en: "to write on the computer" },
            { es: "hablar español, estudiar español", en: "to speak, to study Spanish" },
            { es: "trabajar en una tienda", en: "to work in a shop" },
            { es: "dormir en la cama", en: "to sleep in the bed" },
          ],
        },
        { kind: "note", text: "In Mexico you *tomar* a drink: *tomar agua*. *Beber* is understood, but more formal or written. *Leer* has two syllables, «leh-EHR»; *hablar* has a silent h." },
      ],
    },
    {
      id: "U06.L11.a02",
      kind: "explain",
      step: 2,
      title: "Four more to recognise",
      concepts: [CARD.caminar, CARD.escuchar, CARD.vivir, CARD.beber],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "caminar en el parque", en: "to walk in the park" },
            { es: "escuchar música", en: "to listen to music" },
            { es: "vivir en México", en: "to live in Mexico" },
            { es: "beber", en: "to drink (more formal)" },
          ],
        },
        { kind: "note", text: "The app's instructions come from these words: *Escucha* (from *escuchar*), *Lee* (*leer*), *Escribe* (*escribir*), *Habla* (*hablar*)." },
      ],
    },
    pick("U06.L11.a03", CARD.tomar, "In Mexico, “to drink water” is usually…", ["tomar agua", "comer agua"], 0, "*Tomar agua.* (*Beber agua* is understood too.)"),
    pick("U06.L11.a04", CARD.escuchar, "The instruction *Escucha* comes from…", ["escuchar (to listen)", "escribir (to write)", "estudiar (to study)"], 0, "*Escucha*: listen."),
    say("U06.L11.a05", "To eat — *escribe* the action word in Spanish.", ["comer"], CARD.comer, "*comer*: *comer tacos*."),
    say("U06.L11.a06", "To drink (as people say it in Mexico) — *escribe* the action word in Spanish.", ["tomar"], CARD.tomar, "*tomar*: *tomar agua, tomar café*.", {
      accepted: [{ answer: "beber", feedback: "Correct and understood. In everyday Mexican Spanish, *tomar* is more usual.", tag: "variante" }],
    }),
    say("U06.L11.a07", "To sleep — *escribe* the action word in Spanish.", ["dormir"], CARD.dormir, "*dormir*: *dormir en la cama*."),
    say("U06.L11.a08", "To work — *escribe* the action word in Spanish.", ["trabajar"], CARD.trabajar, "*trabajar*: *trabajar en un banco*."),
    say("U06.L11.a09", "To speak — *escribe* the action word in Spanish.", ["hablar"], CARD.hablar, "*hablar*, with a silent h.", {
      wrong: [{ answer: "ablar", feedback: "Silent, but written: *hablar*.", tag: "h-omitida" }],
    }),
    say("U06.L11.a10", "To read — *escribe* the action word in Spanish.", ["leer"], CARD.leer, "*leer*: two e's, two syllables."),
    say("U06.L11.a11", "To write — *escribe* the action word in Spanish.", ["escribir"], CARD.escribir, "*escribir*: *escribir en la computadora*."),
    say("U06.L11.a12", "To study — *escribe* the action word in Spanish.", ["estudiar"], CARD.estudiar, "*estudiar*: *estudiar español*."),
    meaning("U06.L11.a13", "vivir", CARD.vivir, ["to live", "live", "living"], "*vivir*: to live. *Vivir en Querétaro*."),
    meaning("U06.L11.a14", "caminar", CARD.caminar, ["to walk", "walk", "walking"], "*caminar*: to walk. *Caminar en el parque*."),
    {
      id: "U06.L11.a15",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: CARD.leer,
      direction: "receptiva",
      skill: "Le",
      prompt: "The community centre board. Ana wants to read. Which room does she go to? *Escribe* the number.",
      scene: { kind: "sign", style: "clinic", lines: ["Sala 1: hablar inglés y español", "Sala 2: leer", "Sala 3: escuchar música", "Sala 4: comer"], caption: "Centro comunitario: hoy." },
      answers: ["2", "dos", "sala 2", "sala dos", "room 2"],
      placeholder: "Sala…",
      explanation: "*Sala 2: leer*: reading.",
    },
    {
      id: "U06.L11.a16",
      kind: "wrapup",
      step: 7,
      learned: ["*comer, tomar, dormir, trabajar, estudiar, hablar, leer, escribir*", "Recognise *beber, caminar, escuchar, vivir*.", "In Mexico: *tomar agua*."],
      comesBack: ["Unit 7 shows these are verbs; Unit 10 shows how they change. Next: the check of Unit 6, after at least a day."],
    },
  ],
};

// ---------------------------------------------------------------------------
// U06.L12

const L12: Lesson = {
  id: "U06.L12",
  slug: "u06-l12",
  title: "Comprobación de la Unidad 6",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, without help, the courtesy, words, numbers, days and blocks of Unit 6, in new scenes.",
  version: "1",
  after: ["U06.L11"],
  spacedDays: 1,
  activities: [
    {
      id: "U06.L12.a01",
      kind: "explain",
      step: 1,
      title: "The check of Unit 6",
      concepts: [],
      blocks: [
        { kind: "text", text: "New scenes: a birthday party, a juice stand, a post office, a sports shop, someone else's calendar. Write each answer without options or hints." },
        { kind: "note", text: "The result tells you what to review. It isn't a pass or fail. Words from other regions (*tomate*, *banana*, *bolígrafo*) are accepted with a note. Your place is saved if you stop." },
      ],
    },
    say("U06.L12.a02", "At a birthday party, an older man is introduced to you. Ask his name. *Escribe* the question.", ["¿Cómo se llama?"], CARD.comoSeLlama, "*¿Cómo se llama?* (*usted*: older, a stranger).", {
      step: 5,
      accepted: [{ answer: "Cómo se llama?", feedback: "Right. Open it with *¿*." }],
      wrong: [{ answer: "¿Cómo te llamas?", feedback: "With an older stranger, *usted*: *¿Cómo se llama?*", tag: "tu-usted" }],
    }),
    say("U06.L12.a03", "His grandson, about six, says hi. Ask his name. *Escribe* the question.", ["¿Cómo te llamas?"], CARD.comoTeLlamas, "*¿Cómo te llamas?* (*tú* with a child).", {
      accepted: [
        { answer: "Cómo te llamas?", feedback: "Right. Open it with *¿*." },
        { answer: "¿Cómo se llama?", feedback: "Polite, but with a child *tú* is natural: *¿Cómo te llamas?*", tag: "tu-usted" },
      ],
    }),
    say("U06.L12.a04", "You need to get past people to reach the cake. *Escribe* what you say.", ["Con permiso"], CARD.conPermiso, "*Con permiso.*", {
      accepted: [{ answer: "Permiso", feedback: "Right: *Permiso* is common too." }],
      wrong: [{ answer: "Perdón", feedback: "Before passing, *Con permiso*.", tag: "cortesia-situacion" }],
    }),
    turn("U06.L12.a05", CARD.jugo, "At a juice stand, order an orange juice politely. (*naranja* = orange) *Escribe* what you say.", ["Un jugo de naranja, por favor"], "*Un jugo de naranja, por favor.*", {
      pattern: "^(?=.*\\bjugo\\b)(?=.*naranja)(?=.*por favor).*$",
      accepted: [{ answer: "Un zumo de naranja, por favor", feedback: "*Zumo* is Spain. In Mexico: *jugo*.", tag: "variante" }],
      wrong: [{ answer: "Un jugo de naranja", feedback: "Add *por favor*.", tag: "cortesia-por-favor" }],
      placeholder: "…, por favor",
    }),
    noun("U06.L12.a06", "The glass (for juice)", "el vaso", CARD.vaso, "*el vaso*: *un vaso de jugo*."),
    noun("U06.L12.a07", "The sister", "la hermana", CARD.hermana, "*la hermana*"),
    noun("U06.L12.a08", "The key (one)", "la llave", CARD.llave, "*la llave*; more than one, *las llaves*."),
    say("U06.L12.a09", "At a sports shop: someone holds up a book and asks *¿Qué es?* Answer with the block.", ["Es un libro"], CARD.libro, "*Es un libro.*", {
      accepted: [{ answer: "Un libro", feedback: "Right. The whole block: *Es un libro*." }, { answer: "Es una libro", feedback: "Right word: *un libro* (an *el*-word).", tag: "articulo" }],
      placeholder: "Es un…",
    }),
    say("U06.L12.a10", "In the shop there are two chairs. Say it with *Hay*.", ["Hay dos sillas"], CARD.silla, "*Hay dos sillas.*", {
      accepted: [{ answer: "Hay 2 sillas", feedback: "Right. In words: *dos*." }],
      wrong: [{ answer: "Hay dos silla", feedback: "Two of them: *sillas*, with *-s*.", tag: "plural-s" }],
      placeholder: "Hay…",
    }),
    inWords("U06.L12.a11", "7", "siete", CARD.siete, "*siete*", { step: 5 }),
    inWords("U06.L12.a12", "10", "diez", CARD.diez, "*diez*, with z.", { wrong: [{ answer: "dies", feedback: "*diez* is written with z.", tag: "ortografia-palabra" }] }),
    day("U06.L12.a13", "On Marta's calendar: *jueves: dentista*. Today is Wednesday. When does Marta go to the dentist? *Escribe* the day.", "mañana", CARD.manana, "*Mañana*, Thursday: *jueves*.", {
      answers: ["mañana", "Mañana", "jueves", "el jueves", "mañana jueves", "mañana, jueves"],
      wrong: [{ answer: "Jueves", feedback: "Right day, but days take a small letter: *jueves*.", tag: "dia-mayuscula" }],
      placeholder: "el día",
    }),
    meaning("U06.L12.a14", "trabajar en la mañana", CARD.trabajar, ["to work in the morning", "work in the morning", "working in the morning"], "*Trabajar en la mañana*: to work in the morning.", {
      prompt: "*Escribe* what this means, in English.",
      wrong: [{ answer: "to work tomorrow", feedback: "*La mañana*, with *la*, is the morning.", tag: "manana-la-manana" }],
    }),
    turn("U06.L12.a15", CARD.hastaLuego, "At the post office, you say goodbye to the older woman at the counter, wishing her well. *Escribe* what you say.", ["Que le vaya bien"], "*Que le vaya bien* (usted). *Hasta luego* or *Adiós* also work.", {
      answers: ["Que le vaya bien", "Hasta luego", "Adiós", "Gracias, que le vaya bien", "Gracias, hasta luego", "Gracias, adiós"],
      accepted: [{ answer: "Que te vaya bien", feedback: "Kind, but with her *usted*: *Que le vaya bien*.", tag: "tu-usted" }],
      placeholder: "…",
    }),
    {
      id: "U06.L12.a16",
      kind: "wrapup",
      step: 7,
      learned: ["Courtesy, *tú* and *usted*, words with *el/la*, numbers, days and the blocks *Es un…* and *Hay…*, in new scenes."],
      comesBack: ["Every word here comes back in Units 7 to 9, which explain what kind of word each one is, *el* and *la*, and colours that change."],
    },
  ],
};

export const UNIT_06: Unit = {
  id: "U06",
  slug: "u06",
  number: 6,
  level: "pre-a1",
  course: "PA.2",
  title: "Vocabulario cotidiano fundamental",
  english: "Everyday words",
  purpose:
    "Your first words by meaning and use, in everyday scenes in Mexico: courtesy, tú and usted, family, numbers to ten, colours, the café, the market, home, the neighbourhood, the days and everyday actions. Each noun with its el or la.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12],
};
