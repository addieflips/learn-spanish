// Unit 24 — Cuando era niño (Course A2.2, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §3, Unidad 24 (U24.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The imperfect (G38), only for its two clear uses (CA2-7): what you used to
// do, and what people, places and things were like. Childhood is the theme:
// school, games, the neighbourhood, the tiendita. The contrast with the
// preterite is not taught or asked for (B1.1.1): learners only hear both
// forms together in doña Rosa's memory (L05), and no exercise asks them to
// choose between the two in a narrative.
//
// A2.2 language (CA2-3): short Spanish instructions, English explanations.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6).
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { IMPF, NO_IMPF_SLIPS, PARA, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_24_CONTENT_KEY = "sobremesa-lesson-content-u24";

const CARD = {
  primaria: "basico-lugares-primaria",
  secundaria: "basico-lugares-secundaria",
  kinder: "basico-lugares-kinder",
  recreo: "basico-escuela-recreo",
  tarea: "basico-escuela-tarea",
  uniforme: "extra-objetos-y-materiales-uniforme",
  colonia: "basico-lugares-colonia",
  tiendita: "local-palabras-casuales-la-tiendita",
  bicicleta: "basico-transporte-y-direcciones-bicicleta",
  pelota: "basico-bebes-y-ninos-pelota",
  columpio: "basico-bebes-y-ninos-columpio",
  cuerda: "extra-objetos-y-materiales-cuerda",
  maestro: "gente-maestro",
  antes: "basico-tiempo-y-calendario-antes",
  ahora: "tiempo-ahora",
  buenaOnda: "mexico-buena-onda",
  pueblo: "basico-lugares-pueblo",
  rio: "naturaleza-rio",
  plaza: "ciudad-plaza",
  circo: "extra-naturaleza-ciencia-y-lugares-1-circo",
  dondeVivias: "frases-medio-el-imperfecto-donde-vivias-antes",
  cuandoEraNina: "frases-medio-el-imperfecto-cuando-era-nina-vivia-en-un-rancho",
  ibamosPlaya: "frases-medio-el-imperfecto-todos-los-veranos-ibamos-a-la-playa",
  tortillasAMano: "frases-medio-el-imperfecto-mi-abuela-hacia-tortillas-a-mano",
  jugabaFutbol: "frases-medio-el-imperfecto-de-chico-jugaba-futbol-todos-los-dias",
  trabajabaBanco: "frases-medio-el-imperfecto-antes-trabajaba-en-un-banco",
  casaEraGrande: "frases-medio-el-imperfecto-la-casa-era-grande-y-tenia-un-jardin",
} as const;

export const UNIT_24_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

const NO_ANTES_PRESENT = `(?!.*${at("antes (yo )?(vivo|trabajo|como|juego|estudio|tengo|soy|voy|me gusta|me gustan|camino|hago|veo)")})`;

const ending = (feedback: string) => ({ feedback, tag: "imperfecto-terminacion" });
const accentImpf = (feedback: string) => ({ feedback, tag: "imperfecto-tilde" });
const eraIba = (feedback: string) => ({ feedback, tag: "era-iba" });
const antesPresent = (feedback: string) => ({ feedback, tag: "antes-presente" });
const habitPret = (feedback: string) => ({ feedback, tag: "preterito-por-habito" });

/** One imperfect form (TS). */
const used = (id: string, verb: string, english: string, person: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G38", `*${verb}* (${english}), «used to», with *${person}*: *escribe* the imperfect.`, [answer], explanation, { placeholder: "la forma", ...extra });

const ACCENT = "The accent mark counts here: *-ía, -íamos, -ábamos*.";
const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U24.L01

const GAMES: Block = {
  kind: "dialogue",
  lines: [
    { who: "Memo (Monterrey)", es: "De niño mi juego favorito era el trompo. Pasaba horas en la calle con mis primos." },
    { who: "Lucía (Puebla)", es: "Yo prefería jugar a las escondidas en el patio de la primaria, en el recreo." },
    { who: "Sam (Toronto)", es: "En mi país no conocíamos el trompo. Yo andaba en bicicleta por todo el barrio." },
  ],
};

const L01: Lesson = {
  id: "U24.L01",
  slug: "u24-l01",
  title: "Mi infancia: la primaria, el recreo, la tiendita",
  profile: "PE",
  minutes: "8–10",
  objective: "Use the words for childhood, school and the neighbourhood in Mexico.",
  version: "1",
  after: ["U23.L09"],
  activities: [
    {
      id: "U24.L01.a01",
      kind: "explain",
      step: 1,
      title: "A neighbourhood in the nineties",
      concepts: [CARD.primaria, CARD.secundaria, CARD.kinder, CARD.recreo, CARD.tarea, CARD.uniforme, CARD.colonia, CARD.tiendita, CARD.bicicleta, CARD.pelota, CARD.columpio, CARD.cuerda, CARD.maestro],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "el kínder · la primaria · la secundaria · la prepa", en: "Mexican school levels: kindergarten · primary (6–12) · lower secondary (12–15) · high school" },
            { es: "el recreo · el salón · la tarea · el uniforme", en: "break · classroom · homework · uniform" },
            { es: "la colonia · la tiendita", en: "the neighbourhood (Mexico) · the corner shop" },
            { es: "la bicicleta · la pelota · el columpio · la cuerda", en: "bike · ball · swing · skipping rope" },
            { es: "las canicas · el trompo · jugar a las escondidas", en: "marbles · spinning top · to play hide-and-seek" },
            { es: "de niño / de niña", en: "as a child" },
          ],
        },
        { kind: "note", text: "*High school* is *la prepa* (*preparatoria*), never «escuela alta». In Mexico *un colegio* is usually a private school. *En el recreo comíamos tortas*: *comíamos* is next lesson's form." },
      ],
    },
    bank("U24.L01.a11", "basico-escuela-recreo", "Label the scene: children playing in the schoolyard between classes.", ["la tarea", "el recreo", "el kínder"], 1, "The break between classes is *el recreo*."),
    read("U24.L01.a02", CARD.colonia, "*Lee y contesta*: what was Memo's favourite game?", GAMES, ["(trompo|spinning top|top)"], "The spinning top (*el trompo*).", "*Mi juego favorito era el trompo.*"),
    read("U24.L01.a03", CARD.recreo, "*Lee y contesta*: where and when did Lucía play hide-and-seek?", GAMES, ["(school|primaria|patio|playground)", "(break|recreo|recess)"], "In the primary school playground, at break.", "*En el patio de la primaria, en el recreo.*"),
    write("U24.L01.a04", CARD.primaria, "*Escribe* in Spanish: «primary school»", ["la primaria", "la escuela primaria"], "*La primaria.*"),
    write("U24.L01.a05", CARD.recreo, "*Escribe* in Spanish: «break» (at school)", ["el recreo"], "*El recreo.*"),
    write("U24.L01.a06", CARD.colonia, "*Escribe* in Spanish, the Mexican way: «the neighbourhood»", ["la colonia"], "*La colonia.*", { accepted: [{ answer: "el barrio", feedback: "Correct, used everywhere. In Mexican cities: *la colonia*.", tag: "variante-regional" }] }),
    write("U24.L01.a07", CARD.columpio, "*Escribe* in Spanish: «the swing»", ["el columpio"], "*El columpio.*"),
    write("U24.L01.a08", CARD.secundaria, "*Escribe* in Spanish: «high school» (in Mexico)", ["la prepa", "la preparatoria"], "*La prepa.*", { wrong: [{ answer: "la escuela alta", feedback: "A word-for-word translation: in Mexico, *la prepa*.", tag: "calco" }] }),
    own(
      "U24.L01.a09",
      CARD.primaria,
      "Four words from your own childhood: *escribe* them and explain them (in the present: *En mi país, la primaria es…*).",
      "En mi país, la primaria es de los cinco a los once años. No usamos uniforme. En el recreo jugamos fútbol. Cerca de mi casa hay una tiendita de dulces.",
      `^${words(12)}(?=.*(primaria|secundaria|kínder|kinder|recreo|salón|salon|tarea|uniforme|colonia|tiendita|bicicleta|pelota|columpio|prepa|escondidas|trompo|canicas))${notCopy("En mi país, la primaria es de los cinco a los once años. No usamos uniforme. En el recreo jugamos fútbol. Cerca de mi casa hay una tiendita de dulces.")}${PARA}$`,
      "What counts: words from the lesson, explained in a sentence.",
      { long: true },
    ),
    wrapup("U24.L01.a10", ["*El kínder, la primaria, la secundaria, la prepa; el recreo, la tarea, la colonia, la tiendita*.", "*De niño / de niña* = as a child."], ["Next: *jugaba, comía, vivía*."]),
  ],
};

