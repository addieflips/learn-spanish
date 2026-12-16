// Unit 39 — Creo que… (Course B1.2, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §3, Unidad 39 (U39.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Giving and defending an opinion: the indicative formulas (G67: *creo que
// es…*; *no creo que sea* is recognition only, B2), connectors of cause and
// consequence (G65 part 1: *como* always first; *entonces* very Mexican [V])
// and of contrast with the indicative (G65 part 2: *pero / sino*, *sin
// embargo*, *aunque* + a fact, *en cambio*), and softened agreement and
// disagreement (P12 part 2) [V]. *Pienso de que* and *según yo* are heard in
// Mexico and accepted; the models are *pienso que* and *creo que*.
// Topics are everyday ones: no party politics or religion. B1 language
// (CB1-3); comprehension answers in Spanish or English (CB1-4); open
// writing checked by target elements, rubric pending (CB1-9). The app and
// the forums are made up.
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_39_CONTENT_KEY = "sobremesa-lesson-content-u39";

const CARD = {
  creoQue: "medio-opiniones-creo-que",
  meParece: "medio-opiniones-me-parece-que",
  enMiOpinion: "medio-opiniones-en-mi-opinion",
  queOpinas: "medio-opiniones-que-opinas",
  noCreo: "medio-opiniones-no-creo",
  deAcuerdo: "medio-opiniones-estoy-de-acuerdo",
  noDeAcuerdo: "medio-opiniones-no-estoy-de-acuerdo",
  tienesRazon: "medio-opiniones-tienes-razon",
  puedeSer: "medio-opiniones-puede-ser",
  esCierto: "medio-opiniones-es-cierto",
  yaQue: "medio-conectores-ya-que",
  asiQue: "medio-conectores-asi-que",
  porEso: "basico-conectores-y-palabras-utiles-por-eso",
  sinEmbargo: "palabras-sin-embargo",
  aunque: "palabras-aunque",
  enCambio: "medio-conectores-en-cambio",
  sino: "basico-conectores-y-palabras-utiles-sino",
  ventaja: "extra-ideas-y-conceptos-3-ventaja",
  desventaja: "extra-ideas-y-conceptos-1-desventaja",
  avenida: "basico-lugares-avenida",
  contaminacion: "medio-vida-y-sociedad-contaminacion",
  celular: "basico-la-casa-celular",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Opinion formulas with the indicative (G67); *según yo* is Mexican and accepted [V]. */
const OPINION = "(creo que|pienso( de)? que|me parece que|para m[ií]|en mi opini[oó]n|opino que|seg[uú]n yo|considero que|yo siento que)";
const OPINION_A = "(creo que|pienso( de)? que|opino que|considero que)";
const OPINION_B = "(me parece que|para m[ií]|en mi opini[oó]n|seg[uú]n yo)";
/** Cause (G65): *como* only counts at the start of a sentence. */
const CAUSE = "(porque|ya que|pues|debido a|puesto que)";
const COMO_FIRST = "(^|[.;!?¿¡] ?)como ";
const CONSEQ = "(as[ií] que|por eso|entonces|por lo tanto|por esa raz[oó]n)";
const CONTRAST = "(pero|sin embargo|aunque|en cambio|sino|es cierto que|en parte)";
const CONTRAST_B1 = "(sin embargo|aunque|en cambio)";
const ANY_CONNECTOR = `(${CAUSE}|${CONSEQ}|${CONTRAST}|como|adem[aá]s|primero|por [uú]ltimo|en conclusi[oó]n)`;
/** A reason or a consequence. */
const REASON = `(${CAUSE}|${CONSEQ}|como)`;
/** A concession: recognising something of the other side. */
const CONCESSION = "(es cierto que|es verdad que|aunque|sin embargo|en parte|puede ser|s[ií],? pero|reconozco que|entiendo que)";
const CONCLUSION = "(por eso|en conclusi[oó]n|por lo tanto|as[ií] que|por [uú]ltimo|en resumen|entonces)";
/** Agreement (P12). */
const AGREE = "(estoy de acuerdo|est[aá]s? de acuerdo|tienes raz[oó]n|tiene raz[oó]n|claro|exacto|yo pienso lo mismo|yo creo lo mismo|totalmente|de acuerdo|as[ií] es)";
/** Partial agreement or soft disagreement (P12) [V]. */
const SOFT_NO =
  "(s[ií],? pero|en parte|puede ser,? pero|tienes raz[oó]n,? pero|tiene raz[oó]n,? pero|tienes raz[oó]n en que|tiene raz[oó]n en que|es cierto,? pero|es cierto que|yo lo veo de otra forma|lo veo de otra forma|lo veo diferente|no estoy muy de acuerdo|no s[eé],? yo creo|no s[eé],? a lo mejor|pues no s[eé]|estoy de acuerdo en parte|de acuerdo,? pero|entiendo,? pero|entiendo que)";
const NO_ESTAR_ACUERDO = "(?!.*(^|[ ¿¡,])est(oy|[aá]s?|amos|[aá]n) acuerdo)";
/** Opinion with an affirmative formula + subjunctive (*creo que sea*). */
const NO_CREO_SEA = `(?!.*${at("(creo|pienso|me parece) que (sea|est[eé]|tenga|haya|pueda|vaya)")})`;

const pero = { feedback: "*Sino* goes after a *no*, to correct: *no es caro, sino barato*.", tag: "pero-sino" };
const comoFinal = { feedback: "*Como* for a cause always opens the sentence: *Como llovía, no salimos*. At the end: *porque*.", tag: "como-causal-final" };

// ---------------------------------------------------------------------------
// U39.L01

const SIX_TOPICS = "Creo que el tráfico es el peor problema de la ciudad. Para mí, el café de olla es el mejor. Me parece que los domingos son para descansar.";
const PARK = "Me parece que el parque es muy buena idea. Para mí, los niños necesitan un lugar para jugar.";

const L01: Lesson = {
  id: "U39.L01",
  slug: "u39-l01",
  title: "Creo que, me parece que",
  profile: "GR",
  minutes: "8–10",
  objective: "Give an opinion with the indicative formulas, and ask for someone else's.",
  version: "1",
  after: ["U38.L06"],
  activities: [
    {
      id: "U39.L01.a01",
      kind: "explain",
      step: 2,
      title: "Dar tu opinión",
      concepts: ["G67"],
      blocks: [
        { kind: "text", text: "Fórmulas: *Creo que…, Pienso que…, Me parece que…, Para mí…, En mi opinión…, Opino que…* (más formal). Para preguntar: *¿Qué opinas de…? ¿Qué te parece…? ¿Tú qué piensas?*" },
        { kind: "text", text: "Con estas fórmulas en afirmativo, el verbo va en **indicativo**: *Creo que **es** buena idea.* Cuando se niegan, el español cambia de forma: *No creo que **sea** buena idea.* Por ahora solo entiéndelo; lo practicarás en B2." },
        {
          kind: "examples",
          items: [
            { es: "Me parece que el metro es la mejor opción.", en: "" },
            { es: "Para mí, la comida de la abuela es la mejor.", en: "" },
            { es: "¿Qué opinas de trabajar desde casa?", en: "" },
            { es: "No creo que llueva hoy.", en: "I don't think it'll rain: just understand it for now" },
          ],
        },
        { kind: "note", text: "*Pienso de que* y *según yo* se oyen mucho en México [V]; se entienden y se aceptan. Lo más común al escribir es *pienso que* y *creo que*." },
        { kind: "note", text: "**In English:** *creo que, me parece que, para mí* = I think, it seems to me, for me; the verb after them is ordinary (indicative). *No creo que* + another form is for recognising only." },
      ],
    },
    write("U39.L01.a02", CARD.meParece, "*Completa*: «Me parece ___ el metro es la mejor opción.»", ["que"], "*Me parece **que**…*: the *que* is needed.", { activityType: "GU", placeholder: "una palabra" }),
    pick("U39.L01.a03", CARD.enMiOpinion, "¿Cuál suena **más formal**?", ["Opino que…", "Para mí…"], 0, "*Opino que* and *en mi opinión* are more formal; *para mí* is everyday."),
    write("U39.L01.a04", CARD.creoQue, "*Completa*: «Pienso ___ es buena idea.»", ["que"], "*Pienso que es buena idea.*", {
      placeholder: "una o dos palabras",
      accepted: [{ answer: "de que", feedback: "Correct and very common in Mexico; the model in writing is *pienso que*.", tag: "dequeismo" }],
    }),
    pick("U39.L01.a05", CARD.noCreo, "«No creo que llueva hoy.» quiere decir…", ["I don't think it'll rain today.", "I believe it's raining today."], 0, "*No creo que* + another form (the subjunctive, B2): I don't think…"),
    write("U39.L01.a06", CARD.queOpinas, "*Pregúntale* a Hana su opinión: «¿Qué ___ del home office?»", ["opinas", "piensas"], "*¿Qué opinas del home office?*", {
      placeholder: "el verbo",
      wrong: [{ answer: "crees", feedback: "*¿Qué crees?* means «guess what?». For an opinion: *¿qué opinas…?* or *¿qué piensas…?*" }],
    }),
    write("U39.L01.a07", CARD.creoQue, "*Corrige*: «Creo que sea buena idea.»", ["Creo que es buena idea"], "Affirmative *creo que* + indicative: *es*.", {
      long: true,
      placeholder: "la oración",
      accepted: [{ answer: "No creo que sea buena idea", feedback: "Correct too: with *no creo*, *sea* is right. The affirmative is *creo que es*." }],
      wrong: [{ answer: "Creo que sea buena idea", feedback: "After an affirmative *creo que*, the indicative: *es*.", tag: "opinion-subjuntivo" }],
    }),
    own(
      "U39.L01.a08",
      "G67",
      "*Escribe* tu opinión sobre tres temas (el tráfico, el café, los domingos…), con fórmulas distintas.",
      SIX_TOPICS,
      `^${times(3, OPINION)}(?=.*${at(OPINION_A)})(?=.*${at(OPINION_B)})${NO_CREO_SEA}${notCopy(SIX_TOPICS)}${PARA}$`,
      "What counts: three opinions, with at least two different formulas (*creo que… / me parece que…, para mí…*).",
      { long: true },
    ),
    turn(
      "U39.L01.a09",
      "G67",
      "*Contesta* la encuesta de la colonia con dos opiniones.",
      PARK,
      `^${times(2, OPINION)}${NO_CREO_SEA}${notCopy(PARK)}${PARA}$`,
      "What counts: two opinions with the formulas (*creo que…, me parece que…, para mí…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Encuesta · Asociación de vecinos", es: "La alcaldía quiere hacer un parque nuevo en el terreno de la calle Fresno. ¿Qué opina usted?" }] } },
    ),
    wrapup(
      "U39.L01.a10",
      ["*Creo que, me parece que, para mí, en mi opinión* + the ordinary (indicative) verb.", "*No creo que sea…* is for recognising, for now."],
      ["Next: *porque, como, así que*: reasons and consequences."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U39.L02

const THREE_REASONS = "Creo que el metro es la mejor opción porque es rápido, así que lo uso diario. Para mí, cocinar en casa es mejor ya que es más barato, por eso casi no como fuera.";
const NEIGHBOURHOOD = "Elegí mi colonia porque está cerca de mi trabajo. Como hay muchos parques, salgo a correr en las mañanas. Además, los vecinos son muy amables, así que me siento en casa. Por eso no me quiero mudar.";

const L02: Lesson = {
  id: "U39.L02",
  slug: "u39-l02",
  title: "Porque, como, así que",
  profile: "GR",
  minutes: "8–10",
  objective: "Give reasons and draw consequences with connectors.",
  version: "1",
  after: ["U39.L01"],
  activities: [
    {
      id: "U39.L02.a01",
      kind: "explain",
      step: 2,
      title: "Causa y consecuencia",
      concepts: ["G65"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Prefiero el metro **porque** es más rápido.", en: "cause, after the main idea" },
            { es: "**Como** no tengo coche, uso mucho la bici.", en: "cause, always first" },
            { es: "Vamos a pedir comida, **ya que** no hay nada en el refri.", en: "cause, a bit more formal" },
            { es: "Hay mucho tráfico, **así que** salgo temprano.", en: "consequence" },
            { es: "Es barato y rápido; **por eso** lo uso.", en: "consequence" },
            { es: "No llegó el camión, **entonces** me fui caminando.", en: "consequence: very common in Mexico" },
          ],
        },
        { kind: "text", text: "*Como* para causa **siempre va al principio**: *Como llovía, no salimos* (no ~~*No salimos como llovía*~~). En conversación, *porque* también puede ir al principio; al escribir, mejor *como* o *ya que*. *Por lo tanto* es formal." },
        { kind: "note", text: "**In English:** *porque* = because; *como* = since, and it opens the sentence; *así que, por eso, entonces* = so, that's why." },
      ],
    },
    write("U39.L02.a02", CARD.yaQue, "*Completa*: «___ no tengo coche, uso mucho la bici.»", ["Como", "Ya que"], "*Como* opens the sentence with the cause.", {
      activityType: "GU",
      placeholder: "el conector",
      accepted: [{ answer: "Porque", feedback: "Fine in conversation; in writing, *como* or *ya que* usually opens the sentence.", tag: "porque-inicio" }],
    }),
    write("U39.L02.a03", CARD.asiQue, "*Completa*: «Hay mucho tráfico, ___ salgo temprano.»", ["así que", "por eso", "entonces", "por lo tanto"], "A consequence: *así que, por eso, entonces*.", {
      activityType: "GU",
      placeholder: "el conector",
      wrong: [{ answer: "porque", feedback: "*Porque* introduces a cause. «Leaving early» is the consequence: *así que, por eso*.", tag: "causa-consecuencia" }],
    }),
    pick("U39.L02.a04", "G65", "¿Cuál está bien?", ["Como llovía, no salimos.", "No salimos como llovía."], 0, "*Como* for a cause opens the sentence.", { wrong: { 1: comoFinal } }),
    own(
      "U39.L02.a05",
      "G65",
      "*Une* con *como*: «Llovía mucho. No salimos.»",
      "Como llovía mucho, no salimos.",
      "^como .*(llov|lluvia).*no (salimos|fuimos|nos fuimos).*$",
      "*Como* + the cause first, then the result.",
      { activityType: "TS", wrong: [{ answer: "No salimos como llovía mucho.", ...comoFinal }] },
    ),
    own(
      "U39.L02.a06",
      CARD.asiQue,
      "*Une* con *así que*: «El metro es rápido. Lo uso todos los días.»",
      "El metro es rápido, así que lo uso todos los días.",
      `^(?=.*${at("as[ií] que")})(?=.*metro)(?=.*(uso|tomo))${PARA}$`,
      "The cause, then *así que* + the consequence.",
      { activityType: "TS" },
    ),
    own(
      "U39.L02.a07",
      CARD.yaQue,
      "*Une* con *ya que*: «Vamos a pedir comida. No hay nada en el refri.»",
      "Vamos a pedir comida, ya que no hay nada en el refri.",
      `^(?=.*${at("ya que")})(?=.*(comida|pedir))(?=.*(refri|nada))${PARA}$`,
      "The main idea, then *ya que* + the cause.",
      { activityType: "TS" },
    ),
    own(
      "U39.L02.a08",
      "G65",
      "*Escribe* dos opiniones, cada una con una razón y una consecuencia.",
      THREE_REASONS,
      `^${words(16)}${times(2, OPINION)}(?=.*(${at(CAUSE)}|${COMO_FIRST}))(?=.*${at(CONSEQ)})${NO_CREO_SEA}${notCopy(THREE_REASONS)}${PARA}$`,
      "What counts: two opinions with a reason (*porque, como, ya que*) and a consequence (*así que, por eso, entonces*).",
      { long: true },
    ),
    own(
      "U39.L02.a09",
      "G65",
      "*Escribe* en cuatro o cinco oraciones por qué elegiste tu colonia o tu trabajo.",
      NEIGHBOURHOOD,
      `^${words(30)}(?=.*(${at(CAUSE)}|${COMO_FIRST}))(?=.*${at(CONSEQ)})${notCopy(NEIGHBOURHOOD)}${PARA}$`,
      "What counts: at least 30 words with a cause (*porque, como, ya que*) and a consequence (*así que, por eso, entonces*).",
      { long: true },
    ),
    wrapup(
      "U39.L02.a10",
      ["Cause: *porque* (after), *como* (first), *ya que*.", "Consequence: *así que, por eso, entonces*."],
      ["Next: *pero, sin embargo, aunque*: the other side."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U39.L03

const DOWNTOWN = "Vivir en el centro es práctico porque todo está cerca; sin embargo, hay mucho ruido en la noche.";
const DOG = "Tener perro en un departamento es bonito, aunque necesita salir a caminar dos veces al día.";
const CITY_COUNTRY =
  "Para mí, vivir en la ciudad es mejor que vivir en el campo. En la ciudad hay trabajo, hospitales y muchas cosas que hacer. Es cierto que el campo es más tranquilo; sin embargo, yo me aburriría mucho sin cines ni cafés.";

const L03: Lesson = {
  id: "U39.L03",
  slug: "u39-l03",
  title: "Pero, sin embargo, aunque",
  profile: "GR",
  minutes: "8–10",
  objective: "Present a contrast or an objection with connectors.",
  version: "1",
  after: ["U39.L02"],
  activities: [
    {
      id: "U39.L03.a01",
      kind: "explain",
      step: 2,
      title: "El contraste",
      concepts: ["G65"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "El centro es bonito, **pero** hay mucho ruido.", en: "but" },
            { es: "El centro es bonito; **sin embargo**, hay mucho ruido.", en: "however: more formal, with a comma" },
            { es: "**Aunque** vivo lejos, llego a tiempo.", en: "although: + indicative for a fact" },
            { es: "Mi hermano es tranquilo; yo, **en cambio**, soy muy nervioso.", en: "on the other hand: comparing two things" },
            { es: "No quiero café, **sino** té.", en: "but rather: after a *no*, to correct" },
          ],
        },
        { kind: "text", text: "*Aunque* + subjuntivo (*aunque sea caro*) tiene otro sentido (even if); llega en B2. Por ahora, *aunque* + un hecho: *aunque es caro*." },
        { kind: "note", text: "**In English:** *pero* = but; *sino* = but rather, only after *no*; *sin embargo* = however; *aunque* = although; *en cambio* = whereas, on the other hand." },
      ],
    },
    pick("U39.L03.a02", CARD.sino, "«No es caro, ___ barato.»", ["sino", "pero"], 0, "After *no*, to correct: *sino*.", { wrong: { 1: pero } }),
    pick("U39.L03.a03", "G65", "«Quería ir, ___ no tuve tiempo.»", ["pero", "sino"], 0, "Two ideas that contrast: *pero*.", {
      wrong: { 1: { feedback: "*Sino* only corrects after a *no* (*no A, sino B*). Here: *pero*.", tag: "pero-sino" } },
    }),
    write("U39.L03.a04", CARD.aunque, "*Une* con *aunque*: «Es caro. Lo compro.»", ["Aunque es caro, lo compro", "Lo compro aunque es caro", "Lo compro, aunque es caro"], "*Aunque es caro, lo compro.*", {
      activityType: "GU",
      long: true,
      placeholder: "la oración",
      accepted: [
        { answer: "Aunque sea caro, lo compro", feedback: "Correct Spanish, with another meaning: «even if it's expensive» (B2). For a fact: *aunque es caro*.", tag: "aunque-subjuntivo" },
        { answer: "Lo compro aunque sea caro", feedback: "Correct Spanish, with another meaning: «even if it's expensive» (B2). For a fact: *aunque es caro*.", tag: "aunque-subjuntivo" },
      ],
    }),
    write("U39.L03.a05", CARD.sinEmbargo, "*Completa*: «El centro es bonito; ___, hay mucho ruido.»", ["sin embargo"], "*; sin embargo,*", { placeholder: "el conector", wrong: [{ answer: "sino", ...pero }] }),
    write("U39.L03.a06", CARD.enCambio, "*Completa*: «Mi hermano es tranquilo; yo, ___, soy muy nervioso.»", ["en cambio", "por el contrario"], "*En cambio* compares two people or things.", { placeholder: "el conector" }),
    own(
      "U39.L03.a07",
      CARD.ventaja,
      "*Escribe* una ventaja y una desventaja de vivir en el centro, con *sin embargo*, *aunque* o *en cambio*.",
      DOWNTOWN,
      `^${words(8)}(?=.*${at(CONTRAST_B1)})${notCopy(DOWNTOWN)}${PARA}$`,
      "What counts: an advantage and a disadvantage joined with *sin embargo, aunque* or *en cambio*.",
      { long: true },
    ),
    own(
      "U39.L03.a08",
      CARD.desventaja,
      "*Escribe* una ventaja y una desventaja de tener perro en un departamento.",
      DOG,
      `^${words(8)}(?=.*${at(CONTRAST_B1)})${notCopy(DOG)}${PARA}$`,
      "What counts: both sides, joined with *sin embargo, aunque* or *en cambio*.",
      { long: true },
    ),
    write("U39.L03.a09", "G65", "*Completa*: «___ no tenía dinero, no fui al concierto.»", ["Como", "Ya que"], "*Como* + the cause, first.", {
      placeholder: "el conector",
      accepted: [{ answer: "Porque", feedback: "Fine in conversation; in writing, *como* usually opens the sentence.", tag: "porque-inicio" }],
      wrong: [{ answer: "Así que", feedback: "*Así que* introduces a consequence. The cause comes first with *como*.", tag: "causa-consecuencia" }],
    }),
    write("U39.L03.a10", CARD.sino, "*Completa*: «No pedí tacos, ___ enchiladas.»", ["sino"], "*No A, sino B.*", { placeholder: "el conector", wrong: [{ answer: "pero", ...pero }] }),
    write("U39.L03.a11", CARD.porEso, "*Completa*: «Estaba muy cansada, ___ me dormí temprano.»", ["así que", "por eso", "entonces"], "A consequence: *así que, por eso, entonces*.", {
      placeholder: "el conector",
      wrong: [{ answer: "aunque", feedback: "*Aunque* is a contrast; sleeping early is a consequence: *así que*.", tag: "causa-consecuencia" }],
    }),
    own(
      "U39.L03.a12",
      "G65",
      "*Escribe* un párrafo: ¿vivir en la ciudad o en el campo? Tu opinión y un contraste.",
      CITY_COUNTRY,
      `^${words(30)}(?=.*${at(OPINION)})(?=.*${at(CONTRAST_B1)})${NO_CREO_SEA}${notCopy(CITY_COUNTRY)}${PARA}$`,
      "What counts: at least 30 words, your opinion and a contrast with *sin embargo, aunque* or *en cambio*.",
      { long: true },
    ),
    wrapup(
      "U39.L03.a13",
      ["*Pero*, and *sino* after a *no*; *sin embargo* with a comma; *aunque* + a fact; *en cambio* to compare.", "You mixed cause, consequence and contrast."],
      ["Next: agreeing and disagreeing without clashing."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U39.L04

const OPINION_SCENE = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const HOME_OFFICE_REPLY = "Sí, tienes razón en que ahorras tiempo, pero yo lo veo de otra forma, porque extraño a mis compañeros.";
const TACOS_REPLY = "Puede ser, pero para mí los de canasta son mejores, ya que son más baratos.";
const PHONES_REPLY = "No sé, yo creo que depende de la edad, porque los niños más grandes necesitan comunicarse.";
const NEIGHBOURS_REPLY = "Estoy de acuerdo con Lucía: el parque necesita más luz. Lo del perro, no sé, yo lo veo de otra forma, porque los perros también necesitan salir.";

const L04: Lesson = {
  id: "U39.L04",
  slug: "u39-l04",
  title: "Tienes razón, pero…",
  profile: "PE",
  minutes: "8–10",
  objective: "Agree and disagree politely, the way people soften it in Mexico.",
  version: "1",
  after: ["U39.L03"],
  activities: [
    {
      id: "U39.L04.a01",
      kind: "explain",
      step: 2,
      title: "Del acuerdo al desacuerdo",
      concepts: ["P12"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Estoy de acuerdo. · Tienes razón. · Claro. · Exacto. · Yo pienso lo mismo.", en: "agreement" },
            { es: "Sí, pero… · En parte sí. · Puede ser, pero…", en: "partial agreement" },
            { es: "Yo lo veo de otra forma. · No estoy muy de acuerdo. · No sé, yo creo que…", en: "soft disagreement" },
            { es: "No estoy de acuerdo.", en: "direct disagreement" },
          ],
        },
        { kind: "text", text: "En México el desacuerdo directo puede sentirse brusco: casi siempre se suaviza con *pues, no sé, a lo mejor*, o reconociendo algo del otro primero: *Tienes razón en que…, pero…*. Ojo: *estoy **de** acuerdo* (con *de*); y para dar la razón al otro, *tienes razón* (no *tengo*)." },
        { kind: "text", text: "*—Yo creo que el home office es lo mejor. —Sí, tienes razón en que ahorras tiempo, pero yo lo veo de otra forma: extraño a mis compañeros.* (*El home office*, del inglés, se usa muchísimo en México.)" },
        { kind: "note", text: "**In English:** from «I agree» to «I don't agree», Mexican Spanish lives in the middle: grant something first (*tienes razón en que…*), then *pero*, and give a reason." },
      ],
    },
    build(
      "U39.L04.a02",
      CARD.deAcuerdo,
      "*Ordena* las respuestas de más acuerdo a más desacuerdo.",
      ["Estoy de acuerdo.", "Sí, pero…", "Yo lo veo de otra forma.", "No estoy de acuerdo."],
      "Agreement → partial → soft disagreement → direct disagreement.",
    ),
    write("U39.L04.a03", CARD.deAcuerdo, "*Completa*: «Estoy ___ acuerdo contigo.»", ["de"], "*Estar **de** acuerdo.*", { activityType: "GU", placeholder: "una palabra" }),
    pick("U39.L04.a04", CARD.tienesRazon, "Tu amiga dice algo que te parece cierto. Le dices…", ["Tienes razón.", "Tengo razón."], 0, "*Tienes razón* = you're right.", {
      wrong: { 1: { feedback: "*Tengo razón* = I'm right. To agree with her: *tienes razón*.", tag: "tener-razon" } },
    }),
    turn(
      "U39.L04.a05",
      "P12",
      "*Contesta* a Iván: acuerdo en parte o desacuerdo suave, con una razón.",
      HOME_OFFICE_REPLY,
      `^(?=.*${at(SOFT_NO)})(?=.*(${at(REASON)}|${COMO_FIRST}))${NO_ESTAR_ACUERDO}${notCopy(HOME_OFFICE_REPLY)}${PARA}$`,
      "What counts: partial agreement or soft disagreement (*sí, pero…; tienes razón en que…; yo lo veo de otra forma*) and a reason (*porque, ya que…*).",
      { long: true, scene: OPINION_SCENE("Platícame · Iván", "Yo creo que el home office es lo mejor que ha pasado. Nadie debería volver a la oficina.") },
    ),
    turn(
      "U39.L04.a06",
      "P12",
      "*Contesta* a Toño: no estás muy de acuerdo.",
      TACOS_REPLY,
      `^(?=.*${at(SOFT_NO)})(?=.*(${at(REASON)}|${COMO_FIRST}))${NO_ESTAR_ACUERDO}${notCopy(TACOS_REPLY)}${PARA}$`,
      "What counts: a soft disagreement and a reason.",
      { long: true, scene: OPINION_SCENE("Platícame · Toño", "Para mí los mejores tacos son los de pastor. Los demás no tienen chiste.") },
    ),
    turn(
      "U39.L04.a07",
      "P12",
      "*Contesta* a Lucía con un acuerdo parcial.",
      PHONES_REPLY,
      `^(?=.*${at(SOFT_NO)})(?=.*(${at(REASON)}|${COMO_FIRST}))${NO_ESTAR_ACUERDO}${notCopy(PHONES_REPLY)}${PARA}$`,
      "What counts: partial agreement and a reason.",
      { long: true, scene: OPINION_SCENE("Platícame · Lucía", "Me parece que los niños no deberían tener celular hasta los quince años.") },
    ),
    turn(
      "U39.L04.a08",
      "P12",
      "*Contesta* a los dos comentarios: con uno estás de acuerdo; con el otro, no mucho.",
      NEIGHBOURS_REPLY,
      `^${words(12)}(?=.*${at(AGREE)})(?=.*${at(SOFT_NO)})${NO_ESTAR_ACUERDO}${notCopy(NEIGHBOURS_REPLY)}${PARA}$`,
      "What counts: an agreement with one (*estoy de acuerdo, tienes razón*) and a soft disagreement with the other.",
      {
        long: true,
        scene: {
          kind: "dialogue",
          lines: [
            { who: "Grupo «Vecinos de la calle Fresno» · Lucía", es: "El parque necesita más luz en la noche. Da miedo pasar después de las nueve." },
            { who: "Señor Fermín", es: "Y deberían prohibir los perros en el parque. Todo está sucio." },
          ],
        },
      },
    ),
    wrapup(
      "U39.L04.a09",
      ["Agreement, partial agreement, soft and direct disagreement.", "Grant something first (*tienes razón en que…*), then *pero* and a reason."],
      ["Next: a neighbourhood forum about closing an avenue on Sundays."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U39.L05

const FORUM: Block = {
  kind: "dialogue",
  lines: [
    { who: "App «Mi Barrio GDL» · Tema: ¿Cerrar la avenida los domingos para bicis?", es: "La alcaldía propone cerrar la avenida a los coches los domingos de 8 a 2 para ciclistas y peatones. ¿Qué opinan?" },
    { who: "Mariela, mamá de dos niños", es: "¡Yo estoy totalmente a favor! Como no tenemos jardín, mis hijos casi no juegan afuera. Los domingos podrían andar en bici sin peligro. Además, es gratis." },
    { who: "Don Rubén, taxista", es: "Yo estoy en contra. El domingo es cuando más trabajo, y si cierran la avenida, los clientes no van a encontrar taxi. Pierdo dinero, así que no me parece justo." },
    { who: "Kevin, 22 años", es: "A favor. En otras ciudades donde lo hicieron, la contaminación bajó casi un 15 % los domingos. Es un dato. Y la gente sale más, conoce a sus vecinos." },
    { who: "Doña Leti", es: "En parte estoy de acuerdo: a mí me gusta ver a las familias. Sin embargo, yo vivo en esa avenida y el domingo voy al mercado en coche. ¿Por dónde voy a salir? Que dejen pasar a los vecinos." },
    { who: "Moderador", es: "Gracias a todos. Resumen: la mayoría está a favor, pero hay dudas sobre los taxis y los vecinos de la avenida. Vamos a mandar sus comentarios a la alcaldía antes de la votación del viernes." },
  ],
};
const WHO_I_AGREE = "Estoy más de acuerdo con doña Leti, porque es buena idea, pero los vecinos tienen que poder salir.";

const L05: Lesson = {
  id: "U39.L05",
  slug: "u39-l05",
  title: "Un foro",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand opinions in a forum about traffic, and tell apart opinion, reason and example.",
  version: "1",
  after: ["U39.L04"],
  activities: [
    {
      id: "U39.L05.a01",
      kind: "explain",
      step: 1,
      title: "Opinión, razón, ejemplo",
      concepts: [],
      blocks: [
        { kind: "text", text: "Para cada persona: **¿qué opina? ¿por qué? ¿da un ejemplo o un dato?**" },
        { kind: "note", text: "Palabras: *la avenida*, *el ciclista*, *el peatón*, *cerrar*, *a favor*, *en contra*, *el moderador* (quien organiza el foro), *el dato* (un número, un hecho), *la contaminación*. La app es inventada." },
        { kind: "note", text: "**In English:** for each person: what do they think, why, and do they give an example or a fact? Watch for partial agreement. Answer in Spanish or English." },
      ],
    },
    read("U39.L05.a02", CARD.avenida, "*Lee el foro y contesta*: ¿qué opina Mariela y por qué?", FORUM, ["(favor|agree|for it|supports|bien|good|likes)", "(nin|hij|kids|children|jugar|play|jardin|garden|yard|bici|bike|gratis|free)"], "Está a favor: sus hijos no tienen jardín y podrían andar en bici sin peligro.", "*¡Yo estoy totalmente a favor! Como no tenemos jardín, mis hijos casi no juegan afuera.*"),
    read("U39.L05.a03", "G65", "*Contesta*: ¿qué opina don Rubén y por qué?", FORUM, ["(contra|against|no le parece|not fair|injust|no esta de acuerdo|disagree|opposes)", "(dinero|money|cliente|customer|trabajo|work|taxi|pierde|lose)"], "Está en contra: pierde clientes y dinero.", "*Yo estoy en contra… Pierdo dinero, así que no me parece justo.*", { not: "(esta a favor|is for it|agrees)" }),
    read("U39.L05.a04", CARD.contaminacion, "*Contesta*: ¿qué dato da Kevin?", FORUM, ["(15|quince|fifteen)", "(contamin|pollution)"], "La contaminación bajó casi un 15 % en otras ciudades.", "*La contaminación bajó casi un 15 % los domingos.*"),
    read("U39.L05.a05", CARD.puedeSer, "*Contesta*: ¿doña Leti está a favor o en contra?", FORUM, ["(parte|partly|partial|both|ambos|depende|mixed|some|half|mitad|pero|but)"], "En parte: le gusta la idea, pero ella necesita salir en coche.", "*En parte estoy de acuerdo… Sin embargo, yo vivo en esa avenida.*", { not: "(totalmente a favor|completely for|totally against|totalmente en contra)" }),
    read("U39.L05.a06", "G67", "*¿Por qué crees que* don Rubén está molesto?", FORUM, ["(dinero|money|trabajo|work|cliente|customer|gan|earn|domingo|sunday|pierd)"], "Porque el domingo es cuando más trabaja y perdería dinero.", "*El domingo es cuando más trabajo… Pierdo dinero.*"),
    read("U39.L05.a07", "G67", "*¿Para qué* escribe el moderador?", FORUM, ["(resum|summar|alcald|city|council|mand|send|vot|vote|agradec|thank)"], "Para resumir las opiniones y decir que las va a mandar a la alcaldía.", "*Resumen: … Vamos a mandar sus comentarios a la alcaldía.*"),
    bank("U39.L05.a10", "G67", "Para decir con quién estás de acuerdo y por qué: *Estoy de acuerdo con doña Leti ___ la idea es buena, pero no para todos.*", ["porque", "aunque", "para que"], 0, "Das la razón: *porque*."),
    own(
      "U39.L05.a08",
      "G67",
      "*Escribe* con quién estás más de acuerdo y por qué.",
      WHO_I_AGREE,
      `^(?=.*${at(`(${AGREE}|${OPINION}|con (mariela|don rub[eé]n|kevin|do[nñ]a leti))`)})(?=.*(${at(REASON)}|${COMO_FIRST}))${NO_ESTAR_ACUERDO}${notCopy(WHO_I_AGREE)}${PARA}$`,
      "What counts: who you agree with and a reason (*porque, ya que, como…*).",
      { long: true },
    ),
    wrapup(
      "U39.L05.a09",
      ["For each person you found the opinion, the reason, and the example or fact.", "Doña Leti agreed in part: *en parte…, sin embargo…*"],
      ["Next: your own opinion, and a residents' meeting."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U39.L06

const MY_OPINION =
  "En mi opinión, los celulares no deberían estar en el salón de clases. Primero, porque los niños se distraen muchísimo: ven videos, juegan y no ponen atención. Además, muchos chavos pasan todo el día en redes sociales, así que la escuela es uno de los pocos lugares donde pueden platicar cara a cara con sus amigos. Es cierto que el celular puede ser útil para buscar información o para hablar con los papás en una emergencia; sin embargo, para eso la escuela tiene computadoras y un teléfono en la dirección. También es cierto que algunos maestros usan aplicaciones buenas, aunque eso se puede hacer con las tabletas de la escuela. Por último, sin celulares hay menos problemas de acoso en clase. Por eso creo que lo mejor es guardarlos en la mochila durante las clases y usarlos solo en el recreo.";
const MEETING = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who: `Junta de vecinos · ${who}`, es }] });
const FACADE = "Yo creo que sí hay que pintarla, porque está muy fea y además se está cayendo la pintura, así que el agua entra a las paredes.";
const CHAYO = "Tiene razón, doña Chayo, es mucho dinero. Sin embargo, si no la pintamos ahora, después va a costar más.";
const CONCRETE = "Pues el año pasado entró agua en el departamento 3 por la pared, y la reparación costó más de diez mil pesos.";

const L06: Lesson = {
  id: "U39.L06",
  slug: "u39-l06",
  title: "Mi opinión",
  profile: "ES",
  minutes: "12–14",
  objective: "Write and defend a short opinion with reasons, consequences and a concession.",
  version: "1",
  after: ["U39.L05"],
  activities: [
    {
      id: "U39.L06.a01",
      kind: "explain",
      step: 5,
      title: "Una opinión con estructura",
      concepts: ["G65", "G67", "P12"],
      blocks: [
        { kind: "text", text: "**1)** Tu opinión. **2)** Dos razones con conectores (*primero, porque…; además…*). **3)** Reconoce algo del otro lado (*es cierto que…; sin embargo…*, *aunque…*). **4)** Conclusión (*por eso, en conclusión*)." },
        { kind: "text", text: "*En mi opinión, cerrar la avenida los domingos es buena idea. Primero, porque… Además… Es cierto que algunos taxistas pierden clientes; sin embargo… Por eso creo que…*" },
        { kind: "note", text: "**In English:** opinion, two reasons, a concession to the other side, a conclusion; at least four different connectors. Topics are everyday ones: home office, pets in flats, phones at school." },
      ],
    },
    build(
      "U39.L06.a02",
      CARD.enMiOpinion,
      "*Ordena* el texto.",
      [
        "En mi opinión, cerrar la avenida los domingos es buena idea.",
        "Primero, porque los niños pueden jugar sin peligro.",
        "Además, baja la contaminación.",
        "Es cierto que algunos taxistas pierden clientes; sin embargo, es solo medio día.",
        "Por eso creo que deberían probarlo.",
      ],
      "Opinion, two reasons, a concession, a conclusion.",
    ),
    journal(
      "U39.L06.a03",
      CARD.enMiOpinion,
      "*Escribe* «Mi opinión» (140–180 palabras) sobre el home office, las mascotas en los departamentos o los celulares en la escuela: tu opinión, dos razones, algo del otro lado y una conclusión.",
      MY_OPINION,
      `^${words(140)}(?=.*${at(OPINION)})${times(2, `(${CAUSE}|adem[aá]s|primero|tambi[eé]n)`)}(?=.*${at(CONCESSION)})(?=.*${at(CONCLUSION)})${times(4, ANY_CONNECTOR)}${NO_CREO_SEA}${notCopy(MY_OPINION)}${PARA}$`,
      "What counts: at least 140 words, an opinion, two reasons, a concession (*es cierto que, aunque, sin embargo…*), a conclusion (*por eso, en conclusión*) and at least four connectors. (Rubric pending.)",
    ),
    turn(
      "U39.L06.a04",
      "G67",
      "*Da* tu opinión en la junta, con dos razones.",
      FACADE,
      `^(?=.*${at(OPINION)})${times(2, `(${REASON}|adem[aá]s|tambi[eé]n)`)}${NO_CREO_SEA}${notCopy(FACADE)}${PARA}$`,
      "What counts: an opinion (*creo que, para mí…*) with two reasons or consequences.",
      { long: true, scene: MEETING("Señor Fermín", "Siguiente punto: pintar la fachada del edificio. Cuesta cuarenta mil pesos entre todos. ¿Qué opinan?") },
    ),
    turn(
      "U39.L06.a05",
      "P12",
      "*Contesta* a doña Chayo con *usted*: dale la razón en algo, y después tu punto.",
      CHAYO,
      `^(?=.*${at("(tiene raz[oó]n|es cierto|en parte|puede ser|entiendo|s[ií],? pero)")})(?!.*${at("(tienes raz[oó]n|t[uú] crees|(?<!(se|no|lo|la|le|me|nos|ya|[eé]l|ella|usted|nadie|quien|que) )oye)")})(?=.*${at(`(pero|sin embargo|aunque|${CAUSE})`)})${NO_ESTAR_ACUERDO}${notCopy(CHAYO)}${PARA}$`,
      "What counts: partial agreement with *usted* (*tiene razón, es cierto…*) and then your point (*pero, sin embargo…*).",
      { long: true, scene: MEETING("Doña Chayo", "Pues yo no estoy de acuerdo. Es muchísimo dinero, y yo vivo de mi pensión.") },
    ),
    turn(
      "U39.L06.a06",
      "G65",
      "Doña Chayo pide una razón concreta. *Dásela*.",
      CONCRETE,
      `^${words(8)}${notCopy(CONCRETE)}${PARA}$`,
      "What counts: a concrete reason or example (a fact, a number, something that happened).",
      { long: true, scene: MEETING("Doña Chayo", "A ver, ¿y por qué tanta prisa? Deme una razón concreta.") },
    ),
    wrapup(
      "U39.L06.a07",
      ["You wrote an opinion with reasons, a concession and a conclusion.", "At the meeting you gave reasons, agreed in part with doña Chayo (*usted*) and gave a concrete fact.", "Try the meeting out loud too: speaking is practice for now."],
      ["Your text is saved in your Journal. Next: the Unit 39 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U39.L07 — check

const PHONES: Block = {
  kind: "dialogue",
  lines: [
    { who: "Foro «Comer en Puebla» · ¿Deberían los restaurantes prohibir el celular en la mesa?", es: "Un restaurante del centro da un postre gratis a las mesas que dejan sus celulares en una caja. ¿Ustedes qué opinan?" },
    { who: "Paola", es: "Me parece una idea genial. Como todos vemos el celular todo el tiempo, ya nadie platica. Además, la comida se enfría mientras tomamos fotos." },
    { who: "Arturo", es: "No estoy muy de acuerdo. Yo tengo una niña chiquita y, si la escuela me llama, tengo que contestar. Prohibirlo no es la solución, sino pedir respeto." },
    { who: "Sofía", es: "En parte sí. Sin embargo, no me gusta la palabra «prohibir». Un postre gratis está bien; obligar a la gente, no." },
  ],
};
const PARTIAL: Block = { kind: "dialogue", lines: [{ who: "Platícame · Iván", es: "Yo creo que los restaurantes deberían prohibir los celulares. ¡Punto!" }] };
const PARTIAL2: Block = { kind: "dialogue", lines: [{ who: "Platícame · Hana", es: "Para mí, las mascotas no deberían vivir en departamentos. Es cruel." }] };
const CHECK_OPINION =
  "En mi opinión, los restaurantes no deberían prohibir el celular, pero sí pueden invitar a la gente a guardarlo. Primero, porque cada persona es diferente: algunos necesitan estar disponibles por su trabajo o por sus hijos. Además, prohibir algo siempre molesta a los clientes, así que el restaurante podría perderlos. Es cierto que platicar sin celular es más bonito; sin embargo, eso es una decisión de cada mesa. Por eso creo que la idea del postre gratis es la mejor.";

const L07: Lesson = {
  id: "U39.L07",
  slug: "u39-l07",
  title: "Comprobación de la Unidad 39",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, in new situations, that you can understand opinions, use connectors, agree in part and write a structured opinion.",
  version: "1",
  after: ["U39.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U39.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: un foro sobre celulares en los restaurantes, conectores mezclados, dos respuestas con acuerdo parcial y tu opinión." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U39.L07.a02", CARD.celular, "*Lee el foro y contesta*: ¿qué hace el restaurante?", PHONES, ["(postre|dessert)", "(caja|box|dej|leave|guard|celular|phone)"], "Da un postre gratis a las mesas que dejan sus celulares en una caja.", "*Da un postre gratis a las mesas que dejan sus celulares en una caja.*"),
    read("U39.L07.a03", "G65", "*Contesta*: ¿por qué le gusta la idea a Paola? Da una razón.", PHONES, ["(platic|talk|chat|convers|enfri|cold|foto|photo)"], "Porque ya nadie platica, y la comida se enfría con las fotos.", "*Como todos vemos el celular todo el tiempo, ya nadie platica.*"),
    read("U39.L07.a04", "P12", "*Contesta*: ¿Arturo está de acuerdo? ¿Por qué?", PHONES, ["(no|disagree|against|contra)", "(hij|nin|daughter|child|kid|escuela|school|contest|answer)"], "No mucho: tiene una niña y tiene que contestar si llama la escuela.", "*No estoy muy de acuerdo. Yo tengo una niña chiquita.*", { not: "(si esta de acuerdo|yes he agrees|he agrees completely)" }),
    read("U39.L07.a05", "P12", "*Contesta*: ¿qué acepta Sofía y qué no?", PHONES, ["(postre|dessert|gratis|free|idea)", "(prohib|ban|oblig|force|forbid)"], "Acepta el postre gratis, pero no le gusta prohibir ni obligar.", "*Un postre gratis está bien; obligar a la gente, no.*"),
    write("U39.L07.a06", "G65", "*Completa*: «___ era domingo, el restaurante estaba lleno.»", ["Como", "Ya que"], "*Como* + the cause, first.", {
      placeholder: "el conector",
      accepted: [{ answer: "Porque", feedback: "Fine in conversation; in writing, *como* usually opens the sentence.", tag: "porque-inicio" }],
    }),
    write("U39.L07.a07", CARD.sino, "*Completa*: «No es un castigo, ___ una invitación.»", ["sino"], "*No A, sino B.*", { placeholder: "el conector", wrong: [{ answer: "pero", ...pero }] }),
    write("U39.L07.a08", CARD.sinEmbargo, "*Completa*: «La idea es buena; ___, no a todos les gusta.»", ["sin embargo"], "*; sin embargo,*", { placeholder: "el conector", wrong: [{ answer: "sino", ...pero }] }),
    write("U39.L07.a09", CARD.asiQue, "*Completa*: «No llevé celular, ___ platiqué toda la cena.»", ["así que", "por eso", "entonces"], "A consequence: *así que, por eso, entonces*.", {
      placeholder: "el conector",
      wrong: [{ answer: "porque", feedback: "Talking all dinner is the consequence: *así que, por eso*.", tag: "causa-consecuencia" }],
    }),
    write("U39.L07.a10", CARD.deAcuerdo, "*Corrige*: «Estoy acuerdo contigo.»", ["Estoy de acuerdo contigo"], "*Estar **de** acuerdo.*", {
      long: true,
      placeholder: "la oración",
      wrong: [{ answer: "Estoy acuerdo contigo", feedback: "It needs *de*: *estoy de acuerdo*.", tag: "estar-acuerdo" }],
    }),
    turn(
      "U39.L07.a11",
      "P12",
      "*Contesta* a Iván con un acuerdo parcial y una razón.",
      "Sí, pero prohibir es demasiado, porque hay gente que necesita contestar.",
      `^(?=.*${at(SOFT_NO)})(?=.*(${at(REASON)}|${COMO_FIRST}))${NO_ESTAR_ACUERDO}${PARA}$`,
      "What counts: partial agreement or soft disagreement, and a reason.",
      { long: true, scene: PARTIAL },
    ),
    turn(
      "U39.L07.a12",
      "P12",
      "*Contesta* a Hana con un acuerdo parcial y una razón.",
      "Tienes razón en que algunos perros grandes sufren, pero los gatos viven muy bien en departamentos porque no necesitan mucho espacio.",
      `^(?=.*${at(SOFT_NO)})(?=.*(${at(REASON)}|${COMO_FIRST}))${NO_ESTAR_ACUERDO}${PARA}$`,
      "What counts: partial agreement or soft disagreement, and a reason.",
      { long: true, scene: PARTIAL2 },
    ),
    own(
      "U39.L07.a13",
      "G67",
      "*Escribe* tu opinión para el foro (100–140 palabras): opinión, dos razones, algo del otro lado y una conclusión.",
      CHECK_OPINION,
      `^${words(80)}(?=.*${at(OPINION)})${times(2, `(${CAUSE}|adem[aá]s|primero|tambi[eé]n)`)}(?=.*${at(CONCESSION)})(?=.*${at(CONCLUSION)})${NO_CREO_SEA}${notCopy(CHECK_OPINION)}${PARA}$`,
      "What counts: an opinion, two reasons, a concession and a conclusion, in at least 80 words. (Rubric pending.)",
      { long: true },
    ),
    wrapup(
      "U39.L07.a14",
      ["Unit 39 check done: opinions with reasons, connectors, and agreeing in part.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 40, *El lugar donde vivo*."],
    ),
  ],
};

export const UNIT_39: Unit = {
  id: "U39",
  slug: "u39",
  number: 39,
  level: "b1",
  course: "B1.2",
  title: "Creo que…",
  english: "I think…",
  purpose:
    "Giving and defending an opinion: creo que and me parece que with the ordinary verb, reasons and consequences (porque, como, así que, por eso), contrast (pero, sino, sin embargo, aunque, en cambio), and agreeing or disagreeing without clashing. Then a neighbourhood forum, your own opinion and a residents' meeting.",
  note: "No creo que + subjunctive is recognition only (B2). Pienso de que and según yo are heard in Mexico and accepted; entonces as «so» is very Mexican. Topics are everyday ones. The app and the forums are made up. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
