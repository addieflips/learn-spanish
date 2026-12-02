// Unit 46 — Trámites y consultas (Course B1.3, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §4, Unidad 46 (U46.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// A doctor's consultation (transcript until reviewed audio exists; general,
// made-up content that doesn't replace a doctor, review by a health
// professional pending), reported speech in the present (G66: *dice que está
// cansado / dice que lo llames / pregunta si vas*), an information page about
// a first passport for a child (an example dated December 2026: the lesson
// says requirements change and must be checked on the official page; no fees
// or form numbers are given), and explaining a problem at a counter. Mexican
// usage [V]: *fíjese que*, *la incapacidad* (sick leave), *pregunta que si*
// (accepted with a note), *la papelería*. L05 is the B1.3 course check
// (level-check.ts, B1_3_COURSE_CHECK): comprehension and writing, each
// Logrado at 80 %. B1 language (CB1-3); open writing checked by target
// elements, rubric pending (CB1-9).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { IMPF, PARA, PRET, at } from "./a2";
import { CLITICS, EMOTION, IND_SLIP, INFLUENCE, NO_IND_AFTER, NO_IND_EMO, SUBJ, TRIGGER, VALUE, negCmds, withSubj, wishes } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_46_CONTENT_KEY = "sobremesa-lesson-content-u46";

const CARD = {
  operacion: "medio-salud-y-bienestar-operacion",
  mareo: "medio-salud-y-bienestar-mareo",
  identificacion: "medio-mas-sustantivos-identificacion",
  devolver: "medio-diligencias-quiero-devolver-esto",
  tomeAgua: "frases-avanzado-de-usted-1-es-importante-que-tome-mucha-agua",
  traigaIdentificacion: "frases-avanzado-es-importante-que-es-necesario-que-traiga-una-identifi",
  meDiceQue: "medio-mas-verbos-3-recomendar",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Reporting verbs, with an optional short subject (*dice la abuela que*). */
const SAYS = "(dice|dicen|pide|piden|avisa|avisan|quiere)( (la|el|tu|mi|su) [a-záéíóúñü]+)? que";
/** Indicatives that look like subjunctives to the generic check (*debe, lleva, trae…*). */
const IND_LOOKALIKE = "(debe|debes|deben|lleva|llevas|llevan|trae|traes|traen|paga|pagas|pagan|necesita|necesitas|necesitan|manda|mandas|mandan|toma|tomas)";
/** At least n requests passed on: a reporting verb + a subjunctive, not a frequent indicative (*dice que vengas*, not *dice que vienes*). */
const asks = (n: number, trigger: string) =>
  `(?=(.*?(^|[ ¿¡,])${trigger} ${CLITICS}(?!(${IND_SLIP}|${IND_LOOKALIKE})(?=[ ,.;:!?]|$))${SUBJ}(?=[ ,.;:!?]|$)){${n}})`;
/** *Pide que* + indicative is a slip (*pide que lo llamas*). */
const NO_ASK_IND = `(?!.*${at(`(pide|piden) que ${CLITICS}${IND_SLIP}`)})`;
/** *Usted* only. */
const NO_TU = `(?!.*${at("(te|t[uú]|ti|tus?|puedes|tienes|quieres|podr[ií]as|f[ií]jate)")})`;
/** A polite request with the conditional. */
const POLITE = "(habr[ií]a|podr[ií]a|ser[ií]a posible|le molestar[ií]a|me podr[ií]a|ser[ií]a tan amable)";

const person = (answer: string, fix: string) => ({
  answer,
  feedback: `Who is speaking now? You are, about someone else: change the person, *${fix}*.`,
  tag: "estilo-indirecto-persona",
});
const ask = (answer: string, fix: string) => ({
  answer,
  feedback: `It's a request, so *dice que* + subjunctive: *${fix}*.`,
  tag: "decir-informa-pide",
});
const inform = (answer: string, fix: string) => ({
  answer,
  feedback: `It's information, so *dice que* + indicative: *${fix}*.`,
  tag: "decir-informa-pide",
});

// ---------------------------------------------------------------------------
// U46.L01

const CONSULT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Clínica Los Fresnos · Dra. Medina", es: "Pase, siéntese. ¿Qué le pasa?" },
    { who: "Iván", es: "Tengo tos desde hace una semana, y en la noche me da fiebre. Ayer tuve 38 y medio." },
    { who: "Dra. Medina", es: "¿Le duele el pecho cuando tose? ¿Le falta el aire?" },
    { who: "Iván", es: "Me duele un poco aquí, pero respiro bien. Ah, y estoy muy cansado." },
    { who: "Dra. Medina", es: "A ver, respire hondo… otra vez. Parece una bronquitis, una infección en los bronquios. Por la fiebre, le voy a pedir una radiografía del pecho, para descartar una neumonía." },
    { who: "Iván", es: "¿Es grave?" },
    { who: "Dra. Medina", es: "No se preocupe, lo más probable es que no. Le voy a recetar un jarabe para la tos: tómelo cada ocho horas. Le recomiendo que descanse dos días y que no vaya a trabajar; le doy una incapacidad. Tome mucha agua. Y si la fiebre sigue el viernes, le pido que regrese." },
    { who: "Iván", es: "Muchas gracias, doctora." },
  ],
};
const NOTE = "Iván: tome el jarabe cada ocho horas. Descanse dos días y no vaya a trabajar. Tome mucha agua. Hágase la radiografía del pecho. Si la fiebre sigue el viernes, regrese a la clínica.";
const UD_CMD = "(tome|t[oó]melo|descanse|regrese|vuelva|vaya|venga|beba|haga|h[aá]gase|evite|use|llame|hable|coma|duerma|guarde|qu[eé]dese|t[aá]pese|l[aá]vese|ll[eé]vese|compre|pida|no (se |lo |la )*[a-záéíóúñü]+(e|a))";

