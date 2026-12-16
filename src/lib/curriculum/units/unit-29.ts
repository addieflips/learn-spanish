// Unit 29 — Citas y trámites (Course A2.3, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §4, Unidad 29 (U29.L01–L08).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Appointments and errands in Mexico: services vocabulary (with three false
// friends), the basic uses of para and por (G44), indefinites and double
// negation (G45), requirements with hay que / tener que / deber (G124), a
// call to a clinic, and making, changing or cancelling an appointment.
// Health stays at appointments and common symptoms: no text gives medical
// advice. Clinics, banks and the library are made up; la INE is named only
// as what an ID is in Mexico.
// A2.3 language (CA2-3): explanations in simple Spanish, each followed by
// its English version until «translation on tap» exists.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6).
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, TIME, DAY, at, dictation, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_29_CONTENT_KEY = "sobremesa-lesson-content-u29";

const CARD = {
  cita: "basico-salud-cita",
  necesitoCita: "medio-en-el-medico-necesito-una-cita",
  consultorio: "medio-salud-y-bienestar-consultorio",
  dentista: "basico-salud-dentista",
  receta: "basico-salud-receta",
  necesitoReceta: "frases-medio-en-el-medico-necesito-una-receta",
  tos: "basico-salud-tos",
  presion: "medio-salud-y-bienestar-presion",
  medicinaPresion: "frases-medio-en-el-medico-estoy-tomando-una-medicina-para-la-presion",
  tramite: "medio-mas-sustantivos-tramite",
  fila: "medio-mas-sustantivos-fila",
  hacerFila: "medio-expresiones-con-tener-hacer-y-dar-hacer-fila",
  turno: "medio-trabajo-y-oficina-turno",
  identificacion: "medio-mas-sustantivos-identificacion",
  formulario: "medio-mas-sustantivos-formulario",
  firmar: "basico-verbos-comunes-3-firmar",
  asistir: "medio-falsos-amigos-asistir",
  reciboLuz: "frases-medio-diligencias-y-servicios-vengo-a-pagar-el-recibo-de-la-luz",
  tarjetaBanco: "frases-medio-diligencias-y-servicios-se-me-perdio-la-tarjeta-del-banco",
  citaPelo: "frases-medio-diligencias-y-servicios-hice-una-cita-para-cortarme-el-pe",
  paraCuando: "frases-medio-diligencias-y-servicios-para-cuando-estaria-listo",
  paraFiesta: "frases-medio-por-y-para-este-pastel-es-para-la-fiesta-de-manana",
  paraEnfermera: "frases-medio-por-y-para-estudio-para-ser-enfermera",
  paraMonterrey: "frases-medio-por-y-para-salimos-para-monterrey-manana",
  paraViernes: "frases-medio-por-y-para-lo-necesito-para-el-viernes-a-mas-tardar",
  graciasPorTodo: "frases-medio-por-y-para-gracias-por-todo",
  porElCentro: "frases-medio-por-y-para-pasamos-por-el-centro",
  porElTuyo: "frases-medio-por-y-para-te-lo-cambio-por-el-tuyo",
  porTelefono: "frases-medio-por-y-para-llamame-por-telefono",
  porLaLluvia: "frases-medio-por-y-para-no-fui-por-la-lluvia",
  algo: "basico-pronombres-algo",
  nada: "basico-pronombres-nada",
  alguien: "basico-pronombres-alguien",
  nadie: "basico-pronombres-nadie",
  noPasaNada: "medio-sentimientos-no-pasa-nada",
  deber: "basico-verbos-comunes-3-deber",
  cancelar: "basico-verbos-comunes-3-cancelar",
  cancelarCita: "frases-medio-el-preterito-tuve-que-cancelar-la-cita",
} as const;

export const UNIT_29_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/**
 * *por* + an infinitive for a purpose (*por abrir la cuenta*): it's *para*.
 * Not after *gracias, perdón, disculpe, lo siento*, where *por* + infinitive
 * is the cause and correct (*gracias por avisar*).
 */
const NO_POR_PURPOSE = `(?!.*(?<!(gracias|perd[oó]n|disculp[ae]|siento|culpa))${at(`por ${W}(ar|er|ir)`)})`;
/** Indefinites and negatives (G45). */
const INDEF = "(algo|nada|alguien|nadie|alg[uú]n|alguna|algunos|algunas|alguno|ning[uú]n|ninguna|ninguno|nunca|tampoco|siempre|tambi[eé]n)";
/** Double-negation slips: *no hay alguien, nadie no vino, no quiero algo*. */
const NO_NEG_SLIPS = `(?!.*${at("no (hay|tengo|quiero|conozco|veo|necesito|vino|llam[oó]|compr[eé]|hice) (algo|alguien|alguna|alg[uú]n|alguno)")})(?!.*${at("(nadie|nunca|nada) no")})(?!.*${at("(ningunos|ningunas)")})`;
/** *hay que* + infinitive. */
const HAY_QUE = `hay que ${W}(ar|er|ir)`;
/** *hay que* with a person (*hay que yo llevo*) or without *que* (*hay llevar*). */
const NO_HAY_SLIPS = `(?!.*${at(`hay (que )?(yo|t[uú]|[eé]l|ella|usted|nosotros|ustedes|ellos) ${W}`)})(?!.*${at(`hay (llevar|traer|hacer|pagar|firmar|llenar|presentar)`)})`;

const purpose = (feedback: string) => ({ feedback, tag: "por-para-finalidad" });
const cause = (feedback: string) => ({ feedback, tag: "por-para-causa" });
const doubleNeg = (feedback: string) => ({ feedback, tag: "doble-negacion" });
const hayQue = (feedback: string) => ({ feedback, tag: "hay-que" });