// ---------------------------------------------------------------------------
// U24.L02

const GRANDPA: Block = {
  kind: "dialogue",
  lines: [{ who: "El abuelo Chuy", es: "De niño vivía en Celaya. Todos los días caminaba a la escuela con mis hermanos. En el recreo comíamos tortas de frijoles. En las tardes jugábamos canicas en la calle y los domingos mi mamá cocinaba pozole." }],
};

const L02: Lesson = {
  id: "U24.L02",
  slug: "u24-l02",
  title: "Jugaba, comía, vivía",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the regular imperfect to say what you used to do as a child.",
  version: "1",
  after: ["U24.L01"],
  activities: [
    {
      id: "U24.L02.a01",
      kind: "explain",
      step: 1,
      title: "What you used to do",
      concepts: ["G38", CARD.jugabaFutbol, CARD.ibamosPlaya, CARD.dondeVivias],
      blocks: [
        GRANDPA,
        { kind: "text", text: "To say what you **used to do**, or always did, in the past, Spanish uses the *imperfect* (*imperfecto*)." },
        {
          kind: "examples",
          items: [
            { es: "jugar: jugaba, jugabas, jugaba, jugábamos, jugaban", en: "*-ar* → *-aba*" },
            { es: "comer: comía, comías, comía, comíamos, comían · vivir: vivía…", en: "*-er / -ir* → *-ía*" },
            { es: "De niña vivía en Puebla. · ¿Jugabas fútbol?", en: "*yo* and *él / ella* are the same: context tells you" },
            { es: "siempre · todos los días · los domingos · a veces · cuando era niño", en: "words that often come with it" },
          ],
        },
        { kind: "note", text: "Accent marks: *jugábamos*, and every *-ía*. When to use this or the preterite in a story is a B1 topic; for now, use it for habits and descriptions. ✗ *jugía, comaba*." },
      ],
    },
    pick("U24.L02.a02", "G38", "*Completa*: *Todos los días ___ a la escuela.* (yo, *caminar*)", ["caminaba", "caminía", "caminé"], 0, "*-ar*: *caminaba*.", { wrong: { 1: ending("*-ar* verbs take *-aba*: *caminaba*."), 2: habitPret("Something you did every day, as a habit: *caminaba*.") } }),
    pick("U24.L02.a03", "G38", "*Completa*: *En el recreo ___ tortas.* (nosotros, *comer*)", ["comíamos", "comábamos", "comimos"], 0, "*-er*: *comíamos*.", { wrong: { 1: ending("*-er* verbs take *-ía*: *comíamos*."), 2: habitPret("A habit (every break): *comíamos*.") } }),
    bank("U24.L02.a14", "G38", "Grandpa's text: *De niño, ___ en el río todos los días.* (*nadar*)", ["nadé", "nadaba", "nado"], 1, "Every day, back then: imperfect, *nadaba*.", { wrong: { 0: { feedback: "*todos los días* is a habit in the past: imperfect.", tag: "preterito-por-habito" } } }),
    used("U24.L02.a04", "jugar", "to play", "tú", "jugabas", "*Jugabas*.", { wrong: [{ answer: "jugías", ...ending("*-ar*: *jugabas*.") }] }),
    used("U24.L02.a05", "vivir", "to live", "ellos", "vivían", "*Vivían*.", { wrong: [{ answer: "vivaban", ...ending("*-ir*: *vivían*.") }] }),
    used("U24.L02.a06", "cocinar", "to cook", "ella", "cocinaba", "*Cocinaba*."),
    used("U24.L02.a07", "jugar", "to play", "nosotros", "jugábamos", "*Jugábamos*, with an accent mark.", { wrong: [{ answer: "jugíamos", ...ending("*-ar*: *jugábamos*.") }] }),
    used("U24.L02.a08", "tener", "to have", "yo", "tenía", "*Tenía*: regular in the imperfect."),
    write("U24.L02.a09", "G38", "*Escribe* in Spanish: «As a child I lived in Puebla.»", ["De niño vivía en Puebla", "De niña vivía en Puebla", "Cuando era niño vivía en Puebla", "Cuando era niña vivía en Puebla"], "*De niño / de niña vivía en Puebla.*", {
      wrong: [{ answer: "De niño viví en Puebla", ...habitPret("Describing your childhood: *vivía*.") }, { answer: "De niño vivo en Puebla", feedback: "It's the past: *vivía*.", tag: "presente-por-pasado" }],
    }),
    write("U24.L02.a10", "G38", "*Escribe* in Spanish: «My grandmother cooked on Sundays.» (a habit)", ["Mi abuela cocinaba los domingos", "Los domingos mi abuela cocinaba"], "*Cocinaba los domingos.*", { wrong: [{ answer: "Mi abuela cocinó los domingos", ...habitPret("A habit (every Sunday): *cocinaba*.") }] }),
    own(
      "U24.L02.a11",
      "G38",
      "Your childhood: *escribe* five or six things you used to do, with *siempre, todos los días, los domingos…*",
      "De niña vivía en Vancouver. Todos los días caminaba a la escuela con mi hermano. En el recreo jugábamos fútbol. Los sábados veía caricaturas y los domingos comíamos con mis abuelos.",
      `^${times(4, IMPF)}${NO_IMPF_SLIPS}${notCopy("De niña vivía en Vancouver. Todos los días caminaba a la escuela con mi hermano. En el recreo jugábamos fútbol. Los sábados veía caricaturas y los domingos comíamos con mis abuelos.")}${PARA}$`,
      "What counts: four or more imperfect forms (*jugaba, comía, vivíamos…*).",
      { long: true, wrong: [{ answer: "De niño jugía fútbol y comaba tortas.", ...ending("*-ar → -aba*, *-er → -ía*: *jugaba, comía*.") }] },
    ),
    turn(
      "U24.L02.a12",
      "G38",
      "A friend asks. *Contesta* with two or three habits.",
      "Siempre íbamos a casa de mis abuelos en el campo. Nadábamos en el río y en la noche jugábamos cartas.",
      `^${times(2, IMPF)}${NO_IMPF_SLIPS}${PARA}$`,
      "What counts: two imperfect forms.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Beto", es: "Oye, ¿qué hacías en las vacaciones de niño?" }] } },
    ),
    wrapup("U24.L02.a13", ["Habits in the past: *-aba* (*-ar*), *-ía* (*-er / -ir*).", "*Jugábamos, comíamos*: accent marks.", `${SPEAKING_NOTE}`], ["Next: *era, iba, veía*, and describing the past."]),
  ],
};

