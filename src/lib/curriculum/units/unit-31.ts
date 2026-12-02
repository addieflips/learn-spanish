// Unit 31 — Comprobación de nivel A2 (Course A2.3, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §4, Unidad 31 (U31.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// No new content. L01–L03 bring all of A2 together (a week told in five
// pieces, an email, three connected errands); L04 is the A2 level check,
// skill by skill, «Logrado / Todavía no» at 80 %, never one score (M2, CU3),
// built like the A1 check (U15.L12): listening joins once reviewed audio
// exists, speaking stays practice (M6), and no multiple choice counts (M9).
// Every situation in L04 is new (a garage, a move, a dance school, a new
// neighbour, an antiques market). Places and people are made up.
// A2.3 language (CA2-3): explanations in simple Spanish, each followed by
// its English version until «translation on tap» exists.
import type { Block, Lesson, Unit } from "../types";
import { W, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { ATTACHED, CMD_TU, CMD_UD, CONNECTOR, IMPF, PARA, PRET, TIME, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_31_CONTENT_KEY = "sobremesa-lesson-content-u31";

// ---------------------------------------------------------------------------
// Pattern snippets

/** A free text of a few lines (dashes, prices, numbers allowed). */
const TEXT = "\\S+( \\S+)*";
/** A tú command, bare or with a pronoun attached (G43). */
const TU_CMD = `(${CMD_TU}|${ATTACHED})`;
/** A reflexive verb with its pronoun (G31): *me levanto, nos cambiamos, se fue*. */
const REFLEXIVE = `(me|te|se|nos) (levant|acost|acuest|despert|despiert|bañ|ban|duch|vist|arregl|sent|sient|quej|mud|cambi|cas|divert|diviert|preocup|olvid|qued|enoj|cans|acuerd|acord|enamor|lav|pein|fu|va|voy|vamos|iba|sal|pus|pon|pong|lleg|perd|pierd)${W.replace("+", "*")}`;
/** Any comparison (G33): *más … que, tan … como, mejor que, mayor que*. */
const COMPARE = `((m[aá]s|menos)( ${W}){0,2} que|tan ${W}( ${W})? como|tant[oa]s?( ${W}){0,2} como|(mejor|peor|mayor|menor)(es)? que)`;
/** A plan with *ir a* (G14). */
const GOING_TO = `(voy|vas|va|vamos|van) a ${W}`;
/** An email closing. */
const CLOSING = "(un abrazo|abrazos|besos|saludos|te extra[ñn]o|cu[ií]date|nos vemos)";

// ---------------------------------------------------------------------------
// U31.L01

const MONDAY: Block = {
  kind: "dialogue",
  lines: [{ who: "Lunes · Transcripción · Mensaje de voz de Ramiro, el jefe", es: "Lucía, habla Ramiro. Oye, mañana en la mañana van a pintar la oficina. Mejor trabaja desde tu casa y llega aquí a las tres. Y acuérdate de mandarme el informe antes del viernes, ¿sale?" }],
};
const TUESDAY: Block = {
  kind: "sign",
  style: "street",
  caption: "Martes · Aviso en el edificio de Lucía",
  lines: ["Aviso", "El martes 8 se corta la luz de 10:00 a 13:00 h por trabajos de la compañía de luz.", "Favor de desconectar sus aparatos.", "La Administración"],
};
const WEDNESDAY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Miércoles · Platícame · Diego", es: "q onda, ya compraste el regalo de papá?" },
    { who: "Lucía", es: "todavía no :( xq no lo compramos juntos el sábado?" },
    { who: "Diego", es: "va. le gustan los libros de historia… o una camisa?" },
    { who: "Lucía", es: "la camisa del año pasado le quedó grande jaja. mejor un libro" },
    { who: "Diego", es: "sale, el sáb a las 11 en la librería del centro" },
  ],
};
const THURSDAY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Jueves · Transcripción · Recepcionista", es: "Consultorio dental Nogal, buenos días." },
    { who: "Lucía", es: "Buenos días. Tengo cita mañana a las cinco, pero no puedo ir: tengo que entregar un informe. ¿Me la puede cambiar?" },
    { who: "Recepcionista", es: "Claro. ¿Le queda el lunes a las ocho de la mañana?" },
    { who: "Lucía", es: "Perfecto, el lunes a las ocho." },
    { who: "Recepcionista", es: "Muy bien. Llegue diez minutos antes y traiga sus radiografías, por favor." },
  ],
};
const SUNDAY: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Domingo · El blog de Lucía",
      es: "¡Qué semana! El martes no había luz en mi edificio, así que me fui a un café con mi compu y trabajé ahí toda la mañana. El viernes por fin mandé el informe. Ayer Diego y yo le compramos a papá un libro sobre la Revolución, y hoy se lo dimos en la comida. ¡Le encantó! Nos contó que de niño leía libros de historia todas las noches. Mañana empiezo temprano: dentista a las ocho y luego a la oficina.",
    },
  ],
};
/** What Lucía needs on Monday: the end of Thursday's call and Sunday's blog. */
const WEEK: Block = {
  kind: "dialogue",
  lines: [
    { who: "Jueves · Recepcionista", es: "Claro. ¿Le queda el lunes a las ocho de la mañana? … Llegue diez minutos antes y traiga sus radiografías, por favor." },
    { who: "Domingo · El blog de Lucía", es: "Mañana empiezo temprano: dentista a las ocho y luego a la oficina." },
  ],
};
const MONDAY_MODEL = "El lunes Lucía tiene que ir al dentista a las ocho y llevar sus radiografías. Después va a la oficina.";

