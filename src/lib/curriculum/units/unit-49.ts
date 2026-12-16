// Unit 49 — Cuando llegues (Course B2.1, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §2, Unidad 49 (U49.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The subjunctive in time clauses (G71): what hasn't happened yet after
// *cuando, en cuanto, hasta que, después de que, mientras* (*cuando llegues,
// avísame*), never the future (*cuando llegarás*); the same conjunction with
// the indicative for a habit or the past (*cuando llego, me baño*); *antes
// de que* and *sin que* always with the subjunctive, *antes de* + infinitive
// for the same person. Then Hana's move: a schedule negotiated with
// conditions. Mexican usage [V]: *apenas* as a time word (*apenas llegues*),
// *el flete* (a removal van), *el camión* (bus). B2 language (CB2-3).
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, turn, wrapup, write } from "./a1";
import { PARA, at, dictation } from "./a2";
import { noIndAfter, subjAfterN } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_49_CONTENT_KEY = "sobremesa-lesson-content-u49";

const CARD = {
  llegues: "frases-avanzado-ojala-cuando-llegues-mandame-un-mensaje",
  sepa: "frases-avanzado-ojala-en-cuanto-sepa-algo-te-aviso",
  deje: "frases-avanzado-ojala-vamos-a-esperar-hasta-que-deje-de-llover",
  antes: "frases-avanzado-ojala-vamonos-antes-de-que-haya-trafico",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** Time conjunctions that take the subjunctive for what hasn't happened yet. */
const WHEN = "(cuando|en cuanto|apenas|hasta que|despu[eé]s de que|tan pronto como|mientras)";
/** Conjunctions that always take the subjunctive. */
const ALWAYS = "(antes de que|sin que)";
/** *Cuando* + future is never right (*cuando llegarás*). */
const NO_WHEN_FUTURE = `(?!.*${at(`${WHEN} [a-záéíóúñü ]{0,20}[a-záéíóúñü]+(ar|er|ir)(é|ás|á|emos|án)`)})(?!.*${at(`${WHEN} (tendr|podr|sabr|saldr|vendr|har|dir|pondr|querr|habr)[a-záéíóúñü]+`)})`;
/** *Antes de que yo…* with the same person: *antes de salir*. */
const NO_SAME_BEFORE = `(?!.*${at("antes de que yo")})`;

const future = (answer: string, form: string) => ({
  answer,
  feedback: `It hasn't happened yet, so the subjunctive, never the future: *${form}*.`,
  tag: "cuando-futuro",
});
const presentForFuture = (answer: string, form: string) => ({
  answer,
  feedback: `It's still to come, so the subjunctive: *${form}*. The present is for a habit (*cuando llego, me baño* = every day).`,
  tag: "cuando-presente-futuro",
});
const subjForHabit = (answer: string, form: string) => ({
  answer,
  feedback: `It's a habit (it always happens), so the indicative: *${form}*.`,
  tag: "cuando-subjuntivo-habito",
});
const untilInd = (answer: string, form: string) => ({
  answer,
  feedback: `*Hasta que* + something still to come: subjunctive, *${form}*.`,
  tag: "hasta-que-indicativo",
});
const beforeInd = (answer: string, form: string) => ({
  answer,
  feedback: `*Antes de que* and *sin que* always take the subjunctive: *${form}*.`,
  tag: "antes-de-que-indicativo",
});
const beforeSame = (answer: string, fix: string) => ({
  answer,
  feedback: `It's the same person, so the infinitive: *${fix}*.`,
  tag: "antes-de-que-mismo-sujeto",
});

// ---------------------------------------------------------------------------
// U49.L01

const VISIT = "Cuando llegues a la central, toma un taxi de sitio. En cuanto bajes del camión, mándame un mensaje. Te espero en la casa hasta que llegues.";
const WEEKEND = "Cuando termine de trabajar el viernes, voy a ir al cine. En cuanto me paguen, compro los boletos del concierto. No voy a descansar hasta que limpie mi cuarto.";

const L01: Lesson = {
  id: "U49.L01",
  slug: "u49-l01",
  title: "Cuando, en cuanto, hasta que",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the subjunctive after a time word when the action hasn't happened yet.",
  version: "1",
  after: ["U48.L04"],
  activities: [
    {
      id: "U49.L01.a01",
      kind: "explain",
      step: 2,
      title: "Lo que todavía no pasa",
      concepts: ["G71"],
      blocks: [
        { kind: "text", text: "*Cuando llegues a casa, mándame un mensaje.* ¿Ya llegaste? No: es futuro. Lo que **todavía no pasa**, después de *cuando, en cuanto, apenas, hasta que, después de que, mientras*, va en **subjuntivo**. La otra parte puede ir en futuro, en *ir a*, en presente o en mandato." },
        {
          kind: "examples",
          items: [
            { es: "Cuando termine, te llamo. · Cuando termine, te voy a llamar.", en: "" },
            { es: "En cuanto sepa algo, te aviso.", en: "*en cuanto* = as soon as" },
            { es: "Apenas llegues, me hablas.", en: "*apenas* = as soon as (very common in Mexico) [V]" },
            { es: "No me voy hasta que termines.", en: "" },
            { es: "Después de que cenemos, vemos la película.", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** *when you arrive* = *cuando llegues*. Future time after *cuando* takes the subjunctive, never the future tense: ~~*cuando llegarás*~~." },
      ],
    },
    pick("U49.L01.a02", "G71", "«Cuando ___ a casa, mándame un mensaje.»", ["llegues", "llegarás", "llegas"], 0, "It hasn't happened yet: *cuando llegues*.", {
      wrong: {
        1: { feedback: "Never the future after *cuando*: *llegues*.", tag: "cuando-futuro" },
        2: { feedback: "*Llegas* would be a habit. It's still to come: *llegues*.", tag: "cuando-presente-futuro" },
      },
    }),
    write("U49.L01.a03", CARD.llegues, "*Completa*: «Cuando ___ (llegar, tú) a la central, mándame un mensaje.»", ["llegues"], "*Llegue → llegues* (*g → gu*).", { activityType: "GU", placeholder: "el verbo", wrong: [future("llegarás", "llegues"), presentForFuture("llegas", "llegues")] }),
    write("U49.L01.a04", CARD.sepa, "*Completa*: «En cuanto ___ (saber, yo) algo, te aviso.»", ["sepa"], "*Saber → sepa*: one of the irregular six.", { placeholder: "el verbo", wrong: [future("sabré", "sepa"), presentForFuture("sé", "sepa")] }),
    write("U49.L01.a05", CARD.deje, "*Completa*: «Vamos a esperar hasta que ___ (dejar) de llover.»", ["deje"], "*Hasta que deje de llover.*", { placeholder: "el verbo", wrong: [untilInd("deja", "deje"), future("dejará", "deje")] }),
    write("U49.L01.a06", "G71", "*Completa*: «Después de que ___ (cenar, nosotros), vemos la película.»", ["cenemos"], "*Cenemos.*", { placeholder: "el verbo", wrong: [presentForFuture("cenamos", "cenemos"), future("cenaremos", "cenemos")] }),
    write("U49.L01.a07", "G71", "*Completa*: «Apenas ___ (salir, tú) del trabajo, me hablas.»", ["salgas"], "*Salgo → salgas.*", { placeholder: "el verbo", wrong: [presentForFuture("sales", "salgas"), future("saldrás", "salgas")] }),
    write("U49.L01.a08", "G71", "*Completa*: «Cuando ___ (ser, tú) grande, vas a entender.»", ["seas"], "*Ser → sea, seas.*", { placeholder: "el verbo", wrong: [presentForFuture("eres", "seas"), future("serás", "seas")] }),
    write("U49.L01.a09", "G71", "*Escribe* en español: «When I finish, I'll call you.»", ["Cuando termine te llamo", "Cuando termine, te llamo", "Cuando termine, te voy a llamar", "Cuando termine, te llamaré"], "*Cuando termine, te llamo / te voy a llamar.*", {
      long: true,
      wrong: [future("Cuando terminaré, te llamo", "cuando termine"), presentForFuture("Cuando termino, te llamo", "cuando termine")],
    }),
    own(
      "U49.L01.a10",
      "G71",
      "*Escribe* tres planes para este fin de semana con *cuando, en cuanto* y *hasta que*.",
      WEEKEND,
      `^${subjAfterN(3, "cuando|en cuanto|apenas|hasta que|despu[eé]s de que|tan pronto como")}${NO_WHEN_FUTURE}${noIndAfter("cuando|en cuanto|apenas|hasta que|despu[eé]s de que|tan pronto como")}${notCopy(WEEKEND)}${PARA}$`,
      "What counts: three plans with a time word + subjunctive (*cuando termine, en cuanto me paguen, hasta que limpie*).",
      { long: true },
    ),
    turn(
      "U49.L01.a11",
      CARD.llegues,
      "Un amigo viene a visitarte en camión. *Escríbele* qué hacer cuando llegue (al menos tres cosas).",
      VISIT,
      `^${subjAfterN(3, "cuando|en cuanto|apenas|hasta que|despu[eé]s de que|tan pronto como")}${NO_WHEN_FUTURE}${noIndAfter("cuando|en cuanto|apenas|hasta que|despu[eé]s de que|tan pronto como")}${notCopy(VISIT)}${PARA}$`,
      "What counts: three time clauses with the subjunctive (*cuando llegues, en cuanto bajes, hasta que llegues*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Beto", es: "¡Ya tengo boleto! Llego el sábado a la central del norte como a las seis. ¿Qué hago cuando llegue?" }] } },
    ),
    wrapup(
      "U49.L01.a12",
      ["What hasn't happened yet: *cuando, en cuanto, apenas, hasta que* + subjunctive.", "Never *cuando* + future."],
      ["Next: the same *cuando* with a habit and with the past."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U49.L02

const DAY = "Normalmente, cuando llego del trabajo, me quito los zapatos y preparo un café. Pero cuando lleguen las vacaciones, voy a dormir hasta tarde y cuando me despierte voy a salir a caminar.";

const L02: Lesson = {
  id: "U49.L02",
  slug: "u49-l02",
  title: "Cuando llego / cuando llegue",
  profile: "GR",
  minutes: "9–11",
  objective: "Choose the mood after the same time word: a habit or the past (indicative) or what is still to come (subjunctive).",
  version: "1",
  after: ["U49.L01"],
  activities: [
    {
      id: "U49.L02.a01",
      kind: "explain",
      step: 2,
      title: "Tres columnas",
      concepts: ["G71"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Cuando llego, me baño.", en: "a habit, every day: indicative" },
            { es: "Cuando llegué, me bañé.", en: "the past, once: preterite" },
            { es: "Cuando llegue, me voy a bañar.", en: "still to come: subjunctive" },
            { es: "Siempre que llueve, se va la luz. · Si se va la luz cuando llueva, prende la lámpara.", en: "" },
          ],
        },
        { kind: "text", text: "La conjunción no decide. Decide si la acción **ya es real** (pasa siempre o ya pasó: indicativo) o **todavía no** (subjuntivo)." },
        { kind: "note", text: "**In English:** English uses the present for both (*when I get home*). Spanish asks: is it a habit (*cuando llego*) or the future (*cuando llegue*)?" },
      ],
    },
    pick("U49.L02.a02", "G71", "«Todos los días, cuando ___ a casa, me baño.»", ["llego", "llegue"], 0, "Every day: a habit, indicative.", { wrong: { 1: { feedback: "It happens every day: indicative, *llego*.", tag: "cuando-subjuntivo-habito" } } }),
    pick("U49.L02.a03", "G71", "«Mañana, cuando ___ a casa, te llamo.»", ["llegue", "llego"], 0, "Tomorrow: still to come, subjunctive.", { wrong: { 1: { feedback: "Tomorrow hasn't happened: *llegue*.", tag: "cuando-presente-futuro" } } }),
    pick("U49.L02.a04", "G71", "«Ayer, cuando ___ a casa, me di cuenta de que no tenía llaves.»", ["llegué", "llegue"], 0, "Yesterday: the past, preterite."),
    write("U49.L02.a05", "G71", "*Completa*: «Siempre que ___ (llover), se va la luz.»", ["llueve"], "*Siempre que* = every time: indicative.", { placeholder: "el verbo", wrong: [subjForHabit("llueva", "llueve")] }),
    write("U49.L02.a06", "G71", "*Completa*: «Si se va la luz cuando ___ (llover) el sábado, prende la lámpara.»", ["llueva"], "Saturday: still to come.", { placeholder: "el verbo", wrong: [presentForFuture("llueve", "llueva"), future("lloverá", "llueva")] }),
    write("U49.L02.a07", "G71", "*Completa*: «Mientras ___ (estudiar, yo), siempre escucho música.»", ["estudio"], "A habit: indicative.", { placeholder: "el verbo", wrong: [subjForHabit("estudie", "estudio")] }),
    write("U49.L02.a08", "G71", "*Completa*: «Mientras ___ (estar, tú) aquí, eres de la familia.»", ["estés"], "From now on, still to come: *mientras estés*.", { placeholder: "el verbo", wrong: [presentForFuture("estás", "estés")] }),
    write("U49.L02.a09", "G71", "*Completa*: «Cuando ___ (ser, yo) niña, vivía en Puebla.»", ["era"], "The past (a description): *cuando era niña*.", { placeholder: "el verbo", wrong: [{ answer: "sea", feedback: "It's the past: *cuando era niña*.", tag: "cuando-subjuntivo-habito" }] }),
    write("U49.L02.a10", "G71", "*Completa*: «Te devuelvo el libro cuando lo ___ (terminar, yo).»", ["termine"], "Still to come: *cuando lo termine*.", { placeholder: "el verbo", wrong: [presentForFuture("termino", "termine"), future("terminaré", "termine")] }),
    write("U49.L02.a11", "G71", "*Completa*: «En cuanto ___ (llegar, ella) a la oficina, prende la cafetera.» (todos los días)", ["llega"], "Every day: indicative.", { placeholder: "el verbo", wrong: [subjForHabit("llegue", "llega")] }),
    own(
      "U49.L02.a12",
      "G71",
      "*Cuenta* qué haces normalmente al llegar del trabajo o de la escuela, y qué vas a hacer cuando lleguen las vacaciones.",
      DAY,
      `^(?=.*${at("(cuando|en cuanto|siempre que|apenas) (llego|salgo|termino|regreso|tengo|vuelvo|estoy|me despierto|me levanto|acabo)")})${subjAfterN(2, "cuando|en cuanto|apenas|hasta que|despu[eé]s de que")}${NO_WHEN_FUTURE}${notCopy(DAY)}${PARA}$`,
      "What counts: one habit with *cuando* + indicative (*cuando llego…*) and two plans with *cuando / en cuanto* + subjunctive (*cuando lleguen las vacaciones…*).",
      { long: true },
    ),
    wrapup(
      "U49.L02.a13",
      ["Habit: *cuando llego*. Past: *cuando llegué*. Still to come: *cuando llegue*.", "The time word doesn't decide; reality does."],
      ["Next: *antes de que* and *sin que*, always with the subjunctive."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U49.L03

const HOUSE = "Riega las plantas antes de que haga calor. Saca a pasear al perro antes de que oscurezca. Cierra la puerta con llave antes de salir. Mete la ropa sin que se moje.";

const L03: Lesson = {
  id: "U49.L03",
  slug: "u49-l03",
  title: "Antes de que, sin que",
  profile: "GR",
  minutes: "8–10",
  objective: "Use antes de que and sin que, which always take the subjunctive, and the infinitive for the same person.",
  version: "1",
  after: ["U49.L02"],
  activities: [
    {
      id: "U49.L03.a01",
      kind: "explain",
      step: 2,
      title: "Siempre subjuntivo",
      concepts: ["G71"],
      blocks: [
        { kind: "text", text: "*Antes de que* y *sin que* **siempre** van con subjuntivo, aunque hablemos de un hábito: *Siempre salgo antes de que amanezca.* Con la misma persona, infinitivo: *antes de salir, sin decir nada*. Es la misma idea que *para / para que* (Unidad 48)." },
        {
          kind: "examples",
          items: [
            { es: "Guarda la comida antes de que llegue el perro.", en: "" },
            { es: "Vámonos antes de que haya tráfico.", en: "" },
            { es: "Termínalo antes de irte.", en: "same person: infinitive" },
            { es: "Entra sin que te oigan.", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** *before he arrives* = *antes de que llegue*; *before leaving* = *antes de salir*. *Sin que* = without someone (else) doing something." },
      ],
    },
    write("U49.L03.a02", CARD.antes, "*Completa*: «Vámonos antes de que ___ (haber) tráfico.»", ["haya"], "*Haber → haya.*", { activityType: "GU", placeholder: "el verbo", wrong: [beforeInd("hay", "haya")] }),
    write("U49.L03.a03", "G71", "*Completa*: «Siempre salgo antes de que ___ (amanecer).»", ["amanezca"], "Even as a habit: *antes de que amanezca* (*amanezco → amanezca*).", { placeholder: "el verbo", wrong: [beforeInd("amanece", "amanezca")] }),
    write("U49.L03.a04", "G71", "*Completa*: «Guarda la comida antes de que ___ (llegar) el perro.»", ["llegue"], "*Llegue.*", { placeholder: "el verbo", wrong: [beforeInd("llega", "llegue")] }),
    write("U49.L03.a05", "G71", "*Completa*: «Entra sin que te ___ (oír, ellos).»", ["oigan"], "*Oigo → oigan.*", { placeholder: "el verbo", wrong: [beforeInd("oyen", "oigan")] }),
    write("U49.L03.a06", "G71", "*Completa* con *antes de* o *antes de que*: «Lávate las manos ___ (comer, tú).»", ["antes de comer"], "You wash, you eat: *antes de comer*.", { placeholder: "antes de…", wrong: [beforeSame("antes de que comas", "antes de comer")] }),
    write("U49.L03.a07", "G71", "*Completa* con *antes de* o *antes de que*: «Lava los trastes ___ (llegar) tu mamá.»", ["antes de que llegue"], "Another person: *antes de que llegue tu mamá*.", {
      placeholder: "antes de…",
      wrong: [beforeInd("antes de que llega", "antes de que llegue"), { answer: "antes de llegar", feedback: "Your mom arrives, not you: *antes de que llegue*.", tag: "para-infinitivo-otro-sujeto" }],
    }),
    write("U49.L03.a08", "G71", "*Completa*: «Se fue ___ (decir) nada.» (él se fue, él no dijo nada)", ["sin decir"], "Same person: *sin decir nada*.", { placeholder: "sin…", wrong: [beforeSame("sin que diga", "sin decir")] }),
    write("U49.L03.a09", "G70", "*Completa*: «Te lo digo ___ (saber, tú) la verdad.»", ["para que sepas"], "Another person, purpose: *para que sepas*.", { placeholder: "para…", wrong: [{ answer: "para que sabes", feedback: "*Para que* always takes the subjunctive: *sepas*.", tag: "para-que-indicativo" }] }),
    write("U49.L03.a10", "G71", "*Escribe* en español: «Call me before you leave.»", ["Llámame antes de que te vayas", "Llámame antes de irte", "Háblame antes de que te vayas", "Háblame antes de irte"], "*Llámame antes de irte* or *antes de que te vayas* (both fine: the person who leaves is you, the listener).", {
      long: true,
      wrong: [beforeInd("Llámame antes de que te vas", "antes de que te vayas")],
    }),
    own(
      "U49.L03.a11",
      "G71",
      "Alguien va a cuidar tu casa. *Escribe* cuatro instrucciones con *antes de (que)* y *sin (que)*.",
      HOUSE,
      `^${subjAfterN(2, "antes de que|sin que")}(?=.*${at("(antes de|sin) [a-záéíóúñü]+(ar|er|ir)(lo|la|los|las|le|les|se|me|te)?")})${noIndAfter("antes de que|sin que")}${NO_SAME_BEFORE}${notCopy(HOUSE)}${PARA}$`,
      "What counts: two with *antes de que / sin que* + subjunctive and one with *antes de / sin* + infinitive.",
      { long: true },
    ),
    wrapup(
      "U49.L03.a12",
      ["*Antes de que, sin que* + subjunctive, always.", "Same person: *antes de, sin* + infinitive."],
      ["Next: Hana's move, planned with conditions."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U49.L04

const HANA = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Platícame · Hana", es }] });
const T1 = "¿Y si empacamos el viernes en la noche? En cuanto lleguen las cajas, empezamos con la cocina.";
const T2 = "Entonces el flete lleva todo el sábado a casa de Toño, y cuando el dueño te entregue las llaves el domingo, lo pasamos al depa nuevo.";
const T3 = "Va, pero antes de que firmes el contrato, revisa bien el depósito. Y no muevas nada hasta que te den las llaves.";
const PLAN = "Toño: quedamos así. El viernes, cuando salgas del trabajo, vente a casa de Hana para empacar. El sábado, en cuanto llegue el flete, cargamos todo. El domingo, cuando el dueño le entregue las llaves, lo llevamos al depa nuevo.";

const L04: Lesson = {
  id: "U49.L04",
  slug: "u49-l04",
  title: "Planes condicionados",
  profile: "ES",
  minutes: "12–14",
  objective: "Negotiate a moving schedule with time conditions.",
  version: "1",
  after: ["U49.L03"],
  activities: [
    {
      id: "U49.L04.a01",
      kind: "explain",
      step: 4,
      title: "La mudanza de Hana",
      concepts: ["G71"],
      blocks: [
        { kind: "text", text: "Hana se muda. El dueño del depa nuevo le entrega las llaves **hasta el domingo**, y el flete solo puede **el sábado**. Ayúdala a armar el plan." },
        {
          kind: "examples",
          items: [
            { es: "Podemos empezar en cuanto…", en: "" },
            { es: "No firmes hasta que… · Antes de que…, necesitas…", en: "" },
            { es: "Va, siempre y cuando…", en: "OK, as long as… (you'll read it, no need to use it yet)" },
            { es: "la mudanza · el flete [V] · empacar · las cajas · entregar las llaves", en: "the move · removal van · to pack · boxes · to hand over the keys" },
          ],
        },
        { kind: "note", text: "**In English:** *entregar las llaves hasta el domingo* in Mexico means she gets them only on Sunday, not before [V]. Every time clause about the plan is still to come: subjunctive." },
      ],
    },
    bank("U49.L04.a07", "G71", "Antes de proponer: *En cuanto ___ las cajas, empezamos a empacar.* (*llegar*)", ["llegan", "lleguen", "llegaron"], 1, "*En cuanto* habla de algo que todavía no pasa: subjuntivo, *lleguen*."),
    turn(
      "U49.L04.a02",
      "G71",
      "*Propón* cuándo empacar, con una condición de tiempo.",
      T1,
      `^${subjAfterN(1, "cuando|en cuanto|apenas|hasta que|despu[eé]s de que|antes de que")}${NO_WHEN_FUTURE}${noIndAfter("cuando|en cuanto|apenas|hasta que|despu[eé]s de que|antes de que")}${notCopy(T1)}${PARA}$`,
      "What counts: a proposal with a time clause in the subjunctive (*en cuanto lleguen las cajas…*).",
      { long: true, scene: HANA("Ya compré las cajas, llegan el viernes. ¿Cuándo empezamos a empacar?") },
    ),
    turn(
      "U49.L04.a03",
      "G71",
      "Hay un problema con los días. *Propón* una solución con al menos dos condiciones de tiempo.",
      T2,
      `^${subjAfterN(1, "cuando|en cuanto|apenas|hasta que|despu[eé]s de que|antes de que")}(?=.*(s[aá]bado|domingo))${NO_WHEN_FUTURE}${noIndAfter("cuando|en cuanto|apenas|hasta que|despu[eé]s de que|antes de que")}${notCopy(T2)}${PARA}$`,
      "What counts: a concrete plan with days (*sábado, domingo*) and a time clause in the subjunctive.",
      { long: true, scene: HANA("Ay, el flete solo puede el sábado, pero el dueño me entrega las llaves hasta el domingo. ¿Qué hacemos?") },
    ),
    turn(
      "U49.L04.a04",
      "G71",
      "Hana va a firmar el contrato. *Dale* dos consejos con *antes de que* y *hasta que*.",
      T3,
      `^${subjAfterN(2, "antes de que|hasta que|cuando|en cuanto|sin que")}${noIndAfter("antes de que|hasta que|cuando|en cuanto|sin que")}${NO_WHEN_FUTURE}${notCopy(T3)}${PARA}$`,
      "What counts: two pieces of advice with *antes de que / hasta que* + subjunctive.",
      { long: true, scene: HANA("El lunes firmo el contrato. ¿Algún consejo?") },
    ),
    own(
      "U49.L04.a05",
      "G71",
      "*Escríbele* a Toño el plan final: qué pasa el viernes, el sábado y el domingo, con al menos tres condiciones de tiempo.",
      PLAN,
      `^${subjAfterN(3, "cuando|en cuanto|apenas|hasta que|despu[eé]s de que|antes de que")}(?=.*viernes)(?=.*s[aá]bado)(?=.*domingo)${NO_WHEN_FUTURE}${noIndAfter("cuando|en cuanto|apenas|hasta que|despu[eé]s de que|antes de que")}${notCopy(PLAN)}${PARA}$`,
      "What counts: Friday, Saturday and Sunday, and three time clauses in the subjunctive.",
      { long: true },
    ),
    wrapup(
      "U49.L04.a06",
      ["You negotiated a plan with conditions: *en cuanto lleguen, cuando te entregue, antes de que firmes*.", "Try it out loud too: speaking is practice for now."],
      ["Next: the Unit 49 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U49.L05 — check

const TRIP: Block = { kind: "dialogue", lines: [{ who: "Correo · la licenciada Ortega", es: "Lucía: el martes viajas a Monterrey para el foro de movilidad. Por favor mándame instrucciones para Iván, que se queda a cargo de la oficina mientras no estés." }] };
const IVAN = "Iván: cuando llegue el paquete del foro, guárdalo en mi escritorio. En cuanto la licenciada te mande el informe, revísalo. No cierres la oficina hasta que se vaya el último voluntario. Y antes de que te vayas el viernes, apaga la impresora.";

const L05: Lesson = {
  id: "U49.L05",
  slug: "u49-l05",
  title: "Comprobación de la Unidad 49",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can use the subjunctive in time clauses.",
  version: "1",
  after: ["U49.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U49.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: la rutina de una enfermera de noche, un viaje de trabajo de Lucía y un dictado." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U49.L05.a02", "G71", "*Completa*: «Rosa es enfermera de noche. Cuando ___ (terminar) su turno, siempre desayuna con su hija.»", ["termina"], "A habit: indicative.", { placeholder: "el verbo", wrong: [subjForHabit("termine", "termina")] }),
    write("U49.L05.a03", "G71", "*Completa*: «Mañana, cuando ___ (terminar, ella) su turno, va a ir al banco.»", ["termine"], "Still to come.", { placeholder: "el verbo", wrong: [presentForFuture("termina", "termine"), future("terminará", "termine")] }),
    write("U49.L05.a04", "G71", "*Completa*: «No puede dormir hasta que su hija ___ (salir) a la escuela.» (mañana)", ["salga"], "*Salgo → salga.*", { placeholder: "el verbo", wrong: [untilInd("sale", "salga")] }),
    write("U49.L05.a05", "G71", "*Completa*: «Ayer, en cuanto ___ (llegar, ella) a casa, se durmió.»", ["llegó"], "Yesterday: preterite.", { placeholder: "el verbo", wrong: [{ answer: "llegue", feedback: "It already happened: *llegó*.", tag: "cuando-subjuntivo-habito" }] }),
    write("U49.L05.a06", "G71", "*Completa*: «Siempre deja la cena lista antes de que ___ (despertarse) su esposo.»", ["se despierte"], "*Antes de que* + subjunctive, even as a habit.", { placeholder: "el verbo", wrong: [beforeInd("se despierta", "se despierte")] }),
    write("U49.L05.a07", "G71", "*Completa*: «Sale de casa sin que nadie la ___ (oír).»", ["oiga"], "*Sin que* + subjunctive.", { placeholder: "el verbo", wrong: [beforeInd("oye", "oiga")] }),
    write("U49.L05.a08", "G71", "*Completa*: «Después de que ___ (pasar, ellos) la quincena, van a pintar la casa.»", ["pase"], "*La quincena* is the subject: still to come, *pase*.", { placeholder: "el verbo", wrong: [presentForFuture("pasa", "pase"), future("pasará", "pase")] }),
    dictation("U49.L05.a09", "G71", "As soon as I know something, I'll let you know.", ["En cuanto sepa algo, te aviso"], "*En cuanto sepa algo, te aviso.*", { long: true }),
    own(
      "U49.L05.a10",
      "G71",
      "*Escribe* las instrucciones para Iván (al menos tres condiciones de tiempo).",
      IVAN,
      `^${subjAfterN(3, "cuando|en cuanto|apenas|hasta que|despu[eé]s de que|antes de que|mientras|sin que")}${NO_WHEN_FUTURE}${noIndAfter("cuando|en cuanto|apenas|hasta que|despu[eé]s de que|antes de que|sin que")}${notCopy(IVAN)}${PARA}$`,
      "What counts: three time clauses with the subjunctive (*cuando llegue, en cuanto te mande, hasta que se vaya, antes de que…*).",
      { long: true, scene: TRIP },
    ),
    wrapup(
      "U49.L05.a11",
      ["Unit 49 check done: habits, the past and what's still to come.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 50, *Aunque*: conceding and arguing back."],
    ),
  ],
};

export const UNIT_49: Unit = {
  id: "U49",
  slug: "u49",
  number: 49,
  level: "b2",
  course: "B2.1",
  title: "Cuando llegues",
  english: "When you arrive",
  purpose:
    "What hasn't happened yet takes the subjunctive after cuando, en cuanto, hasta que (cuando llegues, avísame), while a habit takes the indicative (cuando llego, me baño). Antes de que and sin que always take the subjunctive. Then a move planned with conditions.",
  note: "Apenas as a time word (apenas llegues), el flete and el camión (bus) are Mexican and taught. Entregar las llaves hasta el domingo means not before Sunday in Mexico. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
