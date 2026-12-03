// Unit 61 — Estimado señor (Course B2.3, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §4, Unidad 61 (U61.L01–L06).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The Mexican formal email (P15): subject, greeting with a colon, reason,
// body, closing; register (*pedir → solicitar, arreglar → resolver*) and
// titles (*licenciado/a* [V]). Accent marks and punctuation of a formal text
// count here (F39, F40, M5). Complaints and negotiation (P13): firm but
// polite, with data, a concrete request and a deadline. The shop, the
// airline and the gym are invented; Profeco is named only as the consumer
// office one can turn to, with no invented procedures or legal deadlines.
import { pick } from "../build";
import type { Block, Lesson, Unit, TypeActivity } from "../types";
import { build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, PRET, at, dictation, strictAccents } from "./a2";
import { CALM, CLOSE, DEADLINE, FORMAL_EMAIL as FORMAL, GREET, MOTIVE, NO_GREET_COMMA, NO_TU, POLITE, PARA_QUE, RUBRIC_NOTE, subjAfter } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_61_CONTENT_KEY = "sobremesa-lesson-content-u61";

// ---------------------------------------------------------------------------
// Pattern snippets and feedback


const mixed = (answer: string) => ({ answer, feedback: "Formal email, so *usted* all the way through.", tag: "registro-mezclado" });
const greetComma = (feedback = "After the greeting of a formal email, a colon: *Estimada licenciada Ortega:*") => ({ feedback, tag: "saludo-coma" });

/** A correction where accent marks, capitals and punctuation count; with or without the final full stop. */
function fix(id: string, concept: string, prompt: string, answers: string[], explanation: string, wrong: { answer: string; feedback: string; tag: string }[]): TypeActivity {
  const withStop = answers.flatMap((a) => [a, `${a}.`]);
  return write(id, concept, prompt, withStop, explanation, {
    caseSensitive: true,
    keepPunctuation: true,
    long: true,
    placeholder: "el texto corregido",
    wrong: wrong.flatMap((w) => [w, { ...w, answer: `${w.answer}.` }]),
  });
}

// ---------------------------------------------------------------------------
// U61.L01

const THREE_SITUATIONS =
  "Estimado ingeniero Salas: Le escribo para confirmar la reunión del jueves. Quedo atenta a su respuesta. / A quien corresponda: Me dirijo a ustedes para solicitar una factura. Agradezco de antemano su atención. / Estimada maestra Ruiz: Le escribo para avisarle que mi hijo faltará el lunes. Saludos cordiales.";
const COURSE_EMAIL =
  "Asunto: Información sobre el curso de fotografía. Estimada coordinadora: Le escribo para solicitar información sobre el curso de fotografía de los sábados. Me gustaría saber cuál es el horario, cuánto cuesta y si es necesario tener una cámara profesional. También le agradecería que me indicara cómo puedo inscribirme y si hay lugares disponibles para el próximo mes. Trabajo entre semana, así que solo podría asistir los sábados por la mañana o en línea. Quedo atenta a su respuesta. Saludos cordiales, Hana Sato.";