const L01: Lesson = {
  id: "U31.L01",
  slug: "u31-l01",
  title: "Una semana complicada",
  profile: "RI",
  minutes: "15–18",
  objective: "Follow a whole week in five short pieces (a voicemail, a notice, a chat, a call and a blog) and work out what comes next.",
  version: "1",
  after: ["U30.L06"],
  activities: [
    {
      id: "U31.L01.a01",
      kind: "explain",
      step: 1,
      title: "La semana de Lucía",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta lección no es una prueba: es práctica con todo lo que sabes. La semana de Lucía en cinco piezas, de lunes a domingo. Lo que pasa un día cambia el siguiente." },
        { kind: "note", text: "**In English:** this isn't a test: it's practice with everything you know from A2. Lucía's week comes in five pieces, Monday to Sunday, and each one changes the next. Answer in English or Spanish. Listening pieces are transcripts until the reviewed audio is ready." },
      ],
    },
    read("U31.L01.a02", "G43", "*Lunes. Lee* (soon: listen) *y contesta*: what does Ramiro ask Lucía to do on Tuesday?", MONDAY, ["(home|casa|house)", "(3|three|tres|afternoon|tarde)"], "Work from home in the morning and come in at three.", "*Mejor trabaja desde tu casa y llega aquí a las tres.*"),
    read("U31.L01.a03", "G14", "*Lee y contesta*: why can't she work at the office on Tuesday morning?", MONDAY, ["(paint|pint)"], "They are going to paint the office.", "*Mañana en la mañana van a pintar la oficina.*"),
    read("U31.L01.a04", "G122", "*Martes. Lee el aviso*: what does it ask everyone to do?", TUESDAY, ["(unplug|disconnect|desconect|switch off|turn off|apag)"], "Unplug their appliances.", "*Favor de desconectar sus aparatos.*"),
    read("U31.L01.a05", "G122", "*Lee el aviso y el mensaje de Ramiro*: why is this a problem for Lucía?", TUESDAY, ["(work|trabaj|home|casa|computer|compu|laptop|internet|wifi)"], "She has to work from home that morning, and there will be no electricity from 10 to 1.", "Ramiro told her to work from home on Tuesday morning: *se corta la luz de 10:00 a 13:00 h*."),
    read("U31.L01.a06", "G42", "*Miércoles. Lee el chat*: what are they going to buy, and why not the other idea?", WEDNESDAY, ["(book|libro)", "(big|grande|size|last year|ano pasado|didn't fit|didnt fit|did not fit)"], "A book: last year's shirt was too big for him.", "*La camisa del año pasado le quedó grande… mejor un libro.*"),
    read("U31.L01.a07", "G39", "*Lee y contesta*: when and where will they meet?", WEDNESDAY, ["(saturday|sabado|sab)", "(bookshop|bookstore|libreria|centro|downtown|center|centre)"], "Saturday at 11, at the bookshop downtown.", "*El sáb a las 11 en la librería del centro.*"),
    read("U31.L01.a08", "G124", "*Jueves. Lee* (soon: listen) *y contesta*: why does Lucía change her appointment?", THURSDAY, ["(report|informe|work|trabaj|deadline)"], "She has to hand in a report.", "*No puedo ir: tengo que entregar un informe.*"),
    read("U31.L01.a09", "G43", "*Lee y contesta*: when is the new appointment, and what does she have to bring?", THURSDAY, ["(monday|lunes)", "(8|eight|ocho)", "(x-ray|xray|x ray|radiograf)"], "Monday at 8 a.m.; her X-rays.", "*¿Le queda el lunes a las ocho…? Traiga sus radiografías.*"),
    read("U31.L01.a10", "G35", "*Domingo. Lee el blog*: what did Lucía do on Tuesday because of the notice?", SUNDAY, ["(cafe|coffee)"], "She went to a café with her laptop and worked there.", "*Me fui a un café con mi compu y trabajé ahí toda la mañana.*"),
    read("U31.L01.a11", "G38", "*Lee y contesta*: how do we know the present was a good choice?", SUNDAY, ["(loved|love|encant|liked|gust|happy|feliz|read|lei|history|historia|child|nino|kid)"], "He loved it: as a child he read history books every night.", "*¡Le encantó! … de niño leía libros de historia todas las noches.*"),
    own(
      "U31.L01.a12",
      "G124",
      "*Escribe* in Spanish: what does Lucía have to do next Monday? (one or two sentences)",
      MONDAY_MODEL,
      `^(?=.*(dentista|dental))(?=.*(radiograf|oficina|trabajo|ocho|8))(?=.*${at(`(tiene que|va a|debe|hay que|necesita) ${W}`)})${notCopy(MONDAY_MODEL)}${PARA}$`,
      "What counts: the dentist, and what she has to do (*tiene que…, va a…*).",
      { long: true, scene: WEEK },
    ),
    wrapup("U31.L01.a13", ["You followed a whole week in Spanish: a voicemail, a notice, a chat, a call and a blog.", "Each piece changed the next one."], ["Next: an email to a friend abroad."]),
  ],
};

