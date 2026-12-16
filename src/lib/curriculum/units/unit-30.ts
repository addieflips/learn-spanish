// Unit 30 — Avisos, mensajes y recados (Course A2.3, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §4, Unidad 30 (U30.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Short everyday texts: classified ads with se (G47, recognition only),
// notices in a building and on the metro, chat messages with common
// abbreviations (recognition only: never required in production), then
// writing a clear note (recado) and an informal email with paragraphs and
// punctuation (F39). L06 is the A2.3 course check (CU1): reading, then
// writing and interaction, each reported on its own.
// A2.3 language (CA2-3): explanations in simple Spanish, each followed by
// its English version until «translation on tap» exists.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6). Buildings, shops, the café and the chat app
// («Platícame») are made up. No vulgar abbreviation is taught (CU5).
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { ATTACHED, CMD_TU, CMD_UD, CONNECTOR, IMPF, LINE, PARA, PRET, TIME, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_30_CONTENT_KEY = "sobremesa-lesson-content-u30";

const CARD = {
  rentar: "basico-verbos-comunes-3-rentar",
  seRentan: "frases-avanzado-se-dice-se-vende-se-rentan-departamentos",
  seBusca: "frases-avanzado-se-dice-se-vende-se-busca-ayudante-de-cocina",
  renta: "medio-casa-y-vida-diaria-renta",
  anuncio: "medio-vida-y-sociedad-anuncio",
  experiencia: "medio-ideas-abstractas-experiencia",
  aviso: "medio-mas-sustantivos-aviso",
  vecinos: "medio-casa-y-vida-diaria-vecinos",
  mensaje: "basico-trabajo-y-dinero-mensaje",
  mandarMensaje: "medio-verbos-de-la-vida-diaria-mandar-un-mensaje",
  yaViMensaje: "frases-por-telefono-y-mensajes-ya-vi-tu-mensaje",
  avisameLlegues: "frases-por-telefono-y-mensajes-avisame-cuando-llegues",
  noTePreocupes: "basico-palabras-de-cortesia-no-te-preocupes",
  teAviso: "medio-hacer-planes-te-aviso",
  dejar: "basico-verbos-comunes-1-dejar",
  paquete: "frases-medio-diligencias-y-servicios-vengo-a-recoger-un-paquete",
  correo: "basico-trabajo-y-dinero-correo-electronico",
  teExtrano: "medio-sentimientos-te-extrano",
  abrazo: "medio-personalidad-y-relaciones-abrazo",
  pedido: "medio-trabajo-y-oficina-pedido",
} as const;

export const UNIT_30_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/**
 * A free text of a few lines: notes and emails may carry a dash before the
 * signature, a price ($500), a time in brackets or an address number.
 */
const TEXT = "\\S+( \\S+)*";
/** Something that happened (for a note): *llamó, vino, pasó, llegó, dejé…* */
const NEWS = `(llam[oó]|vino|vinieron|pas[oó]|lleg[oó]|dijo|dej[eé]|habl[oó]|escribi[oó]|marc[oó]|busc[oó]|${PRET})`;
/** A tú command, bare or with a pronoun attached (G43). */
const TU_CMD = `(${CMD_TU}|${ATTACHED})`;
/** A usted command for jobs at home (G43). */
const UD_HOME = `(${CMD_UD}|lave|riegue|compre|limpie|planche|barra|saque|recoja|guarde|tienda|doble|prepare|cocine|deje|pague|cierre|abra|apague|lleve|traiga|sirva|cuide|reciba|pida|${ATTACHED})`;
/** Tú forms that slip into a note to someone you call usted. */
const NO_TU_HOME = `(?!.*${at("(lava|riega|limpia|barre|saca|haz|pon|recoge|tiende|dobla|prepara)")})`;
/** Chat abbreviations: fine with friends, not in a message to a boss. */
const CHAT = "(xq|pq|ntp|tqm|xfa|x fa|porfa|tmb|q|k|min|bn|dnd)";
/** Something about when: *a las 8, mañana, hoy en la noche, antes de comer…* */
const WHEN = `(${TIME}|mañana|manana|hoy|en la (mañana|tarde|noche)|antes de ${W}|despu[eé]s de ${W}|el (lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo))`;

const register = (feedback: string) => ({ feedback, tag: "registro-chat" });

// ---------------------------------------------------------------------------
// U30.L01

const ADS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Anuncio 1", es: "Se renta depa amueblado, 1 recámara, $8,000 al mes. No se aceptan mascotas. Informes: Lic. Paredes." },
    { who: "Anuncio 2", es: "Se renta depa, 2 recámaras, $9,500, incluye agua y mantenimiento. Se aceptan mascotas. Trato directo con la dueña." },
    { who: "Anuncio 3", es: "Se renta casa, 3 recámaras y jardín, $14,000. Informes: Lic. Paredes." },
    { who: "Anuncio 4", es: "Se vende bici casi nueva, $2,500. Trato directo, mándame mensaje." },
    { who: "Anuncio 5", es: "Se solicita ayudante de cocina, con experiencia. De lunes a sábado, de 7 a 3. Presentarse con INE." },
    { who: "Anuncio 6", es: "Se hacen uñas a domicilio. Citas por mensaje." },
  ],
};
const COUPLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Ana y Leo", es: "Buscamos depa de 2 recámaras. Tenemos un perro, Chispa, y podemos pagar hasta $10,000 al mes." },
    { who: "Anuncio 1", es: "Se renta depa amueblado, 1 recámara, $8,000 al mes. No se aceptan mascotas." },
    { who: "Anuncio 2", es: "Se renta depa, 2 recámaras, $9,500, incluye agua y mantenimiento. Se aceptan mascotas." },
    { who: "Anuncio 3", es: "Se renta casa, 3 recámaras y jardín, $14,000." },
  ],
};

