// Unit 8 — Artículos, sustantivos, género y número (Course PA.2, Pre-A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §3, Unidad 8 (U08.L01–L10).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// From here the article is the objective, so a wrong el/la is wrong (unlike
// Unit 6). Still "Pre-A1 grammar" (C05-M1): evidence on G01–G03 is recorded,
// but gender, number and agreement reach mastery only through use in A1.
// Nouns written with their article count as vocabulary; capitals on names
// and small letters on days (F41) can reach mastery here, being spelling.
import { bank, check, meaning, pick, say, tiles } from "../build";
import type { Lesson, OrderActivity, TypeActivity, Unit } from "../types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_08_CONTENT_KEY = "sobremesa-lesson-content-u08";

const CARD = {
  ciudad: "basico-lugares-ciudad",
  pais: "basico-lugares-pais",
  calle: "viaje-calle",
  perro: "animales-perro",
  gato: "animales-gato",
  libro: "basico-escuela-libro",
  mesa: "ciudad-mesa",
  plato: "basico-cocina-y-utensilios-plato",
  taza: "basico-cocina-y-utensilios-taza",
  vaso: "basico-cocina-y-utensilios-vaso",
  silla: "ciudad-silla",
  celular: "basico-la-casa-celular",
  cocina: "ciudad-cocina",
  cuarto: "ciudad-cuarto",
  sol: "tiempo-sol",
  luna: "basico-naturaleza-y-clima-luna",
  leche: "mercado-leche",
  cafe: "comida-cafe",
  noche: "basico-tiempo-y-calendario-noche",
  parque: "basico-lugares-parque",
  pan: "comida-pan",
  limon: "comida-limon",
  lapiz: "basico-escuela-lapiz",
  luz: "basico-la-casa-luz",
  leccion: "v-leccion",
  cancion: "basico-bebes-y-ninos-cancion",
  queso: "comida-queso",
  sopa: "basico-comida-sopa",
  universidad: "basico-lugares-universidad",
  estacion: "viaje-estacion",
  zapatos: "ropa-zapatos",
  dia: "tiempo-dia",
  mapa: "medio-viajes-mapa",
  problema: "basico-trabajo-y-dinero-problema",
  mano: "cuerpo-mano",
  foto: "v-foto",
  moto: "basico-transporte-y-direcciones-moto",
  agua: "comida-agua",
  aguaFresca: "mercado-agua-fresca",
  abuela: "basico-familia-y-personas-abuela",
  abuelo: "basico-familia-y-personas-abuelo",
  amiga: "basico-familia-y-personas-amiga",
  nino: "gente-nino",
  nina: "basico-familia-y-personas-nina",
  hermano: "gente-hermano",
  hermana: "gente-hermana",
  hijo: "gente-hijo",
  hija: "gente-hija",
  senor: "basico-familia-y-personas-senor",
  senora: "basico-familia-y-personas-senora",
  estudiante: "gente-estudiante",
  cantante: "extra-personas-y-sociedad-cantante",
  hombre: "basico-familia-y-personas-hombre",
  mujer: "basico-familia-y-personas-mujer",
  doctor: "basico-salud-doctor",
  persona: "basico-familia-y-personas-persona",
  mama: "basico-familia-y-personas-mama",
  papa: "basico-familia-y-personas-papa",
  papas: "basico-familia-y-personas-papas",
  casa: "ciudad-casa",
  platano: "mercado-platano",
  frijol: "mercado-frijol",
  pez: "animales-pez",
  lunes: "basico-tiempo-y-calendario-lunes",
  raton: "basico-animales-raton",
  reloj: "basico-tiempo-y-calendario-reloj",
  flor: "naturaleza-flor",
  aguacate: "comida-aguacate",
  tortilla: "basico-comida-tortilla",
  manzana: "comida-manzana",
  llave: "ciudad-llave",
  farmacia: "basico-salud-farmacia",
  tienda: "ciudad-tienda",
  kilo: "dinero-kilo",
  hay: "verbos-hay",
  porFavor: "saludos-por-favor",
} as const;

export const UNIT_08_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Builders

const OTHER: Record<string, string> = { el: "la", la: "el", los: "las", las: "los", un: "una", una: "un", unos: "unas", unas: "unos" };

/**
 * Write a noun with its article (TS). Here the article is the point: the
 * other article is wrong (tagged), a missing one is wrong. The listening
 * version plays the phrase.
 */
function art(id: string, english: string, es: string, concept: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  const [article, ...rest] = es.split(" ");
  const bare = rest.join(" ");
  const swapped = `${OTHER[article]} ${bare}`;
  return say(id, `${english} — *escribe* it in Spanish, with its article.`, [es], concept, explanation, {
    listen: { text: es, prompt: "*Escucha*. *Escribe* it with its article.", note: `«${es}», clearly.` },
    placeholder: "el… / la…",
    ...extra,
    wrong: [
      ...(extra.wrong ?? []),
      { answer: swapped, feedback: `It's *${es}*.`, tag: "articulo-concordancia" },
      { answer: bare, feedback: `Add the article: *${es}*.`, tag: "articulo-omitido" },
    ],
  });
}

/** Write the article a noun takes (TS, Pre-A1 grammar). */
function which(id: string, concept: string, word: string, article: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, `*${word}*: *el* or *la*? *Escribe* the article.`, [article], concept, explanation, {
    placeholder: "el / la",
    wrong: [{ answer: OTHER[article], feedback: explanation, tag: "articulo-concordancia" }],
    ...extra,
  });
}

/** Write the plural of a noun (TS, G02). The article may come along. */
function plural(id: string, singular: string, pl: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  const [, ...rest] = pl.split(" ");
  return say(id, `*${singular}* → more than one. *Escribe* the plural.`, [pl, rest.join(" ")], "G02", explanation, {
    placeholder: "los… / las…",
    ...extra,
  });
}

function build(id: string, concept: string, prompt: string, items: string[], explanation: string): OrderActivity {
  return { id, kind: "order", step: 4, activityType: "GU", concept, direction: "productiva", skill: "Es", prompt, items, explanation };
}

function turn(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return say(id, prompt, answers, concept, explanation, { step: 6, activityType: "EC", placeholder: "lo que escribes", ...extra });
}

