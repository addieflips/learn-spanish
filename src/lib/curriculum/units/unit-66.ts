// Unit 66 — El subjuntivo que cambia el sentido (Course C1.1, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §2, Unidad 66 (U66.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// G90, the subjunctive as a system: with some words both moods are possible
// and mean different things (aunque es / aunque sea, dice que viene / dice
// que vengas, siento que / siento que + subjuntivo), and el hecho de que and
// no es que… sino que discuss an idea without asserting it. El hecho de que +
// indicative is accepted with a note, never marked wrong (CC1-16). The
// newspaper, its columnist and the family group are invented.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { CONCESSIVE, NO_CONCESSIVE_FUTURE, NO_REQUEST_PAST_IND, REQUEST_PAST, interpret, keeps, moodSubj, moodSubjN, noMoodInd } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_66_CONTENT_KEY = "sobremesa-lesson-content-u66";

const G90 = "G90";

/** Catalogue senses practised in this unit. */
const CARD = {
  aunque: "palabras-aunque",
  porMasQue: "v-por-mas-que",
  porMuchoQue: "v-por-mucho-que",
  aunCuando: "v-aun-cuando",
  hechoDeQue: "v-el-hecho-de-que",
  noEsQue: "frases-avanzado-decir-lo-que-otro-dijo-no-es-que-no-quiera-es-que-no-p",
  sino: "basico-conectores-y-palabras-utiles-sino",
  noPorque: "v-no-porque",
  insistirEn: "avanzado-verbos-con-preposicion-insistir-en",
  comprender: "basico-verbos-comunes-2-comprender",
  sentir: "basico-verbos-comunes-2-sentir",
  tarea: "basico-escuela-tarea",
  aprendizaje: "avanzado-sustantivos-abstractos-1-aprendizaje",
  rezago: "v-rezago",
  carga: "trabajo-liderazgo-y-gestion-carga-de-trabajo",
  autonomia: "v-autonomia",
  fomentar: "avanzado-verbos-avanzados-1-fomentar",
  prescindir: "avanzado-verbos-avanzados-2-prescindir",
  aCostaDe: "v-a-costa-de",
};

// ---------------------------------------------------------------------------
// Feedback

const sense = (answer: string, feedback: string) => ({ answer, feedback, tag: "aunque-modo-sentido" });
const future = (answer: string, feedback: string) => ({ answer, feedback, tag: "aunque-futuro" });
const porMas = (answer: string, feedback: string) => ({ answer, feedback, tag: "por-mas-que-indicativo" });
const ask = (answer: string, feedback: string) => ({ answer, feedback, tag: "decir-pedir-indicativo" });
const feel = (answer: string, feedback: string) => ({ answer, feedback, tag: "sentir-modo" });
const noEsQue = (answer: string, feedback: string) => ({ answer, feedback, tag: "no-es-que-indicativo" });
const sinoPero = (answer: string, feedback: string) => ({ answer, feedback, tag: "sino-pero" });
const noSignifica = (answer: string, feedback: string) => ({ answer, feedback, tag: "no-significa-que-indicativo" });

/** No es que + subjunctive, and never *no es que… , pero* for the real reason. */
const NO_ES_QUE = "no es que";
const NO_SINO_PERO = `(?!.*no es que[^.;]*, pero )`;
const SINO = at("sino( que| porque)?");

// ---------------------------------------------------------------------------
// U66.L01 — Aunque es / aunque sea, revisado

const WHY_MODEL =
  "En la primera oración, el precio es un dato: sé que es caro y lo digo. En la segunda, no sé el precio, o lo sé y no me importa: lo compro de todos modos.";
const TONO: Block = {
  kind: "dialogue",
  lines: [
    { who: "Toño", es: "¿Al concierto de la Sinfónica? No sé… los boletos están carísimos." },
    { who: "Toño", es: "Además dicen que el sábado va a llover." },
    { who: "Toño", es: "Y yo salgo del trabajo bien cansado." },
  ],
};
const TONO_MODEL =
  "Aunque los boletos sean caros, es una vez al año. Aunque llueva, el auditorio está techado. Y por más que estés cansado, la música te va a relajar.";