const L01: Lesson = {
  id: "U30.L01",
  slug: "u30-l01",
  title: "Se renta, se vende, se solicita",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand classified ads and signs with *se* + verb: what they offer, how much, what they ask for and who to contact.",
  version: "1",
  after: ["U29.L08"],
  activities: [
    {
      id: "U30.L01.a01",
      kind: "explain",
      step: 1,
      title: "Anuncios con «se»",
      concepts: ["G47", CARD.rentar, CARD.seRentan, CARD.seBusca, CARD.anuncio, CARD.experiencia],
      blocks: [
        { kind: "text", text: "En los anuncios, *se* + verbo quiere decir que alguien hace la acción, y no importa quién. Lee *se* + verbo como un bloque." },
        {
          kind: "examples",
          items: [
            { es: "Se renta depa · Se vende bici · Se solicita mesero", en: "Flat for rent · Bike for sale · Waiter wanted" },
            { es: "Se habla inglés · Se aceptan tarjetas · Se hacen uñas a domicilio", en: "English spoken · Cards accepted · Nails done at your home" },
            { es: "amueblado · incluye agua · con experiencia · trato directo", en: "furnished · water included · experienced · deal directly (no agent)" },
            { es: "Informes: Lic. Paredes · el mantenimiento", en: "Enquiries: (attorney) Paredes · building maintenance fee" },
          ],
        },
        { kind: "note", text: "**In English:** in ads, *se* + verb means someone does it and it doesn't matter who: *se renta* = for rent, *se solicita* = wanted. Read it as one block: it is not «the flat rents itself». *Informes* here means enquiries, not reports. You only need to understand these; the grammar comes in B2." },
      ],
    },
    pick("U30.L01.a02", "G47", "*Se vende bici* means…", ["Bike for sale", "The bike sells itself", "I sell bikes"], 0, "*Se vende* = for sale.", {
      wrong: { 1: { feedback: "In ads, *se* + verb is one block: someone sells it. *Se vende* = for sale.", tag: "se-reflexivo" } },
    }),
    pick("U30.L01.a03", CARD.anuncio, "*Informes: Lic. Paredes* means…", ["Enquiries: Mr. / Ms. Paredes", "Reports: Mr. / Ms. Paredes", "Paredes informs you"], 0, "*Informes* in an ad = who to ask.", {
      wrong: { 1: { feedback: "False friend: in an ad, *informes* = enquiries, who to ask.", tag: "falso-amigo" } },
    }),
    pick("U30.L01.a04", CARD.seBusca, "*Lee*: Laura is a cook looking for work. Which ad is for her?", ["El anuncio 5", "El anuncio 4", "El anuncio 6"], 0, "*Se solicita ayudante de cocina.*", { scene: ADS }),
    read("U30.L01.a05", "G47", "*Lee y contesta*: what is for sale, and how much is it?", ADS, ["(bici|bike|bicycle|cycle)", "2,? ?500"], "A nearly new bike, $2,500.", "*Se vende bici casi nueva, $2,500.*"),
    read("U30.L01.a06", CARD.experiencia, "*Lee el anuncio 5 y contesta*: what do they ask for, and which days?", ADS, ["(experien)", "(monday|lunes|saturday|sabado|six days|seis dias|mon)"], "Experience; Monday to Saturday (7 to 3).", "*Con experiencia. De lunes a sábado, de 7 a 3.*"),
    read("U30.L01.a07", CARD.renta, "*Lee el anuncio 2 y contesta*: what does the rent include?", ADS, ["(water|agua)", "(maintenance|mantenimiento|fee|cuota|upkeep)"], "Water and the maintenance fee.", "*Incluye agua y mantenimiento.*"),
    read("U30.L01.a08", "G47", "*Lee el anuncio 6 y contesta*: what does *a domicilio* mean here?", ADS, ["(home|house|casa|your place|to you|they come|visit|door)"], "At your home: they come to you.", "*Se hacen uñas a domicilio*: they come to your home."),
    read("U30.L01.a09", "G47", "*Lee los anuncios 2 y 4*: with *trato directo*, who do you deal with?", ADS, ["(owner|duen|seller|vendedor|vendedora|direct|no agent|without|sin|person|herself|himself)"], "Directly with the owner or the seller, with no agent.", "*Trato directo con la dueña*: no agent in between."),
    read("U30.L01.a10", "G47", "*Lee*: which ad doesn't accept pets?", ADS, ["(1|one|uno|first|primer)"], "Ad 1.", "*No se aceptan mascotas*: ad 1.", { not: "(2|two|dos|second|segundo)" }),
    read("U30.L01.a11", "G47", "*Lee*: which flat is right for Ana and Leo, and why?", COUPLE, ["(2|two|dos|second|segundo)", "(dog|perro|pet|mascota|chispa|price|precio|9|cheap|barat|10|budget|presupuesto|pagar|afford|bedroom|recamara)"], "Ad 2: two bedrooms, pets accepted, and $9,500 is under their $10,000.", "*Dos recámaras, se aceptan mascotas, $9,500.*"),
    wrapup("U30.L01.a12", ["*Se renta, se vende, se solicita, se aceptan*: read them as one block.", "*Informes* = enquiries; *trato directo* = no agent; *a domicilio* = at your home."], ["Next: notices in a building and on the metro."]),
  ],
};

// ---------------------------------------------------------------------------
// U30.L02

const WATER: Block = {
  kind: "sign",
  style: "street",
  caption: "Aviso en el elevador",
  lines: ["Estimados vecinos:", "El jueves 14 se suspende el servicio de agua de 9:00 a 15:00 h por mantenimiento de la cisterna.", "Favor de guardar agua.", "Atentamente, la Administración"],
  highlight: "Favor de guardar agua.",
};
const MEETING: Block = {
  kind: "sign",
  style: "street",
  caption: "Aviso en la entrada del edificio",
  lines: ["Junta vecinal", "Sábado 16, 11:00 h, en el patio", "Temas: la cuota de mantenimiento y las cámaras de la entrada", "Se les pide traer su recibo de mayo.", "¡Los esperamos!"],
};
const PARKING: Block = {
  kind: "sign",
  style: "street",
  caption: "Aviso en el estacionamiento",
  lines: ["Aviso", "El martes 19 se pinta el estacionamiento.", "Retiren sus carros antes de las 8:00 h.", "Los carros que se queden no se pueden mover hasta las 18:00 h."],
};
const METRO: Block = {
  kind: "dialogue",
  lines: [{ who: "Transcripción · Aviso en el metro", es: "Se les recuerda permitir la salida antes de abordar. Los primeros vagones son exclusivos para mujeres y niños menores de doce años." }],
};

