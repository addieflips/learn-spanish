// Unit 70 — Decirlo sin decirlo (Course C1.2, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §3, Unidad 70 (U70.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// P17 (implicature and irony) and G94 (hedging), the first unit of course
// C1.2, Lo implícito. Ahí vemos, a ver si llego, ¿cómo ves si…?, medio +
// adjective, checar, chamba and ahorita are central Mexican [V]. The contrast
// with Madrid in L03 never presents one variety as more polite. The office,
// the people, the column and its newspaper are invented. Irony is read from
// the script until its audio is reviewed (F36 comes with audio).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, turn, words, wrapup } from "./a1";
import { PARA, at } from "./a2";
import { CALM, NO_TU, distinctN, noCopyFrom } from "./b2";
import { RUBRIC_NOTE_C1, interpret } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_70_CONTENT_KEY = "sobremesa-lesson-content-u70";

const G94 = "G94";
const P17 = "P17";
const P09 = "P09";

/** Catalogue senses practised in this unit. */
const CARD = {
  fijateQue: "medio-para-conversar-fijate-que",
  noVoyAPoder: "local-muletillas-y-diminutivos-fijate-que-no-voy-a-poder-ir",
  aLoMejor: "basico-si-no-y-respuestas-a-lo-mejor",
  comoQue: "local-muletillas-y-diminutivos-como-que",
  medio: "v-medio-atenuador",
  tantito: "local-muletillas-y-diminutivos-tantito",
  ratito: "local-muletillas-y-diminutivos-un-ratito",
  favorcito: "local-muletillas-y-diminutivos-me-haces-un-favorcito",
  noSeSi: "frases-conectar-ideas-no-se-si-puedo-ir",
  habriaQue: "v-habria-que",
  queriaVerSi: "v-queria-ver-si",
  comoVes: "local-palabras-casuales-como-ves",
  quePena: "medio-para-conversar-que-pena",
  compromiso: "medio-hacer-planes-no-puedo-tengo-un-compromiso",
  sinFalta: "v-para-la-proxima-sin-falta",
  ahiVemos: "v-ahi-vemos",
  aVerSiLlego: "v-a-ver-si-llego",
  madrugar: "v-madrugar",
  imposible: "basico-adjetivos-2-imposible",
  revisar: "basico-verbos-comunes-3-revisar",
  checar: "v-checar",
  enviar: "verbos-enviar",
  informar: "medio-mas-verbos-1-informar",
  chamba: "mexico-chamba",
  ahorita: "mexico-ahorita",
  cortesia: "trabajo-servicio-al-cliente-cortesia",
  grosero: "medio-adjetivos-utiles-1-grosero",
  ironia: "v-ironia",
  indirecta: "v-indirecta",
  bache: "v-bache",
  obraPublica: "v-obra-publica",
  asfalto: "v-asfalto",
  elogio: "v-elogio",
  paciencia: "medio-ideas-abstractas-paciencia",
  promesa: "medio-personalidad-y-relaciones-promesa",
  agradecer: "basico-verbos-comunes-3-agradecer",
  buenaOnda: "mexico-buena-onda",
};

// ---------------------------------------------------------------------------
// Shared patterns

/** Diminutives that soften (not every word in -ito: *necesito, bonita*). */
const DIMINUTIVE = "(favorcito|ratito|tantito|poquito|momentito|problemita|cosita|tiempito|rapidito|detallito)";
/** Softeners, one pattern each, for distinctN. */
const SOFTENERS = [
  "f[ií]jate que",
  "a lo mejor|tal vez|quiz[aá]s?",
  "como que",
  "medio (caro|cara|dif[ií]cil|complicad[oa]|tarde|lej[oa]s|fuerte|alt[oa]|salad[oa]|larg[oa]|apretad[oa]|pesad[oa]|raro|rara|cansad[oa])",
  DIMINUTIVE,
  "no s[eé] si",
  "habr[ií]a que",
  "quer[ií]a (ver si|pedir|preguntar|saber si|comentar)|ven[ií]a a",
  "c[oó]mo ves si",
  "podr[ií]as?|podr[ií]amos|ser[ií]a|quisiera|me gustar[ií]a",
  "(te|le|les) importar[ií]a|(te|le|les) agradecer[ií]a|(te|le|les) agradezco",
  "¿?no tendr[aá]s|¿?no tendr[aá]",
  "por favor|porfa|disculp[ae]|perd[oó]n|una disculpa",
  "si (puedes|puede|se puede|no es mucha molestia)|cuando (puedas|pueda)|si (te|le) parece",
  "creo que|me parece que|siento que",
];
const SOFT = `(${SOFTENERS.join("|")})`;
/** At least n different softeners. */
const softN = (n: number) => distinctN(n, SOFTENERS.map((s) => at(`(${s})`)));
/** Five softeners or more in one answer sounds fake (atenuacion-exceso). */
const NO_EXCESS = `(?!(.*?${at(SOFT)}){5})`;
/** No usted forms (a message to a friend stays tú). */
const NO_UD = `(?!.*${at("(usted|ustedes|le agradecer[ií]a|podr[ií]a usted|disculpe|perdone|le (agradezco|informo|propongo|escribo|pido)|quedo atent[oa]|su respuesta)")})`;
/** No marked colloquial Mexican words (a formal message). */
const NO_COLLOQ = `(?!.*${at("(checar|chec[oó]|cheque|chamba|ahorita|porfa|ah[ií] vemos|qu[eé] onda|padr[ií]simo|padre|chido|g[uü]ey|wey|neta|va que va|sale|oye|bye)")})`;
/** A reason or an alternative when you say no. */
const REASON = "(porque|es que|ya que|tengo (un|una|que)|compromiso|no (puedo|voy a poder|podr[eé])|madrugo|qu[eé] pena|ojal[aá]|otro d[ií]a|otra ocasi[oó]n|la pr[oó]xima|el (lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)|en lugar de|mejor|qu[eé] tal si|y si|propongo|le propongo|te propongo|puedo (ayudar|venir|quedarme|llegar))";
/** A rough no, never what the situation asks for. */
const NOT_ROUGH = `(?!.*${at("(no quiero|ni loc[oa]|olv[ií]dal[oa]|qu[eé] flojera|no me da la gana|ni de chiste)")})`;

// ---------------------------------------------------------------------------
// U70.L01 — Análisis de una conversación

const OFFICE =
  "[Oficina de atención a clientes, viernes 9:05.] IVÁN: Oye, Lucía, ¿no tendrás tantito tiempo el viernes de la próxima semana? LUCÍA: ¿El viernes? ¿Por? IVÁN: No, nada… es que fíjate que mi hermana se casa en Oaxaca, y pues el viaje está medio complicado. Y el viernes en la tarde nadie cubre la recepción, ¿verdad? Bueno, no sé, a lo mejor alguien… LUCÍA: Uy, fíjate que el viernes como que tengo un compromiso. A ver si lo puedo mover, pero está difícil. Ahí vemos, ¿sale? IVÁN: Sí, sí, no te preocupes. Era nada más una idea. LUCÍA: Oye, ¿y ya le preguntaste a Toño? Él siempre dice que los viernes no tiene nada que hacer. IVÁN: Ah, pues… no se me había ocurrido. [Se abre la puerta. Son las diez y cinco.] LIC. ORTEGA: Buenos días. ¡Qué temprano llegaron hoy! IVÁN: Buenos días, licenciada. Es que el tráfico en Periférico estaba horrible. LIC. ORTEGA: Ah, claro, el tráfico. Qué curioso: todos los días a la misma hora. [Pausa.] Por cierto, Iván, el reporte del mes… ¿ya está? IVÁN: Ya casi, licenciada. Nada más me faltan unos detallitos. LIC. ORTEGA: Qué bueno. Porque «ya casi» lleva desde el martes. [Se va a su oficina.] LUCÍA: [en voz baja] Ay, Iván. Ya mándale ese reporte hoy, ¿no? IVÁN: Sí, ya sé. Oye, y lo del viernes… LUCÍA: Mira, de verdad no puedo, tengo la comida de cumpleaños de mi mamá. Pero le escribo a Toño ahorita y le pregunto si te cubre. IVÁN: Gracias, Lucía. Te debo una.";
