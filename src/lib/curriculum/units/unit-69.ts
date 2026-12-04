// Unit 69 — Lo que importa es… (Course C1.1, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §2, Unidad 69 (U69.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// G95 (cleft sentences: fue Lucía quien, lo que necesitamos es…) and G96
// (word order and focus: a fronted object takes its pronoun, the new
// information goes last), a public speech read for its emphasis, and the
// C1.1 course check (C1_1_COURSE_CHECK in level-check.ts, reading and
// writing). *Fue en Puebla que* and *es por eso que* are very common in
// Mexico and accepted with a note (CC1-16). The mayor, her speech, the
// library, the column and its writer are invented; no party or programme.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { CONCEDE, STANCE, distinctN, noCopyFrom } from "./b2";
import { CLEFT, COLLOCATIONS, NOMINAL, NO_CALQUE, REFORM, RUBRIC_NOTE_C1, interpret, moodSubj, noMoodInd } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_69_CONTENT_KEY = "sobremesa-lesson-content-u69";

const G95 = "G95";
const G96 = "G96";
const G90 = "G90";

/** Catalogue senses practised in this unit. */
const CARD = {
  loQuePasa: "avanzado-frases-para-argumentar-lo-que-pasa-es-que",
  loQueImporta: "v-lo-que-importa-es",
  loQueMas: "frases-avanzado-lo-que-el-cual-cuyo-lo-que-mas-me-gusta-de-mexico-es-l",
  inaugurar: "v-inaugurar",
  acervo: "v-acervo",
  comunidad: "medio-vida-y-sociedad-comunidad",
  compromiso: "medio-personalidad-y-relaciones-compromiso",
  agradecimiento: "v-agradecimiento",
  patronato: "v-patronato",
  prestamo: "avanzado-negocios-y-finanzas-prestamo",
  salaDeLectura: "v-sala-de-lectura",
  cometer: "extra-verbos-1-cometer",
  medidas: "v-tomar-medidas",
  cabo: "v-llevar-a-cabo",
  insinuar: "avanzado-mas-verbos-avanzados-2-insinuar",
  noEsQue: "frases-avanzado-decir-lo-que-otro-dijo-no-es-que-no-quiera-es-que-no-p",
  aunque: "palabras-aunque",
  homeOffice: "trabajo-recursos-humanos-home-office",
};

// ---------------------------------------------------------------------------
// Feedback

const relNote = (answer: string, feedback = "Accepted: *que* here is very common in Mexico. In a formal text, the model is *donde / cuando / quien*.") => ({ answer, feedback, tag: "hendida-relativo" });
const tense = (answer: string, feedback: string) => ({ answer, feedback, tag: "hendida-tiempo" });
const noSer = (answer: string, feedback: string) => ({ answer, feedback, tag: "lo-que-sin-ser" });
const noPron = (answer: string, feedback: string) => ({ answer, feedback, tag: "anteposicion-sin-pronombre" });

// ---------------------------------------------------------------------------
// U69.L01 — Fue ella quien…, lo que pasa es que…

const MOST_MODEL =
  "Lo que más me gusta de mi trabajo es la gente. Lo que más me cuesta es levantarme temprano. Lo que más extraño de mi pueblo son las tardes en la plaza.";
const WORK_GROUP: Block = {
  kind: "dialogue",
  lines: [
    { who: "Rafa (grupo «Equipo ventas»)", es: "Otra vez llegó tarde el reporte del cliente. Hana, ¿qué pasó? 🙄" },
    { who: "Tú lo sabes", es: "Hana lo terminó el jueves. Fuiste tú quien lo mandó tarde, porque el sistema se cayó el viernes." },
  ],
};
const WORK_MODEL =
  "Rafa, no fue Hana quien mandó tarde el reporte: ella lo terminó el jueves. Fui yo quien lo envió, y lo que pasó es que el sistema se cayó el viernes. Ya hablé con el cliente.";