const L02: Lesson = {
  id: "U30.L02",
  slug: "u30-l02",
  title: "Avisos del edificio y del metro",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand public and building notices: what is happening, when, who it affects and what you have to do.",
  version: "1",
  after: ["U30.L01"],
  activities: [
    {
      id: "U30.L02.a01",
      kind: "explain",
      step: 1,
      title: "Qué, cuándo, a quién, qué hacer",
      concepts: [CARD.aviso, CARD.vecinos, "G122", "G43"],
      blocks: [
        { kind: "text", text: "Un aviso dice cuatro cosas: **qué** pasa, **cuándo**, **a quién** le toca y **qué hay que hacer**. Lo que hay que hacer va con un mandato de *ustedes* (*Retiren sus carros*), con *favor de* + infinitivo o con *se les pide*." },
        {
          kind: "examples",
          items: [
            { es: "Estimados vecinos: … Atentamente, la Administración", en: "Dear neighbours: … Yours faithfully, the Building Management" },
            { es: "se suspende el servicio de agua · la cisterna", en: "the water supply is cut off · the water tank (under or on the building)" },
            { es: "Favor de guardar agua. · Retiren sus carros. · Se les pide traer…", en: "Please store water. · Move your cars. · You are asked to bring…" },
            { es: "la junta vecinal · abordar · el vagón · exclusivo para…", en: "residents' meeting · to board · carriage · only for…" },
          ],
        },
        { kind: "note", text: "**In English:** a notice says what, when, who and what to do. The «what to do» is an *ustedes* command, *favor de* + infinitive, or *se les pide* (you are asked to). *Se suspende* = is suspended, cut off. Look for the date first: it is the easiest thing to miss." },
      ],
    },
    pick("U30.L02.a02", CARD.aviso, "*Lee el aviso*: when is there no water?", ["El jueves 14, de 9 a 3", "El jueves 14, todo el día", "El sábado 16, a las 11"], 0, "*De 9:00 a 15:00 h*: from 9 to 3.", { scene: WATER }),
    bank("U30.L02.a14", "medio-mas-sustantivos-aviso", "Fill in the card *qué / cuándo / qué hacer*. *Qué hacer:*", ["guardar agua", "llamar al metro", "pagar la luz"], 0, "The notice asks neighbours to store water (*guardar agua*) before it's cut off."),
    read("U30.L02.a03", CARD.aviso, "*Lee y contesta*: what is happening, and why?", WATER, ["(water|agua)", "(cistern|cisterna|tank|maintenance|mantenimiento|repair|clean|work)"], "No water on Thursday the 14th, because of maintenance on the water tank.", "*Se suspende el servicio de agua… por mantenimiento de la cisterna.*"),
    read("U30.L02.a04", "G122", "*Lee y contesta*: what do the neighbours have to do?", WATER, ["(save|keep|store|guard|collect|fill|llen|reserve|stock)"], "Store water before it is cut off.", "*Favor de guardar agua.*"),
    read("U30.L02.a05", "G122", "*Lee y contesta*: why do you think they ask you to store water?", WATER, ["(no water|sin agua|cut|off|without|need|necesit|cook|cocin|shower|bano|wash|lav|drink|toilet|suspend|six|seis|hours|horas|all day)"], "Because there will be no water for six hours, and you need it to cook, wash or flush.", "Six hours with no water: you need some for cooking, washing and the toilet."),
    read("U30.L02.a06", CARD.vecinos, "*Lee el otro aviso y contesta*: when and where is the meeting?", MEETING, ["(saturday|sabado|16)", "(11|eleven|once)", "(patio|courtyard|yard)"], "Saturday the 16th at 11, in the courtyard.", "*Sábado 16, 11:00 h, en el patio.*"),
    read("U30.L02.a07", CARD.vecinos, "*Lee y contesta*: what do they ask you to bring?", MEETING, ["(receipt|recibo|bill)", "(may|mayo)"], "Your receipt for May.", "*Se les pide traer su recibo de mayo.*"),
    read("U30.L02.a08", "G43", "*Lee el aviso del estacionamiento*: what do you have to do, and by what time?", PARKING, ["(car|carro|coche|move|retir|remove|take out|sac|park)", "(8|eight|ocho)"], "Move your car out before 8 a.m.", "*Retiren sus carros antes de las 8:00 h.*"),
    read("U30.L02.a09", "G43", "*Lee y contesta*: what happens if you leave your car there?", PARKING, ["(can't|cannot|can not|not move|not be moved|no se pueden?|stuck|until|hasta|18|six|seis|evening|trapped|all day)"], "You can't move it until 6 p.m.", "*No se pueden mover hasta las 18:00 h.*"),
    read("U30.L02.a10", "G43", "*Lee* (soon: listen) *el aviso del metro*: what are you asked to do before you get on?", METRO, ["(let|dej|permit|allow|out|salir|exit|get off|bajar|first)"], "Let people get off first.", "*Permitir la salida antes de abordar.*"),
    read("U30.L02.a11", "G43", "*Lee y contesta*: who are the first carriages for?", METRO, ["(women|woman|mujer)", "(child|kids|nino|nina|under|menores|12|twelve|doce)"], "Women and children under 12.", "*Exclusivos para mujeres y niños menores de doce años.*"),
    own(
      "U30.L02.a12",
      "G124",
      "*Escribe un mensaje* to your roomie about the water notice: what is happening, when, and what to do (*tú*).",
      "Oye, Dani: el jueves no va a haber agua de 9 a 3 por mantenimiento. Llena unas cubetas el miércoles en la noche, porfa. Yo lleno la olla grande.",
      `^${words(10)}(?=.*agua)(?=.*${at("(jueves|14)")})(?=.*${at(`(${TU_CMD}|hay que ${W}|tienes que ${W}|tenemos que ${W}|favor de ${W})`)})${notCopy("Oye, Dani: el jueves no va a haber agua de 9 a 3 por mantenimiento. Llena unas cubetas el miércoles en la noche, porfa. Yo lleno la olla grande.")}${TEXT}$`,
      "What counts: water, Thursday, and what to do (*guarda…, llena…, hay que…*).",
      { long: true, scene: WATER },
    ),
    wrapup("U30.L02.a13", ["A notice: what, when, who and what to do.", "*Favor de…, Retiren…, Se les pide…*: what you have to do."], ["Next: chat messages, *q, xq, tqm*."]),
  ],
};

// ---------------------------------------------------------------------------
// U30.L03