const L01: Lesson = {
  id: "U46.L01",
  slug: "u46-l01",
  title: "En el médico",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a doctor's consultation: symptoms, diagnosis and what the patient must do.",
  version: "1",
  after: ["U45.L05"],
  activities: [
    {
      id: "U46.L01.a01",
      kind: "explain",
      step: 1,
      title: "Una consulta",
      concepts: ["G60"],
      blocks: [
        { kind: "text", text: "Antes de leer, piensa qué te preguntaría un médico. Lee una vez para los **síntomas**, y otra para lo que **debe hacer** el paciente." },
        {
          kind: "examples",
          items: [
            { es: "la tos · la fiebre · el pecho", en: "cough · fever · chest" },
            { es: "recetar · el jarabe · cada ocho horas", en: "to prescribe · syrup · every eight hours" },
            { es: "la radiografía · la incapacidad", en: "X-ray · sick leave from a doctor (Mexico) [V]" },
            { es: "Tengo tos desde hace una semana. · Me da fiebre en la noche.", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** *la receta* is both a prescription and a recipe. This consultation is a made-up model with general information: it doesn't replace a doctor. Transcript until the audio is reviewed." },
      ],
    },
    write("U46.L01.a02", "G60", "*Completa la ficha* de Iván: síntoma principal, la ___, desde hace una semana.", ["tos"], "*Tengo tos desde hace una semana.*", { activityType: "GU", placeholder: "una palabra", scene: CONSULT }),
    read("U46.L01.a03", CARD.mareo, "*Lee la consulta y contesta*: ¿qué síntomas tiene Iván?", CONSULT, ["(tos|cough)", "(fiebre|fever|temperatur|38)"], "Tos desde hace una semana, fiebre en la noche, un poco de dolor en el pecho y cansancio.", "*Tengo tos… en la noche me da fiebre… me duele un poco… estoy muy cansado.*"),
    read("U46.L01.a04", "G60", "*Contesta*: ¿qué cree la doctora que tiene?", CONSULT, ["(bronquitis|bronchitis|bronquio|bronchi|infecci|infection)"], "Una bronquitis, una infección en los bronquios.", "*Parece una bronquitis.*"),
    read("U46.L01.a05", CARD.tomeAgua, "*Contesta*: ¿qué tres cosas tiene que hacer Iván?", CONSULT, ["(jarabe|syrup)", "(descans|rest|no vaya|trabaj|work|agua|water|radiograf|x ray|xray|regres|come back)"], "Tomar el jarabe cada ocho horas, descansar dos días sin ir a trabajar y tomar mucha agua.", "*Tómelo cada ocho horas. Le recomiendo que descanse… Tome mucha agua.*"),
    read("U46.L01.a06", "G60", "*¿Por qué* pide la doctora una radiografía?", CONSULT, ["(neumon|pneumon|pulmon|lung|descartar|rule out|make sure|segur|grave|serious|fiebre|fever)"], "Por la fiebre, para descartar una neumonía.", "*Por la fiebre… para descartar una neumonía.*"),
    read("U46.L01.a07", "G60", "*Contesta*: ¿para qué le da una incapacidad?", CONSULT, ["(trabaj|work|job|descans|rest|permis|leave|sick note|days off|justific|faltar|miss)"], "Para que no vaya a trabajar dos días y pueda descansar.", "*La incapacidad* [V]: a doctor's note for sick leave."),
    pick("U46.L01.a08", "G60", "Iván le dice a su jefe: «La doctora me dio una receta.» Quiere decir…", ["She gave me a prescription.", "She gave me a recipe."], 0, "At the doctor's, *receta* = prescription (*recetar* = to prescribe)."),
    own(
      "U46.L01.a09",
      "G60",
      "*Escribe* una nota con las indicaciones para Iván (*usted*): al menos tres.",
      NOTE,
      `^(?=(.*?${at(UD_CMD)}){3})(?=.*(jarabe|syrup))${NO_TU}(?!.*${at("(toma|descansa|regresa|tomes|vayas|descanses)")})${notCopy(NOTE)}${PARA}$`,
      "What counts: three instructions with *usted* (*tome…, descanse…, no vaya…*), including the syrup.",
      { long: true },
    ),
    wrapup(
      "U46.L01.a10",
      ["You separated symptoms, diagnosis and instructions.", "*Tengo tos desde hace…, me da fiebre, me duele…*"],
      ["Next: passing on what someone says, *dice que…*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U46.L02

const GRANDMA: Block = {
  kind: "dialogue",
  lines: [{ who: "Por teléfono · la abuela", es: "Mija, dile a Mau que venga el domingo a comer, que le voy a hacer mole. Y pregúntale si ya encontró trabajo, que me tiene con pendiente." }],
};
const TO_MAU = "Mau, dice la abuela que vengas el domingo a comer, que te va a hacer mole. También pregunta si ya encontraste trabajo: está preocupada.";

const L02: Lesson = {
  id: "U46.L02",
  slug: "u46-l02",
  title: "Dice que…",
  profile: "GR",
  minutes: "9–11",
  objective: "Pass on what someone says (information) and what they ask for (a request), in the present.",
  version: "1",
  after: ["U46.L01"],
  activities: [
    {
      id: "U46.L02.a01",
      kind: "explain",
      step: 2,
      title: "Repetir lo que dice otro",
      concepts: ["G66"],
      blocks: [
        { kind: "text", text: "Información: *dice que* + indicativo, **cambiando las personas**: «Estoy cansado» → *Dice que **está** cansado.* Petición: *dice que* + subjuntivo: «Llámame» → *Dice que **lo llames**.* Preguntas: *pregunta si…* (sí/no) o *pregunta dónde / qué / cuándo…*" },
        {
          kind: "examples",
          items: [
            { es: "La doctora dice que es una infección y que tome el jarabe.", en: "information + request" },
            { es: "Tu mamá pregunta si vas a venir a comer.", en: "*pregunta que si…* is common in speech [V]" },
            { es: "Don Beto dice que le dejes las llaves en la portería.", en: "" },
            { es: "Hana pregunta dónde queda el banco.", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** like reported speech, but in the present: change *I → he/she*, *my → his/her (su)*, and sometimes *venir → ir*. A request becomes *que* + subjunctive." },
      ],
    },
    write("U46.L02.a02", "G66", "«Estoy cansado», dice Toño. → «Toño dice que ___ cansado.»", ["está"], "Toño is *él*: *está*.", { activityType: "GU", placeholder: "el verbo", wrong: [person("estoy", "dice que está")] }),
    write("U46.L02.a03", "G66", "«Llámame», dice Fer. → «Fer dice que la ___.» (tú)", ["llames"], "A request: *que la llames*.", { activityType: "GU", placeholder: "el verbo", wrong: [ask("llamas", "dice que la llames")] }),
    write("U46.L02.a04", "G66", "«¿Vienes a comer?», pregunta tu mamá. → «Tu mamá pregunta ___ vas a venir a comer.»", ["si"], "A yes/no question: *pregunta si…*", {
      placeholder: "una palabra",
      accepted: [{ answer: "que si", feedback: "Very common in speech in Mexico [V]. In writing: *pregunta si*." }],
      wrong: [{ answer: "que", feedback: "A yes/no question is reported with *si*: *pregunta si vas*.", tag: "pregunta-si" }],
    }),
    write("U46.L02.a05", "G66", "«¿Dónde queda el banco?», pregunta Hana. → «Hana pregunta ___ queda el banco.»", ["dónde"], "Keep the question word: *pregunta dónde…*", { placeholder: "una palabra", wrong: [{ answer: "si", feedback: "It's a *where* question: *pregunta dónde queda*.", tag: "pregunta-si" }] }),
    pick("U46.L02.a06", "G66", "«Don Beto dice que le dejes las llaves.» ¿Información o petición?", ["A request: he wants you to leave them.", "Information: you already left them."], 0, "*Que le dejes* (subjunctive): he's asking.", {
      wrong: { 1: { feedback: "*Dejes* is subjunctive: it's a request. «You left them» would be *que le dejaste*.", tag: "decir-informa-pide" } },
    }),
    write("U46.L02.a07", "G66", "«Mi hijo tiene fiebre», dice Raúl. → «Raúl dice que ___ hijo tiene fiebre.»", ["su"], "*Mi* (Raúl's) → *su*.", { placeholder: "una palabra", wrong: [person("mi", "dice que su hijo…")] }),
    write("U46.L02.a08", "G66", "«Traigan sus documentos», nos dice la secretaria. → «La secretaria dice que ___ nuestros documentos.»", ["traigamos"], "A request to *us*: *que traigamos*.", {
      placeholder: "el verbo",
      wrong: [person("traigan", "dice que traigamos"), ask("traemos", "dice que traigamos")],
    }),
    write("U46.L02.a09", "G66", "«Ya llegué», dice Iván. → «Iván dice que ya ___.»", ["llegó"], "*Llegué* (yo, Iván) → *llegó* (él).", { placeholder: "el verbo", wrong: [person("llegué", "dice que ya llegó")] }),
    write("U46.L02.a10", "G66", "«Voy a llegar tarde», dice Lucía. → «Lucía dice que ___ a llegar tarde.»", ["va"], "Information: indicative, *va*.", { placeholder: "el verbo", wrong: [person("voy", "dice que va"), inform("vaya", "dice que va")] }),
    turn(
      "U46.L02.a11",
      "G66",
      "La abuela no usa el celular. *Escríbele a Mau* lo que dice y lo que pregunta.",
      TO_MAU,
      `^${asks(1, SAYS)}(?=.*${at("pregunta (que )?si")})${NO_ASK_IND}(?!.*${at("(me|le) voy a hacer")})${notCopy(TO_MAU)}${PARA}$`,
      "What counts: the request with *dice que* + subjunctive (*que vengas*), and the question with *pregunta si…*, with the people changed.",
      { long: true, scene: GRANDMA },
    ),
    wrapup(
      "U46.L02.a12",
      ["*Dice que está* (information) · *dice que lo llames* (request) · *pregunta si…*", "Change the people: *mi → su, yo → él*."],
      ["Next: an information page from a government office."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U46.L03

const PASSPORT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Página informativa (ejemplo, diciembre de 2026) · Pasaporte por primera vez para menores de edad", es: "Importante: los requisitos pueden cambiar. Antes de su cita, verifique siempre la información vigente en la página oficial." },
    { who: "1. La cita", es: "El trámite se hace solo con cita previa. Sin cita no se le atenderá. Llegue quince minutos antes: si llega tarde, deberá sacar una nueva cita." },
    { who: "2. Documentos del menor", es: "Deberá presentar el acta de nacimiento del menor, original y copia, y una identificación con foto si tiene (por ejemplo, la credencial de la escuela)." },
    { who: "3. Documentos de los padres", es: "Los dos padres deben acompañar al menor y presentar una identificación oficial vigente, original y copia, como la credencial para votar (INE) o el pasaporte. En caso de que uno de los padres no pueda asistir, consulte en la página oficial qué documento se necesita." },
    { who: "4. El pago", es: "El pago se hace antes de la cita, en el banco o en línea. Presente el comprobante de pago original el día de su cita. En la oficina no se reciben pagos." },
    { who: "5. El día de la cita", es: "Pase a la ventanilla con todos sus documentos. Ahí se toman la foto y las huellas del menor. La foto se toma en la oficina: no necesita traer fotos." },
  ],
};
const TO_FRIEND = "Oye, Vero, ya leí la página. Dice que lleves el acta de nacimiento de Sofi, original y copia, y su credencial de la escuela. Tú y tu esposo tienen que ir con su INE. Y pide que paguen antes en el banco y que lleven el comprobante.";

const L03: Lesson = {
  id: "U46.L03",
  slug: "u46-l03",
  title: "La oficina de gobierno",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand the requirements and steps of an official procedure.",
  version: "1",
  after: ["U46.L02"],
  activities: [
    {
      id: "U46.L03.a01",
      kind: "explain",
      step: 1,
      title: "Un trámite",
      concepts: ["G66"],
      blocks: [
        { kind: "text", text: "Haz una lista: **qué documentos, dónde, cuándo, cuánto cuesta, qué pasa si falta algo.** Hana acompaña a su amiga Vero, que va a tramitar el primer pasaporte de su hija." },
        {
          kind: "examples",
          items: [
            { es: "el acta de nacimiento · el menor de edad", en: "birth certificate · minor" },
            { es: "vigente · original y copia", en: "valid (not expired) · original and a copy" },
            { es: "la cita previa · la ventanilla · tramitar", en: "appointment · counter window · to apply for" },
            { es: "el comprobante de pago · deberá presentar · en caso de que…", en: "proof of payment · you must show · if…" },
          ],
        },
        { kind: "note", text: "**In English:** this page is an example written for the lesson. Real requirements change: always check the official page before an appointment." },
      ],
    },
    write("U46.L03.a02", CARD.identificacion, "*Completa la lista* de Vero: el ___ de nacimiento de Sofi, original y copia.", ["acta"], "*El acta de nacimiento* (*el* before stressed *a*, but it's feminine: *el acta vigente*).", { activityType: "GU", placeholder: "una palabra", scene: PASSPORT }),
    read("U46.L03.a03", "G66", "*Lee la página y contesta*: ¿qué tiene que hacer Vero antes de ir a la oficina?", PASSPORT, ["(cita|appointment|pag|pay)"], "Sacar una cita previa y pagar en el banco o en línea.", "*Solo con cita previa… El pago se hace antes de la cita.*"),
    read("U46.L03.a04", CARD.identificacion, "*Contesta*: ¿qué tienen que llevar los papás?", PASSPORT, ["(identific|ine|credencial|pasaporte|passport|card|license)"], "Una identificación oficial vigente, original y copia.", "*Una identificación oficial vigente, original y copia.*"),
    read("U46.L03.a05", "G66", "*Contesta*: ¿qué pasa si llegan tarde?", PASSPORT, ["(nueva cita|new appointment|otra cita|another appointment|again|otra vez|perd|lose|lost|no (la|les) atiend)"], "Tienen que sacar una nueva cita.", "*Si llega tarde, deberá sacar una nueva cita.*"),
    read("U46.L03.a06", "G66", "*Contesta*: ¿tienen que llevar fotos de Sofi? ¿Por qué?", PASSPORT, ["(oficina|office|ahi|there|toman|take)"], "No: la foto se toma en la oficina.", "*La foto se toma en la oficina: no necesita traer fotos.*"),
    read("U46.L03.a07", "G66", "*¿Qué pasa* si el esposo de Vero no puede ir a la cita?", PASSPORT, ["(document|permiso|permission|autoriz|consult|pagina|page|check|revis|verific|form)"], "Tienen que consultar en la página oficial qué documento necesitan, porque normalmente van los dos.", "*En caso de que uno de los padres no pueda asistir, consulte…*"),
    own(
      "U46.L03.a08",
      "G66",
      "*Escríbele a Vero* lo que dice la página que lleve y haga.",
      TO_FRIEND,
      `^(?=.*${at("(dice|dicen|pide|piden)")})${asks(1, `(${SAYS}|dice la p[aá]gina que|y que)`)}(?=.*(acta|birth))${NO_ASK_IND}${notCopy(TO_FRIEND)}${PARA}$`,
      "What counts: what the page asks with *dice que* + subjunctive (*dice que lleves…*), including the birth certificate.",
      { long: true },
    ),
    wrapup(
      "U46.L03.a09",
      ["You made a list: documents, payment, the appointment and what happens if something's missing.", "Requirements change: check the official page."],
      ["Next: explaining a problem at the counter."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U46.L04

const CLERK = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Ventanilla 4 · Sr. Olvera", es }] });
const EXPLAIN = "Buenos días. Fíjese que tengo cita para el pasaporte de mi hija, pero se me olvidó la copia del acta. Traigo el original.";
const REQUEST = "Entiendo, señor. ¿Habría alguna forma de sacarla aquí? ¿O me podría dar unos minutos para ir a sacarla?";
const CONFIRM = "Ah, perfecto, muchas gracias. Entonces, ¿me dice que regrese con la copia y con otra foto antes de las once? ¿Me podría decir dónde toman fotos con fondo blanco?";
const STORY =
  "¡Ya quedó el pasaporte de Sofi! Llegamos temprano, pero cuando estábamos en la ventanilla vi que se me había olvidado la copia del acta. El señor era muy serio, así que le pregunté con mucha cortesía si había alguna forma de resolverlo. Me dijo que había una papelería enfrente. Cuando regresé, me dijo que la foto de la escuela no servía, porque tenía fondo azul. Fuimos corriendo a un estudio de fotos que estaba en la esquina, y a las once menos cinco ya estábamos otra vez en la ventanilla. ¡Qué nervios!";

const L04: Lesson = {
  id: "U46.L04",
  slug: "u46-l04",
  title: "Explicar el problema",
  profile: "ES",
  minutes: "12–15",
  objective: "Explain a problem at a counter, ask politely for another way, and confirm what you have to do.",
  version: "1",
  after: ["U46.L03"],
  activities: [
    {
      id: "U46.L04.a01",
      kind: "explain",
      step: 5,
      title: "En la ventanilla",
      concepts: ["G66", "G56", "G69"],
      blocks: [
        { kind: "text", text: "**1)** Saluda y explica con contexto (*Fíjese que…* [V], *Vengo a…, pero…, se me olvidó…*). **2)** Escucha la regla. **3)** Pide otra opción (*¿Habría alguna forma de…? ¿Me podría…?*). **4)** Confirma (*Entonces, ¿me dice que traiga…?*). **5)** Agradece." },
        {
          kind: "examples",
          items: [
            { es: "Fíjese que se me olvidó la copia del acta.", en: "*fíjese que* = you see, … (Mexico, polite) [V]" },
            { es: "Entiendo, pero ¿habría alguna forma de sacarla aquí?", en: "" },
            { es: "Entonces, ¿me dice que regrese antes de las once?", en: "confirming with *me dice que* + subjunctive" },
          ],
        },
        { kind: "note", text: "**In English:** stay calm (*entiendo, pero…*), keep *usted* all the way through, and always confirm what you have to do." },
      ],
    },
    build(
      "U46.L04.a02",
      "G66",
      "*Ordena* el diálogo.",
      ["Buenos días. Fíjese que se me olvidó la copia del acta.", "Sin copia no puedo recibir su trámite.", "Entiendo. ¿Habría alguna forma de sacarla aquí?", "Hay una papelería enfrente.", "Entonces, ¿me dice que regrese antes de las once?", "Sí, aquí la espero."],
      "Explain, hear the rule, ask for another way, get the answer, confirm.",
    ),
    turn(
      "U46.L04.a03",
      "G69",
      "Llegas a la ventanilla sin la copia del acta. *Explica* el problema (*usted*).",
      EXPLAIN,
      `^(?=.*(f[ií]jese que|se me olvid[oó]|se me qued[oó]|no traigo|vengo a|vengo por))${NO_TU}${notCopy(EXPLAIN)}${PARA}$`,
      "What counts: the problem with context (*fíjese que…, se me olvidó…*), with *usted*.",
      { long: true, scene: CLERK("Buenos días. ¿En qué le puedo ayudar?") },
    ),
    turn(
      "U46.L04.a04",
      "G56",
      "El empleado dice que no se puede. *Pide* otra opción con cortesía.",
      REQUEST,
      `^(?=.*${at(POLITE)})(?!.*${at("(necesito que|quiero que|exijo)")})${NO_TU}${notCopy(REQUEST)}${PARA}$`,
      "What counts: a polite request with the conditional (*¿habría alguna forma de…?, ¿me podría…?*), never *necesito que me atienda*.",
      { long: true, scene: CLERK("Lo siento, sin la copia no puedo recibir su trámite.") },
    ),
    turn(
      "U46.L04.a05",
      "G66",
      "Aparece otro problema. *Confirma* lo que tienes que hacer y pide algo más con cortesía.",
      CONFIRM,
      `^(?=.*${at(`me dice que ${CLITICS}${SUBJ}`)})(?=.*\\?)(?=.*${at(POLITE)})${NO_TU}${notCopy(CONFIRM)}${PARA}$`,
      "What counts: a confirmation with *¿me dice que* + subjunctive (*¿me dice que regrese…?*) and another polite request with the conditional.",
      { long: true, scene: CLERK("Hay una papelería enfrente. Si regresa antes de las once, la atiendo. Ah, pero la foto de la niña no sirve: tiene que ser con fondo blanco.") },
    ),
    own(
      "U46.L04.a06",
      "G69",
      "*Cuéntale* a una amiga por mensaje cómo resolviste todo (80–120 palabras), con pretérito e imperfecto.",
      STORY,
      `^${words(65)}(?=.*${at(PRET)})(?=.*${at(IMPF)})${notCopy(STORY)}${PARA}$`,
      "What counts: at least 65 words, what happened (preterite) and the background (imperfect).",
      { long: true },
    ),
    wrapup(
      "U46.L04.a07",
      ["You explained the problem, asked politely twice and confirmed with *¿me dice que…?*", "Try it out loud too: speaking is practice for now."],
      ["Next: the B1.3 course check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U46.L05 — B1.3 course check

const PHARMACY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Farmacia · Cliente", es: "Buenas tardes. ¿Tiene algo para la garganta? Me duele mucho desde ayer y casi no puedo tragar." },
    { who: "Farmacéutica", es: "¿Tiene fiebre?" },
    { who: "Cliente", es: "Poquita, en la noche." },
    { who: "Farmacéutica", es: "Le doy estas pastillas para el dolor: tome una cada seis horas, después de comer. No tome nada frío. Si la fiebre sube o el dolor sigue en tres días, es importante que vaya al médico, porque puede ser una infección, y para eso necesita receta." },
    { who: "Cliente", es: "Muy bien. ¿Cuánto es?" },
    { who: "Farmacéutica", es: "Son ochenta y cinco pesos. Que se mejore." },
  ],
};
const HOSTEL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Hostal La Jacaranda · Reglas", es: "El check-in es de 2 de la tarde a 10 de la noche; si llegan más tarde, avísennos por mensaje. No se permite fumar en los cuartos ni en la terraza." },
    { who: "Cocina", es: "La cocina es de todos: laven sus trastes y no dejen comida fuera del refri." },
    { who: "Sus cosas", es: "Es importante que guarden sus cosas de valor en los lockers. El candado se lo prestamos en recepción." },
    { who: "Descanso", es: "Silencio después de las once. El desayuno (café, fruta y pan) es de 8 a 10 y está incluido." },
  ],
};
const FRIENDS_CHAT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Platícame · Los de la prepa · Beto", es: "¡Chicos! Me caso en marzo. Ya les mandaré la invitación." },
    { who: "Ana", es: "Yo no tan buenas noticias: me robaron la bici afuera del trabajo." },
    { who: "Toño", es: "Y yo por fin terminé la tesis. ¡Me titulo el viernes!" },
  ],
};
const CHAT_REPLY = "¡Beto, felicidades! Me encanta que te cases. Ana, qué coraje, siento mucho que te hayan robado la bici. Ojalá que la encuentres. ¡Toño, qué orgullo! Me alegra que por fin termines.";
const WATER: Block = {
  kind: "dialogue",
  lines: [{ who: "Oficina de agua · Aviso para doña Chayo (ella no ve bien y te pide que se lo leas)", es: "Su cuenta tiene un adeudo de dos meses. Traiga su comprobante de pago de octubre antes del viernes. Si no, se suspenderá el servicio." }],
};
const TO_CHAYO = "Doña Chayo, dice la oficina del agua que tiene un adeudo de dos meses, y que lleve el comprobante de pago de octubre antes del viernes; si no, le van a cortar el agua.";
const WELCOME_MSG =
  "¡Qué gusto que por fin vengas, Iván! Espero que el viaje sea tranquilo. Te recomiendo que traigas ropa ligera, porque en mayo hace mucho calor, y es importante que tomes mucha agua. Cuando llegues a la central, no tomes un taxi en la calle: pídelo en la caseta, que es más seguro. No te preocupes por la comida: yo te llevo a los mejores tacos. Y si te pierdes, llámame y voy por ti. Una cosa más: no cambies dinero en la central, mejor cámbialo en el banco. Ojalá que te guste mucho la ciudad.";

const L05: Lesson = {
  id: "U46.L05",
  slug: "u46-l05",
  title: "Comprobación del curso B1.3",
  profile: "CP",
  minutes: "25–30",
  objective: "Show what you can do at the end of course B1.3: understand practical texts and use the B1 subjunctive in real situations.",
  version: "1",
  after: ["U46.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U46.L05.a01",
      kind: "explain",
      step: 1,
      title: "Lo que puedes hacer al terminar B1.3",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación tiene dos partes: **comprensión** (una consulta en la farmacia, en transcripción, y las reglas de un hostal) y **expresión** (formas mezcladas, un chat con noticias, un aviso para una vecina y un mensaje para un amigo que llega). Puedes hacer una hoy y otra después: tu avance se guarda." },
        { kind: "note", text: "**In English:** two parts, comprehension and writing, each reported «Logrado / Todavía no» at 80 %, never one score. Nothing is locked. Listening and speaking join the check later." },
      ],
    },
    read("U46.L05.a02", "G60", "*Parte 1.* Lee la consulta y contesta: ¿qué le pasa al cliente?", PHARMACY, ["(garganta|throat)"], "Le duele mucho la garganta y tiene un poco de fiebre.", "*Me duele mucho desde ayer y casi no puedo tragar.*"),
    read("U46.L05.a03", "G60", "*Contesta*: ¿cada cuánto tiene que tomar las pastillas?", PHARMACY, ["(6|seis|six)"], "Una cada seis horas, después de comer.", "*Tome una cada seis horas.*"),
    read("U46.L05.a04", "G60", "*Contesta*: ¿cuándo tiene que ir al médico?", PHARMACY, ["(fiebre|fever|dolor|pain|3|tres|three)"], "Si la fiebre sube o el dolor sigue en tres días.", "*Si la fiebre sube o el dolor sigue en tres días…*"),
    read("U46.L05.a05", "G60", "*¿Por qué crees que* la farmacéutica no le da un antibiótico?", PHARMACY, ["(receta|prescription|medic|doctor)"], "Porque para eso necesita receta del médico.", "*Para eso necesita receta.*"),
    read("U46.L05.a06", "G62", "*Lee las reglas del hostal*: ¿qué hay que hacer si llegan después de las diez?", HOSTEL, ["(avis|mensaje|message|text|tell|let)"], "Avisar por mensaje.", "*Si llegan más tarde, avísennos por mensaje.*"),
    read("U46.L05.a07", "G62", "*Contesta*: ¿qué hay que hacer en la cocina?", HOSTEL, ["(lav|wash|clean|limpi|trastes|dishes|comida|food|refri|fridge)"], "Lavar los trastes y no dejar comida fuera del refri.", "*Laven sus trastes y no dejen comida fuera del refri.*"),
    read("U46.L05.a08", "G63", "*Contesta*: ¿cómo consiguen un candado?", HOSTEL, ["(recepci|reception|prest|lend|borrow|front desk|desk)"], "Se lo prestan en recepción.", "*El candado se lo prestamos en recepción.*"),
    write("U46.L05.a09", "G59", "*Parte 2.* *Completa*: «Ojalá que no ___ (haber) tráfico.»", ["haya"], "*Ojalá que* + subjunctive.", { placeholder: "el verbo", wrong: [{ answer: "hay", feedback: "*Ojalá* takes the subjunctive: *haya*.", tag: "ojala-indicativo" }] }),
    write("U46.L05.a10", "G60", "*Completa*: «Te recomiendo que ___ (llevar) suéter.»", ["lleves"], "Influence: subjunctive.", { placeholder: "el verbo", wrong: [{ answer: "llevas", feedback: "Advice to someone else: *lleves*.", tag: "influencia-indicativo" }] }),
    write("U46.L05.a11", "G61", "*Completa*: «Me alegra que ___ (venir, ustedes).»", ["vengan"], "Emotion about others: subjunctive.", { placeholder: "el verbo", wrong: [{ answer: "vienen", feedback: "*Me alegra que* + another person: *vengan*.", tag: "emocion-indicativo" }] }),
    write("U46.L05.a12", "G66", "*Completa*: «Hana dice que ya ___ (llegar, ella) a la casa.» (informa)", ["llegó"], "Information: indicative.", { placeholder: "el verbo", wrong: [inform("llegue", "dice que ya llegó")] }),
    turn(
      "U46.L05.a13",
      "G61",
      "*Reacciona* en el chat a las tres noticias.",
      CHAT_REPLY,
      `^(?=.*(felicidades|qu[eé] (bueno|padre|gusto|emoci[oó]n|orgullo)|me alegra|me da (mucho )?gusto|me encanta))(?=.*(qu[eé] (pena|l[aá]stima|coraje|mal)|siento mucho|lo siento|me da (mucho )?coraje|ojal[aá]))${withSubj(2, `(${EMOTION}|${TRIGGER})`)}${NO_IND_EMO}${NO_IND_AFTER}${notCopy(CHAT_REPLY)}${PARA}$`,
      "What counts: joy for the good news, sympathy for Ana, and two subjunctives (*me encanta que te cases, ojalá que la encuentres*).",
      { long: true, scene: FRIENDS_CHAT },
    ),
    own(
      "U46.L05.a14",
      "G66",
      "*Dile* a doña Chayo (*usted*) lo que dice el aviso: la información y lo que le piden.",
      TO_CHAYO,
      `^(?=.*${at("(dice|dicen)")})${asks(1, `(${SAYS}|dice la oficina( del agua)? que|dicen en la oficina que|y que)`)}(?=.*(adeudo|debe|deuda|no ha pagado|dos meses))${NO_ASK_IND}${NO_TU}${notCopy(TO_CHAYO)}${PARA}$`,
      "What counts: the information (*dice que tiene un adeudo…*) and the request with *dice que* + subjunctive (*que lleve el comprobante*), with *usted*.",
      { long: true, scene: WATER },
    ),
    own(
      "U46.L05.a15",
      "G60",
      "Un amigo llega a tu ciudad. *Escríbele* (100–140 palabras): deseos, recomendaciones y lo que no debe hacer, con pronombres.",
      WELCOME_MSG,
      `^${words(85)}${wishes(3)}${withSubj(1, `(${INFLUENCE}|${VALUE})`)}(?=.*${at("(ojal[aá]|espero que|que te (vaya|guste|la pases))")})${negCmds(2)}(?=.*${at(`no ((te|se|me|le|les|lo|la|los|las|nos) )+${SUBJ}`)})${NO_IND_AFTER}${notCopy(WELCOME_MSG)}${PARA}$`,
      "What counts: at least 85 words; a wish (*ojalá que…*), a recommendation (*te recomiendo que…*), two negative commands, one with a pronoun (*no te preocupes*), and three subjunctives in all.",
      { long: true },
    ),
    wrapup(
      "U46.L05.a16",
      ["Course B1.3 check done: you see a result for each part.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 47, the B1 level check."],
    ),
  ],
};

export const UNIT_46: Unit = {
  id: "U46",
  slug: "u46",
  number: 46,
  level: "b1",
  course: "B1.3",
  title: "Trámites y consultas",
  english: "Appointments and paperwork",
  purpose:
    "A doctor's consultation (symptoms, diagnosis, instructions), passing on what someone says or asks (dice que está, dice que lo llames, pregunta si…), an information page for a first passport, and explaining a problem politely at a counter. Ends with the B1.3 course check.",
  note: "Fíjese que, la incapacidad (sick leave) and pregunta que si are Mexican and taught. The consultation and the passport page are made-up examples: they don't replace a doctor, and real requirements must be checked on the official page. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
