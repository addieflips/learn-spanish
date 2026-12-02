// Unit 28 — Hazlo así (Course A2.3, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §4, Unidad 28 (U28.L01–L08).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Affirmative commands (G43): regular and irregular tú, usted and ustedes
// (the A1 direction chunks, now as grammar), pronouns attached with the
// accent mark they need (M5: it counts in L04 and the dictations), and
// softening a request in Mexico (P05, P11). Negative commands depend on the
// subjunctive (B1.3.4): no exercise asks for one. Two pronouns (dámelo,
// pruébatelo) are recognised only.
// A2.3 language (CA2-3): explanations in simple Spanish, each followed by
// its English version until «translation on tap» exists.
// Listening parts are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6). The washing machine brand is made up.
import { pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_28_CONTENT_KEY = "sobremesa-lesson-content-u28";

const CARD = {
  venAqui: "frases-medio-mandatos-ven-aqui",
  dimeVerdad: "frases-medio-mandatos-dime-la-verdad",
  hazmeFavor: "frases-medio-mandatos-hazme-un-favor",
  ponloMesa: "frases-medio-mandatos-ponlo-en-la-mesa",
  salTemprano: "frases-medio-mandatos-sal-temprano-para-no-llegar-tarde",
  tenPaciencia: "frases-medio-mandatos-ten-paciencia",
  tenCuidado: "medio-con-los-ninos-ten-cuidado",
  sienteseAqui: "frases-medio-mandatos-sientese-aqui-por-favor-ahorita-lo-atienden",
  pase: "frases-medio-mandatos-pase-esta-abierto",
  espereAqui: "frases-medio-mandatos-espere-aqui-un-momento",
  llameme: "frases-medio-mandatos-llameme-cuando-pueda",
  tomePastillas: "frases-medio-mandatos-tome-dos-pastillas-al-dia",
  pasele: "local-palabras-casuales-pasale-pasele",
  cuidate: "basico-saludos-cuidate",
  sentarse: "basico-verbos-comunes-1-sentarse",
  apurarse: "medio-verbos-de-la-vida-diaria-apurarse",
  tantito: "local-muletillas-y-diminutivos-tantito",
  esperameTantito: "local-muletillas-y-diminutivos-esperame-tantito",
  espereme: "frases-local-de-usted-espereme-tantito",
  apagar: "verbos-accion-apagar",
  prender: "verbos-accion-prender",
  mezclar: "medio-comida-y-cocina-1-mezclar",
  cortar: "basico-verbos-comunes-2-cortar",
  hervir: "medio-comida-y-cocina-1-hervir",
  freir: "medio-comida-y-cocina-1-freir",
  olla: "basico-cocina-y-utensilios-olla",
  sarten: "basico-cocina-y-utensilios-sarten",
  jitomate: "comida-jitomate",
  ingrediente: "medio-comida-y-cocina-1-ingrediente",
  pizca: "medio-comida-y-cocina-1-pizca",
  lavadora: "basico-la-casa-lavadora",
  arroz: "basico-comida-arroz",
  tianguis: "basico-lugares-tianguis",
} as const;

export const UNIT_28_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

/** Common tú commands, regular and irregular (one word, no pronoun). */
const CMD_TU =
  "(riega|abre|cierra|apaga|prende|saca|cambia|compra|lava|limpia|recoge|deja|toma|usa|llama|escribe|come|cuida|barre|revisa|paga|manda|guarda|tira|cocina|juega|duerme|pide|vuelve|piensa|lee|baja|sube|corta|mezcla|pon|ven|haz|di|sal|ten|ve|s[eé]|espera|camina|busca|lleva|trae|calienta|hierve|agrega|echa|sirve|prueba|pela|lic[uú]a|fr[ií]e|cuela|remoja|deja|ayuda|avisa|regresa|cuelga|tiende|dobla|alimenta|checa|marca|contesta)";
/** Common usted commands. */
const CMD_UD = "(siga|tome|d[eé]|cruce|camine|baje|suba|vaya|llegue|pase|busque|toque|entre|voltee|gire|salga|espere|use|llame|pregunte|est[eé]|venga|ponga|haga|diga)";
/** Common ustedes commands. */
const CMD_UDS = "(sigan|tomen|den|crucen|caminen|bajen|suban|vayan|lleguen|pasen|busquen|toquen|entren|volteen|giren|salgan|esperen|usen|llamen|pregunten|est[eé]n|vengan|pongan|hagan|digan)";
/** Tú direction forms that slip into a text meant for usted. */
const NO_TU_DIRECTIONS = `(?!.*${at("(sigue|toma|da vuelta|cruza|camina|baja|sube|ve|pasa|busca|toca|entra|voltea|gira|sal)")})`;
/** A command with a pronoun attached: *sácalo, siéntese, dale, ponlo, dime*. */
const ATTACHED = "([a-zñ]*[áéíóú][a-zñ]*(lo|la|los|las|le|les|me|te|se|nos)|(da|pon|haz|di|ten|ve|sal)(lo|la|los|las|le|les|me|te|nos))";
/** Story connectors (G127). */
const CONNECTOR = "(primero|despu[eé]s|luego|m[aá]s tarde|entonces|al final|cuando|mientras|por [uú]ltimo)";

const tuForm = (feedback: string) => ({ feedback, tag: "mandato-forma-tu" });
const infinitive = (feedback: string) => ({ feedback, tag: "mandato-infinitivo" });
const stem = (feedback: string) => ({ feedback, tag: "mandato-raiz" });
const irregular = (feedback: string) => ({ feedback, tag: "mandato-irregular" });
const voseo = (form: string, standard: string) => ({ answer: form, feedback: `That's the *vos* form, used in Argentina, Central America and elsewhere. In Mexico: *${standard}*.`, tag: "voseo" });
const usted = (feedback: string) => ({ feedback, tag: "mandato-usted" });
const before = (feedback: string) => ({ feedback, tag: "pronombre-antes-mandato" });
const accent = (feedback: string) => ({ feedback, tag: "tilde-mandato" });
const blunt = (feedback: string) => ({ feedback, tag: "mandato-seco" });

/** A tú command from an action (TS). */
const tell = (id: string, concept: string, action: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, concept, `*Dile* a un amigo (*tú*): **${action}**`, answers, explanation, { placeholder: "el mandato", ...extra });
/** An usted or ustedes command from an action (TS). */
const formal = (id: string, who: string, action: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G43", `*Díselo* a ${who}: **${action}**`, answers, explanation, { placeholder: "el mandato", ...extra });

const STRICT = "Here the accent mark counts: *llámame, siéntese, dígale*.";

// ---------------------------------------------------------------------------
// U28.L01

const MOM: Block = {
  kind: "dialogue",
  lines: [{ who: "Transcripción · Una mamá a su hijo", es: "Beto, apaga la tele y escúchame. Primero lava los platos. Luego saca la basura. Cuando termines, haz la tarea. ¡Y llama a tu abuela, que hoy es su cumpleaños!" }],
};

const L01: Lesson = {
  id: "U28.L01",
  slug: "u28-l01",
  title: "Habla, come, escribe: mandatos de tú",
  profile: "GR",
  minutes: "8–10",
  objective: "Form the regular affirmative *tú* command.",
  version: "1",
  after: ["U27.L07"],
  activities: [
    {
      id: "U28.L01.a01",
      kind: "explain",
      step: 1,
      title: "La forma de él",
      concepts: ["G43", CARD.apagar, CARD.prender, CARD.mezclar, CARD.cortar],
      blocks: [
        { kind: "text", text: "Para dar una instrucción a alguien de *tú*, usa la forma de *él / ella* del presente. Los verbos con cambio de raíz lo conservan." },
        {
          kind: "examples",
          items: [
            { es: "él habla → ¡Habla! · él come → ¡Come! · él escribe → ¡Escribe!", en: "" },
            { es: "piensa · vuelve · pide · duerme", en: "stem changes stay (*pensar → piensa*)" },
            { es: "Toma el metro en Insurgentes. · Abre la ventana, por favor.", en: "" },
            { es: "apaga · prende · mezcla · corta", en: "switch off · switch on (*enciende* elsewhere) · mix · cut" },
          ],
        },
        { kind: "note", text: "**In English:** the *tú* command is the *él / ella* form of the present: *habla, come, escribe*; stem changes stay (*piensa, vuelve, pide*). Not the infinitive (*¡Hablar!* only on signs) and not the *tú* form (*hablas*). Use commands with friends and family; with strangers, see Lesson 5. Command = *mandato* (or *imperativo*)." },
      ],
    },
    pick("U28.L01.a02", "G43", "*Completa*: *Tienes que llamar a tu mamá.* → *¡___ a tu mamá!*", ["Llama", "Llamas", "Llamar"], 0, "The *él* form: *¡Llama!*", { wrong: { 1: tuForm("Command: the *él* form, *llama*."), 2: infinitive("Command: *llama*. The infinitive is for signs.") } }),
    pick("U28.L01.a03", "G43", "*Completa* (*pensar*): *¡___ bien antes de contestar!*", ["Piensa", "Pensa"], 0, "*Piensa*: the stem change stays.", { wrong: { 1: stem("*Pensar* changes *e → ie*: *piensa*.") } }),
    read("U28.L01.a04", "G43", "*Lee* (soon: listen) *y contesta*: what must Beto do first and second?", MOM, ["(dish|plato|wash|lava)", "(rubbish|trash|garbage|basura|bin)"], "Wash the dishes, then take out the rubbish.", "*Primero lava los platos. Luego saca la basura.*"),
    tell("U28.L01.a05", "G43", "abrir la ventana", ["Abre la ventana", "Abre la ventana, por favor"], "*Abre.*", { wrong: [{ answer: "Abres la ventana", ...tuForm("Command: *abre*.") }, { answer: "Abrir la ventana", ...infinitive("Command: *abre*.") }] }),
    tell("U28.L01.a06", "G43", "pedir la cuenta", ["Pide la cuenta"], "*Pide*: *e → i*.", { wrong: [{ answer: "Pede la cuenta", ...stem("*Pedir* changes *e → i*: *pide*.") }] }),
    tell("U28.L01.a07", "G43", "volver temprano", ["Vuelve temprano", "Regresa temprano"], "*Vuelve*: *o → ue*.", { wrong: [{ answer: "Volve temprano", ...stem("*Volver* changes *o → ue*: *vuelve*.") }] }),
    tell("U28.L01.a08", CARD.apagar, "apagar la luz", ["Apaga la luz"], "*Apaga la luz.*"),
    tell("U28.L01.a09", CARD.prender, "prender el ventilador", ["Prende el ventilador"], "*Prende* (Mexico).", { accepted: [{ answer: "Enciende el ventilador", feedback: "Correct, used everywhere. In Mexico: *prende*.", tag: "variante-regional" }] }),
    tell("U28.L01.a10", "G43", "tomar el metro en Insurgentes", ["Toma el metro en Insurgentes"], "*Toma el metro.*"),
    own(
      "U28.L01.a11",
      "G43",
      "*Nota* for the person looking after your cat this weekend: five instructions with *tú* (no pronouns yet).",
      "Cambia el agua todos los días. Compra croquetas en la tiendita. Abre la ventana en la mañana. Limpia la caja de arena. Juega un rato con ella.",
      `^${times(4, CMD_TU)}${notCopy("Cambia el agua todos los días. Compra croquetas en la tiendita. Abre la ventana en la mañana. Limpia la caja de arena. Juega un rato con ella.")}${PARA}$`,
      "What counts: four *tú* commands or more (*cambia, compra, abre…*).",
      { long: true, wrong: [{ answer: "Cambiar el agua. Comprar croquetas. Abrir la ventana. Limpiar la caja.", ...infinitive("Talking to a person: *cambia, compra, abre, limpia*.") }] },
    ),
    wrapup("U28.L01.a12", ["*Tú* command = the *él* form: *habla, come, escribe, piensa, pide*.", "With friends and family."], ["Next: *ven, pon, haz, di, sal, ten, ve, sé*."]),
  ],
};

// ---------------------------------------------------------------------------
// U28.L02

const L02: Lesson = {
  id: "U28.L02",
  slug: "u28-l02",
  title: "Ven, pon, haz, di, sal, ten, ve, sé",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the eight irregular *tú* commands.",
  version: "1",
  after: ["U28.L01"],
  activities: [
    {
      id: "U28.L02.a01",
      kind: "explain",
      step: 1,
      title: "Ocho mandatos cortos",
      concepts: ["G43", CARD.venAqui, CARD.dimeVerdad, CARD.hazmeFavor, CARD.salTemprano, CARD.tenPaciencia, CARD.tenCuidado],
      blocks: [
        { kind: "text", text: "Ocho verbos frecuentes tienen un mandato corto. Truco: muchos son el *yo* sin *-go*." },
        {
          kind: "examples",
          items: [
            { es: "venir → ven · poner → pon · salir → sal · tener → ten", en: "*vengo, pongo, salgo, tengo* without *-go*" },
            { es: "hacer → haz · decir → di · ir → ve · ser → sé", en: "" },
            { es: "Ven acá. · Pon la mesa. · Haz la tarea. · Di la verdad.", en: "" },
            { es: "Sal temprano. · Ten cuidado. · Ve por pan. · Sé paciente.", en: "*ir por* = go and get (Mexico)" },
          ],
        },
        { kind: "note", text: "**In English:** eight common verbs have a short *tú* command: *ven, pon, haz, di, sal, ten, ve, sé*. *Ve* (go) looks like *ve* (see), and *sé* (be) like *sé* (I know): context tells you. *Haz* is spelt with *z* (*has* is from *haber*). You may hear *vení, poné* from Argentina or Central America: that's *vos*, not used in Mexico." },
      ],
    },
    pick("U28.L02.a02", "G43", "*Completa* (*hacer*): *¡___ la tarea ya!*", ["Haz", "Hace", "Haces"], 0, "*Haz.*", { wrong: { 1: irregular("*Hacer* has a short command: *haz*."), 2: tuForm("Command: *haz*.") } }),
    tell("U28.L02.a03", CARD.venAqui, "venir acá", ["Ven acá", "Ven aquí", "Ven"], "*Ven.*", { accepted: [voseo("Vení acá", "ven acá")], wrong: [{ answer: "Viene acá", ...irregular("*Venir* → *ven*.") }] }),
    tell("U28.L02.a04", CARD.ponloMesa, "poner la mesa", ["Pon la mesa"], "*Pon.*", { accepted: [voseo("Poné la mesa", "pon la mesa")], wrong: [{ answer: "Pone la mesa", ...irregular("*Poner* → *pon*.") }] }),
    tell("U28.L02.a05", CARD.dimeVerdad, "decir la verdad", ["Di la verdad"], "*Di*, with no accent mark.", { wrong: [{ answer: "Dice la verdad", ...irregular("*Decir* → *di*.") }, { answer: "Dí la verdad", ...accent("One syllable: *di*, no accent mark.") }] }),
    tell("U28.L02.a06", CARD.salTemprano, "salir temprano", ["Sal temprano"], "*Sal.*", { wrong: [{ answer: "Sale temprano", ...irregular("*Salir* → *sal*.") }] }),
    tell("U28.L02.a07", CARD.tenCuidado, "tener cuidado", ["Ten cuidado"], "*Ten cuidado.*", { wrong: [{ answer: "Tiene cuidado", ...irregular("*Tener* → *ten*.") }] }),
    tell("U28.L02.a08", "G43", "ir por pan", ["Ve por pan", "Ve por el pan", "Vete por pan", "Ve a comprar pan"], "*Ve por pan.*", { wrong: [{ answer: "Va por pan", ...irregular("*Ir* → *ve*.") }] }),
    tell("U28.L02.a09", CARD.tenPaciencia, "ser paciente", ["Sé paciente"], "*Sé paciente*, with an accent mark (*se* is a pronoun).", { wrong: [{ answer: "Se paciente", ...accent("*Sé* (be) has an accent mark; *se* is a pronoun.") }, { answer: "Es paciente", ...irregular("*Ser* → *sé*.") }] }),
    tell("U28.L02.a10", CARD.hazmeFavor, "hacer la tarea", ["Haz la tarea"], "*Haz.*", { wrong: [{ answer: "Has la tarea", feedback: "*Haz* with *z*: *has* is from *haber*.", tag: "haz-has" }, { answer: "Hace la tarea", ...irregular("*Hacer* → *haz*.") }] }),
    own(
      "U28.L02.a11",
      "G43",
      "*Mensajes* to your little brother, home alone this afternoon: four instructions, three of them with the short commands.",
      "Ten cuidado con la estufa. Pon la leche en el refri. Haz la tarea antes de las seis. Si sales, ve con tu amigo Leo y ven antes de las ocho.",
      `^(?=(.*?${at("(ven|pon|haz|di|sal|ten|ve|s[eé])")}){3})${notCopy("Ten cuidado con la estufa. Pon la leche en el refri. Haz la tarea antes de las seis. Si sales, ve con tu amigo Leo y ven antes de las ocho.")}${PARA}$`,
      "What counts: three short commands (*ten, pon, haz, ve, ven…*).",
      { long: true },
    ),
    wrapup("U28.L02.a12", ["*Ven, pon, haz, di, sal, ten, ve, sé*.", "*Pongo → pon*: the *yo* without *-go*."], ["Next: *siga, dé vuelta, pásenle*: *usted* and *ustedes*."]),
  ],
};

// ---------------------------------------------------------------------------
// U28.L03

const DIRECTIONS: Block = {
  kind: "dialogue",
  lines: [{ who: "Transcripción · Un policía a una turista", es: "Mire, salga de la estación por la salida 2. Siga derecho tres cuadras y dé vuelta a la derecha en la calle Morelos. El museo está enfrente del parque. Si se pierde, pregunte en la farmacia." }],
};

const L03: Lesson = {
  id: "U28.L03",
  slug: "u28-l03",
  title: "Siga, dé vuelta, pásenle: usted y ustedes",
  profile: "GR",
  minutes: "9–11",
  objective: "Form *usted* and *ustedes* commands, regular and irregular.",
  version: "1",
  after: ["U28.L02"],
  activities: [
    {
      id: "U28.L03.a01",
      kind: "explain",
      step: 1,
      title: "La vocal contraria",
      concepts: ["G43", "G28", "F24", CARD.pase, CARD.pasele, CARD.espereAqui, CARD.tomePastillas, CARD.sienteseAqui],
      blocks: [
        { kind: "text", text: "Ya conoces *siga derecho, dé vuelta, tome asiento*. La regla: toma el *yo* del presente, quita la *-o* y pon la vocal contraria: *-ar → -e*, *-er / -ir → -a*. Para *ustedes*, añade *-n*." },
        {
          kind: "examples",
          items: [
            { es: "tomo → tome · como → coma · salgo → salga · pido → pida", en: "*usted*" },
            { es: "tomen · coman · salgan · pidan · pásenle", en: "*ustedes* (the plural for everyone in Mexico)" },
            { es: "ir → vaya · ser → sea · saber → sepa · dar → dé · estar → esté", en: "irregular; *dé* has an accent mark" },
            { es: "busque · llegue · empiece", en: "spelling, as in *busqué, llegué*" },
          ],
        },
        { kind: "note", text: "**In English:** for *usted*, take the *yo* form, drop *-o*, and switch the vowel (*-ar → -e*, *-er/-ir → -a*): *tome, coma, salga*; add *-n* for *ustedes*. Irregular: *vaya, sea, sepa, dé, esté*. *Vosotros* isn't used in Mexico: *ustedes* is the plural for everyone." },
      ],
    },
    pick("U28.L03.a02", "G43", "*Completa*, to a lady: *Señora, ___ derecho dos cuadras.*", ["siga", "sigue", "seguir"], 0, "*Usted*: *siga*.", { wrong: { 1: usted("*Sigue* is for *tú*; for *usted*: *siga*."), 2: infinitive("Command for *usted*: *siga*.") } }),
    read("U28.L03.a03", "G28", "*Lee* (soon: listen) *y contesta*: which exit, and where does she turn?", DIRECTIONS, ["(2|two|dos)", "(right|derecha|morelos)"], "Exit 2; turn right on Calle Morelos.", "*Salga… por la salida 2… dé vuelta a la derecha en la calle Morelos.*"),
    formal("U28.L03.a04", "a customer (*usted*)", "tomar asiento", ["Tome asiento", "Tome asiento, por favor"], "*Tome asiento.*", { wrong: [{ answer: "Toma asiento", ...usted("For *usted*: *tome*.") }] }),
    formal("U28.L03.a05", "a lady (*usted*)", "ir a la ventanilla 3", ["Vaya a la ventanilla 3", "Vaya a la ventanilla tres"], "*Vaya.*", { wrong: [{ answer: "Va a la ventanilla 3", ...irregular("*Ir* for *usted*: *vaya*.") }, { answer: "Ve a la ventanilla 3", ...usted("*Ve* is for *tú*; for *usted*: *vaya*.") }] }),
    formal("U28.L03.a06", "a driver (*usted*)", "dar vuelta a la izquierda", ["Dé vuelta a la izquierda"], "*Dé vuelta*, with an accent mark.", { wrong: [{ answer: "Da vuelta a la izquierda", ...usted("*Da* is for *tú*; for *usted*: *dé*.") }] }),
    formal("U28.L03.a07", "a patient (*usted*)", "llegar quince minutos antes", ["Llegue quince minutos antes", "Llegue 15 minutos antes"], "*Llegue*, with *u*.", { wrong: [{ answer: "Llege quince minutos antes", feedback: "To keep the hard *g*: *llegue*.", tag: "ortografico-mandato" }] }),
    formal("U28.L03.a08", "two guests at the door (*ustedes*)", "pasar", ["Pasen", "Pásenle", "Pasen, por favor", "Pásenle, por favor"], "*Pasen* / *pásenle* (very Mexican).", { wrong: [{ answer: "Pasan", ...usted("Command for *ustedes*: *pasen*.") }] }),
    formal("U28.L03.a09", "a group (*ustedes*)", "salir por la puerta 2", ["Salgan por la puerta 2", "Salgan por la puerta dos"], "*Salgan*: from *salgo*.", { wrong: [{ answer: "Salen por la puerta 2", ...usted("Command for *ustedes*: *salgan*.") }, { answer: "Salan por la puerta 2", ...irregular("From *salgo*: *salgan*.") }] }),
    own(
      "U28.L03.a10",
      "G43",
      "*Escribe* directions from the nearest metro (or bus stop) to your home for an older lady (*usted*): three steps or more.",
      "Salga del metro por la salida 1. Camine dos cuadras hacia el parque. Cruce la avenida y dé vuelta a la izquierda. Mi casa es la azul, junto a la tiendita.",
      `^${times(3, CMD_UD)}${NO_TU_DIRECTIONS}${notCopy("Salga del metro por la salida 1. Camine dos cuadras hacia el parque. Cruce la avenida y dé vuelta a la izquierda. Mi casa es la azul, junto a la tiendita.")}${PARA}$`,
      "What counts: three *usted* commands (*salga, camine, cruce, dé vuelta…*) and no *tú* forms.",
      { long: true, wrong: [{ answer: "Sal del metro. Camina dos cuadras. Cruza la avenida y da vuelta a la izquierda.", ...usted("For an older lady, *usted*: *salga, camine, cruce, dé vuelta*.") }] },
    ),
    own(
      "U28.L03.a11",
      "G43",
      "*Cartel* for your office entrance: how visitors get to the meeting room (*ustedes*).",
      "Bienvenidos. Suban al segundo piso por la escalera. Sigan por el pasillo y entren en la segunda puerta a la derecha. Esperen ahí, por favor.",
      `^${times(2, CMD_UDS)}${notCopy("Bienvenidos. Suban al segundo piso por la escalera. Sigan por el pasillo y entren en la segunda puerta a la derecha. Esperen ahí, por favor.")}${PARA}$`,
      "What counts: two *ustedes* commands (*suban, sigan, entren…*).",
      { long: true },
    ),
    wrapup("U28.L03.a12", ["*Usted*: *tome, coma, salga, vaya, dé*; *ustedes*: *tomen, coman, salgan, pásenle*.", "From the *yo* form, with the vowel switched."], ["Next: *cómpralo, siéntese, dígale*."]),
  ],
};

// ---------------------------------------------------------------------------
// U28.L04

const L04: Lesson = {
  id: "U28.L04",
  slug: "u28-l04",
  title: "Cómpralo, siéntese, dígale",
  profile: "GR",
  minutes: "9–11",
  objective: "Attach pronouns to an affirmative command and write the accent mark it needs.",
  version: "1",
  after: ["U28.L03"],
  activities: [
    {
      id: "U28.L04.a01",
      kind: "explain",
      step: 1,
      title: "El pronombre al final",
      concepts: ["G43", "G41", "G42", "F23", CARD.sentarse, CARD.cuidate, CARD.apurarse, CARD.llameme],
      blocks: [
        { kind: "text", text: "En los mandatos afirmativos, el pronombre va **pegado al final**. El acento se queda en su lugar, así que muchas veces hay que escribir la tilde." },
        {
          kind: "examples",
          items: [
            { es: "compra → cómpralo · llama → llámame · pasa → pásame", en: "two syllables or more: accent mark" },
            { es: "siéntate · siéntese · siéntense · levántate · cuídate · ¡apúrate!", en: "reflexives" },
            { es: "dígale · tráiganlos", en: "*usted*, *ustedes*" },
            { es: "ponlo · dime · hazlo · dale", en: "one-syllable commands: no accent mark" },
            { es: "dámelo · pruébatelo", en: "two pronouns: just recognise them" },
          ],
        },
        { kind: "note", text: "**In English:** in affirmative commands the pronoun is attached at the end, and the stress stays where it was, so you often need an accent mark: *compra → cómpralo*. One-syllable commands don't: *ponlo, dime, hazlo*. ✗ *Me llama* (for «call me»), ✗ *compralo*, ✗ *pónlo*. Here the accent mark counts." },
      ],
    },
    pick("U28.L04.a02", "G43", "*Completa*, to a visitor: *Señor, ___, por favor.* (sit down)", ["siéntese", "se siente", "sientese"], 0, "*Siéntese*: pronoun at the end, with an accent mark.", { wrong: { 1: before("Affirmative command: the pronoun at the end, *siéntese*."), 2: accent("The stress stays on *sién-*: *siéntese*.") } }),
    strictAccents(dictation("U28.L04.a03", "G43", "Call me tomorrow.", ["Llámame mañana", "Mañana llámame"], "*Llámame.*", { wrong: [{ answer: "Me llama mañana", ...before("Affirmative command: *llámame*.") }] }), STRICT, "tilde-mandato"),
    strictAccents(dictation("U28.L04.a04", "G43", "Sit down, please. (*usted*)", ["Siéntese, por favor", "Siéntese por favor", "Por favor, siéntese"], "*Siéntese.*"), STRICT, "tilde-mandato"),
    strictAccents(dictation("U28.L04.a05", "G42", "Tell him I've arrived. (*usted*)", ["Dígale que ya llegué"], "*Dígale que ya llegué.*"), STRICT, "tilde-mandato"),
    strictAccents(dictation("U28.L04.a06", "G43", "Bring them on Monday. (*ustedes*)", ["Tráiganlos el lunes", "Tráiganlas el lunes"], "*Tráiganlos.*"), STRICT, "tilde-mandato"),
    write("U28.L04.a07", "G43", "*Escribe* in Spanish: «Do it like this.» (*tú*)", ["Hazlo así"], "*Hazlo*: one syllable + pronoun, no accent mark on *haz*.", { wrong: [{ answer: "Házlo así", ...accent("*Hazlo* has no accent mark: *haz* is one syllable.") }, { answer: "Lo haz así", ...before("At the end: *hazlo*.") }] }),
    write("U28.L04.a08", "G41", "*Escribe* in Spanish: «Put it on the table.» (*tú*, the plate)", ["Ponlo en la mesa"], "*Ponlo*, no accent mark.", { wrong: [{ answer: "Pónlo en la mesa", ...accent("*Ponlo*: no accent mark.") }, { answer: "Lo pon en la mesa", ...before("At the end: *ponlo*.") }] }),
    strictAccents(
      write("U28.L04.a09", "G41", "Your friend has your book. *Pídele* to bring it (*tú*, *traer*).", ["Tráelo", "Tráelo, porfa", "Tráelo, por favor", "Tráeme el libro", "Tráemelo"], "*Tráelo.*", { placeholder: "el mandato", wrong: [{ answer: "Lo trae", ...before("At the end: *tráelo*.") }] }),
      STRICT,
      "tilde-mandato",
    ),
    own(
      "U28.L04.a10",
      "G43",
      "*Instrucciones* for a friend who's looking after your dog: three things, two with a pronoun attached (*sácalo, dale, báñalo…*).",
      "Sácalo a pasear a las siete. Dale de comer dos veces al día. El sábado báñalo con el champú azul.",
      `^(?=(.*?${at(ATTACHED)}){2})(?!.*${at("(sacalo|banalo|bañalo|llevalo|compralo|llamame|ponlas|cuidalo|cepillalo|pasealo)")})${notCopy("Sácalo a pasear a las siete. Dale de comer dos veces al día. El sábado báñalo con el champú azul.")}${PARA}$`,
      "What counts: two commands with a pronoun attached, with their accent marks.",
      { long: true },
    ),
    wrapup("U28.L04.a11", ["Pronoun at the end: *cómpralo, siéntese, dígale, tráiganlos*.", "Accent mark when the command has two syllables or more; *ponlo, dime, hazlo* without."], ["Next: *pásame la sal, porfa*: friendly commands."]),
  ],
};

// ---------------------------------------------------------------------------
// U28.L05

const MEAL = (who: string, line: string): Block => ({ kind: "dialogue", lines: [{ who, es: line }] });

const L05: Lesson = {
  id: "U28.L05",
  slug: "u28-l05",
  title: "Pásame la sal, porfa: mandatos amables",
  profile: "PE",
  minutes: "8–10",
  objective: "Choose between a command and a question depending on who you're asking, and soften it.",
  version: "1",
  after: ["U28.L04"],
  activities: [
    {
      id: "U28.L05.a01",
      kind: "explain",
      step: 1,
      title: "Más o menos directo",
      concepts: ["P05", "P11", "F28", CARD.tantito, CARD.esperameTantito, CARD.espereme, CARD.hazmeFavor],
      blocks: [
        { kind: "text", text: "En México, un mandato solo (*Pásame la sal*) está bien en familia o con amigos, sobre todo con *por favor* o *porfa*. Con desconocidos o en un servicio, es más amable una pregunta en presente: *¿Me pasa la sal?*" },
        {
          kind: "examples",
          items: [
            { es: "Mamá, pásame las tortillas, porfa.", en: "family: command + *porfa*" },
            { es: "¿Me pasa la salsa, por favor? · ¿Me ayuda con esto?", en: "a waiter, a stranger: a question with *usted*" },
            { es: "Espérame tantito. · Dame un ratito.", en: "*-ito* softens (*tantito* = a little bit)" },
            { es: "¿Me haces un favor? · ¿Me ayudas a cargar esto?", en: "asking a favour" },
            { es: "¿Serías tan amable de…?", en: "very formal: just recognise it" },
          ],
        },
        { kind: "note", text: "**In English:** in Mexico a bare command is fine with family and friends, especially with *porfa*. With strangers or staff, a question in the present is kinder: *¿Me pasa…?* *Dame un café* to a waiter sounds rude. Diminutives soften (*tantito, ratito*), and so does a soft, rising tone. *Porfa* is casual: not for a formal email." },
      ],
    },
    pick("U28.L05.a02", "P05", "*Elige* the best way to ask a waiter.", ["¿Me pasa la salsa, por favor?", "Pásame la salsa.", "Dame la salsa."], 0, "To a waiter: a question with *usted*.", { wrong: { 1: blunt("To a waiter that sounds rude: *¿Me pasa la salsa, por favor?*"), 2: blunt("To a waiter that sounds rude: *¿Me pasa la salsa, por favor?*") } }),
    own("U28.L05.a03", "P05", "*Pídele* to your mum: pass you the tortillas.", "Mamá, pásame las tortillas, porfa.", `^(?=.*(porfa|por favor|¿))${PARA}$`, "What counts: a command or question with *porfa / por favor*.", { long: true }),
    own("U28.L05.a04", "P05", "*Pídele* to a waiter: bring you another coffee.", "¿Me trae otro café, por favor?", `^(?=.*¿)(?=.*${at("(me|nos) (trae|da|pasa|puede|podr[ií]a|regala)")})(?!.*${at("(tr[aá]eme|dame|p[aá]same)")})${PARA}$`, "What counts: a question with *usted* (*¿Me trae…?*), not a bare command.", {
      long: true,
      wrong: [{ answer: "Tráeme otro café.", ...blunt("To a waiter that sounds rude: *¿Me trae otro café, por favor?*") }],
    }),
    own("U28.L05.a05", "P05", "*Pídele* to your boss: help you with a report.", "Disculpe, ¿me puede ayudar con el reporte cuando tenga un momento?", `^(?=.*¿)(?=.*${at("(me|nos) (ayuda|puede|podr[ií]a)")})(?!.*${at("(ay[uú]dame|puedes|ayudas)")})${PARA}$`, "What counts: a question with *usted* (*¿Me puede ayudar…?*).", { long: true }),
    own("U28.L05.a06", "P03", "*Pídele* to a stranger on the metro: let you through.", "Disculpe, ¿me permite pasar?", `^(?=.*(disculpe|perd[oó]n|con permiso))${PARA}$`, "What counts: *disculpe / con permiso* first.", { long: true, wrong: [{ answer: "Déjame pasar.", ...blunt("To a stranger: *Disculpe, ¿me permite pasar?* or *Con permiso*.") }] }),
    turn("U28.L05.a07", "P11", "*La comida familiar.* Your cousin is next to the salsa. Ask her for it.", "Prima, pásame la salsa, porfa.", `^(?=.*(porfa|por favor|¿))${PARA}$`, "What counts: *pásame… porfa* or *¿me pasas…?*", { long: true, scene: MEAL("Tu prima Vane", "¡Esta salsa está buenísima!") }),
    turn("U28.L05.a08", "P11", "Your aunt offers to get you something. Ask her to wait a moment: you're finishing.", "Espéreme tantito, tía, ya casi termino.", `^(?=.*(tantito|un momento|un ratito|un segundo|un minuto))${PARA}$`, "What counts: *espérame / espéreme tantito*.", { long: true, scene: MEAL("Tu tía Chela", "¿Te sirvo más pozole, mijo?") }),
    turn("U28.L05.a09", "P05", "Your uncle is struggling with a heavy box. Offer help, or ask him to help you carry the table.", "Tío, ¿me ayuda a cargar la mesa?", `^(?=.*¿)(?=.*${at("(me|te|le) (ayuda|ayudas|ayudo|echa|echas)")})${PARA}$`, "What counts: *¿me ayuda…? / ¿le ayudo…?*", { long: true, scene: MEAL("Tu tío Toño", "Uf, esta mesa pesa muchísimo.") }),
    wrapup("U28.L05.a10", ["Family and friends: *pásame…, porfa*. Strangers and staff: *¿Me pasa…, por favor?*", "*Tantito, un ratito* soften."], ["Next: a recipe for *chilaquiles verdes*."]),
  ],
};

// ---------------------------------------------------------------------------
// U28.L06

const RECIPE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Video de cocina · Ingredientes (para cuatro)", es: "Medio kilo de tomate verde, dos chiles serranos, un cuarto de cebolla, un diente de ajo, cilantro, doce tortillas del día anterior, aceite, crema y queso fresco." },
    { who: "Video de cocina · Preparación", es: "Primero hierve los tomates y los chiles en una olla con agua. Cuando estén suaves, licúalos con la cebolla, el ajo, el cilantro y una pizca de sal." },
    { who: "Video de cocina", es: "Luego corta las tortillas en triángulos y fríelas en el sartén hasta que estén doraditas. Pon la salsa en el sartén y báñalas con ella. Al final, sírvelos con crema, queso fresco y un poco de cebolla." },
  ],
};

