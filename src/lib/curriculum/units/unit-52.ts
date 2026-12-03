// Unit 52 — Dudo que (Course B2.1, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §2, Unidad 52 (U52.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Doubt, probability and denied opinion (G74): *creo que, estoy seguro de
// que* + indicative; *no creo que, dudo que, es posible que, puede que* +
// subjunctive. *A lo mejor* always takes the indicative (very Mexican [V]);
// *quizás, tal vez* take either mood. Then a rumour in the street, and a
// viral post in the family chat (aunt with *usted*, cousin with *tú*).
// Listening stays transcript-only until reviewed audio exists (LG now, AU
// later). *Me late que* is colloquial central Mexico [V]. No real brands:
// «una tienda de conveniencia».
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, read, turn, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { CLITICS, SUBJ_IRR } from "./b1";
import { RUBRIC_NOTE, noIndAfter, subjAfter, subjAfterN } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_52_CONTENT_KEY = "sobremesa-lesson-content-u52";

const CARD = {
  llueva: "frases-avanzado-dudo-que-no-creo-que-llueva-hoy",
  viene: "frases-avanzado-dudo-que-creo-que-viene-manana",
  lleguen: "frases-avanzado-dudo-que-dudo-que-lleguen-a-tiempo",
  quizas: "frases-avanzado-dudo-que-quizas-venga-manana",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Doubt, denial and possibility: they take the subjunctive. */
const DOUBT =
  "(no creo que|no creemos que|no pienso que|no me parece que|no estoy segur[oa] (de )?que|dudo que|dudamos que|no es cierto que|no es verdad que|es posible que|es imposible que|puede que|es probable que|es poco probable que)";
/** Certainty: it takes the indicative (*no creo que* is excluded by the lookbehind). */
const CERT = "(?<!no )(creo que|creemos que|pienso que|me parece que|me late que|estoy segur[oa] (de )?que|es cierto que|es verdad que|es obvio que|no dudo que|seguro que)";
/** Frequent subjunctives that slip in after certainty or *a lo mejor* (*de* without an accent is the preposition). */
const SUBJ_SLIP = `(${SUBJ_IRR.replace("d[eé]|", "dé|")}|llueva|lleguen|llegue|venga|vengan|cierren|cierre|tengas|cueste|sirva)`;
/** No subjunctive after certainty (*creo que sea*). */
const NO_SUBJ_CERT = `(?!.*${at(`${CERT} ${CLITICS}${SUBJ_SLIP}`)})`;
/** No subjunctive after *a lo mejor* (*a lo mejor llegue*). */
const NO_SUBJ_ALM = `(?!.*${at(`a lo mejor ${CLITICS}${SUBJ_SLIP}`)})`;
/** Ways of guessing: adverbs of doubt, *puede que*, and the future of probability (*estará*). */
const PROB = "(a lo mejor|quiz[aá]s?|tal vez|probablemente|puede que|es posible que|me late que|[a-záéíóúñü]+rán?|habr[aá])";
/** A reason that points to a source. */
const SOURCE = "(fuente|p[aá]gina oficial|oficial|comprob[a-záéíóúñü]*|noticiero|peri[oó]dico|otros medios|gobierno|cuenta oficial|desment[a-záéíóúñü]*|confiable|verific[a-záéíóúñü]*)";
/** *Usted* throughout. */
const NO_TU = "(?!.*(^|[ ¿¡,])(t[uú]|tienes|puedes|sabes|quieres|viste|crees|te|ti|tus)(?=[ ,.;:!?]|$))";
/** *Tú* with the cousin: no *usted*. */
const NO_USTED = "(?!.*(^|[ ¿¡,])(usted|ustedes)(?=[ ,.;:!?]|$))";

const doubtInd = (answer: string, form: string) => ({
  answer,
  feedback: `When you deny or doubt, the subjunctive: *${form}*.`,
  tag: "no-creo-indicativo",
});
const certSubj = (answer: string, form: string) => ({
  answer,
  feedback: `When you affirm (*creo que, estoy seguro de que, me parece que*), the indicative: *${form}*.`,
  tag: "creo-subjuntivo",
});
const almSubj = (answer: string, form: string) => ({
  answer,
  feedback: `*A lo mejor* always takes the indicative: *${form}*.`,
  tag: "a-lo-mejor-subjuntivo",
});

// ---------------------------------------------------------------------------
// U52.L01

const CLAIMS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Lo que dicen por ahí", es: "1. Comer de noche engorda el doble. 2. El agua de la llave cura la gripa. 3. En diciembre ya no va a haber tráfico. 4. Los gatos ven fantasmas. 5. Si cruzas los dedos, no llueve." },
  ],
};
const REACT = "No creo que comer de noche engorde el doble. Dudo que el agua de la llave cure la gripa. No es cierto que en diciembre no haya tráfico: hay más. Es posible que los gatos vean algo, pero no fantasmas.";
const RUMOUR = "Uy, no creo que sea cierto. Dudo que suban tanto la renta sin avisar. Creo que es mejor preguntarle al administrador.";

