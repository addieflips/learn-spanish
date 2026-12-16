// Unit 37 — Lo que vendrá (Course B1.2, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §3, Unidad 37 (U37.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The simple future (G55): regular forms (accent marks count, M5),
// the twelve frequent irregular stems, when Mexico uses it (ir a for plans in
// conversation; the future for predictions, promises and news [V]: the
// future for plans is correct and accepted with a note, never wrong), and
// the future of probability about the present (*¿Dónde estará?*), which
// English doesn't have. *Habrán muchas personas* is heard; *habrá* is the
// model and the plural is accepted with a note (CA2-14).
// B1 language (CB1-3); comprehension answers in Spanish or English (CB1-4);
// open writing checked by target elements, rubric pending (CB1-9). The
// magazine and the festival are made up; the horoscope is humorous.
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { W, build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, strictAccents, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_37_CONTENT_KEY = "sobremesa-lesson-content-u37";

const CARD = {
  aLoMejor: "basico-si-no-y-respuestas-a-lo-mejor",
  talVez: "basico-si-no-y-respuestas-tal-vez",
  seguramente: "medio-adverbios-seguramente",
  prometer: "medio-mas-verbos-3-prometer",
  jurar: "extra-verbos-3-jurar",
  cumplir: "medio-mas-verbos-1-cumplir",
  meta: "medio-ideas-abstractas-meta",
  nublado: "frases-el-tiempo-y-el-clima-esta-nublado",
  queHoraSera: "frases-avanzado-donde-estara-que-hora-sera",
  estaraEnElTrafico: "frases-avanzado-donde-estara-estara-en-el-trafico",
  tendraCuarenta: "frases-avanzado-donde-estara-tendra-unos-cuarenta-anos",
  quienSera: "frases-avanzado-donde-estara-quien-sera-a-esta-hora",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

const IRR_STEM = "(podr|sabr|querr|habr|tendr|pondr|saldr|vendr|har|dir|cabr|valdr|deshar|propondr|mantendr|obtendr)";
const FUT_END = "(é|ás|á|emos|án)";
/** A regular future: the whole infinitive + ending (*hablaré, estará*). */
const FUT_REG = `${W}(ar|er|ir)${FUT_END}`;
/** An irregular future: *tendré, haré, dirán*. */
const FUT_IRR = `${IRR_STEM}${FUT_END}`;
const FUT = `(${FUT_REG}|${FUT_IRR})`;
/** No regularised irregulars (*teneré, haceré, saliré, poderé*). */
const NO_FUT_SLIPS = `(?!.*${at(`(tener|poner|salir|venir|hacer|decir|poder|saber|querer|haber)${FUT_END}`)})`;
/** *Ir a* + infinitive (G14). */
const IR_A = `(voy|vas|va|vamos|van) a (ir|${W}(ar|er|ir))(me|te|se|nos|lo|la|los|las)?`;
/** Other ways of guessing: *a lo mejor* (very Mexican), *seguramente, tal vez*. */
const GUESS = "(a lo mejor|seguramente|tal vez|quiz[aá]s?|probablemente|capaz que|igual)";

const accent = (feedback = "In the future, every ending has an accent mark except *-emos*.") => feedback;
const regularised = (feedback: string) => ({ feedback, tag: "futuro-regularizado" });
const planNote = (answer: string, natural: string) => ({
  answer,
  feedback: `Correct. In a chat about plans, Mexico usually says *${natural}*; the future sounds more formal or sure.`,
  tag: "ir-a-futuro",
});
const newsNote = (answer: string, natural: string) => ({
  answer,
  feedback: `Correct. In a news item or a promise, *${natural}* sounds more natural.`,
  tag: "ir-a-futuro",
});

// ---------------------------------------------------------------------------
// U37.L01

const CITY = "El próximo año abrirán un parque nuevo, lloverá mucho en verano, construirán otra línea del metro y subirán los precios.";
const RESOLUTIONS = "Este año comeré mejor, leeré más y caminaré todos los días.";

const L01: Lesson = {
  id: "U37.L01",
  slug: "u37-l01",
  title: "Hablaré, comeré, viviré",
  profile: "GR",
  minutes: "8–10",
  objective: "Form the future of regular verbs: the whole infinitive + -é, -ás, -á, -emos, -án.",
  version: "1",
  after: ["U36.L04"],
  activities: [
    {
      id: "U37.L01.a01",
      kind: "explain",
      step: 2,
      title: "El futuro",
      concepts: ["G55"],
      blocks: [
        { kind: "text", text: "El futuro se forma con el **infinitivo completo** + **-é, -ás, -á, -emos, -án**. Las mismas terminaciones para *-ar, -er, -ir*: *hablaré, comerás, vivirá*. Todas llevan tilde menos *-emos*." },
        {
          kind: "examples",
          items: [
            { es: "Mañana lloverá en el centro del país.", en: "it will rain" },
            { es: "Algún día viviremos en la playa.", en: "some day we'll live by the beach" },
            { es: "¿Me ayudarás con la mudanza?", en: "will you help me move?" },
            { es: "hablaré / hablé / hablara", en: "will speak / spoke / another form: the accent and the -r- matter" },
          ],
        },
        { kind: "note", text: "**In English:** infinitive + ending = will do. The accent mark counts in this lesson: *hablará* (will speak) is not *hablara*." },
      ],
    },
    write("U37.L01.a02", "G55", "*Hablar*, con *yo*, en futuro:", ["hablaré"], "*Hablar + é = hablaré.*", { activityType: "GU", placeholder: "la forma" }),
    strictAccents(dictation("U37.L01.a03", "G55", "Tomorrow it will rain in the centre of the country.", ["Mañana lloverá en el centro del país."], "*Mañana lloverá en el centro del país.*"), accent(), "futuro-tilde"),
    strictAccents(dictation("U37.L01.a04", "G55", "Will you help me with the move?", ["¿Me ayudarás con la mudanza?"], "*¿Me ayudarás con la mudanza?*"), accent(), "futuro-tilde"),
    strictAccents(write("U37.L01.a05", "G55", "*Comer*, con *tú*:", ["comerás"], "*Comerás.*", { placeholder: "la forma" }), accent(), "futuro-tilde"),
    write("U37.L01.a06", "G55", "*Vivir*, con *nosotros*:", ["viviremos"], "*Viviremos*: *-emos* sin tilde.", {
      placeholder: "la forma",
      wrong: [{ answer: "vivirémos", feedback: "*-emos* no lleva tilde: *viviremos*.", tag: "futuro-tilde" }],
    }),
    strictAccents(write("U37.L01.a07", "G55", "*Escribir*, con *ellos*:", ["escribirán"], "*Escribirán.*", { placeholder: "la forma" }), accent(), "futuro-tilde"),
    strictAccents(
      write("U37.L01.a08", "G55", "*Llamar*, con *yo*:", ["llamaré"], "*Llamar + é = llamaré.*", {
        placeholder: "la forma",
        wrong: [{ answer: "llamé", feedback: "*Llamé* es pasado. Futuro: el infinitivo completo, *llamaré*.", tag: "futuro-sin-infinitivo" }],
      }),
      accent(),
      "futuro-tilde",
    ),
    own(
      "U37.L01.a09",
      "G55",
      "*Escribe* cuatro predicciones para tu ciudad el próximo año, con verbos regulares.",
      CITY,
      `^${times(4, FUT_REG)}${NO_FUT_SLIPS}${notCopy(CITY)}${PARA}$`,
      "What counts: four regular future forms (*abrirán, lloverá, subirán…*).",
      { long: true },
    ),
    own(
      "U37.L01.a10",
      CARD.prometer,
      "*Escribe* tres propósitos de Año Nuevo, con *yo*.",
      RESOLUTIONS,
      `^${times(3, `${W}(ar|er|ir)é`)}${NO_FUT_SLIPS}${notCopy(RESOLUTIONS)}${PARA}$`,
      "What counts: three future forms with *yo* (*comeré, leeré, caminaré*).",
      { long: true },
    ),
    wrapup(
      "U37.L01.a11",
      ["The whole infinitive + *-é, -ás, -á, -emos, -án*.", "Every ending has an accent mark except *-emos*."],
      ["Next: the twelve irregular stems: *tendré, podré, haré…*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U37.L02

const PARTY = "El sábado haré una fiesta. Vendrán mis primos, pondremos música y habrá tacos. Saldremos al jardín y nadie podrá dormir.";
const PROMISES = "Este año haré ejercicio, tendré más paciencia y saldré más con mis amigos.";

const L02: Lesson = {
  id: "U37.L02",
  slug: "u37-l02",
  title: "Tendré, podré, haré",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the twelve frequent irregular future stems.",
  version: "1",
  after: ["U37.L01"],
  activities: [
    {
      id: "U37.L02.a01",
      kind: "explain",
      step: 2,
      title: "Raíces irregulares",
      concepts: ["G55"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Pierden la vocal: poder → podr- · saber → sabr- · querer → querr- · haber → habr-", en: "" },
            { es: "La vocal cambia por *d*: tener → tendr- · poner → pondr- · salir → saldr- · venir → vendr-", en: "" },
            { es: "Especiales: hacer → har- · decir → dir-", en: "" },
          ],
        },
        { kind: "text", text: "Las terminaciones son las mismas: *tendré, tendrás, tendrá, tendremos, tendrán*. Estas raíces vuelven en el condicional (Unidad 38): apréndelas bien." },
        {
          kind: "examples",
          items: [
            { es: "El sábado habrá una feria en el parque.", en: "*habrá*, also with plural things: *habrá muchas personas*" },
            { es: "No podré ir a la junta.", en: "*la junta* = a work meeting" },
            { es: "¿Qué harás en vacaciones?", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** twelve verbs change their stem, never their endings. Never *teneré, haceré, saliré*." },
      ],
    },
    pick("U37.L02.a02", "G55", "*Salir*, con *yo*:", ["saldré", "saliré"], 0, "*Salir → saldr-.*", { wrong: { 1: regularised("*Salir* cambia: *saldré*.") } }),
    pick("U37.L02.a03", "G55", "*Hacer*, con *yo*:", ["haré", "haceré"], 0, "*Hacer → har-.*", { wrong: { 1: regularised("*Hacer* cambia: *haré*.") } }),
    write("U37.L02.a04", "G55", "*Tener*, con *nosotros*:", ["tendremos"], "*Tener → tendr-: tendremos.*", { activityType: "GU", placeholder: "la forma", wrong: [{ answer: "teneremos", ...regularised("*Tener* cambia: *tendremos*.") }] }),
    strictAccents(write("U37.L02.a05", "G55", "*Completa*: «No ___ (poder, yo) ir a la junta.»", ["podré"], "*Podré.*", { placeholder: "el verbo", wrong: [{ answer: "poderé", ...regularised("*Poder* pierde la vocal: *podré*.") }] }), accent(), "futuro-tilde"),
    strictAccents(write("U37.L02.a06", "G55", "*Completa*: «Te ___ (decir, yo) la verdad.»", ["diré"], "*Diré.*", { placeholder: "el verbo", wrong: [{ answer: "deciré", ...regularised("*Decir → dir-: diré*.") }] }), accent(), "futuro-tilde"),
    write("U37.L02.a07", "G55", "*Completa*: «El sábado ___ (haber) muchas personas en la feria.»", ["habrá"], "*Habrá*, aunque las personas sean muchas.", {
      placeholder: "el verbo",
      accepted: [{ answer: "habrán", feedback: "You'll hear *habrán* in Mexico; the standard form is *habrá*, like *hay*.", tag: "haber-plural" }],
    }),
    write("U37.L02.a08", "G55", "*Completa*: «___ (salir, nosotros) temprano para no llegar tarde.»", ["Saldremos"], "*Saldremos.*", { placeholder: "el verbo", wrong: [{ answer: "Saliremos", ...regularised("*Salir* cambia: *saldremos*.") }] }),
    strictAccents(write("U37.L02.a09", "G55", "*Completa*: «Mis primos ___ (venir) en diciembre.»", ["vendrán"], "*Vendrán.*", { placeholder: "el verbo", wrong: [{ answer: "venirán", ...regularised("*Venir* cambia: *vendrán*.") }] }), accent(), "futuro-tilde"),
    strictAccents(write("U37.L02.a10", "G55", "*Completa*: «Ellas ___ (comer) en casa de su abuela.»", ["comerán"], "Regular: *comerán*.", { placeholder: "el verbo" }), accent(), "futuro-tilde"),
    own(
      "U37.L02.a11",
      "G55",
      "*Escribe* el plan de tu fiesta del sábado con cuatro verbos irregulares (*haré, vendrán, habrá, pondremos…*).",
      PARTY,
      `^${times(4, FUT_IRR)}${NO_FUT_SLIPS}${notCopy(PARTY)}${PARA}$`,
      "What counts: four irregular futures.",
      { long: true },
    ),
    own(
      "U37.L02.a12",
      CARD.cumplir,
      "*Escribe* tres promesas de Año Nuevo con irregulares (*haré, tendré, saldré…*).",
      PROMISES,
      `^${times(3, FUT_IRR)}${NO_FUT_SLIPS}${notCopy(PROMISES)}${PARA}$`,
      "What counts: three irregular futures.",
      { long: true },
    ),
    wrapup(
      "U37.L02.a13",
      ["*Podr-, sabr-, querr-, habr-; tendr-, pondr-, saldr-, vendr-; har-, dir-.*", "Same endings; *habrá* even with plural things."],
      ["Next: *voy a* or the future? What sounds natural in Mexico."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U37.L03

const WEEKEND = "Este fin voy a ir al cine con Hana y el domingo vamos a comer en casa de mis papás.";
const NOTICE = "Aviso: el lunes no habrá agua de 9 a 2. Los trabajadores revisarán las tuberías.";

const L03: Lesson = {
  id: "U37.L03",
  slug: "u37-l03",
  title: "¿Ir a o futuro?",
  profile: "GR",
  minutes: "9–11",
  objective: "Choose ir a for plans in conversation and the future for predictions, promises and news, as people do in Mexico.",
  version: "1",
  after: ["U37.L02"],
  activities: [
    {
      id: "U37.L03.a01",
      kind: "explain",
      step: 2,
      title: "Voy a ir o iré",
      concepts: ["G55", "G14"],
      blocks: [
        { kind: "text", text: "En la conversación en México, para **planes** se usa casi siempre *ir a*: *El sábado voy a ver a mis papás*. El futuro suena más **seguro, lejano o formal**: predicciones (*Mañana lloverá*), promesas (*Te lo pagaré, te lo juro*), noticias y avisos (*El metro cerrará a las once*). Muchas veces los dos son posibles." },
        { kind: "text", text: "El presente también sirve para planes seguros y cercanos: *Mañana trabajo*." },
        {
          kind: "examples",
          items: [
            { es: "—¿Qué vas a hacer el fin? —Voy a ir a Cuernavaca.", en: "a chat: *ir a*" },
            { es: "La alcaldía inaugurará el parque el lunes.", en: "news: the future" },
            { es: "No te preocupes, te lo devolveré.", en: "a promise: the future" },
          ],
        },
        { kind: "note", text: "**In English:** in Mexican conversation, plans go with *ir a*; the future sounds surer, more distant or more formal (forecasts, promises, news). The future for a plan isn't wrong, just more formal." },
      ],
    },
    pick("U37.L03.a02", "G14", "Un chat con tu amiga: «¿Qué vas a hacer el fin?» ¿Qué suena más natural?", ["Voy a ir a Cuernavaca.", "Iré a Cuernavaca."], 0, "Los dos son correctos; en un chat, *voy a ir* suena más natural."),
    pick("U37.L03.a03", "G55", "Una noticia: «El metro ___ a las once esta noche.» ¿Qué suena más natural?", ["cerrará", "va a cerrar"], 0, "En una noticia o un aviso, el futuro: *cerrará*."),
    pick("U37.L03.a04", CARD.jurar, "Una promesa: «Te lo ___, te lo juro.»", ["pagaré", "pagué"], 0, "Una promesa: *te lo pagaré*. *Pagué* es pasado.", { wrong: { 1: { feedback: "*Pagué* es pasado; para prometer, *pagaré*.", tag: "futuro-sin-infinitivo" } } }),
    write("U37.L03.a05", "G14", "En un chat con tu amiga: «—¿Qué ___ (hacer, tú) el sábado?»", ["vas a hacer"], "En un chat: *¿Qué vas a hacer?*", { placeholder: "el verbo", accepted: [planNote("harás", "¿qué vas a hacer?"), planNote("haces", "¿qué vas a hacer?")] }),
    write("U37.L03.a06", "G14", "Tu respuesta: «—___ (ver, yo) a mis papás.»", ["Voy a ver"], "*Voy a ver a mis papás.*", { placeholder: "el verbo", accepted: [planNote("Veré", "voy a ver"), { answer: "Veo", feedback: "Correct: the present works for a sure, near plan.", tag: "presente-plan" }] }),
    write("U37.L03.a07", "G55", "Una noticia: «El parque ___ (abrir) el próximo lunes, informó la alcaldía.»", ["abrirá"], "Noticia: *abrirá*.", { placeholder: "el verbo", accepted: [newsNote("va a abrir", "abrirá")] }),
    write("U37.L03.a08", CARD.prometer, "Una promesa: «No te preocupes: te lo ___ (devolver, yo) mañana, te lo prometo.»", ["devolveré"], "Promesa: *te lo devolveré*.", { placeholder: "el verbo", accepted: [newsNote("voy a devolver", "devolveré")] }),
    own(
      "U37.L03.a09",
      "G14",
      "*Escribe* en un chat tu plan para el fin de semana (con *ir a*).",
      WEEKEND,
      `^${times(2, IR_A)}${notCopy(WEEKEND)}${PARA}$`,
      "What counts: two plans with *voy a / vamos a* + infinitive.",
      { long: true },
    ),
    own(
      "U37.L03.a10",
      "G55",
      "*Escribe* un aviso para tu edificio o tu colonia (con el futuro).",
      NOTICE,
      `^${words(8)}${times(2, FUT)}${NO_FUT_SLIPS}${notCopy(NOTICE)}${PARA}$`,
      "What counts: two future forms (*habrá, cerrará, revisarán…*).",
      { long: true },
    ),
    wrapup(
      "U37.L03.a11",
      ["Plans in a chat: *voy a…*; forecasts, promises and news: the future.", "Both are often possible; the future sounds more formal."],
      ["Next: the future for guessing about now: *¿Dónde estará?*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U37.L04

const LIGHTS: Block = { kind: "dialogue", lines: [{ who: "Platícame · Lucía", es: "¿Por qué no habrá luz en todo el edificio?" }] };
const LIGHTS_GUESS = "Estarán arreglando algo. A lo mejor es por la lluvia.";
const DINNER: Block = {
  kind: "dialogue",
  lines: [
    { who: "Chat «Cena del viernes» · Hana", es: "Ya son las nueve y Toño no llega. Tampoco contesta." },
    { who: "Lucía", es: "Qué raro… ¿Dónde estará?" },
  ],
};
const THREE_GUESSES = "Estará en el tráfico. A lo mejor se le acabó la pila. O tendrá mucho trabajo.";

const L04: Lesson = {
  id: "U37.L04",
  slug: "u37-l04",
  title: "¿Dónde estará?",
  profile: "GR",
  minutes: "9–11",
  objective: "Guess about the present with the future of probability: ¿Dónde estará? Estará en el tráfico.",
  version: "1",
  after: ["U37.L03"],
  activities: [
    {
      id: "U37.L04.a01",
      kind: "explain",
      step: 2,
      title: "Suponer con el futuro",
      concepts: ["G55"],
      blocks: [
        { kind: "text", text: "Cuando no sabes algo del **presente** y lo supones, el español usa el futuro: *¿Dónde estará Toño?* (= me pregunto dónde está). *Estará en el tráfico* (= probablemente está en el tráfico). En México es muy frecuente en preguntas: *¿Qué hora será? ¿Quién será?* (cuando tocan la puerta)." },
        {
          kind: "examples",
          items: [
            { es: "—No contesta Lucía. —Estará en una junta.", en: "she's probably in a meeting (now)" },
            { es: "¿Cuántos años tendrá la vecina?", en: "I wonder how old she is" },
            { es: "Tocan la puerta: ¿quién será?", en: "who could that be?" },
            { es: "A lo mejor está dormido. · Seguramente está cansado. · Tal vez tiene hambre.", en: "other ways to guess; *a lo mejor* is very Mexican, with the indicative" },
          ],
        },
        { kind: "note", text: "**In English:** the future here is about now: «I wonder…» or «probably…». *Estará en una junta* means she's probably in a meeting, not that she will be." },
      ],
    },
    pick("U37.L04.a02", CARD.estaraEnElTrafico, "«Estará en una junta.» Quiere decir…", ["Probablemente está en una junta ahora.", "Mañana va a estar en una junta."], 0, "Supone el presente: probablemente está en una junta.", {
      wrong: { 1: { feedback: "Aquí el futuro supone algo de **ahora**: probablemente está en una junta.", tag: "probabilidad-literal" } },
    }),
    pick("U37.L04.a03", CARD.queHoraSera, "«¿Qué hora será?» quiere decir…", ["Me pregunto qué hora es.", "¿A qué hora va a ser?"], 0, "*¿Qué hora será?* = I wonder what time it is.", {
      wrong: { 1: { feedback: "Pregunta por la hora de **ahora**: me pregunto qué hora es.", tag: "probabilidad-literal" } },
    }),
    write("U37.L04.a04", CARD.estaraEnElTrafico, "*Cambia* con el futuro: «Probablemente está en el tráfico.»", ["Estará en el tráfico"], "*Probablemente está → estará.*", { activityType: "GU", long: true, placeholder: "con el futuro" }),
    write("U37.L04.a05", CARD.quienSera, "Hay un paquete en tu puerta, sin nombre. *Pregunta*: «¿Qué ___ (ser)?»", ["será"], "*¿Qué será?* = I wonder what it is.", { placeholder: "el verbo" }),
    write("U37.L04.a06", CARD.tendraCuarenta, "La vecina parece de unos cuarenta años. *Supón*: «___ (tener) unos cuarenta años.»", ["Tendrá"], "*Tendrá unos cuarenta años.*", { placeholder: "el verbo", wrong: [{ answer: "Tenerá", ...regularised("*Tener → tendr-: tendrá*.") }] }),
    write("U37.L04.a07", "G55", "Hay música y mucha gente en la casa de enfrente. *Supón*: «___ (haber) una fiesta.»", ["Habrá"], "*Habrá una fiesta.*", { placeholder: "el verbo" }),
    write("U37.L04.a08", "G55", "Toño no contesta. *Supón*: «___ (estar, él) dormido.»", ["Estará"], "*Estará dormido.*", { placeholder: "el verbo" }),
    own(
      "U37.L04.a09",
      "G55",
      "*Contesta* a Lucía con una suposición.",
      LIGHTS_GUESS,
      `^(?=.*(${at(FUT)}|${at(GUESS)}))${NO_FUT_SLIPS}${notCopy(LIGHTS_GUESS)}${PARA}$`,
      "What counts: a guess with the future (*estarán arreglando…, será por…*) or *a lo mejor*.",
      { long: true, scene: LIGHTS },
    ),
    turn(
      "U37.L04.a10",
      "G55",
      "*Escribe* en el chat tres suposiciones sobre Toño.",
      THREE_GUESSES,
      `^${times(3, `(${FUT}|${GUESS})`)}(?=.*${at(FUT)})${NO_FUT_SLIPS}${notCopy(THREE_GUESSES)}${PARA}$`,
      "What counts: three guesses, at least one with the future (*estará, tendrá…*).",
      { long: true, scene: DINNER },
    ),
    wrapup(
      "U37.L04.a11",
      ["*¿Dónde estará?* = I wonder where he is; *estará en el tráfico* = he's probably in traffic.", "*A lo mejor, seguramente, tal vez* guess too."],
      ["Next: a weather forecast and a (not very serious) horoscope."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U37.L05

const FORECAST: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Pronóstico para el Valle de México · Semana del 3 al 9 de junio",
      es: "El lunes y el martes estarán nublados por la mañana, con lluvias por la tarde. La temperatura máxima será de 24 grados y la mínima de 13. El miércoles habrá sol casi todo el día. El jueves llegará un frente frío: la temperatura bajará hasta 8 grados en la noche y habrá chubascos fuertes. Se recomienda llevar paraguas y chamarra. El fin de semana probablemente volverá el sol.",
    },
  ],
};
const HOROSCOPE: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Revista «Café con Estrellas» · Horóscopo de la semana · Tauro",
      es: "Esta semana tendrás muchísimo trabajo y poco tiempo para dormir. No te preocupes: el viernes alguien te invitará a comer… y pagará la cuenta. Amor: una persona de tu pasado te escribirá. ¿Contestarás? Salud: tomarás más café del necesario. Número de la suerte: el 7 (o el que tú quieras).",
    },
  ],
};
const FRIEND_HOROSCOPE = "Hana: esta semana conocerás a alguien interesante, ganarás un poco de dinero, comerás demasiados tacos y el domingo dormirás doce horas.";

const L05: Lesson = {
  id: "U37.L05",
  slug: "u37-l05",
  title: "El pronóstico y el horóscopo",
  profile: "CO",
  minutes: "9–11",
  objective: "Understand texts that predict: a weather forecast and a humorous horoscope, including how sure they are.",
  version: "1",
  after: ["U37.L04"],
  activities: [
    {
      id: "U37.L05.a01",
      kind: "explain",
      step: 1,
      title: "Lo que va a pasar",
      concepts: [],
      blocks: [
        { kind: "text", text: "Al leer una predicción, busca **qué** va a pasar, **cuándo** y **con qué seguridad** (*probablemente, sin duda*)." },
        { kind: "note", text: "Palabras: *nublado* (con nubes), *chubascos* (lluvia fuerte y corta), *el frente frío* (aire frío que llega), *la temperatura máxima / mínima*, *el signo* (Tauro, Leo…), *la suerte*. «Café con Estrellas» es una revista inventada, y su horóscopo es para reír." },
        { kind: "note", text: "**In English:** look for what will happen, when, and how sure the text is. Answer in Spanish or English. The forecast joins as audio once it's reviewed." },
      ],
    },
    read("U37.L05.a02", CARD.nublado, "*Lee el pronóstico y contesta*: ¿qué día hará más frío?", FORECAST, ["(jueves|thursday)"], "El jueves: llegará un frente frío.", "*El jueves llegará un frente frío: la temperatura bajará hasta 8 grados.*"),
    read("U37.L05.a03", "G55", "*Contesta*: ¿cuál será la temperatura máxima el lunes?", FORECAST, ["(24|veinticuatro|twenty four|twenty-four)"], "24 grados.", "*La temperatura máxima será de 24 grados.*", { not: "(13|trece|8|ocho)" }),
    read("U37.L05.a04", "G55", "*Contesta*: ¿qué recomienda llevar?", FORECAST, ["(paraguas|umbrella|chamarra|jacket|coat|abrigo)"], "Paraguas y chamarra.", "*Se recomienda llevar paraguas y chamarra.*"),
    read(
      "U37.L05.a05",
      "G55",
      "*¿Qué ropa llevarías* el jueves? ¿Por qué?",
      FORECAST,
      ["(chamarra|jacket|coat|abrigo|sueter|sweater|paraguas|umbrella|impermeable|raincoat|bufanda|scarf|warm|caliente|botas|boots)"],
      "Una chamarra y un paraguas: hará frío y lloverá fuerte.",
      "Anything warm or for rain counts: 8 degrees at night and heavy showers.",
    ),
    read("U37.L05.a06", "G55", "*Lee el horóscopo y contesta*: ¿qué pasará el viernes?", HOROSCOPE, ["(comer|comida|lunch|eat|dinner|invit|pagar|pay)"], "Alguien te invitará a comer y pagará la cuenta.", "*El viernes alguien te invitará a comer… y pagará la cuenta.*"),
    read(
      "U37.L05.a07",
      "G55",
      "*¿El horóscopo es serio?* ¿Cómo lo sabes?",
      HOROSCOPE,
      ["(no|humor|funny|joke|broma|chist|gracios|divertid|reir|laugh|quieras|want)"],
      "No: es para reír. Por ejemplo, el número de la suerte es «el que tú quieras».",
      "It's humorous: *número de la suerte: el 7 (o el que tú quieras)*, *tomarás más café del necesario*.",
      { not: "(si es serio|yes it is serious|it is serious|es serio)" },
    ),
    bank("U37.L05.a10", "G55", "Una predicción para tu amigo: *Esta semana ___ a alguien interesante.* (*conocer*)", ["conocerá", "conoció", "conocería"], 0, "El horóscopo habla del futuro: *conocerá*."),
    own(
      "U37.L05.a08",
      "G55",
      "*Escribe* el horóscopo de un amigo o una amiga para esta semana: cuatro predicciones.",
      FRIEND_HOROSCOPE,
      `^${words(12)}${times(4, FUT)}${NO_FUT_SLIPS}${notCopy(FRIEND_HOROSCOPE)}${PARA}$`,
      "What counts: four predictions in the future (*conocerás, tendrás, ganarás…*).",
      { long: true },
    ),
    wrapup(
      "U37.L05.a09",
      ["You read a forecast for what, when and how sure, and a horoscope for its humour.", "*Habrá, bajará, llegará, tendrás*: the future predicts."],
      ["Next: your life in ten years."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U37.L06

const TEN_YEARS =
  "El próximo año voy a terminar la maestría y voy a buscar un trabajo en una empresa de diseño. También voy a ahorrar para un viaje a Perú.\n\nEn diez años viviré en Guadalajara, cerca de mi hermana. A lo mejor tendré mi propio negocio, una pequeña tienda de diseño, y trabajaré desde casa algunos días. Hablaré español muy bien y seguramente tendré un perro grande. Mis papás ya estarán jubilados y vendrán a visitarme cada mes. No sé si me casaré, pero sí sé que seré más paciente que ahora. Me prometo una cosa: cada año haré un viaje a un lugar nuevo, aunque sea cerca.";
const HANA = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Hana · La carta para el futuro", es }] });
const PREDICTIONS = "En 2036 viviré en otro país, hablaré tres idiomas y tendré una casa con jardín.";
const REACTION = "¡Qué bonito! Ojalá tengas un perro muy grande.";
const REASON = "Sí, porque siempre he querido vivir cerca del mar y voy a estudiar mucho.";

const L06: Lesson = {
  id: "U37.L06",
  slug: "u37-l06",
  title: "En diez años",
  profile: "ES",
  minutes: "12–14",
  objective: "Write about your plans and your life in ten years, and comment on predictions with Hana.",
  version: "1",
  after: ["U37.L05"],
  activities: [
    {
      id: "U37.L06.a01",
      kind: "explain",
      step: 5,
      title: "Dentro de diez años",
      concepts: ["G55", "G14"],
      blocks: [
        { kind: "text", text: "**Párrafo 1:** tus planes seguros (*voy a…*). **Párrafo 2:** cómo imaginas tu vida en diez años (*viviré, tendré, a lo mejor…*). Cierra con una promesa a ti mismo." },
        { kind: "text", text: "*El próximo año voy a terminar la maestría. En diez años viviré en Guadalajara; a lo mejor tendré mi propio negocio…*" },
        { kind: "note", text: "**In English:** paragraph 1, your sure plans with *ir a*; paragraph 2, your life in ten years with the future and a guess (*a lo mejor*); end with a promise to yourself." },
      ],
    },
    build(
      "U37.L06.a02",
      "G55",
      "*Ordena* el texto: planes, el futuro lejano y la promesa.",
      ["El próximo año voy a terminar la maestría.", "También voy a ahorrar para un viaje.", "En diez años viviré en Guadalajara.", "A lo mejor tendré mi propio negocio.", "Me prometo una cosa: cada año haré un viaje."],
      "Planes con *ir a*, el futuro lejano con el futuro, y la promesa al final.",
    ),
    journal(
      "U37.L06.a03",
      CARD.meta,
      "*Escribe* «Dentro de diez años» (120–160 palabras, dos párrafos): dos planes con *ir a*, tres futuros (uno irregular) y una suposición (*a lo mejor, seguramente…*).",
      TEN_YEARS,
      `^${words(120)}${times(2, IR_A)}${times(3, FUT)}(?=.*${at(FUT_IRR)})(?=.*${at(GUESS)})${NO_FUT_SLIPS}${notCopy(TEN_YEARS)}${PARA}$`,
      "What counts: at least 120 words, *ir a* twice, three futures (one irregular) and a guess. (Rubric pending.)",
    ),
    turn(
      "U37.L06.a04",
      "G55",
      "*Escribe* tres predicciones para la carta.",
      PREDICTIONS,
      `^${times(3, FUT)}${NO_FUT_SLIPS}${notCopy(PREDICTIONS)}${PARA}$`,
      "What counts: three predictions in the future.",
      { long: true, scene: HANA("Escribamos una carta para abrir en 2036. ¿Cuáles son tus tres predicciones?") },
    ),
    turn(
      "U37.L06.a05",
      "G55",
      "*Reacciona* a las predicciones de Hana.",
      REACTION,
      `^(?=.*${at("(qu[eé] (bonito|padre|bien|bueno|lindo|rico)|ojal[aá]|s[ií] (creo|seguro)|claro|me encanta|no creo|en serio|de veras|tal vez|a lo mejor|seguro|seguramente|me gusta|no me digas|qu[eé] envidia)")})${notCopy(REACTION)}.+$`,
      "What counts: a reaction (*¡Qué bonito!, Ojalá, ¿En serio?, No creo…*).",
      { long: true, scene: HANA("Yo creo que en 2036 volveré a Japón, abriré un café y tendré un perro enorme.") },
    ),
    turn(
      "U37.L06.a06",
      "G55",
      "Hana duda de una de tus predicciones. *Contéstale* con una razón.",
      REASON,
      `^(?=.*${at("(porque|ya que|pues|como)")})${notCopy(REASON)}${PARA}$`,
      "What counts: a reason with *porque*.",
      { long: true, scene: HANA("¿Tú crees? ¿De veras vas a vivir en otro país?") },
    ),
    wrapup(
      "U37.L06.a07",
      ["You wrote your plans (*voy a…*) and your life in ten years (*viviré, tendré, a lo mejor…*).", "You reacted to Hana's predictions and gave a reason when she doubted yours.", "Say your plans out loud too: speaking is practice for now."],
      ["Your text is saved in your Journal. Next: the Unit 37 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U37.L07 — check

const FESTIVAL: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Anuncio · Festival Cantera · Zacatecas · Del 12 al 14 de abril",
      es: "Durante tres días, la plaza de armas se llenará de música: habrá bandas de rock, mariachi y música para niños. Los conciertos empezarán a las seis de la tarde. La entrada será gratuita, pero tendrás que registrarte en la página del festival. El domingo, el festival cerrará con fuegos artificiales. Recomendación: lleva chamarra; en Zacatecas las noches son frías, incluso en abril.",
    },
  ],
};
const LATE: Block = { kind: "dialogue", lines: [{ who: "Platícame · Hana", es: "Ya son las 8:30 y Lucía no llega ni contesta…" }] };
const MESSAGE = "¡Hola! Este fin voy a ir al festival de Zacatecas con mis primos. Vamos a salir el viernes temprano y vamos a regresar el domingo en la noche. Te prometo que te traeré algo de allá y te mandaré fotos de los fuegos artificiales.";

const L07: Lesson = {
  id: "U37.L07",
  slug: "u37-l07",
  title: "Comprobación de la Unidad 37",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can form the future, choose ir a or the future, guess with the future and write your plans.",
  version: "1",
  after: ["U37.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U37.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: formas del futuro (las tildes cuentan), el anuncio de un festival, suposiciones sobre una amiga que no llega y un mensaje con tus planes." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    strictAccents(write("U37.L07.a02", "G55", "*Tener*, con *yo*, en futuro:", ["tendré"], "*Tendré.*", { placeholder: "la forma", wrong: [{ answer: "teneré", ...regularised("*Tener → tendr-*.") }] }), accent(), "futuro-tilde"),
    write("U37.L07.a03", "G55", "*Hacer*, con *nosotros*:", ["haremos"], "*Haremos.*", { placeholder: "la forma", wrong: [{ answer: "haceremos", ...regularised("*Hacer → har-*.") }] }),
    strictAccents(write("U37.L07.a04", "G55", "*Salir*, con *ella*:", ["saldrá"], "*Saldrá.*", { placeholder: "la forma", wrong: [{ answer: "salirá", ...regularised("*Salir → saldr-*.") }] }), accent(), "futuro-tilde"),
    strictAccents(write("U37.L07.a05", "G55", "*Estudiar*, con *tú*:", ["estudiarás"], "*Estudiarás.*", { placeholder: "la forma" }), accent(), "futuro-tilde"),
    strictAccents(write("U37.L07.a06", "G55", "*Decir*, con *ellos*:", ["dirán"], "*Dirán.*", { placeholder: "la forma", wrong: [{ answer: "decirán", ...regularised("*Decir → dir-*.") }] }), accent(), "futuro-tilde"),
    strictAccents(write("U37.L07.a07", "G55", "*Vivir*, con *yo*:", ["viviré"], "*Viviré.*", { placeholder: "la forma" }), accent(), "futuro-tilde"),
    read("U37.L07.a08", "G55", "*Lee el anuncio y contesta*: ¿cuándo y dónde será el festival?", FESTIVAL, ["(12|14|abril|april)", "(plaza|zacatecas|square)"], "Del 12 al 14 de abril, en la plaza de armas de Zacatecas.", "*Del 12 al 14 de abril… la plaza de armas.*"),
    read("U37.L07.a09", "G55", "*Contesta*: ¿qué música habrá?", FESTIVAL, ["(rock|mariachi|nin|child|kid)"], "Rock, mariachi y música para niños.", "*Habrá bandas de rock, mariachi y música para niños.*"),
    read("U37.L07.a10", "G55", "*Contesta*: ¿cuánto cuesta entrar, y qué tienes que hacer?", FESTIVAL, ["(gratis|gratuit|free|nada|nothing)", "(regist|sign up|signup|pagina|web|online)"], "Es gratis, pero tienes que registrarte en la página.", "*La entrada será gratuita, pero tendrás que registrarte.*"),
    read("U37.L07.a11", "G55", "*¿Por qué crees que* recomiendan llevar chamarra?", FESTIVAL, ["(frio|cold|noche|night|chilly|fresco)"], "Porque las noches en Zacatecas son frías, aunque sea abril.", "*En Zacatecas las noches son frías, incluso en abril.*"),
    write("U37.L07.a12", "G55", "*Supón*: «___ (estar, ella) en el metro.»", ["Estará"], "*Estará en el metro* = probablemente está.", { placeholder: "el verbo", scene: LATE }),
    write("U37.L07.a13", "G55", "*Supón*: «___ (tener, ella) mucho trabajo.»", ["Tendrá"], "*Tendrá mucho trabajo.*", { placeholder: "el verbo", scene: LATE, wrong: [{ answer: "Tenerá", ...regularised("*Tener → tendr-*.") }] }),
    write("U37.L07.a14", "G55", "*Pregunta*: «¿Dónde ___ (estar, ella)?»", ["estará"], "*¿Dónde estará?* = I wonder where she is.", {
      placeholder: "el verbo",
      scene: LATE,
      wrong: [{ answer: "va a estar", feedback: "Preguntas por **ahora**: *¿dónde estará?*", tag: "probabilidad-literal" }],
    }),
    own(
      "U37.L07.a15",
      "G55",
      "*Escribe* un mensaje a una amiga (60–80 palabras): tus planes para el fin (*ir a*) y una promesa (futuro).",
      MESSAGE,
      `^${words(35)}${times(2, IR_A)}(?=.*${at(FUT)})${NO_FUT_SLIPS}${notCopy(MESSAGE)}${PARA}$`,
      "What counts: two plans with *ir a* and a promise in the future (*te traeré, te llamaré…*).",
      { long: true },
    ),
    wrapup(
      "U37.L07.a16",
      ["Unit 37 check done: the future and its stems, *ir a* or the future, and guessing with *¿dónde estará?*", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 38, *Yo que tú*: the conditional and advice."],
    ),
  ],
};

export const UNIT_37: Unit = {
  id: "U37",
  slug: "u37",
  number: 37,
  level: "b1",
  course: "B1.2",
  title: "Lo que vendrá",
  english: "What's to come",
  purpose:
    "The simple future and when Mexico uses it: ir a for plans in conversation, the future for forecasts, promises and news, and the future for guessing about now (¿Dónde estará?). Then a forecast, a horoscope and your life in ten years.",
  note: "In Mexican conversation, plans usually go with ir a; the future for a plan is correct and accepted with a note. Accent marks count on future forms. Habrán with plural things is heard and accepted with a note; habrá is the model. The magazine and the festival are made up. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