// ---------------------------------------------------------------------------
// U24.L03

const PHOTO: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Foto de 1994: la abuela Elena, 60 años", "pelo blanco y corto · lentes grandes · muy seria en las fotos, pero muy divertida", "su casa: pequeña, azul, con un árbol enorme en el patio"],
  caption: "An old photo",
};

const L03: Lesson = {
  id: "U24.L03",
  slug: "u24-l03",
  title: "Era, iba, veía",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the three irregular imperfects and describe people, places and things in the past.",
  version: "1",
  after: ["U24.L02"],
  activities: [
    {
      id: "U24.L03.a01",
      kind: "explain",
      step: 1,
      title: "Three irregular verbs, and describing",
      concepts: ["G38", CARD.casaEraGrande, CARD.cuandoEraNina, CARD.buenaOnda],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "ser: era, eras, era, éramos, eran", en: "" },
            { es: "ir: iba, ibas, iba, íbamos, iban", en: "" },
            { es: "ver: veía, veías, veía, veíamos, veían", en: "only these three are irregular" },
            { es: "había", en: "there was / there were (from *hay*)" },
          ],
        },
        { kind: "text", text: "Use the imperfect to describe what people, places and things were like: *Mi abuelo era alto y muy serio. La casa era pequeña. Tenía el pelo largo. La escuela estaba lejos. Había un árbol enorme.*" },
        { kind: "note", text: "*Mi maestra de primaria era muy buena onda* (nice, Mexico, informal). *Veía caricaturas* (cartoons, Mexico). You'll hear *habían muchos árboles* in Mexico and elsewhere; the standard form is *había*. ✗ *seía, iía*." },
      ],
    },
    pick("U24.L03.a02", "G38", "*Completa*: *Mi abuelo ___ alto y muy serio.*", ["era", "seía", "fue"], 0, "Describing: *era*.", { wrong: { 1: eraIba("*Ser* is irregular: *era*."), 2: { feedback: "Describing what someone was like: *era*.", tag: "preterito-por-descripcion" } } }),
    pick("U24.L03.a03", "G38", "*Completa*: *Todos los veranos ___ a la playa.* (nosotros)", ["íbamos", "iíamos", "fuimos"], 0, "A habit: *íbamos*.", { wrong: { 1: eraIba("*Ir* is irregular: *íbamos*."), 2: habitPret("Every summer, a habit: *íbamos*.") } }),
    bank("U24.L03.a13", "G38", "An old photo: *La casa ___ blanca y ___ un jardín.*", ["fue … tuvo", "era … tenía", "es … tiene"], 1, "Describing how something was: imperfect, *era… tenía*."),
    used("U24.L03.a04", "ser", "to be", "yo", "era", "*Era*.", { wrong: [{ answer: "seía", ...eraIba("*Era*.") }] }),
    used("U24.L03.a05", "ir", "to go", "ellos", "iban", "*Iban*.", { wrong: [{ answer: "iían", ...eraIba("*Iban*.") }] }),
    used("U24.L03.a06", "ver", "to watch", "tú", "veías", "*Veías*.", { wrong: [{ answer: "vías", ...eraIba("*Ver* keeps its *e*: *veías*.") }] }),
    write("U24.L03.a07", "G38", "*Escribe* in Spanish: «There was a corner shop in my neighbourhood.»", ["Había una tiendita en mi colonia", "En mi colonia había una tiendita"], "*Había una tiendita.*", {
      accepted: [{ answer: "Había una tiendita en mi barrio", feedback: "Correct. In Mexican cities: *colonia*.", tag: "variante-regional" }],
      wrong: [{ answer: "Hubo una tiendita en mi colonia", feedback: "Describing how things were: *había*.", tag: "preterito-por-descripcion" }],
    }),
    write("U24.L03.a08", "G38", "*Escribe* in Spanish: «There were a lot of trees.»", ["Había muchos árboles"], "*Había muchos árboles*: *había* doesn't change in the plural.", {
      accepted: [{ answer: "Habían muchos árboles", feedback: "Heard a lot in Mexico and elsewhere; the standard form is *había muchos árboles*.", tag: "habian" }],
    }),
    own(
      "U24.L03.a09",
      "G38",
      "*Lee* the photo notes and describe the grandmother and her house (three or four sentences).",
      "La abuela Elena tenía el pelo blanco y corto y usaba lentes grandes. Era muy seria en las fotos, pero muy divertida. Su casa era pequeña y azul, y había un árbol enorme en el patio.",
      `^${times(3, IMPF)}${NO_IMPF_SLIPS}${notCopy("La abuela Elena tenía el pelo blanco y corto y usaba lentes grandes. Era muy seria en las fotos, pero muy divertida. Su casa era pequeña y azul, y había un árbol enorme en el patio.")}${PARA}$`,
      "What counts: three imperfect forms (*era, tenía, había…*).",
      { long: true, scene: PHOTO },
    ),
    own(
      "U24.L03.a10",
      "G38",
      "A person important to you as a child: what were they like (looks, character), and one thing you used to do together.",
      "Mi tío Pancho era bajito y tenía bigote. Era muy chistoso y siempre cantaba. Los domingos íbamos juntos al parque y me compraba un helado.",
      `^${words(15)}${times(3, IMPF)}(?=.*${at("(era|eran|ten[ií]a|ten[ií]an)")})${NO_IMPF_SLIPS}${notCopy("Mi tío Pancho era bajito y tenía bigote. Era muy chistoso y siempre cantaba. Los domingos íbamos juntos al parque y me compraba un helado.")}${PARA}$`,
      "What counts: a description (*era, tenía*) and a habit (*íbamos, jugábamos…*).",
      { long: true },
    ),
    own(
      "U24.L03.a11",
      "G38",
      "Describe your house or your school when you were a child, for a friend.",
      "Mi primaria era grande y vieja. Tenía un patio con columpios y había una tiendita enfrente. Mi salón estaba en el segundo piso.",
      `^${times(2, IMPF)}${NO_IMPF_SLIPS}${notCopy("Mi primaria era grande y vieja. Tenía un patio con columpios y había una tiendita enfrente. Mi salón estaba en el segundo piso.")}${PARA}$`,
      "What counts: two imperfect forms describing the place.",
      { long: true },
    ),
    wrapup("U24.L03.a12", ["*Era, iba, veía*: the only three irregular imperfects.", "Describing the past: *era, tenía, estaba, había*."], ["Next: *antes* and *ahora*."]),
  ],
};