const CINEMA: Block = {
  kind: "dialogue",
  lines: [{ who: "Platícame · Mariana", es: "Holi, ¿dnd stás? ya llegué al cine xq la peli empieza a las 7. tmb compré palomitas. ntp, t espero. tqm" }],
};
const GROUP: Block = {
  kind: "dialogue",
  lines: [
    { who: "Platícame · Grupo «Los del depa» · Marce", es: "k onda! el sáb hacemos carne asada en mi casa, a las 3. ¿quién trae q?" },
    { who: "Toño", es: "yo llevo las tortillas y el carbón" },
    { who: "Pau", es: "yo llego tarde xq trabajo hasta las 4 :( pero llevo el postre" },
    { who: "Marce", es: "va, ntp. tqm" },
  ],
};

const L03: Lesson = {
  id: "U30.L03",
  slug: "u30-l03",
  title: "Mensajes del chat: q, xq, tqm",
  profile: "CO",
  minutes: "7–9",
  objective: "Understand informal chat messages with the abbreviations used in Mexico, and know when to write in full.",
  version: "1",
  after: ["U30.L02"],
  activities: [
    {
      id: "U30.L03.a01",
      kind: "explain",
      step: 1,
      title: "Escribir rápido",
      concepts: [CARD.mensaje, CARD.mandarMensaje, CARD.yaViMensaje, CARD.noTePreocupes],
      blocks: [
        { kind: "text", text: "En el chat con amigos, la gente escribe rápido. Úsalas solo con amigos. A la jefa o a alguien que no conoces, escribe completo." },
        {
          kind: "examples",
          items: [
            { es: "q = que · xq / pq = porque o por qué · tqm = te quiero mucho", en: "that / what · because or why · love you lots" },
            { es: "bn = bien · tmb = también · porfa / x fa = por favor", en: "well, good · also · please" },
            { es: "ntp = no te preocupes · dnd = dónde · k onda = qué onda · holi = hola", en: "don't worry · where · what's up · hi" },
          ],
        },
        { kind: "note", text: "**In English:** friends type fast: *q* = que, *xq* = porque or por qué (you tell which from the *¿?*), *tqm* = te quiero mucho, *tmb* = también, *ntp* = no te preocupes, *dnd* = dónde. Use them only with friends; to your boss or a stranger, write in full. You need to understand them, never to use them." },
      ],
    },
    pick("U30.L03.a02", CARD.mensaje, "*Lee el mensaje de Mariana*: what does *xq* mean in it?", ["porque", "por favor", "¿por qué?"], 0, "*Ya llegué xq la peli empieza a las 7*: because.", {
      scene: CINEMA,
      wrong: { 2: { feedback: "No *¿?* here: it explains, so *porque*.", tag: "porque-por-que" } },
    }),
    write("U30.L03.a03", CARD.noTePreocupes, "*Escribe completo*: «ntp»", ["no te preocupes"], "*Ntp* = no te preocupes.", { activityType: "GU", placeholder: "…" }),
    write("U30.L03.a04", CARD.mensaje, "*Escribe completo*: «tmb»", ["también", "tambien"], "*Tmb* = también.", { activityType: "GU", placeholder: "…" }),
    write("U30.L03.a05", CARD.mensaje, "*Escribe completo*: «tqm»", ["te quiero mucho"], "*Tqm* = te quiero mucho.", { activityType: "GU", placeholder: "…" }),
    read("U30.L03.a06", CARD.mensaje, "*Lee el chat del grupo y contesta*: what are they planning, and when?", GROUP, ["(barbecue|bbq|carne asada|grill|asado|cookout|meat)", "(saturday|sabado|sab|3|three|tres)"], "A barbecue (*carne asada*) at Marce's on Saturday at 3.", "*El sáb hacemos carne asada en mi casa, a las 3.*"),
    read("U30.L03.a07", CARD.mensaje, "*Lee y contesta*: who will be late, and why?", GROUP, ["(pau)", "(work|trabaj|job|shift)"], "Pau: she works until 4.", "*Yo llego tarde xq trabajo hasta las 4.*"),
    read("U30.L03.a08", CARD.mensaje, "*Lee y contesta*: what is Toño bringing?", GROUP, ["(tortilla)", "(charcoal|carbon|coal)"], "The tortillas and the charcoal.", "*Yo llevo las tortillas y el carbón.*"),
    write("U30.L03.a09", CARD.mensaje, "*Escribe este mensaje completo*: «dnd stás?»", ["¿Dónde estás?"], "*¿Dónde estás?*"),
    write("U30.L03.a10", CARD.mensaje, "*Escribe este mensaje completo*: «xq no vienes?»", ["¿Por qué no vienes?"], "A question: *¿por qué…?*, two words.", {
      wrong: [{ answer: "¿Porque no vienes?", feedback: "In a question, *por qué*: two words, with an accent mark.", tag: "porque-por-que" }],
    }),
    write("U30.L03.a11", CARD.noTePreocupes, "*Escribe este mensaje completo*: «ntp, ya voy. tmb llevo pan»", ["No te preocupes, ya voy. También llevo pan", "No te preocupes, ya voy, también llevo pan", "No te preocupes, ya voy. Tambien llevo pan"], "*No te preocupes… También…*"),
    own(
      "U30.L03.a12",
      "G43",
      "*Escribe a tu jefa* (*usted*), in full: you'll be ten minutes late, and ask her to let the others know. (A friend would write: «ntp, llego en 10 min, xfa avisa a todos».)",
      "Buenos días. No se preocupe, llego en diez minutos. Por favor, avise a los demás. Gracias.",
      `^(?!.*${at(CHAT)})(?=.*minutos)(?=.*${at("(avise|avisarles|avisar|avisarle)")})(?!.*${at("(avisa|preocupes)")})${PARA}$`,
      "What counts: written in full (no *xq, ntp, min*), *minutos*, and *avise / ¿les puede avisar?* (*usted*).",
      { long: true, wrong: [{ answer: "ntp, llego en 10 min, xfa avisa a todos", ...register("That's how you'd write to a friend. To your boss, in full and with *usted*: *No se preocupe… avise…*") }] },
    ),
    pick("U30.L03.a13", CARD.mensaje, "Which message is right for your boss?", ["Buenos días, licenciada. Llego en diez minutos.", "k onda, llego en 10", "ntp jefa, ya voy"], 0, "In full, with a greeting.", {
      wrong: { 1: register("Abbreviations and *k onda* are for friends."), 2: register("*Ntp* is for friends: write in full.") },
    }),
    wrapup("U30.L03.a14", ["*q, xq, tqm, tmb, ntp, dnd, porfa*: you can read them.", "With friends they're fine; to a boss or a stranger, write in full."], ["Next: writing a note (*un recado*)."]),
  ],
};