// ---------------------------------------------------------------------------
// U31.L02

const HANA_LINES = [{ who: "Correo de Hana, desde Seúl · Asunto: ¿Y tú qué?", es: "¡Hola! ¿Qué tal tu vida en México? ¿Qué hiciste el mes pasado? ¿Qué planes tienes? Aquí todo bien, pero te extraño. Besos, Hana" }];
const HANA: Block = { kind: "dialogue", lines: HANA_LINES };
const EMAIL_MODEL =
  "Querida Hana: ¡Qué gusto leerte! El mes pasado me cambié a un depa más grande que el otro. Primero pinté la sala y luego fui a Puebla con unos amigos. Hacía frío, pero comimos un mole buenísimo y compré talavera para mi mamá: se la voy a mandar pronto. En diciembre voy a tomar clases de baile. ¿Cómo está tu familia? ¿Cuándo vienes? Un abrazo, Sam";

const L02: Lesson = {
  id: "U31.L02",
  slug: "u31-l02",
  title: "Cuéntale a tu amiga",
  profile: "RI",
  minutes: "15–20",
  objective: "Write an informal email about what happened and what you're going to do, using everything from A2.",
  version: "1",
  after: ["U31.L01"],
  activities: [
    {
      id: "U31.L02.a01",
      kind: "explain",
      step: 1,
      title: "Antes de escribir",
      concepts: ["F39", "G127"],
      blocks: [
        { kind: "text", text: "Hana vive en otro país y te escribe. Contesta con un correo: saludo, qué pasó el mes pasado, cómo era, tus planes, dos preguntas y una despedida." },
        { kind: "dialogue", lines: HANA_LINES },
        {
          kind: "examples",
          items: [
            { es: "Revisa: ¿pasado (*fui, hice*) para lo que pasó, imperfecto (*hacía, era*) para describir?", en: "Check: preterite for events, imperfect for descriptions." },
            { es: "¿Un plan con *voy a…*? ¿Una comparación (*más … que*)? ¿Conectores (*primero, luego, después*)?", en: "A plan, a comparison, connectors." },
            { es: "¿Comas en las listas, nunca entre sujeto y verbo? ¿*¿ ?* en las preguntas?", en: "Punctuation." },
          ],
        },
        { kind: "note", text: "**In English:** reply to Hana: what you did last month (at least three past verbs), what it was like (an imperfect), a reflexive verb (*me cambié, me fui*), a comparison, a plan with *voy a*, two connectors, two questions and a closing. Read it through with the checklist before you send it." },
      ],
    },
    journal(
      "U31.L02.a02",
      "F39",
      "*Contesta a Hana* (about 70–100 words).",
      EMAIL_MODEL,
      `^${words(50)}(?=(hola|querid[oa]|qu[eé] onda|buen[oa]s)[ ,:!])${times(3, PRET)}(?=.*${at(IMPF)})(?=.*${at(REFLEXIVE)})(?=.*${at(COMPARE)})(?=.*${at(GOING_TO)})${times(2, CONNECTOR)}(?=(.*\\?){2})(?=.*${at(CLOSING)})${notCopy(EMAIL_MODEL)}${TEXT}$`,
      "What counts: a greeting, three past verbs, an imperfect, a reflexive verb, a comparison, *voy a…*, two connectors, two questions and a closing.",
      { scene: HANA },
    ),
    wrapup("U31.L02.a03", ["A real email with everything from A2: past, description, plans, comparisons and questions."], ["Next: solving a problem in three scenes."]),
  ],
};