// ---------------------------------------------------------------------------
// U24.L04

const STREET: Block = {
  kind: "sign",
  style: "street",
  lines: ["Calle Hidalgo, 1990: casas de un piso · una tiendita · niños jugando en la calle · pocos carros", "Calle Hidalgo, hoy: edificios de seis pisos · un supermercado · mucho tráfico · un café"],
  caption: "The same street, then and now",
};
const NEIGHBOUR: Block = {
  kind: "dialogue",
  lines: [{ who: "Don Fermín, vecino", es: "Antes la colonia era muy tranquila: todos nos conocíamos y los niños jugaban en la calle hasta la noche. Había un mercado los martes. Ahora hay edificios por todos lados, mucho tráfico y ya no hay mercado. Pero ahora tenemos metro, y eso sí me gusta." }],
};

const L04: Lesson = {
  id: "U24.L04",
  slug: "u24-l04",
  title: "Antes y ahora",
  profile: "RI",
  minutes: "8–10",
  objective: "Compare the past with the present: *antes* + imperfect, *ahora* + present.",
  version: "1",
  after: ["U24.L03"],
  activities: [
    {
      id: "U24.L04.a01",
      kind: "explain",
      step: 1,
      title: "Then and now",
      concepts: ["G38", "G33", CARD.antes, CARD.ahora, CARD.trabajabaBanco],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Antes vivía con mis papás; ahora vivo solo.", en: "*antes* + imperfect, *ahora* + present" },
            { es: "Antes era más tímido que ahora.", en: "with a comparison" },
            { es: "Antes no me gustaba el café; ahora tomo tres al día.", en: "*gustaba*: like *gusta*" },
            { es: "Ya no veo caricaturas.", en: "*ya no* + present = no longer" },
          ],
        },
        { kind: "note", text: "✗ *Antes vivo…* · *Ya no* (no longer) is not *todavía no* (not yet)." },
      ],
    },
    pick("U24.L04.a02", "G38", "*Completa*: *Antes ___ en un banco; ahora soy maestra.*", ["trabajaba", "trabajo"], 0, "*Antes* + imperfect.", { wrong: { 1: antesPresent("With *antes*: *trabajaba*.") } }),
    pick("U24.L04.a03", "G38", "*Completa*: *___ juego fútbol: me duele la rodilla.*", ["Ya no", "Todavía no"], 0, "No longer: *ya no*.", { wrong: { 1: { feedback: "*Todavía no* = not yet. No longer: *ya no*.", tag: "ya-todavia" } } }),
    bank("U24.L04.a11", "G38", "The same street, 1990 and today: *Antes ___ una tiendita; ahora hay un Oxxo.*", ["había", "hay", "hubo"], 0, "How it was before: *había*."),
    own(
      "U24.L04.a04",
      "G38",
      "*Mira* the two pictures of the street and *escribe* three changes (*antes… ahora…*).",
      "Antes había casas de un piso; ahora hay edificios. Antes los niños jugaban en la calle y había pocos carros; ahora hay mucho tráfico. Antes había una tiendita y ahora hay un supermercado.",
      `^(?=.*${at("antes")})(?=.*${at("ahora")})${times(2, IMPF)}${NO_ANTES_PRESENT}${NO_IMPF_SLIPS}${notCopy("Antes había casas de un piso; ahora hay edificios. Antes los niños jugaban en la calle y había pocos carros; ahora hay mucho tráfico. Antes había una tiendita y ahora hay un supermercado.")}${PARA}$`,
      "What counts: *antes* + imperfect and *ahora* + present.",
      { long: true, scene: STREET, wrong: [{ answer: "Antes hay casas y ahora hay edificios.", ...antesPresent("With *antes*: *había*.") }] },
    ),
    write("U24.L04.a05", "G38", "*Escribe* in Spanish: «Before, I didn't like coffee; now I drink three a day.»", ["Antes no me gustaba el café; ahora tomo tres al día", "Antes no me gustaba el café, ahora tomo tres al día", "Antes no me gustaba el café. Ahora tomo tres al día"], "*No me gustaba… ahora tomo…*", {
      wrong: [{ answer: "Antes no me gusta el café; ahora tomo tres al día", ...antesPresent("With *antes*: *no me gustaba*.") }],
    }),
    write("U24.L04.a06", "G38", "*Escribe* in Spanish: «Before, I was shyer than now.»", ["Antes era más tímido que ahora", "Antes era más tímida que ahora", "Antes yo era más tímido que ahora", "Antes yo era más tímida que ahora"], "*Antes era más tímido que ahora.*", { wrong: [{ answer: "Antes soy más tímido que ahora", ...antesPresent("With *antes*: *era*.") }] }),
    read("U24.L04.a07", "G38", "*Lee* (soon: listen) *y contesta*: name two changes in don Fermín's neighbourhood.", NEIGHBOUR, ["(build|edific|traffic|trafico|market|mercado|metro|subway|calm|tranquil|children|niños|ninos)"], "Now there are buildings everywhere and a lot of traffic; the market is gone; now there's a metro.", "*Ahora hay edificios… mucho tráfico y ya no hay mercado. Pero ahora tenemos metro.*"),
    read("U24.L04.a08", "G38", "*Lee y contesta*: what change does don Fermín like?", NEIGHBOUR, ["(metro|subway|underground)"], "The metro.", "*Pero ahora tenemos metro, y eso sí me gusta.*"),
    own(
      "U24.L04.a09",
      "G38",
      "Five changes in your life with *antes / ahora*: two with a comparison and one with *ya no*.",
      "Antes vivía con mis papás; ahora vivo con mi pareja. Antes era más tímida que ahora. Antes comía más dulces que verduras. Ya no juego videojuegos. Antes trabajaba en una tienda y ahora soy enfermera.",
      `^(?=.*${at("antes")})(?=.*${at("ya no")})${times(2, IMPF)}(?=.*${at(`((m[aá]s|menos)( ${W}){0,2} que|tan ${W} como|(mejor|peor|mayor|menor) que)`)})${NO_ANTES_PRESENT}${NO_IMPF_SLIPS}${notCopy("Antes vivía con mis papás; ahora vivo con mi pareja. Antes era más tímida que ahora. Antes comía más dulces que verduras. Ya no juego videojuegos. Antes trabajaba en una tienda y ahora soy enfermera.")}${PARA}$`,
      "What counts: *antes* + imperfect, a comparison and *ya no*.",
      { long: true },
    ),
    wrapup("U24.L04.a10", ["*Antes* + imperfect, *ahora* + present; *ya no* = no longer.", "*Antes era más tímido que ahora.*"], ["Next: doña Rosa's memories."]),
  ],
};