// ---------------------------------------------------------------------------
// U30.L04

const NOTE_MODEL = "Diego: Llamó tu mamá. Llámala antes de las 8, porfa. Ah, y llegó un paquete para ti; lo dejé en tu cuarto. Porfa, saca la basura en la noche. Gracias. Sam";

const L04: Lesson = {
  id: "U30.L04",
  slug: "u30-l04",
  title: "Un recado",
  profile: "ES",
  minutes: "8–10",
  objective: "Write a clear note for someone at home or at work: what happened, what they have to do and when.",
  version: "1",
  after: ["U30.L03"],
  activities: [
    {
      id: "U30.L04.a01",
      kind: "explain",
      step: 1,
      title: "Las cinco piezas de un recado",
      concepts: ["G43", "G41", "G42", CARD.dejar, CARD.paquete],
      blocks: [
        { kind: "text", text: "Un recado tiene cinco piezas: **para quién**, **qué pasó**, **qué tiene que hacer**, **cuándo** y **quién lo escribe**. Usa mandatos amables (*porfa*) y pronombres para no repetir." },
        { kind: "dialogue", lines: [{ who: "Recado en el refri", es: NOTE_MODEL }] },
        {
          kind: "examples",
          items: [
            { es: "Llamó tu mamá. Dice que llega tarde.", en: "Your mum called. She says she's arriving late. (*dice que* passes on news)" },
            { es: "Llámala antes de las 8, porfa.", en: "Call her before 8, please. (a request: write the command)" },
            { es: "Llegó un paquete; lo dejé en tu cuarto.", en: "A package came; I left it in your room. (*dejar* = put, leave)" },
          ],
        },
        { kind: "note", text: "**In English:** a note has five parts: who it's for, what happened, what they have to do, when, and who wrote it. *Dice que* + present passes on news (*dice que llega tarde*). To pass on a request, write the command yourself: *Llámala*. (*Dice que la llames* uses the subjunctive: B1.) ✗ *Dice que la llamas*." },
      ],
    },
    build("U30.L04.a02", "G43", "*Ordena* the note.", ["Diego:", "Llamó tu mamá.", "Llámala antes de las 8, porfa.", "Llegó un paquete para ti; lo dejé en tu cuarto.", "Gracias. Sam"], "To whom, what happened, what to do and when, then who wrote it."),
    write("U30.L04.a03", "G41", "*Escribe* in Diego's note: «Call her before 8, please.»", ["Llámala antes de las 8, porfa"], "*Llámala*: the command, with *la* attached.", {
      pattern: "^(ll[aá]mala|ll[aá]male|m[aá]rcale|h[aá]blale) antes de las (8|ocho)(,? (porfa|por favor))?$",
      wrong: [
        { answer: "Dice que la llamas antes de las 8", feedback: "To pass on a request, write the command: *Llámala antes de las 8.* (*Dice que la llames* comes in B1.)", tag: "dice-que-peticion" },
        { answer: "La llama antes de las 8", feedback: "With a command, the pronoun goes at the end: *llámala*.", tag: "pronombre-antes-mandato" },
      ],
    }),
    write(
      "U30.L04.a04",
      "G35",
      "*Escribe* in the note: «Your mum called. She says she's arriving late.»",
      ["Llamó tu mamá. Dice que llega tarde", "Tu mamá llamó. Dice que llega tarde", "Llamó tu mamá, dice que llega tarde", "Tu mamá llamó, dice que llega tarde", "Llamó tu mamá. Dice que va a llegar tarde", "Tu mamá llamó. Dice que va a llegar tarde"],
      "*Llamó* (what happened) + *dice que* + present (the news).",
      { wrong: [{ answer: "Llamó tu mamá. Dice que llegando tarde", feedback: "After *dice que*, a full verb: *dice que llega tarde*.", tag: "dice-que-forma" }] },
    ),
    write("U30.L04.a05", "G41", "*Escribe* in the note: «A package came for you; I left it in your room.»", ["Llegó un paquete para ti; lo dejé en tu cuarto"], "*Lo dejé*: *lo* = the package.", {
      pattern: "^lleg[oó] un paquete para ti[;,.]? (y )?lo dej[eé] en tu (cuarto|rec[aá]mara)$",
      wrong: [{ answer: "Llegó un paquete para ti; le dejé en tu cuarto", feedback: "A thing, *el paquete*: *lo dejé*.", tag: "od-le-cosa" }],
    }),
    own(
      "U30.L04.a06",
      "G43",
      "*Recado para tu roomie, Dani.* The plumber called: he's coming tomorrow at 10, and you won't be home. Say what happened, what Dani has to do and when, and sign it.",
      "Dani: Llamó el plomero. Viene mañana a las 10 a arreglar la regadera. Ábrele la puerta, porfa, y págale los 500 pesos que dejé en la mesa. ¡Gracias! Sam",
      `^${words(12)}(?=.*${at(NEWS)})${times(2, TU_CMD)}(?=.*${at(`(${ATTACHED}|lo|la|los|las|le|les)`)})(?=.*${at(WHEN)})${notCopy("Dani: Llamó el plomero. Viene mañana a las 10 a arreglar la regadera. Ábrele la puerta, porfa, y págale los 500 pesos que dejé en la mesa. ¡Gracias! Sam")}${TEXT}$`,
      "What counts: what happened (*llamó…*), two commands (*ábrele, págale*), a pronoun, and when.",
      { long: true },
    ),
    own(
      "U30.L04.a07",
      "G42",
      "*Recado en la oficina* for your colleague Raúl (*tú*): señora Ortiz, a client, called for him. Say who called, what she wants, and what he has to do.",
      "Raúl: Te llamó la señora Ortiz. Dice que no le llegó la factura. Mándasela hoy, porfa, y llámala mañana en la mañana. Saludos, Kim",
      `^${words(12)}(?=.*${at(NEWS)})${times(2, TU_CMD)}(?=.*${at(`(${ATTACHED}|lo|la|los|las|le|les|te)`)})${notCopy("Raúl: Te llamó la señora Ortiz. Dice que no le llegó la factura. Mándasela hoy, porfa, y llámala mañana en la mañana. Saludos, Kim")}${TEXT}$`,
      "What counts: who called, two commands for Raúl, and a pronoun (*te, le, llámala*).",
      { long: true },
    ),
    own(
      "U30.L04.a08",
      "G43",
      "*Recado de usted* for señora Lupita, who helps at home: three jobs for today, said kindly.",
      "Señora Lupita: Hoy no vengo a comer. Por favor, lave la ropa blanca, riegue las plantas y compre tortillas para la cena. Le dejé el dinero en la cocina. Muchas gracias. Ana",
      `^${words(12)}${times(3, UD_HOME)}${NO_TU_HOME}(?=.*(por favor|gracias))${notCopy("Señora Lupita: Hoy no vengo a comer. Por favor, lave la ropa blanca, riegue las plantas y compre tortillas para la cena. Le dejé el dinero en la cocina. Muchas gracias. Ana")}${TEXT}$`,
      "What counts: three *usted* commands (*lave, riegue, compre*), and *por favor* or *gracias*.",
      { long: true, wrong: [{ answer: "Señora Lupita: lava la ropa, riega las plantas y compra tortillas, por favor. Gracias. Ana", feedback: "To señora Lupita, *usted*: *lave, riegue, compre*.", tag: "mandato-usted" }] },
    ),
    wrapup("U30.L04.a09", ["A note: to whom, what happened, what to do, when, and who wrote it.", "*Dice que* + news; for a request, the command: *Llámala.*"], ["Next: an email to a friend."]),
  ],
};