const gap = (id: string, concept: string, sentence: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*Completa*: *${sentence}*`, answers, explanation, { placeholder: "…", ...extra });
/** Answer in the negative (TS). */
const no = (id: string, question: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G45", `*Contesta* que no: «${question}»`, answers, explanation, { placeholder: "No, …", ...extra });

// ---------------------------------------------------------------------------
// U29.L01

const PLACES: Block = {
  kind: "dialogue",
  lines: [
    { who: "1", es: "—¿Me da su receta, por favor? —Sí, aquí está. ¿Tiene la medicina para la tos?" },
    { who: "2", es: "—Para abrir la cuenta necesito su INE y un comprobante de domicilio. —¿Sirve el recibo de la luz?" },
    { who: "3", es: "—Tiene que hacer fila en la ventanilla 2 y esperar su turno." },
  ],
};

const L01: Lesson = {
  id: "U29.L01",
  slug: "u29-l01",
  title: "Servicios: el consultorio, el banco, la luz",
  profile: "PE",
  minutes: "9–11",
  objective: "Use the words for appointments, services and everyday errands in Mexico.",
  version: "1",
  after: ["U28.L08"],
  activities: [
    {
      id: "U29.L01.a01",
      kind: "explain",
      step: 1,
      title: "Pendientes de la semana",
      concepts: [CARD.cita, CARD.necesitoCita, CARD.consultorio, CARD.dentista, CARD.receta, CARD.necesitoReceta, CARD.tos, CARD.tramite, CARD.fila, CARD.hacerFila, CARD.turno, CARD.identificacion, CARD.formulario, CARD.firmar, CARD.asistir, CARD.reciboLuz, CARD.tarjetaBanco],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "la cita · el consultorio · el doctor / la doctora · el dentista · la receta · la consulta", en: "appointment · doctor's office · doctor · dentist · prescription · consultation" },
            { es: "el banco · la cuenta · la tarjeta · el cajero (automático) · retirar dinero", en: "bank · account · card · cash machine · withdraw money" },
            { es: "el recibo de la luz · el gas · el agua · el internet · pagar un recibo", en: "the electricity bill · gas · water · internet · pay a bill" },
            { es: "el comprobante de domicilio · la identificación (la INE)", en: "proof of address · ID (in Mexico, the voting card *la INE*)" },
            { es: "el trámite · la ventanilla · hacer fila · el turno · la tintorería", en: "paperwork, errand · counter window · to queue · your turn · dry cleaner's" },
          ],
        },
        { kind: "note", text: "**In English:** three false friends: *la receta* is a prescription (and a recipe); *asistir a* = to attend (not to assist); *la carpeta* = a folder (not a carpet). You *hacer fila* (queue), not ✗ *hacer línea*. In the street you may hear *¡El gaaas!*: the gas truck." },
      ],
    },
    pick("U29.L01.a02", CARD.receta, "*Lee*: where is dialogue 1?", ["en la farmacia", "en el banco", "en la tintorería"], 0, "*Receta, medicina*: the chemist's.", { scene: PLACES }),
    pick("U29.L01.a03", CARD.hacerFila, "*Completa*: *Hay que hacer ___ en la ventanilla 2.*", ["fila", "línea"], 0, "*Hacer fila.*", { wrong: { 1: { feedback: "From English *line*: in Spanish, *hacer fila*.", tag: "hacer-linea" } } }),
    bank("U29.L01.a14", "basico-salud-receta", "Match the errand and the paper: at the pharmacy, for some medicines you need…", ["la receta", "la cita", "el recibo de luz"], 0, "For prescription medicine you show *la receta*."),
    write("U29.L01.a04", CARD.cita, "*Escribe* in Spanish: «the appointment»", ["la cita"], "*La cita.*"),
    write("U29.L01.a05", CARD.consultorio, "*Escribe* in Spanish: «the doctor's office»", ["el consultorio"], "*El consultorio.*"),
    write("U29.L01.a06", CARD.identificacion, "*Escribe* in Spanish: «proof of address»", ["el comprobante de domicilio", "un comprobante de domicilio"], "*El comprobante de domicilio* (a recent bill, for example)."),
    write("U29.L01.a07", CARD.hacerFila, "*Escribe* in Spanish: «to queue»", ["hacer fila", "hacer cola"], "*Hacer fila* (Mexico).", { wrong: [{ answer: "hacer línea", feedback: "From English *line*: *hacer fila*.", tag: "hacer-linea" }] }),
    write("U29.L01.a08", CARD.reciboLuz, "*Escribe* in Spanish: «the electricity bill»", ["el recibo de la luz", "el recibo de luz"], "*El recibo de la luz.*"),
    write("U29.L01.a09", CARD.receta, "*Escribe* in Spanish: «the prescription»", ["la receta", "la receta médica"], "*La receta*: prescription (and recipe).", { wrong: [{ answer: "la prescripción", feedback: "In everyday Spanish: *la receta*.", tag: "falso-amigo" }] }),
    write("U29.L01.a10", CARD.asistir, "*Escribe* in Spanish: «I'm going to attend a meeting.»", ["Voy a asistir a una junta", "Voy a ir a una junta", "Voy a asistir a una reunión"], "*Asistir a* = to attend.", { wrong: [{ answer: "Voy a atender una junta", feedback: "*Atender* = to look after (customers). To attend: *asistir a*.", tag: "falso-amigo" }] }),
    dictation("U29.L01.a11", CARD.dentista, "I have an appointment with the dentist on Thursday.", ["Tengo cita con el dentista el jueves", "Tengo una cita con el dentista el jueves", "El jueves tengo cita con el dentista"], "*Tengo cita con el dentista.*"),
    own(
      "U29.L01.a12",
      CARD.tramite,
      "*Pendientes*: three errands this week, each with the place, the day or time, and what to take.",
      "El lunes a las diez voy al banco: tengo que llevar mi INE. El miércoles pago el recibo de la luz en línea. El viernes tengo cita con el dentista y tengo que llevar la receta.",
      `^${words(15)}(?=.*(banco|consultorio|dentista|doctor|tintorer[ií]a|farmacia|oficina|ventanilla|cajero|recibo|cl[ií]nica))(?=.*${at(DAY)})(?=.*(llevar|traer|necesito|lleva|llevo))${notCopy("El lunes a las diez voy al banco: tengo que llevar mi INE. El miércoles pago el recibo de la luz en línea. El viernes tengo cita con el dentista y tengo que llevar la receta.")}${PARA}$`,
      "What counts: places, days and what to take.",
      { long: true },
    ),
    wrapup("U29.L01.a13", ["*La cita, el consultorio, el recibo de la luz, el comprobante de domicilio, hacer fila, la ventanilla*.", "False friends: *receta, asistir a, carpeta*."], ["Next: *para*: what for, who for, by when."]),
  ],
};

// ---------------------------------------------------------------------------
// U29.L02

const PHARMACIST = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Farmacéutica", es: line }] });

const L02: Lesson = {
  id: "U29.L02",
  slug: "u29-l02",
  title: "Para: ¿para qué?, ¿para quién?, ¿para cuándo?",
  profile: "GR",
  minutes: "8–10",
  objective: "Use *para* for a purpose, a recipient, a destination and a deadline.",
  version: "1",
  after: ["U29.L01"],
  activities: [
    {
      id: "U29.L02.a01",
      kind: "explain",
      step: 1,
      title: "Para mira hacia adelante",
      concepts: ["G44", CARD.paraFiesta, CARD.paraEnfermera, CARD.paraMonterrey, CARD.paraViernes, CARD.paraCuando, CARD.presion, CARD.medicinaPresion],
      blocks: [
        { kind: "text", text: "*Para* mira hacia adelante, hacia una meta. Cuatro usos. Pregunta: *¿Para qué? ¿Para quién? ¿Para cuándo?*" },
        {
          kind: "examples",
          items: [
            { es: "Necesito la INE para abrir la cuenta. · Es para la tos.", en: "purpose: *para* + infinitive or noun" },
            { es: "Este regalo es para ti.", en: "who it's for" },
            { es: "Salgo para Monterrey. · El camión para Toluca sale a las ocho.", en: "destination" },
            { es: "Lo necesito para el viernes.", en: "deadline" },
          ],
        },
        { kind: "note", text: "**In English:** English *for* covers both *por* and *para*. *Para* looks forward to a goal: purpose (*para abrir la cuenta*), recipient (*para ti*), destination (*para Monterrey*), deadline (*para el viernes*). ✗ *Estudio por trabajar* → *para trabajar*." },
      ],
    },
    pick("U29.L02.a02", "G44", "*Completa*: *Estudio español ___ trabajar en México.*", ["para", "por"], 0, "A goal: *para trabajar*.", { wrong: { 1: purpose("A goal (what for?): *para trabajar*.") } }),
    bank("U29.L02.a12", "G44", "Sort by use: *Este regalo es para Ana.*", ["para quién", "para qué", "para cuándo"], 0, "*para Ana*: who it's for."),
    write("U29.L02.a03", "G44", "*Escribe* in Spanish: «I need my ID to open the account.»", ["Necesito mi INE para abrir la cuenta", "Necesito mi identificación para abrir la cuenta", "Necesito la INE para abrir la cuenta", "Necesito una identificación para abrir la cuenta"], "*Para abrir la cuenta.*", {
      wrong: [{ answer: "Necesito mi INE por abrir la cuenta", ...purpose("What for: *para abrir la cuenta*.") }],
    }),
    write("U29.L02.a04", CARD.paraMonterrey, "*Escribe* in Spanish: «The bus to Toluca leaves at eight.»", ["El camión para Toluca sale a las ocho", "El autobús para Toluca sale a las ocho", "El camión a Toluca sale a las ocho", "El autobús a Toluca sale a las ocho"], "*El camión para Toluca.*"),
    write("U29.L02.a05", CARD.paraViernes, "*Escribe* in Spanish: «I need it for Friday.» (the report)", ["Lo necesito para el viernes"], "*Para el viernes*: a deadline.", { wrong: [{ answer: "Lo necesito por el viernes", ...purpose("A deadline: *para el viernes*.") }] }),
    write("U29.L02.a06", CARD.medicinaPresion, "*Escribe* in Spanish: «What's this for?» (a medicine)", ["¿Para qué es esto?", "¿Para qué sirve esto?", "¿Para qué es?", "¿Para qué sirve?"], "*¿Para qué es?*", { wrong: [{ answer: "¿Por qué es esto?", ...purpose("*¿Por qué?* = why. What for: *¿para qué?*") }] }),
    write("U29.L02.a07", CARD.paraFiesta, "*Escribe* in Spanish: «Is this prescription for me?»", ["¿Esta receta es para mí?", "¿Es para mí esta receta?"], "*¿Es para mí?*"),
    own(
      "U29.L02.a08",
      "G44",
      "*¿Para qué?* Three things in your life and what they're for: *Estudio español para…, Uso la bici para…*",
      "Estudio español para hablar con mi suegra. Uso la bici para ir al trabajo. Ahorro dinero para un viaje a Oaxaca.",
      `^${times(3, `para ${W}`)}${NO_POR_PURPOSE}${notCopy("Estudio español para hablar con mi suegra. Uso la bici para ir al trabajo. Ahorro dinero para un viaje a Oaxaca.")}${PARA}$`,
      "What counts: three times *para* + a goal.",
      { long: true },
    ),
    turn("U29.L02.a09", "G44", "*En la farmacia.* Show her a box of medicine and ask what it's for (*usted*).", "Disculpe, ¿para qué es esta medicina?", `^(?=.*${at("para qu[eé]")})${PARA}$`, "What counts: *¿para qué…?*", {
      long: true,
      scene: PHARMACIST("Buenas tardes, ¿qué se le ofrece?"),
      wrong: [{ answer: "¿Por qué es esta medicina?", ...purpose("What for: *¿para qué es…?*") }],
    }),
    turn("U29.L02.a10", "G44", "*Pregúntale* by when they'll have it.", "¿Y para cuándo la tienen?", `^(?=.*${at("para cu[aá]ndo")})${PARA}$`, "What counts: *¿para cuándo…?*", { long: true, scene: PHARMACIST("Es para la tos. Ahorita no la tenemos, pero la podemos pedir.") }),
    wrapup("U29.L02.a11", ["*Para*: purpose (*para abrir la cuenta*), recipient (*para ti*), destination (*para Toluca*), deadline (*para el viernes*).", "*¿Para qué? ¿Para quién? ¿Para cuándo?*"], ["Next: *por*: why, how, how much, where."]),
  ],
};

// ---------------------------------------------------------------------------
// U29.L03

const SCHOOL: Block = { kind: "dialogue", lines: [{ who: "Correo de la maestra Silvia", es: "Hola, Sam: ayer no viniste a clase. ¿Todo bien? Recuerda que la tarea es para el lunes. ¿Cómo me la vas a entregar?" }] };

const L03: Lesson = {
  id: "U29.L03",
  slug: "u29-l03",
  title: "Por: ¿por qué?, por teléfono, por la tarde",
  profile: "GR",
  minutes: "9–11",
  objective: "Use *por* for a cause, a means, an exchange, a rough place and a part of the day, and tell it from *para*.",
  version: "1",
  after: ["U29.L02"],
  activities: [
    {
      id: "U29.L03.a01",
      kind: "explain",
      step: 1,
      title: "Por mira hacia atrás",
      concepts: ["G44", CARD.graciasPorTodo, CARD.porElCentro, CARD.porElTuyo, CARD.porTelefono, CARD.porLaLluvia, CARD.cancelar],
      blocks: [
        { kind: "text", text: "*Por* mira hacia atrás, a la causa, o hacia el camino. Pregunta guía: ¿meta (*para*) o causa / camino (*por*)?" },
        {
          kind: "examples",
          items: [
            { es: "Llegué tarde por el tráfico. · Gracias por todo.", en: "cause" },
            { es: "por teléfono · por correo · por internet", en: "means" },
            { es: "Lo compré por 200 pesos. · Te lo cambio por este.", en: "exchange, price" },
            { es: "Vivo por el centro. · Pasa por el parque.", en: "rough place, through" },
            { es: "por la tarde = en la tarde", en: "part of the day (*en la tarde* is more usual in Mexico; both correct)" },
            { es: "Lo hago para ti. / Lo hago por ti.", en: "it's for you / because of you, on your behalf (just notice)" },
          ],
        },
        { kind: "note", text: "**In English:** *por* looks back to a cause or along a path: cause (*por el tráfico*), means (*por teléfono*), exchange (*por 200 pesos*), a rough place (*por aquí*), part of the day (*por la tarde*). ✗ *Gracias para todo*, ✗ *Lo compré para 200*. More uses come in B1." },
      ],
    },
    pick("U29.L03.a02", "G44", "*Completa*: *Llegué tarde ___ el tráfico.*", ["por", "para"], 0, "A cause: *por el tráfico*.", { wrong: { 1: cause("A cause (why?): *por el tráfico*.") } }),
    gap("U29.L03.a03", CARD.porLaLluvia, "Cancelé la cita ___ la lluvia.", ["por"], "Cause: *por*.", { wrong: [{ answer: "para", ...cause("Why? Because of the rain: *por*.") }] }),
    gap("U29.L03.a04", CARD.porTelefono, "¿Me lo puede mandar ___ correo?", ["por"], "Means: *por correo*.", { wrong: [{ answer: "para", ...cause("How? *Por correo*.") }] }),
    gap("U29.L03.a05", "G44", "Pagué 300 pesos ___ la consulta.", ["por"], "Exchange: *por*.", { wrong: [{ answer: "para", feedback: "Price, exchange: *por la consulta*.", tag: "por-para-precio" }] }),
    gap("U29.L03.a06", CARD.porElCentro, "¿Hay un cajero ___ aquí?", ["por"], "Around here: *por aquí*.", { wrong: [{ answer: "para", ...cause("Around here: *por aquí*.") }] }),
    gap("U29.L03.a07", CARD.paraViernes, "Necesito las copias ___ mañana.", ["para"], "Deadline: *para*.", { wrong: [{ answer: "por", ...purpose("By when? A deadline: *para mañana*.") }] }),
    gap("U29.L03.a08", "G44", "Estoy ahorrando ___ un viaje.", ["para"], "Goal: *para*.", { wrong: [{ answer: "por", ...purpose("What for? *Para un viaje*.") }] }),
    own(
      "U29.L03.a09",
      "G44",
      "*Escribe* five true sentences: three with *por* (not *por favor*) and two with *para*.",
      "Vivo por el centro. Hablo con mi mamá por teléfono los domingos. El lunes no fui al gimnasio por el trabajo. Ahorro para un carro. Estudio para hablar con mis suegros.",
      `^${times(3, "por (?!favor)[a-záéíóúñü]+")}${times(2, `para ${W}`)}${NO_POR_PURPOSE}${notCopy("Vivo por el centro. Hablo con mi mamá por teléfono los domingos. El lunes no fui al gimnasio por el trabajo. Ahorro para un carro. Estudio para hablar con mis suegros.")}${PARA}$`,
      "What counts: three *por* and two *para*, in the right uses.",
      { long: true },
    ),
    own(
      "U29.L03.a10",
      "G44",
      "*Contesta* a la maestra: why you missed class (*por…*), and how you'll send the homework (*por correo…*).",
      "Hola, maestra: no fui por un problema de salud, pero ya estoy mejor. Le mando la tarea por correo el domingo, para el lunes. ¡Gracias por preguntar!",
      `^(?=.*${at("por (correo|e-?mail|mail|internet|whats ?app|mensaje|tel[eé]fono|la plataforma)")})(?=.*${at(`(por|porque) ${W}`)})${NO_POR_PURPOSE}(?!.*${at("gracias para")})${notCopy("Hola, maestra: no fui por un problema de salud, pero ya estoy mejor. Le mando la tarea por correo el domingo, para el lunes. ¡Gracias por preguntar!")}${PARA}$`,
      "What counts: a reason (*por…, porque…*) and how you'll send it (*por correo*).",
      { long: true, scene: SCHOOL, wrong: [{ answer: "Gracias para preguntar. Mando la tarea para correo.", ...cause("*Gracias por…*; how: *por correo*.") }] },
    ),
    wrapup("U29.L03.a11", ["*Por*: cause, means, exchange, place, part of the day: *por el tráfico, por correo, por 200 pesos, por aquí, por la tarde*.", "*Para* looks forward; *por* looks back or along the way."], ["Next: *algo, nada, alguien, nadie*."]),
  ],
};

// ---------------------------------------------------------------------------
// U29.L04

const TELLER = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Empleado del Banco Ceiba", es: line }] });

const L04: Lesson = {
  id: "U29.L04",
  slug: "u29-l04",
  title: "Algo, nada, alguien, nadie",
  profile: "GR",
  minutes: "8–10",
  objective: "Use indefinites and the double negative.",
  version: "1",
  after: ["U29.L03"],
  activities: [
    {
      id: "U29.L04.a01",
      kind: "explain",
      step: 1,
      title: "Dos negativos, y está bien",
      concepts: ["G45", "G17", CARD.algo, CARD.nada, CARD.alguien, CARD.nadie, CARD.noPasaNada],
      blocks: [
        { kind: "text", text: "Si la palabra negativa va **después** del verbo, pon *no* antes: *No hay nadie.* Si va **antes**, no hace falta *no*: *Nadie vino.* En español, la doble negación es correcta y normal." },
        {
          kind: "examples",
          items: [
            { es: "algo / nada · alguien / nadie", en: "something / nothing · someone / no one" },
            { es: "algún, alguno, alguna / ningún, ninguno, ninguna", en: "some, any / no, none (*algún, ningún* before a masculine noun)" },
            { es: "siempre / nunca · también / tampoco", en: "always / never · also / neither" },
            { es: "—¿Hay alguien? —No, no hay nadie. · No tengo ninguna cita.", en: "" },
            { es: "—¿Necesita algo más? —No, nada, gracias.", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** when the negative word comes after the verb, Spanish needs *no* before it too: *no hay nadie* (literally «there isn't nobody»), and that's correct. Before the verb, no *no*: *nadie vino*. *Ninguno* is almost always singular. ✗ *No hay alguien*, ✗ *Nadie no vino*, ✗ *ningunos problemas*." },
      ],
    },
    pick("U29.L04.a02", "G45", "*Completa*: *—¿Hay alguien en la ventanilla? —No, no hay ___.*", ["nadie", "alguien", "nada"], 0, "*No hay nadie.*", { wrong: { 1: doubleNeg("After *no*: *nadie*."), 2: { feedback: "*Nada* = nothing; *nadie* = no one.", tag: "nada-nadie" } } }),
    bank("U29.L04.a12", "G45", "Make it negative: *Hay alguien en la puerta.* → *No hay ___ en la puerta.*", ["alguien", "nadie", "nada"], 1, "*alguien* → *nadie*. In Spanish the double negative is right: *No hay nadie*."),
    no("U29.L04.a03", "¿Necesita algo más?", ["No, nada, gracias", "No, no necesito nada", "No, nada más, gracias", "No, gracias, nada más", "No, no necesito nada más"], "*No, nada.*", { wrong: [{ answer: "No, no necesito algo", ...doubleNeg("After *no*: *nada*.") }] }),
    no("U29.L04.a04", "¿Vino alguien?", ["No, no vino nadie", "No, nadie vino", "No, nadie"], "*No vino nadie / nadie vino.*", { wrong: [{ answer: "No, nadie no vino", ...doubleNeg("*Nadie* before the verb: no *no*. *Nadie vino*.") }, { answer: "No, vino nadie", ...doubleNeg("After the verb, *no* first: *no vino nadie*.") }] }),
    no("U29.L04.a05", "¿Tienes alguna cita esta semana?", ["No, no tengo ninguna cita", "No, no tengo ninguna", "No, ninguna"], "*No tengo ninguna.*", { wrong: [{ answer: "No, no tengo ningunas citas", feedback: "*Ninguna*, in the singular.", tag: "ningunos" }] }),
    no("U29.L04.a06", "¿Tiene algún problema?", ["No, no tengo ningún problema", "No, ningún problema", "No, ninguno"], "*Ningún problema.*", { wrong: [{ answer: "No, no tengo ninguno problema", feedback: "Before a masculine noun: *ningún*.", tag: "ningun-apocope" }] }),
    write("U29.L04.a07", "G45", "*Contesta*: «Yo no tengo carro. ¿Y tú?» (me neither)", ["Yo tampoco", "Tampoco", "Yo tampoco tengo carro", "Yo tampoco tengo coche"], "*Yo tampoco.*", { wrong: [{ answer: "Yo también no", feedback: "Me neither: *yo tampoco*.", tag: "tampoco" }] }),
    own(
      "U29.L04.a08",
      "G45",
      "*Escribe* four true sentences about your week with *algo, nada, alguien, nadie, ningún, nunca, tampoco…*",
      "Esta semana no tengo ninguna cita. El martes nadie vino a la junta. Quiero comprar algo para mi sobrina. Nunca voy al banco los lunes.",
      `^${times(3, INDEF)}${NO_NEG_SLIPS}${notCopy("Esta semana no tengo ninguna cita. El martes nadie vino a la junta. Quiero comprar algo para mi sobrina. Nunca voy al banco los lunes.")}${PARA}$`,
      "What counts: three indefinites, with the double negative where it's needed.",
      { long: true },
    ),
    turn("U29.L04.a09", "G45", "*En el banco.* *Contesta*: no one else will use the account.", "No, nadie más. Solo yo.", `^(?=.*${at("(nadie|solo yo|nada m[aá]s)")})${NO_NEG_SLIPS}${PARA}$`, "What counts: *nadie (más)*.", {
      long: true,
      scene: TELLER("Muy bien. ¿Alguien más va a usar la cuenta?"),
      wrong: [{ answer: "No, alguien.", ...doubleNeg("No one: *nadie*.") }],
    }),
    turn("U29.L04.a10", "G45", "*Contesta*: nothing else, thanks.", "No, nada más, gracias.", `^(?=.*${at("nada")})${NO_NEG_SLIPS}${PARA}$`, "What counts: *nada (más)*.", { long: true, scene: TELLER("Listo. Aquí está su tarjeta. ¿Algo más?"), wrong: [{ answer: "No, algo más.", ...doubleNeg("Nothing: *nada más*.") }] }),
    wrapup("U29.L04.a11", ["*No hay nadie, no quiero nada, no tengo ninguna cita*; *nadie vino, nunca llamo*.", "*Algún / ningún* before a masculine noun."], ["Next: *hay que llevar identificación*: requirements."]),
  ],
};

// ---------------------------------------------------------------------------
// U29.L05

const CLERK: Block = {
  kind: "dialogue",
  lines: [{ who: "Transcripción · Empleada de la oficina de la colonia", es: "Para el permiso hay que traer la INE, un comprobante de domicilio de este mes y dos copias de cada uno. Tiene que llenar este formulario y firmarlo. Ah, y hay que pagar en efectivo: aquí no aceptamos tarjeta." }],
};
const GYM: Block = {
  kind: "sign",
  style: "street",
  lines: ["Gimnasio Roble · Inscripción", "INE o pasaporte", "Comprobante de domicilio", "Una foto tamaño infantil", "Pago de $350 (efectivo o tarjeta)"],
  caption: "What you need to join a gym",
};

const L05: Lesson = {
  id: "U29.L05",
  slug: "u29-l05",
  title: "Hay que llevar identificación: requisitos",
  profile: "GR",
  minutes: "8–10",
  objective: "Understand and say requirements with *hay que, tener que* and *deber* + infinitive.",
  version: "1",
  after: ["U29.L04"],
  activities: [
    {
      id: "U29.L05.a01",
      kind: "explain",
      step: 1,
      title: "Hay que, tener que, deber",
      concepts: ["G124", "G23", "G122", CARD.deber, CARD.formulario, CARD.firmar],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Tengo que llevar la INE.", en: "*tener que*: a particular person has to" },
            { es: "Hay que hacer fila. · ¿Qué hay que llevar?", en: "*hay que*: everyone has to (*hay* never changes)" },
            { es: "Debes descansar. · Usted debe llegar temprano.", en: "*deber*: what's right or advisable" },
            { es: "Es necesario… · Favor de…", en: "on notices: just recognise them" },
            { es: "la copia · sacar copias · firmar · llenar un formulario", en: "copy · make copies · sign · fill in a form" },
          ],
        },
        { kind: "note", text: "**In English:** *tener que* = a specific person has to; *hay que* = one has to, for everyone (no person after it); *deber* = should. ✗ *Hay que yo llevo*, ✗ *Hay llevar*. *Debo de ir* is very common in Mexico for «I have to»; the standard is *debo ir*." },
      ],
    },
    pick("U29.L05.a02", "G124", "*Completa*: *Para el trámite ___ traer dos copias.*", ["hay que", "hay", "hay de"], 0, "*Hay que* + infinitive.", { wrong: { 1: hayQue("*Hay que* + infinitive: *hay que traer*."), 2: hayQue("*Hay que traer.*") } }),
    read("U29.L05.a03", "G124", "*Lee* (soon: listen) *y contesta*: what do you have to bring, and how do you pay?", CLERK, ["(ine|id|identif)", "(cash|efectivo)"], "Your ID, a proof of address from this month and two copies of each; pay in cash.", "*Hay que traer la INE, un comprobante de domicilio… hay que pagar en efectivo.*"),
    write("U29.L05.a04", CARD.hacerFila, "*Escribe* in Spanish, as a rule for everyone: «You have to queue.»", ["Hay que hacer fila"], "*Hay que hacer fila.*", { wrong: [{ answer: "Hay hacer fila", ...hayQue("*Hay que* + infinitive.") }, { answer: "Hay que yo hago fila", feedback: "*Hay que* has no person: *hay que hacer fila*.", tag: "hay-que-persona" }] }),
    write("U29.L05.a05", "G124", "*Escribe* in Spanish: «What do you have to bring?» (in general)", ["¿Qué hay que llevar?", "¿Qué hay que traer?"], "*¿Qué hay que llevar?*"),
    write("U29.L05.a06", CARD.formulario, "*Escribe* in Spanish, as a rule: «You have to fill in a form.»", ["Hay que llenar un formulario", "Hay que llenar el formulario", "Hay que llenar una forma"], "*Hay que llenar un formulario.*"),
    write("U29.L05.a07", CARD.deber, "*Escribe* in Spanish, to a friend: «You should rest.»", ["Debes descansar", "Deberías descansar"], "*Debes descansar.*", { accepted: [{ answer: "Debes de descansar", feedback: "Very common in Mexico; the standard form is *debes descansar*.", tag: "debo-de" }] }),
    write("U29.L05.a08", "G23", "*Escribe* in Spanish, to a patient (*usted*): «You have to arrive fifteen minutes early.»", ["Tiene que llegar quince minutos antes", "Tiene que llegar 15 minutos antes", "Debe llegar quince minutos antes", "Debe llegar 15 minutos antes"], "*Tiene que llegar…*", { wrong: [{ answer: "Tienes que llegar quince minutos antes", feedback: "With *usted*: *tiene que*.", tag: "tu-usted" }] }),
    own(
      "U29.L05.a09",
      "G124",
      "*Lee* the gym sign and *escribe* what you have to take to join, with *hay que*.",
      "Hay que llevar la INE y un comprobante de domicilio. También hay que llevar una foto y hay que pagar 350 pesos.",
      `^${times(2, HAY_QUE)}${NO_HAY_SLIPS}${notCopy("Hay que llevar la INE y un comprobante de domicilio. También hay que llevar una foto y hay que pagar 350 pesos.")}${PARA}$`,
      "What counts: two times *hay que* + infinitive.",
      { long: true, scene: GYM },
    ),
    own(
      "U29.L05.a10",
      "G124",
      "*Mensaje* to a friend from abroad: what you have to do to open a bank account in Mexico.",
      "Es fácil. Hay que ir a una sucursal con tu pasaporte y un comprobante de domicilio. Tienes que llenar un formulario y firmarlo. Debes llevar copias, por si acaso.",
      `^(?=(.*?${at(`(hay que|tienes que|tiene que|debes|deber[ií]as) ${W}`)}){2})${NO_HAY_SLIPS}${notCopy("Es fácil. Hay que ir a una sucursal con tu pasaporte y un comprobante de domicilio. Tienes que llenar un formulario y firmarlo. Debes llevar copias, por si acaso.")}${PARA}$`,
      "What counts: two requirements with *hay que, tienes que* or *debes*.",
      { long: true },
    ),
    wrapup("U29.L05.a11", ["*Hay que* (everyone), *tengo que* (me), *debes* (you should).", "*Hay que llevar la INE y dos copias.*"], ["Next: a call to a clinic."]),
  ],
};

// ---------------------------------------------------------------------------
// U29.L06

const CALL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Transcripción · Recepcionista", es: "Clínica Los Fresnos, buenas tardes." },
    { who: "Transcripción · Paciente", es: "Buenas tardes. Quisiera hacer una cita con el doctor Ibarra. Es mi primera vez." },
    { who: "Transcripción · Recepcionista", es: "Con gusto. Tengo el martes a las diez o el jueves por la tarde, a las cuatro y media." },
    { who: "Transcripción · Paciente", es: "El jueves, por favor. En la mañana trabajo." },
    { who: "Transcripción · Recepcionista", es: "Muy bien. ¿Su nombre? … Señor Vega, como es de primera vez, llegue quince minutos antes para llenar su ficha, y traiga sus estudios. Ahí lo esperamos." },
  ],
};

const L06: Lesson = {
  id: "U29.L06",
  slug: "u29-l06",
  title: "Llamar al consultorio",
  profile: "CO",
  minutes: "8–10",
  objective: "Follow a call to make an appointment: the times offered, the one chosen, and what to bring.",
  version: "1",
  after: ["U29.L05"],
  activities: [
    {
      id: "U29.L06.a01",
      kind: "explain",
      step: 1,
      title: "Tres cosas que oír",
      concepts: [CARD.cita, CARD.consultorio],
      blocks: [
        { kind: "text", text: "Lee (pronto: escucha) para saber tres cosas: qué día y hora ofrecen, cuál elige el paciente y qué tiene que llevar." },
        { kind: "examples", items: [{ es: "de primera vez · los estudios · ahí lo esperamos", en: "first visit · test results (Mexico) · we'll see you there" }] },
        { kind: "note", text: "**In English:** read (soon: listen) for three things: the times offered, the one he picks, and what he has to bring. *Los estudios* are medical test results in Mexico." },
      ],
    },
    bank("U29.L06.a09", "basico-salud-cita", "Fill in the appointment card: which day does he choose?", ["el martes a las 10", "el jueves a las 4:30"], 1, "He works in the mornings, so he takes Thursday at 4:30."),
    read("U29.L06.a02", CARD.cita, "*Lee y contesta*: which two times does the receptionist offer?", CALL, ["(tuesday|martes)", "(thursday|jueves)"], "Tuesday at 10, or Thursday at 4:30 in the afternoon.", "*El martes a las diez o el jueves… a las cuatro y media.*"),
    read("U29.L06.a03", CARD.cita, "*Lee y contesta*: which one does he choose, and why?", CALL, ["(thursday|jueves)", "(work|trabaj|morning|manana)"], "Thursday: he works in the mornings.", "*El jueves, por favor. En la mañana trabajo.*"),
    read("U29.L06.a04", "G124", "*Lee y contesta*: what must he do before the appointment?", CALL, ["(early|antes|15|fifteen|quince|results|estudios|tests|form|ficha)"], "Arrive 15 minutes early to fill in his form, and bring his test results.", "*Llegue quince minutos antes… y traiga sus estudios.*"),
    read("U29.L06.a05", "G124", "*Lee y contesta*: why do you think she asks him to come early?", CALL, ["(first|primera|new|form|ficha|register|data|datos)"], "It's his first visit: he has to fill in a patient form.", "*Como es de primera vez… para llenar su ficha.*"),
    dictation("U29.L06.a06", CARD.cita, "On Thursday at half past four.", ["El jueves a las cuatro y media", "El jueves a las 4:30"], "*El jueves a las cuatro y media.*"),
    own(
      "U29.L06.a07",
      CARD.cita,
      "*Agenda*: write Mr Vega's reminder: day, time, where, and what to take.",
      "Jueves, 4:30: cita con el doctor Ibarra en la Clínica Los Fresnos. Llegar a las 4:15. Llevar los estudios.",
      `^(?=.*${at(DAY)})(?=.*(\\d|${TIME}|cuatro))(?=.*(llevar|traer|estudios))${notCopy("Jueves, 4:30: cita con el doctor Ibarra en la Clínica Los Fresnos. Llegar a las 4:15. Llevar los estudios.")}${PARA}$`,
      "What counts: the day, the time and what to take.",
      { long: true },
    ),
    wrapup("U29.L06.a08", ["You followed a call: two options, a choice, and what to bring.", "*De primera vez, los estudios, ahí lo esperamos.*"], ["Next: make, change or cancel your own appointment."]),
  ],
};

// ---------------------------------------------------------------------------
// U29.L07

const DIARY: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Tu agenda", "Lunes: trabajo todo el día", "Martes: libre en la tarde", "Miércoles: trabajo todo el día", "Jueves: libre todo el día"],
  caption: "Your diary for next week",
};
const DESK = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Recepcionista, Clínica Los Fresnos", es: line }] });

const L07: Lesson = {
  id: "U29.L07",
  slug: "u29-l07",
  title: "Pedir, cambiar o cancelar una cita",
  profile: "ES",
  minutes: "12–15",
  objective: "Make, change or cancel an appointment by phone or in writing.",
  version: "1",
  after: ["U29.L06"],
  activities: [
    {
      id: "U29.L07.a01",
      kind: "explain",
      step: 1,
      title: "La cita",
      concepts: ["G44", "G45", "G124", "P07", "P08", CARD.cancelar, CARD.cancelarCita, CARD.citaPelo],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Quisiera hacer una cita para una limpieza.", en: "I'd like to make an appointment for a cleaning (*quisiera*: a set phrase)" },
            { es: "¿Tiene algo para el martes? · Por la tarde, si es posible.", en: "asking for a slot" },
            { es: "¿Me la puede cambiar para el viernes?", en: "*me la*: just recognise it" },
            { es: "Necesito cancelar mi cita del lunes por un problema de trabajo.", en: "*por* = because of" },
            { es: "¿Qué tengo que llevar?", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** with a receptionist, *usted*. Say what the appointment is for (*para*), negotiate day and time, and ask what to bring. If they say *ahorita*, ask for an exact time. Say it aloud too: speaking is practice for now." },
      ],
    },
    build("U29.L07.a02", "G44", "*Ordena* the call.", ["Consultorio dental, buenas tardes.", "Buenas tardes, quisiera hacer una cita para una limpieza.", "¿Para cuándo la quiere?", "Para la próxima semana, por la tarde si es posible."], "Greeting, request, the question, the answer."),
    turn(
      "U29.L07.a03",
      "G44",
      "*La cita.* Your back hurts. Ask for an appointment with a general doctor and say what it's for (*usted*).",
      "Buenas tardes. Quisiera hacer una cita con el médico general, por favor. Es para una revisión: me duele la espalda.",
      `^(?=.*(cita|consulta))(?=.*${at(`(para|por) ${W}`)})${PARA}$`,
      "What counts: *cita* and what it's for (*para…, por…*).",
      { long: true, scene: DESK("Clínica Los Fresnos, buenas tardes.") },
    ),
    turn(
      "U29.L07.a04",
      "G44",
      "Monday doesn't work for you (look at your diary). Say why and ask for another day.",
      "El lunes no puedo por el trabajo. ¿Tiene algo para el martes por la tarde?",
      `^(?=.*${at("(no puedo|no me queda|no me sirve|ocupad[oa]|trabajo)")})(?=.*¿)${PARA}$`,
      "What counts: why not, and a question for another day (*¿Tiene algo para…?*).",
      { long: true, scene: DIARY },
    ),
    turn(
      "U29.L07.a05",
      "G124",
      "She only has Tuesday morning; you can't. Take Thursday, and ask what you have to bring.",
      "El martes en la mañana no puedo. Mejor el jueves a las diez, por favor. ¿Qué tengo que llevar?",
      `^(?=.*${at("(jueves|thursday)")})(?=.*${at("qu[eé] (hay|tengo|debo) que (llevar|traer)|qu[eé] (debo|necesito) (llevar|traer)")})${NO_HAY_SLIPS}${PARA}$`,
      "What counts: Thursday, and *¿Qué tengo que / hay que llevar?*",
      { long: true, scene: DESK("El martes solo tengo por la mañana, a las nueve. Y el jueves, todo el día.") },
    ),
    turn(
      "U29.L07.a06",
      "G44",
      "*Otro día.* Something came up. Cancel your Thursday appointment, give the reason with *por*, and ask for another one.",
      "Buenos días. Necesito cancelar mi cita del jueves por un problema en el trabajo. ¿Tiene algo para la próxima semana?",
      `^(?=.*(cancel|cambi|mover))(?=.*${at(`por ${W}`)})(?=.*¿)${PARA}$`,
      "What counts: *cancelar / cambiar*, a reason with *por*, and a question.",
      { long: true, scene: DESK("Clínica Los Fresnos, buenos días.") },
    ),
    own(
      "U29.L07.a07",
      "G44",
      "*Correo* to a clinic (about 30–50 words) to change an appointment: which one, why, and when you'd like it instead.",
      "Buenos días. Tengo cita con la doctora Ruiz el lunes 12 a las 11, pero ese día tengo que viajar por trabajo. ¿Me la pueden cambiar para el miércoles o el jueves en la tarde? Muchas gracias. Saludos, Kim Lee",
      `^${words(18)}(?=.*${at("(buen[oa]s|hola|estimad[oa]s?)")})(?=.*(cambi|mover|cancel))(?=.*${at(`para (el|la) ${W}`)})${NO_POR_PURPOSE}${notCopy("Buenos días. Tengo cita con la doctora Ruiz el lunes 12 a las 11, pero ese día tengo que viajar por trabajo. ¿Me la pueden cambiar para el miércoles o el jueves en la tarde? Muchas gracias. Saludos, Kim Lee")}${PARA}$`,
      "What counts: a greeting, *cambiar*, and the new day with *para el…*",
      { long: true },
    ),
    wrapup("U29.L07.a08", ["*Quisiera hacer una cita para… ¿Tiene algo para el…? ¿Qué tengo que llevar?*", "*Necesito cancelar mi cita por…*"], ["Next: the Unit 29 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U29.L08

const LIBRARY: Block = {
  kind: "sign",
  style: "street",
  lines: ["Biblioteca Pública Los Pinos · Credencial", "Hay que traer: INE y comprobante de domicilio (original y copia)", "Con la credencial puedes llevarte tres libros por dos semanas.", "Lunes a viernes: 9:00 a 19:00", "Sábados: abrimos hasta las 10:00"],
  caption: "How to get a library card",
};
const DENTIST: Block = {
  kind: "dialogue",
  lines: [{ who: "Transcripción · Mensaje de voz del consultorio dental", es: "Buenas tardes, le hablamos del consultorio de la doctora Paz. Su cita del viernes a las cinco se tiene que cambiar porque la doctora va a estar en un congreso. ¿Nos puede llamar para darle otra fecha? Gracias." }],
};
const BILL: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Recibo de luz · Periodo: enero–febrero", "Total a pagar: $486.00", "Fecha límite de pago: 15 de marzo", "Puede pagar en línea, en el banco o en tiendas de conveniencia."],
  caption: "An electricity bill",
};

const L08: Lesson = {
  id: "U29.L08",
  slug: "u29-l08",
  title: "Comprobación de la Unidad 29",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 29: services, *por / para*, indefinites, requirements and appointments.",
  version: "1",
  after: ["U29.L07"],
  spacedDays: 1,
  activities: [
    {
      id: "U29.L08.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas, sin pistas. Contesta lo que puedas: nada se bloquea, y lo que necesita más práctica vuelve en tus repasos." },
        { kind: "note", text: "**In English:** new situations, no hints. Nothing is locked; anything that needs more practice comes back in your reviews." },
      ],
    },
    read("U29.L08.a02", CARD.identificacion, "*Lee y contesta*: what do you have to bring, and what is the card for?", LIBRARY, ["(ine|id|identif|proof|comprobante|address|domicilio)", "(book|libro|borrow|take)"], "ID and proof of address (original and copy); you can borrow three books for two weeks.", "*Hay que traer: INE y comprobante… puedes llevarte tres libros por dos semanas.*"),
    read("U29.L08.a03", "G44", "*Lee y contesta*: what time does it open on Saturdays?", LIBRARY, ["(10|ten|diez)"], "At 10.", "In central Mexico *abrimos hasta las 10* means «we don't open until 10», so: at 10.", { not: "(until|hasta|close|cierra)" }),
    read("U29.L08.a04", CARD.cita, "*Lee* (soon: listen) *y contesta*: what changes, and why?", DENTIST, ["(friday|viernes|appointment|cita)", "(conference|congreso|congress|away|meeting)"], "Friday's 5 o'clock appointment has to change: the dentist will be at a conference.", "*Su cita del viernes… porque la doctora va a estar en un congreso.*"),
    read("U29.L08.a05", "G124", "*Lee y contesta*: what do you have to do?", DENTIST, ["(call|llam|phone|ring)"], "Call them to get another date.", "*¿Nos puede llamar para darle otra fecha?*"),
    read("U29.L08.a06", CARD.reciboLuz, "*Lee el recibo y contesta*: how much, and by when?", BILL, ["486", "(15|fifteen|march|marzo)"], "$486, by 15 March.", "*Total a pagar: $486.00. Fecha límite: 15 de marzo.*"),
    read("U29.L08.a07", CARD.reciboLuz, "*Lee y contesta*: name two ways to pay.", BILL, ["(online|line|linea|internet|bank|banco|shop|store|tienda)"], "Online, at the bank or in convenience stores.", "*En línea, en el banco o en tiendas de conveniencia.*"),
    gap("U29.L08.a08", "G44", "Necesito una copia ___ el trámite.", ["para"], "Purpose: *para*.", { wrong: [{ answer: "por", ...purpose("What for? *Para el trámite*.") }] }),
    gap("U29.L08.a09", "G44", "No fui al banco ___ la lluvia.", ["por"], "Cause: *por*.", { wrong: [{ answer: "para", ...cause("Why? *Por la lluvia*.") }] }),
    gap("U29.L08.a10", "G44", "Le mando los papeles ___ correo.", ["por"], "Means: *por*.", { wrong: [{ answer: "para", ...cause("How? *Por correo*.") }] }),
    gap("U29.L08.a11", "G44", "La tarea es ___ el lunes.", ["para"], "Deadline: *para*.", { wrong: [{ answer: "por", ...purpose("By when? *Para el lunes*.") }] }),
    gap("U29.L08.a12", "G45", "—¿Hay alguien? —No, no hay ___.", ["nadie"], "*Nadie.*", { wrong: [{ answer: "alguien", ...doubleNeg("After *no*: *nadie*.") }] }),
    gap("U29.L08.a13", "G45", "No tengo ___ problema. (none)", ["ningún"], "*Ningún* before a masculine noun.", { wrong: [{ answer: "ninguno", feedback: "Before a noun: *ningún problema*.", tag: "ningun-apocope" }, { answer: "algún", ...doubleNeg("After *no*: *ningún*.") }] }),
    own(
      "U29.L08.a14",
      "G44",
      "*Contesta* al consultorio dental (about 25–40 words): thank them, suggest another day and time, and ask if you have to bring anything.",
      "Buenas tardes, gracias por avisar. ¿Me pueden dar cita para el lunes o el martes por la tarde? Después de las cuatro, si es posible. ¿Tengo que llevar algo? Saludos.",
      `^${words(15)}(?=.*${at(`para (el|la) ${W}`)})(?=.*${at(`(gracias por|por la tarde|por la ma[ñn]ana|por ${W})`)})${NO_POR_PURPOSE}${NO_NEG_SLIPS}${notCopy("Buenas tardes, gracias por avisar. ¿Me pueden dar cita para el lunes o el martes por la tarde? Después de las cuatro, si es posible. ¿Tengo que llevar algo? Saludos.")}${PARA}$`,
      "What counts: *gracias por…*, a new day with *para el…*, and a question.",
      { long: true, scene: DENTIST },
    ),
    wrapup("U29.L08.a15", ["You used Unit 29 in new situations: services, *por / para*, *nadie, ningún*, *hay que*, and changing an appointment.", "Anything to reinforce comes back in your reviews."], ["Next: Unit 30, *Avisos, mensajes y recados*, and the A2.3 course check."]),
  ],
};

export const UNIT_29: Unit = {
  id: "U29",
  slug: "u29",
  number: 29,
  level: "a2",
  course: "A2.3",
  title: "Citas y trámites",
  english: "Appointments and errands",
  purpose:
    "The doctor, the bank, the electricity bill: the words for errands in Mexico; para and por; algo, nada, nadie and the double negative; hay que llevar…; and making, changing or cancelling an appointment.",
  note: "Clinics, banks and the library are made up; la INE is named only as what an ID is in Mexico. No text gives medical advice. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08],
};