// ---------------------------------------------------------------------------
// U24.L05

const ROSA: Block = {
  kind: "dialogue",
  lines: [
    { who: "Doña Rosa", es: "Yo crecí en un pueblo de Michoacán. Nuestra casa era de adobe y no teníamos luz: en la noche usábamos velas." },
    { who: "Doña Rosa", es: "Todos los días íbamos por agua al río con mis hermanas. Mi mamá hacía las tortillas a mano, y mi papá trabajaba en el campo." },
    { who: "Doña Rosa", es: "Los domingos íbamos a la plaza: había música, vendían elotes y los muchachos daban vueltas alrededor del kiosco." },
    { who: "Doña Rosa", es: "Un día llegó un circo al pueblo. ¡Ahí vi un elefante por primera vez! Me dio mucho miedo y mucha risa. Nunca lo olvidé." },
    { who: "Doña Rosa", es: "Ahora vivo en Morelia con mis nietos. Tenemos de todo, pero a veces extraño el silencio del pueblo." },
  ],
};

const L05: Lesson = {
  id: "U24.L05",
  slug: "u24-l05",
  title: "Recuerdos de mi abuela",
  profile: "CO",
  minutes: "9–11",
  objective: "Understand a long memory told by someone else: what life was like, what they used to do, and one thing that happened.",
  version: "1",
  after: ["U24.L04"],
  activities: [
    {
      id: "U24.L05.a01",
      kind: "explain",
      step: 1,
      title: "How it was, and one day",
      concepts: [CARD.pueblo, CARD.rio, CARD.plaza, CARD.circo, CARD.tortillasAMano],
      blocks: [
        { kind: "text", text: "Doña Rosa describes how things were (*era, teníamos, había*) and then tells one thing that happened once (*un día llegó…*). You don't need to choose between those forms yet: just follow the story." },
        {
          kind: "examples",
          items: [
            { es: "el pueblo · el adobe · la luz", en: "the village · sun-dried mud brick · electricity (*la luz*, Mexico; also «light»)" },
            { es: "el río · a mano · la plaza · el circo", en: "the river · by hand · the town square · the circus" },
          ],
        },
      ],
    },
    bank("U24.L05.a10", "G38", "Sort the memory: *Un día llegó un circo al pueblo.*", ["how it was (imperfect)", "what happened one day (preterite)"], 1, "*Un día… llegó*: one event, so preterite."),
    read("U24.L05.a02", "G38", "*Lee y contesta*: what was her house like?", ROSA, ["(adobe|mud|brick)"], "It was made of adobe, with no electricity.", "*Nuestra casa era de adobe y no teníamos luz.*"),
    read("U24.L05.a03", "G38", "*Lee y contesta*: what did they use to do on Sundays?", ROSA, ["(square|plaza|music|musica|kiosk|kiosco)"], "They went to the town square: music, elotes, young people walking round the bandstand.", "*Los domingos íbamos a la plaza.*"),
    read("U24.L05.a04", "G35", "*Lee y contesta*: what happened one day?", ROSA, ["(circus|circo|elephant|elefante)"], "A circus came and she saw an elephant for the first time.", "*Un día llegó un circo… vi un elefante por primera vez.*"),
    read("U24.L05.a05", "G38", "*Lee y contesta*: why do you think she remembers the elephant so well?", ROSA, ["(first|primera|never|nunca|scared|miedo|fear|afraid|laugh|risa|new|special|amaz)"], "It was the first time she saw one, and it made her scared and laugh: a strong feeling.", "Something new and emotional (*mucho miedo y mucha risa*) is easy to remember."),
    read("U24.L05.a06", "G38", "*Lee y contesta*: where does doña Rosa live now?", ROSA, ["morelia"], "In Morelia, with her grandchildren.", "*Ahora vivo en Morelia con mis nietos.*", { not: "(pueblo|village)" }),
    read("U24.L05.a07", CARD.pueblo, "*Lee*: what does *no teníamos luz* mean here?", ROSA, ["(electric|power)"], "We had no electricity.", "*La luz* = electricity in everyday Mexican Spanish (*pagar la luz* = pay the electricity bill).", { activityType: "TM" }),
    own(
      "U24.L05.a08",
      "G38",
      "*Escribe* two differences between doña Rosa's childhood and yours.",
      "Doña Rosa no tenía luz, pero yo veía la tele todas las tardes. Ella iba por agua al río; yo vivía en un departamento en la ciudad.",
      `^${times(2, IMPF)}${NO_IMPF_SLIPS}${notCopy("Doña Rosa no tenía luz, pero yo veía la tele todas las tardes. Ella iba por agua al río; yo vivía en un departamento en la ciudad.")}${PARA}$`,
      "What counts: two differences, with imperfect forms.",
      { long: true, scene: ROSA },
    ),
    wrapup("U24.L05.a09", ["You followed a memory: how things were (*era, había, íbamos*) and one day (*llegó, vi*).", "*La luz* = electricity."], ["Next: comparing childhoods with a friend."]),
  ],
};