// ---------------------------------------------------------------------------
// U30.L05

const FRIEND: Block = {
  kind: "dialogue",
  lines: [{ who: "Correo de Fer · Asunto: ¡¿Qué onda?!", es: "Hola: ¿qué tal? Hace mucho que no sé nada de ti. ¿Qué hiciste en vacaciones? ¿Cuándo nos vemos? Besos, Fer" }],
};
const EMAIL_MODEL =
  "Querida Ana: ¿Cómo has estado? Te escribo desde Guadalajara. Llegué hace un mes y ya conseguí depa. El sábado fui a Tlaquepaque con unas amigas. Hacía mucho calor, pero comimos tortas ahogadas. Después caminamos por el centro. Te extraño mucho. ¿Cuándo vienes? En diciembre voy a estar aquí. Un abrazo, Sam";

const L05: Lesson = {
  id: "U30.L05",
  slug: "u30-l05",
  title: "Un correo a una amiga",
  profile: "ES",
  minutes: "12–15",
  objective: "Write an informal email with a greeting, paragraphs, a closing and correct punctuation.",
  version: "1",
  after: ["U30.L04"],
  activities: [
    {
      id: "U30.L05.a01",
      kind: "explain",
      step: 1,
      title: "La forma de un correo",
      concepts: ["F39", "G127", CARD.correo, CARD.teExtrano, CARD.abrazo],
      blocks: [
        { kind: "text", text: "Un correo a un amigo: **saludo** (*Hola, Ana:* o *Querida Ana:*), **párrafo 1** (cómo estás, por qué escribes), **párrafo 2** (qué pasó: pasado), **párrafo 3** (planes y preguntas), **despedida** (*Un abrazo, Besos, Saludos, Te extraño*) y tu nombre." },
        { kind: "text", text: "Puntuación: punto al final de cada idea; coma en las listas; **nunca** coma entre el sujeto y el verbo; *¿ ¡* al inicio." },
        {
          kind: "examples",
          items: [
            { es: "Querida Ana: · Hola, Ana: · Querido Pablo:", en: "Dear Ana: · Hi, Ana: (a colon in an email; a comma is fine in a message)" },
            { es: "¿Cómo has estado? · Cuéntame… · Te extraño. · Un abrazo,", en: "How have you been? (a set phrase for now) · Tell me… · I miss you. · Hugs," },
            { es: "✗ Mi hermana, vive en Puebla. → Mi hermana vive en Puebla.", en: "no comma between subject and verb" },
          ],
        },
        { kind: "note", text: "**In English:** greeting with a colon (*Querida Ana:*; *querido* agrees: *querida* for a woman), three short paragraphs (why you write, what happened, plans and questions), a closing and your name. Full stops end each idea; commas go in lists, never between subject and verb. Check your verbs, agreement and accent marks before sending." },
      ],
    },
    build("U30.L05.a02", "F39", "*Ordena* Sam's email.", ["Querida Ana:", "¿Cómo has estado? Te escribo porque por fin tengo depa.", "El fin de semana fui a Tlaquepaque y comí tortas ahogadas.", "¿Cuándo vienes? Te extraño mucho.", "Un abrazo, Sam"], "Greeting, why you write, what happened, questions, closing."),
    pick("U30.L05.a03", "F39", "Which greeting is right for an email to Ana?", ["Querida Ana:", "Querido Ana:", "Querida, Ana:"], 0, "*Querida Ana:*, with a colon.", {
      wrong: { 1: { feedback: "Ana is a woman: *querida*.", tag: "querido-concordancia" }, 2: { feedback: "No comma between *querida* and the name: *Querida Ana:*", tag: "coma-saludo" } },
    }),
    write("U30.L05.a04", "F39", "*Corrige la puntuación*: «Mi hermana, vive en Puebla.»", ["Mi hermana vive en Puebla.", "Mi hermana vive en Puebla"], "No comma between the subject and the verb.", {
      keepPunctuation: true,
      wrong: [{ answer: "Mi hermana, vive en Puebla.", feedback: "No comma between the subject (*mi hermana*) and the verb (*vive*).", tag: "coma-sujeto-verbo" }],
    }),
    write(
      "U30.L05.a05",
      "F39",
      "*Pon las comas*: «Después fuimos al centro comimos tacos y regresamos tarde.»",
      ["Después, fuimos al centro, comimos tacos y regresamos tarde.", "Después fuimos al centro, comimos tacos y regresamos tarde.", "Después, fuimos al centro, comimos tacos y regresamos tarde", "Después fuimos al centro, comimos tacos y regresamos tarde"],
      "A list of actions: a comma between them, *y* before the last one.",
      { keepPunctuation: true, wrong: [{ answer: "Después, fuimos al centro comimos tacos y regresamos tarde.", feedback: "In a list, a comma between the actions: *…al centro, comimos…*", tag: "coma-enumeracion" }] },
    ),
    write("U30.L05.a06", CARD.teExtrano, "*Escribe* the closing of an email to a friend you miss: «I miss you. Hugs,»", ["Te extraño. Un abrazo"], "*Te extraño. Un abrazo.*", {
      pattern: `^(?=.*${at("te extra[ñn]o( mucho)?")})(?=.*${at("(un abrazo|abrazos|un abrazote|besos)")})${LINE}$`,
    }),
    journal(
      "U30.L05.a07",
      "F39",
      "*Correo* (about 60–90 words) to a friend you haven't seen for a while: greeting, what you did lately (three past verbs, one description with the imperfect), a plan with *ir a*, two questions, and a closing.",
      EMAIL_MODEL,
      `^${words(45)}(?=(hola|querid[oa]|qu[eé] onda|buen[oa]s)[ ,:!])${times(3, PRET)}(?=.*${at(IMPF)})(?=.*${at(`(voy|vas|va|vamos|van) a ${W}`)})${times(2, CONNECTOR)}(?=(.*\\?){2})(?=.*${at("(un abrazo|abrazos|besos|saludos|te extra[ñn]o|cu[ií]date|nos vemos)")})${notCopy(EMAIL_MODEL)}${TEXT}$`,
      "What counts: a greeting, three past verbs, one imperfect, *voy a…*, two connectors, two questions and a closing.",
    ),
    turn(
      "U30.L05.a08",
      "G35",
      "*Contesta a Fer*: tell him what you did on holiday (two or three things), and suggest when to meet.",
      "Hola, Fer: ¡Qué gusto saber de ti! En vacaciones fui a Oaxaca con mi hermana. Comimos mucho y visitamos Monte Albán. ¿Nos vemos el sábado? Un abrazo",
      `^${words(15)}${times(2, PRET)}(?=.*(¿|\\?))(?=.*${at("(un abrazo|abrazos|besos|saludos|te extra[ñn]o|cu[ií]date|nos vemos)")})${TEXT}$`,
      "What counts: two past verbs, a question or a plan, and a closing.",
      { long: true, scene: FRIEND },
    ),
    wrapup("U30.L05.a09", ["Greeting with a colon, three short paragraphs, a closing, your name.", "Commas in lists, never between subject and verb."], ["Next: the A2.3 course check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U30.L06 — Comprobación del curso A2.3

const FUMIGATION: Block = {
  kind: "sign",
  style: "street",
  caption: "Aviso en la entrada del edificio",
  lines: ["Aviso a los vecinos", "El miércoles 22 se fumiga todo el edificio, de 10:00 a 14:00 h.", "Favor de salir de los departamentos y sacar a sus mascotas.", "Cierren las ventanas y guarden la comida.", "Pueden regresar a partir de las 16:00 h.", "La Administración"],
};
const JOB: Block = {
  kind: "sign",
  style: "cafe",
  caption: "En la puerta del Café Tejocote",
  lines: ["Se solicita barista", "Con experiencia (mínimo 6 meses)", "Turno de la mañana: 6:30 a 14:30", "De lunes a viernes", "Informes en caja"],
};
const SHOP: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Transcripción · Mensaje de voz de Mueblería Arce",
      es: "Buenas tardes, le llamamos de Mueblería Arce por su pedido del librero. Lo sentimos mucho: no nos llegó a tiempo y no se lo podemos entregar el jueves. Tiene dos opciones: se lo mandamos el lunes sin costo, o le devolvemos su dinero. Por favor, llámenos para decirnos qué prefiere.",
    },
  ],
};
const FRIDAY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Platícame · Lu", es: "q onda, el vie vamos al cine? hay una peli d terror a las 8" },
    { who: "Beto", es: "va! pero xq no cenamos antes? tacos en la esquina a las 7" },
    { who: "Lu", es: "sale, ahí nos vemos. tqm" },
  ],
};
const SHOP_DESK = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Mueblería Arce", es: line }] });
const ROOMIE_MODEL = "Dani: El miércoles fumigan el edificio de 10 a 2. Saca al gato temprano y cierra las ventanas, porfa. Podemos regresar a las 4. Nos vemos en el café. Sam";

