// Unit 43 — Te recomiendo que (Course B1.3, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §4, Unidad 43 (U43.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The subjunctive of influence (G60 part 1: *te recomiendo que, les pido
// que*; *decir que* + indicative informs, + subjunctive asks) and of valuing
// (G60 part 2: *es importante tomar agua* for everyone, *es importante que
// tomes agua* for you; *más vale que* [V]; *es verdad que* + indicative for
// recognition). Mexican usage [V]: *hablarle a alguien* = to phone, *el
// adulto mayor*, *el depa*. The health leaflet is made up, written with
// general, well-established advice, and the lesson says it doesn't replace a
// doctor (review by a health professional is pending). Protección Civil is a
// public institution, a reference, not a brand. B1 language (CB1-3); open
// writing checked by target elements, rubric pending (CB1-9).
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at } from "./a2";
import { INFLUENCE, NO_IND_AFTER, NO_WANT_CALQUE, VALUE, withSubj, wishes } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_43_CONTENT_KEY = "sobremesa-lesson-content-u43";

const CARD = {
  recomendar: "medio-mas-verbos-3-recomendar",
  sugerir: "medio-mas-verbos-3-sugerir",
  aconsejar: "extra-verbos-1-aconsejar",
  pedir: "basico-verbos-comunes-2-pedir",
  evitar: "medio-mas-verbos-2-evitar",
  mareo: "medio-salud-y-bienestar-mareo",
  identificacion: "medio-mas-sustantivos-identificacion",
  lluvia: "tiempo-lluvia",
  tomesAgua: "frases-avanzado-es-importante-que-es-importante-que-tomes-mucha-agua",
  traigaIdentificacion: "frases-avanzado-es-importante-que-es-necesario-que-traiga-una-identifi",
  esNormal: "frases-avanzado-es-importante-que-es-normal-que-te-sientas-asi",
  masVale: "frases-avanzado-es-importante-que-mas-vale-que-te-apures",
  tomeAgua: "frases-avanzado-de-usted-1-es-importante-que-tome-mucha-agua",
  necesitoQue: "frases-avanzado-quiero-que-necesito-que-me-ayudes-con-la-mudanza",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Soft advice with the conditional (U38). */
const SOFT = "(yo que t[uú]|yo en tu lugar|deber[ií]as|podr[ií]as|ser[ií]a (bueno|mejor|buena idea))";
/** *Usted* only: no *tú* forms. */
const NO_TU = "(?!.*(^|[ ¿¡,])(t[uú]|te|ti|tus?|tomes|salgas|vayas|cuides|tengas|est[eé]s|puedes|tienes)(?=[ ,.;:!?]|$))";
/** *Es importante* + infinitive (for everyone). */
const VALUE_INF = "(es (muy )?(importante|necesario|mejor|buena idea|preferible)|m[aá]s vale) (no )?[a-záéíóúñü]+(ar|er|ir)(se|lo|la|los|las)?";

const influenceInd = (answer: string, form: string) => ({
  answer,
  feedback: `When you ask someone else to do something, their verb goes in the subjunctive: *${form}*.`,
  tag: "influencia-indicativo",
});
const valueInd = (answer: string, form: string) => ({
  answer,
  feedback: `*Es importante / mejor / normal que* + the subjunctive: *${form}*.`,
  tag: "valoracion-indicativo",
});
const decir = (answer: string, feedback: string) => ({ answer, feedback, tag: "decir-informa-pide" });

// ---------------------------------------------------------------------------
// U43.L01

const BACK = "Te recomiendo que vayas al doctor. También te sugiero que no cargues cosas pesadas esta semana.";
const VISIT = "¡Qué gusto que vengas! Te recomiendo que traigas chamarra, porque en la noche hace frío. Te sugiero que pruebes los tacos de canasta del mercado. Te pido que me avises cuando llegues a la central. Y te aconsejo que no tomes taxi en la calle.";

const L01: Lesson = {
  id: "U43.L01",
  slug: "u43-l01",
  title: "Te pido que, te recomiendo que",
  profile: "GR",
  minutes: "9–11",
  objective: "Influence someone else with recomendar, sugerir, pedir, aconsejar and decir (asking) + que + subjunctive.",
  version: "1",
  after: ["U42.L06"],
  activities: [
    {
      id: "U43.L01.a01",
      kind: "explain",
      step: 2,
      title: "Cuando quieres que otro haga algo",
      concepts: ["G60"],
      blocks: [
        { kind: "text", text: "Cuando quieres que **otra persona** haga algo, su verbo va en subjuntivo: *Te recomiendo que **pruebes** el pozole. Les pido que **lleguen** a tiempo.* El pronombre (*te, le, les*) dice a quién." },
        {
          kind: "examples",
          items: [
            { es: "Te sugiero que lleves paraguas.", en: "" },
            { es: "Les aconsejo que reserven antes.", en: "" },
            { es: "Mi mamá siempre me pide que le hable los domingos.", en: "*hablarle a alguien* = to phone someone (Mexico) [V]" },
            { es: "Me dice que viene. · Me dice que venga.", en: "she tells me she's coming (informs) · she tells me to come (asks)" },
          ],
        },
        { kind: "note", text: "**In English:** advise / ask / recommend someone *to* do something = verb + *que* + subjunctive (*te recomiendo que descanses*), never ~~*recomiendo tú descansar*~~. *Decir que* + indicative reports; + subjunctive asks." },
      ],
    },
    write("U43.L01.a02", CARD.recomendar, "*Transforma*: «Deberías descansar.» → «Te recomiendo que ___.»", ["descanses"], "*Te recomiendo que descanses.*", { activityType: "GU", placeholder: "el verbo", wrong: [influenceInd("descansas", "descanses")] }),
    pick("U43.L01.a03", "G60", "«Mi mamá me dice que venga a comer.» Quiere decir…", ["She asks me to come to lunch.", "She tells me she's coming to lunch."], 0, "*Que venga* (subjunctive): she's asking.", {
      wrong: { 1: { feedback: "*Venga* is subjunctive: she's asking me to come. «She's coming» would be *que viene*.", tag: "decir-informa-pide" } },
    }),
    pick("U43.L01.a04", "G60", "«Toño me dice que viene más tarde.» Quiere decir…", ["He tells me he's coming later.", "He asks me to come later."], 0, "*Que viene* (indicative): he's informing.", {
      wrong: { 1: { feedback: "*Viene* is indicative: he's telling me a fact. Asking would be *que venga*.", tag: "decir-informa-pide" } },
    }),
    write("U43.L01.a05", CARD.sugerir, "*Completa*: «Te sugiero que ___ (llevar) paraguas.»", ["lleves"], "*Que lleves.*", { placeholder: "el verbo", wrong: [influenceInd("llevas", "lleves")] }),
    write("U43.L01.a06", CARD.aconsejar, "*Completa*: «Les aconsejo que ___ (reservar) antes.»", ["reserven"], "*Que reserven.*", { placeholder: "el verbo", wrong: [influenceInd("reservan", "reserven")] }),
    write("U43.L01.a07", CARD.pedir, "*Completa*: «Mi mamá siempre me pide que le ___ (hablar, yo) los domingos.»", ["hable"], "*Que le hable* = that I phone her (Mexico).", { placeholder: "el verbo", wrong: [influenceInd("hablo", "hable")] }),
    write("U43.L01.a08", CARD.recomendar, "*Escribe* en español: «I recommend you try the pozole.»", ["Te recomiendo que pruebes el pozole"], "*Te recomiendo que pruebes el pozole.*", {
      long: true,
      placeholder: "en español",
      wrong: [
        { answer: "Recomiendo tú probar el pozole", feedback: "«Recommend you to…» = *te recomiendo que* + subjunctive: *te recomiendo que pruebes*.", tag: "recomiendo-tu-infinitivo" },
        influenceInd("Te recomiendo que pruebas el pozole", "pruebes"),
      ],
    }),
    write("U43.L01.a09", "G60", "*Completa*: «Lucía dice que ___ (estar, ella) muy cansada.» (informa)", ["está"], "She's reporting a fact: indicative, *está*.", { placeholder: "el verbo", wrong: [decir("esté", "She's informing, not asking: *dice que está*.")] }),
    write("U43.L01.a10", "G60", "*Completa*: «Lucía me dice que la ___ (esperar, yo) en la puerta.» (pide)", ["espere"], "She's asking: subjunctive, *espere*.", { placeholder: "el verbo", wrong: [decir("espero", "She's asking me to: *me dice que la espere*.")] }),
    own(
      "U43.L01.a11",
      CARD.recomendar,
      "Tu amiga tiene dolor de espalda. *Dale* dos recomendaciones con subjuntivo.",
      BACK,
      `^${withSubj(2, INFLUENCE)}${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(BACK)}${PARA}$`,
      "What counts: two recommendations with *te recomiendo / sugiero / aconsejo que* + subjunctive.",
      { long: true },
    ),
    turn(
      "U43.L01.a12",
      CARD.recomendar,
      "Iván viene a visitarte. *Contéstale* con cuatro recomendaciones.",
      VISIT,
      `^${withSubj(3, INFLUENCE)}${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(VISIT)}${PARA}$`,
      "What counts: at least three recommendations or requests with *te recomiendo / sugiero / pido que* + subjunctive.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Iván", es: "¡Ya compré el boleto! Llego el viernes a la central. ¿Qué me recomiendas?" }] } },
    ),
    wrapup(
      "U43.L01.a13",
      ["*Te recomiendo / sugiero / pido / aconsejo que* + subjunctive.", "*Me dice que viene* (informs) · *me dice que venga* (asks)."],
      ["Next: *es importante que…*"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U43.L02

const NEW_JOB = "Es normal que estés nervioso el primer día. Es importante que llegues temprano. Es mejor que preguntes todo lo que no entiendas.";
const HOUSE_RULES =
  "Reglas del depa: es importante lavar los trastes el mismo día y es necesario bajar la voz después de las once. Toño, es mejor que no dejes tu bici en la sala. Lucía, más vale que pagues la luz a tiempo esta vez.";

const L02: Lesson = {
  id: "U43.L02",
  slug: "u43-l02",
  title: "Es importante que",
  profile: "GR",
  minutes: "8–10",
  objective: "Give a value judgement: the infinitive for everyone, que + subjunctive for someone.",
  version: "1",
  after: ["U43.L01"],
  activities: [
    {
      id: "U43.L02.a01",
      kind: "explain",
      step: 2,
      title: "Para todos o para ti",
      concepts: ["G60"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Es importante tomar agua.", en: "for everyone: the infinitive" },
            { es: "Es importante que tomes agua.", en: "for you: *que* + subjunctive" },
            { es: "Es mejor que salgas temprano: hay mucho tráfico.", en: "" },
            { es: "Es normal que te sientas cansado los primeros días.", en: "" },
            { es: "Más vale que llegues a tiempo.", en: "you'd better… (very common in Mexico) [V]" },
          ],
        },
        { kind: "text", text: "Expresiones: *es importante, es necesario, es mejor, es buena idea, es normal, más vale.* Ojo: *es verdad que* y *es cierto que* van con **indicativo**: no valoran, afirman (*Es verdad que **hay** mucho tráfico*)." },
        { kind: "note", text: "**In English:** «it's important to…» (general) = infinitive; «it's important that you…» = *que* + subjunctive. Never ~~*es importante de*~~." },
      ],
    },
    pick("U43.L02.a02", CARD.tomesAgua, "Un consejo para todos: «Es importante ___ agua.»", ["tomar", "que tome"], 0, "General, for everyone: the infinitive."),
    pick("U43.L02.a03", CARD.tomesAgua, "Un consejo para tu amigo: «Es importante que ___ agua.»", ["tomes", "tomas"], 0, "For him: *que* + subjunctive.", { wrong: { 1: { feedback: "After *es importante que*, the subjunctive: *tomes*.", tag: "valoracion-indicativo" } } }),
    write("U43.L02.a04", "G60", "*Completa*: «Es mejor que ___ (salir, tú) temprano.»", ["salgas"], "*Salgo → salgas.*", { activityType: "GU", placeholder: "el verbo", wrong: [valueInd("sales", "salgas")] }),
    write("U43.L02.a05", CARD.traigaIdentificacion, "*Completa*: «Es necesario ___ (llevar) identificación.» (para todos)", ["llevar"], "General: the infinitive.", {
      placeholder: "el verbo",
      wrong: [{ answer: "de llevar", feedback: "No *de*: *es necesario llevar*.", tag: "valoracion-de" }],
    }),
    write("U43.L02.a06", CARD.esNormal, "*Completa*: «Es normal que te ___ (sentir) cansado los primeros días.»", ["sientas"], "*Siento → sientas.*", { placeholder: "el verbo", wrong: [valueInd("sientes", "sientas")] }),
    write("U43.L02.a07", CARD.masVale, "*Completa*: «Más vale que ___ (llegar, tú) a tiempo.»", ["llegues"], "*Llegues*: *g → gu*.", { placeholder: "el verbo", wrong: [valueInd("llegas", "llegues")] }),
    pick("U43.L02.a08", "G60", "«Es verdad que ___ mucho tráfico.»", ["hay", "haya"], 0, "*Es verdad que* states a fact: indicative, *hay*."),
    own(
      "U43.L02.a09",
      CARD.esNormal,
      "Tu amigo empieza un trabajo el lunes. *Escribe* tres valoraciones para él.",
      NEW_JOB,
      `^${withSubj(3, VALUE)}${NO_IND_AFTER}${notCopy(NEW_JOB)}${PARA}$`,
      "What counts: three judgements with *es importante / normal / mejor que, más vale que* + subjunctive.",
      { long: true },
    ),
    own(
      "U43.L02.a10",
      "G60",
      "*Escribe* las reglas de un depa compartido: dos para todos (infinitivo) y dos para alguien (*que* + subjuntivo).",
      HOUSE_RULES,
      `^(?=(.*?(^|[ ¿¡,])${VALUE_INF}(?=[ ,.;:!?]|$)){2})${withSubj(2, VALUE)}${NO_IND_AFTER}${notCopy(HOUSE_RULES)}${PARA}$`,
      "What counts: two general rules (*es importante lavar…*) and two for someone (*es mejor que no dejes…*).",
      { long: true },
    ),
    wrapup(
      "U43.L02.a11",
      ["For everyone: *es importante tomar agua*. For someone: *es importante que tomes agua*.", "*Es verdad que* + indicative: it states, it doesn't value."],
      ["Next: a health leaflet for the hot season."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U43.L03

const LEAFLET: Block = {
  kind: "dialogue",
  lines: [
    { who: "Clínica Los Fresnos · Folleto «Temporada de calor»", es: "En abril y mayo las temperaturas pueden pasar de 35 grados. Estas recomendaciones son generales y no sustituyen la consulta con su médico." },
    { who: "Para todos", es: "Tome agua durante todo el día, aunque no tenga sed. Evite el sol de 12 a 4 de la tarde. Use ropa ligera y de colores claros. Si tiene mareo, dolor de cabeza o mucho cansancio, busque sombra, tome agua y llame al número de la clínica." },
    { who: "Adultos mayores", es: "Es importante que los adultos mayores no se queden solos en los días de más calor: con la edad se siente menos la sed y la deshidratación llega más rápido. Le recomendamos que les hable o los visite todos los días." },
    { who: "Niños", es: "Nunca deje a un niño dentro de un coche, ni por unos minutos. Es mejor que jueguen afuera temprano en la mañana o después de las cinco." },
  ],
};
const NEIGHBOUR = "Doña Chayo, le recomiendo que tome agua aunque no tenga sed. Es mejor que no salga de 12 a 4. Y le pido que me hable si se siente mareada.";

const L03: Lesson = {
  id: "U43.L03",
  slug: "u43-l03",
  title: "Recomendaciones de salud",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a health-centre leaflet: what it recommends, for whom and why.",
  version: "1",
  after: ["U43.L02"],
  activities: [
    {
      id: "U43.L03.a01",
      kind: "explain",
      step: 1,
      title: "Un folleto",
      concepts: [],
      blocks: [
        { kind: "text", text: "Separa **qué** se recomienda, **para quién** y **por qué**. Fíjate en *es importante que, le recomendamos que, evite, tome* (mandatos de *usted*)." },
        { kind: "note", text: "Palabras: *la deshidratación, el mareo, la sombra, el adulto mayor* (una persona mayor: así se dice en México [V]), *evitar, la temporada, la insolación*. La clínica es inventada; el folleto da consejos generales y **no sustituye a un médico**." },
        { kind: "note", text: "**In English:** find what is advised, for whom, and why. Answer in Spanish or English." },
      ],
    },
    read("U43.L03.a02", CARD.tomeAgua, "*Lee el folleto y contesta*: ¿cuándo hay que tomar agua?", LEAFLET, ["(todo el dia|all day|aunque no|even if|sed|thirsty|siempre|always)"], "Todo el día, aunque no tenga sed.", "*Tome agua durante todo el día, aunque no tenga sed.*"),
    read("U43.L03.a03", CARD.evitar, "*Contesta*: ¿qué horas hay que evitar el sol?", LEAFLET, ["(12|doce|noon|mediodia)", "(4|cuatro|four)"], "De 12 a 4 de la tarde.", "*Evite el sol de 12 a 4 de la tarde.*"),
    read("U43.L03.a04", CARD.mareo, "*Contesta*: ¿qué hacer si tiene mareo?", LEAFLET, ["(sombra|shade|agua|water|llam|call|clinica|clinic)"], "Buscar sombra, tomar agua y llamar a la clínica.", "*Busque sombra, tome agua y llame al número de la clínica.*"),
    read(
      "U43.L03.a05",
      "G60",
      "*¿Por qué crees que* el folleto habla de los adultos mayores?",
      LEAFLET,
      ["(sed|thirst|deshidrat|dehydrat|rapid|fast|solos|alone|edad|age|old|riesgo|risk|vulnerab|peligro|danger)"],
      "Porque sienten menos la sed y se deshidratan más rápido, y es peligroso que estén solos.",
      "*Con la edad se siente menos la sed y la deshidratación llega más rápido.*",
    ),
    read("U43.L03.a06", "G60", "*Contesta*: ¿qué nunca hay que hacer con un niño?", LEAFLET, ["(coche|car|auto|carro)"], "Dejarlo dentro de un coche, ni por unos minutos.", "*Nunca deje a un niño dentro de un coche.*"),
    read("U43.L03.a07", "G60", "*¿Para qué* dice el folleto que «no sustituye la consulta con su médico»?", LEAFLET, ["(medic|doctor|general|consult|replace|sustitu|no es|isnt|is not|serio|serious|ir al|go to)"], "Para dejar claro que son consejos generales: si alguien se siente mal, tiene que ir al médico.", "*Estas recomendaciones son generales y no sustituyen la consulta con su médico.*"),
    bank("U43.L03.a10", "frases-avanzado-de-usted-1-es-importante-que-tome-mucha-agua", "Para doña Chayo, de *usted*: *Le recomiendo que ___ a la sombra.* (*estar*)", ["está", "esté", "estés"], 1, "*Le recomiendo que* + subjuntivo, con *usted*: *esté*.", { wrong: { 2: { feedback: "*estés* es de *tú*; a doña Chayo se le habla de *usted*: *esté*.", tag: "tu-usted" } } }),
    own(
      "U43.L03.a08",
      CARD.tomeAgua,
      "*Escribe* tres recomendaciones del folleto para doña Chayo, con *usted*.",
      NEIGHBOUR,
      `^${withSubj(3, `(${INFLUENCE}|${VALUE})`)}${NO_TU}${NO_IND_AFTER}${notCopy(NEIGHBOUR)}${PARA}$`,
      "What counts: three recommendations with *le recomiendo que, es mejor que, le pido que* + subjunctive, and *usted*.",
      { long: true },
    ),
    wrapup(
      "U43.L03.a09",
      ["You separated what is advised, for whom and why.", "Leaflets use *usted* commands (*tome, evite*) and *es importante que*."],
      ["Next: advice for someone new to your city."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U43.L04

const WELCOME =
  "¡Bienvenida a Puebla, Hana! Ya verás que te va a encantar. Primero, es importante que saques tu tarjeta del transporte, porque sin ella no puedes subirte al camión. Te recomiendo que pruebes las chalupas del barrio de Analco y que vayas a la feria del mole en octubre. Si buscas departamento, yo que tú, no rentaría en el centro: es bonito, pero hay mucho ruido los fines de semana. Es mejor que busques por La Paz o por Huexotitla. También te sugiero que lleves siempre un suéter, porque en la tarde refresca. Y más vale que no compres nada en la calle sin preguntar el precio primero. Ojalá que te sientas en casa muy pronto. ¡Aquí estoy para lo que necesites!";
const DANIEL = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "En el pasillo · Daniel (vecino nuevo)", es }] });
const ASK = "¡Bienvenido! ¿De dónde vienes? ¿Y a qué te dedicas?";
const TWO_ADVICE = "Entonces te recomiendo que cierres bien las ventanas para dormir en el día. Y es importante que saques al perro antes de las diez de la noche.";
const DONT_KNOW = "Mmm, no sé, la verdad. Pero te recomiendo que le preguntes a doña Chayo, que tiene dos gatos.";

const L04: Lesson = {
  id: "U43.L04",
  slug: "u43-l04",
  title: "Consejos para el recién llegado",
  profile: "ES",
  minutes: "12–14",
  objective: "Advise someone moving to your city, mixing the conditional, influence and value judgements.",
  version: "1",
  after: ["U43.L03"],
  activities: [
    {
      id: "U43.L04.a01",
      kind: "explain",
      step: 5,
      title: "Bienvenido a mi ciudad",
      concepts: ["G60", "G56"],
      blocks: [
        { kind: "text", text: "**1)** Saludo. **2)** Lo más importante (*Es importante que…*). **3)** Recomendaciones (*Te recomiendo que…*). **4)** Lo que debe evitar (*Yo que tú, no…*). **5)** Una advertencia amable (*Más vale que…*). **6)** Despedida con un deseo (*Ojalá que…*)." },
        { kind: "text", text: "*¡Bienvenida a Puebla, Hana! Es importante que saques tu tarjeta del transporte… Te recomiendo que pruebes las chalupas… Yo que tú, no rentaría en el centro. Ojalá que te guste mucho la ciudad.*" },
        { kind: "note", text: "**In English:** vary the advice: the conditional (*yo que tú…*), influence (*te recomiendo que…*) and value (*es importante que…*), and end with a wish. If you don't know something, say so and suggest who might." },
      ],
    },
    build(
      "U43.L04.a02",
      CARD.recomendar,
      "*Ordena* el correo.",
      ["¡Bienvenida a Puebla, Hana!", "Es importante que saques tu tarjeta del transporte.", "Te recomiendo que pruebes las chalupas de Analco.", "Yo que tú, no rentaría en el centro.", "Ojalá que te guste mucho la ciudad."],
      "Greeting, the most important thing, recommendations, what to avoid, a wish.",
    ),
    journal(
      "U43.L04.a03",
      CARD.recomendar,
      "*Escribe* «Bienvenido a mi ciudad» (140–180 palabras) para alguien que se muda: consejos de tres formas distintas y un deseo final.",
      WELCOME,
      `^${words(120)}(?=.*${at(SOFT)})${withSubj(1, INFLUENCE)}${withSubj(1, VALUE)}${wishes(4)}(?=.*${at("(ojal[aá]|espero que|que te (vaya|guste|sientas|la pases))")})${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(WELCOME)}${PARA}$`,
      "What counts: at least 120 words; the conditional (*yo que tú…*), influence (*te recomiendo que…*) and value (*es importante que…*); four subjunctives; a wish at the end. (Rubric pending.)",
    ),
    turn(
      "U43.L04.a04",
      "G60",
      "Llega un vecino nuevo. *Hazle* dos preguntas antes de aconsejarlo.",
      ASK,
      `^(?=(.*?\\?){2})${notCopy(ASK)}${PARA}$`,
      "What counts: two questions (*¿De dónde vienes? ¿A qué te dedicas?*).",
      { long: true, scene: DANIEL("¡Hola! Soy Daniel, me acabo de mudar al 3. ¿Me das algunos consejos sobre la colonia?") },
    ),
    turn(
      "U43.L04.a05",
      "G60",
      "*Dale* dos consejos con subjuntivo, pensando en lo que te contó.",
      TWO_ADVICE,
      `^${wishes(2)}${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(TWO_ADVICE)}${PARA}$`,
      "What counts: two pieces of advice with *te recomiendo que, es importante que…* + subjunctive.",
      { long: true, scene: DANIEL("Vengo de Mérida. Trabajo de noche en un hospital, y tengo un perro que se llama Chicharrón.") },
    ),
    turn(
      "U43.L04.a06",
      CARD.recomendar,
      "No sabes dónde hay veterinario. *Dilo* y propón otra cosa.",
      DONT_KNOW,
      `^(?=.*${at("(no s[eé]|ni idea|no tengo idea|no conozco)")})${wishes(1)}${NO_IND_AFTER}${notCopy(DONT_KNOW)}${PARA}$`,
      "What counts: an honest *no sé* and a suggestion with the subjunctive (*te recomiendo que le preguntes a…*).",
      { long: true, scene: DANIEL("Oye, ¿y sabes dónde hay un veterinario por aquí?") },
    ),
    wrapup(
      "U43.L04.a07",
      ["You advised with the conditional, influence and value, and ended with a wish.", "You asked Daniel first, and said honestly what you didn't know.", "Try the chat out loud too: speaking is practice for now."],
      ["Your text is saved in your Journal. Next: the Unit 43 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U43.L05 — check

const RAIN: Block = {
  kind: "dialogue",
  lines: [
    { who: "Protección Civil municipal · Folleto «Temporada de lluvias»", es: "De junio a septiembre llueve casi todas las tardes. Le recomendamos que tenga a la mano una lámpara, agua embotellada y sus documentos importantes en una bolsa de plástico." },
    { who: "Durante la tormenta", es: "Es importante que no cruce calles inundadas, ni a pie ni en coche: treinta centímetros de agua pueden arrastrar un auto. Aléjese de los postes de luz y de los árboles." },
    { who: "En su casa", es: "Es necesario limpiar las coladeras y las azoteas antes de la temporada. Si vive en una zona baja, es mejor que tenga un plan para salir rápido con su familia." },
  ],
};
const EXCHANGE: Block = { kind: "dialogue", lines: [{ who: "Correo · Emma (estudiante de intercambio, de Francia)", es: "¡Hola! En agosto llego a tu ciudad para estudiar un semestre. No conozco a nadie y mi español todavía es básico. ¿Qué me recomiendas?" }] };
const EMMA =
  "¡Hola, Emma! Qué gusto que vengas. Te recomiendo que vivas con una familia o con estudiantes mexicanos, así practicas mucho. Es importante que lleves paraguas, porque en agosto llueve todas las tardes. Yo que tú, me inscribiría a un club de la universidad para conocer gente. Ojalá que te encante la ciudad.";

const L05: Lesson = {
  id: "U43.L05",
  slug: "u43-l05",
  title: "Comprobación de la Unidad 43",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can understand recommendations and give advice and value judgements with the subjunctive.",
  version: "1",
  after: ["U43.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U43.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: un folleto de Protección Civil para la temporada de lluvias, formas mezcladas de las Unidades 42 y 43, y un correo de una estudiante de intercambio." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U43.L05.a02", CARD.lluvia, "*Lee el folleto y contesta*: ¿qué recomiendan tener a la mano?", RAIN, ["(lampara|lamp|torch|flashlight|agua|water|document|papers|bolsa|bag)"], "Una lámpara, agua embotellada y los documentos en una bolsa de plástico.", "*Le recomendamos que tenga a la mano una lámpara, agua embotellada y sus documentos…*"),
    read("U43.L05.a03", "G60", "*Contesta*: ¿por qué no hay que cruzar calles inundadas?", RAIN, ["(arrastr|drag|sweep|carry|llev|30|treinta|thirty|peligro|danger)"], "Porque treinta centímetros de agua pueden arrastrar un coche.", "*Treinta centímetros de agua pueden arrastrar un auto.*"),
    read("U43.L05.a04", "G60", "*Contesta*: ¿qué hay que limpiar antes de la temporada?", RAIN, ["(coladera|drain|azotea|roof)"], "Las coladeras y las azoteas.", "*Es necesario limpiar las coladeras y las azoteas.*"),
    read("U43.L05.a05", "G60", "*Contesta*: ¿qué recomiendan a quien vive en una zona baja?", RAIN, ["(plan|salir|leave|escape|evacu)"], "Tener un plan para salir rápido con su familia.", "*Es mejor que tenga un plan para salir rápido.*"),
    write("U43.L05.a06", "G60", "*Completa*: «Te recomiendo que ___ (hacer) la reservación hoy.»", ["hagas"], "*Hago → hagas.*", { placeholder: "el verbo", wrong: [influenceInd("haces", "hagas")] }),
    write("U43.L05.a07", "G60", "*Completa*: «Es normal que no ___ (entender, tú) todo al principio.»", ["entiendas"], "*Entiendo → entiendas.*", { placeholder: "el verbo", wrong: [valueInd("entiendes", "entiendas")] }),
    write("U43.L05.a08", "G60", "*Completa*: «Es buena idea ___ (llegar) temprano.» (para todos)", ["llegar"], "General: the infinitive.", { placeholder: "el verbo" }),
    write("U43.L05.a09", "G60", "*Completa*: «Hana dice que ___ (tener, ella) hambre.» (informa)", ["tiene"], "Reporting a fact: indicative.", { placeholder: "el verbo", wrong: [decir("tenga", "She's informing: *dice que tiene hambre*.")] }),
    write("U43.L05.a10", "G59", "*Completa*: «Ojalá que ___ (poder, tú) venir.»", ["puedas"], "*Puedo → puedas.*", { placeholder: "el verbo", wrong: [{ answer: "puedes", feedback: "*Ojalá* always takes the subjunctive: *puedas*.", tag: "ojala-indicativo" }] }),
    turn(
      "U43.L05.a11",
      CARD.recomendar,
      "*Contesta* a Emma (60–100 palabras) con tres consejos de formas distintas y un deseo.",
      EMMA,
      `^${words(40)}${withSubj(1, INFLUENCE)}${withSubj(1, VALUE)}${wishes(3)}${NO_IND_AFTER}${NO_WANT_CALQUE}${notCopy(EMMA)}${PARA}$`,
      "What counts: influence (*te recomiendo que…*) and value (*es importante que…*) with the subjunctive, three subjunctives in all.",
      { long: true, scene: EXCHANGE },
    ),
    wrapup(
      "U43.L05.a12",
      ["Unit 43 check done: recommendations, value judgements and a leaflet.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 44, *Me alegra que*: feelings about what others do."],
    ),
  ],
};

export const UNIT_43: Unit = {
  id: "U43",
  slug: "u43",
  number: 43,
  level: "b1",
  course: "B1.3",
  title: "Te recomiendo que",
  english: "I recommend that you…",
  purpose:
    "Advice and requests with the subjunctive (te recomiendo que descanses, les pido que lleguen a tiempo), dice que viene or dice que venga, and value judgements (es importante tomar agua / es importante que tomes agua). Then a health leaflet and advice for someone new to your city.",
  note: "Más vale que, hablarle a alguien (to phone), el adulto mayor and el depa are Mexican and taught. The health leaflet gives general advice and doesn't replace a doctor; it is made up. Protección Civil is a public institution. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