const L01: Lesson = {
  id: "U52.L01",
  slug: "u52-l01",
  title: "No creo que, dudo que",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the subjunctive when you deny or doubt, and the indicative when you're sure.",
  version: "1",
  after: ["U51.L05"],
  activities: [
    {
      id: "U52.L01.a01",
      kind: "explain",
      step: 2,
      title: "La escala de la certeza",
      concepts: ["G74", "G67"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Estoy seguro de que viene. · Creo que va a llover.", en: "you affirm → indicative" },
            { es: "No creo que llueva. · No estoy segura de que sea buena idea.", en: "you deny → subjunctive" },
            { es: "Dudo que lleguen a tiempo.", en: "you doubt → subjunctive" },
            { es: "Es posible que cierren la calle. · Puede que tengas razón.", en: "possible → subjunctive" },
            { es: "No dudo que es verdad.", en: "= I'm sure → indicative (the subjunctive is also heard)" },
          ],
        },
        { kind: "text", text: "Cuando **afirmas**, indicativo. Cuando **niegas o dudas**, subjuntivo. En una pregunta (*¿Crees que…?*) los dos modos son correctos. *Estoy seguro de que*: con *de*; sin *de* se oye mucho en México y no es grave." },
        { kind: "note", text: "**In English:** *creo que* + indicative, *no creo que* + subjunctive." },
      ],
    },
    pick("U52.L01.a02", CARD.llueva, "El cielo está despejado. «No creo que ___ hoy.»", ["llueva", "llueve"], 0, "You deny it: subjunctive.", {
      wrong: { 1: { feedback: "*No creo que* + subjunctive: *llueva*.", tag: "no-creo-indicativo" } },
    }),
    pick("U52.L01.a03", CARD.viene, "«Creo que ___ mañana.»", ["viene", "venga"], 0, "You affirm it: indicative.", {
      wrong: { 1: { feedback: "*Creo que* + indicative: *viene*.", tag: "creo-subjuntivo" } },
    }),
    write("U52.L01.a04", "G74", "*Niega*: «Creo que es buena idea.» → «No creo que…»", ["No creo que sea buena idea"], "*No creo que sea*.", {
      activityType: "GU",
      long: true,
      wrong: [doubtInd("No creo que es buena idea", "no creo que sea")],
    }),
    write("U52.L01.a05", "G74", "*Completa*: «Hay mucho tráfico. Dudo que ___ (llegar, ellos) a tiempo.»", ["lleguen"], "Doubt: *dudo que lleguen*.", { placeholder: "el verbo", wrong: [doubtInd("llegan", "lleguen"), doubtInd("llegarán", "lleguen")] }),
    write("U52.L01.a06", "G74", "*Completa*: «Estoy segura de que ___ (tener, tú) razón.»", ["tienes"], "Certainty: *tienes*.", { placeholder: "el verbo", wrong: [certSubj("tengas", "tienes")] }),
    write("U52.L01.a07", "G74", "*Completa*: «Es posible que ___ (cerrar, ellos) la calle el domingo.»", ["cierren"], "Possible: *cierren*.", { placeholder: "el verbo", wrong: [doubtInd("cierran", "cierren")] }),
    write("U52.L01.a08", "G74", "*Completa*: «Me parece que ___ (ser) un buen plan.»", ["es"], "*Me parece que* affirms: *es*.", { placeholder: "el verbo", wrong: [certSubj("sea", "es")] }),
    write("U52.L01.a09", "G74", "*Completa*: «No es cierto que Toño ___ (haber) renunciado.»", ["haya"], "Denied: *haya renunciado*.", { placeholder: "el verbo", wrong: [doubtInd("ha", "haya")] }),
    write("U52.L01.a10", "G74", "*Completa*: «Es viernes. Puede que no ___ (haber) mesa.»", ["haya"], "Possible: *puede que no haya*.", { placeholder: "el verbo", wrong: [doubtInd("hay", "haya")] }),
    write("U52.L01.a11", "G74", "*Escribe* en español: «I'm sure she's coming.»", ["Estoy seguro de que viene", "Estoy segura de que viene", "Estoy seguro de que va a venir", "Estoy segura de que va a venir"], "*Estoy seguro de que* + indicative.", {
      long: true,
      accepted: [
        { answer: "Estoy seguro que viene", feedback: "Correct, and very common in Mexico. In careful writing: *estoy seguro de que*.", tag: "seguro-sin-de" },
        { answer: "Estoy segura que viene", feedback: "Correct, and very common in Mexico. In careful writing: *estoy segura de que*.", tag: "seguro-sin-de" },
      ],
      wrong: [certSubj("Estoy seguro de que venga", "viene"), certSubj("Estoy segura de que venga", "viene")],
    }),
    own(
      "U52.L01.a12",
      "G74",
      "*Reacciona* a lo que dicen por ahí: al menos tres dudas o negaciones (*No creo que…, Dudo que…, No es cierto que…*).",
      REACT,
      `^${subjAfterN(3, DOUBT)}${noIndAfter(DOUBT)}${NO_SUBJ_CERT}${notCopy(REACT)}${PARA}$`,
      "What counts: three doubts or denials, each with the subjunctive, and the indicative if you affirm something.",
      { long: true, scene: CLAIMS },
    ),
    turn(
      "U52.L01.a13",
      "G74",
      "En el grupo del edificio circula un rumor. *Contesta* con una duda y lo que tú crees.",
      RUMOUR,
      `^(?=.*${subjAfter(DOUBT)})${noIndAfter(DOUBT)}${NO_SUBJ_CERT}${notCopy(RUMOUR)}${PARA}$`,
      "What counts: a doubt or denial with the subjunctive (*no creo que sea…, dudo que…*), and no subjunctive after *creo que*.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Grupo del edificio · Vecina del 3", es: "Dicen que el mes que entra nos suben la renta al doble. ¡Me lo dijo la señora de la tienda!" }] } },
    ),
    wrapup(
      "U52.L01.a14",
      ["Affirm: indicative (*creo que es*). Deny or doubt: subjunctive (*no creo que sea, dudo que*).", "*Es posible que, puede que* + subjunctive."],
      ["Next: *a lo mejor, quizás, tal vez*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U52.L02

const STRANGE = "A lo mejor hay una fiesta. Tal vez el vecino trabaje de noche y apenas llegó. Estará viendo una película con el volumen alto.";
const LATE = "¿Dónde estará Rafa? A lo mejor se quedó dormido. Quizás haya mucho tráfico en el periférico.";

const L02: Lesson = {
  id: "U52.L02",
  slug: "u52-l02",
  title: "A lo mejor, quizás",
  profile: "GR",
  minutes: "8–10",
  objective: "Guess with a lo mejor (indicative) and quizás, tal vez (either mood).",
  version: "1",
  after: ["U52.L01"],
  activities: [
    {
      id: "U52.L02.a01",
      kind: "explain",
      step: 2,
      title: "Maybe…",
      concepts: ["G74"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "A lo mejor llega tarde.", en: "*a lo mejor* + indicative, always (very Mexican)" },
            { es: "Tal vez llegue tarde. · Tal vez llega tarde.", en: "subjunctive: more doubtful; indicative: more likely" },
            { es: "Quizás tengas razón.", en: "*quizás* or *quizá*, either mood" },
            { es: "Llega tarde, tal vez.", en: "after the verb: indicative" },
            { es: "¿Dónde estará? Estará en el tráfico.", en: "the future of probability (Unit 37)" },
          ],
        },
        { kind: "text", text: "*A lo mejor* va siempre con **indicativo**. *Quizás, quizá, tal vez* y *probablemente* aceptan los dos modos: con subjuntivo suena más dudoso. Con *quizás* + indicativo no hay error." },
        { kind: "note", text: "**In English:** *a lo mejor* = maybe, always with the indicative." },
      ],
    },
    pick("U52.L02.a02", "G74", "«A lo mejor ___ tarde.»", ["llega", "llegue"], 0, "*A lo mejor* + indicative.", {
      wrong: { 1: { feedback: "*A lo mejor* always takes the indicative: *llega*.", tag: "a-lo-mejor-subjuntivo" } },
    }),
    pick("U52.L02.a03", CARD.quizas, "«Quizás ___ mañana.» ¿Qué forma es correcta?", ["Las dos: venga o viene", "Solo venga", "Solo viene"], 0, "*Quizás* takes either mood; *venga* sounds more doubtful."),
    write("U52.L02.a04", "G74", "*Completa*: «No contesta. A lo mejor ___ (estar, ella) manejando.»", ["está"], "*A lo mejor está*.", { activityType: "GU", placeholder: "el verbo", wrong: [almSubj("esté", "está")] }),
    write("U52.L02.a05", "G74", "*Completa*: «Tal vez ___ (ser) mejor esperar.»", ["sea", "es"], "Both are correct: *sea* sounds more doubtful, *es* more sure.", { placeholder: "el verbo" }),
    write("U52.L02.a06", "G74", "*Completa*: «¿Dónde estará Rafa? A lo mejor se ___ (quedar) dormido.» (pretérito)", ["quedó"], "*A lo mejor se quedó*.", { placeholder: "el verbo", wrong: [almSubj("quede", "quedó")] }),
    write("U52.L02.a07", "G74", "*Completa*: «No sé dónde están mis llaves. ¿Dónde ___ (estar)?» (futuro de probabilidad)", ["estarán"], "Guessing with the future: *¿Dónde estarán?*", { placeholder: "el verbo" }),
    write("U52.L02.a08", "G74", "*Escribe* en español, con *quizás*: «Maybe you're right.»", ["Quizás tengas razón", "Quizás tienes razón", "Quizá tengas razón", "Quizá tienes razón"], "*Quizás* takes either mood.", {
      long: true,
      accepted: [{ answer: "A lo mejor tienes razón", feedback: "Correct and very natural; the exercise asked for *quizás*.", tag: "a-lo-mejor-quizas" }],
      wrong: [almSubj("A lo mejor tengas razón", "a lo mejor tienes razón")],
    }),
    own(
      "U52.L02.a09",
      "G74",
      "Son las cuatro de la mañana y en el depa de al lado hay luz y música. *Da* tres explicaciones posibles, con formas distintas (*a lo mejor, tal vez, quizás, probablemente, estará…*).",
      STRANGE,
      `^${times(3, PROB)}${NO_SUBJ_ALM}${notCopy(STRANGE)}${PARA}$`,
      "What counts: three guesses with *a lo mejor* (+ indicative), *quizás, tal vez, probablemente* or the future of probability.",
      { long: true },
    ),
    turn(
      "U52.L02.a10",
      "G74",
      "Rafa no llegó a la comida y no contesta. *Escribe* al grupo con dos posibilidades.",
      LATE,
      `^${times(2, PROB)}${NO_SUBJ_ALM}${notCopy(LATE)}${PARA}$`,
      "What counts: two guesses (*a lo mejor* + indicative, *quizás, estará…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Los primos", es: "Ya estamos todos en la fonda menos Rafa. ¿Alguien sabe algo? 🤔" }] } },
    ),
    wrapup(
      "U52.L02.a11",
      ["*A lo mejor* + indicative, always.", "*Quizás, tal vez, probablemente*: either mood; the subjunctive sounds more doubtful."],
      ["Next: a rumour in the street."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U52.L03

const BAKERY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Doña Chayo", es: "¿Ya vieron? Cerraron la panadería de la esquina. Me late que la van a convertir en una tienda de conveniencia, de esas que abren las 24 horas." },
    { who: "Señor Fermín (de Monterrey)", es: "No creo que la vendan, Chayo. Don Beto lleva cuarenta años con ese negocio. A lo mejor nomás está enfermo y cerró unos días." },
    { who: "Doña Chayo", es: "Pues yo dudo que sea eso. Ayer vi a unos señores con cinta de medir." },
    { who: "Lucía", es: "Yo pasé en la mañana y hay un letrero que dice «Se traspasa». O sea que sí van a dejar el local, pero no dice a quién." },
    { who: "Señor Fermín (de Monterrey)", es: "Ah, caray. Entonces es posible que se retire. Pero lo de la tienda es puro chisme, ¿eh?" },
  ],
};
const KNOWN = "Lo seguro es que la panadería cerró y que el local se traspasa. No sabemos quién lo va a rentar: lo de la tienda de conveniencia es un chisme.";