const L01: Lesson = {
  id: "U61.L01",
  slug: "u61-l01",
  title: "Fórmulas del correo formal",
  profile: "PE",
  minutes: "9–11",
  objective: "Use the structure and formulas of a formal email.",
  version: "1",
  after: ["U60.L05"],
  activities: [
    {
      id: "U61.L01.a01",
      kind: "explain",
      step: 2,
      title: "Cinco partes",
      concepts: ["P15"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Asunto: Solicitud de vacaciones", en: "a clear subject" },
            { es: "Estimada licenciada Ortega: · A quien corresponda:", en: "greeting, with a colon" },
            { es: "Le escribo para… · Me dirijo a usted con el fin de…", en: "the reason" },
            { es: "Le agradecería que me confirmara… · Le solicito que…", en: "the request: conditional, or + subjunctive" },
            { es: "Quedo atenta a su respuesta. Saludos cordiales, · Atentamente,", en: "closing" },
          ],
        },
        { kind: "text", text: "Registro formal: *pedir → solicitar, decir → informar, mandar → enviar, arreglar → resolver, ¿me puede…? → le agradecería que…* Siempre *usted*; nunca *querido* ni *¿me puedes…?*. En México los títulos son muy comunes: *licenciado/a, ingeniero/a, doctor/a*." },
        { kind: "note", text: "**In English:** a Spanish formal email opens with a colon after the greeting, not a comma. *Adjuntar* = to attach; *de antemano* = in advance." },
      ],
    },
    build("U61.L01.a02", "P15", "*Ordena* el correo.", ["Asunto: Solicitud de día de vacaciones", "Estimada licenciada Ortega:", "Le escribo para solicitarle un día de vacaciones el viernes 12.", "Le agradecería que me confirmara si es posible.", "Quedo atenta a su respuesta. Saludos cordiales,", "Lucía Hernández"], "Subject, greeting, reason, request, closing, name."),
    pick("U61.L01.a03", "P15", "Le escribes a la escuela de tu hijo. ¿Qué frase usas?", ["Le agradecería que me enviara el calendario.", "¿Me puedes mandar el calendario?"], 0, "Formal: *le agradecería que me enviara*.", {
      wrong: { 1: { feedback: "That's *tú* and everyday register: *le agradecería que me enviara*.", tag: "registro-mezclado" } },
    }),
    pick("U61.L01.a04", "P15", "¿Cómo empieza el correo?", ["Estimado señor Ramírez:", "Estimado señor Ramírez,", "Querido señor Ramírez:"], 0, "A formal greeting, with a colon.", {
      wrong: { 1: greetComma(), 2: { feedback: "*Querido* is for family and friends: *Estimado señor Ramírez:*", tag: "registro-mezclado" } },
    }),
    own(
      "U61.L01.a05",
      "P15",
      "*Reescribe* en registro formal: «¿Me puedes mandar la info del curso?»",
      "¿Me podría enviar información sobre el curso?",
      `^(?=.*${at(POLITE)})(?=.*${at("(envi|env[ií]|mand|proporcion|compart|hac)[a-záéíóú]*")})${NO_TU}${PARA}$`,
      "What counts: a polite request (*¿me podría…?, le agradecería que…*), *enviar*, and *usted*.",
      { activityType: "TS", long: true, placeholder: "la frase formal", wrong: [mixed("¿Me puedes enviar información sobre el curso?")] },
    ),
    own(
      "U61.L01.a06",
      "P15",
      "*Reescribe* en registro formal: «Oye, necesito que me arreglen el problema de la factura.»",
      "Le agradecería que resolvieran el problema de la factura.",
      `^(?=.*${at(POLITE)})(?=.*${at("resolv[a-záéíóú]*")})${NO_TU}${PARA}$`,
      "What counts: a polite request and *resolver* instead of *arreglar*, without *oye*.",
      { activityType: "TS", long: true, placeholder: "la frase formal" },
    ),
    own(
      "U61.L01.a07",
      "P15",
      "*Reescribe* en registro formal: «Te digo que ya pagué.»",
      "Le informo que ya realicé el pago.",
      `^(?=.*${at("(le informo|les informo|le comunico|les comunico|me permito informarle)")})${NO_TU}${PARA}$`,
      "What counts: *le informo que* instead of *te digo que*.",
      { activityType: "TS", long: true, placeholder: "la frase formal" },
    ),
    own(
      "U61.L01.a08",
      "P15",
      "*Escribe* saludo, motivo y cierre para tres situaciones: (1) confirmar una reunión con un ingeniero; (2) pedir una factura a una empresa; (3) avisar a la maestra que tu hijo va a faltar.",
      THREE_SITUATIONS,
      `^(?=(.*?${at(GREET)}){3})(?=(.*?${at(MOTIVE)}){3})(?=(.*?${at(CLOSE)}){3})${NO_TU}${NO_GREET_COMMA}${notCopy(THREE_SITUATIONS)}${PARA}$`,
      "What counts: three formal greetings with a colon, three reasons (*le escribo para…*) and three closings, all with *usted*.",
      { long: true },
    ),
    own(
      "U61.L01.a09",
      "P15",
      "*Escribe* un correo (80–120 palabras) para pedir información sobre un curso: asunto, saludo, motivo, preguntas, cierre.",
      COURSE_EMAIL,
      `^${words(80)}(?!(\\S+\\s+){135})${FORMAL}(?=.*${at(POLITE)})${notCopy(COURSE_EMAIL)}${PARA}$`,
      "What counts: 80–120 words, a formal greeting with a colon, a reason, a polite request, a formal closing, and *usted* throughout.",
      { long: true, placeholder: "Asunto: …" },
    ),
    wrapup(
      "U61.L01.a10",
      ["Subject, greeting with a colon, reason, request, closing.", "Formal register: *solicitar, informar, enviar, resolver, le agradecería que…*, and *usted* throughout."],
      ["Next: checking accent marks and punctuation in a formal text."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U61.L02

const L02: Lesson = {
  id: "U61.L02",
  slug: "u61-l02",
  title: "Tildes y puntuación del texto formal",
  profile: "PE",
  minutes: "9–11",
  objective: "Check a formal text: accent marks, capital letters and punctuation.",
  version: "1",
  after: ["U61.L01"],
  activities: [
    {
      id: "U61.L02.a01",
      kind: "explain",
      step: 2,
      title: "Lista de revisión",
      concepts: ["F39", "F40"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "1. información, atención, también, envío, días, está, podría", en: "frequent words in emails that carry an accent mark" },
            { es: "2. él / el · más / mas · sí / si · No sé qué pasó.", en: "accents that change the meaning" },
            { es: "3. Estimada licenciada: Le escribo… · el lunes 3 de marzo", en: "capital after the greeting's colon; days and months in lower case" },
            { es: "4. …, pero… · Sin embargo, …", en: "a comma before pero and after connectors" },
            { es: "5. ~~El gerente de la tienda, me informó~~ → El gerente de la tienda me informó", en: "never a comma between subject and verb" },
            { es: "6. Un párrafo por idea.", en: "" },
          ],
        },
        { kind: "text", text: "En un correo formal, una tilde que falta o un *Lunes* con mayúscula se notan. Antes de enviar, revisa estos seis puntos." },
        { kind: "note", text: "**In English:** here accent marks, capitals and punctuation count. Days and months are lower case in Spanish." },
      ],
    },
    fix("U61.L02.a02", "F40", "*Corrige* las palabras marcadas: «Le escribo para pedir **informacion** sobre el **envio** del **Lunes**.»", ["Le escribo para pedir información sobre el envío del lunes"], "*Información, envío*; *lunes* in lower case.", [
      { answer: "Le escribo para pedir información sobre el envío del Lunes", feedback: "Days of the week are lower case: *lunes*.", tag: "mayuscula-mes" },
    ]),
    { ...fix("U61.L02.a03", "F39", "*Corrige* (sin marcas): «Estimada licenciada Ortega, le escribo para solicitar informacion sobre el curso de Marzo.»", ["Estimada licenciada Ortega: Le escribo para solicitar información sobre el curso de marzo"], "A colon after the greeting, *Le* with a capital, *información*, *marzo* in lower case.", [
      { answer: "Estimada licenciada Ortega, le escribo para solicitar información sobre el curso de marzo", feedback: "After the greeting, a colon and a capital: *Ortega: Le escribo…*", tag: "saludo-coma" },
      { answer: "Estimada licenciada Ortega: Le escribo para solicitar información sobre el curso de Marzo", feedback: "Months are lower case: *marzo*.", tag: "mayuscula-mes" },
      { answer: "Estimada licenciada Ortega: Le escribo para solicitar informacion sobre el curso de marzo", feedback: "*Información*, with an accent mark.", tag: "tilde-formal" },
    ]), activityType: "TS" },
    { ...fix("U61.L02.a04", "F39", "*Corrige* (sin marcas): «El gerente de la tienda, me informó que el envio llegaria el Lunes.»", ["El gerente de la tienda me informó que el envío llegaría el lunes"], "No comma between subject and verb; *envío, llegaría*; *lunes*.", [
      { answer: "El gerente de la tienda, me informó que el envío llegaría el lunes", feedback: "Never a comma between the subject and its verb: *El gerente de la tienda me informó…*", tag: "coma-sujeto-verbo" },
      { answer: "El gerente de la tienda me informó que el envio llegaria el lunes", feedback: "*Envío, llegaría*: both carry an accent mark.", tag: "tilde-formal" },
    ]), activityType: "TS" },
    { ...fix("U61.L02.a05", "F40", "*Corrige* (sin marcas): «No se que paso con mi pedido, sin embargo ya hable con el.»", ["No sé qué pasó con mi pedido; sin embargo, ya hablé con él", "No sé qué pasó con mi pedido. Sin embargo, ya hablé con él"], "*Sé, qué, pasó, hablé, él*; *sin embargo* with a comma after it.", [
      { answer: "No sé que pasó con mi pedido; sin embargo, ya hablé con él", feedback: "An indirect question keeps its accent: *no sé qué pasó*.", tag: "diacritica" },
      { answer: "No sé qué pasó con mi pedido; sin embargo, ya hablé con el", feedback: "*Él* (he, him) has an accent; *el* is the article.", tag: "diacritica" },
      { answer: "No sé qué pasó con mi pedido, sin embargo ya hablé con él", feedback: "A comma after *sin embargo*, and a semicolon or full stop before it.", tag: "coma-marcador" },
    ]), activityType: "TS" },
    strictAccents(
      dictation("U61.L02.a06", "F40", "I'm writing to request more information about the shipment.", ["Le escribo para solicitar más información sobre el envío"], "*Más, información, envío*: three accent marks.", { long: true }),
      "In a formal text accent marks count: *más, información, envío*.",
      "tilde-formal",
    ),
    strictAccents(
      dictation("U61.L02.a07", "F40", "I would appreciate it if you could confirm the date.", ["Le agradecería que me confirmara la fecha"], "*Agradecería*: accent on the *í*.", { long: true }),
      "*Agradecería*, with an accent mark on the *í*.",
      "tilde-formal",
    ),
    own(
      "U61.L02.a08",
      "F39",
      "*Revisa* tu correo de la lección anterior con la lista y *escribe* la versión corregida (o un correo nuevo de 3–4 oraciones).",
      "Estimada coordinadora: Le escribo para solicitar información sobre el curso de fotografía. Me gustaría saber si las clases empiezan en marzo. Quedo atenta a su respuesta.",
      `^(?=.*${at(GREET)})${NO_GREET_COMMA}${NO_TU}${PARA}$`,
      "Self-check: the six points of the list. What counts here: a formal greeting with a colon and *usted*.",
      { activityType: "GU", long: true, placeholder: "tu correo revisado" },
    ),
    wrapup(
      "U61.L02.a09",
      ["Before sending: accent marks, *él/el, qué/que*, lower-case days and months, a colon after the greeting, commas after connectors, none between subject and verb.", "One paragraph per idea."],
      ["Next: two complaint letters, one effective and one not."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U61.L03

const IVAN_LETTER: Block = {
  kind: "dialogue",
  lines: [
    { who: "Carta de Iván a Muebles Ocotlán", es: "A quien corresponda: ¡¡Estoy MUY molesto!! Compré un sofá con ustedes y llegó todo dañado. Es increíble que una tienda tan grande trabaje así. Nadie me contesta el teléfono y ya perdí mucho tiempo. Quiero que hagan algo YA. Si no, nunca vuelvo a comprar aquí y les voy a decir a todos mis conocidos que no compren con ustedes. Espero su respuesta. Iván." },
  ],
};
const LUCIA_LETTER: Block = {
  kind: "dialogue",
  lines: [
    { who: "Carta de Lucía a Muebles Ocotlán · Asunto: Sofá dañado, pedido 45872", es: "Estimados señores: Me dirijo a ustedes para informarles de un problema con mi pedido número 45872, que compré el 3 de octubre en su tienda de Zapopan." },
    { who: "(sigue)", es: "El sofá se entregó el 10 de octubre. Al abrir la caja, vimos que uno de los brazos estaba roto y que la tela tenía una mancha grande. Ese mismo día llamé a atención a clientes y me dieron el número de folio 2231, pero hasta hoy nadie me ha contactado. Adjunto fotos del daño y el comprobante de compra." },
    { who: "(sigue)", es: "Como el producto llegó dañado y tiene garantía, les solicito que se cambie el sofá o que se me reembolse el importe completo en un plazo de diez días hábiles. Si no recibo respuesta, acudiré a la Profeco." },
    { who: "(sigue)", es: "Agradezco de antemano su atención y quedo atenta a su respuesta. Atentamente, Lucía Hernández." },
  ],
};
const BOTH: Block = { kind: "dialogue", lines: [...IVAN_LETTER.lines, ...LUCIA_LETTER.lines] };
const IVAN_FORMAL = "Les solicito que cambien el sofá dañado o que me reembolsen el importe en un plazo de diez días hábiles.";

const L03: Lesson = {
  id: "U61.L03",
  slug: "u61-l03",
  title: "La queja",
  profile: "CO",
  minutes: "10–12",
  objective: "Read and analyse an effective complaint and an ineffective one.",
  version: "1",
  after: ["U61.L01"],
  activities: [
    {
      id: "U61.L03.a01",
      kind: "explain",
      step: 5,
      title: "Dos cartas, un sofá",
      concepts: ["P13"],
      blocks: [
        { kind: "text", text: "Una queja eficaz tiene seis cosas: **datos** (fecha, número de pedido), **los hechos en orden**, **el problema concreto**, **lo que pide**, **un plazo razonable** y **un tono firme pero cortés**. Iván y Lucía compraron el mismo sofá en *Muebles Ocotlán* (una tienda inventada) y les llegó dañado. Compara sus cartas." },
        { kind: "note", text: "**In English:** *el folio* is a reference number; *el reembolso, el importe* = refund, amount paid; *días hábiles* = working days; *la garantía* = warranty. Profeco is Mexico's consumer protection office. Angry is not the same as firm." },
      ],
    },
    pick("U61.L03.a02", "P13", "¿Qué carta da el número de pedido y las fechas?", ["la de Lucía", "la de Iván", "las dos"], 0, "Lucía: *pedido número 45872, el 3 de octubre*.", { scene: BOTH }),
    pick("U61.L03.a03", "P13", "¿Qué carta pide algo concreto con un plazo?", ["la de Lucía", "la de Iván", "ninguna"], 0, "Lucía: a replacement or a refund in ten working days.", { scene: BOTH }),
    read("U61.L03.a04", "P13", "¿Qué pide Lucía exactamente?", LUCIA_LETTER, ["(cambi|replace|exchange|reembols|refund|dinero|money)"], "Que le cambien el sofá o le reembolsen el importe completo en diez días hábiles.", "*Les solicito que se cambie el sofá o que se me reembolse el importe completo…*"),
    read("U61.L03.a05", "P13", "¿Qué pide Iván?", IVAN_LETTER, ["(algo|something|nada concret|nothing|no (lo )?(dice|sabe|queda claro|pide nada)|vago|vague|ya|now|not clear|unclear)"], "Que «hagan algo YA», pero no dice qué.", "*Quiero que hagan algo YA.*"),
    read("U61.L03.a06", "P13", "¿Por qué es más eficaz la carta de Lucía? Da dos razones.", BOTH, ["(dato|data|numero|number|fecha|date|folio|foto|photo|plazo|deadline|concret|specific|claro|clear|tono|tone|cortes|polite|orden|order|prueba|evidence)"], "Da datos y pruebas, cuenta los hechos en orden, pide algo concreto con un plazo y mantiene un tono firme pero cortés.", "*Pedido número 45872… folio 2231… adjunto fotos… en un plazo de diez días hábiles.*"),
    read("U61.L03.a07", "P13", "¿Qué le falta a la carta de Iván?", IVAN_LETTER, ["(dato|data|numero|number|fecha|date|folio|plazo|deadline|petici|request|concret|specific|tono|tone|cort|polite|prueba|evidence|foto|photo)"], "Datos (pedido, fechas, folio), una petición concreta, un plazo y un tono cortés.", "*Compré un sofá… Quiero que hagan algo YA.*"),
    read("U61.L03.a08", "P13", "¿Qué hará Lucía si no le contestan?", LUCIA_LETTER, ["(profeco|consumer|consumidor)"], "Acudirá a la Profeco.", "*Si no recibo respuesta, acudiré a la Profeco.*"),
    own(
      "U61.L03.a09",
      "P13",
      "*Reescribe* la petición de Iván en registro formal: qué pide, concretamente, y en qué plazo.",
      IVAN_FORMAL,
      `^(?=.*${at(`(${POLITE}|les pido|le pido|necesito que)`)})(?=.*${at(DEADLINE)})${CALM}${NO_TU}${notCopy(IVAN_FORMAL)}${PARA}$`,
      "What counts: a polite, concrete request (*les solicito que…, le agradecería que…*), a deadline, no shouting.",
      { long: true },
    ),
    wrapup(
      "U61.L03.a10",
      ["An effective complaint: data, facts in order, the problem, what you ask for, a deadline, a firm but polite tone.", "Angry is not firm."],
      ["Next: complaining by phone and by email without a fight."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U61.L04 — scenario «Atención a clientes»

const AGENT = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Chat · Aerolíneas del Bajío · agente Martínez", es }] });
const ID = "Buenas tardes. Soy Kim Lee y viajé en el vuelo 318 de Monterrey a Mérida. Mi número de reporte es MER-4471.";
const FACTS = "Llegué ayer a las ocho de la noche. Esperé mi maleta en la banda más de una hora, pero nunca salió. Hice el reporte en el mostrador.";
const ASK = "Entiendo, pero necesito mi ropa y mis medicinas. Le agradecería que me dieran una fecha concreta y una compensación para que pueda comprar lo básico.";
const ESCALATE = "Comprendo que usted no puede decidirlo. ¿Podría comunicarme con un supervisor, por favor?";
const AGREE = "Perfecto. Entonces quedamos en que me envían la maleta el jueves y me reembolsan los gastos. Le agradecería que me lo confirmara por correo.";
const COMPLAINT_EMAIL =
  "Asunto: Maleta perdida, vuelo 318, reporte MER-4471. Estimados señores: Me dirijo a ustedes para presentar una queja por la pérdida de mi maleta. El 14 de noviembre viajé en el vuelo 318 de Monterrey a Mérida. Al llegar, mi maleta no apareció. Ese mismo día hice el reporte MER-4471 en el mostrador del aeropuerto, y me dijeron que me llamarían en 24 horas. Han pasado cuatro días y nadie me ha contactado. En la maleta estaban mi ropa de trabajo y mis medicinas, así que tuve que comprar lo indispensable. Adjunto los recibos de esas compras y el comprobante del reporte. Les solicito que localicen mi maleta y me la envíen a mi hotel en un plazo máximo de tres días hábiles. También les agradecería que me reembolsaran los gastos que adjunto, para que no tenga que cubrir yo un problema que no causé. Si no recibo respuesta, presentaré una queja ante la Profeco. Agradezco de antemano su atención. Quedo atenta a su respuesta. Atentamente, Kim Lee.";

const L04: Lesson = {
  id: "U61.L04",
  slug: "u61-l04",
  title: "Reclamar sin pelear",
  profile: "ES",
  minutes: "12–14",
  objective: "Complain in a customer-service chat and by email: data, facts, request, and escalate if needed.",
  version: "1",
  after: ["U61.L03"],
  activities: [
    {
      id: "U61.L04.a01",
      kind: "explain",
      step: 4,
      title: "«Atención a clientes»",
      concepts: ["P13"],
      blocks: [
        { kind: "text", text: "Pasos: **1)** identificarte y dar datos (vuelo, folio); **2)** contar los hechos (en pasado); **3)** decir el problema; **4)** pedir (*Le pediría que…, Necesito que…, para que…*); **5)** si no hay solución, escalar (*¿Podría comunicarme con un supervisor?*); **6)** cerrar con el acuerdo." },
        { kind: "text", text: "*Aerolíneas del Bajío* (inventada) perdió tu maleta. El agente primero solo te ofrece esperar. Después escribes el correo de queja." },
        { kind: "note", text: `**In English:** firm, not rude: no capitals, no insults, no *!!!*. You're *usted* with the agent. Try the call out loud too: speaking is practice for now. ${RUBRIC_NOTE}` },
      ],
    },
    build("U61.L04.a02", "P13", "*Ordena* los pasos de la llamada.", ["Me identifico y doy el número de reporte.", "Cuento lo que pasó.", "Digo cuál es el problema.", "Pido una solución concreta.", "Si no hay solución, pido hablar con un supervisor.", "Confirmo el acuerdo."], "Data, facts, problem, request, escalate, agreement."),
    turn(
      "U61.L04.a03",
      "P13",
      "*Identifícate* y da tus datos.",
      ID,
      `^(?=.*${at("(vuelo|folio|reporte|n[uú]mero|reservaci[oó]n|boleto)")})(?=.*[0-9])${NO_TU}${CALM}${notCopy(ID)}${PARA}$`,
      "What counts: your flight or report number (with digits), and *usted*.",
      { long: true, scene: AGENT("Bienvenido a Aerolíneas del Bajío. ¿En qué le puedo ayudar?") },
    ),
    turn(
      "U61.L04.a04",
      "P13",
      "*Cuenta* qué pasó.",
      FACTS,
      `^(?=(.*?${at(PRET)}){2})${NO_TU}${CALM}${notCopy(FACTS)}${PARA}$`,
      "What counts: what happened, with two preterites (*llegué, esperé, hice el reporte…*).",
      { long: true, scene: AGENT("Lamento la situación. ¿Me podría contar qué pasó?") },
    ),
    turn(
      "U61.L04.a05",
      "P13",
      "El agente solo te ofrece esperar. *Pide* una solución concreta, con cortesía y con *para que*.",
      ASK,
      `^(?=.*${at(`(${POLITE}|necesito que)`)})(?=.*${subjAfter(PARA_QUE)})${NO_TU}${CALM}${notCopy(ASK)}${PARA}$`,
      "What counts: a polite request (*le agradecería que, necesito que…*) and *para que* + subjunctive. Firm, not rude.",
      { long: true, scene: AGENT("Su maleta está en búsqueda. Le pido que espere; normalmente aparecen en unos días.") },
    ),
    turn(
      "U61.L04.a06",
      "P13",
      "El agente dice que no puede hacer más. *Escala* la queja con cortesía.",
      ESCALATE,
      `^(?=.*${at("(supervisor|supervisora|gerente|encargad[oa]|responsable|jefe|jefa)")})${NO_TU}${CALM}${notCopy(ESCALATE)}${PARA}$`,
      "What counts: asking for a supervisor or manager, politely.",
      { long: true, scene: AGENT("Lo siento, yo no puedo autorizar compensaciones.") },
    ),
    turn(
      "U61.L04.a07",
      "P13",
      "La supervisora ofrece enviar la maleta el jueves y reembolsar tus gastos. *Cierra* con el acuerdo.",
      AGREE,
      `^(?=.*${at("(quedamos en que|entonces|de acuerdo|perfecto|me parece bien|acepto)")})${NO_TU}${CALM}${notCopy(AGREE)}${PARA}$`,
      "What counts: closing with the agreement (*quedamos en que…, de acuerdo…*).",
      { long: true, scene: AGENT("Soy la supervisora Ríos. Ya localizamos su maleta: se la enviamos el jueves, y le reembolsamos sus gastos con los recibos.") },
    ),
    own(
      "U61.L04.a08",
      "P13",
      "*Escribe* el correo de queja (150–220 palabras): asunto, saludo, datos, hechos, petición con plazo y cierre. Incluye un *para que* + subjuntivo y un condicional de cortesía.",
      COMPLAINT_EMAIL,
      `^${words(150)}(?!(\\S+\\s+){245})${FORMAL}(?=.*${at(POLITE)})(?=.*${subjAfter(PARA_QUE)})(?=.*${at(DEADLINE)})(?=.*[0-9])${CALM}${notCopy(COMPLAINT_EMAIL)}${PARA}$`,
      "What counts: 150–220 words, a formal greeting with a colon, a reason, data (a number), a deadline, a polite conditional, *para que* + subjunctive, a formal closing, *usted*, and no shouting. The overall judgement is «pendiente de revisión».",
      { long: true, placeholder: "Asunto: …" },
    ),
    wrapup(
      "U61.L04.a09",
      ["Data, facts, problem, request, escalate if needed, agreement.", "Firm and polite: *le agradecería que…, para que…, ¿podría comunicarme con…?*"],
      ["Next: negotiating a refund."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U61.L05 — scenario «El vale»

const MANAGER = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Muebles Ocotlán · la gerente, licenciada Peña", es }] });
const REJECT = "Le agradezco la oferta, pero un vale no me resuelve el problema: no necesito otro mueble, necesito un sofá en buen estado.";
const COUNTER = "Entiendo la política de la tienda. ¿Qué le parece si me cambian el sofá por uno nuevo, siempre y cuando me lo entreguen esta semana?";
const CONCEDE = "Está bien, acepto que la entrega sea el lunes, si me hacen también un descuento por las molestias.";
const CLOSE_DEAL = "Perfecto. Entonces quedamos en que me entregan un sofá nuevo el lunes con un descuento del diez por ciento. Le agradecería que me lo confirmara por escrito.";

const L05: Lesson = {
  id: "U61.L05",
  slug: "u61-l05",
  title: "Negociar",
  profile: "ES",
  minutes: "12–14",
  objective: "Negotiate a refund or a discount: propose, turn down politely, counter-propose and close.",
  version: "1",
  after: ["U61.L04"],
  activities: [
    {
      id: "U61.L05.a01",
      kind: "explain",
      step: 4,
      title: "«El vale»",
      concepts: ["P13"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "¿Qué le parece si…? · Le propongo que…", en: "proposing" },
            { es: "Entiendo, pero eso no me resuelve el problema. · Lo siento, pero no puedo aceptar…", en: "turning down politely" },
            { es: "¿Y si en lugar de eso…? · Estaría dispuesta a… siempre y cuando…", en: "counter-proposing, with a condition" },
            { es: "Entonces quedamos en que… · Le agradecería que me lo confirmara por escrito.", en: "closing" },
          ],
        },
        { kind: "text", text: "Lucía regresa a *Muebles Ocotlán*. La gerente le ofrece un vale. Obstáculo: la tienda no hace reembolsos después de 7 días. No aceptes la primera oferta, y no rechaces sin proponer otra cosa." },
        { kind: "note", text: `**In English:** *el vale* = store credit; *siempre y cuando* = as long as; *estar dispuesto/a a* = to be willing to. You're *usted* with the manager. ${RUBRIC_NOTE}` },
      ],
    },
    build("U61.L05.a02", "P13", "*Ordena* la negociación.", ["La gerente ofrece un vale.", "Lucía lo rechaza con cortesía.", "Lucía propone un cambio con una condición.", "La gerente propone otra fecha.", "Lucía cede en algo y pide un descuento.", "Las dos confirman el acuerdo."], "Offer, polite no, counter-proposal, concession, agreement."),
    turn(
      "U61.L05.a03",
      "P13",
      "La gerente te ofrece un vale. *Recházalo* con cortesía.",
      REJECT,
      `^(?=.*${at("(entiendo|comprendo|lo siento|le agradezco|disculpe|gracias)")})(?=.*${at("(pero|sin embargo|aunque)")})${NO_TU}${CALM}${notCopy(REJECT)}${PARA}$`,
      "What counts: a courteous start (*entiendo, le agradezco…*) and *pero / sin embargo*, with *usted*.",
      { long: true, scene: MANAGER("Lamentamos lo del sofá. Le podemos dar un vale por el importe para que elija otro mueble.") },
    ),
    turn(
      "U61.L05.a04",
      "P13",
      "La gerente dice que no hay reembolsos después de 7 días. *Haz una contrapropuesta* con una condición.",
      COUNTER,
      `^(?=.*${at("(qu[eé] le parece si|le propongo|y si|estar[ií]a dispuest[oa]|podr[ií]amos|propongo)")})(?=.*${at("(siempre y cuando|siempre que|con la condici[oó]n de que|si)")})${NO_TU}${CALM}${notCopy(COUNTER)}${PARA}$`,
      "What counts: a counter-proposal (*¿qué le parece si…?, le propongo…*) with a condition (*siempre y cuando, si…*).",
      { long: true, scene: MANAGER("Entiendo, pero la política de la tienda no permite reembolsos después de 7 días.") },
    ),
    turn(
      "U61.L05.a05",
      "P13",
      "La gerente ofrece el cambio, pero hasta el lunes. *Cede* en algo.",
      CONCEDE,
      `^(?=.*${at("(est[aá] bien|de acuerdo|acepto|puedo aceptar|estar[ií]a dispuest[oa]|me parece bien|aunque|no hay problema)")})${NO_TU}${CALM}${notCopy(CONCEDE)}${PARA}$`,
      "What counts: a concession (*está bien, acepto que…, estaría dispuesta a…*).",
      { long: true, scene: MANAGER("Le podemos cambiar el sofá, pero el nuevo llega hasta el lunes.") },
    ),
    turn(
      "U61.L05.a06",
      "P13",
      "La gerente acepta. *Cierra* con un acuerdo explícito.",
      CLOSE_DEAL,
      `^(?=.*${at("(quedamos en que|entonces quedamos|queda(mos)? de acuerdo|estamos de acuerdo en que|el acuerdo es)")})${NO_TU}${CALM}${notCopy(CLOSE_DEAL)}${PARA}$`,
      "What counts: an explicit agreement (*quedamos en que…*), with *usted*.",
      { long: true, scene: MANAGER("De acuerdo: cambio el lunes y un descuento del diez por ciento en su siguiente compra.") },
    ),
    wrapup(
      "U61.L05.a07",
      ["Don't take the first offer; don't say no without an alternative.", "*¿Qué le parece si…?, siempre y cuando…, quedamos en que…*"],
      ["Next: the Unit 61 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U61.L06 — check

const GYM: Block = {
  kind: "dialogue",
  lines: [
    { who: "Correo de Gimnasio Fuerza Norte · Asunto: Respuesta a su reporte 7781", es: "Estimado cliente: Gracias por escribirnos. Revisamos su cuenta y confirmamos que en noviembre se hizo un cargo doble de $650 por error del sistema. Como compensación, le ofrecemos un mes gratis de clases de spinning. Saludos cordiales, Atención a Socios." },
  ],
};
const REPLY =
  "Asunto: Reporte 7781, cargo duplicado de noviembre. Estimados señores: Les escribo en respuesta a su correo del 20 de noviembre sobre el cargo duplicado de 650 pesos en mi cuenta. Agradezco que hayan confirmado el error. Sin embargo, el mes gratis de spinning no me resuelve el problema, porque no tomo esas clases y el dinero salió de mi cuenta. Les propongo que me devuelvan los 650 pesos a la misma tarjeta en un plazo de cinco días hábiles. Si no es posible hacer la devolución, estaría dispuesto a aceptar que el importe se descuente de mis próximas dos mensualidades, siempre y cuando me lo confirmen por escrito. También les pediría que revisaran el sistema de cobros, ya que no es la primera vez que tengo un problema con los cargos automáticos. Les agradecería que me respondieran esta semana, para que pueda revisar mi estado de cuenta. Quedo atento a su respuesta. Atentamente, Iván Torres.";

const L06: Lesson = {
  id: "U61.L06",
  slug: "u61-l06",
  title: "Comprobación de la Unidad 61",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, in a new situation, that you can read a company's reply, correct a formal text and answer with a counter-proposal.",
  version: "1",
  after: ["U61.L05"],
  spacedDays: 1,
  activities: [
    {
      id: "U61.L06.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Un gimnasio (inventado) te cobró dos veces. Lee su respuesta, corrige un párrafo formal y contesta con una contrapropuesta." },
        { kind: "note", text: `**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews. ${RUBRIC_NOTE}` },
      ],
    },
    read("U61.L06.a02", "P13", "*Lee la respuesta*: ¿qué te ofrece el gimnasio?", GYM, ["(mes gratis|free month|month free|spinning|clases|classes)"], "Un mes gratis de clases de spinning.", "*Le ofrecemos un mes gratis de clases de spinning.*"),
    read("U61.L06.a03", "P13", "*Contesta*: ¿qué le falta a su oferta?", GYM, ["(dinero|money|reembols|refund|devol|return|650|cargo|charge)"], "No devuelve el dinero del cargo doble ($650).", "*…se hizo un cargo doble de $650… le ofrecemos un mes gratis…*"),
    { ...fix("U61.L06.a04", "F40", "*Corrige* (sin marcas): «Estimados señores, les escribo por el cargo duplicado del Viernes.»", ["Estimados señores: Les escribo por el cargo duplicado del viernes"], "A colon after the greeting, *Les* with a capital, *viernes* in lower case.", [
      { answer: "Estimados señores, les escribo por el cargo duplicado del viernes", feedback: "After the greeting, a colon and a capital: *señores: Les escribo…*", tag: "saludo-coma" },
      { answer: "Estimados señores: Les escribo por el cargo duplicado del Viernes", feedback: "Days are lower case: *viernes*.", tag: "mayuscula-mes" },
    ]), activityType: "TS" },
    { ...fix("U61.L06.a05", "F40", "*Corrige* (sin marcas): «La administracion me informo que el reembolso tardaria tres dias.»", ["La administración me informó que el reembolso tardaría tres días"], "*Administración, informó, tardaría, días*.", [
      { answer: "La administración me informo que el reembolso tardaría tres días", feedback: "*Informó*: the preterite has an accent mark.", tag: "tilde-formal" },
      { answer: "La administracion me informó que el reembolso tardaría tres días", feedback: "*Administración*, with an accent mark.", tag: "tilde-formal" },
    ]), activityType: "TS" },
    own(
      "U61.L06.a06",
      "P13",
      "*Contesta* al gimnasio (150–200 palabras): rechaza su oferta con cortesía, haz una contrapropuesta con una condición y un plazo, y cierra formalmente.",
      REPLY,
      `^${words(150)}(?!(\\S+\\s+){225})${FORMAL}(?=.*${at("(pero|sin embargo)")})(?=.*${at("(les propongo|le propongo|qu[eé] les parece si|qu[eé] le parece si|estar[ií]a dispuest[oa]|propongo)")})(?=.*${at("(siempre y cuando|siempre que|con la condici[oó]n de que|si)")})(?=.*${at(DEADLINE)})${CALM}${notCopy(REPLY)}${PARA}$`,
      "What counts: 150–200 words, a formal greeting with a colon, a reason, a polite *pero / sin embargo*, a counter-proposal with a condition, a deadline, a formal closing, *usted* and no shouting. The overall judgement is «pendiente de revisión».",
      { long: true, placeholder: "Asunto: …" },
    ),
    wrapup(
      "U61.L06.a07",
      ["Unit 61 check done: a company's reply, a formal text corrected, and your counter-proposal.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 62, *Noticias y televisión*."],
    ),
  ],
};

export const UNIT_61: Unit = {
  id: "U61",
  slug: "u61",
  number: 61,
  level: "b2",
  course: "B2.3",
  title: "Estimado señor",
  english: "Dear Sir",
  purpose:
    "Write formal emails (greeting with a colon, reason, request, closing; solicitar, le agradecería que), check accent marks and punctuation, compare two complaints, complain to an airline without a fight, and negotiate with a shop.",
  note: "Licenciado/a as a title is very Mexican. The shop, the airline and the gym are invented; Profeco is Mexico's consumer protection office. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06],
};
