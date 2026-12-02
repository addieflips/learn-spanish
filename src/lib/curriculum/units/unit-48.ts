// Unit 48 — Para que (Course B2.1, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §2, Unidad 48 (U48.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Purpose (G70): *para* + infinitive when the subject stays the same (*vine
// para ayudarte*), *para que* + subjunctive when it changes (*te dejo las
// llaves para que entres*); *a fin de que, con el fin de que* are formal and
// for recognition. Then Lucía's proposal to her neighbourhood meeting (a
// made-up letter; Sunday pedestrian streets are a custom of several Mexican
// cities, no official programme is named [V]) and the learner's own
// proposal. Mexican usage [V]: *la banqueta, la colonia, la junta vecinal,
// el camión*. B2 language (CB2-3): Spanish with one short English note per
// new rule; open texts checked with the B2 argument rubric's rule-checkable
// points (CB2-5).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, read, words, wrapup, write } from "./a1";
import { PARA, at, dictation } from "./a2";
import { CAUSE, CONTRAST, NO_PARA_QUE_YO, PARA_INF, PARA_QUE, RUBRIC_NOTE, noIndAfter, subjAfterN } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_48_CONTENT_KEY = "sobremesa-lesson-content-u48";

const CARD = {
  explico: "frases-avanzado-ojala-te-lo-explico-para-que-lo-entiendas",
  dejo: "frases-avanzado-ojala-lo-dejo-aqui-para-que-no-se-te-olvide",
};

// ---------------------------------------------------------------------------
// Feedback

const paraQueInd = (answer: string, form: string) => ({
  answer,
  feedback: `*Para que* always takes the subjunctive: what you're aiming for hasn't happened yet. *${form}*.`,
  tag: "para-que-indicativo",
});
const sameSubject = (answer: string, fix: string) => ({
  answer,
  feedback: `It's the same person doing both things, so *para* + infinitive: *${fix}*.`,
  tag: "para-que-mismo-sujeto",
});
const otherSubject = (answer: string, fix: string) => ({
  answer,
  feedback: `The person changes, so *para que* + subjunctive: *${fix}*.`,
  tag: "para-infinitivo-otro-sujeto",
});

/** A text in the learner's words with purposes, no *para que* + indicative, no *para que yo*. */
const PURPOSES = (n: number) => `${subjAfterN(n, PARA_QUE)}${noIndAfter(PARA_QUE)}${NO_PARA_QUE_YO}`;

// ---------------------------------------------------------------------------
// U48.L01

const NOTES = "Dejé dinero en la mesa para que compres tortillas. Puse la ropa en la secadora para que no se arrugue. Te dejo las llaves para que entres sin tocar.";
const WHY = "Ahorro para que mis hijos estudien. Voy al gimnasio para sentirme mejor. Hablo despacio en las juntas para que todos me entiendan.";

