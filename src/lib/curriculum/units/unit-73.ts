// Unit 73 — Cambiar de registro (Course C1.2, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §3, Unidad 73 (U73.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// P18 (register) and P02 (tú or usted): the register ladder, the same news
// to the boss and to a colleague, and lunch with your partner's family.
// Güey, ¿qué onda? and bye are for recognition only, with a register
// warning [V]. Keeping usted after háblame de tú is pointed out, never
// marked wrong (CC1-16). Mariana's family, the office and the school are
// invented; ages and jobs vary and nobody is a stereotype.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, turn, words, wrapup } from "./a1";
import { PARA, at } from "./a2";
import { CALM, FORMAL_EMAIL, NO_TU, POLITE } from "./b2";
import { NO_COLLOQ, NO_UD, RUBRIC_NOTE_C1, SOFT } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_73_CONTENT_KEY = "sobremesa-lesson-content-u73";

const P18 = "P18";
const P02 = "P02";
const P15 = "P15";

/** Catalogue senses practised in this unit. */
const CARD = {
  registro: "v-registro-linguistico",
  seriaTan: "v-seria-tan-amable-de",
  leRuego: "v-le-ruego-que",
  queTenga: "medio-en-el-trabajo-que-tenga-buen-dia",
  conPermiso: "basico-palabras-de-cortesia-con-permiso",
  guey: "mexico-guey",
  queOnda: "mexico-que-onda",
  bye: "v-bye",
  hablameDeTu: "local-cortesia-y-rituales-hablame-de-tu",
  tutear: "v-tutear",
  suegro: "basico-familia-y-personas-suegro",
  suegra: "basico-familia-y-personas-suegra",
  cunada: "basico-familia-y-personas-cunada",
  consuegro: "v-consuegro",
  familiaPolitica: "avanzado-familia-y-crianza-familia-politica",
  delicioso: "extra-adjetivos-1-delicioso",
  leAyudo: "v-le-ayudo-en-algo",
  yaNoPuedo: "v-ya-no-puedo-mas",
  deVeras: "basico-si-no-y-respuestas-de-veras",
  conTodoRespeto: "trabajo-clientes-dificiles-con-todo-respeto",
  mole: "comida-mole",
};

/** A tú form somewhere (the learner is using tú). */
const TU_FORM = `(?=.*${at("(t[uú]|ti|te|tu|tus|contigo|eres|est[aá]s|tienes|quieres|puedes|vienes|vas|haces|trabajas|vives|sabes|piensas|crees|has|dijiste|fuiste|estuviste|te gusta|te late|oye|f[ií]jate|mira|perdona|disculpa)")})`;
const skip = (answer: string, feedback: string) => ({ answer, feedback, tag: "registro-salto" });
const mixed = (answer: string, feedback: string) => ({ answer, feedback, tag: "registro-mezclado" });

// ---------------------------------------------------------------------------
// U73.L01 — Escalera de registros

const INV_FRIEND = "¿Qué onda? El sábado hago una carne asada en mi casa como a las dos. ¿Te late venir? Trae a quien quieras.";
const INV_COLLEAGUE = "Hola, Iván, ¿cómo estás? El sábado a las dos hago una comida en mi casa. ¿Te gustaría venir? Me daría mucho gusto.";
const INV_DIRECTOR = "Buenos días, licenciado. El sábado a las dos ofrezco una comida en mi casa y me daría mucho gusto que usted y su esposa nos acompañaran.";