const L01: Lesson = {
  id: "U66.L01",
  slug: "u66-l01",
  title: "Aunque es, aunque sea",
  profile: "GR",
  minutes: "11–13",
  objective: "Choose the indicative or the subjunctive after aunque according to what you want to say.",
  version: "1",
  after: ["U65.L05"],
  activities: [
    {
      id: "U66.L01.a01",
      kind: "explain",
      step: 2,
      title: "El modo dice cómo presentas la información",
      concepts: [G90, CARD.aunque, CARD.porMasQue, CARD.porMuchoQue, CARD.aunCuando],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Aunque es caro, lo compro.", en: "I know it's expensive, and I'm telling you" },
            { es: "Aunque sea caro, lo compro.", en: "I don't know the price, or I do and it doesn't matter" },
            { es: "Aunque sea mi jefe, no le voy a mentir.", en: "we both know it; it doesn't count" },
            { es: "Aunque fuera gratis, no iría.", en: "a hypothesis: it isn't free" },
          ],
        },
        { kind: "text", text: "En B2 el subjuntivo con *aunque* era «no lo sé». En C1 también es **«lo sabemos y no cuenta»**. Con el indicativo das **un dato nuevo**; con el subjuntivo, el dato **no importa**." },
        {
          kind: "examples",
          items: [
            { es: "Aunque llovía, salimos.", en: "a fact: it was raining" },
            { es: "Aunque llueva, salimos.", en: "whether or not it rains" },
            { es: "Por más que insistas, no voy a ir.", en: "no matter how much you insist" },
            { es: "Por mucho que lo repitas, no te creo.", en: "however much you repeat it" },
          ],
        },
        { kind: "note", text: "Never the future after *aunque*: ✘ *aunque lloverá* → ✔ *aunque llueva*. *Aun cuando* (formal) works like *aunque*." },
      ],
    },
    pick("U66.L01.a02", G90, "«Aunque sea caro, lo compro.» ¿Qué sabe quien habla?", ["No sabe el precio, o lo sabe y no le importa.", "Sabe que es caro y te lo cuenta como algo nuevo."], 0, "*Aunque sea*: the price doesn't count."),
    pick("U66.L01.a03", G90, "«Aunque llovía, salimos.» ¿Llovía de verdad?", ["Sí: es un dato.", "No sabemos."], 0, "Indicative: a fact you're reporting."),
    write("U66.L01.a04", G90, "*Completa* (tu amiga no sabe que hace frío; se lo cuentas): «Aunque ___ (hacer) frío, el agua de la alberca está rica.»", ["hace"], "A new fact for her: indicative, *hace*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [sense("haga", "She doesn't know it yet: you're telling her a fact, so the indicative, *hace*.")],
    }),
    write("U66.L01.a05", G90, "*Completa* (no sabes si va a llover, y da igual): «Aunque ___ (llover), vamos a ir al partido.»", ["llueva"], "Whether or not it rains: *llueva*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [future("lloverá", "Never the future after *aunque*: *aunque llueva*."), sense("llueve", "You don't know if it'll rain, and it doesn't matter: *llueva*.")],
    }),
    write("U66.L01.a06", G90, "*Completa* (los dos saben que es tu jefe; no cuenta): «Aunque ___ (ser) mi jefe, no le voy a mentir.»", ["sea"], "Known to both, and it doesn't count: *sea*.", {
      placeholder: "el verbo",
      wrong: [sense("es", "You both know it and it doesn't change anything: *aunque sea*.")],
    }),
    write("U66.L01.a07", G90, "*Completa* (no es gratis: es una hipótesis): «Aunque ___ (ser) gratis, no iría a ese concierto.»", ["fuera", "fuese"], "A hypothesis with the conditional: *aunque fuera*.", {
      placeholder: "el verbo",
      wrong: [sense("es", "It isn't free: a hypothesis takes *fuera*."), sense("sea", "With *iría* (a hypothesis), the past subjunctive: *fuera*.")],
    }),
    write("U66.L01.a08", CARD.porMasQue, "*Completa* (tú): «Por más que ___ (insistir), no voy a cambiar de opinión.»", ["insistas"], "*Por más que* + subjunctive: *insistas*.", {
      placeholder: "el verbo",
      wrong: [porMas("insistes", "For any amount, even one that hasn't happened: *por más que insistas*.")],
    }),
    write("U66.L01.a09", CARD.aunque, "*Completa* (le das a tu amiga un dato que no sabía): «Aunque la tienda ___ (estar) lejos, vale la pena: los precios son buenísimos.»", ["está"], "A new fact for her: *está*.", {
      placeholder: "el verbo",
      wrong: [sense("esté", "You're telling her where it is (she didn't know): indicative, *está*.")],
    }),
    write("U66.L01.a10", CARD.porMuchoQue, "*Completa* (tú): «Por mucho que lo ___ (repetir), no te creo.»", ["repitas"], "*Por mucho que lo repitas*.", {
      placeholder: "el verbo",
      wrong: [porMas("repites", "However much, any amount: *por mucho que lo repitas*.")],
    }),
    write("U66.L01.a11", CARD.aunCuando, "*Completa* (no sabemos si llegará tarde): «Aun cuando el proyecto ___ (llegar) tarde, vale la pena terminarlo.»", ["llegue"], "*Aun cuando* works like *aunque*: *llegue*.", {
      placeholder: "el verbo",
      wrong: [future("llegará", "Never the future after *aun cuando*: *llegue*.")],
    }),
    own(
      "U66.L01.a12",
      G90,
      "*Explica* en dos oraciones la diferencia entre «Aunque es caro, lo compro» y «Aunque sea caro, lo compro».",
      WHY_MODEL,
      `^${words(12)}(?=.*(dato|informa|lo s[eé]|lo sabe|sabe que|nuevo|fact|know|real|seguro|cierto))(?=.*(no (lo )?s[eé]|no sabe|no (me |le )?importa|da igual|doesn.t matter|don.t know|doesn.t know|no cuenta|hip[oó]tesis|de todos modos|igual))${notCopy(WHY_MODEL)}[\\s\\S]{1,600}$`,
      "What counts: the indicative as a fact you know and tell, and the subjunctive as «I don't know» or «it doesn't matter». In Spanish or English.",
      { long: true, placeholder: "en español (o en inglés)" },
    ),
    own(
      "U66.L01.a13",
      CARD.aunque,
      "*Responde* a Toño: una respuesta para cada pretexto, con *aunque*, *por más que* o *por mucho que*. Los pretextos ya los conocen los dos: el modo lo dice.",
      TONO_MODEL,
      `^${words(15)}${times(3, `(${CONCESSIVE})`)}${moodSubjN(2, CONCESSIVE)}${NO_CONCESSIVE_FUTURE}${notCopy(TONO_MODEL)}${PARA}$`,
      "What counts: three concessions, at least two with the subjunctive (Toño already said it: it doesn't count), and no future after *aunque*.",
      { long: true, scene: TONO },
    ),
    wrapup(
      "U66.L01.a14",
      ["*Aunque* + indicative: a fact you tell. + subjunctive: you don't know, or it doesn't count. *Aunque fuera*: a hypothesis.", "*Por más que, por mucho que, aun cuando* + subjunctive."],
      ["Next: *dice que viene / dice que vengas*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U66.L02 — Dice que viene / dice que venga

const SALGADO: Block = {
  kind: "dialogue",
  lines: [
    { who: "Dra. Salgado (en la junta de la clínica)", es: "El nuevo sistema de citas empieza el lunes. La farmacia va a cerrar a las ocho, ya no a las diez." },
    { who: "Dra. Salgado", es: "Por favor, lleguen quince minutos antes de su turno la primera semana, y actualicen sus datos en el sistema antes del viernes." },
  ],
};
const HANA_MODEL =
  "Hana, la doctora Salgado dijo que el nuevo sistema de citas empezaba el lunes y que la farmacia iba a cerrar a las ocho. También nos pidió que llegáramos quince minutos antes la primera semana y que actualizáramos nuestros datos antes del viernes.";
const PAIRS_MODEL = "Mi hermana dice que viene el domingo. Mi hermana dice que vaya a verla el domingo.";
const SAY_VERBS = "dic[a-záéíóúñü]*|dij[a-záéíóúñü]*|insist[a-záéíóúñü]* en|sient[a-záéíóúñü]*( mucho)?|sent[ií][a-záéíóúñü]*( mucho)?|comprend[a-záéíóúñü]*|entiend[a-záéíóúñü]*|entend[ií][a-záéíóúñü]*";

const L02: Lesson = {
  id: "U66.L02",
  slug: "u66-l02",
  title: "Dice que viene, dice que vengas",
  profile: "GR",
  minutes: "11–13",
  objective: "Use the mood to tell reporting from asking, and noticing from regretting.",
  version: "1",
  after: ["U66.L01"],
  activities: [
    {
      id: "U66.L02.a01",
      kind: "explain",
      step: 2,
      title: "El mismo verbo, otro sentido",
      concepts: [G90, CARD.insistirEn, CARD.sentir, CARD.comprender],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Dice que viene mañana. / Dice que vengas mañana.", en: "reports / asks" },
            { es: "Insistió en que era verdad. / Insistió en que lo revisáramos.", en: "reports / asks" },
            { es: "Siento que algo no está bien. / Siento mucho que no puedas venir.", en: "I sense / I'm sorry" },
            { es: "Entendí que no era buen momento. / Entiendo que estés cansado.", en: "I realised / I accept your reasons" },
          ],
        },
        { kind: "text", text: "*Decir, insistir en, escribir, avisar* + indicativo **informan**; + subjuntivo **piden**. *Sentir* + indicativo es **percibir**; + subjuntivo, **lamentar**. *Comprender / entender que* + indicativo es **darse cuenta**; + subjuntivo, **aceptar las razones**." },
        { kind: "note", text: "*Insistir **en** que*, always with *en*. In the past, the request takes the past subjunctive: *nos dijo que llegáramos temprano*." },
      ],
    },
    pick("U66.L02.a02", G90, "«Mi mamá dice que vengas el domingo.»", ["Te pide que vengas.", "Te cuenta que vas a venir."], 0, "Subjunctive after *decir*: a request."),
    pick("U66.L02.a03", CARD.sentir, "«Siento que no puedas venir.»", ["Lo lamenta.", "Lo percibe."], 0, "*Sentir* + subjunctive: being sorry."),
    write("U66.L02.a04", G90, "*Cuéntalo* (mamá te pide algo): Mamá: «Ven a comer el domingo.» → «Mamá dice que ___ a comer el domingo.»", ["vayas", "vengas"], "A request: *dice que vayas* (or *vengas*).", {
      placeholder: "el verbo",
      wrong: [ask("vas", "Your mom isn't reporting, she's asking: *dice que vayas*."), ask("vienes", "She's asking: *dice que vengas*.")],
    }),
    write("U66.L02.a05", G90, "*Cuéntalo* (mamá te da una noticia): Mamá: «Tu tía viene el domingo.» → «Mamá dice que mi tía ___ el domingo.»", ["viene"], "News, not a request: *viene*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "venga", feedback: "That would be asking your aunt to come. She's reporting: *viene*." }],
    }),
    write("U66.L02.a06", CARD.insistirEn, "*Cuéntalo* en pasado (nosotros): El jefe: «Revisen el contrato.» → «El jefe insistió en que ___ el contrato.»", ["revisáramos"], "A request in the past: *revisáramos*.", {
      placeholder: "el verbo",
      wrong: [ask("revisábamos", "He was asking, not reporting: *revisáramos*."), ask("revisamos", "A request in the past: *revisáramos*.")],
    }),
    write("U66.L02.a07", CARD.insistirEn, "*Cuéntalo* en pasado: Lupita: «Es verdad, yo no lo tomé.» → «Lupita insistió en que ___ verdad.»", ["era"], "She was stating something: *era*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "fuera", feedback: "*Fuera* would turn it into a request. She was stating a fact: *era*." }],
    }),
    write("U66.L02.a08", CARD.sentir, "*Completa* (lo lamentas; tú): «Siento mucho que no ___ (poder) venir.»", ["puedas"], "Being sorry: *puedas*.", {
      placeholder: "el verbo",
      wrong: [feel("puedes", "*Siento que no puedes* means you sense it. To say you're sorry: *puedas*.")],
    }),
    write("U66.L02.a09", CARD.sentir, "*Completa* (lo percibes): «Siento que algo no ___ (estar) bien en esta casa.»", ["está"], "Sensing something: *está*.", {
      placeholder: "el verbo",
      wrong: [feel("esté", "You're sensing it, not apologising: *está*.")],
    }),
    write("U66.L02.a10", CARD.comprender, "*Completa* (aceptas sus razones; tú): «Comprendo que no ___ (querer) hablar ahora.»", ["quieras"], "Accepting the reasons: *quieras*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "quieres", feedback: "You're accepting their reasons, not realising a fact: *quieras*." }],
    }),
    write("U66.L02.a11", CARD.comprender, "*Completa* (te diste cuenta): «Entendí que no ___ (ser) buen momento y me fui.»", ["era"], "Realising: *era*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "fuera", feedback: "You realised it: indicative, *era*." }],
    }),
    own(
      "U66.L02.a12",
      G90,
      "*Escribe* dos oraciones con **el mismo verbo** (*decir, insistir en, sentir* o *comprender*): una que informa o percibe, y otra que pide, lamenta o acepta.",
      PAIRS_MODEL,
      `^${words(10)}${moodSubjN(1, `(${SAY_VERBS}) que`)}(?=.*${at(`(${SAY_VERBS}) que ((yo|t[uú]|[eé]l|ella|usted|nosotros|ellos|ellas|ustedes|mi|tu|su|el|la|los|las|algo|nadie|todo) )?([a-záéíóúñü]+ )?(no )?((me|te|le|nos|les|se|lo|la) )?(es|era|est[aá]|estaba|viene|ven[ií]a|va|iba|hay|hab[ií]a|tiene|ten[ií]a|puede|pod[ií]a|sabe|quiere|[a-záéíóúñü]+(aba|abas|aban|[ií]a|[ií]an|ó|ió|aron|ieron))`)})${notCopy(PAIRS_MODEL)}${PARA}$`,
      "What counts: one sentence with the subjunctive (asking, regretting or accepting) and one with the indicative (reporting or noticing).",
      { long: true },
    ),
    own(
      "U66.L02.a13",
      G90,
      "Hana no fue a la junta. *Cuéntale* lo que dijo la doctora Salgado: las dos informaciones y las dos peticiones.",
      HANA_MODEL,
      `^${words(25)}${keeps("lunes", "(ocho|8)", "(quince|15)", "viernes")}(?=(.*?${at(REQUEST_PAST)}){2})${NO_REQUEST_PAST_IND}${notCopy(HANA_MODEL)}${PARA}$`,
      "What counts: the four facts (Monday, eight o'clock, fifteen minutes, Friday) and the two requests with the past subjunctive (*pidió que llegáramos…*).",
      { long: true, scene: SALGADO },
    ),
    wrapup(
      "U66.L02.a14",
      ["*Dice que viene* (reports) / *dice que vengas* (asks).", "*Siento que está* (I sense) / *siento que estés* (I'm sorry); *entendí que era* / *entiendo que estés*."],
      ["Next: *el hecho de que* and *no es que… sino que*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U66.L03 — El hecho de que, no es que

const MISUNDERSTANDINGS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Tu prima", es: "No contestaste mi mensaje: ¿estás enojada conmigo?" },
    { who: "Tu jefe", es: "No fuiste a la comida del equipo. ¿No te cae bien la gente?" },
    { who: "Tu vecino", es: "Ya no vienes a correr los domingos. ¿Ya te aburriste?" },
  ],
};
const MISUNDERSTANDINGS_MODEL =
  "No es que esté enojada contigo, sino que no vi tu mensaje. No es que no me caiga bien la gente, sino que tenía una cita con el doctor. No es que me haya aburrido, sino que ahora trabajo los domingos.";