const L01: Lesson = {
  id: "U48.L01",
  slug: "u48-l01",
  title: "Para que",
  profile: "GR",
  minutes: "9–11",
  objective: "Choose para + infinitive (same person) or para que + subjunctive (another person).",
  version: "1",
  after: ["U47.L04"],
  activities: [
    {
      id: "U48.L01.a01",
      kind: "explain",
      step: 2,
      title: "¿La misma persona o otra?",
      concepts: ["G70"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Ahorro para comprar una bici.", en: "yo ahorro, yo compro: *para* + infinitivo" },
            { es: "Ahorro para que mis hijos estudien.", en: "yo ahorro, ellos estudian: *para que* + subjuntivo" },
            { es: "Te dejo las llaves para que entres sin tocar.", en: "" },
            { es: "Vine temprano para ayudarte.", en: "" },
            { es: "La alcaldía puso semáforos para que los niños crucen seguros.", en: "" },
          ],
        },
        { kind: "text", text: "Si la misma persona hace las dos cosas, *para* + infinitivo. Si cambia la persona, *para que* + subjuntivo. *Para que* **siempre** va con subjuntivo: lo que buscas todavía no pasa. En textos formales vas a leer *a fin de que* y *con el fin de que*: funcionan igual." },
        { kind: "note", text: "**In English:** *para que* = so that, and it always takes the subjunctive (*para que entres*), never ~~*para que entras*~~. Same person: *para* + infinitive (*vine para ayudarte*)." },
      ],
    },
    pick("U48.L01.a02", "G70", "«Pongo la alarma ___ levantarme temprano.» ¿Quién se levanta?", ["para: yo pongo la alarma y yo me levanto", "para que: otra persona se levanta"], 0, "The same person: *para* + infinitive."),
    pick("U48.L01.a03", "G70", "«Pongo la alarma para que ___ temprano.»", ["te levantes", "te levantas"], 0, "Another person, and *para que* always takes the subjunctive: *te levantes*.", {
      wrong: { 1: { feedback: "After *para que*, the subjunctive: *te levantes*.", tag: "para-que-indicativo" } },
    }),
    write("U48.L01.a04", CARD.explico, "*Completa*: «Te lo explico para que lo ___ (entender, tú).»", ["entiendas"], "*Entiendo → entiendas.*", { activityType: "GU", placeholder: "el verbo", wrong: [paraQueInd("entiendes", "entiendas")] }),
    write("U48.L01.a05", CARD.dejo, "*Completa*: «Lo dejo aquí para que no se te ___ (olvidar).»", ["olvide"], "*Se te olvide*: the thing is the subject, and it's another person's forgetting.", { placeholder: "el verbo", wrong: [paraQueInd("olvida", "olvide")] }),
    write("U48.L01.a06", "G70", "*Completa*: «Hablo despacio para que me ___ (entender, ellos).»", ["entiendan"], "*Para que me entiendan.*", { placeholder: "el verbo", wrong: [paraQueInd("entienden", "entiendan")] }),
    write("U48.L01.a07", "G70", "*Completa* con *para* + infinitivo o *para que* + subjuntivo: «Vine temprano ___ (ayudarte, yo).»", ["para ayudarte"], "You came, you help: same person, *para ayudarte*.", {
      placeholder: "para…",
      wrong: [sameSubject("para que te ayude", "para ayudarte"), sameSubject("para que yo te ayude", "para ayudarte")],
    }),
    write("U48.L01.a08", "G70", "*Completa* con *para* o *para que*: «Mi mamá cocina mucho ___ (comer, nosotros) bien.»", ["para que comamos"], "She cooks, we eat: another person, *para que comamos*.", {
      placeholder: "para…",
      wrong: [otherSubject("para comer", "para que comamos"), paraQueInd("para que comemos", "para que comamos")],
    }),
    write("U48.L01.a09", "G70", "*Completa*: «Pusieron una rampa ___ (poder) entrar las personas en silla de ruedas.»", ["para que puedan"], "They put it there; other people can enter: *para que puedan entrar*.", {
      placeholder: "para…",
      wrong: [otherSubject("para poder", "para que puedan"), paraQueInd("para que pueden", "para que puedan")],
    }),
    write("U48.L01.a10", "G70", "*Completa*: «Estudio por las noches ___ (sacar) buenas calificaciones.»", ["para sacar"], "You study, you get the grades: *para sacar*.", { placeholder: "para…", wrong: [sameSubject("para que saque", "para sacar")] }),
    write("U48.L01.a11", "G70", "*Escribe* en español: «I'm leaving you the money so you can buy bread.»", ["Te dejo el dinero para que compres pan", "Te dejo el dinero para que puedas comprar pan"], "*Para que compres pan* (or *para que puedas comprar*: correct too, *compres* is enough).", {
      long: true,
      wrong: [paraQueInd("Te dejo el dinero para que compras pan", "para que compres"), otherSubject("Te dejo el dinero para comprar pan", "para que compres pan")],
    }),
    own(
      "U48.L01.a12",
      "G70",
      "*Escribe* para qué haces tres cosas en tu casa o tu trabajo: al menos dos con *para que* y una con *para* + infinitivo.",
      WHY,
      `^${PURPOSES(2)}(?=.*${at(PARA_INF)})${notCopy(WHY)}${PARA}$`,
      "What counts: two purposes with *para que* + subjunctive (another person) and one with *para* + infinitive (you).",
      { long: true },
    ),
    own(
      "U48.L01.a13",
      CARD.dejo,
      "Te vas temprano. *Deja* tres notas a tu compañero de casa, cada una con su finalidad (*Dejé…, para que…*).",
      NOTES,
      `^${PURPOSES(3)}${notCopy(NOTES)}${PARA}$`,
      "What counts: three notes with *para que* + subjunctive (*para que compres, para que no se arrugue…*).",
      { long: true },
    ),
    wrapup(
      "U48.L01.a14",
      ["Same person: *para* + infinitive. Another person: *para que* + subjunctive.", "*Para que* never takes the indicative."],
      ["Next: reading a proposal for the neighbourhood."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U48.L02

const LETTER: Block = {
  kind: "dialogue",
  lines: [
    { who: "Carta de Lucía a la junta vecinal · colonia Santa María", es: "Estimados vecinos: les escribo porque, como muchos saben, la calle Sabino se llena de coches los domingos y los niños no tienen dónde jugar. La semana pasada un coche casi atropella a un niño en la esquina con Pino." },
    { who: "La propuesta", es: "Propongo que, de nueve a tres, los domingos, la calle Sabino sea peatonal. La idea es que los niños jueguen sin peligro, que los adultos mayores puedan caminar con calma y que los negocios de la calle vendan más, porque la gente se queda más tiempo cuando no hay tráfico." },
    { who: "Las objeciones", es: "Sé que a algunos vecinos les preocupa perder el estacionamiento. Por eso propongo que, durante esas horas, usemos el estacionamiento del mercado, que los domingos está casi vacío. También sé que el señor Fermín recibe harina los domingos temprano: el camión podría entrar antes de las nueve." },
    { who: "El cierre", es: "Les pido que lo pensemos juntos y que lo sometamos a votación en la próxima junta, el día 15. Podemos probar un mes y, si no funciona, regresamos a como estaba. Atentamente, Lucía Hernández, departamento 4." },
  ],
};

const L02: Lesson = {
  id: "U48.L02",
  slug: "u48-l02",
  title: "Una propuesta vecinal",
  profile: "CO",
  minutes: "10–12",
  objective: "Read a proposal for the neighbourhood: the problem, the proposal, what it's for, and the objections.",
  version: "1",
  after: ["U48.L01"],
  activities: [
    {
      id: "U48.L02.a01",
      kind: "explain",
      step: 1,
      title: "Las cuatro partes de una propuesta",
      concepts: ["G70"],
      blocks: [
        { kind: "text", text: "Una propuesta tiene cuatro partes: **el problema**, **lo que se propone**, **para qué** y **qué podría salir mal**. Lee la carta de Lucía y busca cada una." },
        {
          kind: "examples",
          items: [
            { es: "peatonal · el estacionamiento", en: "pedestrian-only · parking" },
            { es: "la junta vecinal · someter a votación", en: "residents' meeting · to put to a vote" },
            { es: "atropellar · la banqueta", en: "to run over · sidewalk (Mexico)" },
          ],
        },
        { kind: "note", text: "**In English:** *propongo que* + subjunctive = I propose that… Answer the questions in Spanish or English: what counts is understanding." },
      ],
    },
    pick("U48.L02.a02", "G70", "«…para que los niños jueguen sin peligro.» Esta parte dice…", ["para qué sirve la propuesta", "cuál es el problema"], 0, "*Para que* introduces the purpose."),
    read("U48.L02.a03", "G70", "*Lee la carta y contesta*: ¿qué problema ve Lucía?", LETTER, ["(coche|car|trafic|traffic|estacion|park|nino|child|kid|jugar|play|atropell|run over)"], "La calle se llena de coches los domingos y los niños no tienen dónde jugar; casi atropellan a un niño.", "*La calle Sabino se llena de coches… los niños no tienen dónde jugar.*"),
    read("U48.L02.a04", "G70", "*Contesta*: ¿qué propone exactamente?", LETTER, ["(peatonal|pedestrian|cerrar|close|sin coches|no cars|car free|car-free)", "(domingo|sunday)"], "Que la calle sea peatonal los domingos de nueve a tres.", "*Propongo que, de nueve a tres, los domingos, la calle Sabino sea peatonal.*"),
    read("U48.L02.a05", "G70", "*Contesta*: ¿para qué? Da dos finalidades.", LETTER, ["(jueg|play|nino|child|kid|camin|walk|mayor|elderly|older|negocio|business|shop|vend|sell)"], "Para que los niños jueguen sin peligro, para que los adultos mayores caminen con calma y para que los negocios vendan más.", "*Que los niños jueguen…, que los adultos mayores puedan caminar…, que los negocios vendan más.*"),
    read("U48.L02.a06", "G70", "*Contesta*: ¿qué temen algunos vecinos, y qué responde Lucía?", LETTER, ["(estacion|park)", "(mercado|market)"], "Perder el estacionamiento; Lucía propone usar el estacionamiento del mercado.", "*Les preocupa perder el estacionamiento. Por eso propongo que… usemos el estacionamiento del mercado.*"),
    read("U48.L02.a07", "G70", "*¿Por qué* menciona Lucía al señor Fermín?", LETTER, ["(harina|flour|camion|truck|deliver|entreg|recib|nueve|nine|9|temprano|early)"], "Porque recibe harina los domingos y el camión puede entrar antes de las nueve.", "*El camión podría entrar antes de las nueve.*"),
    read("U48.L02.a08", "G70", "*Contesta*: ¿por qué crees que propone probar solo un mes?", LETTER, ["(prob|try|test|trial|funcion|work|regres|go back|convenc|persuad|miedo|afraid|seguro|safe|cambiar|change|vot)"], "Para que los vecinos acepten más fácil: si no funciona, se regresa a como estaba.", "*Podemos probar un mes y, si no funciona, regresamos a como estaba.* A trial makes a change easier to accept."),
    own(
      "U48.L02.a09",
      "G70",
      "*Explica* en una o dos oraciones, con tus palabras, para qué sirve la propuesta de Lucía.",
      "Lucía quiere cerrar la calle a los coches los domingos para que los niños estén seguros y los negocios ganen más.",
      `^${PURPOSES(1)}${notCopy("Lucía quiere cerrar la calle a los coches los domingos para que los niños estén seguros y los negocios ganen más")}(?!.*(los ni[nñ]os jueguen sin peligro|que los adultos mayores puedan caminar con calma))${PARA}$`,
      "What counts: what it's for, with *para que* + subjunctive, in your own words.",
      { long: true },
    ),
    wrapup(
      "U48.L02.a10",
      ["You found the four parts: problem, proposal, purpose and objections.", "Lucía answers each objection with a concrete solution."],
      ["Next: your own proposal."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U48.L03

const PROPOSAL =
  "Propuesta para mi oficina. En mi oficina no hay un lugar para comer y muchos compañeros comen frente a la computadora. Por eso propongo que convirtamos la sala pequeña en un comedor. La idea es que la gente descanse de verdad a la hora de la comida y que los equipos platiquen entre ellos. También podemos poner un refrigerador para que nadie tenga que salir a comprar comida cara. Sé que algunos van a decir que la sala se usa para juntas. Sin embargo, casi siempre está vacía después de la una, así que podemos reservarla para juntas solo en la mañana. Para empezar, podríamos probar un mes y preguntar a todos qué les parece.";

const L03: Lesson = {
  id: "U48.L03",
  slug: "u48-l03",
  title: "Mi propuesta",
  profile: "ES",
  minutes: "12–14",
  objective: "Propose an improvement for your neighbourhood, school or work, and justify it.",
  version: "1",
  after: ["U48.L02"],
  activities: [
    {
      id: "U48.L03.a01",
      kind: "explain",
      step: 4,
      title: "Cómo se arma una propuesta",
      concepts: ["G70", "G65"],
      blocks: [
        { kind: "text", text: "1) **El problema.** 2) **Lo que propones** (*propongo que* + subjuntivo, o *podríamos* + infinitivo). 3) **Para qué**: al menos dos finalidades con *para que*. 4) **Una objeción** y tu respuesta (*Sé que algunos van a decir que… Sin embargo…*)." },
        { kind: "examples", items: [{ es: "Propongo que convirtamos la sala en un comedor.", en: "" }, { es: "…para que nadie tenga que salir a comprar comida.", en: "" }, { es: "Sé que algunos van a decir que… Sin embargo, …", en: "" }] },
        { kind: "note", text: `**In English:** this is the B2 argument rubric in short. ${RUBRIC_NOTE}` },
      ],
    },
    build("U48.L03.a02", "G70", "*Ordena* las partes de una propuesta corta.", [
      "En la escuela de mis hijos no hay sombra en el patio.",
      "Propongo que pongamos una lona grande.",
      "Así los niños pueden jugar en el recreo para que no se asoleen tanto.",
      "Sé que cuesta dinero, pero podemos organizar una kermés para pagarla.",
    ], "Problem, proposal, purpose, objection and answer."),
    own(
      "U48.L03.a03",
      "G70",
      "*Escribe* tu propuesta (150–220 palabras) para tu colonia, tu escuela o tu trabajo: el problema, lo que propones, para qué y una objeción con tu respuesta.",
      PROPOSAL,
      `^${words(120)}${PURPOSES(2)}(?=.*${at(PARA_INF)})(?=(.*?${at(CAUSE)}){2})(?=.*${at(CONTRAST)})${notCopy(PROPOSAL)}${PARA}$`,
      `What counts: at least 120 words; two purposes with *para que* + subjunctive and one with *para* + infinitive; two cause or consequence connectors (*porque, por eso, así que…*); an objection with *pero, sin embargo, aunque…* ${RUBRIC_NOTE}`,
      { long: true, step: 6, activityType: "OP" },
    ),
    wrapup(
      "U48.L03.a04",
      ["You wrote a proposal with a problem, purposes, connectors and an answer to an objection.", "Try presenting it out loud in one minute: speaking is practice for now."],
      ["Next: the Unit 48 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U48.L04 — check

const SCHOOL: Block = { kind: "dialogue", lines: [{ who: "Platícame · Iván", es: "Oye, ¿por qué cambiaron la entrada de la oficina a las ocho? Nadie me explicó nada." }] };
const CHANGE = "Cambiaron la entrada a las ocho para que todos salgamos antes del tráfico de la tarde. También abrieron la puerta de atrás para que los de bicicleta no tengan que dar la vuelta.";

const L04: Lesson = {
  id: "U48.L04",
  slug: "u48-l04",
  title: "Comprobación de la Unidad 48",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can express purpose with para and para que.",
  version: "1",
  after: ["U48.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U48.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: una tanda mezclada de *para* y *para que*, un dictado y la explicación de un cambio en el trabajo." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U48.L04.a02", "G70", "*Completa*: «Te mando la dirección para que no te ___ (perder).»", ["pierdas"], "*Pierdo → pierdas.*", { placeholder: "el verbo", wrong: [paraQueInd("pierdes", "pierdas")] }),
    write("U48.L04.a03", "G70", "*Completa*: «Salimos temprano para ___ (llegar, nosotros) a tiempo.»", ["llegar"], "We leave, we arrive: *para llegar*.", { placeholder: "el verbo", wrong: [sameSubject("que lleguemos", "para llegar")] }),
    write("U48.L04.a04", "G70", "*Completa*: «La maestra repite las instrucciones para que todos las ___ (entender).»", ["entiendan"], "*Para que todos las entiendan.*", { placeholder: "el verbo", wrong: [paraQueInd("entienden", "entiendan")] }),
    write("U48.L04.a05", "G70", "*Completa*: «Abre la ventana para que ___ (salir) el humo.»", ["salga"], "*Salgo → salga.*", { placeholder: "el verbo", wrong: [paraQueInd("sale", "salga")] }),
    write("U48.L04.a06", "G70", "*Completa*: «Me puse lentes para ___ (ver) mejor la pantalla.»", ["ver"], "I put them on, I see: *para ver*.", { placeholder: "el verbo", wrong: [sameSubject("que vea", "para ver")] }),
    write("U48.L04.a07", "G70", "*Une* las dos ideas con *para que*: «Te presto mi chamarra. No tienes frío.»", ["Te presto mi chamarra para que no tengas frío"], "*Para que no tengas frío.*", { long: true, wrong: [paraQueInd("Te presto mi chamarra para que no tienes frío", "para que no tengas frío")] }),
    write("U48.L04.a08", "G70", "*Une* las dos ideas con *para*: «Vengo a la biblioteca. Estudio en silencio.»", ["Vengo a la biblioteca para estudiar en silencio"], "Same person: *para estudiar*.", { long: true, wrong: [sameSubject("Vengo a la biblioteca para que estudie en silencio", "para estudiar")] }),
    dictation("U48.L04.a09", "G70", "I'm explaining it to you so that you don't get confused.", ["Te lo explico para que no te confundas"], "*Para que no te confundas.*", { long: true }),
    own(
      "U48.L04.a10",
      "G70",
      "*Contesta* a Iván: explica el cambio en la oficina con dos finalidades (*para que…*).",
      CHANGE,
      `^${PURPOSES(2)}${notCopy(CHANGE)}${PARA}$`,
      "What counts: two purposes with *para que* + subjunctive.",
      { long: true, scene: SCHOOL, step: 6, activityType: "OP" },
    ),
    wrapup(
      "U48.L04.a11",
      ["Unit 48 check done: *para* and *para que*, a dictation and an explanation of a change.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 49, *Cuando llegues*: the subjunctive for what hasn't happened yet."],
    ),
  ],
};

export const UNIT_48: Unit = {
  id: "U48",
  slug: "u48",
  number: 48,
  level: "b2",
  course: "B2.1",
  title: "Para que",
  english: "So that…",
  purpose:
    "Say what something is for: para + infinitive when you do both things (vine para ayudarte), para que + subjunctive when someone else does (te dejo las llaves para que entres). Then a proposal for the neighbourhood, and your own.",
  note: "La banqueta, la colonia, la junta vecinal and el camión (bus) are Mexican and taught. Sunday pedestrian streets are a custom in several Mexican cities; the letter is made up. Speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