// ---------------------------------------------------------------------------
// U31.L03

const SHOP = (who: string, line: string): Block => ({ kind: "dialogue", lines: [{ who, es: line }] });
const NOTE_MODEL = "Pau: El sábado a las 10 viene un técnico a revisar el microondas. Ábrele, porfa, y enséñale la cocina. Hay que darle el comprobante de la tarjeta: lo dejé en la mesa. ¡Gracias! Kim";

const L03: Lesson = {
  id: "U31.L03",
  slug: "u31-l03",
  title: "Resolver un problema",
  profile: "ES",
  minutes: "15–20",
  objective: "Solve three connected situations: a phone call, a shop and an appointment, then leave a note.",
  version: "1",
  after: ["U31.L02"],
  activities: [
    {
      id: "U31.L03.a01",
      kind: "explain",
      step: 1,
      title: "Tres escenas seguidas",
      concepts: [],
      blocks: [
        { kind: "text", text: "El microondas que compraste la semana pasada no sirve. Tres escenas seguidas: una llamada, la tienda y una cita. Lo que pasa en una cambia la siguiente." },
        { kind: "note", text: "**In English:** the microwave you bought last week doesn't work. Three scenes in a row (a call, the shop, an appointment), each changing the next, then a note for your roomie. Use *usted* with the staff. Say your turns aloud too: speaking is practice for now." },
      ],
    },
    turn("U31.L03.a02", "G35", "*Escena 1.* Call the shop (*usted*): say what you bought and what's wrong with it.", "Buenas tardes. La semana pasada compré un microondas y no sirve: no calienta nada.", `^(?=.*microondas)(?=.*(no (sirve|funciona|calienta|prende|jala)|se descompu|est[aá] descompuesto|no hace nada))${PARA}$`, "What counts: *el microondas*, and what's wrong (*no sirve, no calienta*).", {
      long: true,
      scene: SHOP("Electrónica Robles", "¿Bueno? Electrónica Robles, buenas tardes."),
    }),
    turn("U31.L03.a03", "G43", "The manager isn't in. Leave a message: who you are and ask him to call you.", "Sí, por favor. De parte de Kim Lee. ¿Me puede llamar al 55 2468 1357?", `^(?=.*(soy|me llamo|de parte de|habla|mi nombre))(?=.*(ll[aá]me|m[aá]rque|ll[aá]meme|m[aá]rqueme|me (puede|pueden|podr[ií]a) (llamar|marcar|regresar)|que me (llame|marque|hable)|me (llama|marca) ))${TEXT}$`, "What counts: your name (*de parte de…*) and asking for a call back.", {
      long: true,
      scene: SHOP("Electrónica Robles", "Ahorita no está el encargado. ¿Quiere dejarle un recado? ¿De parte de quién?"),
    }),
    turn("U31.L03.a04", "G41", "*Escena 2, en la tienda.* You can't find the receipt. Say so, and offer something else.", "Fíjese que no encuentro el ticket. Pero pagué con tarjeta: ¿le sirve el comprobante del banco?", `^(?=.*(ticket|recibo|nota|comprobante))(?=.*(no (lo |la )?(encuentro|tengo|traigo)|perd[ií]|se me perdi))(?=.*(tarjeta|pagu[eé]|foto|correo|estado de cuenta|banco|garant[ií]a|caja))${PARA}$`, "What counts: you don't have the receipt (*no lo encuentro*), and another proof (*pagué con tarjeta…*).", {
      long: true,
      scene: SHOP("Empleada", "Para cambiarlo necesito el ticket, por favor."),
    }),
    turn("U31.L03.a05", "G39", "Agree, and ask when the technician can come.", "Está bien, perfecto. ¿Cuándo puede venir el técnico?", `^(?=.*(s[ií]|est[aá] bien|perfecto|de acuerdo|claro|va|me parece|ok|sale))(?=.*(cu[aá]ndo|qu[eé] d[ií]a|a qu[eé] hora))${PARA}$`, "What counts: yes, and *¿cuándo…? / ¿qué día…?*", {
      long: true,
      scene: SHOP("Empleada", "Con el comprobante de la tarjeta, sí. Pero ya no tenemos otro igual. Le mandamos un técnico a su casa, ¿le parece?"),
    }),
    turn("U31.L03.a06", "G44", "*Escena 3.* You work then. Say why and ask for another time.", "Fíjese que los jueves trabajo todo el día. ¿Tiene algo para el sábado?", `^(?=.*(trabaj|no puedo|no estoy|ocupad|tengo que|no me queda))(?=.*(¿|\\?))${PARA}$`, "What counts: why not (*trabajo, no puedo*) and a question for another time.", {
      long: true,
      scene: SHOP("Empleada", "El técnico solo puede el jueves en la mañana."),
    }),
    turn("U31.L03.a07", "G42", "Say yes: your roomie will be home to let him in.", "Sí, mi roomie va a estar en la casa. Ella le abre.", `^(?=.*(s[ií]|claro|perfecto|est[aá] bien|va))(?=.*(roomie|compa[ñn]er|herman|espos|pareja|mam[aá]|pap[aá]|alguien|amig))${PARA}$`, "What counts: yes, and who will let him in.", {
      long: true,
      scene: SHOP("Empleada", "Entonces el sábado a las diez. ¿Alguien le puede abrir?"),
    }),
    own(
      "U31.L03.a08",
      "G43",
      "*Recado para tu roomie, Pau*: the technician is coming on Saturday at 10. Say what she has to do (two things) and where the card receipt is.",
      NOTE_MODEL,
      `^${words(12)}(?=.*(t[eé]cnico|microondas))(?=.*${at("(s[aá]bado|10|diez)")})${times(2, `(${TU_CMD}|hay que ${W})`)}${notCopy(NOTE_MODEL)}${TEXT}$`,
      "What counts: the technician or the microwave, Saturday or 10, and two things to do (*ábrele, enséñale, hay que…*).",
      { long: true },
    ),
    wrapup("U31.L03.a09", ["You solved a real problem in Spanish: a call, a shop, an appointment and a note.", "*Fíjese que…, de parte de…, ¿me puede llamar?, ¿tiene algo para el…?*"], ["Next: the A2 level check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U31.L04 — Comprobación de nivel A2

const DANCE: Block = {
  kind: "sign",
  style: "street",
  caption: "Escuela de baile Son de Patio",
  lines: [
    "Clases de salsa y danzón para adultos",
    "Principiantes: martes y jueves, de 19:00 a 20:30 h",
    "Avanzados: sábados, de 10:00 a 12:00 h",
    "Inscripción: $300 · Mensualidad: $650",
    "Reglamento: lleguen 10 minutos antes. Usen zapatos cómodos; no se permiten tenis con suela negra.",
    "Si faltan, avisen por mensaje. No se devuelve la mensualidad.",
  ],
};
const NEIGHBOUR: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Correo de Ernesto (4B) · Asunto: ¡Hola, vecinos!",
      es: "Hola a todos: me llamo Ernesto y el sábado me cambié al departamento 4B con mi esposa y nuestra hija, Sofi, que tiene seis años. Antes vivíamos en Puebla, en una casa más grande, pero aquí estamos más cerca de mi trabajo. Les quiero pedir un favor: el jueves llega el camión con el resto de los muebles, entre las 9 y las 11 de la mañana. ¿Alguien me puede prestar un diablito para subir las cajas? Se lo devuelvo el mismo día. Y si oyen ruido, ¡perdón! Gracias y saludos, Ernesto",
    },
  ],
};
const MARKET: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Artículo · El tianguis de la Plaza de los Arcos",
      es: "Cada domingo, la Plaza de los Arcos se llena de puestos con muebles viejos, discos, cámaras y juguetes de lámina. El tianguis empezó en 1979, cuando cinco vecinos sacaron a la calle las cosas que ya no usaban. Al principio era muy pequeño y casi nadie compraba. Con los años llegaron más vendedores, y hoy hay más de doscientos puestos. Muchos turistas vienen a buscar recuerdos, pero los vendedores dicen que los mejores clientes son los vecinos: conocen a todos y siempre regatean. «Aquí no vendes solo cosas viejas», dice doña Toña, que tiene un puesto desde hace treinta años, «vendes historias».",
    },
  ],
};
const GARAGE = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Taller mecánico Hermanos Ochoa", es: line }] });
const FRIEND_MOVE: Block = {
  kind: "dialogue",
  lines: [{ who: "Tu amiga Vero", es: "Oye, ¿me ayudas el sábado con la mudanza? Necesito a alguien que maneje la camioneta y a alguien que lleve las cajas y la comida." }],
};
const REPLY_MODEL =
  "Hola, Ernesto: ¡Bienvenidos! Soy Kim, del 2A. Vivo aquí desde hace tres años y me encanta: el año pasado hicimos una posada en el patio. Yo tengo un diablito: si lo necesitas el jueves, toca el timbre o mándame un mensaje. ¿Sofi va a ir a la escuela de la esquina? Saludos, Kim";