const OFFICE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Guion: en la oficina (con indicaciones entre corchetes)", es: OFFICE }] };
const DIRECT_MODEL =
  "Iván: Lucía, necesito que me cubras el viernes en la tarde porque voy a la boda de mi hermana. Lucía: No puedo, ya tengo un compromiso. Ortega: Llegaron tarde otra vez y no les creo lo del tráfico.";

const L01: Lesson = {
  id: "U70.L01",
  slug: "u70-l01",
  title: "Análisis de una conversación",
  profile: "CO",
  minutes: "12–14",
  objective: "Work out what people really mean in a conversation full of indirect requests, soft refusals and irony.",
  version: "1",
  after: ["U69.L04"],
  activities: [
    {
      id: "U70.L01.a01",
      kind: "explain",
      step: 2,
      title: "¿Qué dice? ¿Qué quiere? ¿Por qué no lo dice?",
      concepts: [P17, CARD.fijateQue, CARD.comoQue, CARD.tantito, CARD.ahiVemos, CARD.ironia, CARD.indirecta],
      blocks: [
        { kind: "text", text: "En México, mucho de lo importante **no se dice directamente**. Pregúntate tres cosas: **¿qué dice?, ¿qué quiere?, ¿por qué no lo dice?**" },
        {
          kind: "examples",
          items: [
            { es: "¿No tendrás tantito tiempo?", en: "a negative question: a request, not a question about time" },
            { es: "Fíjate que el viernes como que tengo un compromiso…", en: "a soft no" },
            { es: "Ahí vemos. / A ver si llego.", en: "often a kind no (central Mexico)" },
            { es: "¡Qué temprano llegaron! (son las diez)", en: "irony: praise the facts contradict" },
          ],
        },
        { kind: "text", text: "Otras señales: diminutivos (*unos detallitos*), cambios de tema, silencios, elogios exagerados." },
        { kind: "note", text: "**In English:** implicature is what is meant but not said. Mexican Spanish often softens requests and refusals; taking them literally is the usual mistake. This is a script with cues in [brackets]; the audio and its ironic tone come later." },
      ],
    },
    pick("U70.L01.a02", P17, "«¿No tendrás tantito tiempo el viernes?» ¿Qué es?", ["Una petición indirecta: quiere que le ayudes.", "Una pregunta sobre tu horario."], 0, "A negative question with *tantito*: a request.", { scene: OFFICE_BLOCK }),
    pick("U70.L01.a03", P17, "«Ahí vemos, ¿sale?» ¿Qué quiere decir Lucía?", ["Que probablemente no.", "Que sí, seguro."], 0, "*Ahí vemos* is usually a kind no.", { scene: OFFICE_BLOCK }),
    pick("U70.L01.a04", P17, "«¡Qué temprano llegaron hoy!» (son las diez y cinco)", ["Es ironía: llegaron tarde.", "Es un elogio: llegaron temprano."], 0, "Praise the facts contradict: irony.", { scene: OFFICE_BLOCK }),
    pick("U70.L01.a05", P17, "«Te debo una.» ¿Es literal o indirecta?", ["Literal: agradece de verdad.", "Indirecta: es una crítica."], 0, "Not everything is indirect: *te debo una* is a sincere thanks.", { scene: OFFICE_BLOCK }),
    interpret("U70.L01.a06", P17, "*Lee el guion*. ¿Qué quiere Iván de Lucía? (Nunca lo pide directamente.)", OFFICE_BLOCK, ["(cubr|cover|recepci|reception|su lugar|his place|su turno|his shift|trabaj[ae] por [eé]l|work for him|quede|stay)"], "Que lo cubra en la recepción el viernes en la tarde, para ir a la boda de su hermana.", "He wants her to cover reception on Friday afternoon."),
    interpret("U70.L01.a07", P17, "¿Acepta Lucía? ¿Cómo lo sabes?", OFFICE_BLOCK, ["(no|doesn.t|does not|rechaz|refus|declin)", "(compromiso|ah[ií] vemos|f[ií]jate|como que|dif[ií]cil|commitment|cumplea|birthday|mam[aá]|mom|mother|no puedo|can.t|toño)"], "No. Primero lo insinúa (*fíjate que…, como que tengo un compromiso, ahí vemos*) y luego lo dice: tiene la comida de su mamá.", "No: first the hints, then the real reason (her mother's birthday lunch).", { not: "^s[ií]\\b" }),
    interpret("U70.L01.a08", P17, "¿Qué quiere decir la licenciada Ortega con «¡Qué temprano llegaron hoy!» y «Qué curioso: todos los días a la misma hora»?", OFFICE_BLOCK, ["(tarde|late|iron|no (le )?cree|doesn.t believe|excusa|excuse|pretext|siempre|always|todos los d[ií]as|every day|mentira|lie)"], "Que llegaron tarde y que no les cree lo del tráfico: siempre es la misma excusa.", "Irony: they're late, and she doesn't believe the traffic excuse."),
    interpret("U70.L01.a09", P17, "«Porque ‘ya casi’ lleva desde el martes.» ¿Qué le dice a Iván sin decirlo?", OFFICE_BLOCK, ["(tarde|late|atrasad|retras|behind|ya (deber[ií]a|tendr[ií]a)|should|entregu|lo quiere|wants it|hoy|today|no (le )?cree|doesn.t believe|excusa|excuse)"], "Que el reporte está atrasado y que lo quiere ya; no le cree el «ya casi».", "The report is overdue and she wants it now."),
    own(
      "U70.L01.a10",
      P17,
      "*Escribe* lo que cada personaje quería decir, en una oración directa: Iván, Lucía y la licenciada Ortega.",
      DIRECT_MODEL,
      `^${words(18)}(?=.*iv[aá]n)(?=.*luc[ií]a)(?=.*(ortega|licenciada))(?=.*(cubr|recepci|su lugar|turno|viernes))(?=.*(no (puede|puedo|va|voy|acepta|quiere)|compromiso|no le (es )?posible))(?=.*(tarde|no (les )?cre|excusa|mentira|tr[aá]fico))${notCopy(DIRECT_MODEL)}${PARA}$`,
      "What counts: one direct sentence for each (Iván asks her to cover Friday; Lucía can't; Ortega says they're late and she doesn't buy the excuse).",
      { long: true, scene: OFFICE_BLOCK },
    ),
    wrapup(
      "U70.L01.a11",
      ["Three questions: what is said, what is wanted, why it isn't said directly.", "*¿No tendrás tantito…?* asks; *fíjate que…, ahí vemos* refuse; praise the facts contradict is irony."],
      ["Next: how to soften what you say yourself."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U70.L02 — Estrategias de atenuación

const BOSS_MODEL =
  "Licenciada, quería comentarle algo sobre la entrega del viernes. A lo mejor me equivoco, pero como que el plazo está medio apretado para revisar todo bien. ¿Habría forma de moverlo al martes?";
const CHAYO_BLOCK: Block = {
  kind: "dialogue",
  lines: [{ who: "La situación", es: "Son las once de la noche de un martes. Doña Chayo, tu vecina de abajo, tiene la música muy fuerte, como casi todas las noches. Es amable contigo y te regala tamales en Navidad." }],
};
const CHAYO_MODEL =
  "Buenas noches, doña Chayo, disculpe que la moleste tan tarde. Fíjate que… perdón, fíjese que mañana madrugo y la música se oye medio fuerte hasta mi depa. ¿No le importaría bajarle tantito? Muchas gracias, de verdad.";

const L02: Lesson = {
  id: "U70.L02",
  slug: "u70-l02",
  title: "Estrategias de atenuación",
  profile: "GR",
  minutes: "12–14",
  objective: "Soften requests, criticism and refusals with grammar and words, to suit who you're talking to.",
  version: "1",
  after: ["U70.L01"],
  activities: [
    {
      id: "U70.L02.a01",
      kind: "explain",
      step: 2,
      title: "La escalera de la cortesía",
      concepts: [G94, CARD.queriaVerSi, CARD.habriaQue, CARD.medio, CARD.aLoMejor, CARD.noSeSi, CARD.comoVes, CARD.favorcito, CARD.ratito],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Préstame tu coche.", en: "1 · bare command" },
            { es: "¿Me prestas tu coche?", en: "2 · a question" },
            { es: "¿Me podrías prestar tu coche?", en: "3 · conditional" },
            { es: "Quería pedirte un favor: ¿no me prestarías tu coche el sábado?", en: "4 · polite imperfect + negative question" },
            { es: "Fíjate que tengo un problemita… ¿cómo ves si me prestas el coche tantito el sábado?", en: "5 · very soft, among friends (MX)" },
          ],
        },
        { kind: "text", text: "Recursos: **condicional** (*podrías, sería*), **imperfecto de cortesía** (*quería, venía a*), **diminutivos** (*un favorcito, tantito, un ratito*), ***fíjate que, a lo mejor, como que, medio*** + adjetivo (*está medio caro*), **preguntas negativas** (*¿no tendrás…?*), **impersonales** (*habría que revisar* en lugar de *revisa*), ***no sé si…***." },
        { kind: "note", text: "**In English:** hedging makes requests and criticism gentler. Two or three softeners are enough: five in one sentence sounds fake. *¿Cómo ves si…?* and *tantito* are for people you know; with a client, the conditional." },
      ],
    },
    build("U70.L02.a02", G94, "*Ordena* del más directo al más suave.", ["Mándame el reporte.", "¿Me mandas el reporte?", "¿Me podrías mandar el reporte?", "Quería ver si me podías mandar el reporte hoy.", "Fíjate que me lo están pidiendo… ¿cómo ves si me mandas el reporte tantito antes?"], "Command, question, conditional, polite imperfect, very soft."),
    own("U70.L02.a03", G94, "*Suaviza* con el condicional: «¿Me prestas tu coche el sábado?»", "¿Me podrías prestar tu coche el sábado?", `^¿?(me )?podr[ií]as prestar(me)? tu coche`, "*¿Me podrías prestar…?*", { activityType: "GU", step: 4, long: true }),
    own("U70.L02.a04", CARD.medio, "*Suaviza* con *medio*: «El hotel está caro.»", "El hotel está medio caro.", `^el hotel est[aá] medio caro`, "*Medio* + adjective, and *medio* doesn't change.", { activityType: "GU", step: 4, long: true, wrong: [{ answer: "El hotel está media cara", feedback: "*Medio* doesn't change here: *medio caro*.", tag: "medio-concordancia" }] }),
    own("U70.L02.a05", CARD.habriaQue, "*Critica* sin señalar a nadie, con *habría que*: «Revisa estos números.»", "Habría que revisar estos números.", `^habr[ií]a que revisar (estos|los) n[uú]meros`, "*Habría que…*: impersonal, so nobody is accused.", { activityType: "GU", step: 4, long: true }),
    own(
      "U70.L02.a06",
      G94,
      "A tu compañero de equipo (*tú*): «Mándame el archivo.» *Suavízalo*.",
      "¿Me podrías mandar el archivo cuando puedas? Gracias.",
      `^(?=.*${SOFT})${NO_EXCESS}(?=.*archivo)${NO_UD}${PARA}$`,
      "What counts: a softener (*¿me podrías…?, cuando puedas, porfa*) and *tú*.",
      { long: true, activityType: "TS", step: 5, wrong: [{ answer: "Mándame el archivo", feedback: "That's the bare command: soften it (*¿me podrías…?, cuando puedas*).", tag: "imperativo-desnudo" }] },
    ),
    own(
      "U70.L02.a07",
      G94,
      "A tu jefa (*usted*): «Cambie la fecha de la junta.» *Suavízalo*.",
      "Licenciada, no sé si sería posible cambiar la fecha de la junta.",
      `^(?=.*${SOFT})${NO_EXCESS}(?=.*(fecha|junta|reuni[oó]n))${NO_TU}${PARA}$`,
      "What counts: a softener (*no sé si sería posible, ¿podría…?*) and *usted*.",
      { long: true, activityType: "TS", step: 5, wrong: [{ answer: "Cambie la fecha de la junta", feedback: "To your boss, a bare command sounds rude: *no sé si sería posible…*", tag: "imperativo-desnudo" }] },
    ),
    own(
      "U70.L02.a08",
      G94,
      "Al señor Fermín, tu vecino (*usted*): «Su perro ladra toda la noche.» *Suavízalo*.",
      "Disculpe, señor Fermín, fíjese que como que el perro ladra mucho en las noches, ¿no?",
      `^(?=.*${SOFT})${NO_EXCESS}(?=.*perr)${NO_TU}${PARA}$`,
      "What counts: a softener (*disculpe, como que, medio*) and *usted* (*fíjese*, not *fíjate*).",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U70.L02.a09",
      G94,
      "A una amiga (*tú*): «No voy a ir a tu fiesta.» *Rechaza* con tacto.",
      "¡Ay, qué pena! Fíjate que el sábado tengo un compromiso familiar. Pero para la próxima sin falta.",
      `^(?=.*${SOFT}|.*qu[eé] pena)(?=.*${REASON})${NO_UD}${NOT_ROUGH}${PARA}$`,
      "What counts: a softener and a reason or a promise (*fíjate que tengo un compromiso…, para la próxima*).",
      { long: true, activityType: "TS", step: 5, wrong: [{ answer: "No voy a ir a tu fiesta", feedback: "Too blunt among Mexican friends: add a softener and a reason.", tag: "imperativo-desnudo" }] },
    ),
    own(
      "U70.L02.a10",
      G94,
      "A un cliente que no conoces (*usted*): «Pague la factura.» *Suavízalo*.",
      "Le agradecería que nos ayudara con el pago de la factura cuando le sea posible.",
      `^(?=.*${SOFT}|.*le agradecer[ií]a)(?=.*(factura|pago|pagar))${NO_TU}(?!.*${at("(c[oó]mo ves|tantito|porfa)")})${PARA}$`,
      "What counts: a formal softener (*le agradecería que, ¿podría…?*) and *usted*; no *¿cómo ves si…?* with a stranger.",
      { long: true, activityType: "TS", step: 5, wrong: [{ answer: "¿Cómo ves si pagas la factura tantito?", feedback: "*¿Cómo ves si…?* and *tantito* are for people you know; with a client, *le agradecería que…*", tag: "atenuacion-registro" }] },
    ),
    own(
      "U70.L02.a11",
      CARD.comoQue,
      "A tu hermano (*tú*), que cocinó: «La sopa está salada.» *Suavízalo* (pero dilo).",
      "Está riquísima, pero como que le faltó tantito menos sal, ¿no?",
      `^(?=.*${SOFT})${NO_EXCESS}(?=.*sal)${NO_UD}${PARA}$`,
      "What counts: a softener (*como que, medio salada, tantito*), and the criticism still there.",
      {
        long: true,
        activityType: "TS",
        step: 5,
        wrong: [{ answer: "Fíjate que a lo mejor como que medio quería ver si tantito la sopa está un poquito salada", feedback: "Five softeners in one sentence sounds fake: two are enough (*está medio salada, ¿no?*).", tag: "atenuacion-exceso" }],
      },
    ),
    own(
      "U70.L02.a12",
      G94,
      "*Escribe* una crítica atenuada a tu jefa (*usted*): el plazo del proyecto es demasiado corto. Dos recursos, al menos.",
      BOSS_MODEL,
      `^${words(15)}${softN(2)}(?=.*(plazo|fecha|tiempo|entrega|d[ií]as))${NO_TU}${CALM}${notCopy(BOSS_MODEL)}${PARA}$`,
      "What counts: two different softeners (*a lo mejor, medio apretado, ¿habría forma…?*), *usted*, and the real problem: the deadline.",
      { long: true },
    ),
    own(
      "U70.L02.a13",
      G94,
      "*Pídele* a doña Chayo (*usted*) que baje la música, sin ofenderla. Dos recursos, al menos.",
      CHAYO_MODEL,
      `^${words(15)}${softN(2)}(?=.*(m[uú]sica|volumen|baj|ruido|se oye))${NO_TU}${CALM}${notCopy(CHAYO_MODEL)}${PARA}$`,
      "What counts: two softeners, *usted* (*fíjese, ¿no le importaría…?*), and the request about the music.",
      { long: true, scene: CHAYO_BLOCK },
    ),
    wrapup(
      "U70.L02.a14",
      ["Soften with the conditional, the polite imperfect, diminutives, *fíjate que, a lo mejor, como que, medio*, negative questions and *habría que*.", "Two or three are enough; *¿cómo ves si…?* and *tantito* only with people you know."],
      ["Next: saying no to an invitation, here and in Spain."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U70.L03 — Rechazar una invitación aquí y allá [V]

const BBQ =
  "[Mensajes de voz en el grupo «Los del depa», jueves en la noche.] TOÑO: ¡Qué onda! El sábado hago carne asada en mi casa, como a las dos. ¿Se apuntan? RAFA (de visita desde Madrid): Uy, no, imposible, que el domingo madrugo para el vuelo. Otro día. LUCÍA: ¡Ay, qué buena onda, Toño! Fíjate que el sábado como que tengo lo de mi prima… a ver si llego en la tarde, ¿sale? Pero si no, para la próxima sin falta. [Al día siguiente, Toño le habla a Lucía.] TOÑO: Oye, ¿Rafa se enojó conmigo o qué? Me contestó bien seco: «No, imposible». Ni un «qué pena». LUCÍA: No, cómo crees. Así hablan allá; es normal decir que no así, directo. Ayer me mandó un mensaje superbuena onda preguntando por ti. TOÑO: Ah, bueno. ¿Y tú sí vienes? LUCÍA: Pues… ahí vemos. TOÑO: [ríe] O sea que no.";
const BBQ_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Guion: una invitación (con indicaciones entre corchetes)", es: BBQ }] };
const REFUSE_MODEL =
  "Licenciada, muchas gracias por la invitación, qué amable. Fíjese que el viernes en la noche tengo un compromiso familiar que no puedo cambiar. Qué pena, de verdad. Pero para la próxima cuente conmigo sin falta.";

const L03: Lesson = {
  id: "U70.L03",
  slug: "u70-l03",
  title: "Rechazar una invitación aquí y allá",
  profile: "CO",
  minutes: "10–12",
  objective: "Recognise how people turn down an invitation in Mexico and in Spain, and why a direct no can be normal in one place and blunt in another.",
  version: "1",
  after: ["U70.L02"],
  activities: [
    {
      id: "U70.L03.a01",
      kind: "explain",
      step: 3,
      title: "Un «no» en cada lugar",
      concepts: [P09, CARD.quePena, CARD.compromiso, CARD.sinFalta, CARD.ahiVemos, CARD.aVerSiLlego, CARD.imposible, CARD.madrugar, CARD.buenaOnda],
      blocks: [
        { kind: "text", text: "**En México**, el rechazo suele llevar agradecimiento, explicación y una promesa vaga: *¡Ay, qué pena! Fíjate que tengo un compromiso, pero para la próxima sin falta.* ***Ahí vemos*** y ***a ver si llego*** suelen ser un «no»." },
        { kind: "text", text: "**En Madrid**, un rechazo más directo es normal y no es grosero: *No puedo, tengo cena. Otro día.* (*Madrugo*: me levanto muy temprano.)" },
        { kind: "note", text: "**In English:** neither way is more polite: each is courteous where it's used. The mistake is judging the other as rude or as fake. *Ahí vemos* and *a ver si llego* are central Mexican [V]." },
      ],
    },
    pick("U70.L03.a02", P09, "«¡Ay, qué pena! Fíjate que tengo lo de mi prima… pero para la próxima sin falta.» ¿Dónde es más típico?", ["En México", "En Madrid"], 0, "Thanks, a reason with *fíjate que* and a vague promise: very Mexican."),
    pick("U70.L03.a03", P09, "«No, imposible, que mañana madrugo. Otro día.» ¿Dónde es más típico?", ["En Madrid", "En México"], 0, "Short and direct, and not rude, in Spain."),
    pick("U70.L03.a04", CARD.ahiVemos, "En México, alguien contesta a tu invitación: «Ahí vemos.» ¿Qué esperas?", ["Que probablemente no venga.", "Que seguro viene."], 0, "*Ahí vemos* is usually a kind no."),
    interpret("U70.L03.a05", P09, "*Lee el guion*. ¿Aceptó Lucía la invitación? ¿Cómo lo sabes?", BBQ_BLOCK, ["(no|probably not|probablemente no|doesn.t|refus|rechaz)", "(ah[ií] vemos|a ver si llego|prima|cousin|o sea que no|f[ií]jate|la pr[oó]xima)"], "No: *a ver si llego* y *ahí vemos* son un «no» amable, y Toño lo entiende (*o sea que no*).", "No: *a ver si llego, ahí vemos*; even Toño says *o sea que no*."),
    interpret("U70.L03.a06", P09, "¿Por qué piensa Toño que Rafa está enojado?", BBQ_BLOCK, ["(seco|dry|direct|cortante|blunt|curt|sin (explica|disculpa|qu[eé] pena)|no dijo qu[eé] pena|no (explic|agradec)|short|imposible)"], "Porque Rafa contestó seco y directo, sin *qué pena* ni promesa: en México eso suena brusco.", "Rafa's no was short and direct, without *qué pena*."),
    interpret("U70.L03.a07", P09, "¿Está enojado Rafa? ¿Cómo lo sabe Lucía?", BBQ_BLOCK, ["(no|not)", "(normal|as[ií] hablan|that.s how|espa[ñn]a|spain|madrid|mensaje|message|buena onda|pregunt)"], "No: así se rechaza en España, y además le mandó un mensaje muy buena onda preguntando por él.", "No: that's how people say no in Spain, and he sent a friendly message.", { not: "^s[ií]\\b" }),
    own(
      "U70.L03.a08",
      CARD.compromiso,
      "Tu jefa te invita a la cena de fin de año del viernes y no puedes ir. *Escribe* un rechazo amable al estilo mexicano (*usted*): agradecimiento, explicación y promesa.",
      REFUSE_MODEL,
      `^${words(15)}(?=.*(gracias|agradezco|qu[eé] amable))(?=.*${REASON})(?=.*(la pr[oó]xima|otra ocasi[oó]n|en otra|cuente conmigo|sin falta|me encantar[ií]a))${NO_TU}${NOT_ROUGH}${notCopy(REFUSE_MODEL)}${PARA}$`,
      "What counts: thanks, a reason (*fíjese que tengo un compromiso…*), a promise (*para la próxima sin falta*) and *usted*.",
      { long: true },
    ),
    wrapup(
      "U70.L03.a09",
      ["In Mexico a no comes with thanks, a reason and a vague promise; *ahí vemos* and *a ver si llego* usually mean no.", "In Spain a short no is normal and not rude."],
      ["Next: one message in three registers."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U70.L04 — Reescribir en tres registros

const INFORMAL_BLOCK: Block = {
  kind: "dialogue",
  lines: [{ who: "Tu mensaje a un amigo", es: "Oye, ahorita no puedo checar el reporte, traigo un montón de chamba. ¿Te lo mando el lunes? Porfa no te enojes 🙏" }],
};
const FORMAL_REWRITE = "Estimada directora: En este momento no me es posible revisar el reporte, ya que tengo varias entregas pendientes. ¿Le parecería bien que se lo enviara el lunes? Le agradezco su comprensión.";
const FRIEND_V =
  "Oye, Dani, perdón, pero fíjate que el jueves no voy a poder llegar a la reunión de las cinco: mi mamá está en el hospital y tengo que acompañarla. ¿Cómo ves si la pasamos al lunes a las diez? Ahí te aviso cómo sigue todo. Gracias por entender.";
const COLLEAGUE_V =
  "Hola, Daniela: Quería avisarte que a lo mejor no voy a poder estar en la reunión del jueves a las cinco, porque tengo una emergencia familiar. ¿Te parecería si la movemos al lunes a las diez? Si no te queda, dime y buscamos otro horario. Gracias y perdón por el cambio.";
const AUTHORITY_V =
  "Estimada licenciada Ruiz: Le escribo para informarle que, por una emergencia familiar, no me será posible asistir a la reunión del jueves a las cinco. Quisiera saber si sería posible pasarla al lunes a las diez. Le agradezco mucho su comprensión y quedo atenta a su respuesta.";
const MEETING = `(?=.*jueves)(?=.*lunes)(?=.*(10|diez))(?=.*(5|cinco))`;
const LEN_40_80 = `${words(40)}(?!(\\S+\\s+){85})`;

const L04: Lesson = {
  id: "U70.L04",
  slug: "u70-l04",
  title: "Reescribir en tres registros",
  profile: "ES",
  minutes: "14–16",
  objective: "Say the same thing to a friend, a colleague and someone in authority.",
  version: "1",
  after: ["U70.L03"],
  activities: [
    {
      id: "U70.L04.a01",
      kind: "explain",
      step: 4,
      title: "El mismo mensaje, tres trajes",
      concepts: [G94, CARD.revisar, CARD.checar, CARD.enviar, CARD.informar, CARD.chamba, CARD.ahorita],
      blocks: [
        { kind: "text", text: "El contenido no cambia; cambian **el trato** (*tú / usted*), **el saludo**, **la atenuación** y **las palabras**." },
        {
          kind: "examples",
          items: [
            { es: "checar → revisar", en: "colloquial MX → neutral, formal" },
            { es: "chamba → trabajo", en: "colloquial MX → neutral" },
            { es: "mandar → enviar", en: "everyday → formal" },
            { es: "avisar → informar", en: "everyday → formal" },
            { es: "ahorita → en este momento", en: "colloquial MX → formal" },
          ],
        },
        { kind: "note", text: `**In English:** keep *tú* or *usted* all the way through; no *checar* or *chamba* in an email to a director; and no stiff formal style with a friend. *Checar, chamba, ahorita* are everyday central Mexican [V]. ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U70.L04.a02", CARD.checar, "«¿Me ayudas a checar el correo?» ¿Qué registro es?", ["Coloquial (México)", "Formal"], 0, "*Checar*: everyday Mexican; formal is *revisar*."),
    pick("U70.L04.a03", CARD.informar, "«Le informo que la reunión se cambió al lunes.» ¿Qué registro es?", ["Formal", "Coloquial"], 0, "*Le informo que*: formal, *usted*."),
    pick("U70.L04.a04", CARD.chamba, "En un correo a la directora, ¿qué palabra va?", ["trabajo", "chamba"], 0, "*Chamba* is colloquial: in a formal email, *trabajo*.", { wrong: { 1: { feedback: "*Chamba* is colloquial Mexican: *trabajo* in a formal email.", tag: "registro-coloquial-formal" } } }),
    own(
      "U70.L04.a05",
      CARD.revisar,
      "*Reescribe* este mensaje para la directora (*usted*, formal, sin palabras coloquiales).",
      FORMAL_REWRITE,
      `^${words(15)}(?=.*${at("(revisar|revisi[oó]n|leer)")})(?=.*(envi[aáeé]|entreg|hacerle llegar|haci[eé]ndole llegar))(?=.*lunes)${NO_TU}${NO_COLLOQ}${PARA}$`,
      "What counts: *usted* all the way, *revisar* and *enviar* (not *checar, mandar*), the Monday kept, and no *ahorita, chamba, porfa*.",
      { long: true, scene: INFORMAL_BLOCK, wrong: [{ answer: "Directora, ahorita no puedo checar el reporte, ¿se lo mando el lunes?", feedback: "*Ahorita* and *checar* are colloquial: *en este momento, revisar*.", tag: "registro-coloquial-formal" }] },
    ),
    own(
      "U70.L04.a06",
      G94,
      "**Versión 1 · a un amigo (*tú*), 40–80 palabras:** cancelas la reunión del jueves a las cinco por una emergencia familiar y propones el lunes a las diez.",
      FRIEND_V,
      `^${LEN_40_80}${MEETING}${NO_UD}${notCopy(FRIEND_V)}${PARA}$`,
      "What counts: 40–80 words, *tú* all the way (no *usted*), and the same data: Thursday at five, Monday at ten.",
      { long: true, wrong: [{ answer: "Estimado amigo: Le informo que no me será posible asistir a la reunión del jueves a las cinco por una emergencia familiar. Le propongo el lunes a las diez. Quedo atento a su respuesta y le agradezco de antemano su comprensión y su paciencia en este asunto tan delicado.", feedback: "Too cold for a friend, and *usted*: *oye, fíjate que…*", tag: "registro-frio" }] },
    ),
    own(
      "U70.L04.a07",
      G94,
      "**Versión 2 · a una compañera de trabajo (*tú*), 40–80 palabras:** el mismo mensaje, con dos atenuadores al menos.",
      COLLEAGUE_V,
      `^${LEN_40_80}${MEETING}${softN(2)}${NO_UD}${notCopy(COLLEAGUE_V)}${PARA}$`,
      "What counts: 40–80 words, the same data, *tú* all the way, and two different softeners (*quería avisarte, a lo mejor, ¿te parecería…?*).",
      { long: true },
    ),
    own(
      "U70.L04.a08",
      G94,
      "**Versión 3 · a la directora (*usted*), 40–80 palabras:** el mismo mensaje, formal, con dos atenuadores y sin palabras coloquiales.",
      AUTHORITY_V,
      `^${LEN_40_80}${MEETING}${softN(2)}${NO_TU}${NO_COLLOQ}${notCopy(AUTHORITY_V)}${PARA}$`,
      "Rubric F, points checked now: 40–80 words, the same data, *usted* all the way, two softeners (*quisiera saber si sería posible, le agradezco*) and no *ahorita, checar, porfa, oye*.",
      { long: true, wrong: [{ answer: "Estimada licenciada: Le escribo para avisarle que el jueves a las cinco no voy a poder ir a la reunión porque tengo una emergencia familiar. ¿Puedes pasarla al lunes a las diez? Te lo agradecería mucho y quedo atenta a su respuesta, de verdad muchas gracias por todo.", feedback: "*Usted* and *tú* mixed (*le escribo… ¿puedes…? te lo agradecería*): keep *usted* all the way.", tag: "registro-mezclado" }] },
    ),
    wrapup(
      "U70.L04.a09",
      ["Same facts, three registers: *tú* or *usted* all the way, softeners to suit, and *revisar, enviar, informar, en este momento* for formal writing.", "*Checar, chamba, ahorita* are fine with friends."],
      ["Next: three awkward situations, turn by turn."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U70.L05 — Tres situaciones

const FERMIN = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "El señor Fermín, tu vecino (usted)", es }] });
const HANA = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Hana, tu compañera (tú)", es }] });
const ORTEGA = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "La licenciada Ortega, tu jefa (usted)", es }] });
const F1 = "Ay, señor Fermín, fíjese que sí me cuesta tantito pasar con las cajas ahí, porque salgo con la bici en la mañana. ¿No le importaría dejarlas junto a la escalera?";
const F2 = "Le entiendo, y no se preocupe. Pero, si no es mucha molestia, ¿podríamos ponerlas junto a la escalera aunque sea hoy? Yo le ayudo a moverlas.";
const H1 = "Me gusta mucho cómo organizaste los datos. Nada más, a lo mejor la letra está medio chiquita para la pantalla grande, ¿no? Y yo quitaría unas diapositivas.";
const H2 = "Está muy bien pensada, de verdad. Como que nada más le falta hacer la letra más grande. Si quieres, te ayudo a ajustarla.";
const O1 = "Licenciada, fíjese que el sábado no voy a poder: tengo un compromiso familiar desde hace meses. Qué pena, de verdad.";
const O2 = "Lo entiendo, licenciada. ¿Qué le parece si me quedo el viernes dos horas más, o si le pregunto a Toño si me puede cubrir? Así no se queda nadie sin atender.";

const L05: Lesson = {
  id: "U70.L05",
  slug: "u70-l05",
  title: "Tres situaciones",
  profile: "ES",
  minutes: "14–16",
  objective: "Handle three awkward moments turn by turn: say no, criticise and refuse, with tact.",
  version: "1",
  after: ["U70.L04"],
  activities: [
    {
      id: "U70.L05.a01",
      kind: "explain",
      step: 4,
      title: "Tres escenas con obstáculo",
      concepts: [G94, P17, CARD.tantito, CARD.compromiso],
      blocks: [
        { kind: "text", text: "Tres escenas cortas. En cada una, alguien te pide algo o te pregunta algo incómodo, y luego insiste. Lee, decide **qué quieres conseguir** y contesta." },
        { kind: "text", text: "Lo que cuenta en cada turno: **el mismo trato** (*usted* con el vecino y la jefa, *tú* con Hana), **al menos un atenuador**, y al rechazar, **una explicación o una alternativa**. Sin órdenes desnudas." },
        { kind: "note", text: `**In English:** these turns are written until the scenario partner can answer you live (CC1-9). Say them out loud too: speaking is practice for now. ${RUBRIC_NOTE_C1}` },
      ],
    },
    pick("U70.L05.a02", P17, "Escena 1: el señor Fermín quiere dejar sus cajas en el pasillo, y a ti te estorban. ¿Qué quieres conseguir?", ["Que las ponga en otro lugar, sin pelearte con él.", "Que se dé cuenta de que es un mal vecino."], 0, "Keep the neighbour, move the boxes."),
    turn("U70.L05.a03", G94, "*Contesta* (sí te molesta).", F1, `^(?=.*${SOFT})${NO_EXCESS}(?=.*${REASON}|.*(junto a|en otro lado|en otro lugar|en su|en la entrada|en el patio|estorb|pasar))${NO_TU}${CALM}${NOT_ROUGH}${notCopy(F1)}${PARA}$`, "What counts: *usted*, a softener, and a reason or another place for the boxes.", { long: true, scene: FERMIN("¿No le molesta que deje las cajas aquí en el pasillo tantito?"), wrong: [{ answer: "Sí me molesta, quítelas", feedback: "True, but too blunt for a neighbour: soften it and offer another place.", tag: "imperativo-desnudo" }] }),
    turn("U70.L05.a04", G94, "*Contesta* (sigues sin querer las cajas ahí).", F2, `^(?=.*${SOFT})${NO_EXCESS}(?=.*(junto a|en otro lado|en otro lugar|le ayudo|yo le|aunque sea|mejor|podr[ií]amos|ponerlas|moverlas))${NO_TU}${CALM}${NOT_ROUGH}${notCopy(F2)}${PARA}$`, "What counts: *usted*, a softener, and an alternative (*¿podríamos ponerlas…?, yo le ayudo*).", { long: true, scene: FERMIN("Es nada más hoy, ¿eh? Mañana vienen por ellas.") }),
    pick("U70.L05.a05", P17, "Escena 2: Hana te enseña su presentación para un cliente. La letra es muy chica y tiene demasiadas diapositivas. ¿Qué quieres conseguir?", ["Que la mejore antes de presentarla, sin desanimarla.", "Que sepa que no está bien hecha."], 0, "A useful critique: praise first, then the problem, softly."),
    turn("U70.L05.a06", G94, "*Dale tu opinión*: primero algo bueno, luego el problema.", H1, `^(?=.*(me gusta|est[aá] (muy )?bien|qued[oó] bien|buen trabajo|muy clar|se ve (muy )?bien|excelente|interesante))(?=.*${SOFT})${NO_EXCESS}(?=.*(letra|diapositiva|texto|chic|larg|much[ao]s))${NO_UD}${CALM}${notCopy(H1)}${PARA}$`, "What counts: praise first, a softener (*a lo mejor, medio, yo quitaría*), the real problem, and *tú*.", { long: true, scene: HANA("Ya quedó la presentación para el cliente. ¿Cómo la ves?") }),
    turn("U70.L05.a07", G94, "*Contesta* con honestidad y tacto.", H2, `^(?=.*${SOFT})${NO_EXCESS}(?=.*(letra|diapositiva|texto|cambi|ajust|mejor))(?!^s[ií],? (qued[oó] )?(padr[ií]sima|perfecta|incre[ií]ble)[.!]*$)${NO_UD}${CALM}${notCopy(H2)}${PARA}$`, "What counts: you don't just say yes; a softener and the change still mentioned, with *tú*.", { long: true, scene: HANA("¿Verdad que quedó padrísima?"), wrong: [{ answer: "Sí, quedó padrísima", feedback: "Kind, but it doesn't help her: mention the change softly (*como que nada más le falta…*).", tag: "critica-omitida" }] }),
    pick("U70.L05.a08", P17, "Escena 3: la licenciada Ortega te pide quedarte el sábado, y no puedes. ¿Qué quieres conseguir?", ["Decir que no y ofrecer otra solución.", "Que no te vuelva a pedir nada."], 0, "No, plus an alternative: you stay on good terms."),
    turn("U70.L05.a09", G94, "*Contesta* (no puedes el sábado).", O1, `^(?=.*${SOFT}|.*qu[eé] pena)(?=.*${REASON})${NO_TU}${CALM}${NOT_ROUGH}${notCopy(O1)}${PARA}$`, "What counts: *usted*, a softener (*fíjese que, qué pena*) and a reason.", { long: true, scene: ORTEGA("Oiga, ¿se podría quedar el sábado en la mañana? Hay mucho trabajo atrasado.") }),
    turn("U70.L05.a10", G94, "*Contesta* (sigues sin poder, pero quieres ayudar).", O2, `^(?=.*${SOFT}|.*(lo entiendo|le entiendo|entiendo))(?=.*(qu[eé] le parece|le propongo|podr[ií]a|puedo|me quedo|el viernes|el lunes|le pregunto|en lugar|otro d[ií]a|desde (mi )?casa|cubr))${NO_TU}${CALM}${NOT_ROUGH}${notCopy(O2)}${PARA}$`, "What counts: *usted*, understanding, and an alternative (*¿qué le parece si me quedo el viernes…?*).", { long: true, scene: ORTEGA("Es que no hay nadie más.") }),
    wrapup(
      "U70.L05.a11",
      ["With tact: the same *tú* or *usted*, a softener every turn, and a reason or an alternative when you say no.", "Praise first, then the problem."],
      ["Next: irony in writing, in a newspaper column."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U70.L06 — Una columna irónica

const POTHOLE =
  "Elogio del bache. Por Ramiro Lozano. Quiero agradecer públicamente a la Dirección de Obra Pública por el bache de mi calle, que este mes cumple dos años. Pocos regalos duran tanto. Gracias a él, los vecinos de la calle Fresno hemos aprendido la paciencia: esperamos con calma detrás del coche que baja la velocidad para no caer, y luego esperamos al siguiente. Gracias a él, también, nos conocemos mejor. Antes ni nos saludábamos; ahora, cada vez que alguien se queda atorado, salimos todos a empujar. Así conocí a don Beto, el del número doce, y a su suegra, que empuja mejor que nadie. El bache, además, es un gran educador. Mis hijos ya saben qué es una suspensión y cuánto cuesta una llanta: tres veces lo hemos aprendido este año. Y qué decir de la creatividad: la vecina del ocho le puso una maceta con geranios para que los coches lo vieran, y el de la tienda le colgó un letrero que dice «Atención: el bache sí trabaja». En marzo vinieron a medirlo. Fue un día de fiesta: tres señores con chaleco, una cinta métrica y muchas fotos. Nos prometieron que en dos semanas pondrían asfalto nuevo. Desde entonces el bache ha crecido como un hijo, y la promesa también. Por eso, señores de Obra Pública, les pido que no lo arreglen. ¿Qué haríamos sin él? Perderíamos la paciencia, los vecinos y la creatividad. Eso sí: si un día deciden tapar algo, empiecen por los de la calle de ustedes. A lo mejor así se dan cuenta de lo que se pierden.";
const POTHOLE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Columna · La Voz de Santa María", es: POTHOLE }] };
const COMPLAINT_MODEL =
  "Desde hace dos años hay un hoyo enorme en la calle Fresno. En marzo vinieron a medirlo y nos aseguraron que lo iban a tapar en quince días, pero nadie regresó. Ya se han roto llantas y los vecinos tenemos que empujar coches. Pedimos a la Dirección de Obra Pública que lo repare esta misma semana.";

const L06: Lesson = {
  id: "U70.L06",
  slug: "u70-l06",
  title: "Una columna irónica",
  profile: "CO",
  minutes: "12–14",
  objective: "Recognise irony in writing and explain what the writer is really criticising.",
  version: "1",
  after: ["U70.L01"],
  activities: [
    {
      id: "U70.L06.a01",
      kind: "explain",
      step: 3,
      title: "Cuando el elogio es una queja",
      concepts: [P17, CARD.elogio, CARD.bache, CARD.obraPublica, CARD.asfalto, CARD.paciencia, CARD.promesa, CARD.agradecer],
      blocks: [
        { kind: "text", text: "Señales de **ironía escrita**: elogio exagerado de algo malo (*¡qué maravilla esperar cuarenta minutos el camión!*), comillas (*el «nuevo» parque*), contraste entre lo que se dice y los datos, preguntas retóricas." },
        {
          kind: "examples",
          items: [
            { es: "el bache, el asfalto", en: "the pothole, the road surface" },
            { es: "la obra pública", en: "public works" },
            { es: "el elogio, la promesa, la paciencia", en: "praise, the promise, patience" },
          ],
        },
        { kind: "note", text: "**In English:** the writer means the opposite of the praise. The columnist and the newspaper are invented." },
      ],
    },
    pick("U70.L06.a02", P17, "«Pocos regalos duran tanto.» ¿Es irónica?", ["Sí: el «regalo» es un problema que no arreglan.", "No: le gusta el bache."], 0, "A two-year-old pothole called a gift: irony.", { scene: POTHOLE_BLOCK }),
    pick("U70.L06.a03", P17, "«Mis hijos ya saben cuánto cuesta una llanta: tres veces lo hemos aprendido este año.» ¿Qué dice en realidad?", ["Que el bache les ha roto tres llantas.", "Que sus hijos estudian mecánica."], 0, "The «lesson» is three broken tyres.", { scene: POTHOLE_BLOCK }),
    pick("U70.L06.a04", P17, "«Les pido que no lo arreglen.» ¿Qué pide de verdad?", ["Que lo arreglen.", "Que no lo arreglen."], 0, "Irony: he asks for the opposite of what he wants.", { scene: POTHOLE_BLOCK }),
    interpret("U70.L06.a05", P17, "*Lee la columna*. ¿Qué critica el autor?", POTHOLE_BLOCK, ["(bache|pothole|hoyo|hole|no (lo )?(arregl|tap|repar)|(not|never) fix|abandon|calle|street|promesa|promise)"], "Que el bache lleva dos años sin arreglarse y que no cumplen sus promesas.", "A two-year-old pothole nobody fixes, and broken promises.", { not: "(le gusta|likes it|est[aá] contento|is happy)" }),
    interpret("U70.L06.a06", P17, "¿A quién critica?", POTHOLE_BLOCK, ["(obra p[uú]blica|public works|gobierno|government|autoridad|authorit|ayuntamiento|municipio|council|city hall)"], "A la Dirección de Obra Pública (el gobierno de la ciudad).", "The city's public works department."),
    interpret("U70.L06.a07", P17, "¿Qué frase muestra mejor la ironía? Cítala o explícala.", POTHOLE_BLOCK, ["(regalo|gift|agradecer|thank|educador|educator|llanta|tire|tyre|no lo arreglen|don.t fix|ha crecido|grown|fiesta|party|elogio|praise|paciencia|patience|empuj|push|qu[eé] har[ií]amos)"], "Por ejemplo: «Les pido que no lo arreglen», o «Pocos regalos duran tanto»: dice lo contrario de lo que piensa.", "Any of the praise the facts contradict: the gift, the educator, *no lo arreglen*."),
    interpret("U70.L06.a08", P17, "Al final dice «empiecen por los de la calle de ustedes». ¿Qué insinúa?", POTHOLE_BLOCK, ["(sus calles|their (own )?street|ellos (no )?(tienen|viven)|don.t (have|live)|privilegi|no (sufren|les afecta)|(not|aren.t) affected|ellos mismos|themselves|tambi[eé]n sufr|experience)"], "Que los funcionarios no sufren los baches de la gente; si los tuvieran en su calle, los arreglarían.", "Officials don't live with these potholes; if they did, they'd fix them."),
    own(
      "U70.L06.a09",
      P17,
      "*Reescribe* la idea de la columna sin ironía, como una queja directa a Obra Pública (40–80 palabras).",
      COMPLAINT_MODEL,
      `^${LEN_40_80}(?=.*(bache|hoyo))(?=.*(dos a[ñn]os|marzo|prometi|aseguraron|promesa|dijeron))(?=.*(pedimos|pido|exigimos|solicit|les (pedimos|solicitamos)|que (lo )?(arreglen|reparen|tapen)|repar|arregl))(?!.*${at("(regalo|qu[eé] maravilla|educador|no lo arreglen)")})${noCopyFrom(POTHOLE)}${notCopy(COMPLAINT_MODEL)}${PARA}$`,
      "What counts: 40–80 words, the pothole, the facts (two years, the promise), a direct request to fix it, no irony and no six words in a row from the column.",
      { long: true, scene: POTHOLE_BLOCK },
    ),
    wrapup(
      "U70.L06.a10",
      ["Written irony: exaggerated praise of something bad, quotation marks, facts that contradict the words, rhetorical questions.", "Ask what the writer really wants: here, that they fix the pothole."],
      ["Next: the Unit 70 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U70.L07 — Comprobación de la Unidad 70

const FAMILY =
  "[Comida familiar del domingo.] TÍA MARTHA: ¡Ay, qué bonito vestido! ¿Es nuevo? ¡Qué valiente, con ese color! PRIMA SOFÍA: Gracias, tía… TÍO JORGE: Oye, Memo, ¿y tú no tendrás un ratito el martes? Es que fíjate que la computadora como que no prende, y tú le sabes a eso. MEMO: Uy, tío, el martes como que está difícil… a ver si me doy una vuelta en la semana. ABUELA: Bueno, ¿y quién va a lavar los platos hoy? Porque yo ya estoy grande, ¿eh?";
const FAMILY_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Guion: una comida familiar", es: FAMILY }] };
const NEIGHBOURS = "Grupo «Vecinos Fresno 2»: «Muchas gracias a quien dejó otra vez su basura junto a la puerta. Los gatos de la cuadra están felices y el olor nos acompaña todo el día. Qué detalle. 😊»";
const NEIGHBOURS_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Mensaje en el grupo de los vecinos", es: NEIGHBOURS }] };
const TWO_FRIEND =
  "Oye, Paco, fíjate que este mes como que se me juntaron muchos gastos y no voy a poder pagarte los dos mil hasta el día quince. Perdón, de verdad. ¿Cómo ves? Si te urge, te doy una parte antes.";
const TWO_LANDLORD =
  "Buenas tardes, señor Ramírez. Le escribo para informarle que este mes tuve varios gastos imprevistos y no me será posible pagar la renta completa hasta el día quince. Le agradecería mucho su comprensión. Si le parece bien, podría adelantarle la mitad el día cinco.";

const L07: Lesson = {
  id: "U70.L07",
  slug: "u70-l07",
  title: "Comprobación de la Unidad 70",
  profile: "CP",
  minutes: "14–16",
  objective: "Show, on your own and with new situations, that you can read what isn't said and say difficult things with tact.",
  version: "1",
  after: ["U70.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U70.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 70",
      concepts: [],
      blocks: [
        { kind: "text", text: "Tres partes, sin ayudas: **1)** qué quieren decir de verdad cuatro frases; **2)** suavizar seis mensajes; **3)** un mismo mensaje en dos registros. Puedes hacerla en dos sesiones: tu avance se guarda. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    interpret("U70.L07.a02", P17, "¿Qué quiere decir la tía Martha con «¡Qué valiente, con ese color!»?", FAMILY_BLOCK, ["(no le gusta|doesn.t like|feo|ugly|cr[ií]tica|critic|iron|indirecta|dig|llamativo|loud|no (le )?queda|doesn.t suit|exager)"], "Que no le gusta el color: es una crítica disfrazada de elogio.", "A dig dressed up as a compliment: she doesn't like the colour."),
    interpret("U70.L07.a03", P17, "¿Qué quiere el tío Jorge? ¿Y qué le contesta Memo, en realidad?", FAMILY_BLOCK, ["(computadora|compu|computer|arregl|fix|ayud|help|revis)", "(no|probably not|probablemente no|evasiv|avoid|evita|dif[ií]cil|a ver si)"], "Que Memo le arregle la computadora; Memo le dice que probablemente no (*como que está difícil, a ver si…*).", "He wants Memo to fix his computer; Memo's answer is a soft no."),
    interpret("U70.L07.a04", P17, "«¿Y quién va a lavar los platos hoy? Porque yo ya estoy grande.» ¿Qué pide la abuela?", FAMILY_BLOCK, ["(lav|wash|platos|dishes|alguien|someone|que (los )?laven|no (quiere|va a) lavar|not (going to )?wash|ayud|help)"], "Que alguien más lave los platos; ella no los va a lavar.", "That someone else does the dishes."),
    interpret("U70.L07.a05", P17, "*Lee el mensaje de los vecinos*. ¿Qué quiere decir de verdad?", NEIGHBOURS_BLOCK, ["(basura|trash|rubbish|garbage)", "(no|molest|annoy|enoj|angry|queja|complain|iron|que (no )?(la )?(dejen|saquen|quiten)|stop|olor|smell)"], "Es una queja irónica: está molesto porque alguien deja la basura en la puerta y pide que ya no lo haga.", "An ironic complaint: stop leaving rubbish by the door.", { not: "(agradec[ei]|thank(ful|s)?)(?!.*iron)" }),
    own("U70.L07.a06", G94, "A tu compañero (*tú*): «Contesta el teléfono.» *Suavízalo*.", "¿Me echas la mano con el teléfono, porfa? Estoy con un cliente.", `^(?=.*${SOFT}|.*(me echas la mano|me ayudas))(?=.*tel[eé]fono)${NO_UD}${PARA}$`, "What counts: a softener and *tú*.", { long: true, activityType: "TS", step: 5, wrong: [{ answer: "Contesta el teléfono", feedback: "That's the bare command: soften it.", tag: "imperativo-desnudo" }] }),
    own("U70.L07.a07", G94, "Al director (*usted*): «Su presentación tiene errores.» *Suavízalo*.", "Disculpe, licenciado, a lo mejor me equivoco, pero como que hay un par de datos que habría que revisar.", `^(?=.*${SOFT})${NO_EXCESS}(?=.*(dato|error|cifra|n[uú]mero|presentaci[oó]n|revis|correg))${NO_TU}${CALM}${PARA}$`, "What counts: a softener (*a lo mejor, habría que revisar*) and *usted*.", { long: true, activityType: "TS", step: 5 }),
    own("U70.L07.a08", G94, "A una clienta (*usted*): «Mande los documentos.» *Suavízalo*.", "¿Sería tan amable de enviarnos los documentos cuando le sea posible?", `^(?=.*${SOFT}|.*(ser[ií]a tan amable|le agradecer[ií]a))(?=.*document)${NO_TU}(?!.*${at("(c[oó]mo ves|tantito|porfa)")})${PARA}$`, "What counts: a formal softener and *usted*; no *¿cómo ves si…?* with a client.", { long: true, activityType: "TS", step: 5, wrong: [{ answer: "¿Cómo ves si me mandas los documentos tantito?", feedback: "Too familiar for a client: *¿sería tan amable de enviarnos…?*", tag: "atenuacion-registro" }] }),
    own("U70.L07.a09", G94, "A un amigo (*tú*): «No me gusta tu idea.» *Suavízalo*.", "Mmm, no sé si me convence del todo… a lo mejor si lo hacemos el domingo, ¿no?", `^(?=.*${SOFT})${NO_EXCESS}(?=.*(idea|plan|convence|gusta|no s[eé]))${NO_UD}${PARA}$`, "What counts: a softener (*no sé si me convence, a lo mejor*) and *tú*.", { long: true, activityType: "TS", step: 5 }),
    own("U70.L07.a10", G94, "A la maestra de tu hijo (*usted*): «Ponga menos tarea.» *Suavízalo*.", "Maestra, quería comentarle que a lo mejor la tarea está medio pesada para los niños. ¿Habría forma de dejar un poco menos?", `^(?=.*${SOFT})${NO_EXCESS}(?=.*tarea)${NO_TU}${CALM}${PARA}$`, "What counts: a softener (*quería comentarle, medio pesada, ¿habría forma…?*) and *usted*.", { long: true, activityType: "TS", step: 5, wrong: [{ answer: "Ponga menos tarea", feedback: "A bare command to a teacher: soften it (*quería comentarle que…*).", tag: "imperativo-desnudo" }] }),
    own("U70.L07.a11", G94, "A tu hermana (*tú*): «Devuélveme mi chamarra.» *Suavízalo*.", "Oye, ¿no tendrás por ahí mi chamarra? Es que la voy a necesitar el sábado.", `^(?=.*${SOFT}|.*(oye|es que))(?=.*chamarra)${NO_UD}${PARA}$`, "What counts: a softener (*¿no tendrás…?, es que…*) and *tú*.", { long: true, activityType: "TS", step: 5 }),
    own(
      "U70.L07.a12",
      G94,
      "**Dos registros · 1 de 2.** A un amigo (*tú*), 40–80 palabras: le debes 2,000 pesos y no puedes pagarle hasta el día quince.",
      TWO_FRIEND,
      `^${LEN_40_80}(?=.*(quince|15))(?=.*(2,?000|dos mil|lo que te debo|el dinero|la lana|el pr[eé]stamo))${softN(1)}${NO_UD}${notCopy(TWO_FRIEND)}${PARA}$`,
      "Rubric F, points checked now: 40–80 words, the facts (the money, the 15th), *tú* all the way and a softener.",
      { long: true },
    ),
    own(
      "U70.L07.a13",
      G94,
      "**Dos registros · 2 de 2.** Al dueño del departamento (*usted*), 40–80 palabras: no puedes pagar la renta completa hasta el día quince.",
      TWO_LANDLORD,
      `^${LEN_40_80}(?=.*(quince|15))(?=.*renta)${softN(2)}${NO_TU}${NO_COLLOQ}${notCopy(TWO_LANDLORD)}${PARA}$`,
      "Rubric F, points checked now: 40–80 words, the facts, *usted* all the way, two softeners and no colloquial words.",
      { long: true, wrong: [{ answer: "Buenas tardes, señor Ramírez. Le escribo porque este mes no voy a poder pagar la renta completa hasta el quince, se me juntó mucha chamba y muchos gastos. Porfa no te enojes, ahorita te doy la mitad y lo demás el quince, ¿cómo ves? Gracias por entender, de verdad.", feedback: "*Usted* and *tú* mixed, and *chamba, porfa, ahorita* in a formal message.", tag: "registro-mezclado" }] },
    ),
    wrapup(
      "U70.L07.a14",
      ["Unit 70 check done: reading what isn't said, softening to suit the person, and one message in two registers.", "Anything to reinforce comes back in your reviews."],
      ["Next: humour and double meanings, for recognition."],
    ),
  ],
};

export const UNIT_70: Unit = {
  id: "U70",
  slug: "u70",
  number: 70,
  level: "c1",
  course: "C1.2",
  title: "Decirlo sin decirlo",
  english: "Saying it without saying it",
  purpose:
    "Read indirect requests, soft refusals and irony (¿no tendrás tantito…?, ahí vemos, ¡qué puntual!), soften what you say to suit the person, and say the same thing in three registers.",
  note: "Ahí vemos, a ver si llego, ¿cómo ves si…?, medio + adjective, checar, chamba and ahorita are central Mexican. The contrast with Spain never makes one variety more polite. The people and the column are invented; the scripts are read until their audio is reviewed, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