const L03: Lesson = {
  id: "U52.L03",
  slug: "u52-l03",
  title: "Rumores",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a conversation full of guesses: what is known, what people suppose and who doubts it.",
  version: "1",
  after: ["U52.L02"],
  activities: [
    {
      id: "U52.L03.a01",
      kind: "explain",
      step: 1,
      title: "Lo seguro, lo supuesto, lo dudoso",
      concepts: ["G74"],
      blocks: [
        { kind: "text", text: "Lee la conversación de los vecinos (el audio, con la voz norteña del señor Fermín, llega cuando esté revisado) y separa tres cosas: lo que es **seguro**, lo que **suponen** y lo que alguien **no cree**." },
        {
          kind: "examples",
          items: [
            { es: "se traspasa · el letrero", en: "(business) for transfer · the sign" },
            { es: "el chisme · la tienda de conveniencia", en: "gossip · convenience store" },
            { es: "me late que…", en: "I have a feeling that… (colloquial, central Mexico)" },
            { es: "nomás", en: "just, only (very common in Mexico, especially the north)" },
          ],
        },
        { kind: "note", text: "**In English:** answer in Spanish or English: what counts is understanding." },
      ],
    },
    pick("U52.L03.a02", "G74", "«Cerraron la panadería de la esquina.» Esto es…", ["seguro", "supuesto", "dudoso"], 0, "They all saw it: it's a fact."),
    pick("U52.L03.a03", "G74", "«La van a convertir en una tienda de conveniencia.» Esto es…", ["lo que supone doña Chayo", "seguro"], 0, "*Me late que…*: she supposes it."),
    read("U52.L03.a04", "G74", "*Contesta*: ¿qué es seguro?", BAKERY, ["(cerr|clos|letrero|sign|traspas|transfer)"], "La panadería cerró y hay un letrero de «Se traspasa».", "*Cerraron la panadería… hay un letrero que dice «Se traspasa».*"),
    read("U52.L03.a05", "G74", "*Contesta*: ¿qué cree doña Chayo y por qué?", BAKERY, ["(tienda|store|shop|conveniencia|convenience)", "(medir|measur|cinta|tape|senores|men|vio|saw)"], "Que van a poner una tienda de conveniencia, porque vio a unos señores midiendo.", "*Me late que la van a convertir en una tienda de conveniencia… vi a unos señores con cinta de medir.*"),
    read("U52.L03.a06", "G74", "*Contesta*: ¿quién no está de acuerdo y qué piensa él?", BAKERY, ["(fermin)", "(enferm|sick|ill|retir|vend|sell|sold|anos|years)"], "El señor Fermín: no cree que la vendan; a lo mejor don Beto está enfermo o se retira.", "*No creo que la vendan… A lo mejor nomás está enfermo.*"),
    read("U52.L03.a07", "G74", "*Contesta*: ¿qué pista tiene Lucía?", BAKERY, ["(letrero|sign|traspas|transfer)"], "Vio un letrero de «Se traspasa».", "*Hay un letrero que dice «Se traspasa».*"),
    own(
      "U52.L03.a08",
      "G74",
      "*Resume* en dos oraciones qué se sabe y qué no.",
      KNOWN,
      `^(?=.*${at("(lo seguro|es seguro|sabemos|se sabe|est[aá] claro|cerr[oó]|cerraron|hay un letrero)")})(?=.*${at(`(no (se )?sabe(mos)?|no est[aá] claro|nadie sabe|${PROB}|${DOUBT}|chisme|rumor)`)})${noIndAfter(DOUBT)}${NO_SUBJ_ALM}${notCopy(KNOWN)}${PARA}$`,
      "What counts: one fact (*lo seguro es que…*) and what isn't known (*no sabemos…, a lo mejor…, es un chisme*).",
      { long: true },
    ),
    wrapup(
      "U52.L03.a09",
      ["You told apart the fact (it closed), the guess (a convenience store) and the doubt (Fermín).", "*Me late que* and *nomás* are everyday Mexican Spanish."],
      ["Next: a viral post in the family chat."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U52.L04

const POST = "«¡ATENCIÓN! Desde el lunes el metro va a ser GRATIS para todos. Compártelo antes de que lo borren!!!»";
const FAMILY = (who: string, es: string): Block => ({
  kind: "dialogue",
  lines: [
    { who: "Grupo «La familia» · Publicación compartida", es: POST },
    { who, es },
  ],
});
const BETO = "Beto, no creo que sea cierto. No dice quién lo publica. A lo mejor es una broma, primo.";
const TIA = "Tía, entiendo que lo vio en la tele, pero dudo que sea gratis para todos. En la página oficial del metro no dicen nada. Es posible que sea solo un día.";
const PLAN = "Mejor esperemos a que lo confirme la página oficial. Yo lo reviso mañana y les aviso.";

const L04: Lesson = {
  id: "U52.L04",
  slug: "u52-l04",
  title: "¿Será cierto?",
  profile: "ES",
  minutes: "12–14",
  objective: "Judge whether a viral post is credible and answer your family with reasons, in the right register for each person.",
  version: "1",
  after: ["U52.L03"],
  activities: [
    {
      id: "U52.L04.a01",
      kind: "explain",
      step: 4,
      title: "El grupo de la familia",
      concepts: ["G74"],
      blocks: [
        { kind: "text", text: "Cuatro preguntas para una noticia dudosa: *¿Quién lo dice? ¿Hay fuente? ¿Lo dicen otros medios? ¿Es posible que sea una broma?*" },
        { kind: "text", text: "Responde así: **duda** (*Dudo que sea cierto…*) + **razón** (*no hay fuente, en la página oficial no dicen nada*) + **propuesta** (*mejor esperemos a que…*). A tu primo Beto le hablas de *tú*; a tu tía Lupe, de *usted*." },
        { kind: "examples", items: [{ es: "la fuente · confiable · comprobar", en: "the source · reliable · to check" }, { es: "la noticia falsa · desmentir · viral", en: "fake news · to deny (officially) · viral" }] },
        { kind: "note", text: `**In English:** doubt with the subjunctive, *a lo mejor* with the indicative. ${RUBRIC_NOTE}` },
      ],
    },
    pick("U52.L04.a02", "G74", "¿Cuál es una señal de noticia falsa?", ["No dice quién lo informa y pide que lo compartas rápido.", "Lo publica el metro en su página oficial."], 0, "No source and a rush to share: be careful."),
    turn(
      "U52.L04.a03",
      "G74",
      "Tu primo Beto (*tú*) ya lo cree. *Contéstale*: una duda y una posibilidad con *a lo mejor*.",
      BETO,
      `^(?=.*${subjAfter(DOUBT)})(?=.*${at("a lo mejor")})${noIndAfter(DOUBT)}${NO_SUBJ_ALM}${NO_SUBJ_CERT}${NO_USTED}${notCopy(BETO)}${PARA}$`,
      "What counts: a doubt with the subjunctive, *a lo mejor* + indicative, and *tú* with your cousin.",
      { long: true, scene: FAMILY("Beto", "¡Qué buena onda! Ya no voy a pagar el metro 😎") },
    ),
    turn(
      "U52.L04.a04",
      "G74",
      "Tu tía Lupe (*usted*) dice que lo vio en la tele. *Contéstale* con respeto: una duda y una razón con fuente.",
      TIA,
      `^(?=.*${subjAfter(DOUBT)})(?=.*${at(SOURCE)})${noIndAfter(DOUBT)}${NO_SUBJ_ALM}${NO_SUBJ_CERT}${NO_TU}${notCopy(TIA)}${PARA}$`,
      "What counts: a doubt with the subjunctive, a reason with a source (*la página oficial, otros medios, el noticiero…*), and *usted* throughout.",
      { long: true, scene: FAMILY("Tía Lupe", "Ay, yo lo vi en la tele, ¿eh? No es invento.") },
    ),
    turn(
      "U52.L04.a05",
      "G74",
      "*Propón* qué hacer, para los dos.",
      PLAN,
      `^(?=.*${at("(esperemos|esperar|esperamos|comprob[a-záéíóúñü]*|revis[a-záéíóúñü]*|confirm[a-záéíóúñü]*|busquemos|buscar|preguntemos|preguntar|veamos|ver)")})${noIndAfter(DOUBT)}${NO_SUBJ_ALM}${notCopy(PLAN)}${PARA}$`,
      "What counts: a concrete proposal (*mejor esperemos a que…, lo reviso y les aviso*).",
      { long: true, scene: FAMILY("Beto", "Bueno, ¿y entonces qué hacemos? 🤷") },
    ),
    wrapup(
      "U52.L04.a06",
      ["You doubted with the subjunctive, gave a reason with a source and proposed what to do.", "*Tú* with your cousin, *usted* with your aunt.", "Try it out loud too: speaking is practice for now."],
      ["Next: the Unit 52 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U52.L05 — check

const OFFICE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Iván", es: "Oye, ¿ya supiste? Dicen que van a cerrar la oficina del centro y que todos nos vamos a ir a la de Santa Fe." },
    { who: "Rocío", es: "¿Quién te dijo? Yo no creo que la cierren: acaban de pintarla y compraron sillas nuevas." },
    { who: "Iván", es: "Me lo contó el de sistemas. A lo mejor no es toda la oficina, nomás un área." },
    { who: "Rocío", es: "Puede que muevan a contabilidad, eso sí. Pero mejor esperemos al correo de la licenciada Ortega; el lunes hay junta." },
  ],
};
const HEADLINES: Block = {
  kind: "dialogue",
  lines: [
    { who: "Titulares", es: "1. «Científicos confirman: el chocolate quita el estrés en cinco minutos». 2. «La ciudad tendrá más ciclovías este año». 3. «Un perro aprende a manejar un camión en Puebla»." },
  ],
};
const MY_HEADLINES = "Es posible que el chocolate ayude un poco, pero dudo que quite el estrés en cinco minutos. Creo que es cierto lo de las ciclovías porque lo anunció el gobierno. No creo que un perro maneje un camión.";

const L05: Lesson = {
  id: "U52.L05",
  slug: "u52-l05",
  title: "Comprobación de la Unidad 52",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can doubt, guess and affirm with the right mood.",
  version: "1",
  after: ["U52.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U52.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: un rumor en la oficina, frases mezcladas y tres titulares para valorar." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U52.L05.a02", "G74", "*Lee la conversación y contesta*: ¿cuál es el rumor?", OFFICE, ["(cerr|clos)", "(oficina|office|centro|santa fe|downtown)"], "Que van a cerrar la oficina del centro y mover a todos a Santa Fe.", "*Dicen que van a cerrar la oficina del centro…*"),
    read("U52.L05.a03", "G74", "*Contesta*: ¿por qué no lo cree Rocío?", OFFICE, ["(pint|paint|silla|chair|nueva|new)"], "Porque acaban de pintar la oficina y compraron sillas nuevas.", "*Acaban de pintarla y compraron sillas nuevas.*"),
    read("U52.L05.a04", "G74", "*Contesta*: ¿qué proponen hacer al final?", OFFICE, ["(esper|wait|correo|email|mail|junta|meeting|lunes|monday|ortega)"], "Esperar el correo de la licenciada Ortega; el lunes hay junta.", "*Mejor esperemos al correo de la licenciada Ortega.*"),
    write("U52.L05.a05", "G74", "*Completa*: «No creo que ___ (ir, nosotros) a cambiar de oficina.»", ["vayamos"], "Denied: *no creo que vayamos*.", { placeholder: "el verbo", wrong: [doubtInd("vamos", "vayamos")] }),
    write("U52.L05.a06", "G74", "*Completa*: «Creo que la junta ___ (ser) el lunes.»", ["es"], "Affirmed: *creo que es*.", { placeholder: "el verbo", wrong: [certSubj("sea", "es")] }),
    write("U52.L05.a07", "G74", "*Completa*: «A lo mejor nomás ___ (mover, ellos) un área.»", ["mueven", "van a mover"], "*A lo mejor* + indicative.", { placeholder: "el verbo", wrong: [almSubj("muevan", "mueven")] }),
    write("U52.L05.a08", "G74", "*Completa*: «Dudo que la licenciada ___ (saber) algo todavía.»", ["sepa"], "Doubt: *dudo que sepa*.", { placeholder: "el verbo", wrong: [doubtInd("sabe", "sepa")] }),
    write("U52.L05.a09", "G74", "*Completa*: «Estoy seguro de que Iván lo ___ (inventar).» (pretérito)", ["inventó"], "Certainty + a past fact: *lo inventó*.", { placeholder: "el verbo", wrong: [certSubj("invente", "inventó")] }),
    write("U52.L05.a10", "G74", "*Completa*: «Es posible que ___ (haber) cambios en enero.»", ["haya"], "Possible: *haya*.", { placeholder: "el verbo", wrong: [doubtInd("hay", "haya")] }),
    write("U52.L05.a11", "G74", "*Completa*: «No es verdad que nos ___ (pagar, ellos) menos.»", ["paguen"], "Denied: *paguen*.", { placeholder: "el verbo", wrong: [doubtInd("pagan", "paguen")] }),
    write("U52.L05.a12", "G74", "*Completa*: «Me parece que Rocío ___ (tener) razón.»", ["tiene"], "Affirmed: *tiene*.", { placeholder: "el verbo", wrong: [certSubj("tenga", "tiene")] }),
    own(
      "U52.L05.a13",
      "G74",
      "*Reacciona* a los tres titulares con grados de certeza: uno que crees, uno que dudas y uno que es posible.",
      MY_HEADLINES,
      `^(?=.*${at(CERT)})(?=.*${subjAfter(DOUBT)})(?=.*${at(`(${PROB}|${DOUBT})`)})${noIndAfter(DOUBT)}${NO_SUBJ_CERT}${NO_SUBJ_ALM}${notCopy(MY_HEADLINES)}${PARA}$`,
      "What counts: something you believe (indicative), something you doubt (subjunctive) and something possible.",
      { long: true, scene: HEADLINES },
    ),
    wrapup(
      "U52.L05.a14",
      ["Unit 52 check done: a rumour, mixed certainty and doubt, and three headlines.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 53, *El debate*: arguing a position, and the B2.1 course check."],
    ),
  ],
};

export const UNIT_52: Unit = {
  id: "U52",
  slug: "u52",
  number: 52,
  level: "b2",
  course: "B2.1",
  title: "Dudo que",
  english: "I doubt that…",
  purpose:
    "Grade how sure you are: creo que es (indicative) against no creo que sea, dudo que (subjunctive); a lo mejor with the indicative, quizás and tal vez with either. Then a rumour in the street and a viral post in the family chat.",
  note: "A lo mejor, me late que and nomás are everyday Mexican Spanish. The listening in Lesson 3 is read for now; its audio comes once reviewed. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