const PARTY_MODEL =
  "¡Hola, Memo! Perdón por no ir a tu fiesta. No es que no quisiera verte, sino que mi mamá se sintió mal y la llevé al doctor. Aunque ya está mejor, preferí quedarme con ella. ¿Te invito un café esta semana y me cuentas cómo estuvo?";

const L03: Lesson = {
  id: "U66.L03",
  slug: "u66-l03",
  title: "El hecho de que, no es que",
  profile: "GR",
  minutes: "11–13",
  objective: "Discuss an idea without asserting it, with el hecho de que and no es que… sino que.",
  version: "1",
  after: ["U66.L02"],
  activities: [
    {
      id: "U66.L03.a01",
      kind: "explain",
      step: 2,
      title: "Negar la explicación, dar la verdadera",
      concepts: [G90, CARD.hechoDeQue, CARD.noEsQue, CARD.sino, CARD.noPorque],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "No es que no quiera ir, sino que estoy cansada.", en: "it's not that I don't want to, it's that…" },
            { es: "No es que el proyecto sea malo, sino que llega tarde.", en: "the false reason (subj.) / the real one (ind.)" },
            { es: "El hecho de que haya pocos parques afecta a los niños.", en: "an idea presented to be judged" },
            { es: "Que no conteste no quiere decir que esté enojado.", en: "que + subjunctive as the subject" },
            { es: "Lo hago no porque me obliguen, sino porque me gusta.", en: "not because… but because…" },
          ],
        },
        { kind: "text", text: "*No es que* + **subjuntivo** niega una explicación; *sino que* + **indicativo** da la verdadera. *El hecho de que* presenta una idea como tema para valorarla, casi siempre con subjuntivo. *No significa que, no quiere decir que* + subjuntivo." },
        { kind: "note", text: "*El hecho de que* + indicative also exists and stresses a known fact (*el hecho de que hay pocos parques es conocido*): accepted. After *no es que*, the real reason goes with *sino que*, not *pero*." },
      ],
    },
    write("U66.L03.a02", CARD.noEsQue, "*Une* las dos ideas: «No quiero ir. → No: estoy cansada.» → «No es que no ___ (querer) ir, sino que estoy cansada.»", ["quiera"], "*No es que* + subjunctive: *quiera*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [noEsQue("quiero", "You're denying that reason, not stating it: *no es que no quiera*.")],
    }),
    write("U66.L03.a03", CARD.noEsQue, "*Completa*: «No es que el proyecto ___ (ser) malo, sino que llega tarde.»", ["sea"], "*No es que… sea*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [noEsQue("es", "The reason you deny goes in the subjunctive: *sea*.")],
    }),
    write("U66.L03.a04", CARD.hechoDeQue, "*Completa*: «El hecho de que ___ (haber) pocos parques afecta a los niños.»", ["haya"], "An idea presented to be judged: *haya*.", {
      placeholder: "el verbo",
      accepted: [{ answer: "hay", feedback: "Accepted: with the indicative you stress that it's a known fact. To present it as the topic you're about to judge, the usual choice is *haya*." }],
    }),
    write("U66.L03.a05", G90, "*Completa* (él): «Que no ___ (contestar) no quiere decir que esté enojado.»", ["conteste"], "*Que* + subjunctive as the subject: *conteste*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "contesta", feedback: "*Que* at the start, as the subject of the sentence, takes the subjunctive: *conteste*." }],
    }),
    write("U66.L03.a06", CARD.hechoDeQue, "*Completa*: «El hecho de que nadie se queje no significa que todos ___ (estar) contentos.»", ["estén"], "*No significa que* + subjunctive: *estén*.", {
      placeholder: "el verbo",
      wrong: [noSignifica("están", "*No significa que* denies it: *estén*.")],
    }),
    write("U66.L03.a07", CARD.noPorque, "*Completa* (ellos): «Lo hago no porque me ___ (obligar), sino porque me gusta.»", ["obliguen"], "*No porque* + subjunctive: *obliguen*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "obligan", feedback: "*No porque* denies the reason: *obliguen*." }],
    }),
    write("U66.L03.a08", CARD.sino, "*Completa*: «No es que no me guste tu idea, ___ que me preocupa el costo.»", ["sino"], "After *no es que*, the real reason: *sino que*.", {
      placeholder: "la palabra",
      wrong: [sinoPero("pero", "After *no es que*, the real reason comes with *sino que*, not *pero*.")],
    }),
    write("U66.L03.a09", G90, "*Completa* (tú): «Que ___ (llegar) tarde todos los días me molesta.»", ["llegues"], "*Que llegues tarde me molesta*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "llegas", feedback: "*Que* + subjunctive as the subject: *que llegues*." }],
    }),
    own(
      "U66.L03.a10",
      CARD.noEsQue,
      "*Responde* a los tres malentendidos con *no es que… sino que* (o *sino porque*).",
      MISUNDERSTANDINGS_MODEL,
      `^${words(20)}${moodSubjN(3, NO_ES_QUE)}${times(3, "sino( que| porque)?")}${noMoodInd(NO_ES_QUE)}${NO_SINO_PERO}${notCopy(MISUNDERSTANDINGS_MODEL)}${PARA}$`,
      "What counts: three *no es que* + subjunctive, each with its real reason after *sino que*.",
      { long: true, scene: MISUNDERSTANDINGS },
    ),
    own(
      "U66.L03.a11",
      CARD.noEsQue,
      "No fuiste a la fiesta de tu amigo Memo. *Escríbele* un mensaje para explicarle por qué, sin ofenderlo.",
      PARTY_MODEL,
      `^${words(25)}${moodSubjN(1, NO_ES_QUE)}(?=.*${SINO})${noMoodInd(NO_ES_QUE)}${NO_SINO_PERO}(?=.*(perd[oó]n|disculpa|lo siento|siento (mucho )?(no|que)|perdona))${notCopy(PARTY_MODEL)}${PARA}$`,
      "What counts: *no es que* + subjunctive with the real reason after *sino que*, and an apology.",
      { long: true },
    ),
    wrapup(
      "U66.L03.a12",
      ["*No es que* + subjunctive, *sino que* + indicative.", "*El hecho de que, que* (as subject), *no significa que, no porque* + subjunctive."],
      ["Next: a column that uses the mood to take a position."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U66.L04 — Textos de opinión

const COLUMN =
  "¿Para qué sirven las tareas? Por Rosa María Ibarra, maestra jubilada. Durante treinta y dos años dejé tarea todos los días, y durante treinta y dos años la revisé con una pluma roja en la mesa de mi cocina. Por eso me atrevo a decirlo: muchas tareas no sirven para lo que creemos. No es que las tareas sean inútiles, sino que muchas se dejan sin explicar y se revisan sin leer. Un niño que copia diez veces la misma palabra no aprende a escribirla; aprende a aburrirse. Aunque sea cierto que los niños necesitan practicar, la práctica solo funciona cuando entienden qué están practicando y por qué. El hecho de que una familia pase tres horas cada noche con los cuadernos no significa que el niño aprenda más. A menudo significa lo contrario: la carga recae en la mamá o en el papá, que llegan cansados del trabajo, y la tarea se convierte en una pelea. Y no todas las casas tienen una mesa tranquila, internet o un adulto que sepa resolver ecuaciones. Así, la tarea mide más los recursos de la familia que el aprendizaje del alumno, y el rezago crece a costa de los que menos tienen. Hay quien dice que, sin tarea, los niños no aprenden a ser responsables. No digo que debamos prescindir de ella por completo. Digo que la tarea debe ser corta, clara y algo que el niño pueda hacer solo: leer un cuento, observar el cielo, preguntarle a su abuela cómo era el barrio. Una tarea así fomenta la autonomía, que es lo que de verdad queremos. Por eso propongo tres cosas a las escuelas de Santa María: que ninguna tarea dure más de media hora; que cada maestro explique en clase para qué sirve; y que las escuelas abran la biblioteca por las tardes para quien no tenga dónde trabajar. No es que la escuela tenga que resolverlo todo, sino que puede empezar por lo que sí está en sus manos.";
const COLUMN_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Columna · La Voz de Santa María", es: COLUMN }] };
const POSITION_MODEL =
  "La autora no dice que la tarea sea inútil, sino que debe ser corta, clara y algo que el niño pueda hacer solo. No es que quiera eliminarla, sino que pide que las escuelas la expliquen y la limiten a media hora.";

const L04: Lesson = {
  id: "U66.L04",
  slug: "u66-l04",
  title: "Textos de opinión",
  profile: "CO",
  minutes: "12–14",
  objective: "Read an opinion column and notice how the mood shapes the writer's position.",
  version: "1",
  after: ["U66.L03"],
  activities: [
    {
      id: "U66.L04.a01",
      kind: "explain",
      step: 2,
      title: "¿Lo afirma o lo discute?",
      concepts: [G90, CARD.tarea, CARD.aprendizaje, CARD.rezago, CARD.carga, CARD.autonomia, CARD.fomentar, CARD.prescindir, CARD.aCostaDe],
      blocks: [
        { kind: "text", text: "En una columna, el subjuntivo marca lo que la autora **no afirma**: lo que concede, lo que discute, lo que pide. Subraya los subjuntivos y pregúntate: **¿esto lo afirma o lo discute?** Cuidado: una concesión (*aunque sea cierto que…*) no es su postura." },
        {
          kind: "examples",
          items: [
            { es: "el rezago (educativo)", en: "falling behind (common in Mexican news)" },
            { es: "la carga", en: "the burden, the load" },
            { es: "la autonomía, fomentar", en: "independence, to encourage" },
            { es: "prescindir de, a costa de", en: "to do without, at the expense of" },
          ],
        },
      ],
    },
    pick("U66.L04.a02", G90, "«Aunque sea cierto que los niños necesitan practicar…» ¿La autora lo afirma como su idea principal?", ["No: lo concede, pero su postura va después.", "Sí: es su postura."], 0, "A concession: she grants it and moves on.", { scene: COLUMN_BLOCK }),
    pick("U66.L04.a03", CARD.prescindir, "«No digo que debamos prescindir de ella.» *Prescindir de* significa…", ["no usar algo, arreglárselas sin ello", "usar algo todos los días"], 0, "*Prescindir de*: to do without."),
    interpret("U66.L04.a04", G90, "*Lee la columna*. ¿Qué defiende la autora?", COLUMN_BLOCK, ["(cort|clar|sol|media hora|explic|sentido|util|useful|short|clear|alone|on (their|his|her) own)"], "Que la tarea sea corta, clara y algo que el niño pueda hacer solo.", "Her position: short, clear homework the child can do alone."),
    interpret("U66.L04.a05", G90, "¿Qué concede la autora, aunque no sea su postura?", COLUMN_BLOCK, ["(practic|responsab)"], "Que los niños necesitan practicar.", "*Aunque sea cierto que los niños necesitan practicar*: a concession."),
    interpret("U66.L04.a06", G90, "¿Qué idea rechaza con *no es que*? ¿Y cuál es, según ella, el verdadero problema?", COLUMN_BLOCK, ["(inutil|useless|no sirv)", "(explic|revis|leer|read)"], "Rechaza que las tareas sean inútiles; el problema es que muchas se dejan sin explicar y se revisan sin leer.", "*No es que sean inútiles, sino que se dejan sin explicar y se revisan sin leer.*"),
    interpret("U66.L04.a07", CARD.rezago, "Según la autora, ¿por qué la tarea puede aumentar el rezago?", COLUMN_BLOCK, ["(recurso|mesa|internet|adulto|famil|resources|money|dinero|casa|home|menos tienen|pobre|poor)"], "Porque depende de los recursos de la familia: no todas las casas tienen mesa, internet o un adulto que ayude.", "The homework measures the family's resources more than the child's learning."),
    interpret("U66.L04.a08", CARD.fomentar, "¿Qué propone a las escuelas? Menciona dos de sus tres propuestas.", COLUMN_BLOCK, ["(media hora|half an hour|30|treinta|explique|explain|bibliotec|library)"], "Que ninguna tarea dure más de media hora, que cada maestro explique para qué sirve y que abran la biblioteca por las tardes.", "Three proposals: half an hour at most, explain it in class, open the library in the afternoon.", { pattern: `^(?=.*(media hora|half an hour|30|treinta).*(expli|bibliotec|library)|.*(expli).*(media hora|half an hour|30|treinta|bibliotec|library)|.*(bibliotec|library).*(media hora|half an hour|30|treinta|expli))[\\s\\S]{1,600}$` }),
    own(
      "U66.L04.a09",
      G90,
      "*Escribe* en dos oraciones la postura de la autora, con *no es que… sino que* (o *no dice que… sino que*).",
      POSITION_MODEL,
      `^${words(18)}(?=.*${at("(tareas?|homework)")})(?=.*${moodSubj("no es que|no dice que|no quiere decir que|no significa que")})(?=.*${SINO})${noMoodInd(NO_ES_QUE)}${NO_SINO_PERO}${notCopy(POSITION_MODEL)}${PARA}$`,
      "What counts: her position on homework, with *no es que* (or *no dice que*) + subjunctive and the real point after *sino que*.",
      { long: true, scene: COLUMN_BLOCK },
    ),
    wrapup(
      "U66.L04.a10",
      ["In a column, the subjunctive marks what the writer doesn't assert: what she grants, discusses or asks for.", "A concession is not the position."],
      ["Next: the Unit 66 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U66.L05 — Comprobación de la Unidad 66

const LETTER =
  "Carta al director. Señor director: Leí con interés la nota sobre el nuevo estacionamiento del mercado municipal. No es que los vecinos estemos en contra del progreso, sino que nadie nos preguntó. El hecho de que el ayuntamiento haya hecho una encuesta en internet no significa que nos haya escuchado: la mitad de los locatarios no usa computadora. Aunque el estacionamiento sea necesario, no puede construirse a costa de los puestos de flores que llevan cuarenta años en la entrada. Les pido que antes de empezar la obra organicen una junta abierta en el mercado. Atentamente, Ernesto Villalobos, locatario.";
const LETTER_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Carta al director · La Voz de Santa María", es: LETTER }] };
const FAMILY: Block = {
  kind: "dialogue",
  lines: [{ who: "Tía Rosa (grupo «Familia Ortiz»)", es: "Ya vi que no vas a venir a la comida del domingo. Se ve que ya no te importa la familia." }],
};
const FAMILY_MODEL =
  "Tía, no es que no me importe la familia, sino que tengo que trabajar el domingo. Aunque me encantaría ir, ese día no puedo faltar. ¿Les parece si voy a verlos el sábado en la tarde?";

const L05: Lesson = {
  id: "U66.L05",
  slug: "u66-l05",
  title: "Comprobación de la Unidad 66",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, on your own and in new situations, that you choose the mood for what you mean.",
  version: "1",
  after: ["U66.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U66.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [{ kind: "text", text: "Sin ayudas. Primero, el modo que dice lo que quieres decir; después, mensajes en estilo indirecto; luego, una carta al periódico; al final, un malentendido en el grupo de la familia. Nada se bloquea: si algo sale «Todavía no», vuelve en tus repasos." }],
    },
    write("U66.L05.a02", G90, "*Completa* (no sabes si habrá tráfico, y da igual): «Aunque ___ (haber) tráfico, llegamos a tiempo.»", ["haya"], "*Aunque haya*: it doesn't matter.", { placeholder: "el verbo", wrong: [future("habrá", "Never the future after *aunque*: *haya*."), sense("hay", "You don't know, and it doesn't count: *haya*.")] }),
    write("U66.L05.a03", G90, "*Completa* (le cuentas un dato nuevo): «Aunque el museo ___ (cerrar) los lunes, el jardín está abierto.»", ["cierra"], "A fact you tell: *cierra*.", { placeholder: "el verbo", wrong: [sense("cierre", "You're telling a fact they don't know: *cierra*.")] }),
    write("U66.L05.a04", CARD.porMasQue, "*Completa* (ustedes): «Por más que lo ___ (intentar), no van a abrir esa puerta sin la llave.»", ["intenten"], "*Por más que* + subjunctive.", { placeholder: "el verbo", wrong: [porMas("intentan", "Any amount, even a future one: *intenten*.")] }),
    write("U66.L05.a05", CARD.noEsQue, "*Completa*: «No es que no ___ (tener, yo) hambre, sino que ya comí.»", ["tenga"], "*No es que no tenga*.", { placeholder: "el verbo", wrong: [noEsQue("tengo", "You're denying that reason: *no es que no tenga*.")] }),
    write("U66.L05.a06", CARD.sentir, "*Completa* (lo lamentas; tú): «Siento que te ___ (enterar) así.»", ["enteres", "hayas enterado"], "Being sorry: *te enteres* (or *te hayas enterado*).", { placeholder: "el verbo", wrong: [feel("enteras", "To say you're sorry: *te enteres*.")] }),
    write("U66.L05.a07", CARD.sino, "*Completa*: «No es que el plan sea malo, ___ que no tenemos dinero.»", ["sino"], "*Sino que*.", { placeholder: "la palabra", wrong: [sinoPero("pero", "After *no es que*, the real reason: *sino que*.")] }),
    write("U66.L05.a08", G90, "*Cuéntalo* (el doctor da una noticia): Doctor: «Los resultados están bien.» → «El doctor dice que los resultados ___ bien.»", ["están"], "Reporting: *están*.", { placeholder: "el verbo", wrong: [{ answer: "estén", feedback: "The doctor is reporting, not asking: *están*." }] }),
    write("U66.L05.a09", G90, "*Cuéntalo* (el doctor pide algo; tú): Doctor: «Tome agua.» → «El doctor dice que ___ agua.»", ["tomes"], "A request: *tomes*.", { placeholder: "el verbo", wrong: [ask("tomas", "The doctor is asking: *dice que tomes*.")] }),
    write("U66.L05.a10", CARD.insistirEn, "*Cuéntalo* en pasado (ustedes): La maestra: «Traigan el libro el lunes.» → «La maestra insistió en que ___ el libro el lunes.»", ["trajeran"], "A request in the past: *trajeran*.", { placeholder: "el verbo", wrong: [ask("traían", "She was asking: *trajeran*."), ask("traen", "A request in the past: *trajeran*.")] }),
    write("U66.L05.a11", G90, "*Cuéntalo* en pasado: Lalo: «No tengo la llave.» → «Lalo insistió en que no ___ la llave.»", ["tenía"], "He was stating a fact: *tenía*.", { placeholder: "el verbo", wrong: [{ answer: "tuviera", feedback: "*Tuviera* would make it a request. He was stating it: *tenía*." }] }),
    interpret("U66.L05.a12", G90, "*Lee la carta*. ¿Qué rechaza el autor con *no es que*, y cuál es el problema real según él?", LETTER_BLOCK, ["(progreso|progress|contra|against)", "(pregunt|consult|asked|escuch|listen)"], "Rechaza que estén en contra del progreso; el problema es que nadie les preguntó.", "*No es que estemos en contra del progreso, sino que nadie nos preguntó.*"),
    interpret("U66.L05.a13", G90, "¿Qué concede el autor y qué pide?", LETTER_BLOCK, ["(necesari|necessary)", "(junta|reuni|meeting)"], "Concede que el estacionamiento sea necesario; pide una junta abierta antes de la obra.", "*Aunque sea necesario* (concession) and *les pido que organicen una junta abierta* (request)."),
    own(
      "U66.L05.a14",
      G90,
      "*Responde* a la tía Rosa en el grupo de la familia, sin pelear: aclara el malentendido con *no es que… sino que* y usa *aunque*.",
      FAMILY_MODEL,
      `^${words(20)}${moodSubjN(1, NO_ES_QUE)}(?=.*${SINO})(?=.*${at("aunque")})${noMoodInd(NO_ES_QUE)}${NO_SINO_PERO}${NO_CONCESSIVE_FUTURE}${notCopy(FAMILY_MODEL)}${PARA}$`,
      "What counts: *no es que* + subjunctive with the real reason after *sino que*, and a sentence with *aunque*. Whether the tone works is «pendiente de revisión».",
      { long: true, scene: FAMILY },
    ),
    wrapup(
      "U66.L05.a15",
      ["Unit 66 check done: *aunque*, reporting or asking, *no es que… sino que*, and reading the mood in a letter.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 67, *Concordancia de tiempos*."],
    ),
  ],
};

export const UNIT_66: Unit = {
  id: "U66",
  slug: "u66",
  number: 66,
  level: "c1",
  course: "C1.1",
  title: "El subjuntivo que cambia el sentido",
  english: "Mood that changes the meaning",
  purpose:
    "Use the mood to say what you mean: aunque es or aunque sea, dice que viene or dice que vengas, siento que está or siento que estés, and no es que… sino que to correct a misunderstanding without arguing.",
  note: "The newspaper, its columnist and the letter writer are invented. El hecho de que with the indicative is accepted. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