const L06: Lesson = {
  id: "U28.L06",
  slug: "u28-l06",
  title: "Chilaquiles verdes",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand and follow a recipe.",
  version: "1",
  after: ["U28.L05"],
  activities: [
    {
      id: "U28.L06.a01",
      kind: "explain",
      step: 1,
      title: "Ingredientes y pasos",
      concepts: [CARD.hervir, CARD.freir, CARD.olla, CARD.sarten, CARD.jitomate, CARD.ingrediente, CARD.pizca],
      blocks: [
        { kind: "text", text: "Las recetas tienen dos partes: los ingredientes (cantidades) y la preparación (pasos con mandatos). En las recetas escritas también se usa el infinitivo (*cortar*): las dos formas son normales." },
        {
          kind: "examples",
          items: [
            { es: "hervir · licuar · freír · la olla · el sartén", en: "boil · blend · fry · the pot · the frying pan (*el*, in Mexico)" },
            { es: "el tomate verde · el jitomate", en: "tomatillo · tomato (red), in central Mexico" },
            { es: "el chile serrano · el queso fresco · una pizca de sal", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** a recipe has ingredients (amounts) and steps (commands). Written recipes may use the infinitive too (*cortar*). In central Mexico *tomate verde* is the tomatillo and *jitomate* the red tomato." },
      ],
    },
    build("U28.L06.a02", "G43", "*Ordena* the steps.", ["Hierve los tomates y los chiles.", "Licúalos con la cebolla y el ajo.", "Fríe las tortillas.", "Báñalas con la salsa.", "Sírvelos con crema y queso."], "Boil, blend, fry, pour the sauce, serve."),
    read("U28.L06.a03", CARD.jitomate, "*Lee* (soon: listen) *y contesta*: what goes in the salsa?", RECIPE, ["(tomatillo|tomate verde|green tomato)", "(chile|chili|serrano)"], "Tomatillos, serrano chiles, onion, garlic, coriander and salt.", "*Licúalos con la cebolla, el ajo, el cilantro y una pizca de sal.*"),
    read("U28.L06.a04", CARD.freir, "*Lee y contesta*: what do you do with the tortillas?", RECIPE, ["(cut|corta|triang)", "(fry|fri)"], "Cut them into triangles and fry them until golden.", "*Corta las tortillas en triángulos y fríelas.*"),
    read("U28.L06.a05", "G43", "*Lee y contesta*: what goes on at the end?", RECIPE, ["(cream|crema)", "(cheese|queso)"], "Cream, fresh cheese and a little onion.", "*Sírvelos con crema, queso fresco y un poco de cebolla.*"),
    read("U28.L06.a06", "G43", "*Lee y contesta*: you have no serrano chiles. What could you do?", RECIPE, ["(jalape|other|otro|another|less|menos|without|sin|poblano|chile de arbol|any)"], "Use another green chile (jalapeño), or leave it out for a milder salsa.", "The chile gives the heat; another green chile works, or none for a mild salsa."),
    read("U28.L06.a07", "G43", "*Lee*: what does *báñalas* mean in this recipe?", RECIPE, ["(cover|pour|coat|bathe|drench|soak)"], "Cover them with the salsa.", "*Bañar* = to bathe; in cooking, to cover something with a sauce. *-las* = the tortillas.", { activityType: "TM" }),
    own(
      "U28.L06.a08",
      CARD.ingrediente,
      "*Lista del súper* to make this recipe for six people.",
      "Un kilo de tomate verde, tres chiles serranos, media cebolla, ajo, cilantro, dieciocho tortillas, crema y queso fresco.",
      `^(?=(.*?(tomate|tortilla|chile|crema|queso|cebolla|ajo|cilantro|aceite)){4})${notCopy("Un kilo de tomate verde, tres chiles serranos, media cebolla, ajo, cilantro, dieciocho tortillas, crema y queso fresco.")}${PARA}$`,
      "What counts: four ingredients or more.",
      { long: true },
    ),
    wrapup("U28.L06.a09", ["You followed a recipe: *hierve, licúalos, fríelas, báñalas, sírvelos*.", "*Tomate verde* = tomatillo; *jitomate* = tomato."], ["Next: explain your own recipe."]),
  ],
};

// ---------------------------------------------------------------------------
// U28.L07

const DIEGO = (line: string): Block => ({ kind: "dialogue", lines: [{ who: "Diego, cocinando (por chat)", es: line }] });

const L07: Lesson = {
  id: "U28.L07",
  slug: "u28-l07",
  title: "Tu receta",
  profile: "ES",
  minutes: "12–15",
  objective: "Explain in writing how to make something, and answer questions about it.",
  version: "1",
  after: ["U28.L06"],
  activities: [
    {
      id: "U28.L07.a01",
      kind: "explain",
      step: 1,
      title: "Explicar una receta",
      concepts: ["G43", "G127", "G41", CARD.ingrediente, CARD.pizca],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Guacamole para cuatro.", en: "the dish and how many" },
            { es: "Necesitas: dos aguacates, medio jitomate, cebolla, cilantro, limón y sal al gusto.", en: "ingredients (*al gusto* = to taste)" },
            { es: "Primero corta los aguacates y sácales la pulpa. Luego aplástala con un tenedor…", en: "steps: commands + connectors" },
            { es: "Cuando esté listo, sírvelo con totopos.", en: "*cuando esté* as a set phrase" },
          ],
        },
        { kind: "note", text: "**In English:** name the dish and how many it serves, list the ingredients, give the steps with commands and connectors, and add a tip. Don't mix *tú* and *usted*. Say it aloud too: speaking is practice for now." },
      ],
    },
    build("U28.L07.a02", "G43", "*Ordena* Ana's guacamole.", ["Primero corta los aguacates.", "Luego aplástalos con un tenedor.", "Después agrégales jitomate, cebolla y cilantro.", "Al final ponles limón y sal al gusto."], "*Primero → luego → después → al final.*"),
    turn(
      "U28.L07.a03",
      "G43",
      "*¿Cómo se hace?* Diego wants to make your favourite dish. Tell him the first steps: three commands and two connectors.",
      "Primero lava el arroz y déjalo secar. Luego fríelo en una olla con un poco de aceite. Después agrégale el caldo de jitomate.",
      `^${times(3, `(${CMD_TU}|${ATTACHED})`)}${times(2, CONNECTOR)}${PARA}$`,
      "What counts: three *tú* commands and two connectors.",
      { long: true, scene: DIEGO("¡Hoy cocino yo! ¿Cómo se hace tu platillo favorito? Dime los primeros pasos.") },
    ),
    turn("U28.L07.a04", "G43", "*Contesta*: how much salt (use *ponle*).", "Ponle una pizca, nada más. Pruébalo y, si quieres, ponle más.", `^(?=.*${at(ATTACHED)})${PARA}$`, "What counts: a command with a pronoun (*ponle, échale, pruébalo*).", { long: true, scene: DIEGO("¿Y cuánta sal le pongo?") }),
    turn("U28.L07.a05", "G43", "*Contesta*: should he turn it off yet?", "Todavía no. Espera cinco minutos y luego apágalo.", `^(?=.*${at(`(${CMD_TU}|${ATTACHED})`)})${PARA}$`, "What counts: a command (*espera, apágalo…*).", { long: true, scene: DIEGO("Ya está hirviendo. ¿Ya lo apago?") }),
    journal(
      "U28.L07.a06",
      "G43",
      "*Journal: Mi receta favorita* (about 60–90 words): the dish, for how many, the ingredients, the steps with commands and connectors, and a tip.",
      "Agua de jamaica para seis. Necesitas una taza de flor de jamaica, dos litros de agua y azúcar al gusto. Primero hierve la jamaica en un litro de agua diez minutos. Luego cuélala y agrégale el otro litro de agua fría. Después ponle azúcar y mézclala bien. Al final métela al refri una hora. Consejo: sírvela con mucho hielo.",
      `^${words(40)}${times(5, `(${CMD_TU}|${ATTACHED})`)}${times(3, CONNECTOR)}${notCopy("Agua de jamaica para seis. Necesitas una taza de flor de jamaica, dos litros de agua y azúcar al gusto. Primero hierve la jamaica en un litro de agua diez minutos. Luego cuélala y agrégale el otro litro de agua fría. Después ponle azúcar y mézclala bien. Al final métela al refri una hora. Consejo: sírvela con mucho hielo.")}${PARA}$`,
      "What counts: about 60 words, five commands and three connectors.",
    ),
    wrapup("U28.L07.a07", ["A recipe: *para cuántos, necesitas…, primero…, luego…, al final…*", "Commands with pronouns: *cuélala, ponle, sírvela*."], ["Next: the Unit 28 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U28.L08

const WASHER: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Lavadora Brisa 18 kg · Instrucciones", "1. Separe la ropa blanca de la de color.", "2. Ponga el detergente en el cajón de la izquierda.", "3. Elija el programa y oprima «Inicio».", "No abra la puerta durante el lavado."],
  caption: "Instructions on a washing machine",
};
const NEIGHBOUR: Block = {
  kind: "dialogue",
  lines: [{ who: "Transcripción · Don Raúl, tu vecino", es: "¿Al tianguis? Fácil. Sal del edificio y da vuelta a la izquierda. Camina hasta la iglesia, cruza la avenida y ahí está, en la calle de atrás. Ve temprano, porque a las doce ya no hay fruta." }],
};

const L08: Lesson = {
  id: "U28.L08",
  slug: "u28-l08",
  title: "Comprobación de la Unidad 28",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 28: commands for *tú, usted, ustedes*, with pronouns and accent marks, and friendly requests.",
  version: "1",
  after: ["U28.L07"],
  spacedDays: 1,
  activities: [
    {
      id: "U28.L08.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas, sin pistas. Contesta lo que puedas: nada se bloquea, y lo que necesita más práctica vuelve en tus repasos. En los dictados, la tilde cuenta." },
        { kind: "note", text: "**In English:** new situations, no hints. Nothing is locked. In the dictations, accent marks count." },
      ],
    },
    read("U28.L08.a02", CARD.lavadora, "*Lee y contesta*: what do you do before putting the clothes in?", WASHER, ["(separ|white|blanc|colou?r)"], "Separate the whites from the colours.", "*Separe la ropa blanca de la de color.*"),
    read("U28.L08.a03", CARD.lavadora, "*Lee y contesta*: where does the detergent go?", WASHER, ["(drawer|cajon|left|izquierd|compartment)"], "In the left-hand drawer.", "*En el cajón de la izquierda.*"),
    read("U28.L08.a04", CARD.lavadora, "*Lee y contesta*: what mustn't you do while it's washing?", WASHER, ["(open|abr|door|puerta)"], "Open the door.", "*No abra la puerta durante el lavado.*"),
    read("U28.L08.a05", CARD.tianguis, "*Lee* (soon: listen) *y contesta*: how do you get to the tianguis?", NEIGHBOUR, ["(left|izquierd)", "(church|iglesia|cross|cruza|avenue|avenida)"], "Left out of the building, walk to the church, cross the avenue: it's on the street behind.", "*Da vuelta a la izquierda. Camina hasta la iglesia, cruza la avenida…*"),
    read("U28.L08.a06", CARD.tianguis, "*Lee y contesta*: why should you go early?", NEIGHBOUR, ["(fruit|fruta|twelve|12|doce|noon|run out|no hay)"], "By twelve there's no fruit left.", "*A las doce ya no hay fruta.*"),
    strictAccents(dictation("U28.L08.a07", "G43", "Buy it at the market. (*tú*, the bread)", ["Cómpralo en el mercado"], "*Cómpralo.*", { wrong: [{ answer: "Lo compra en el mercado", ...before("At the end: *cómpralo*.") }] }), STRICT, "tilde-mandato"),
    strictAccents(dictation("U28.L08.a08", "G43", "Hurry up! (*tú*)", ["¡Apúrate!", "Apúrate"], "*Apúrate.*"), STRICT, "tilde-mandato"),
    strictAccents(dictation("U28.L08.a09", "G43", "Wait for me a moment. (*usted*)", ["Espéreme tantito", "Espéreme un momento"], "*Espéreme.*"), STRICT, "tilde-mandato"),
    strictAccents(dictation("U28.L08.a10", "G43", "Tell me the truth. (*tú*)", ["Dime la verdad"], "*Dime*: no accent mark.", { wrong: [{ answer: "Díme la verdad", ...accent("*Dime*: no accent mark.") }] }), STRICT, "tilde-mandato"),
    write("U28.L08.a11", "G43", "*Agua de horchata*, for a group (*ustedes*): *Remoja el arroz toda la noche.* →", ["Remojen el arroz toda la noche"], "*Remojen.*", { placeholder: "para ustedes", wrong: [{ answer: "Remojan el arroz toda la noche", ...usted("Command for *ustedes*: *remojen*.") }] }),
    write("U28.L08.a12", "G43", "(*ustedes*) *Licúalo con canela y agua.* →", ["Licúenlo con canela y agua"], "*Licúenlo.*", { placeholder: "para ustedes", wrong: [{ answer: "Lo licúen con canela y agua", ...before("At the end: *licúenlo*.") }] }),
    write("U28.L08.a13", "G43", "(*ustedes*) *Pon azúcar al gusto.* →", ["Pongan azúcar al gusto"], "*Pongan*, from *pongo*.", { placeholder: "para ustedes", wrong: [{ answer: "Ponen azúcar al gusto", ...usted("Command for *ustedes*: *pongan*.") }, { answer: "Ponan azúcar al gusto", ...irregular("From *pongo*: *pongan*.") }] }),
    own(
      "U28.L08.a14",
      "P05",
      "*En una fiesta*: write what you'd say to (1) your best friend, to pass you a drink; (2) the host's grandmother, to sit down; (3) a waiter, to bring more ice.",
      "Pásame un refresco, porfa. Siéntese aquí, señora, por favor. ¿Nos trae más hielo, por favor?",
      `^(?=.*(porfa|por favor))(?=.*${at("(si[eé]ntese|t[oó]me asiento|pase|siga)")})(?=.*${at("(me|nos) (trae|da|pasa|puede|podr[ií]a)")})${notCopy("Pásame un refresco, porfa. Siéntese aquí, señora, por favor. ¿Nos trae más hielo, por favor?")}${PARA}$`,
      "What counts: a friendly command, an *usted* command for the grandmother, and a question for the waiter.",
      { long: true, wrong: [{ answer: "Pásame un refresco. Siéntate. Tráeme hielo.", ...blunt("For the grandmother and the waiter: *siéntese, señora* and *¿me trae…, por favor?*") }] },
    ),
    wrapup("U28.L08.a15", ["You used Unit 28 in new situations: commands for *tú, usted, ustedes*, pronouns at the end with their accent marks, and friendly requests.", "Anything to reinforce comes back in your reviews."], ["Next: Unit 29, *Citas y trámites*: appointments and paperwork."]),
  ],
};

export const UNIT_28: Unit = {
  id: "U28",
  slug: "u28",
  number: 28,
  level: "a2",
  course: "A2.3",
  title: "Hazlo así",
  english: "Do it like this",
  purpose:
    "Commands: habla, ven, haz; siga, pásenle; cómpralo, siéntese, dígale. How to soften a request in Mexico (¿me pasa…?, porfa, tantito), a recipe for chilaquiles verdes, and explaining your own.",
  note: "Negative commands (no hables) need the subjunctive and come in B1. Accent marks on commands with pronouns count in the dictations. The vos forms (vení, poné) are accepted with a note. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08],
};
