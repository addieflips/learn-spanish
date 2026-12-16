// Unit 50 — Aunque (Course B2.1, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §2, Unidad 50 (U50.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Concession (G72): *aunque* + indicative for a fact the speaker presents as
// real and informative (*aunque llueve, voy*: it is raining), + subjunctive
// for something possible or not relevant (*aunque llueva, voy*: rain or not);
// never the future. Concessive markers (G85 in part): *a pesar de (que), si
// bien* (formal), *aun así, de todos modos*. Then conceding and arguing back
// with Toño, who wants a car. Exercises give the context, so the mood the
// context calls for is the answer; in open writing either mood is accepted
// (grey areas are noted for ELE review [V]). Mexican usage [V]: *el camión*
// (bus), *la ciclovía*. B2 language (CB2-3); the scene is checked by the B2
// argument rubric's rule-checkable points (CB2-5).
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, turn, wrapup, write } from "./a1";
import { PARA, at, dictation } from "./a2";
import { CONTRAST, RUBRIC_NOTE } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_50_CONTENT_KEY = "sobremesa-lesson-content-u50";

const CARD = {
  llueva: "frases-avanzado-ojala-aunque-llueva-vamos-a-ir",
  lloviendo: "frases-avanzado-ojala-aunque-esta-lloviendo-vamos-a-ir",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** *Aunque* (or *a pesar de que*) + a clause. */
const AUNQUE = "(aunque|a pesar de que)";
/** Never the future after *aunque* (*aunque lloverá*). */
const NO_AUNQUE_FUTURE = `(?!.*${at(`${AUNQUE} ([a-záéíóúñü]+ ){0,2}([a-záéíóúñü]+(ar|er|ir)(é|ás|á|emos|án)|(tendr|podr|sabr|saldr|vendr|har|dir|pondr|querr|habr)[a-záéíóúñü]+)`)})`;
/** Recognising the other side: *es cierto que, tienes razón (en que), entiendo que…* */
const GRANT = "(es cierto que|es verdad que|tienes raz[oó]n|tiene raz[oó]n|entiendo que|reconozco que|est[aá] bien que|aunque|a pesar de que|si bien)";
/** Concessive markers (L02). */
const MARKER = "(a pesar de|si bien|aun as[ií]|de todos modos|de todas formas|no obstante)";

const future = (answer: string, form: string) => ({
  answer,
  feedback: `Never the future after *aunque*: *${form}*.`,
  tag: "aunque-futuro",
});
const indForPossible = (answer: string, form: string) => ({
  answer,
  feedback: `Here it's only possible (or it doesn't matter): the subjunctive, *${form}*.`,
  tag: "aunque-indicativo-posible",
});
const subjForFact = (answer: string, form: string) => ({
  answer,
  feedback: `Here it's a fact you are telling: the indicative, *${form}*.`,
  tag: "aunque-subjuntivo-hecho",
});
const pesarSinQue = (answer: string, fix: string) => ({
  answer,
  feedback: `*A pesar de* + a noun or an infinitive; + a conjugated verb needs *que*: *${fix}*.`,
  tag: "a-pesar-de-sin-que",
});

// ---------------------------------------------------------------------------
// U50.L01

const PLANS = "Aunque llueva el sábado, voy a ir al partido. Aunque me paguen el doble, no voy a trabajar en domingo. Aunque estoy cansada, hoy sí voy a cocinar.";
const FRIEND = "Ya sé que está lejos, pero aunque tenga que manejar tres horas, voy a ir a la boda de mi prima. Aunque haga mucho calor, no me la pierdo.";

const L01: Lesson = {
  id: "U50.L01",
  slug: "u50-l01",
  title: "Aunque llueve / aunque llueva",
  profile: "GR",
  minutes: "10–12",
  objective: "Choose the mood after aunque: a known fact (indicative) or something possible or beside the point (subjunctive).",
  version: "1",
  after: ["U49.L05"],
  activities: [
    {
      id: "U50.L01.a01",
      kind: "explain",
      step: 2,
      title: "¿Lo sabes o es posible?",
      concepts: ["G72"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Aunque está lloviendo, vamos a ir.", en: "you see the rain: a fact you tell → indicative" },
            { es: "Aunque llueva, vamos a ir.", en: "rain or not, it doesn't matter → subjunctive" },
            { es: "Aunque me paguen el doble, no trabajo los domingos.", en: "a possibility → subjunctive" },
            { es: "Aunque sea tu jefe, no te puede gritar.", en: "we both know it, and it doesn't change anything → subjunctive" },
          ],
        },
        { kind: "text", text: "Con *aunque* + **indicativo** informas de un hecho real. Con *aunque* + **subjuntivo** hablas de algo posible o futuro, o de un hecho al que le quitas importancia. Con hechos futuros, siempre subjuntivo; nunca futuro." },
        { kind: "note", text: "**In English:** *aunque* + indicative ≈ although (it is); + subjunctive ≈ even if (it may be). Never ~~*aunque lloverá*~~." },
      ],
    },
    pick("U50.L01.a02", CARD.lloviendo, "Miras por la ventana: llueve muchísimo. «Aunque ___, vamos a ir.»", ["está lloviendo", "esté lloviendo"], 0, "You see it: a fact you tell, indicative.", {
      wrong: { 1: { feedback: "You know it's raining and you're saying so: *aunque está lloviendo*.", tag: "aunque-subjuntivo-hecho" } },
    }),
    pick("U50.L01.a03", CARD.llueva, "El pronóstico no es claro para el sábado. «Aunque ___, vamos a ir.»", ["llueva", "llueve", "lloverá"], 0, "You don't know: subjunctive.", {
      wrong: { 1: { feedback: "It's only possible: *aunque llueva*.", tag: "aunque-indicativo-posible" }, 2: { feedback: "Never the future after *aunque*: *llueva*.", tag: "aunque-futuro" } },
    }),
    write("U50.L01.a04", "G72", "Te ofrecen más dinero por trabajar el domingo, pero no quieres. *Completa*: «Aunque me ___ (pagar, ellos) el doble, no trabajo los domingos.»", ["paguen"], "A possibility: *aunque me paguen*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [indForPossible("pagan", "paguen"), future("pagarán", "paguen")],
    }),
    write("U50.L01.a05", "G72", "Tu amiga está muy cansada, lo sabes, y sigue estudiando. *Completa*: «Aunque ___ (estar) cansada, sigue estudiando.»", ["está"], "A fact you're telling: *aunque está cansada*.", { placeholder: "el verbo", wrong: [subjForFact("esté", "está")] }),
    write("U50.L01.a06", "G72", "Algo caro, pero lo quieres. *Completa*: «Aunque ___ (ser) caro, vale la pena.» (no importa el precio)", ["sea"], "You take the price away: *aunque sea caro*.", { placeholder: "el verbo", wrong: [future("será", "sea")], accepted: [{ answer: "es", feedback: "*Aunque es caro* works if you're informing that it's expensive. Here the price doesn't matter, so *aunque sea caro* is more natural.", tag: "aunque-modo" }] }),
    write("U50.L01.a07", "G72", "No sabes si va a haber tráfico. *Completa*: «Aunque ___ (haber) tráfico, llegamos a tiempo.»", ["haya"], "Possible: *aunque haya*.", { placeholder: "el verbo", wrong: [indForPossible("hay", "haya"), future("habrá", "haya")] }),
    write("U50.L01.a08", "G72", "Vives lejos del trabajo, todos lo saben. *Completa*: «Aunque ___ (vivir, yo) lejos, nunca llego tarde.»", ["vivo"], "A fact about you: *aunque vivo lejos*.", { placeholder: "el verbo", wrong: [subjForFact("viva", "vivo")] }),
    write("U50.L01.a09", "G72", "*Escribe* en español: «Even if you don't believe me, it's true.»", ["Aunque no me creas, es verdad", "Aunque no me creas, es cierto"], "Whether you believe me or not: *aunque no me creas*.", {
      long: true,
      wrong: [indForPossible("Aunque no me crees, es verdad", "no me creas")],
    }),
    own(
      "U50.L01.a10",
      "G72",
      "*Escribe* tres cosas que vas a hacer pase lo que pase (*Aunque…, voy a…*).",
      PLANS,
      `^(?=(.*?${at(AUNQUE)}){3})${NO_AUNQUE_FUTURE}${notCopy(PLANS)}${PARA}$`,
      "What counts: three sentences with *aunque*, with the mood that fits what you mean, and no future after *aunque*.",
      { long: true },
    ),
    turn(
      "U50.L01.a11",
      "G72",
      "Tu amigo quiere convencerte de no ir. *Contéstale* con dos *aunque*.",
      FRIEND,
      `^(?=(.*?${at(AUNQUE)}){2})${NO_AUNQUE_FUTURE}${notCopy(FRIEND)}${PARA}$`,
      "What counts: two sentences with *aunque* that keep your decision.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Iván", es: "¿En serio vas a ir a la boda en Zacatecas? Está lejísimos y dicen que va a hacer un calor horrible." }] } },
    ),
    wrapup(
      "U50.L01.a12",
      ["*Aunque* + indicative: a fact you tell. + subjunctive: possible, or it doesn't matter.", "Never the future after *aunque*."],
      ["Next: *a pesar de, si bien, aun así*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U50.L02

const REMOTE = "Si bien el trabajo desde casa ahorra tiempo, no es para todos. A pesar de las ventajas, muchas personas se sienten solas. Aun así, creo que un modelo mixto es la mejor opción.";

const L02: Lesson = {
  id: "U50.L02",
  slug: "u50-l02",
  title: "A pesar de, si bien",
  profile: "PE",
  minutes: "8–10",
  objective: "Use concessive markers of different registers: a pesar de (que), si bien, aun así, de todos modos.",
  version: "1",
  after: ["U50.L01"],
  activities: [
    {
      id: "U50.L02.a01",
      kind: "explain",
      step: 2,
      title: "Otras formas de conceder",
      concepts: ["G72", "G85"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "A pesar de la lluvia, el mercado estaba lleno.", en: "*a pesar de* + a noun" },
            { es: "A pesar de estar cansada, fue a la fiesta.", en: "+ an infinitive (same person)" },
            { es: "A pesar de que llueve, el mercado está lleno.", en: "*a pesar de que* + a verb, like *aunque*" },
            { es: "Si bien la medida reduce el ruido, afecta a los comerciantes.", en: "formal, written; + indicative" },
            { es: "Es caro. Aun así, lo voy a comprar. · De todos modos, gracias.", en: "after the concession, to keep your position" },
          ],
        },
        { kind: "text", text: "Registro: *si bien* es de texto formal. En la conversación, *aunque*, *de todos modos* y *de todas formas*. Ojo: *aun así* (= incluso así) va **sin** tilde." },
        { kind: "note", text: "**In English:** *a pesar de* = despite; *si bien* = while / although (formal); *aun así* = even so; *de todos modos* = anyway." },
      ],
    },
    pick("U50.L02.a02", "G85", "¿Cuál es más formal, para un texto escrito?", ["Si bien la propuesta es cara, tiene beneficios.", "Es cara, pero de todos modos tiene cosas buenas."], 0, "*Si bien* belongs in formal writing."),
    write("U50.L02.a03", "G72", "*Completa*: «___ la lluvia, el mercado estaba lleno.»", ["A pesar de"], "*A pesar de* + a noun.", { activityType: "GU", placeholder: "…", wrong: [{ answer: "Aunque", feedback: "*Aunque* needs a verb (*aunque llovía*). Before a noun: *a pesar de la lluvia*.", tag: "aunque-sustantivo" }] }),
    write("U50.L02.a04", "G72", "*Completa*: «A pesar ___ llueve, el mercado está lleno.»", ["de que"], "Before a conjugated verb: *a pesar de que*.", { placeholder: "…", wrong: [pesarSinQue("de", "a pesar de que llueve")] }),
    write("U50.L02.a05", "G72", "*Transforma* con *a pesar de* + infinitivo: «Estaba cansada, pero fue a la fiesta.»", ["A pesar de estar cansada, fue a la fiesta"], "Same person: *a pesar de estar cansada*.", {
      long: true,
      wrong: [pesarSinQue("A pesar de estaba cansada, fue a la fiesta", "a pesar de estar cansada")],
      accepted: [{ answer: "A pesar de que estaba cansada, fue a la fiesta", feedback: "Correct. With the same person, *a pesar de estar cansada* is shorter.", tag: "a-pesar-de-infinitivo" }],
    }),
    write("U50.L02.a06", "G72", "*Transforma* con *si bien* (formal): «El proyecto es caro, pero tiene muchos beneficios.»", ["Si bien el proyecto es caro, tiene muchos beneficios"], "*Si bien* + indicative, then the main idea.", { long: true }),
    write("U50.L02.a07", "G85", "*Completa*: «El restaurante está lejos. ___, vale la pena ir.» (= even so)", ["Aun así"], "*Aun así*, without an accent mark.", {
      placeholder: "…",
      accepted: [{ answer: "De todos modos", feedback: "Correct too: *de todos modos* is more conversational.", tag: "concesivo-registro" }, { answer: "De todas formas", feedback: "Correct too: *de todas formas* is more conversational.", tag: "concesivo-registro" }],
      wrong: [{ answer: "Aún así", feedback: "Without the accent mark: *aun así* (= even so).", tag: "aun-asi-tilde" }],
    }),
    own(
      "U50.L02.a08",
      "G85",
      "*Escribe* un párrafo formal de 3–4 oraciones sobre el trabajo desde casa con al menos dos marcadores concesivos.",
      REMOTE,
      `^(?=(.*?${at(MARKER)}){2})(?!.*${at("a pesar de (es|est[aá]|hay|tiene|son|llueve|ahorra|cuesta)")})${notCopy(REMOTE)}${PARA}$`,
      "What counts: two concessive markers (*a pesar de, si bien, aun así, de todos modos…*) used correctly.",
      { long: true },
    ),
    wrapup(
      "U50.L02.a09",
      ["*A pesar de* + noun or infinitive; *a pesar de que* + verb.", "*Si bien* is formal; *aun así, de todos modos* keep your position."],
      ["Next: conceding and arguing back with Toño."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U50.L03

const TOÑO = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Toño", es }] });
const T1 = "Tienes razón en que el camión tarda mucho. Aun así, un coche te va a salir carísimo con la gasolina y el estacionamiento.";
const T2 = "Es cierto que la ciclovía no llega a tu trabajo, pero puedes ir en bici hasta el metro. Aunque tardes un poco más, vas a ahorrar mucho dinero.";
const T3 = "Entiendo que estés cansado del tráfico. De todos modos, yo esperaría unos meses antes de comprar el coche.";

const L03: Lesson = {
  id: "U50.L03",
  slug: "u50-l03",
  title: "Sí, pero…",
  profile: "ES",
  minutes: "12–14",
  objective: "Concede and argue back in a discussion without losing politeness or your position.",
  version: "1",
  after: ["U50.L02"],
  activities: [
    {
      id: "U50.L03.a01",
      kind: "explain",
      step: 4,
      title: "Reconocer, conceder, mantener",
      concepts: ["G72", "P12"],
      blocks: [
        { kind: "text", text: "Toño quiere comprar un coche. Tú crees que es mejor la bici o el transporte público. Responde en tres tiempos: **reconoce** lo que dice (*Tienes razón en que…, Es cierto que…*), **concede** (*aunque…*) y **mantén** tu idea (*aun así…, pero…*)." },
        { kind: "examples", items: [{ es: "Tienes razón en que el camión tarda. Aun así…", en: "" }, { es: "Es cierto que…, pero…", en: "" }, { es: "Aunque tardes un poco más, vas a ahorrar.", en: "" }] },
        { kind: "note", text: `**In English:** *tienes razón en que* = you're right that… *Es cierto que* + indicative. ${RUBRIC_NOTE}` },
      ],
    },
    bank("U50.L03.a06", "G72", "Reconoce y mantén: *Tienes razón en que el camión tarda. ___, un coche te va a costar mucho.*", ["Aun así", "Por eso", "Así que"], 0, "*Aun así* mantiene tu idea después de reconocer la del otro. *Por eso* y *así que* le darían la razón."),
    turn(
      "U50.L03.a02",
      "G72",
      "*Reconoce* lo que dice Toño y *mantén* tu postura.",
      T1,
      `^(?=.*${at(GRANT)})(?=.*${at(CONTRAST)})${NO_AUNQUE_FUTURE}${notCopy(T1)}${PARA}$`,
      "What counts: you recognise his point (*tienes razón en que, es cierto que…*) and keep yours (*aun así, pero…*).",
      { long: true, scene: TOÑO("Ya me cansé del camión. Tardo una hora y media en llegar al trabajo. Me voy a comprar un coche.") },
    ),
    turn(
      "U50.L03.a03",
      "G72",
      "Toño trae un dato. *Concede* y *contraargumenta* con *aunque*.",
      T2,
      `^(?=.*${at(GRANT)})(?=.*${at(AUNQUE)})${NO_AUNQUE_FUTURE}${notCopy(T2)}${PARA}$`,
      "What counts: you accept the fact and answer with *aunque* (*aunque tardes un poco más…*).",
      { long: true, scene: TOÑO("Pero la ciclovía ni siquiera llega a mi trabajo. ¿Cómo quieres que vaya en bici?") },
    ),
    turn(
      "U50.L03.a04",
      "G72",
      "Cierra la conversación: *reconoce* cómo se siente y *mantén* tu consejo.",
      T3,
      `^(?=.*${at(GRANT)})(?=.*${at(`(${CONTRAST}|${MARKER})`)})${NO_AUNQUE_FUTURE}${notCopy(T3)}${PARA}$`,
      "What counts: you recognise his feelings and keep your position (*de todos modos, aun así…*).",
      { long: true, scene: TOÑO("Ay, es que ya no aguanto el tráfico, de verdad.") },
    ),
    wrapup(
      "U50.L03.a05",
      ["You recognised Toño's points, conceded and kept your position.", "Try it out loud too: speaking is practice for now."],
      ["Next: the Unit 50 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U50.L04 — check

const STORES: Block = {
  kind: "dialogue",
  lines: [
    { who: "Foro vecinal · Doña Chayo", es: "Las tiendas de la colonia deberían cerrar a las ocho. Con tanto ruido en la noche, nadie puede dormir." },
    { who: "Foro vecinal · Señor Fermín", es: "Si cerramos a las ocho, perdemos a los clientes que salen tarde del trabajo." },
  ],
};
const BOTH = "Doña Chayo, es cierto que hay mucho ruido en la noche. Aun así, cerrar a las ocho afectaría a muchas familias que trabajan. Aunque cerremos a las diez, podemos pedir que no pongan música afuera.";

const L04: Lesson = {
  id: "U50.L04",
  slug: "u50-l04",
  title: "Comprobación de la Unidad 50",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can concede with aunque and concessive markers.",
  version: "1",
  after: ["U50.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U50.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: frases con contexto, un dictado y un foro vecinal sobre el horario de las tiendas." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U50.L04.a02", "G72", "No sabes si mañana va a hacer frío. *Completa*: «Aunque ___ (hacer) frío, salgo a correr.»", ["haga"], "Possible: *aunque haga*.", { placeholder: "el verbo", wrong: [indForPossible("hace", "haga"), future("hará", "haga")] }),
    write("U50.L04.a03", "G72", "Tu hermano tiene 15 años y lo sabes. *Completa*: «Aunque ___ (tener) quince años, cocina muy bien.»", ["tiene"], "A fact you tell: *aunque tiene*.", { placeholder: "el verbo", wrong: [subjForFact("tenga", "tiene")] }),
    write("U50.L04.a04", "G72", "*Completa*: «Aunque me lo ___ (pedir, tú) mil veces, no te voy a decir el final.»", ["pidas"], "A possibility: *aunque me lo pidas*.", { placeholder: "el verbo", wrong: [indForPossible("pides", "pidas"), future("pedirás", "pidas")] }),
    write("U50.L04.a05", "G72", "*Completa*: «A pesar ___ tráfico, llegamos temprano.»", ["del"], "*A pesar de* + *el tráfico* = *a pesar del tráfico*.", { placeholder: "…", wrong: [{ answer: "de que", feedback: "Before a noun, no *que*: *a pesar del tráfico*.", tag: "a-pesar-de-sin-que" }] }),
    write("U50.L04.a06", "G72", "*Completa*: «A pesar ___ estaba enferma, fue a trabajar.»", ["de que"], "Before a conjugated verb: *a pesar de que*.", { placeholder: "…", wrong: [pesarSinQue("de", "a pesar de que estaba")] }),
    dictation("U50.L04.a07", "G72", "Even if it rains, we're going to go.", ["Aunque llueva, vamos a ir"], "*Aunque llueva, vamos a ir.*", { long: true }),
    turn(
      "U50.L04.a08",
      "G72",
      "*Escribe* en el foro: reconoce lo que dicen los dos, concede algo y defiende una solución.",
      BOTH,
      `^(?=.*${at(GRANT)})(?=.*${at(AUNQUE)})(?=.*${at(`(${CONTRAST}|${MARKER})`)})${NO_AUNQUE_FUTURE}${notCopy(BOTH)}${PARA}$`,
      "What counts: you recognise a point (*es cierto que…*), concede with *aunque* and keep a position with *aun así, pero, sin embargo…*",
      { long: true, scene: STORES },
    ),
    wrapup(
      "U50.L04.a09",
      ["Unit 50 check done: *aunque* with both moods, concessive markers and a reply in a forum.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 51, *Busco a alguien que*: describing what you're looking for."],
    ),
  ],
};

export const UNIT_50: Unit = {
  id: "U50",
  slug: "u50",
  number: 50,
  level: "b2",
  course: "B2.1",
  title: "Aunque",
  english: "Although, even if",
  purpose:
    "Concede before arguing back: aunque llueve (it is raining, I'm telling you) or aunque llueva (rain or not), never aunque + future. Then a pesar de, si bien, aun así, and a discussion with Toño about buying a car.",
  note: "El camión (bus) and la ciclovía are taught as Mexican usage. When both moods are possible, the context in each exercise decides; your own texts can use either. Speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