const L01: Lesson = {
  id: "U69.L01",
  slug: "u69-l01",
  title: "Fue ella quien…, lo que pasa es que…",
  profile: "GR",
  minutes: "11–13",
  objective: "Use cleft sentences to highlight a person, a thing, a place, a time or a reason.",
  version: "1",
  after: ["U68.L04"],
  activities: [
    {
      id: "U69.L01.a01",
      kind: "explain",
      step: 2,
      title: "Ser + lo destacado + relativo",
      concepts: [G95, CARD.loQuePasa, CARD.loQueImporta, CARD.loQueMas],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Fue Lucía quien (la que) lo propuso.", en: "a person: it was Lucía who…" },
            { es: "Lo que necesitamos es tiempo.", en: "a thing: what we need is…" },
            { es: "Fue en Puebla donde nos conocimos.", en: "a place" },
            { es: "Fue en 2019 cuando cambió todo.", en: "a time" },
            { es: "Es por eso por lo que me fui.", en: "a reason (es por eso que, very common)" },
            { es: "Lo que pasa es que no me avisaron.", en: "the thing is…" },
          ],
        },
        { kind: "text", text: "La fórmula: ***ser*** + **lo destacado** + **el relativo adecuado** (*quien / el que* para personas, *donde* para lugares, *cuando* para momentos). *Ser* va en el mismo tiempo que el verbo: *fue … quien propuso*; *es … quien propone*." },
        { kind: "note", text: "*Fue en Puebla que…* and *es por eso que* are very common in Mexico: accepted. In a formal text, *donde, cuando, quien*. Don't drop *es*: ✘ *lo que necesitamos tiempo*." },
      ],
    },
    write("U69.L01.a02", G95, "*Destaca* a Lucía: «Lucía propuso el cambio.»", ["Fue Lucía quien propuso el cambio", "Fue Lucía la que propuso el cambio"], "*Fue Lucía quien propuso el cambio.*", {
      activityType: "GU",
      long: true,
      placeholder: "la oración",
      accepted: [relNote("Fue Lucía que propuso el cambio", "Accepted in conversation. In writing, the model is *quien* or *la que*.")],
      wrong: [tense("Fue Lucía quien propone el cambio", "*Fue* and *propone* don't match: *fue… quien propuso*.")],
    }),
    write("U69.L01.a03", G95, "*Destaca* «tiempo»: «Necesitamos tiempo.»", ["Lo que necesitamos es tiempo"], "*Lo que necesitamos es tiempo.*", {
      activityType: "GU",
      long: true,
      placeholder: "la oración",
      wrong: [noSer("Lo que necesitamos tiempo", "Don't drop *es*: *lo que necesitamos **es** tiempo*.")],
    }),
    write("U69.L01.a04", G95, "*Destaca* el lugar: «Nos conocimos en Puebla.»", ["Fue en Puebla donde nos conocimos"], "*Fue en Puebla donde nos conocimos.*", {
      activityType: "GU",
      long: true,
      placeholder: "la oración",
      accepted: [relNote("Fue en Puebla que nos conocimos")],
    }),
    write("U69.L01.a05", G95, "*Destaca* el momento: «Todo cambió en 2019.»", ["Fue en 2019 cuando todo cambió", "Fue en 2019 cuando cambió todo"], "*Fue en 2019 cuando cambió todo.*", {
      activityType: "GU",
      long: true,
      placeholder: "la oración",
      accepted: [relNote("Fue en 2019 que todo cambió"), relNote("Fue en 2019 que cambió todo")],
    }),
    own(
      "U69.L01.a06",
      G95,
      "*Corrige* con una hendida: «—Fue Iván quien rompió la ventana, ¿no?» (Fue Toño.)",
      "No, fue Toño quien la rompió.",
      `^(no,? )?(fue toño (quien|el que|que) (la )?rompi[oó]|no fue iv[aá]n,? fue toño)`,
      "What counts: *fue Toño quien la rompió*.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U69.L01.a07",
      CARD.loQueImporta,
      "*Corrige* con *lo que… es*: «—Lo que te molesta es el ruido, ¿verdad?» (No: la hora.)",
      "No, lo que me molesta no es el ruido, sino la hora.",
      `^(?=.*lo que me molesta)(?=.*${at("(es|sino) la hora")})${PARA}$`,
      "What counts: *lo que me molesta es la hora* (or *no es el ruido, sino la hora*).",
      { long: true, activityType: "TS", step: 5, wrong: [noSer("Lo que me molesta la hora", "Don't drop *es*: *lo que me molesta **es** la hora*.")] },
    ),
    own(
      "U69.L01.a08",
      G95,
      "*Corrige* con una hendida: «—Se conocieron en la universidad, ¿no?» (En un camión.)",
      "No, fue en un camión donde nos conocimos.",
      `^(no,? )?fue en (un|el) cami[oó]n (donde|que|en el que) nos conocimos`,
      "What counts: *fue en un camión donde nos conocimos* (*que* is accepted too).",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U69.L01.a09",
      G95,
      "*Corrige* con una hendida: «—Te fuiste de esa empresa por el dinero, ¿no?» (Por el horario.)",
      "No, fue por el horario por lo que me fui.",
      `^(no,? )?(no fue por el dinero,? )?(fue|es) por el horario (por lo que|que) me fui`,
      "What counts: *fue por el horario por lo que me fui* (*por eso que* style is accepted too).",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U69.L01.a10",
      CARD.loQueMas,
      "*Escribe* tres oraciones con *lo que más… es / son*.",
      MOST_MODEL,
      `^${words(15)}${times(3, "lo que m[aá]s [^.;:!?]{1,40}? (es|son|fue|fueron)")}${notCopy(MOST_MODEL)}${PARA}$`,
      "What counts: three sentences with *lo que más… es / son*.",
      { long: true },
    ),
    own(
      "U69.L01.a11",
      CARD.loQuePasa,
      "*Contesta* a Rafa en el grupo del trabajo: aclara quién hizo qué, con al menos una hendida y sin pelear.",
      WORK_MODEL,
      `^${words(15)}(?=.*${CLEFT})(?=.*(reporte|informe))(?!.*!{2,})${notCopy(WORK_MODEL)}${PARA}$`,
      "What counts: a cleft sentence that sets the record straight (*fui yo quien…, lo que pasó es que…*), about the report, calmly.",
      { long: true, scene: WORK_GROUP },
    ),
    wrapup(
      "U69.L01.a12",
      ["*Fue Lucía quien…, lo que necesitamos es…, fue en Puebla donde…, fue en 2019 cuando…, lo que pasa es que…*", "*Ser* in the same tense as the verb; never drop *es*."],
      ["Next: word order that puts the new information last."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U69.L02 — Orden y foco

const POOL_BLOCK: Block = {
  kind: "dialogue",
  lines: [{ who: "Aviso original", es: "La administración cambió el horario de la alberca. Los vecinos pidieron el cambio. Ahora abre a las seis." }],
};
const POOL_MODEL = "Fueron los vecinos quienes pidieron el cambio: el horario de la alberca lo cambió la administración, y ahora abre a las seis.";
const WATER_MODEL =
  "Vecinos: lo que les pedimos es que llenen sus tinacos antes del jueves. Ese día el agua la van a cortar de ocho a dos por una reparación. Fue la junta de vecinos la que pidió que fuera entre semana, para que no afectara el fin de semana.";

const L02: Lesson = {
  id: "U69.L02",
  slug: "u69-l02",
  title: "Orden y foco",
  profile: "GR",
  minutes: "11–13",
  objective: "Order the information so that the new or contrasted part stands out.",
  version: "1",
  after: ["U69.L01"],
  activities: [
    {
      id: "U69.L02.a01",
      kind: "explain",
      step: 2,
      title: "Lo conocido primero, lo nuevo al final",
      concepts: [G96],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¿Quién trajo el pastel? — El pastel lo trajo Hana.", en: "the new information (Hana) goes last" },
            { es: "Ese libro ya lo leí.", en: "a fronted object takes its pronoun" },
            { es: "A tu hermano no le dije nada.", en: "le, for a person" },
            { es: "Llegó el técnico.", en: "the subject after the verb: news" },
            { es: "A mí no me parece justo.", en: "a mí at the start: contrast" },
            { es: "Esto sí lo sé. Hasta Toño llegó temprano.", en: "focus with sí, hasta" },
          ],
        },
        { kind: "text", text: "En español el orden es flexible y sirve para **poner el foco**. Si pones el objeto al principio, **repítelo con el pronombre** (*las llaves **las** dejé en la mesa*)." },
        { kind: "note", text: "English keeps subject–verb–object; Spanish moves the new part to the end. *Eso sí no lo voy a permitir* is colloquial Mexican emphasis." },
      ],
    },
    pick("U69.L02.a02", G96, "«¿Quién trajo el pastel?» ¿Qué respuesta suena más natural?", ["El pastel lo trajo Hana.", "Hana trajo el pastel."], 0, "The new information (Hana) goes last.", { wrong: { 1: { feedback: "Correct, but the new part (Hana) sounds better at the end: *el pastel lo trajo Hana*.", tag: "orden-ingles" } } }),
    own(
      "U69.L02.a03",
      G96,
      "*Contesta* empezando por «Las llaves…»: «¿Dónde dejaste las llaves?» (en la mesa)",
      "Las llaves las dejé en la mesa.",
      `^las llaves las dej[eé] en la mesa`,
      "A fronted object takes its pronoun: *las llaves **las** dejé*.",
      { long: true, activityType: "TS", step: 5, wrong: [noPron("Las llaves dejé en la mesa", "With the object first, repeat it with the pronoun: *las llaves **las** dejé*.")] },
    ),
    own(
      "U69.L02.a04",
      G96,
      "*Contesta* empezando por «Esta decisión…»: «¿Quién tomó esta decisión?» (todos nosotros)",
      "Esta decisión la tomamos todos.",
      `^esta decisi[oó]n la tomamos (todos|entre todos|nosotros)`,
      "*Esta decisión **la** tomamos todos*: the new part, *todos*, at the end.",
      { long: true, activityType: "TS", step: 5, wrong: [noPron("Esta decisión tomamos todos", "Repeat the fronted object: *esta decisión **la** tomamos todos*.")] },
    ),
    own(
      "U69.L02.a05",
      G96,
      "*Contesta* empezando por «A mi hermano…»: «¿Le dijiste algo a tu hermano?» (no, nada)",
      "A mi hermano no le dije nada.",
      `^a mi hermano no le (dije|he dicho|cont[eé]) nada`,
      "*A mi hermano no **le** dije nada.*",
      { long: true, activityType: "TS", step: 5, wrong: [noPron("A mi hermano no dije nada", "With a person fronted, *le*: *a mi hermano no **le** dije nada*.")] },
    ),
    own(
      "U69.L02.a06",
      G96,
      "*Contesta* con lo nuevo al final: «¿Te lo dijo la secretaria?» (No: la directora.)",
      "No, me lo dijo la directora.",
      `^(no,? )?(no me lo dijo la secretaria,? )?me lo dijo la directora(,? no la secretaria)?[.!]?$`,
      "The new part last: *me lo dijo la directora*.",
      { long: true, activityType: "TS", step: 5, wrong: [{ answer: "No, la directora me lo dijo", feedback: "Correct, but the new part (*la directora*) sounds more natural at the end: *me lo dijo la directora*.", tag: "orden-ingles" }] },
    ),
    own(
      "U69.L02.a07",
      G96,
      "*Avísale* a tu compañera que llegó el técnico (la noticia es el técnico).",
      "¡Ya llegó el técnico!",
      `^[¡]?(ya )?lleg[oó] el t[eé]cnico`,
      "News: the subject after the verb, *llegó el técnico*.",
      { long: true, activityType: "TS", step: 5, wrong: [{ answer: "El técnico llegó", feedback: "Correct, but as news, *llegó el técnico* is more natural.", tag: "orden-ingles" }] },
    ),
    own(
      "U69.L02.a08",
      G96,
      "*Marca el contraste*: todos están de acuerdo con la nueva regla, pero tú no. Empieza con *A mí…*",
      "A mí no me parece justa.",
      `^a m[ií],? no me (parece|gusta|convence|late)`,
      "*A mí no me parece justa*: *a mí* at the start marks the contrast.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U69.L02.a09",
      G95,
      "*Reescribe* el aviso para destacar que **fueron los vecinos** quienes pidieron el cambio, y empieza una oración con «el horario de la alberca…».",
      POOL_MODEL,
      `^(?=.*fueron los vecinos (quienes|los que|que) (lo )?pidieron)(?=.*el horario de la alberca lo cambi)(?=.*(seis|6))${PARA}$`,
      "What counts: *fueron los vecinos quienes pidieron…*, *el horario de la alberca **lo** cambió…*, and the time kept.",
      { long: true, scene: POOL_BLOCK, activityType: "TS", step: 5 },
    ),
    own(
      "U69.L02.a10",
      G96,
      "*Escribe* un aviso para los vecinos: el jueves cortan el agua de 8 a 2 por una reparación. Destaca lo importante con una hendida o una anteposición.",
      WATER_MODEL,
      `^${words(20)}(?=.*${CLEFT}|.*(^|[.:!?] )(el agua|los tinacos|las cubetas|ese d[ií]a,? el agua) (la|los|las) )(?=.*jueves)(?=.*agua)(?=.*(8|ocho))${notCopy(WATER_MODEL)}${PARA}$`,
      "What counts: Thursday, the water, the time, and the important part highlighted (*lo que les pedimos es…*, *el agua la van a cortar…*).",
      { long: true },
    ),
    wrapup(
      "U69.L02.a11",
      ["Known first, new last: *el pastel lo trajo Hana*.", "A fronted object takes its pronoun: *ese libro ya lo leí, a tu hermano no le dije nada*."],
      ["Next: a speech that uses all of this."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U69.L03 — Un discurso público

const SPEECH =
  "Buenas tardes a todas y a todos. [pausa] No es un edificio lo que hoy inauguramos: es una puerta. [más lento] Una puerta para el niño que no tiene dónde hacer la tarea, para la señora que quiere aprender a usar una computadora, para el abuelo que por fin tiene tiempo de leer. Hace cinco años, esta biblioteca era una bodega vacía. Fue esta comunidad la que pidió que se convirtiera en un lugar para leer: fueron ustedes quienes juntaron firmas, quienes vinieron a cada junta, quienes no se cansaron de insistir. [pausa] Quiero expresar mi agradecimiento, en primer lugar, al patronato, que reunió fondos para el acervo inicial de doce mil libros. A las maestras jubiladas que catalogaron cada ejemplar, una por una, durante dos años. Y a los albañiles y electricistas del barrio, que trabajaron muchas veces más horas de las que se les pagaron. [sube el tono] Lo que queremos es sencillo: que ningún niño de Santa María se quede sin un libro por no poder comprarlo. Por eso el préstamo será gratuito, la sala de lectura abrirá hasta las nueve de la noche y los sábados habrá talleres para todas las edades. Dicho de otro modo: esta biblioteca no es del ayuntamiento, es de ustedes. [pausa] Pero una biblioteca no vive de libros; vive de lectores. El compromiso que les pido hoy es uno solo: vengan. Traigan a sus hijos, a sus vecinos, a sus abuelos. Lean aquí, platiquen aquí, abúrranse aquí si quieren. [sonríe] Lo que importa es que esta puerta nunca se quede cerrada. Muchas gracias.";
const SPEECH_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Discurso de la alcaldesa en la inauguración (guion, con indicaciones de entonación)", es: SPEECH }] };
const MESSAGE_MODEL = "Lo que la alcaldesa quiere decir es que la biblioteca es de la comunidad, no del gobierno. Pide que la gente venga a leer, porque una biblioteca solo vive si tiene lectores.";

const L03: Lesson = {
  id: "U69.L03",
  slug: "u69-l03",
  title: "Un discurso público",
  profile: "CO",
  minutes: "12–14",
  objective: "Notice emphasis, focus and reformulation in a public speech, and find its central message.",
  version: "1",
  after: ["U69.L02"],
  activities: [
    {
      id: "U69.L03.a01",
      kind: "explain",
      step: 2,
      title: "Cómo destaca un orador",
      concepts: [G95, G96, CARD.inaugurar, CARD.acervo, CARD.comunidad, CARD.compromiso, CARD.agradecimiento, CARD.patronato, CARD.prestamo, CARD.salaDeLectura],
      blocks: [
        { kind: "text", text: "En un discurso, el orador **repite, reformula y destaca**. Busca las hendidas (*lo que queremos es…*), las enumeraciones de tres y el cierre. Cuidado: los agradecimientos no son el mensaje central." },
        {
          kind: "examples",
          items: [
            { es: "inaugurar, el acervo", en: "to open officially, the collection" },
            { es: "el patronato, el agradecimiento", en: "the board of trustees, thanks" },
            { es: "el préstamo, la sala de lectura", en: "lending, the reading room" },
          ],
        },
        { kind: "note", text: "This is a script with intonation cues in [brackets]; the audio comes later. The mayor and the library are invented." },
      ],
    },
    pick("U69.L03.a02", G95, "«Fue esta comunidad la que pidió que se convirtiera en un lugar para leer.» ¿Qué destaca la alcaldesa?", ["Quién lo pidió: la comunidad, no el gobierno.", "Cuándo se pidió."], 0, "*Fue esta comunidad la que…*: the people, not the government.", { scene: SPEECH_BLOCK }),
    interpret("U69.L03.a03", G95, "*Lee el discurso*. ¿Cuál es el mensaje central?", SPEECH_BLOCK, ["(comunidad|ustedes|gente|people|community|vecinos|lectores|readers|vengan|come|leer|read|abierta|open|nadie sin|ningún niño|no child)"], "Que la biblioteca es de la comunidad y que necesita lectores: pide que la gente venga.", "The library belongs to the people, and it lives only if they come.", { not: "(patronato|board|albañil|electricist|maestras)" }),
    interpret("U69.L03.a04", CARD.agradecimiento, "¿A quién agradece y por qué? Menciona dos.", SPEECH_BLOCK, ["(patronato|board|maestras|teachers|albañil|electricist|builders|workers)", "(fondos|libros|cataloga|trabaj|horas|money|books|work)"], "Al patronato, por reunir fondos para los libros; a las maestras jubiladas, por catalogarlos; y a los albañiles, por trabajar más horas.", "The board, the retired teachers and the builders."),
    interpret("U69.L03.a05", G95, "¿Qué quiere decir con «no es un edificio: es una puerta»?", SPEECH_BLOCK, ["(oportunidad|opportunit|acceso|access|entrar|abr|open|posibilidad|chance|nueva|new|futuro)"], "Que la biblioteca es una oportunidad: abre posibilidades a quien no las tenía.", "A door: an opportunity, a way in."),
    interpret("U69.L03.a06", CARD.compromiso, "¿Qué le pide al público?", SPEECH_BLOCK, ["(vengan|venir|come|visit|usar|use|lean|leer|read|traigan|bring)"], "Que vengan, que traigan a sus familias y vecinos, y que lean ahí.", "*El compromiso que les pido es uno solo: vengan.*"),
    own(
      "U69.L03.a07",
      G95,
      "*Resume* el mensaje del discurso en dos oraciones, con una hendida (*lo que… es, fue… quien*).",
      MESSAGE_MODEL,
      `^${words(14)}(?=.*${CLEFT})(?=.*(biblioteca|comunidad|lector|leer|vengan|venir))${noCopyFrom(SPEECH)}${notCopy(MESSAGE_MODEL)}${PARA}$`,
      "What counts: the central message in your words, with a cleft sentence, and no six words in a row from the speech.",
      { long: true, scene: SPEECH_BLOCK },
    ),
    wrapup(
      "U69.L03.a08",
      ["A speaker highlights with clefts (*no es un edificio lo que…*), lists of three and reformulation (*dicho de otro modo*).", "The thanks are not the message."],
      ["Next: the C1.1 course check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U69.L04 — Comprobación del curso C1.1

const COLUMN =
  "¿Volver a la oficina? Por Gabriela Montes. Desde hace unos meses, muchas empresas de la ciudad exigen que sus empleados regresen a la oficina cinco días a la semana. Los directivos hablan de «cultura», de «colaboración», de «recuperar el equipo». Suena bien. Pero no es que la oficina sea mala, sino que muchas veces se usa para controlar, no para colaborar. Conozco a una contadora que vive en Tlaquepaque y trabaja en Zapopan: dos horas y media de camión al día para sentarse frente a la misma computadora que tiene en su casa. Su jefe sostiene que así «se ve el compromiso». Lo que se ve, en realidad, es el cansancio. Es cierto que hay cosas que se aprenden mejor en persona: los nuevos necesitan a alguien al lado, y una junta difícil sale mejor cara a cara. Aunque sea así, nada de eso exige cinco días. Lo que propongo es simple: que cada equipo decida qué días necesita verse, y que la empresa pague el transporte de esos días. Una empresa que confía en su gente no necesita verla sentada para saber que trabaja.";
const COLUMN_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Columna · La Voz de Santa María", es: COLUMN }] };
const RESPONSE_MODEL =
  "Estimada Gabriela Montes: Leí con interés su columna sobre el regreso a la oficina y, en general, estoy de acuerdo con usted, aunque quisiera matizar un punto. Trabajo en una agencia de diseño y, desde que tomamos la decisión de ir solo dos días a la semana, el ambiente ha mejorado mucho. Lo que más valoro es el tiempo que recuperé: antes pasaba tres horas al día en el tráfico. Es decir, gané casi quince horas a la semana para mi familia y para descansar. Sin embargo, no es que la oficina sobre, sino que hay que usarla bien. Aunque sea cansado ir, hay cosas que solo funcionan en persona. Fue en una junta cara a cara donde resolvimos un problema muy grave del año pasado, después de semanas de mensajes que no llevaban a nada. Por eso creo que su propuesta es buena, pero le agregaría algo: la empresa debería tomar medidas para que esos días en la oficina tengan sentido, con juntas preparadas y espacios para trabajar en equipo. Si la gente va solo para contestar correos, la reducción del tráfico y la mejora del ánimo se pierden. Además, cada equipo debería revisar cada tres meses si el acuerdo funciona y cambiarlo si es necesario. Lo que pido, en el fondo, es que la empresa confíe en su gente y la escuche antes de decidir. En pocas palabras, el problema no es el lugar, sino para qué lo usamos. Una oficina que se usa para colaborar vale la pena; una que se usa para controlar, no. Atentamente, Mariana Ortiz, lectora de Guadalajara.";

/** A reader's position: the B2 stance markers, or agreeing or disagreeing with the writer. */
const RESPONSE_STANCE = `(${STANCE.slice(1, -1)}|(no )?estoy de acuerdo|coincido|discrepo|a mi juicio)`;

const L04: Lesson = {
  id: "U69.L04",
  slug: "u69-l04",
  title: "Comprobación del curso C1.1",
  profile: "CP",
  minutes: "28–32",
  objective: "Show, on your own and with new texts, what you can do after C1.1: read a writer's position, and write with precision and nuance.",
  version: "1",
  after: ["U69.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U69.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación del curso C1.1",
      concepts: [],
      blocks: [
        { kind: "text", text: "Dos partes, sin ayudas. **Lectura:** una columna sobre el regreso a la oficina, cinco preguntas. **Escritura:** palabras precisas, el modo, el foco y una respuesta a la columna (250–350 palabras). Cada parte sale «Logrado» con el 80 %. Puedes hacerla en dos sesiones: tu avance se guarda. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    interpret("U69.L04.a02", CARD.homeOffice, "*Lee la columna*. ¿Cuál es la postura de la autora sobre volver a la oficina cinco días?", COLUMN_BLOCK, ["(contra|against|no (est[aá] de acuerdo|le parece|hace falta|es necesari)|innecesari|unnecessary|disagree|critica|no necesit|no exige|no hace falta|equipo decid|team)"], "Está en contra: no hace falta ir cinco días; cada equipo debería decidir qué días verse.", "She's against it: each team should decide."),
    interpret("U69.L04.a03", G90, "¿Qué concede la autora antes de mantener su postura?", COLUMN_BLOCK, ["(persona|person|nuevos|new|junta|meeting|cara a cara|face to face|aprende|learn)"], "Que hay cosas que se aprenden mejor en persona, como acompañar a los nuevos o una junta difícil.", "*Es cierto que hay cosas que se aprenden mejor en persona.*"),
    interpret("U69.L04.a04", CARD.noEsQue, "Con *no es que… sino que*, ¿qué idea rechaza y cuál es su crítica real?", COLUMN_BLOCK, ["(mala|bad)", "(control)"], "No dice que la oficina sea mala; critica que se use para controlar, no para colaborar.", "*No es que la oficina sea mala, sino que se usa para controlar.*"),
    interpret("U69.L04.a05", CARD.insinuar, "«Los directivos hablan de «cultura», de «colaboración»… Suena bien.» ¿Qué insinúa la autora con «Suena bien»?", COLUMN_BLOCK, ["(no (es|son) (verdad|cierto|real)|excusa|excuse|pretext|bonito pero|nice but|ironi|iron|solo palabras|just words|no lo creen|doesn.t believe|esconde|hide|disfraz|en realidad|really|control)"], "Que son palabras bonitas que esconden otra intención: controlar.", "Irony: nice words that hide the real reason (control)."),
    interpret("U69.L04.a06", CARD.medidas, "¿Qué propone concretamente?", COLUMN_BLOCK, ["(equipo|team|decid|choose)", "(transporte|transport|pag|pay|camión|bus)"], "Que cada equipo decida qué días verse y que la empresa pague el transporte de esos días.", "Each team decides; the company pays the bus fare for those days."),
    write("U69.L04.a07", CARD.cometer, "*Completa*: «La empresa ___ un error grave al obligar a todos a volver.»", ["cometió"], "*Cometer un error*.", { placeholder: "el verbo", wrong: [{ answer: "hizo", feedback: "*Hacer un error* is a calque: *cometió*.", tag: "colocacion-calco" }] }),
    write("U69.L04.a08", CARD.medidas, "*Completa*: «Los directivos ___ medidas sin consultar a nadie.»", ["tomaron"], "*Tomar medidas*.", { placeholder: "el verbo", wrong: [{ answer: "hicieron", feedback: "Measures are taken: *tomaron*.", tag: "colocacion-calco" }] }),
    write("U69.L04.a09", CARD.insinuar, "*Completa* (lo da a entender sin decirlo): «La autora no acusa a los jefes: lo ___.»", ["insinúa"], "*Insinuar*.", { placeholder: "el verbo", wrong: [{ answer: "afirma", feedback: "She doesn't say it openly: *insinúa*.", tag: "matiz-intensidad" }] }),
    write("U69.L04.a10", G90, "*Completa* (lo saben todos; no cuenta): «Aunque ___ (ser) más caro, prefiero el camión directo.»", ["sea"], "*Aunque sea*.", { placeholder: "el verbo", wrong: [{ answer: "es", feedback: "Known to both, and it doesn't count: *sea*.", tag: "aunque-modo-sentido" }] }),
    write("U69.L04.a11", G90, "*Cuéntalo* (el jefe pide algo; nosotros): El jefe: «Lleguen a las nueve.» → «El jefe nos dijo que ___ a las nueve.»", ["llegáramos", "llegásemos"], "A request in the past: *llegáramos*.", { placeholder: "el verbo", wrong: [{ answer: "llegábamos", feedback: "He was asking: *llegáramos*.", tag: "decir-pedir-indicativo" }] }),
    write("U69.L04.a12", G90, "*Completa*: «No es que no me ___ (gustar) la oficina, sino que vivo muy lejos.»", ["guste"], "*No es que no me guste*.", { placeholder: "el verbo", wrong: [{ answer: "gusta", feedback: "You're denying that reason: *no es que no me guste*.", tag: "no-es-que-indicativo" }] }),
    write("U69.L04.a13", G95, "*Destaca* el tiempo: «Necesitamos tiempo, no dinero.» → «Lo que ___ tiempo, no dinero.»", ["necesitamos es"], "*Lo que necesitamos es tiempo.*", { long: true, placeholder: "las palabras", wrong: [{ answer: "necesitamos", feedback: "Don't drop *es*: *lo que necesitamos es tiempo*.", tag: "lo-que-sin-ser" }] }),
    own(
      "U69.L04.a14",
      G96,
      "*Contesta* empezando por «Esa columna…»: «¿Ya leíste la columna de Gabriela Montes?» (sí, ayer)",
      "Esa columna la leí ayer.",
      `^(s[ií],? )?esa columna (ya )?la le[ií] ayer`,
      "*Esa columna **la** leí ayer.*",
      { long: true, activityType: "TS", step: 5, wrong: [noPron("Esa columna leí ayer", "With the object first, repeat it: *esa columna **la** leí ayer*.")] },
    ),
    own(
      "U69.L04.a15",
      G95,
      "*Responde* a la columna (250–350 palabras), como lectora o lector: tu postura, una concesión con *aunque* + subjuntivo o *no es que*, al menos una hendida, un reformulador, dos nominalizaciones y tres colocaciones. Con tus palabras.",
      RESPONSE_MODEL,
      `^${words(250)}(?!(\\S+\\s+){370})(?=.*${at(RESPONSE_STANCE)})(?=.*${at(CONCEDE)}|.*${moodSubj("no es que")})(?=.*${moodSubj("aunque|no es que")})${noMoodInd("no es que")}(?=.*${CLEFT})(?=.*${at(REFORM)})${times(2, NOMINAL)}${distinctN(3, COLLOCATIONS.map((c) => at(c)))}${NO_CALQUE}${noCopyFrom(COLUMN)}${notCopy(RESPONSE_MODEL)}${PARA}$`,
      "Rubric A at C1, points checked now: 250–350 words, a position, a concession (*aunque* + subjunctive or *no es que*), a cleft sentence, a reformulator, two nominalisations, three collocations, no calques and no six words in a row from the column. Relevance, depth and naturalness are «pendiente de revisión».",
      { long: true, scene: COLUMN_BLOCK, placeholder: "tu respuesta" },
    ),
    wrapup(
      "U69.L04.a16",
      ["C1.1 course check done: reading a writer's position, and writing with precise words, mood, focus and your own argument.", "Each part shows «Logrado» or «Todavía no» on Progreso; anything to reinforce comes back in your reviews."],
      ["Next: course C1.2, *Lo implícito*: irony, humour, sayings, register and tact."],
    ),
  ],
};

export const UNIT_69: Unit = {
  id: "U69",
  slug: "u69",
  number: 69,
  level: "c1",
  course: "C1.1",
  title: "Lo que importa es…",
  english: "Emphasis and focus",
  purpose:
    "Highlight what matters with cleft sentences (fue Lucía quien…, lo que necesitamos es…) and word order (ese libro ya lo leí), notice emphasis in a public speech, and close course C1.1 with its check.",
  note: "The mayor, the library, the column and its writer are invented. Fue en Puebla que and es por eso que are accepted. The speech is read until its audio is reviewed; speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