const L06: Lesson = {
  id: "U30.L06",
  slug: "u30-l06",
  title: "Comprobación del curso A2.3",
  profile: "CP",
  minutes: "20–25",
  objective: "Show, in new situations, what you can do from the course *Resolver la vida diaria* (Units 26–30): notices, messages, requests and errands.",
  version: "1",
  after: ["U30.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U30.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación del curso A2.3",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación cubre el curso *Resolver la vida diaria*. Dos partes: **lectura** (un aviso, un anuncio, un mensaje de voz y un chat), y luego **escritura e interacción**. Puedes parar después de la Parte 1 y seguir otro día." },
        { kind: "note", text: "**In English:** this check covers the course *Resolver la vida diaria* (Units 26–30). Part 1 is reading; Part 2 is writing and interaction. You can stop after Part 1 and come back another day. Each skill is reported on its own, *Logrado* or *Todavía no*, never a single score. Nothing is locked: anything that needs more practice comes back in your reviews. In the dictations, accent marks count. Listening joins once the reviewed audio is ready." },
      ],
    },
    // Part 1: reading
    read("U30.L06.a02", CARD.aviso, "*Parte 1. Lee el aviso y contesta*: when is the fumigation?", FUMIGATION, ["(wednesday|miercoles|22)", "(10|ten|diez)"], "Wednesday the 22nd, from 10 to 2.", "*El miércoles 22… de 10:00 a 14:00 h.*"),
    read("U30.L06.a03", "G122", "*Lee y contesta*: name two things you have to do.", FUMIGATION, ["(out|leave|sal|sac|take|pet|mascota|window|ventana|food|comida|close|cierr|guard|put away|store)"], "Leave the flat, take your pets out, close the windows, put the food away (any two).", "*Favor de salir… sacar a sus mascotas. Cierren las ventanas y guarden la comida.*", {
      // Two different things: leave or take the pets out; the windows; the food.
      pattern: "^(?:(?=.*(out|leave|sal|sac|pet|mascota))(?=.*(window|ventana))|(?=.*(out|leave|sal|sac|pet|mascota))(?=.*(food|comida|guard|put away|store))|(?=.*(window|ventana))(?=.*(food|comida|guard|put away|store))).{1,160}$",
    }),
    read("U30.L06.a04", CARD.experiencia, "*Lee el anuncio y contesta*: what do they ask for, and what are the hours?", JOB, ["(experien|6 months|six months|seis meses)", "(6:30|6\\.30|six thirty|seis y media|morning|manana|half past six)"], "Six months' experience; mornings, 6:30 to 2:30, Monday to Friday.", "*Con experiencia… Turno de la mañana: 6:30 a 14:30.*"),
    read("U30.L06.a05", CARD.pedido, "*Lee* (soon: listen) *el mensaje y contesta*: what happened with the order, and what are the two options?", SHOP, ["(late|tarde|not arrive|didn't arrive|did not arrive|no lleg|thursday|jueves|delay|can't deliver|cannot deliver)", "(monday|lunes)", "(money|dinero|refund|devol|back)"], "It didn't arrive in time, so no delivery on Thursday: they can bring it on Monday at no cost, or give the money back.", "*No nos llegó a tiempo… se lo mandamos el lunes sin costo, o le devolvemos su dinero.*"),
    read("U30.L06.a06", CARD.mensaje, "*Lee el chat y contesta*: what are Lu and Beto going to do on Friday, and in what order?", FRIDAY, ["(tacos|dinner|cena|eat|food)", "(movie|cine|film|peli|cinema)"], "Tacos at 7 first, then a horror film at 8.", "*¿Xq no cenamos antes? Tacos… a las 7*, then the film at 8."),
    // Part 2: writing
    write("U30.L06.a07", "G41", "*Parte 2. Completa*: *—¿Y tu bici? —Ya ___ vendí.*", ["la"], "*La bici*: *la vendí*.", { placeholder: "…", wrong: [{ answer: "le", feedback: "A thing, *la bici*: *la vendí*.", tag: "od-le-cosa" }, { answer: "lo", feedback: "*La bici* is feminine: *la vendí*.", tag: "od-genero" }] }),
    write("U30.L06.a08", "G42", "*Completa*: *A mi mamá ___ mandé flores.*", ["le"], "*A mi mamá* receives them: *le*.", { placeholder: "…", wrong: [{ answer: "la", feedback: "She receives the flowers: *le mandé flores*.", tag: "oi-la-por-le" }] }),
    write("U30.L06.a09", "G44", "*Completa*: *Necesito el formulario ___ el trámite.*", ["para"], "What for? *Para.*", { placeholder: "…", wrong: [{ answer: "por", feedback: "What for? *Para el trámite.*", tag: "por-para-finalidad" }] }),
    write("U30.L06.a10", "G45", "*Completa*: *No vino ___ a la junta.* (no one)", ["nadie"], "*No vino nadie.*", { placeholder: "…", wrong: [{ answer: "alguien", feedback: "After *no*: *nadie*.", tag: "doble-negacion" }] }),
    strictAccents(dictation("U30.L06.a11", "G43", "Bring it (the cake) tomorrow, please.", ["Tráelo mañana, por favor", "Tráelo mañana, porfa", "Tráelo mañana"], "*Tráelo*: command + *lo*, with an accent mark."), "Here the accent mark counts: *tráelo*.", "tilde-mandato"),
    strictAccents(dictation("U30.L06.a12", "G43", "Fill it in and sign it. (the form, to someone you call usted)", ["Llénelo y fírmelo", "Llénelo y fírmelo, por favor"], "*Llénelo, fírmelo*: *usted* commands + *lo*, with accent marks."), "Here the accent marks count: *llénelo, fírmelo*.", "tilde-mandato"),
    own(
      "U30.L06.a13",
      "G43",
      "*Recado para tu roomie* about the fumigation notice: what is happening, when, and two things to do.",
      ROOMIE_MODEL,
      `^${words(10)}(?=.*(fumig|mi[eé]rcoles|22))${times(2, TU_CMD)}${notCopy(ROOMIE_MODEL)}${TEXT}$`,
      "What counts: the fumigation or the day, and two *tú* commands (*saca…, cierra…*).",
      { long: true, scene: FUMIGATION },
    ),
    // Interaction
    turn(
      "U30.L06.a14",
      "G44",
      "*Llama a la mueblería* (*usted*): say it's about your bookcase order, and ask them to send it for Friday instead.",
      "Buenas tardes. Llamo por mi pedido del librero. ¿Me lo pueden mandar para el viernes, por favor?",
      `^(?=.*(pedido|librero))(?=.*${at("para el viernes")})(?=.*(mand|envi|entreg|traer|llev))${PARA}$`,
      "What counts: the order, *para el viernes*, and *mandar / entregar*.",
      { long: true, scene: SHOP_DESK("Mueblería Arce, buenas tardes. ¿En qué le puedo ayudar?") },
    ),
    turn(
      "U30.L06.a15",
      "G43",
      "*Contesta*: give your address and a time when someone will be home.",
      "Claro. Es calle Fresno 18, colonia Del Valle. Estoy en casa después de las cuatro.",
      `^(?=.*(calle|avenida|av\\.|n[uú]mero|colonia|\\d))(?=.*${at(`(${TIME}|en la (mañana|tarde|noche)|despu[eé]s de ${W}|antes de ${W}|todo el d[ií]a)`)})${TEXT}$`,
      "What counts: an address and a time.",
      { long: true, scene: SHOP_DESK("Con gusto, el viernes se lo llevamos. ¿Me confirma su dirección y a qué hora hay alguien en casa?") },
    ),
    wrapup("U30.L06.a16", ["You finished the course *Resolver la vida diaria*: notices and ads, chats, notes, emails, and errands by phone.", "Each skill shows *Logrado* or *Todavía no*; anything to reinforce comes back in your reviews."], ["Next: Unit 31, the A2 level check."]),
  ],
};

export const UNIT_30: Unit = {
  id: "U30",
  slug: "u30",
  number: 30,
  level: "a2",
  course: "A2.3",
  title: "Avisos, mensajes y recados",
  english: "Notices, messages and notes",
  purpose:
    "Ads with se renta and se solicita, notices in your building and on the metro, chat messages with q, xq and tqm, a clear note for someone at home, and an email to a friend; then the check for the course Resolver la vida diaria.",
  note: "Buildings, shops, the café and the chat app «Platícame» are made up. Chat abbreviations are for reading only: you never have to write them. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