const L04: Lesson = {
  id: "U31.L04",
  slug: "u31-l04",
  title: "Comprobación de nivel A2",
  profile: "CP",
  minutes: "40–50",
  objective: "Show what you can do in Spanish at A2, skill by skill, in situations you haven't seen before.",
  version: "1",
  after: ["U31.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U31.L04.a01",
      kind: "explain",
      step: 1,
      title: "What you can do at A2, skill by skill",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación muestra lo que puedes hacer en español en A2, habilidad por habilidad. Cada parte es independiente: **lectura**, **escritura** e **interacción escrita**. Puedes hacer cada parte en un día distinto. Nada se bloquea." },
        { kind: "note", text: "**In English:** this check shows what you can do at A2, one skill at a time: reading, writing and written interaction, each reported as *Logrado* or *Todavía no*, never one overall score. Every situation is new. You can stop after any part and come back another day. In the dictations, accent marks count. Listening joins once the reviewed audio is ready; speaking stays practice for now. Nothing is locked." },
      ],
    },
    // Part 1: reading
    read("U31.L04.a02", "G47", "*Parte 1, lectura. Lee el anuncio y contesta*: when are the beginners' classes, and how much is it a month?", DANCE, ["(tuesday|martes)", "(thursday|jueves)", "650"], "Tuesdays and Thursdays, 7 to 8:30 p.m.; $650 a month.", "*Principiantes: martes y jueves… Mensualidad: $650.*"),
    read("U31.L04.a03", "G122", "*Lee el reglamento y contesta*: what happens if you miss a class?", DANCE, ["(message|mensaje|text|tell|avis|let them know|inform)", "(money|refund|devuelv|return|lose|pay|fee|mensualidad|back)"], "You let them know by message, and the monthly fee is not refunded.", "*Si faltan, avisen por mensaje. No se devuelve la mensualidad.*"),
    read("U31.L04.a04", "G42", "*Lee el correo de Ernesto y contesta*: what does he need, and when?", NEIGHBOUR, ["(diablito|hand truck|handtruck|trolley|dolly|cart|borrow|prestar|lend)", "(thursday|jueves)"], "To borrow a *diablito* on Thursday morning, when the truck with the furniture comes.", "*El jueves llega el camión… ¿Alguien me puede prestar un diablito?*"),
    read("U31.L04.a05", "G42", "*Lee y contesta*: from the text, what do you think a *diablito* is?", NEIGHBOUR, ["(cart|trolley|dolly|hand truck|handtruck|carry|move|mover|lift|box|caja|furniture|mueble|wheel|rueda|carg|subir)"], "A hand truck: a small trolley to carry boxes.", "*Un diablito para subir las cajas*: in Mexico, a hand truck."),
    read("U31.L04.a06", "G38", "*Lee el artículo y contesta*: how did the market start, and what is it like now?", MARKET, ["(five|cinco|5|small|pequen|few|neighbo|vecin)", "(200|two hundred|doscientos|big|grande|many|more|muchos|tourist|turista)"], "Five neighbours started it in 1979 and it was very small; now it has over two hundred stalls and tourists come.", "*Empezó en 1979, cuando cinco vecinos… hoy hay más de doscientos puestos.*"),
    // Part 2: writing
    own(
      "U31.L04.a07",
      "G43",
      "*Parte 2, escritura. Contesta a Ernesto* (about 50–80 words): introduce yourself, say how long you've lived there and something that happened in the building, offer help kindly, and ask a question.",
      REPLY_MODEL,
      `^${words(35)}(?=(hola|querid[oa]|estimad[oa]|buen[oa]s|bienvenid)[ ,:!])(?=.*${at("(vivo|vivimos|estoy|estamos)")})(?=.*${at(`(desde|hace) ${W}`)})(?=.*${at(PRET)})(?=.*${at(`(${TU_CMD}|${CMD_UD}|av[ií]seme|d[ií]game|ll[aá]meme|toque|m[aá]ndeme|c[uú]enta conmigo|cuente conmigo)`)})(?=.*\\?)${notCopy(REPLY_MODEL)}${TEXT}$`,
      "What counts: a greeting, *vivo aquí desde / hace…*, a past verb, an offer with a command (*avísame, toca el timbre*), and a question.",
      { long: true, scene: NEIGHBOUR },
    ),
    strictAccents(dictation("U31.L04.a08", "G37", "I arrived late and didn't talk to anyone.", ["Llegué tarde y no hablé con nadie"], "*Llegué, hablé*: spelling and accent marks."), "Spelling and accent marks count here: *llegué, hablé*."),
    strictAccents(dictation("U31.L04.a09", "G43", "Buy it at the market. (the lamp, to a friend)", ["Cómprala en el tianguis", "Cómprala en el mercado"], "*Cómprala*: command + *la*, with an accent mark."), "Here the accent mark counts: *cómprala*.", "tilde-mandato"),
    strictAccents(dictation("U31.L04.a10", "G43", "Come in and sit down, please. (to someone you call usted)", ["Pase y siéntese, por favor", "Pásele y siéntese, por favor", "Pase y tome asiento, por favor"], "*Siéntese*: *usted* command + *se*, with an accent mark."), "Here the accent marks count: *pásele, siéntese*.", "tilde-mandato"),
    write("U31.L04.a11", "G38", "*Completa*: *Cuando era niña, Sofi ___ en un rancho.* (*vivir*)", ["vivía"], "A description of the past: *vivía*.", { placeholder: "…", wrong: [{ answer: "vivió", feedback: "*Cuando era niña*: a description, so the imperfect, *vivía*.", tag: "preterito-por-habito" }, { answer: "vivia", feedback: "The accent mark: *vivía*.", tag: "imperfecto-tilde" }] }),
    write("U31.L04.a12", "G36", "*Completa*: *Ayer Ernesto ___ los muebles en la sala.* (*poner*)", ["puso"], "*Poner* is irregular: *puso*.", { placeholder: "…", wrong: [{ answer: "ponió", feedback: "*Poner* is irregular in the past: *puso*.", tag: "irregular-regularizado" }, { answer: "pusó", feedback: "Irregular preterites have no accent mark: *puso*.", tag: "irregular-tilde" }] }),
    write("U31.L04.a13", "G33", "*Completa*: *Mi hermano tiene 40 años; yo, 35. Él es ___ que yo.* (older)", ["mayor"], "*Mayor que*: older than.", {
      placeholder: "…",
      accepted: [{ answer: "más grande", feedback: "Very common in Mexico for «older»; *mayor* is the standard word.", tag: "mas-grande-edad" }],
      wrong: [{ answer: "más mayor", feedback: "*Mayor* already means «more old»: *mayor que*.", tag: "mas-mayor" }],
    }),
    // Part 3: written interaction
    turn(
      "U31.L04.a14",
      "G124",
      "*Parte 3, interacción. Llama al taller* (*usted*): change your appointment to another day and ask what you have to bring.",
      "Buenas tardes. Tengo cita el martes para el carro, pero no puedo ir. ¿Me la puede cambiar para el miércoles? ¿Y qué tengo que llevar?",
      `^(?=.*(cita|servicio))(?=.*(cambiar|mover|otro d[ií]a|otra hora|no puedo|para el))(?=.*(llevar|traer))(?=.*(¿|\\?))${PARA}$`,
      "What counts: the appointment, a change (*¿me la puede cambiar para…?*), and *¿qué tengo que llevar?*",
      { long: true, scene: GARAGE("Taller mecánico Hermanos Ochoa, buenas tardes. ¿En qué le puedo servir?") },
    ),
    turn(
      "U31.L04.a15",
      "G43",
      "*Contesta a Vero* (*tú*): say what you'll do or bring, and turn down the other job with a reason.",
      "¡Claro! Yo llevo las cajas y unas tortas para todos. Pero no puedo manejar la camioneta porque no tengo licencia.",
      `^(?=.*${at("(llevo|traigo|cargo|compro|consigo|hago|ayudo|puedo llevar|puedo traer|te llevo|te traigo|te ayudo|voy a llevar|voy a traer)")})(?=.*${at("(no puedo|no s[eé]|mejor no|no manejo|no tengo)")})(?=.*${at("(porque|es que|como|pero|ya que)")})${PARA}$`,
      "What counts: what you'll do (*yo llevo…*), and a no with a reason (*no puedo… porque…*).",
      { long: true, scene: FRIEND_MOVE },
    ),
    wrapup("U31.L04.a16", ["You finished A2: each skill shows *Logrado* or *Todavía no*.", "What needs more practice comes back in your reviews; you can take a part again after a few days."], ["Next: B1 for the skills you've achieved, with short reinforcements for the rest."]),
  ],
};

export const UNIT_31: Unit = {
  id: "U31",
  slug: "u31",
  number: 31,
  level: "a2",
  course: "A2.3",
  title: "Comprobación de nivel A2",
  english: "A2 level check",
  purpose:
    "All of A2 together: a week told in five pieces, an email to a friend abroad, a problem solved in three scenes, and then the A2 level check, skill by skill.",
  note: "No new content. The shop, the garage, the dance school and the market are made up. Listening parts are transcripts until reviewed audio is ready; speaking is practice; nothing is locked.",
  lessons: [L01, L02, L03, L04],
};