// ---------------------------------------------------------------------------
// U24.L06

const BETO = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Beto (creció en Monterrey)", es: line }] });

const L06: Lesson = {
  id: "U24.L06",
  slug: "u24-l06",
  title: "De niño yo…",
  profile: "ES",
  minutes: "12–15",
  objective: "Compare your childhood with a friend's in a written chat, and write a memory in the Journal.",
  version: "1",
  after: ["U24.L05"],
  activities: [
    {
      id: "U24.L06.a01",
      kind: "explain",
      step: 1,
      title: "Old photos",
      concepts: ["G38", "G33"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¿Dónde vivías? · ¿Cómo era tu escuela? · ¿A qué jugabas?", en: "questions in the imperfect" },
            { es: "¿Qué te gustaba comer? — Me gustaban los tamales.", en: "*gustaba / gustaban*, like *gusta / gustan*" },
            { es: "—¿A qué jugabas de niño? —Jugaba fútbol en la calle. ¿Y tú? —Yo era muy tímida; leía mucho.", en: "" },
          ],
        },
        { kind: "note", text: `For likes that lasted, *me gustaba* (not *me gustó*, which is one moment). ${SPEAKING_NOTE}` },
      ],
    },
    build("U24.L06.a02", "G38", "*Ordena* the chat.", ["¿A qué jugabas de niño?", "Jugaba fútbol en la calle. ¿Y tú?", "Yo era muy tímida; leía mucho.", "¡Yo también leía mucho!"], "Question, answer and question back, answer, reaction."),
    turn("U24.L06.a03", "G38", "*Fotos viejas.* Beto shows you a photo. *Contesta* and ask him something back.", "Yo vivía en Ottawa, en una casa con jardín. ¿Y tú dónde vivías?", `^(?=.*¿)${times(1, IMPF)}${NO_IMPF_SLIPS}${PARA}$`, "What counts: an imperfect form and a question back.", {
      long: true,
      scene: BETO("Mira, esta es mi casa en Monterrey: vivíamos en la colonia Mitras. ¿Y tú, dónde vivías de niño?"),
    }),
    turn("U24.L06.a04", "G38", "Ask him two questions about his childhood.", "¿Cómo era tu escuela? ¿A qué jugabas en el recreo?", `^(?=(.*?¿){2})${times(2, IMPF)}${PARA}$`, "What counts: two questions in the imperfect (*¿Cómo era…? ¿Qué hacías…?*).", { long: true, scene: BETO("Vivía con mis papás y mis tres hermanos. ¡Éramos muchos!") }),
    turn(
      "U24.L06.a05",
      "G38",
      "*Contesta*: three things you used to do, and compare with him.",
      "Yo también jugaba fútbol, pero en mi escuela hacía mucho frío y jugábamos hockey. Mi primaria era más pequeña que la tuya. Los sábados iba a clases de natación.",
      `^${times(3, IMPF)}(?=.*${at(`((m[aá]s|menos)( ${W}){0,2} que|tan ${W} como|(mejor|peor|mayor|menor) que|tambi[eé]n|tampoco)`)})${NO_IMPF_SLIPS}${PARA}$`,
      "What counts: three imperfect forms and a comparison (*más… que, también…*).",
      { long: true, scene: BETO("Mi primaria era enorme y en el recreo jugábamos fútbol con una pelota de plástico. ¿Y tú, qué hacías?") },
    ),
    turn(
      "U24.L06.a06",
      "G38",
      "*Contesta*: describe someone from your childhood (two descriptions).",
      "Mi mejor amiga se llamaba Ana. Era muy alegre y tenía el pelo rizado. Siempre nos sentábamos juntas.",
      `^${times(2, IMPF)}(?=.*${at("(era|eran|ten[ií]a|ten[ií]an|estaba)")})${NO_IMPF_SLIPS}${PARA}$`,
      "What counts: two descriptions (*era…, tenía…*).",
      { long: true, scene: BETO("¿Y quién era tu mejor amigo o amiga? ¿Cómo era?"), wrong: [{ answer: "Mi mejor amiga fue alegre.", feedback: "Describing what someone was like: *era alegre*.", tag: "preterito-por-descripcion" }] },
    ),
    journal(
      "U24.L06.a07",
      "G38",
      "*Journal: Cuando era niño / niña* (about 60–90 words): where you lived, what you used to do, what someone was like, and one *antes / ahora*.",
      "Cuando era niña vivía en un pueblo cerca del mar. Mi casa era pequeña y tenía un jardín con un mango. Todos los días caminaba a la escuela con mi hermana. En las tardes jugábamos en la playa y mi abuela nos hacía limonada. Mi abuela era más paciente que nadie. Antes me daba miedo el mar; ahora nado todos los fines de semana.",
      `^${words(40)}${times(5, IMPF)}(?=.*${at("antes")})${NO_IMPF_SLIPS}${NO_ANTES_PRESENT}${notCopy("Cuando era niña vivía en un pueblo cerca del mar. Mi casa era pequeña y tenía un jardín con un mango. Todos los días caminaba a la escuela con mi hermana. En las tardes jugábamos en la playa y mi abuela nos hacía limonada. Mi abuela era más paciente que nadie. Antes me daba miedo el mar; ahora nado todos los fines de semana.")}${PARA}$`,
      "What counts: about 60 words, five imperfect forms, and *antes… ahora…*",
    ),
    wrapup("U24.L06.a08", ["*¿Dónde vivías? ¿Cómo era…? ¿A qué jugabas? Me gustaba…*", "You compared two childhoods and wrote your own memory."], ["Next: the Unit 24 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U24.L07

const TEACHER: Block = {
  kind: "dialogue",
  lines: [{ who: "El maestro Ernesto, jubilado", es: "Fui maestro de primaria treinta años. Al principio, en los ochenta, la escuela era de dos salones y los niños llegaban caminando desde los ranchos. No había computadoras: escribíamos en el pizarrón con gis. Los niños eran muy traviesos, pero muy cariñosos. En el recreo yo jugaba fútbol con ellos. ¡Eran otros tiempos!" }],
};
const ARTICLE: Block = {
  kind: "dialogue",
  lines: [{ who: "Artículo · Así eran los juegos de los noventa", es: "En los noventa los niños mexicanos pasaban las tardes en la calle. Jugaban al trompo, a las canicas y a las escondidas. No había celulares: para hablar con un amigo, ibas a tocar a su puerta. Los domingos muchas familias veían caricaturas juntas. Hoy los niños juegan más en casa, con pantallas." }],
};

const L07: Lesson = {
  id: "U24.L07",
  slug: "u24-l07",
  title: "Comprobación de la Unidad 24",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 24: the imperfect for habits and descriptions, and *antes / ahora*.",
  version: "1",
  after: ["U24.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U24.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "New situations, no hints. Answer what you can; nothing is locked, and anything that needs more practice comes back in your reviews." },
        { kind: "note", text: "In the dictations, the accent marks of *-ía* and *-ábamos* count." },
      ],
    },
    read("U24.L07.a02", "G38", "*Lee* (soon: listen) *y contesta*: what was the school like at first?", TEACHER, ["(two|dos|2)"], "It had only two classrooms.", "*La escuela era de dos salones.*"),
    read("U24.L07.a03", "G38", "*Lee y contesta*: how did the children get to school?", TEACHER, ["(walk|camin|foot)"], "They walked from the ranches.", "*Los niños llegaban caminando desde los ranchos.*"),
    read("U24.L07.a04", "G38", "*Lee y contesta*: what did the teacher do at break?", TEACHER, ["(football|soccer|futbol)"], "He played football with the children.", "*En el recreo yo jugaba fútbol con ellos.*"),
    read("U24.L07.a05", "G38", "*Lee el artículo y contesta*: how did you talk to a friend in the nineties?", ARTICLE, ["(door|puerta|knock|tocar|went|house|casa)"], "You went and knocked on their door.", "*Ibas a tocar a su puerta.*"),
    read("U24.L07.a06", "G38", "*Lee y contesta*: what's different today?", ARTICLE, ["(home|casa|screen|pantalla|inside|indoors|phone)"], "Children play more at home, with screens.", "*Hoy los niños juegan más en casa, con pantallas.*"),
    write("U24.L07.a07", "G38", "*Completa*: *De niños, mis hermanos y yo ___ en la calle.* (*jugar*)", ["jugábamos"], "*Jugábamos*.", { placeholder: "…", wrong: [{ answer: "jugíamos", ...ending("*-ar*: *jugábamos*.") }, { answer: "jugamos", feedback: "As a habit in the past: *jugábamos*.", tag: "presente-por-pasado" }] }),
    write("U24.L07.a08", "G38", "*Completa*: *Mi abuela ___ muy cariñosa.* (*ser*)", ["era"], "*Era*.", { placeholder: "…", wrong: [{ answer: "fue", feedback: "Describing what she was like: *era*.", tag: "preterito-por-descripcion" }, { answer: "seía", ...eraIba("*Era*.") }] }),
    write("U24.L07.a09", "G38", "*Completa*: *Todos los veranos ___ a Acapulco.* (nosotros, *ir*)", ["íbamos"], "*Íbamos*.", { placeholder: "…", wrong: [{ answer: "fuimos", ...habitPret("Every summer, a habit: *íbamos*.") }] }),
    write("U24.L07.a10", "G38", "*Completa*: *Antes ___ en un rancho; ahora vivo en Guadalajara.* (yo, *vivir*)", ["vivía"], "*Vivía*.", { placeholder: "…", wrong: [{ answer: "vivo", ...antesPresent("With *antes*: *vivía*.") }, { answer: "vivaba", ...ending("*-ir*: *vivía*.") }] }),
    strictAccents(dictation("U24.L07.a11", "G38", "We ate at my grandmother's every Sunday.", ["Comíamos en casa de mi abuela todos los domingos", "Todos los domingos comíamos en casa de mi abuela"], "*Comíamos*.", { wrong: [{ answer: "Comiamos en casa de mi abuela todos los domingos", ...accentImpf("*Comíamos*: the *í* carries the accent mark.") }] }), ACCENT),
    strictAccents(dictation("U24.L07.a12", "G38", "My dad worked in a bank.", ["Mi papá trabajaba en un banco"], "*Trabajaba*."), ACCENT),
    own(
      "U24.L07.a13",
      "G38",
      "Describe a person from your childhood and what you used to do together (about 50–70 words).",
      "De niño mi persona favorita era mi tía Lupe. Era alta, tenía una risa muy fuerte y siempre olía a canela. Vivía en la casa de al lado. Todas las tardes yo iba a su casa: hacíamos galletas, veíamos telenovelas y me contaba historias de su pueblo. Antes la veía todos los días; ahora la llamo los domingos.",
      `^${words(35)}${times(5, IMPF)}(?=.*${at("(era|eran|ten[ií]a|ten[ií]an)")})${NO_IMPF_SLIPS}${NO_ANTES_PRESENT}${notCopy("De niño mi persona favorita era mi tía Lupe. Era alta, tenía una risa muy fuerte y siempre olía a canela. Vivía en la casa de al lado. Todas las tardes yo iba a su casa: hacíamos galletas, veíamos telenovelas y me contaba historias de su pueblo. Antes la veía todos los días; ahora la llamo los domingos.")}${PARA}$`,
      "What counts: about 50 words, five imperfect forms, with a description.",
      { long: true },
    ),
    wrapup("U24.L07.a14", ["You used Unit 24 in new situations: *jugaba, comía, era, iba, había*, and *antes / ahora*.", "Choosing between the imperfect and the preterite in a story comes in B1."], ["Next: Unit 25, *Vidas*: telling a life, and the A2.2 course check."]),
  ],
};

export const UNIT_24: Unit = {
  id: "U24",
  slug: "u24",
  number: 24,
  level: "a2",
  course: "A2.2",
  title: "Cuando era niño",
  english: "When I was a child",
  purpose:
    "The imperfect for what you used to do and what things were like: jugaba, comía, era, iba, había. Childhood in Mexico (la primaria, el recreo, la tiendita), antes and ahora, doña Rosa's memories of her village, and comparing childhoods with a friend.",
  note: "Choosing between the imperfect and the preterite in a story is a B1 goal: here the two only appear together in a memory you read. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