const wrapup = (id: string, learned: string[], comesBack: string[]) => ({ id, kind: "wrapup" as const, step: 7 as const, learned, comesBack });

// ---------------------------------------------------------------------------
// U08.L01

const L01: Lesson = {
  id: "U08.L01",
  slug: "u08-l01",
  title: "Nombres comunes y nombres propios",
  profile: "GR",
  minutes: "5–7",
  objective: "Tell the name of a kind of thing (la ciudad) from the name of one particular person, place or animal (Guadalajara), and write proper nouns with a capital.",
  version: "1",
  after: ["U07.L02"],
  activities: [
    {
      id: "U08.L01.a01",
      kind: "explain",
      step: 1,
      title: "Una ciudad — Guadalajara",
      concepts: ["G106", "F41", CARD.ciudad, CARD.pais],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "una ciudad — Guadalajara", en: "any city — one particular city" },
            { es: "un perro — Firulais", en: "any dog — one dog (a traditional dog's name in Mexico)" },
            { es: "una niña — Lupita" },
            { es: "una calle — la calle Morelos" },
          ],
        },
        {
          kind: "text",
          text: "*Ciudad* names any city: it's a common noun. *Guadalajara* names one particular city: it's a proper noun (*nombre propio*). Proper nouns start with a capital letter; common nouns don't: *la ciudad*, *el perro*, *la calle Morelos*.",
        },
        {
          kind: "note",
          text: "Unlike English, days take a small letter (*lunes*), and so do months, languages and nationalities (*español*, *mexicano*). People's names usually go without *el* or *la* (*Ana come*). Some place names include the article: *la Ciudad de México*.",
        },
      ],
    },
    pick("U08.L01.a02", "G106", "Which one is a proper noun?", ["Oaxaca", "la ciudad", "el parque"], 0, "*Oaxaca* names one particular place: capital letter."),
    check("U08.L01.a03", "F41", "Which is written right?", ["Vivo en la calle Morelos.", "Vivo en la Calle Morelos."], 0, "*Calle* is a common noun: small letter. *Morelos* is the name: capital.", {
      wrong: { 1: { feedback: "Only the name takes a capital: *la calle Morelos*.", tag: "mayuscula-propio" } },
    }),
    bank("U08.L01.a09", "G106", "Common or proper? *Monterrey*", ["common: small letter", "proper: capital letter"], 1, "*Monterrey* is the name of one city, so it is proper and takes a capital."),
    bank("U08.L01.a10", "F41", "Common or proper? *martes* (Tuesday)", ["common: small letter", "proper: capital letter"], 0, "Days of the week are common nouns in Spanish: *el martes*, small letter.", { wrong: { 1: { feedback: "In English days take a capital; in Spanish they don't.", tag: "dia-mayuscula" } } }),
    say("U08.L01.a04", "Write this correctly, with capitals only where they belong: *lupe vive en oaxaca.*", ["Lupe vive en Oaxaca."], "F41", "*Lupe vive en Oaxaca.* Capitals: the first word, the person and the city.", {
      caseSensitive: true,
      listen: { text: "Lupe vive en Oaxaca.", prompt: "*Escucha*. *Escribe* the sentence, with capitals where they belong.", note: "A short statement." },
      wrong: [{ answer: "Lupe vive en oaxaca", feedback: "*Oaxaca* is a city's name: capital O.", tag: "mayuscula-propio" }],
      placeholder: "Lupe…",
    }),
    say("U08.L01.a05", "Write this correctly: *el Lunes hay escuela.*", ["El lunes hay escuela."], "F41", "*El lunes hay escuela.* Capital for the first word; days take a small letter.", {
      caseSensitive: true,
      listen: { text: "El lunes hay escuela.", prompt: "*Escucha*. *Escribe* the sentence, with capitals where they belong.", note: "A short statement." },
      wrong: [{ answer: "El Lunes hay escuela", feedback: "Days take a small letter: *lunes*.", tag: "dia-mayuscula" }],
      placeholder: "El…",
    }),
    say("U08.L01.a06", "The city where Lupe lives is Guadalajara. *Escribe* the name of the city.", ["Guadalajara"], "F41", "*Guadalajara*: a proper noun, so a capital G.", {
      caseSensitive: true,
      wrong: [{ answer: "guadalajara", feedback: "It's the name of one city: capital G.", tag: "mayuscula-propio" }],
    }),
    say("U08.L01.a07", "A lost-dog poster: the dog is called Firulais, he's brown, and he lives on calle Morelos. *Escribe* the poster's first line: the dog's name.", ["Firulais"], "F41", "*Firulais*: his name, so a capital.", {
      step: 6,
      caseSensitive: true,
      wrong: [{ answer: "firulais", feedback: "It's his name: capital F.", tag: "mayuscula-propio" }],
    }),
    wrapup("U08.L01.a08", ["Common nouns (*la ciudad*) and proper nouns (*Guadalajara*).", "Capitals only for proper nouns; days take a small letter."], ["Next: every noun belongs to one of two groups."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L02

const L02: Lesson = {
  id: "U08.L02",
  slug: "u08-l02",
  title: "Todo sustantivo es masculino o femenino",
  profile: "GR",
  minutes: "6–8",
  objective: "Explain that every noun belongs to one of two groups, and learn each noun with its article.",
  version: "1",
  after: ["U07.L05"],
  activities: [
    {
      id: "U08.L02.a01",
      kind: "explain",
      step: 1,
      title: "Two groups",
      concepts: ["G01"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el libro, el plato, el vaso, el celular", en: "one group: el" },
            { es: "la mesa, la taza, la silla, la computadora", en: "the other group: la" },
          ],
        },
        {
          kind: "text",
          text: "Every Spanish noun belongs to one of two groups. Grammar calls them masculine (*masculino*) and feminine (*femenino*), but for things it's only a label: a table isn't female and a book isn't male. The group decides which small words go with the noun: *el* for masculine, *la* for feminine.",
        },
        { kind: "text", text: "Many languages work like this; English doesn't. The best habit: learn every noun together with its *el* or *la*, the way you did in Unit 6." },
      ],
    },
    {
      id: "U08.L02.a02",
      kind: "explain",
      step: 2,
      title: "You can't guess it from the meaning",
      concepts: ["G01", CARD.sol, CARD.luna],
      blocks: [
        { kind: "examples", items: [{ es: "el vaso / la taza", en: "both for drinking, different groups" }, { es: "el sol / la luna", en: "sun / moon" }, { es: "el cuarto / la cocina", en: "two rooms" }] },
        { kind: "note", text: "If you know French, Italian, Portuguese or German, don't copy their gender: it often differs. For people, the group usually matches the person (*el papá, la mamá*): Lesson 5." },
      ],
    },
    pick("U08.L02.a03", "G01", "*La mesa* is feminine. That means…", ["it's in the group that takes la", "tables are thought of as female"], 0, "For things the group is only a label: it decides *el* or *la*.", {
      wrong: { 1: { feedback: "For things, the group has nothing to do with male or female.", tag: "genero-por-sexo" } },
    }),
    bank("U08.L02.a12", "G01", "*sol* (sun) goes in the basket of…", ["la", "el"], 1, "*el sol*: masculine. The moon is *la luna*. You learn each with its article."),
    which("U08.L02.a04", "G01", "vaso", "el", "*el vaso*"),
    which("U08.L02.a05", "G01", "taza", "la", "*la taza*"),
    art("U08.L02.a06", "The plate", "el plato", CARD.plato, "*el plato*"),
    art("U08.L02.a07", "The chair", "la silla", CARD.silla, "*la silla*"),
    art("U08.L02.a08", "The cell phone", "el celular", CARD.celular, "*el celular*"),
    art("U08.L02.a09", "The moon", "la luna", CARD.luna, "*la luna*; the sun is *el sol*."),
    art("U08.L02.a10", "The kitchen", "la cocina", CARD.cocina, "*la cocina*"),
    wrapup("U08.L02.a11", ["Every noun is masculine (*el*) or feminine (*la*). For things, it's only a label.", "Learn every noun with its article."], ["Next: endings that give clues."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L03

const L03: Lesson = {
  id: "U08.L03",
  slug: "u08-l03",
  title: "Pistas del género: las terminaciones",
  profile: "GR",
  minutes: "6–8",
  objective: "Predict the group of a new noun from its ending when there's a clue, and know when there isn't one.",
  version: "1",
  after: ["U08.L02"],
  activities: [
    {
      id: "U08.L03.a01",
      kind: "explain",
      step: 1,
      title: "Endings give clues",
      concepts: ["G01", CARD.leccion, CARD.cancion, CARD.luz],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "-o: el vaso, el plato, el cuarto, el niño", en: "almost always el" },
            { es: "-a: la taza, la cama, la ventana, la tienda", en: "almost always la" },
            { es: "-ción, -dad: la lección, la canción, la ciudad", en: "la" },
            { es: "-e: el café, el parque / la leche, la noche", en: "no clue" },
            { es: "consonant: el pan, el lápiz / la luz", en: "no clue" },
          ],
        },
        {
          kind: "text",
          text: "Nouns ending in *-o* are almost always masculine; in *-a*, almost always feminine. In *-ción* or *-dad*, feminine. In *-e* or a consonant, there's no reliable clue: *el café* but *la leche*; *el lápiz* but *la luz*. Learn those with their article.",
        },
        { kind: "note", text: "“Almost always”: the next lesson shows the common exceptions." },
      ],
    },
    pick("U08.L03.a02", "G01", "*-e* words: *el café, la leche, el parque, la noche*. So for a new *-e* word…", ["there's no clue: learn its article", "it's masculine", "it's feminine"], 0, "*-e* gives no reliable clue."),
    bank("U08.L03.a12", "G01", "*canción* (song): which group?", ["clue: masculine", "clue: feminine", "no clue: learn its article"], 1, "Words ending in *-ción* are feminine: *la canción*."),
    bank("U08.L03.a13", "G01", "*noche* (night): which group?", ["clue: masculine", "clue: feminine", "no clue: learn its article"], 2, "*-e* gives no clue: *la noche*, but *el parque*."),
    which("U08.L03.a03", "G01", "queso", "el", "*-o*: *el queso*."),
    which("U08.L03.a04", "G01", "sopa", "la", "*-a*: *la sopa*."),
    which("U08.L03.a05", "G01", "estación", "la", "*-ción*: *la estación*."),
    which("U08.L03.a06", "G01", "universidad", "la", "*-dad*: *la universidad*."),
    which("U08.L03.a07", "G01", "zapato", "el", "*-o*: *el zapato*."),
    art("U08.L03.a08", "The milk (an -e word: learn its article)", "la leche", CARD.leche, "*la leche*: no clue in *-e*."),
    art("U08.L03.a09", "The park (an -e word)", "el parque", CARD.parque, "*el parque*: no clue in *-e*."),
    say("U08.L03.a10", "A sign at the metro says *Estación*. Before checking: *el* or *la*? *Escribe* the article and the word.", ["la estación"], CARD.estacion, "*-ción* → *la estación*.", {
      step: 6,
      wrong: [{ answer: "el estación", feedback: "*-ción* words are feminine: *la estación*.", tag: "articulo-concordancia" }],
    }),
    wrapup("U08.L03.a11", ["*-o* → almost always *el*; *-a* → almost always *la*; *-ción*, *-dad* → *la*.", "*-e* and consonants: no clue; learn the article."], ["Next: the common exceptions."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L04

const L04: Lesson = {
  id: "U08.L04",
  slug: "u08-l04",
  title: "Excepciones frecuentes",
  profile: "GR",
  minutes: "6–8",
  objective: "Use el día, el mapa, el problema, la mano, la foto, la moto and el agua with the right article, and know why agua is still feminine.",
  version: "1",
  after: ["U08.L03"],
  activities: [
    {
      id: "U08.L04.a01",
      kind: "explain",
      step: 1,
      title: "A few very common exceptions",
      concepts: ["G01", CARD.dia, CARD.mapa, CARD.problema, CARD.mano, CARD.foto, CARD.moto],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el día", en: "that's why it's *buenos días*" },
            { es: "el mapa, el problema", en: "masculine, though they end in -a (but *la cama*)" },
            { es: "la mano", en: "feminine, though it ends in -o" },
            { es: "la foto, la moto", en: "short for *la fotografía*, *la motocicleta*" },
          ],
        },
        { kind: "text", text: "Learn these as pairs: *el día*, *el mapa*, *el problema*, *la mano*, *la foto*, *la moto*." },
      ],
    },
    {
      id: "U08.L04.a02",
      kind: "explain",
      step: 2,
      title: "El agua is feminine",
      concepts: ["G01", CARD.agua],
      blocks: [
        {
          kind: "text",
          text: "*Agua* is feminine. But when a feminine noun begins with a stressed *a* sound (*A-gua*), Spanish uses *el* (and *un*) right before it in the singular, because *la agua* is awkward to say. The word stays feminine: *el agua fría*, *las aguas*.",
        },
        { kind: "examples", items: [{ es: "el agua fría", en: "cold water: *fría*, feminine" }, { es: "la abuela, la amiga", en: "a-BUE-la, a-MI-ga: the first a isn't stressed, so la" }, { es: "el águila", en: "the eagle on Mexico's flag" }] },
      ],
    },
    check("U08.L04.a03", CARD.agua, "*agua*: the strong syllable is *A*. So in the singular you say…", ["el agua", "la agua"], 0, "Stressed *a* at the start: *el agua*. Still feminine.", {
      wrong: { 1: { feedback: "With a stressed *a* at the start, it's *el agua* (and the word stays feminine).", tag: "el-agua" } },
    }),
    check("U08.L04.a04", CARD.abuela, "*abuela*: the strong syllable is *BUE*, not *a*. So you say…", ["la abuela", "el abuela"], 0, "The first *a* isn't stressed: *la abuela*.", {
      wrong: { 1: { feedback: "*El* only before a stressed *a*. *a-BUE-la*: *la abuela*.", tag: "el-agua" } },
    }),
    pick("U08.L04.a05", CARD.agua, "Which is right?", ["el agua fría", "el agua frío"], 0, "*Agua* stays feminine: *fría*. (Describing words, Unit 9.)", {
      wrong: { 1: { feedback: "*El* doesn't make *agua* masculine: *el agua fría*.", tag: "el-agua" } },
    }),
    bank("U08.L04.a14", "G01", "Complete with a tile: *___ moto* (the motorbike)", ["el", "la"], 1, "*moto* is short for *motocicleta*, so it keeps *la*: *la moto*.", { wrong: { 0: { feedback: "It ends in *-o* but it's short for *la motocicleta*.", tag: "excepcion-dia-mano" } } }),
    art("U08.L04.a06", "The day", "el día", CARD.dia, "*el día*, as in *buenos días*.", {
      wrong: [
        { answer: "la día", feedback: "It's *el día*: think of *buenos días*.", tag: "excepcion-dia-mano" },
        { answer: "la dia", feedback: "It's *el día*: think of *buenos días*.", tag: "excepcion-dia-mano" },
      ],
    }),
    art("U08.L04.a07", "The hand", "la mano", CARD.mano, "*la mano*, though it ends in *-o*.", { wrong: [{ answer: "el mano", feedback: "*Mano* is an exception: *la mano*.", tag: "excepcion-dia-mano" }] }),
    art("U08.L04.a08", "The map", "el mapa", CARD.mapa, "*el mapa*"),
    art("U08.L04.a09", "The photo", "la foto", CARD.foto, "*la foto* (*la fotografía*)."),
    art("U08.L04.a10", "The problem", "el problema", CARD.problema, "*el problema*"),
    art("U08.L04.a11", "The water", "el agua", CARD.agua, "*el agua* (feminine, with *el* before stressed *a*).", { wrong: [{ answer: "la agua", feedback: "Before a stressed *a*: *el agua*.", tag: "el-agua" }] }),
    turn("U08.L04.a12", CARD.aguaFresca, "At a fonda, order a lime agua fresca politely: *agua de limón*. *Escribe* what you say.", ["Un agua de limón, por favor"], "*Un agua de limón, por favor.* (*un*, like *el*, before stressed *a*.)", {
      pattern: "^(?=.*\\b(un|el) agua de lim[oó]n)(?=.*por favor).*$",
      wrong: [{ answer: "Una agua de limón, por favor", feedback: "Before stressed *a*: *un agua*.", tag: "el-agua" }],
      placeholder: "Un agua de…",
    }),
    wrapup("U08.L04.a13", ["*el día, el mapa, el problema, la mano, la foto, la moto*.", "*el agua* is feminine: *el agua fría*; *la abuela*."], ["Next: people, masculine and feminine."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L05

const L05: Lesson = {
  id: "U08.L05",
  slug: "u08-l05",
  title: "Personas: el niño, la niña, el/la estudiante",
  profile: "GR",
  minutes: "6–8",
  objective: "Name people as masculine and feminine with the most frequent patterns.",
  version: "1",
  after: ["U08.L03"],
  activities: [
    {
      id: "U08.L05.a01",
      kind: "explain",
      step: 1,
      title: "Three patterns for people",
      concepts: ["G01", CARD.estudiante, CARD.cantante, CARD.hombre, CARD.mujer, CARD.doctor, CARD.persona],
      blocks: [
        { kind: "text", text: "For people, the group usually matches the person. Three common patterns:" },
        {
          kind: "examples",
          items: [
            { es: "el niño / la niña, el hermano / la hermana", en: "1. -o becomes -a" },
            { es: "el señor / la señora, el doctor / la doctora", en: "2. add -a after a consonant" },
            { es: "el estudiante / la estudiante, el cantante / la cantante", en: "3. same word, only the article changes" },
            { es: "el papá / la mamá, el hombre / la mujer", en: "different words" },
          ],
        },
        { kind: "note", text: "*La persona* is always feminine, even about a man. *Papá* has a mark: *la papa* is a potato." },
      ],
    },
    pick("U08.L05.a02", "G01", "*el estudiante* → a woman student is…", ["la estudiante", "la estudianta"], 0, "Pattern 3: same word, *la estudiante*.", {
      wrong: { 1: { feedback: "*Estudiante* doesn't change: *la estudiante*.", tag: "genero-persona" } },
    }),
    build("U08.L05.a03", "G01", "Put the pairs in order: man first, then woman.", ["el señor", "la señora"], "Pattern 2: *el señor / la señora*."),
    say("U08.L05.a04", "*el abuelo → la ___*. *Escribe* the missing word.", ["abuela"], CARD.abuela, "*la abuela*", { answers: ["abuela", "la abuela"] }),
    say("U08.L05.a05", "*el doctor → la ___*. *Escribe* the missing word.", ["doctora"], CARD.doctor, "*la doctora*: pattern 2.", { answers: ["doctora", "la doctora"] }),
    say("U08.L05.a06", "*el estudiante → la ___*. *Escribe* the missing word.", ["estudiante"], CARD.estudiante, "*la estudiante*: pattern 3.", {
      answers: ["estudiante", "la estudiante"],
      wrong: [{ answer: "estudianta", feedback: "Pattern 3: the word doesn't change, *la estudiante*.", tag: "genero-persona" }],
    }),
    say("U08.L05.a07", "*el hombre → la ___*. *Escribe* the missing word.", ["mujer"], CARD.mujer, "*la mujer*: a different word.", { answers: ["mujer", "la mujer"] }),
    say("U08.L05.a08", "*la hija → el ___*. *Escribe* the missing word.", ["hijo"], CARD.hijo, "*el hijo*", { answers: ["hijo", "el hijo"] }),
    art("U08.L05.a09", "The woman (a lady; also “ma'am”)", "la señora", CARD.senora, "*la señora*", { wrong: [{ answer: "la senora", feedback: "It needs *ñ*: *señora*.", tag: "ñ-omitida" }] }),
    {
      // The mark is the point in «el papá / la papa»: no mark-less answer is accepted.
      ...turn("U08.L05.a10", CARD.papa, "Label a family photo: the dad. *Escribe* it with its article.", ["el papá"], "*el papá*, with a mark (*la papa* is a potato).", {
        wrong: [{ answer: "el papa", feedback: "With a mark: *papá*. *Papa* is a potato (or the Pope).", tag: "tilde-papa" }],
      }),
      accepted: [],
    },
    wrapup("U08.L05.a11", ["*el niño / la niña*; *el señor / la señora*; *el / la estudiante*; *el papá / la mamá*."], ["Families come back in Unit 14. Next: more than one."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L06

const L06: Lesson = {
  id: "U08.L06",
  slug: "u08-l06",
  title: "Uno o varios: el plural",
  profile: "GR",
  minutes: "7–9",
  objective: "Form the plural of known and new nouns.",
  version: "1",
  after: ["U08.L02"],
  activities: [
    {
      id: "U08.L06.a01",
      kind: "explain",
      step: 1,
      title: "More than one",
      concepts: ["G02", CARD.frijol],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "casa → casas, café → cafés, papá → papás", en: "after a vowel: -s" },
            { es: "pan → panes, señor → señores, ciudad → ciudades", en: "after a consonant: -es" },
            { es: "lápiz → lápices, pez → peces", en: "-z becomes -ces (Spanish writes ce, not ze)" },
            { es: "el lunes → los lunes", en: "-s with the stress earlier: no change" },
          ],
        },
        {
          kind: "note",
          text: "*limón → limones* loses its mark: the strong syllable stays (*li-MÓN → li-MO-nes*), but the word gains a syllable and no longer needs it (Unit 4). The article changes too (*el → los*, *la → las*): Lesson 7.",
        },
      ],
    },
    check("U08.L06.a02", "G02", "*pan* → more than one:", ["panes", "pans"], 0, "After a consonant: *-es*, *panes*.", {
      wrong: { 1: { feedback: "After a consonant, Spanish adds *-es*: *panes*.", tag: "plural-consonante" } },
    }),
    check("U08.L06.a03", "G02", "*lápiz* → more than one:", ["lápices", "lápizes"], 0, "*-z* becomes *-ces*: *lápices*.", {
      wrong: { 1: { feedback: "Spanish writes *ce*, not *ze*: *lápices*.", tag: "plural-z" } },
    }),
    bank("U08.L06.a15", "G02", "*el mes* (the month) → more than one:", ["los mess", "los meses", "los mes"], 1, "Ends in a consonant: add *-es*. *los meses*.", { wrong: { 0: { feedback: "After a consonant the plural adds *-es*.", tag: "plural-consonante" }, 2: { feedback: "*mes* is strong on its only syllable, so it changes: *meses*.", tag: "plural-consonante" } } }),
    plural("U08.L06.a04", "la casa", "las casas", "After a vowel: *-s*."),
    plural("U08.L06.a05", "el limón", "los limones", "*-es*, and the mark goes: *limones*.", {
      accepted: [{ answer: "los limónes", feedback: "Right plural. No mark now: *limones* (Unit 4).", tag: "tilde" }, { answer: "limónes", feedback: "Right plural. No mark now: *limones*.", tag: "tilde" }],
      wrong: [{ answer: "los limóns", feedback: "After a consonant: *-es*, *limones*.", tag: "plural-consonante" }],
    }),
    plural("U08.L06.a06", "el señor", "los señores", "After a consonant: *-es*.", { wrong: [{ answer: "los señors", feedback: "After a consonant: *-es*.", tag: "plural-consonante" }] }),
    plural("U08.L06.a07", "el pez", "los peces", "*-z* → *-ces*.", { wrong: [{ answer: "los pezes", feedback: "Spanish writes *ce*: *peces*.", tag: "plural-z" }] }),
    plural("U08.L06.a08", "el lunes", "los lunes", "No change: *los lunes*.", { wrong: [{ answer: "los luneses", feedback: "*Lunes* doesn't change: *los lunes*.", tag: "plural-s" }] }),
    plural("U08.L06.a09", "la luz", "las luces", "*-z* → *-ces*: *luces*.", { wrong: [{ answer: "las luzes", feedback: "Spanish writes *ce*: *luces*.", tag: "plural-z" }] }),
    plural("U08.L06.a10", "el ratón (a new word: mouse)", "los ratones", "*-es*, and the mark goes: *ratones*.", {
      accepted: [{ answer: "los ratónes", feedback: "Right plural. No mark now: *ratones*.", tag: "tilde" }],
    }),
    plural("U08.L06.a11", "el reloj (a new word: clock)", "los relojes", "After a consonant: *-es*."),
    turn("U08.L06.a12", CARD.limon, "Your market list: three limes. *Escribe* it with the number in words.", ["tres limones"], "*tres limones*", {
      listen: { text: "tres limones", prompt: "*Escucha*. *Escribe* what's on the list.", note: "A shopping-list item." },
      wrong: [{ answer: "tres limón", feedback: "More than one: *limones*.", tag: "plural-s" }],
      placeholder: "tres…",
    }),
    turn("U08.L06.a13", CARD.platano, "Your market list: six bananas. *Escribe* it with the number in words.", ["seis plátanos"], "*seis plátanos*", { placeholder: "seis…" }),
    wrapup("U08.L06.a14", ["Vowel: *-s*. Consonant: *-es*. *-z* → *-ces*. *lunes*: no change.", "*limón → limones*: the mark goes."], ["Next: *el, la, los, las*."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L07

const L07: Lesson = {
  id: "U08.L07",
  slug: "u08-l07",
  title: "El, la, los, las",
  profile: "GR",
  minutes: "6–8",
  objective: "Choose the right word for “the” by group and number, for something known or specific.",
  version: "1",
  after: ["U08.L06"],
  activities: [
    {
      id: "U08.L07.a01",
      kind: "explain",
      step: 1,
      title: "Four words for “the”",
      concepts: ["G03"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el gato", en: "masculine, one" },
            { es: "la vaca", en: "feminine, one" },
            { es: "los gatos", en: "masculine, more than one" },
            { es: "las vacas", en: "feminine, more than one" },
          ],
        },
        { kind: "text", text: "*El, la, los, las* all mean “the”. Choose by group and number. Use them for something specific or already known: *la mesa de la cocina*, *el libro de Ana*." },
        { kind: "examples", items: [{ es: "¿Dónde están las llaves?", en: "where are the keys? (*están* for more than one)" }, { es: "el día, los días; la mano, las manos" }, { es: "el agua, las aguas" }] },
        { kind: "note", text: "To recognise: *el lunes* (on Monday), *los lunes* (on Mondays), *Me gusta el café* (I like coffee, Unit 12): Spanish uses the article where English doesn't." },
      ],
    },
    check("U08.L07.a02", "G03", "*___ mesas* (feminine, more than one)", ["las", "los", "la"], 0, "*las mesas*", { wrong: { 1: { feedback: "*Mesa* is feminine: *las mesas*.", tag: "articulo-concordancia" } } }),
    build("U08.L07.a03", "G03", "Order the four: masculine one, feminine one, masculine plural, feminine plural.", ["el", "la", "los", "las"], "*el, la, los, las*"),
    say("U08.L07.a04", "*___ días* *Escribe* the article.", ["los"], "G03", "*los días*: *día* is masculine.", {
      wrong: [{ answer: "las", feedback: "*Día* is masculine (*el día*): *los días*.", tag: "excepcion-dia-mano" }],
      placeholder: "el / la / los / las",
    }),
    say("U08.L07.a05", "*___ manos* *Escribe* the article.", ["las"], "G03", "*las manos*: *mano* is feminine.", {
      wrong: [{ answer: "los", feedback: "*Mano* is feminine (*la mano*): *las manos*.", tag: "excepcion-dia-mano" }],
      placeholder: "el / la / los / las",
    }),
    say("U08.L07.a06", "The keys (more than one) — *escribe* it with its article.", ["las llaves"], CARD.llave, "*las llaves*", {
      wrong: [{ answer: "los llaves", feedback: "*Llave* is feminine: *las llaves*.", tag: "articulo-concordancia" }, { answer: "las llave", feedback: "More than one: *llaves*.", tag: "plural-s" }],
    }),
    say("U08.L07.a07", "The plates (more than one) — *escribe* it with its article.", ["los platos"], CARD.plato, "*los platos*"),
    say("U08.L07.a08", "*—¿Y ___ llaves? —En ___ mesa.* *Escribe* the two missing words, separated by a comma.", ["las, la"], "G03", "*¿Y las llaves? — En la mesa.*", {
      answers: ["las, la", "las la", "las y la"],
      placeholder: "…, …",
    }),
    turn("U08.L07.a09", "G03", "A text from home: *¿Dónde están las llaves?* They're on the table. *Escribe* your answer.", ["En la mesa"], "*En la mesa.* (*Están en la mesa* works too.)", {
      pattern: "^(est[aá]n )?en la mesa$",
      wrong: [{ answer: "En el mesa", feedback: "*Mesa* is feminine: *en la mesa*.", tag: "articulo-concordancia" }],
      placeholder: "En…",
    }),
    wrapup("U08.L07.a10", ["“The”: *el, la, los, las*, by group and number.", "*los días, las manos, el agua*."], ["Next: *un, una, unos, unas*."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L08

const L08: Lesson = {
  id: "U08.L08",
  slug: "u08-l08",
  title: "Un, una, unos, unas",
  profile: "GR",
  minutes: "6–8",
  objective: "Use un, una, unos, unas for something new or any one, also with hay.",
  version: "1",
  after: ["U08.L07"],
  activities: [
    {
      id: "U08.L08.a01",
      kind: "explain",
      step: 1,
      title: "Something new: un, una, unos, unas",
      concepts: ["G03", CARD.hay],
      blocks: [
        { kind: "examples", items: [{ es: "Hay un gato en la cocina. El gato es negro.", en: "new (un), then known (el)" }] },
        {
          kind: "text",
          text: "*Un, una* mean “a” or “an” (and also “one”). *Unos, unas* mean “some” or “a few”. Choose them by group and number, like *el, la, los, las*. Use them when something is new in the conversation, or could be any one: *Hay una farmacia en la calle.* Once it's known: *La farmacia es grande.*",
        },
        {
          kind: "examples",
          items: [
            { es: "Hay unos niños en la escuela.", en: "there are some children" },
            { es: "Un kilo de tortillas, por favor.", en: "a kilo of tortillas" },
            { es: "unas manzanas", en: "some apples" },
          ],
        },
        { kind: "note", text: "*Un café*, not *uno café*. *Un agua*. With *hay*, use *un/una* or no article, not *el/la*: *Hay un perro* (Unit 11)." },
      ],
    },
    check("U08.L08.a02", "G03", "Which is right?", ["Hay un gato.", "Hay el gato."], 0, "With *hay*: *un*, not *el*.", { wrong: { 1: { feedback: "With *hay*, use *un/una*: *Hay un gato*.", tag: "hay-el" } } }),
    pick("U08.L08.a03", "G03", "*unos gatos* means…", ["some cats", "one cat", "the cats"], 0, "*unos*: some, a few."),
    bank("U08.L08.a10", "G03", "A two-line story: *Hay ___ gato en la calle. ___ gato es negro.*", ["el … Un", "un … El", "una … La"], 1, "First mention, something new: *un gato*. Then it's known: *el gato*."),
    tiles("U08.L08.a11", "G03", "Put the tiles in order: there are some dogs in the park.", ["Hay", "unos", "perros", "en", "el", "parque"], "*Hay unos perros en el parque*: *unos* for some, *el* for the known park."),
    say("U08.L08.a04", "*Hay ___ farmacia en la calle.* (not mentioned before) *Escribe* the missing word.", ["una"], "G03", "Something new, feminine: *una farmacia*.", {
      wrong: [{ answer: "un", feedback: "*Farmacia* is feminine: *una*.", tag: "articulo-concordancia" }, { answer: "la", feedback: "With *hay* and something new: *una*.", tag: "hay-el" }],
      placeholder: "un / una / unos / unas",
    }),
    say("U08.L08.a05", "*Hay ___ niños en el parque.* (some children) *Escribe* the missing word.", ["unos"], "G03", "*unos niños*", { placeholder: "un / una / unos / unas" }),
    say("U08.L08.a06", "*___ manzanas, por favor.* (some apples) *Escribe* the missing word.", ["Unas"], "G03", "*Unas manzanas*", { answers: ["Unas", "unas"], placeholder: "un / una / unos / unas" }),
    say("U08.L08.a07", "In a new park scene there's a dog. Say it with *Hay*.", ["Hay un perro"], CARD.perro, "*Hay un perro.*", {
      step: 6,
      activityType: "OP",
      wrong: [{ answer: "Hay el perro", feedback: "With *hay*: *un perro*.", tag: "hay-el" }, { answer: "Hay uno perro", feedback: "Before a noun: *un*.", tag: "uno-un" }],
      placeholder: "Hay…",
    }),
    turn("U08.L08.a08", CARD.tortilla, "At the corner shop: ask for a kilo of tortillas and some apples, politely.", ["Un kilo de tortillas y unas manzanas, por favor"], "*Un kilo de tortillas y unas manzanas, por favor.*", {
      pattern: "^(?=.*kilo de tortillas)(?=.*unas manzanas)(?=.*por favor).*$",
      wrong: [{ answer: "Un kilo de tortillas y unos manzanas, por favor", feedback: "*Manzana* is feminine: *unas manzanas*.", tag: "articulo-concordancia" }],
      placeholder: "Un kilo de…",
    }),
    wrapup("U08.L08.a09", ["*un, una, unos, unas*: new or any one.", "*Hay un perro*, not *Hay el perro*."], ["Next: the article always matches its noun."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L09

const L09: Lesson = {
  id: "U08.L09",
  slug: "u08-l09",
  title: "El artículo concuerda con el sustantivo",
  profile: "GR",
  minutes: "7–9",
  objective: "Match the article to the noun in group and number, in mixed practice with all eight articles and the exceptions.",
  version: "1",
  after: ["U08.L08"],
  activities: [
    {
      id: "U08.L09.a01",
      kind: "explain",
      step: 1,
      title: "Agreement",
      concepts: ["G03", CARD.papas],
      blocks: [
        {
          kind: "text",
          text: "The article matches the noun: same group, same number. If the noun changes, the article changes with it: *la mano → las manos*, *un día → unos días*. This matching is called agreement (*concordancia*). In Unit 9 describing words match too.",
        },
        {
          kind: "examples",
          items: [
            { es: "el día / los días", en: "the noun's group counts, not its last letter" },
            { es: "un lápiz / unos lápices" },
            { es: "los niños", en: "the boys, or the children (a mixed group)" },
            { es: "los papás", en: "in Mexico, very often: the parents" },
            { es: "las aguas frescas", en: "Mexican fruit waters" },
          ],
        },
      ],
    },
    bank("U08.L09.a10", "G03", "*el vaso* → more than one:", ["las vasos", "los vasos", "los vaso"], 1, "Article and noun change together: *los vasos*."),
    bank("U08.L09.a11", "G03", "*una mesa* → more than one:", ["unas mesas", "unos mesas", "unas mesa"], 0, "Feminine plural: *unas mesas*."),
    say("U08.L09.a02", "*la mano* → more than one. *Escribe* it with its article.", ["las manos"], "G03", "*las manos*", {
      wrong: [{ answer: "los manos", feedback: "*Mano* is feminine: *las manos*.", tag: "articulo-concordancia" }, { answer: "las mano", feedback: "Both change: *las manos*.", tag: "plural-s" }],
    }),
    say("U08.L09.a03", "*un día* → more than one. *Escribe* it with its article.", ["unos días"], "G03", "*unos días*", {
      wrong: [{ answer: "unas días", feedback: "*Día* is masculine: *unos días*.", tag: "excepcion-dia-mano" }],
    }),
    say("U08.L09.a04", "*la foto* → more than one. *Escribe* it with its article.", ["las fotos"], "G03", "*las fotos*", {
      wrong: [{ answer: "los fotos", feedback: "*Foto* is feminine (*la fotografía*): *las fotos*.", tag: "excepcion-dia-mano" }],
    }),
    say("U08.L09.a05", "*el agua* → more than one (e.g. *aguas frescas*). *Escribe* it with its article.", ["las aguas"], "G03", "*las aguas*: feminine.", {
      wrong: [{ answer: "los aguas", feedback: "*Agua* is feminine: *las aguas*.", tag: "el-agua" }],
    }),
    say("U08.L09.a06", "*un pez* → more than one. *Escribe* it with its article.", ["unos peces"], "G03", "*unos peces*", {
      wrong: [{ answer: "unos pezes", feedback: "*-z* → *-ces*.", tag: "plural-z" }],
    }),
    say("U08.L09.a07", "Fix the message: *Hay los vasos y unos tazas en la mesa.* *Escribe* it correctly.", ["Hay unos vasos y unas tazas en la mesa."], "G03", "*Hay unos vasos y unas tazas en la mesa.* With *hay*, *unos*; *taza* is feminine, *unas*.", {
      answers: ["Hay unos vasos y unas tazas en la mesa.", "Hay vasos y tazas en la mesa."],
      placeholder: "Hay…",
    }),
    turn("U08.L09.a08", "G03", "Grandma texts: what's missing for lunch? Some glasses and the tortillas. *Escribe* the list: *unos…* and *las…*, joined by *y*.", ["unos vasos y las tortillas"], "*unos vasos y las tortillas*", {
      pattern: "^unos vasos,? y las tortillas$|^las tortillas,? y unos vasos$",
      placeholder: "unos…",
    }),
    wrapup("U08.L09.a09", ["The article agrees with the noun: group and number.", "*los niños* can include girls; *los papás* = the parents."], ["Next: the check of Unit 8, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U08.L10

const L10: Lesson = {
  id: "U08.L10",
  slug: "u08-l10",
  title: "Comprobación de la Unidad 8",
  profile: "CP",
  minutes: "8–10",
  objective: "Show, without help, articles, groups, plurals and capitals on new words.",
  version: "1",
  after: ["U08.L09"],
  spacedDays: 1,
  activities: [
    {
      id: "U08.L10.a01",
      kind: "explain",
      step: 1,
      title: "The check of Unit 8",
      concepts: [],
      blocks: [
        { kind: "text", text: "Words you haven't practised in this unit, plus the exceptions in new sentences. No options and no hints." },
        { kind: "note", text: "The result tells you what to review. It isn't a pass or fail, and your place is saved if you stop." },
      ],
    },
    which("U08.L10.a02", "G01", "zapato", "el", "*-o*: *el zapato*."),
    which("U08.L10.a03", "G01", "estación", "la", "*-ción*: *la estación*."),
    art("U08.L10.a04", "The flower (no clue in a consonant: it's feminine)", "la flor", CARD.flor, "*la flor*"),
    art("U08.L10.a05", "The day", "el día", CARD.dia, "*el día*", { wrong: [{ answer: "la día", feedback: "*el día*: *buenos días*.", tag: "excepcion-dia-mano" }] }),
    art("U08.L10.a06", "The hand", "la mano", CARD.mano, "*la mano*", { wrong: [{ answer: "el mano", feedback: "*la mano*: an exception.", tag: "excepcion-dia-mano" }] }),
    say("U08.L10.a07", "*el doctor → la ___*. *Escribe* the missing word.", ["doctora"], CARD.doctor, "*la doctora*", { answers: ["doctora", "la doctora"] }),
    plural("U08.L10.a08", "el ratón", "los ratones", "*ratones*: *-es*, no mark."),
    plural("U08.L10.a09", "la luz", "las luces", "*luces*: *-z* → *-ces*.", { wrong: [{ answer: "las luzes", feedback: "*-z* → *-ces*.", tag: "plural-z" }] }),
    say("U08.L10.a10", "*Hay un perro en el parque. ___ perro es café.* *Escribe* the missing word.", ["El"], "G03", "Now it's known: *El perro*.", { placeholder: "el / un" }),
    say("U08.L10.a11", "Write this correctly: *beto vive en mérida.*", ["Beto vive en Mérida."], "F41", "*Beto vive en Mérida.*", {
      caseSensitive: true,
      listen: { text: "Beto vive en Mérida.", prompt: "*Escucha*. *Escribe* the sentence, with capitals where they belong.", note: "A short statement." },
      wrong: [{ answer: "Beto vive en mérida", feedback: "*Mérida* is a city: capital M.", tag: "mayuscula-propio" }],
    }),
    meaning("U08.L10.a12", "el agua fría", "G01", ["agua is feminine", "because agua is feminine", "it's feminine", "feminine", "agua is a feminine word", "it is feminine"], "*Agua* is feminine; *el* is only used before its stressed *a*.", {
      prompt: "Why is it *fría* (feminine) in *el agua fría*? *Escribe* a short reason, in English.",
      direction: "receptiva",
      activityType: "TM",
      pattern: "feminin|femenin",
      placeholder: "because…",
    }),
    turn("U08.L10.a13", "G03", "Your list for the corner shop: two avocados and some tortillas. *Escribe* it.", ["dos aguacates y unas tortillas"], "*dos aguacates y unas tortillas*", {
      pattern: "^dos aguacates,? y unas tortillas$|^unas tortillas,? y dos aguacates$",
      wrong: [{ answer: "dos aguacates y unos tortillas", feedback: "*Tortilla* is feminine: *unas tortillas*.", tag: "articulo-concordancia" }],
      placeholder: "dos…",
    }),
    say("U08.L10.a14", "A new scene: a kitchen with some cups. Say it with *Hay…*.", ["Hay unas tazas"], CARD.taza, "*Hay unas tazas.*", {
      step: 6,
      activityType: "OP",
      answers: ["Hay unas tazas", "Hay tazas", "Hay unas tazas en la cocina", "Hay tazas en la cocina"],
      wrong: [{ answer: "Hay las tazas", feedback: "With *hay*: *unas tazas*.", tag: "hay-el" }, { answer: "Hay unos tazas", feedback: "*Taza* is feminine: *unas tazas*.", tag: "articulo-concordancia" }],
      placeholder: "Hay…",
    }),
    wrapup("U08.L10.a15", ["Articles by group and number; the exceptions; plurals; capitals on names."], ["Unit 9: describing words that match their noun."]),
  ],
};

export const UNIT_08: Unit = {
  id: "U08",
  slug: "u08",
  number: 8,
  level: "pre-a1",
  course: "PA.2",
  title: "Artículos, sustantivos, género y número",
  english: "El, la and plurals",
  purpose:
    "Every noun is masculine or feminine, nouns change for more than one, and the article changes with them: el, la, los, las, un, una, unos, unas. Endings give clues, a few common words are exceptions (el día, la mano, el agua), and names take a capital.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10],
};