const L01: Lesson = {
  id: "U73.L01",
  slug: "u73-l01",
  title: "Escalera de registros",
  profile: "PE",
  minutes: "12–14",
  objective: "Recognise and produce five levels of register for the same request, greeting or goodbye.",
  version: "1",
  after: ["U72.L05"],
  activities: [
    {
      id: "U73.L01.a01",
      kind: "explain",
      step: 2,
      title: "Cinco escalones",
      concepts: [P18, CARD.registro, CARD.seriaTan, CARD.leRuego, CARD.queTenga, CARD.conPermiso, CARD.guey, CARD.queOnda, CARD.bye],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Pásame la sal, güey.", en: "1 · intimate, young friends (MX)" },
            { es: "¿Me pasas la sal?", en: "2 · colloquial, tú" },
            { es: "¿Me pasa la sal, por favor?", en: "3 · neutral, usted" },
            { es: "¿Sería tan amable de pasarme la sal?", en: "4 · formal" },
            { es: "Le ruego que me disculpe…", en: "5 · ceremonial, almost only in writing" },
          ],
        },
        { kind: "text", text: "Cambian **el trato, el saludo, la atenuación y el vocabulario**. Saludos: *¿Qué onda?* / *¿Qué tal?* / *Buenos días, ¿cómo está?* / *Estimada licenciada:*. Despedidas: *Nos vemos, bye* / *Hasta luego* / *Que tenga buen día* / *Atentamente*." },
        { kind: "note", text: "**In English:** *güey* is everywhere among friends in central Mexico, but never with strangers or at formal work [V]; learn to recognise it. The usual mistake is jumping from formal to intimate with no step in between." },
      ],
    },
    build("U73.L01.a02", P18, "*Ordena* del más íntimo al más formal.", ["Pásame la sal, güey.", "¿Me pasas la sal?", "¿Me pasa la sal, por favor?", "¿Sería tan amable de pasarme la sal?", "Le ruego que me disculpe por la interrupción."], "Intimate, colloquial, neutral, formal, ceremonial."),
    pick("U73.L01.a03", P18, "«¿Qué onda? ¿Cómo andas?» ¿A quién se lo dices?", ["A un amigo", "A la directora de la escuela"], 0, "*¿Qué onda?* is colloquial: friends only."),
    pick("U73.L01.a04", P18, "«Que tenga buen día.» ¿Qué registro es?", ["Neutro o formal, con usted", "Íntimo, entre amigos"], 0, "*Que tenga* is usted: shops, offices, people you don't know."),
    own("U73.L01.a05", CARD.seriaTan, "*Sube* al registro formal (a una señora en una cena de trabajo): «¿Me pasas la sal?»", "¿Sería tan amable de pasarme la sal?", `^(?=.*(ser[ií]a tan amable|podr[ií]a|le molestar[ií]a|ser[ií]a posible|me hace el favor|me har[ií]a el favor))(?=.*sal)${NO_TU}${NO_COLLOQ}${PARA}$`, "*¿Sería tan amable de…?*, *usted*.", { long: true, activityType: "TS", step: 5, wrong: [mixed("¿Sería tan amable de pasarme la sal, porfa?", "*Porfa* is colloquial: *por favor*.")] }),
    own("U73.L01.a06", P18, "*Sube* un escalón (a una señora que no conoces): «¿Qué onda? ¿Cómo estás?»", "Buenas tardes, ¿cómo está?", `^(?=.*buen[oa]s (d[ií]as|tardes|noches))(?=.*c[oó]mo (est[aá]|le va)(?!s))${NO_TU}${NO_COLLOQ}${PARA}$`, "*Buenas tardes, ¿cómo está?*", { long: true, activityType: "TS", step: 5 }),
    own("U73.L01.a07", CARD.queTenga, "*Sube* al registro formal (al despedirte del director): «Nos vemos, bye.»", "Hasta luego, licenciado. Que tenga buen día.", `^(?=.*(que tenga|hasta luego|con permiso|que le vaya bien|hasta pronto|hasta ma[ñn]ana|que pase))${NO_TU}${NO_COLLOQ}${PARA}$`, "*Que tenga buen día, hasta luego, con permiso.*", { long: true, activityType: "TS", step: 5, wrong: [skip("Bye, güey", "That's two steps down: to the director, *que tenga buen día*.")] }),
    own("U73.L01.a08", P18, "*Baja* al registro coloquial (a tu hermano): «¿Sería tan amable de cerrar la ventana?»", "¿Cierras la ventana?", `^(?=.*ventana)(?=.*(cierras|cierra|me cierras|puedes cerrar|podr[ií]as cerrar|cerrarla))${NO_UD}(?!.*${at("(ser[ií]a tan amable|le ruego)")})${PARA}$`, "*¿Cierras la ventana?* With your brother, the formal version sounds cold or sarcastic.", { long: true, activityType: "TS", step: 5 }),
    own("U73.L01.a09", P18, "*Baja* al registro coloquial (a una compañera con quien te llevas bien): «Le ruego que disculpe mi retraso.»", "Perdón por llegar tarde.", `^(?=.*(perd[oó]n|disculpa|sorry|una disculpa|lo siento))(?=.*(tarde|retraso|retras))${NO_UD}(?!.*${at("(le ruego|disculpe)")})${PARA}$`, "*Perdón por llegar tarde.*", { long: true, activityType: "TS", step: 5 }),
    own("U73.L01.a10", P15, "*Sube* al registro formal (a un cliente): «Oye, mándame el reporte.»", "¿Sería tan amable de enviarme el reporte?", `^(?=.*(${POLITE}|ser[ií]a tan amable|le ruego))(?=.*(reporte|informe))(?=.*(envi|hacer llegar|compart|mand[aá]rmelo|mandarme))${NO_TU}${NO_COLLOQ}${PARA}$`, "*¿Sería tan amable de enviarme…?, le agradecería que me enviara…*", { long: true, activityType: "TS", step: 5, wrong: [mixed("¿Me podría mandar el reporte, porfa?", "*Porfa* drops the register: *por favor*, and *enviar* is more formal.")] }),
    own("U73.L01.a11", P18, "*Sube* al registro formal (al teléfono, con un cliente): «Ahorita no está la licenciada.»", "En este momento la licenciada no se encuentra.", `^(?=.*en este momento)(?=.*(no se encuentra|no est[aá]|est[aá] fuera|sali[oó]|est[aá] en (una )?junta))${NO_COLLOQ}${PARA}$`, "*En este momento… no se encuentra.*", { long: true, activityType: "TS", step: 5 }),
    own("U73.L01.a12", P18, "*Baja* al registro de amigos: «Le ruego que acepte mis disculpas.»", "Perdóname, de veras.", `^(?=.*(perd[oó]n|perd[oó]name|disculpa|disc[uú]lpame|lo siento|sorry))${NO_UD}(?!.*${at("(le ruego|acepte|disculpe)")})${PARA}$`, "*Perdóname, de veras; lo siento.*", { long: true, activityType: "TS", step: 5 }),
    own("U73.L01.a13", P18, "**La misma invitación · 1 de 3.** A un amigo: comida en tu casa el sábado a las dos.", INV_FRIEND, `^${words(10)}(?=.*s[aá]bado)(?=.*(2|dos))${TU_FORM}${NO_UD}${notCopy(INV_FRIEND)}${PARA}$`, "What counts: Saturday at two, *tú*, relaxed.", { long: true }),
    own("U73.L01.a14", P18, "**La misma invitación · 2 de 3.** A un compañero de trabajo.", INV_COLLEAGUE, `^${words(10)}(?=.*s[aá]bado)(?=.*(2|dos))${TU_FORM}${NO_UD}(?!.*${at("(g[uü]ey|wey)")})${notCopy(INV_COLLEAGUE)}${PARA}$`, "What counts: the same data, *tú*, friendly but no *güey*.", { long: true }),
    own("U73.L01.a15", P18, "**La misma invitación · 3 de 3.** Al director de tu empresa.", INV_DIRECTOR, `^${words(10)}(?=.*s[aá]bado)(?=.*(2|dos))(?=.*(${SOFT}|me dar[ií]a (mucho )?gusto|ser[ií]a un honor|nos acompa))${NO_TU}${NO_COLLOQ}${notCopy(INV_DIRECTOR)}${PARA}$`, "What counts: the same data, *usted*, a polite formula (*me daría mucho gusto que nos acompañara*), no colloquial words.", { long: true, wrong: [skip("¿Qué onda, licenciado? El sábado a las dos hago carne asada, ¿te late venir?", "That's the friend's version: *usted* and *me daría mucho gusto…*")] }),
    wrapup(
      "U73.L01.a16",
      ["Five steps: intimate, colloquial, neutral, formal, ceremonial.", "Change the address, the greeting, the softening and the words; recognise *güey, ¿qué onda?, bye* but keep them for friends."],
      ["Next: the same news to your boss and to a colleague."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U73.L02 — El correo al jefe y el mensaje al compañero

const FACTS_BLOCK: Block = {
  kind: "dialogue",
  lines: [{ who: "Los datos", es: "Eres Lucía. El informe trimestral para el cliente Grupo Ceiba tenía que estar el miércoles. El cliente mandó sus cifras con una semana de retraso, así que el informe estará el viernes a mediodía. Necesitas que tu jefa, la licenciada Ortega, avise al cliente, y que tu compañero Iván te pase las gráficas el jueves." }],
};
const BOSS_EMAIL =
  "Asunto: Informe trimestral de Grupo Ceiba. Estimada licenciada Ortega: Le escribo para informarle que el informe trimestral de Grupo Ceiba no estará listo el miércoles, como estaba previsto. El cliente nos envió sus cifras con una semana de retraso, por lo que necesitaremos dos días más para revisarlas con cuidado. Calculo tenerlo listo el viernes a mediodía; mientras tanto, Iván y yo avanzaremos con las gráficas para no perder más tiempo. Le agradecería mucho que pudiera avisar al cliente del nuevo plazo. Quedo atenta a cualquier comentario. Atentamente, Lucía Herrera.";
const IVAN_MSG = "Oye, Iván, el informe de Ceiba se va al viernes porque el cliente mandó tarde las cifras. ¿Me pasas las gráficas el jueves? Gracias, te debo una.";

const L02: Lesson = {
  id: "U73.L02",
  slug: "u73-l02",
  title: "El correo al jefe y el mensaje al compañero",
  profile: "ES",
  minutes: "14–16",
  objective: "Write the same news to your boss (formal, usted) and to a colleague (colloquial, tú).",
  version: "1",
  after: ["U73.L01"],
  activities: [
    {
      id: "U73.L02.a01",
      kind: "explain",
      step: 4,
      title: "Mismos datos, otro traje",
      concepts: [P15, P18],
      blocks: [
        { kind: "text", text: "Cambian **el saludo, el trato, la atenuación, el orden** (en el formal, primero el motivo) **y el cierre**. **No cambian los datos.**" },
        {
          kind: "examples",
          items: [
            { es: "Estimada licenciada Ortega: Le escribo para informarle que…", en: "formal: greeting with a colon, the reason first" },
            { es: "Le agradecería que pudiera avisar al cliente.", en: "formal: polite conditional" },
            { es: "Oye, Iván, se va al viernes. ¿Me pasas las gráficas?", en: "colloquial: straight to the point, tú" },
          ],
        },
        { kind: "note", text: `**In English:** a formal greeting takes a colon, not a comma (*Estimada licenciada:*). Keep *usted* or *tú* all the way through. Rubrics B and F. ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U73.L02.a02", P18, "En el correo a la jefa, ¿qué va primero?", ["El motivo: le escribo para informarle que…", "Las gráficas que necesitas de Iván"], 0, "Formal: the reason first."),
    pick("U73.L02.a03", P18, "¿Qué NO cambia entre el correo y el mensaje?", ["Los datos: miércoles, viernes a mediodía, las cifras tarde", "El saludo"], 0, "Same facts, different clothes."),
    own(
      "U73.L02.a04",
      P15,
      "**Versión 1 · correo a la licenciada Ortega (80–140 palabras):** saludo formal, motivo, *usted* constante, condicional de cortesía y cierre.",
      BOSS_EMAIL,
      `^${words(80)}(?!(\\S+\\s+){145})${FORMAL_EMAIL}(?=.*${at(POLITE)})(?=.*(informe|reporte))(?=.*viernes)(?=.*(cifras|datos|n[uú]meros|informaci[oó]n))${NO_COLLOQ}${CALM}${notCopy(BOSS_EMAIL)}${PARA}$`,
      "Rubrics B and F, points checked now: 80–140 words, a formal greeting with a colon, the reason (*le escribo para…*), *usted* all the way, a polite conditional (*le agradecería que…*), a closing, the facts (the report, Friday, the late figures), and no colloquial words.",
      { long: true, scene: FACTS_BLOCK, wrong: [mixed("Estimada licenciada Ortega: Le escribo para informarle que el informe de Grupo Ceiba no estará listo el miércoles porque el cliente mandó tarde sus cifras. Calculo tenerlo el viernes a mediodía. ¿Puedes avisarle al cliente, porfa? Te agradecería mucho tu ayuda con esto, ya que yo no tengo su contacto directo. Quedo atenta a sus comentarios. Atentamente, Lucía Herrera.", "*Usted* and *tú* mixed (*le escribo… ¿puedes…? te agradecería*), and *porfa*: keep *usted*.")] },
    ),
    own(
      "U73.L02.a05",
      P18,
      "**Versión 2 · mensaje a Iván (30–60 palabras):** *tú* constante, los mismos datos, y le pides las gráficas para el jueves.",
      IVAN_MSG,
      `^${words(15)}(?!(\\S+\\s+){65})(?=.*(informe|reporte))(?=.*viernes)(?=.*(gr[aá]fica))(?=.*jueves)${TU_FORM}${NO_UD}(?!.*${at("(estimad[oa]|le escribo|atentamente)")})${notCopy(IVAN_MSG)}${PARA}$`,
      "Rubric F, points checked now: up to 60 words, *tú* all the way, the same facts (the report moves to Friday), and the graphs by Thursday. No formal formulas.",
      { long: true, scene: FACTS_BLOCK, wrong: [{ answer: "Estimado Iván: Le escribo para informarle que el informe de Ceiba estará el viernes. Le agradecería que me enviara las gráficas el jueves. Atentamente, Lucía.", feedback: "Too cold for a colleague you see every day: *oye, Iván…, ¿me pasas…?*", tag: "registro-frio" }] },
    ),
    wrapup(
      "U73.L02.a06",
      ["Formal: greeting with a colon, the reason first, *usted*, *le agradecería que…*, a closing.", "Colloquial: straight to the point, *tú*. The facts don't change."],
      ["Next: lunch with your partner's family."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U73.L03 — Una comida con la familia de tu pareja

const AT = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const T_WORK = "Trabajo en una empresa de software, en el área de atención a clientes. Me gusta mucho, aunque a veces es pesado. ¿Y usted a qué se dedica?";
const T_MOLE = "¡Está delicioso, señora! De veras, nunca había probado un mole así. Pero ya no puedo más, muchas gracias.";
const T_SISTER = "¡Mucho gusto, Fer! Mariana me ha contado mucho de ti. ¿Tú estudias o trabajas?";
const T_DAD = "Va, gracias, Arturo. Sí, me encanta el futbol. ¿Tú le vas al Atlas, como Mariana?";
const T_SALARY = "Ay, don Ramón, pues ahí la llevamos, no me quejo. Oiga, ¿y usted sigue con el taller?";
const T_BYE = "Muchas gracias por todo, señora, estuvo delicioso. Con permiso, y que tengan muy buena tarde.";

const L03: Lesson = {
  id: "U73.L03",
  slug: "u73-l03",
  title: "Una comida con la familia de tu pareja",
  profile: "ES",
  minutes: "14–16",
  objective: "Handle lunch with your partner's family: usted at first, tú when they offer it, praise, the second helping, and a nosy question.",
  version: "1",
  after: ["U73.L02"],
  activities: [
    {
      id: "U73.L03.a01",
      kind: "explain",
      step: 4,
      title: "Usted hasta que te ofrezcan el tú",
      concepts: [P02, P18, CARD.hablameDeTu, CARD.tutear, CARD.familiaPolitica, CARD.suegro, CARD.suegra, CARD.cunada, CARD.consuegro, CARD.delicioso, CARD.leAyudo, CARD.yaNoPuedo, CARD.deVeras, CARD.conTodoRespeto, CARD.mole],
      blocks: [
        { kind: "text", text: "Con **los papás** de tu pareja, *usted* hasta que te ofrezcan el *tú* (*Háblame de tú*). Con **hermanos y primos**, normalmente *tú* desde el principio. **Elogia la comida**, **ofrece ayuda** (*¿le ayudo en algo?*), y no rechaces la segunda porción sin una razón amable (*está delicioso, pero ya no puedo más*)." },
        { kind: "text", text: "**Escenario:** comida en casa de los papás de Mariana: don Arturo (contador), la señora Elena (maestra jubilada), su hermana Fer (estudia Diseño) y el tío Ramón (tiene un taller mecánico). Objetivo: causar buena impresión." },
        { kind: "note", text: `**In English:** if you keep *usted* after *háblame de tú*, it's not an error, but it can feel distant: switch. A question about your salary is too personal: dodge it kindly. These turns are written until the scenario partner exists (CC1-9). ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U73.L03.a02", P02, "Saludas a la señora Elena, la mamá de Mariana, al llegar. ¿Tú o usted?", ["Usted", "Tú"], 0, "Your partner's parents: *usted* until they offer *tú*.", { wrong: { 1: { feedback: "Too soon: *usted* until she offers *tú*.", tag: "tuteo-prematuro" } } }),
    pick("U73.L03.a03", P02, "Fer, la hermana de Mariana (22 años), te saluda: «¡Hola! ¿Tú eres el famoso novio?» ¿Tú o usted?", ["Tú", "Usted"], 0, "Siblings and cousins: *tú* from the start."),
    pick("U73.L03.a04", P02, "Don Arturo te dice: «Ya háblame de tú, ¿eh?». ¿Y ahora?", ["Tú, con él", "Sigo con usted, por respeto"], 0, "He offered: switch to *tú*. Keeping *usted* isn't wrong, but it feels distant."),
    turn("U73.L03.a05", P18, "*Contesta* a don Arturo.", T_WORK, `^${words(8)}(?=.*(trabajo|me dedico|soy|estudio|tengo))${NO_TU}${CALM}${notCopy(T_WORK)}${PARA}$`, "What counts: your work, and *usted* with him (*¿y usted a qué se dedica?*).", { long: true, scene: AT("Don Arturo (usted)", "Y cuéntame, ¿a qué te dedicas?"), wrong: [{ answer: "Trabajo en una empresa de software. ¿Y tú a qué te dedicas?", feedback: "He hasn't offered *tú* yet: *¿y usted?*", tag: "tuteo-prematuro" }] }),
    turn("U73.L03.a06", CARD.yaNoPuedo, "*Contesta* a la señora Elena (elogia la comida; acepta con agradecimiento o rechaza con amabilidad).", T_MOLE, `^(?=.*(delicios|riqu[ií]sim|buen[ií]sim|qu[eé] ric|est[aá] (muy )?ric|exquisit|sabros|incre[ií]ble))(?=.*(gracias|ya no puedo|s[ií],? (por favor|gracias)|un poquito|con mucho gusto|encantad))${NO_TU}${CALM}${notCopy(T_MOLE)}${PARA}$`, "What counts: praise for the food, thanks (*ya no puedo más* or *un poquito más, gracias*), and *usted*.", { long: true, scene: AT("La señora Elena (usted)", "¿Te sirvo más mole? Hay muchísimo."), wrong: [{ answer: "No, gracias", feedback: "A bare no can sound like you didn't like it: praise first (*¡está delicioso!*), then *ya no puedo más*.", tag: "rechazo-seco" }] }),
    turn("U73.L03.a07", P02, "*Contesta* a Fer (y hazle una pregunta).", T_SISTER, `^${words(5)}(?=.*[?])${TU_FORM}${NO_UD}${notCopy(T_SISTER)}${PARA}$`, "What counts: *tú* with her, and a question back.", { long: true, scene: AT("Fer, la hermana de Mariana (tú)", "¡Hola! Por fin te conocemos. Mariana no para de hablar de ti.") }),
    turn("U73.L03.a08", CARD.hablameDeTu, "*Contesta* a don Arturo, que te acaba de ofrecer el *tú*.", T_DAD, `^${words(5)}(?=.*(futbol|f[uú]tbol|partido|equipo|le voy|le vas|me gusta|no mucho|no (me )?gusta|prefiero))${CALM}${notCopy(T_DAD)}${PARA}$`, "What counts: answering about football; now *tú* with him (*¿tú le vas al…?*). If you kept *usted*, it's not wrong, but he offered *tú*: take it.", { long: true, scene: AT("Don Arturo", "Oye, ya háblame de tú, ¿eh? Aquí somos de confianza. ¿Te gusta el futbol?") }),
    turn("U73.L03.a09", CARD.conTodoRespeto, "El tío Ramón te pregunta cuánto ganas. *Desvía* la pregunta con tacto (*usted*).", T_SALARY, `^${words(4)}(?!.*\\d)(?!.*${at("(pesos|mil|millones|d[oó]lares|al mes|quincena|mensuales|gano (como|unos|m[aá]s o menos))")})(?=.*(ah[ií] la llevamos|no me quejo|lo suficiente|me alcanza|alcanza|bien,? gracias|ja ?ja|mejor|y usted|oiga|por cierto|prefiero no|con todo respeto|ni me pregunte|ah[ií] vamos|uy|ay))${NO_TU}${CALM}${notCopy(T_SALARY)}${PARA}$`, "What counts: no figure, a kind dodge (*ahí la llevamos, no me quejo*), maybe a question back, and *usted*.", { long: true, scene: AT("El tío Ramón (usted)", "Oye, ¿y cuánto ganas en esa empresa? Para saber si mi sobrina va a estar bien, jaja."), wrong: [{ answer: "Gano treinta mil pesos al mes", feedback: "Answering literally isn't necessary: a kind dodge (*ahí la llevamos, no me quejo*) is the usual move.", tag: "pregunta-indiscreta" }] }),
    turn("U73.L03.a10", CARD.conPermiso, "Al irte, *despídete* de la señora Elena (que no te ofreció el *tú*).", T_BYE, `^(?=.*(gracias|agradezco))(?=.*(delicios|todo|invitaci|rico|comida|atenciones|recibirme))${NO_TU}${NO_COLLOQ}${notCopy(T_BYE)}${PARA}$`, "What counts: thanks for the meal or the welcome, *usted*, nothing too colloquial.", { long: true, scene: AT("La señora Elena (usted)", "¿Ya se van? Qué rápido. Vuelvan pronto, ¿eh?") }),
    wrapup(
      "U73.L03.a11",
      ["*Usted* with the parents until *háblame de tú*; *tú* with siblings and cousins.", "Praise the food, offer help, refuse a second helping kindly, dodge the salary question."],
      ["Next: the Unit 73 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U73.L04 — Comprobación de la Unidad 73

const WEDDING_1 = "Muchas felicidades, señor, qué boda tan bonita. Soy compañero de Iván en la oficina; él habla maravillas de usted.";
const WEDDING_2 = "Va, gracias, Jorge. Oye, la comida estuvo increíble. ¿Tú organizaste todo?";
const PARTNER_MSG = "Amor, el jueves no voy a poder ir a la junta de la escuela de las seis porque tengo cierre en la oficina. ¿Puedes ir tú? Te mando las preguntas que tenía para la maestra.";
const DIRECTOR_MSG = "Estimado profesor Salinas: Le escribo para informarle que el jueves no me será posible asistir a la junta de las seis por un compromiso de trabajo. Le agradecería que me indicara si podríamos reunirnos otro día de la próxima semana. Atentamente, Paula Méndez.";

const L04: Lesson = {
  id: "U73.L04",
  slug: "u73-l04",
  title: "Comprobación de la Unidad 73",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, on your own, that you can move between registers and handle tú and usted when the other person changes it.",
  version: "1",
  after: ["U73.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U73.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 73",
      concepts: [],
      blocks: [
        { kind: "text", text: "Tres partes, sin ayudas: **1)** seis cambios de registro; **2)** dos turnos en una boda, donde cambia el trato; **3)** un mensaje en dos registros. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    own("U73.L04.a02", P18, "*Sube* al registro formal (a la directora de la escuela): «¿Qué onda? ¿Tienes un minuto?»", "Buenos días, directora. ¿Tendría un momento, por favor?", `^(?=.*(buen[oa]s|disculpe|perdone|con permiso))(?=.*(minuto|momento|tiempo))${NO_TU}${NO_COLLOQ}${PARA}$`, "*Buenos días, ¿tendría un momento?*", { long: true, activityType: "TS", step: 5, wrong: [skip("Qué onda, directora, ¿tiene un minuto?", "*¿Qué onda?* is for friends: *buenos días*.")] }),
    own("U73.L04.a03", CARD.seriaTan, "*Sube* al registro formal (a un desconocido en el banco): «Échame la mano con esta forma.»", "¿Sería tan amable de ayudarme con esta forma?", `^(?=.*(ser[ií]a tan amable|podr[ií]a|me har[ií]a el favor|le molestar[ií]a))(?=.*(forma|formulario|formato))${NO_TU}${NO_COLLOQ}${PARA}$`, "*¿Sería tan amable de ayudarme…?*", { long: true, activityType: "TS", step: 5 }),
    own("U73.L04.a04", P18, "*Baja* al registro coloquial (a tu prima): «Le ruego que me confirme su asistencia.»", "¿Vas a venir? Avísame, porfa.", `^(?=.*(vienes|vas a venir|confirma|av[ií]same|dime|me dices))${NO_UD}(?!.*${at("(le ruego|confirme|su asistencia)")})${PARA}$`, "*¿Vas a venir? Avísame.*", { long: true, activityType: "TS", step: 5 }),
    own("U73.L04.a05", P18, "*Sube* al registro formal (en un correo a un proveedor): «Ahorita checo lo de la factura y te aviso.»", "En este momento reviso lo de la factura y le informo.", `^(?=.*(revis|verific))(?=.*factura)(?=.*(le (informo|aviso|confirmo|escribo)|le har[eé] saber))${NO_TU}${NO_COLLOQ}${PARA}$`, "*Reviso… y le informo*; no *ahorita, checo, te*.", { long: true, activityType: "TS", step: 5, wrong: [mixed("Ahorita reviso lo de la factura y le informo", "*Ahorita* is colloquial: *en este momento, en breve*.")] }),
    own("U73.L04.a06", P18, "*Baja* al registro coloquial (a tu compañero de equipo): «¿Sería tan amable de revisar mi presentación?»", "¿Me echas un ojo a la presentación?", `^(?=.*presentaci[oó]n)(?=.*(revisas|checas|echas un ojo|ves|puedes|podr[ií]as))${NO_UD}(?!.*${at("ser[ií]a tan amable")})${PARA}$`, "*¿Me revisas la presentación? ¿Me echas un ojo?*", { long: true, activityType: "TS", step: 5 }),
    own("U73.L04.a07", CARD.queTenga, "*Sube* al registro formal (al salir de una tienda elegante): «Nos vemos, bye.»", "Muchas gracias, que tenga buena tarde.", `^(?=.*(que tenga|hasta luego|que le vaya bien|con permiso|hasta pronto))${NO_TU}${NO_COLLOQ}${PARA}$`, "*Que tenga buena tarde.*", { long: true, activityType: "TS", step: 5 }),
    turn("U73.L04.a08", P02, "En la boda de tu compañero Iván, te presentan a su papá, don Jorge. *Salúdalo y felicítalo*.", WEDDING_1, `^${words(5)}(?=.*(felicidades|felicito|enhorabuena|qu[eé] (boda|fiesta) tan|muy bonit|mucho gusto))${NO_TU}${CALM}${notCopy(WEDDING_1)}${PARA}$`, "What counts: congratulations and *usted*.", { long: true, scene: AT("Don Jorge, papá del novio (usted)", "Mucho gusto. ¿Usted de dónde conoce a mi hijo?"), wrong: [{ answer: "¡Mucho gusto! Iván y yo trabajamos juntos. ¿Y tú eres su papá?", feedback: "He hasn't offered *tú*: *¿usted es su papá?*", tag: "tuteo-prematuro" }] }),
    turn("U73.L04.a09", CARD.hablameDeTu, "*Contesta* a don Jorge, que acaba de ofrecerte el *tú*.", WEDDING_2, `^${words(5)}${CALM}${notCopy(WEDDING_2)}${PARA}$`, "What counts: a friendly answer; now *tú* with him (*¿tú lo escogiste?*). Keeping *usted* isn't marked wrong, but he offered *tú*: take it.", { long: true, scene: AT("Don Jorge", "Ay, háblame de tú, que me haces sentir viejo. ¿Ya probaste el pozole?") }),
    own(
      "U73.L04.a10",
      P18,
      "**Dos registros · 1 de 2.** A tu pareja (*tú*), 25–60 palabras: el jueves no puedes ir a la junta de la escuela de las seis por trabajo.",
      PARTNER_MSG,
      `^${words(20)}(?!(\\S+\\s+){65})(?=.*jueves)(?=.*(junta|reuni[oó]n))(?=.*(6|seis))${TU_FORM}${NO_UD}${notCopy(PARTNER_MSG)}${PARA}$`,
      "Rubric F, points checked now: the facts (Thursday, the six o'clock meeting), *tú* all the way.",
      { long: true },
    ),
    own(
      "U73.L04.a11",
      P15,
      "**Dos registros · 2 de 2.** Al director de la escuela (*usted*), 40–90 palabras: lo mismo, y pides otra fecha.",
      DIRECTOR_MSG,
      `^${words(40)}(?!(\\S+\\s+){95})(?=.*jueves)(?=.*(junta|reuni[oó]n))(?=.*(6|seis))(?=.*(${POLITE}|ser[ií]a tan amable))${FORMAL_EMAIL}${NO_COLLOQ}${notCopy(DIRECTOR_MSG)}${PARA}$`,
      "Rubric F, points checked now: 40–90 words, the same facts, a formal greeting with a colon and a closing, *usted* all the way, a polite request for another date, no colloquial words.",
      { long: true, wrong: [mixed("Estimado profesor Salinas: Le escribo porque el jueves no voy a poder ir a la junta de las seis, tengo chamba. ¿Podemos vernos otro día? Avísame cuando puedas, porfa. Le agradezco mucho su comprensión y quedo atenta a su respuesta. Atentamente, Paula Méndez.", "*Usted* and *tú* mixed (*avísame*), and *chamba, porfa* in a formal message.")] },
    ),
    wrapup(
      "U73.L04.a12",
      ["Unit 73 check done: moving up and down the register ladder, and switching when someone offers *tú*.", "Anything to reinforce comes back in your reviews."],
      ["Next: delicate topics, the last unit of course C1.2."],
    ),
  ],
};

export const UNIT_73: Unit = {
  id: "U73",
  slug: "u73",
  number: 73,
  level: "c1",
  course: "C1.2",
  title: "Cambiar de registro",
  english: "Changing register",
  purpose:
    "Move from ¿qué onda? to Estimada licenciada: and back, write the same news to your boss and a colleague, and handle tú and usted with your partner's family.",
  note: "Güey, ¿qué onda? and bye are for recognition, with a register warning. Keeping usted after háblame de tú is pointed out, never marked wrong. The people are invented; the scenario turns are written until the scenario partner exists, and speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
