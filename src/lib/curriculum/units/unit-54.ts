// Unit 54 — Si tuviera (Course B2.2, B2). Opens course B2.2.
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §3, Unidad 54 (U54.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The imperfect subjunctive (G75), built from the *ellos* preterite
// (*tuvieron → tuviera*); accent marks on the *nosotros* form count here and
// in the check (M5). The *-se* form is accepted with a note and taught for
// recognition (CB2-8). Unreal *si* (G76: *si tuviera tiempo, iría*; never
// *si* + conditional or present subjunctive), unlikely wishes and unreal
// comparisons (*ojalá pudiera, como si fuera*), and «Si yo fuera
// alcalde/alcaldesa» with a radio interview. Mexican usage [V]: *el camión*,
// *la alcaldía*.
import { pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { build, journal, notCopy, own, turn, words, wrapup, write } from "./a1";
import { PARA, at, dictation, strictAccents, times } from "./a2";
import { COND, NO_OJALA_COND, NO_SI_COND, NO_SI_PRES_SUBJ, OJALA_IMP, PARA_QUE, RUBRIC_NOTE, SI_IRREAL, subjAfter } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_54_CONTENT_KEY = "sobremesa-lesson-content-u54";

const CARD = {
  playa: "frases-avanzado-si-si-viviera-en-la-playa-nadaria-todos-los-dias",
  tengo: "frases-avanzado-si-si-tengo-tiempo-paso-a-verte",
  jefe: "frases-avanzado-si-habla-como-si-fuera-el-jefe",
  pudiera: "frases-avanzado-si-si-pudiera-me-quedaria-otra-semana",
};

// ---------------------------------------------------------------------------
// Feedback

const root = (answer: string, fix: string, from: string) => ({
  answer,
  feedback: `Start from the *ellos* preterite, not the infinitive: *${from}* → *${fix}*.`,
  tag: "imp-subj-raiz",
});
const siCond = (answer: string, form: string) => ({
  answer,
  feedback: `After *si*, never the conditional (*-ría*): *si ${form}*.`,
  tag: "si-condicional",
});
const siPres = (answer: string, form: string) => ({
  answer,
  feedback: `After *si*, never the present subjunctive. For something unreal: *si ${form}*.`,
  tag: "si-presente-subjuntivo",
});
const ojalaCond = (answer: string, form: string) => ({
  answer,
  feedback: `After *ojalá*, never the conditional: *ojalá ${form}*.`,
  tag: "ojala-condicional",
});
const comoSiPres = (answer: string, form: string) => ({
  answer,
  feedback: `*Como si* always takes the imperfect subjunctive: *como si ${form}*.`,
  tag: "como-si-presente",
});
/** -se forms are correct: accepted with a note (CB2-8). */
const seForm = (answer: string, ra: string) => ({
  answer,
  feedback: `Correct: *${answer}* is the *-se* form, the same as *${ra}*; more written, or from Spain. In Mexico you'll mostly hear *${ra}*.`,
  tag: "imp-subj-se-produccion",
});
/** A *nosotros* form whose accent mark counts (M5). */
const tilde = (a: TypeActivity) => strictAccents(a, "The *nosotros* form always has an accent mark: *-áramos, -iéramos*.", "imp-subj-tilde");

// ---------------------------------------------------------------------------
// U54.L01

const L01: Lesson = {
  id: "U54.L01",
  slug: "u54-l01",
  title: "Hablara, tuviera, fuera",
  profile: "GR",
  minutes: "10–12",
  objective: "Form the imperfect subjunctive of any verb from the ellos preterite.",
  version: "1",
  after: ["U53.L05"],
  activities: [
    {
      id: "U54.L01.a01",
      kind: "explain",
      step: 2,
      title: "Desde el pretérito",
      concepts: ["G75"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "hablaron → habla- → hablara", en: "drop *-ron*, add *-ra*" },
            { es: "tuvieron → tuviera · fueron → fuera · pidieron → pidiera", en: "irregular preterite? Same recipe" },
            { es: "durmieron → durmiera · dijeron → dijera · leyeron → leyera", en: "" },
            { es: "hablara, hablaras, hablara, habláramos, hablaran", en: "*nosotros* always has an accent mark" },
            { es: "Si yo fuera tú… · Ojalá tuviéramos más tiempo.", en: "*fuera* is both *ser* and *ir*" },
          ],
        },
        { kind: "text", text: "Receta: toma *ellos* en pretérito, quita *-ron* y agrega *-ra, -ras, -ra, -ramos, -ran*. Funciona con todos los verbos. La forma en *-se* (*hablase, tuviese*) es igual de correcta, más escrita o de España: la vas a reconocer." },
        { kind: "note", text: "**In English:** take the *ellos* preterite, drop *-ron*, add *-ra*: *tuvieron → tuviera*. Accent marks on *nosotros* count in this lesson." },
      ],
    },
    pick("U54.L01.a02", "G75", "«Si tuviese tiempo…» *Tuviese* es lo mismo que…", ["tuviera", "tenga", "tendría"], 0, "*-se* and *-ra* are two forms of the same tense."),
    write("U54.L01.a03", "G75", "ellos **hablaron** → (yo) ___", ["hablara"], "*habla-ron → hablara*.", { activityType: "GU", placeholder: "la forma", accepted: [seForm("hablase", "hablara")] }),
    write("U54.L01.a04", "G75", "ellos **tuvieron** → (yo) ___", ["tuviera"], "*tuvie-ron → tuviera*.", { placeholder: "la forma", wrong: [root("tenera", "tuviera", "tuvieron")], accepted: [seForm("tuviese", "tuviera")] }),
    tilde(write("U54.L01.a05", "G75", "ellos **fueron** → (nosotros) ___", ["fuéramos"], "*fue-ron → fuéramos*, with an accent mark.", { placeholder: "la forma" })),
    write("U54.L01.a06", "G75", "ellos **pidieron** → (tú) ___", ["pidieras"], "*pidie-ron → pidieras*.", { placeholder: "la forma", wrong: [root("pedieras", "pidieras", "pidieron")] }),
    write("U54.L01.a07", "G75", "ellos **durmieron** → (ellos) ___", ["durmieran"], "*durmie-ron → durmieran*.", { placeholder: "la forma", wrong: [root("dormieran", "durmieran", "durmieron")] }),
    write("U54.L01.a08", "G75", "ellos **dijeron** → (ella) ___", ["dijera"], "*dije-ron → dijera* (no *i*).", { placeholder: "la forma", wrong: [root("dijiera", "dijera", "dijeron"), root("deciera", "dijera", "dijeron")] }),
    tilde(write("U54.L01.a09", "G75", "ellos **hicieron** → (nosotros) ___", ["hiciéramos"], "*hicie-ron → hiciéramos*.", { placeholder: "la forma", wrong: [root("haceramos", "hiciéramos", "hicieron"), root("hacéramos", "hiciéramos", "hicieron")] })),
    write("U54.L01.a10", "G75", "ellos **pudieron** → (usted) ___", ["pudiera"], "*pudie-ron → pudiera*.", { placeholder: "la forma", wrong: [root("podera", "pudiera", "pudieron"), root("podiera", "pudiera", "pudieron")] }),
    write("U54.L01.a11", "G75", "ellos **estuvieron** → (tú) ___", ["estuvieras"], "*estuvie-ron → estuvieras*.", { placeholder: "la forma", wrong: [root("estaras", "estuvieras", "estuvieron")], accepted: [seForm("estuvieses", "estuvieras")] }),
    write("U54.L01.a12", "G75", "**haber**: hubo / hubieron → ___ (*si ___ tiempo…*)", ["hubiera"], "*hubie-ron → hubiera*.", { placeholder: "la forma", wrong: [root("habiera", "hubiera", "hubieron")], accepted: [seForm("hubiese", "hubiera")] }),
    write("U54.L01.a13", "G75", "ellos **leyeron** → (yo) ___", ["leyera"], "*leye-ron → leyera*.", { placeholder: "la forma", wrong: [root("leiera", "leyera", "leyeron")] }),
    tilde(write("U54.L01.a14", "G75", "ellos **vinieron** → (nosotros) ___", ["viniéramos"], "*vinie-ron → viniéramos*.", { placeholder: "la forma", wrong: [root("veniéramos", "viniéramos", "vinieron")] })),
    dictation("U54.L01.a15", "G75", "If only we had more time.", ["Ojalá tuviéramos más tiempo"], "*Ojalá tuviéramos más tiempo.*", { long: true }),
    wrapup(
      "U54.L01.a16",
      ["*ellos* preterite − *-ron* + *-ra*: *tuvieron → tuviera*.", "*Nosotros* has an accent mark: *tuviéramos*. *-se* forms are correct too."],
      ["Next: *si tuviera tiempo, iría*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U54.L02

const QUESTIONS: Block = {
  kind: "dialogue",
  lines: [{ who: "Platícame · Mariana", es: "Juego rápido 😄 ¿Qué harías si te ganaras la lotería? ¿Y si pudieras vivir en cualquier ciudad? ¿Y si no tuvieras que trabajar un año?" }],
};
const ANSWERS = "Si me ganara la lotería, le compraría una casa a mi mamá. Si pudiera vivir en cualquier ciudad, viviría en Oaxaca. Si no tuviera que trabajar, viajaría por todo el país.";
const TONO = "Si yo fuera tú, no compraría el coche todavía. Ahorraría unos meses y probaría la bici.";

const L02: Lesson = {
  id: "U54.L02",
  slug: "u54-l02",
  title: "Si tuviera tiempo…",
  profile: "GR",
  minutes: "9–11",
  objective: "Imagine unreal or unlikely situations: si + imperfect subjunctive, then the conditional.",
  version: "1",
  after: ["U54.L01"],
  activities: [
    {
      id: "U54.L02.a01",
      kind: "explain",
      step: 2,
      title: "Posible o irreal",
      concepts: ["G76"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Si tengo tiempo, voy.", en: "possible, real (B1)" },
            { es: "Si tuviera tiempo, iría.", en: "I don't have time (or it's unlikely)" },
            { es: "¿Qué harías si te ganaras la lotería?", en: "the order can change" },
            { es: "Si yo fuera tú, hablaría con ella.", en: "advice; also *yo que tú, en tu lugar*" },
          ],
        },
        { kind: "text", text: "*Si* + **imperfecto de subjuntivo**, y la consecuencia en **condicional**. Después de *si*, **nunca** condicional (~~*si tendría*~~) ni presente de subjuntivo (~~*si tenga*~~)." },
        { kind: "note", text: "**In English:** *if I had…, I would…* = *si tuviera…, + conditional*. Never *si* + conditional." },
      ],
    },
    pick("U54.L02.a02", CARD.playa, "Vives en la Ciudad de México, lejos del mar. «Si ___ en la playa, nadaría todos los días.»", ["viviera", "vivo", "viviría"], 0, "It isn't real: *si viviera*.", {
      wrong: { 2: { feedback: "After *si*, never the conditional: *si viviera*.", tag: "si-condicional" } },
    }),
    pick("U54.L02.a03", CARD.tengo, "Es posible que mañana tengas un rato libre. «Si ___ tiempo, paso a verte.»", ["tengo", "tuviera"], 0, "Possible: *si* + present, like in B1."),
    write("U54.L02.a04", "G76", "*Completa*: «¿Qué harías si te ___ (ganar) la lotería?»", ["ganaras"], "*Si te ganaras*.", { placeholder: "el verbo", wrong: [siCond("ganarías", "te ganaras"), siPres("ganes", "te ganaras")] }),
    write("U54.L02.a05", "G76", "*Completa*: «Si no ___ (llover) tanto, saldríamos.»", ["lloviera"], "*Si no lloviera*.", { placeholder: "el verbo", wrong: [siPres("llueva", "no lloviera"), siCond("llovería", "no lloviera")] }),
    write("U54.L02.a06", "G76", "*Completa*: «Si tuviera tiempo, ___ (ir, yo) al gimnasio.»", ["iría"], "The consequence in the conditional: *iría*.", { placeholder: "el verbo", wrong: [{ answer: "voy", feedback: "With *si tuviera*, the consequence goes in the conditional: *iría*.", tag: "si-irreal-presente" }] }),
    write("U54.L02.a07", "G76", "*Completa* (es posible): «Si llueve, nos ___ (quedar, nosotros) en casa.»", ["quedamos", "vamos a quedar"], "Possible: *si llueve, nos quedamos*.", { placeholder: "el verbo" }),
    write("U54.L02.a08", "G76", "*Completa*: «Si yo ___ (ser) tú, hablaría con ella.»", ["fuera"], "*Si yo fuera tú*.", { placeholder: "el verbo", wrong: [siCond("sería", "yo fuera tú"), siPres("sea", "yo fuera tú")], accepted: [seForm("fuese", "fuera")] }),
    write("U54.L02.a09", "G76", "*Completa*: «Si ___ (saber, yo) cocinar, abriría una fonda.»", ["supiera"], "*Si supiera*.", { placeholder: "el verbo", wrong: [siCond("sabría", "supiera"), root("sabiera", "supiera", "supieron")] }),
    write("U54.L02.a10", "G76", "*Completa* (es posible): «Si me ___ (llamar, tú) hoy, te cuento todo.»", ["llamas"], "Possible: *si me llamas*.", { placeholder: "el verbo", wrong: [siCond("llamarías", "me llamas")] }),
    write("U54.L02.a11", "G76", "*Completa*: «Si ___ (tener, nosotros) coche, iríamos a Puebla este fin.»", ["tuviéramos"], "*Si tuviéramos* (with an accent mark).", { placeholder: "el verbo", wrong: [siCond("tendríamos", "tuviéramos"), siPres("tengamos", "tuviéramos")], accepted: [{ answer: "tuvieramos", feedback: "Right form; *tuviéramos* has an accent mark.", tag: "imp-subj-tilde" }] }),
    own(
      "U54.L02.a12",
      "G76",
      "*Contesta* las tres preguntas de Mariana.",
      ANSWERS,
      `^${times(3, COND)}${NO_SI_COND}${NO_SI_PRES_SUBJ}${notCopy(ANSWERS)}${PARA}$`,
      "What counts: three answers in the conditional (*compraría, viviría…*), and if you use *si*, the imperfect subjunctive after it.",
      { long: true, scene: QUESTIONS },
    ),
    turn(
      "U54.L02.a13",
      "G76",
      "Toño todavía quiere comprarse un coche. *Dale* un consejo con *Si yo fuera tú…* (o *Yo que tú…, En tu lugar…*).",
      TONO,
      `^(?=.*${at("(si yo fuera t[uú]|si fuera t[uú]|yo que t[uú]|en tu lugar)")})(?=.*${at(COND)})${NO_SI_COND}${notCopy(TONO)}${PARA}$`,
      "What counts: *si yo fuera tú* (or *yo que tú, en tu lugar*) and advice in the conditional.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Toño", es: "Ya vi uno usado, está bonito y no tan caro. ¿Tú qué harías?" }] } },
    ),
    wrapup(
      "U54.L02.a14",
      ["Possible: *si tengo, voy*. Unreal: *si tuviera, iría*.", "After *si*, never *-ría* and never the present subjunctive."],
      ["Next: *ojalá pudiera, como si fuera*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U54.L03

const WISHES = "Ojalá estuviera en la playa. Ojalá no tuviera que ir a la oficina. Ojalá mi abuela viviera más cerca.";
const INVITE = "¡Ay, ojalá pudiera ir! Pero el sábado trabajo todo el día. Que se la pasen increíble.";

const L03: Lesson = {
  id: "U54.L03",
  slug: "u54-l03",
  title: "Ojalá pudiera, como si fuera",
  profile: "GR",
  minutes: "8–10",
  objective: "Express unlikely wishes (ojalá + imperfect subjunctive) and unreal comparisons (como si).",
  version: "1",
  after: ["U54.L02"],
  activities: [
    {
      id: "U54.L03.a01",
      kind: "explain",
      step: 2,
      title: "Deseos difíciles",
      concepts: ["G75"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Ojalá llueva mañana.", en: "a possible wish (Unit 42)" },
            { es: "Ojalá pudiera ir, pero trabajo.", en: "difficult or impossible now" },
            { es: "Ojalá estuvieras aquí.", en: "" },
            { es: "Habla como si fuera el jefe. · Gasta como si tuviera mucho dinero.", en: "*como si* + imperfect subjunctive, always" },
            { es: "Quisiera un café, por favor.", en: "a polite wish (you know it from B1)" },
          ],
        },
        { kind: "text", text: "*Ojalá* + presente de subjuntivo: deseo posible. *Ojalá* + **imperfecto** de subjuntivo: deseo difícil o imposible ahora. *Como si* siempre va con imperfecto de subjuntivo. Después de *ojalá* nunca condicional (~~*ojalá podría*~~)." },
        { kind: "note", text: "**In English:** *ojalá pudiera* = I wish I could; *como si fuera* = as if he were." },
      ],
    },
    pick("U54.L03.a02", "G75", "Es lunes, estás en la oficina, y tus amigos te mandan fotos desde la playa. «Ojalá ___ con ustedes.»", ["estuviera", "esté"], 0, "Impossible right now: *ojalá estuviera*."),
    pick("U54.L03.a03", CARD.jefe, "«Habla como si ___ el jefe.»", ["fuera", "es", "sea"], 0, "*Como si* + imperfect subjunctive.", {
      wrong: { 1: { feedback: "*Como si* always takes the imperfect subjunctive: *fuera*.", tag: "como-si-presente" }, 2: { feedback: "*Como si* always takes the imperfect subjunctive: *fuera*.", tag: "como-si-presente" } },
    }),
    write("U54.L03.a04", "G75", "*Completa*: «Ojalá ___ (poder, yo) ir, pero trabajo ese día.»", ["pudiera"], "Impossible: *ojalá pudiera*.", { placeholder: "el verbo", wrong: [ojalaCond("podría", "pudiera")] }),
    write("U54.L03.a05", "G75", "*Completa* (el pronóstico dice que sí puede llover): «Ojalá ___ (llover) mañana; el campo lo necesita.»", ["llueva"], "Possible: *ojalá llueva*.", {
      placeholder: "el verbo",
      accepted: [{ answer: "lloviera", feedback: "Correct too: *lloviera* makes it sound less likely. Here the forecast says it may rain, so *llueva* fits best." }],
    }),
    write("U54.L03.a06", "G75", "*Completa*: «Habla como si ___ (ser) el dueño.»", ["fuera"], "*Como si fuera*.", { placeholder: "el verbo", wrong: [comoSiPres("es", "fuera"), comoSiPres("sea", "fuera")] }),
    write("U54.L03.a07", "G75", "*Completa*: «Ojalá no ___ (hacer) tanto calor hoy.»", ["hiciera"], "*Ojalá no hiciera*.", { placeholder: "el verbo", wrong: [ojalaCond("haría", "no hiciera"), root("hacera", "hiciera", "hicieron")] }),
    write("U54.L03.a08", "G75", "*Completa*: «Gasta como si ___ (tener) mucho dinero.»", ["tuviera"], "*Como si tuviera*.", { placeholder: "el verbo", wrong: [comoSiPres("tiene", "tuviera"), comoSiPres("tenga", "tuviera")] }),
    write("U54.L03.a09", "G75", "*Completa*: «Te extraño. Ojalá ___ (estar, tú) aquí.»", ["estuvieras"], "*Ojalá estuvieras*.", { placeholder: "el verbo", wrong: [ojalaCond("estarías", "estuvieras")] }),
    write("U54.L03.a10", "G75", "*Completa*: «Me trata como si ___ (ser, yo) un niño.»", ["fuera"], "*Como si fuera*.", { placeholder: "el verbo", wrong: [comoSiPres("soy", "fuera"), comoSiPres("sea", "fuera")] }),
    write("U54.L03.a11", "G75", "*Completa* (el examen es mañana): «Ojalá que te ___ (ir) bien.»", ["vaya"], "Possible: *ojalá que te vaya bien*.", {
      placeholder: "el verbo",
      accepted: [{ answer: "fuera", feedback: "Correct, but it sounds as if you doubted it. For tomorrow's exam, *ojalá que te vaya bien*." }],
    }),
    own(
      "U54.L03.a12",
      "G75",
      "*Escribe* tres deseos imposibles para hoy (*Ojalá…*).",
      WISHES,
      `^${times(3, OJALA_IMP)}${NO_OJALA_COND}${notCopy(WISHES)}${PARA}$`,
      "What counts: three *ojalá* + imperfect subjunctive, and no conditional after *ojalá*.",
      { long: true },
    ),
    turn(
      "U54.L03.a13",
      "G75",
      "Tu prima te invita a su fiesta, pero no puedes ir. *Contéstale* con *Ojalá pudiera…* y una razón.",
      INVITE,
      `^(?=.*${at(OJALA_IMP)})(?=.*${at("(pero|es que|porque|ya que)")})${NO_OJALA_COND}${notCopy(INVITE)}${PARA}$`,
      "What counts: *ojalá* + imperfect subjunctive and a reason (*pero, es que, porque…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Prima Sofi", es: "¡El sábado hago carne asada por mi cumple! ¿Vienes? 🎉" }] } },
    ),
    wrapup(
      "U54.L03.a14",
      ["*Ojalá* + present: possible. + imperfect subjunctive: unlikely or impossible now.", "*Como si* + imperfect subjunctive, always."],
      ["Next: «Si yo fuera alcalde»."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U54.L04

const CITY =
  "Si yo fuera alcaldesa de Puebla, cambiaría tres cosas. Primero, si tuviera más presupuesto, pondría más camiones eléctricos para que la gente no usara tanto el coche. Así habría menos tráfico y menos contaminación. Segundo, si pudiera decidir sobre las calles del centro, cerraría algunas a los coches los domingos para que las familias caminaran tranquilas. También pondría más bancas y árboles. Tercero, si los vecinos participaran más, organizaría juntas cada mes en cada colonia para escuchar sus problemas. Aunque todo esto costaría mucho dinero, creo que valdría la pena, porque una ciudad más tranquila es una ciudad más sana. Además, invertiría en bibliotecas y parques para los jóvenes, porque necesitan lugares seguros para reunirse.";
const RADIO = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Radio Comunidad · el locutor", es }] });
const R1 = "Primero arreglaría el transporte público. Si fuera alcalde, compraría camiones nuevos para que la gente llegara más rápido al trabajo.";
const R2 = "Si no hubiera suficiente dinero, empezaría por las colonias con más problemas y pediría ayuda al gobierno del estado.";
const R3 = "Pues no lo había pensado. Si eso pasara, hablaría con los vecinos y buscaríamos una solución juntos.";

const L04: Lesson = {
  id: "U54.L04",
  slug: "u54-l04",
  title: "Si yo fuera alcalde",
  profile: "ES",
  minutes: "12–14",
  objective: "Write and talk about what you would change in your city if you had the power.",
  version: "1",
  after: ["U54.L03"],
  activities: [
    {
      id: "U54.L04.a01",
      kind: "explain",
      step: 4,
      title: "Si yo fuera alcalde o alcaldesa",
      concepts: ["G76"],
      blocks: [
        { kind: "text", text: "Esqueleto: la situación imaginada (*Si yo fuera alcalde de…*), tres cambios con *si* + imperfecto de subjuntivo y condicional, para qué (*para que…*) y una dificultad (*aunque…*)." },
        { kind: "examples", items: [{ es: "el alcalde, la alcaldesa · la alcaldía", en: "mayor · city hall / borough (CDMX)" }, { es: "el presupuesto · invertir", en: "budget · to invest" }, { es: "el transporte público · la contaminación", en: "public transport · pollution" }, { es: "…para que la gente no usara tanto el coche.", en: "after an unreal *si*, *para que* can take the imperfect subjunctive; the present is accepted too" }] },
        { kind: "note", text: `**In English:** your text is saved in your Journal. ${RUBRIC_NOTE}` },
      ],
    },
    build("U54.L04.a02", "G76", "*Ordena* el texto modelo.", ["Si yo fuera alcaldesa de mi ciudad, cambiaría tres cosas.", "Primero, pondría más camiones eléctricos para que la gente no usara tanto el coche.", "Segundo, si tuviera más presupuesto, abriría bibliotecas en todas las colonias.", "Aunque todo esto costaría mucho, valdría la pena."], "Situation, changes with their purpose, then the difficulty."),
    journal(
      "U54.L04.a03",
      "G76",
      "*Escribe* «Si yo fuera alcalde/alcaldesa de mi ciudad» (150–220 palabras): al menos tres hipótesis con *si* + imperfecto de subjuntivo, tres condicionales y un *para que*.",
      CITY,
      `^${words(150)}(?!(\\S+\\s+){240})${times(3, SI_IRREAL)}${times(3, COND)}(?=.*${subjAfter(PARA_QUE)})${NO_SI_COND}${NO_SI_PRES_SUBJ}${notCopy(CITY)}${PARA}$`,
      "What counts: 150–220 words, three *si* + imperfect subjunctive, three conditionals and one *para que*.",
      { placeholder: "Si yo fuera…" },
    ),
    turn(
      "U54.L04.a04",
      "G76",
      "*La entrevista de radio.* El locutor (*usted*) te pregunta. *Contesta*.",
      R1,
      `^(?=.*${at(COND)})${NO_SI_COND}${NO_SI_PRES_SUBJ}${notCopy(R1)}${PARA}$`,
      "What counts: what you would do, in the conditional (*arreglaría, pondría…*).",
      { long: true, scene: RADIO("Buenas tardes. Imagínese que mañana es alcalde o alcaldesa de su ciudad. ¿Qué haría primero?") },
    ),
    turn(
      "U54.L04.a05",
      "G76",
      "*Contesta* la segunda pregunta con *si* + imperfecto de subjuntivo.",
      R2,
      `^(?=.*${at(SI_IRREAL)})(?=.*${at(COND)})${NO_SI_COND}${NO_SI_PRES_SUBJ}${notCopy(R2)}${PARA}$`,
      "What counts: *si* + imperfect subjunctive and the conditional.",
      { long: true, scene: RADIO("¿Y si no hubiera suficiente dinero para todo? ¿Qué haría?") },
    ),
    turn(
      "U54.L04.a06",
      "G76",
      "Una pregunta que no esperabas. *Contesta* con una hipótesis.",
      R3,
      `^(?=.*${at(COND)})${NO_SI_COND}${NO_SI_PRES_SUBJ}${notCopy(R3)}${PARA}$`,
      "What counts: an answer in the conditional (with *si* + imperfect subjunctive if you use *si*).",
      { long: true, scene: RADIO("Una última: ¿qué haría si los vecinos de una colonia no quisieran su proyecto?") },
    ),
    wrapup(
      "U54.L04.a07",
      ["Your city text is in your Journal: hypotheses, the conditional and *para que*.", "Try the radio interview out loud: speaking is practice for now."],
      ["Next: the Unit 54 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U54.L05 — check

const FRIEND: Block = {
  kind: "dialogue",
  lines: [{ who: "Platícame · Iván", es: "Ya no aguanto la oficina. Sueño con dejar todo y abrir un café en Mérida. ¿Estoy loco? 😅" }],
};
const REPLY = "No estás loco. Si yo fuera tú, primero ahorraría un año y haría un plan. Ojalá pudiera irme contigo, ¡me encantaría tomar café en Mérida!";

const L05: Lesson = {
  id: "U54.L05",
  slug: "u54-l05",
  title: "Comprobación de la Unidad 54",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can form the imperfect subjunctive and use it in hypotheses and wishes.",
  version: "1",
  after: ["U54.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U54.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Formas en contexto (las tildes cuentan), *si* posible e irreal, un dictado y un consejo para un amigo." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    write("U54.L05.a02", "G75", "*Completa*: «Si ___ (poder, yo), me quedaría otra semana.»", ["pudiera"], "*Si pudiera*.", { placeholder: "el verbo", wrong: [siCond("podría", "pudiera"), root("podiera", "pudiera", "pudieron")] }),
    tilde(write("U54.L05.a03", "G75", "*Completa*: «Ojalá ___ (ir, nosotros) juntos a Oaxaca.»", ["fuéramos"], "*Fuéramos* (from *fueron*), with an accent mark.", { placeholder: "el verbo", wrong: [ojalaCond("iríamos", "fuéramos")] })),
    write("U54.L05.a04", "G75", "*Completa*: «Si ___ (saber, yo) la respuesta, te la diría.»", ["supiera"], "*Si supiera*.", { placeholder: "el verbo", wrong: [siCond("sabría", "supiera"), root("sabiera", "supiera", "supieron")] }),
    write("U54.L05.a05", "G75", "*Completa*: «Actúa como si no ___ (pasar) nada.»", ["pasara"], "*Como si no pasara*.", { placeholder: "el verbo", wrong: [comoSiPres("pasa", "no pasara"), comoSiPres("pase", "no pasara")] }),
    write("U54.L05.a06", "G75", "*Completa*: «Si ___ (decir, ellos) la verdad, todo sería más fácil.»", ["dijeran"], "*Dijeran*, from *dijeron*.", { placeholder: "el verbo", wrong: [root("dijieran", "dijeran", "dijeron"), siCond("dirían", "dijeran")] }),
    tilde(write("U54.L05.a07", "G75", "*Completa*: «Si ___ (tener, nosotros) más tiempo, cocinaríamos más.»", ["tuviéramos"], "*Tuviéramos*, with an accent mark.", { placeholder: "el verbo", wrong: [siCond("tendríamos", "tuviéramos"), siPres("tengamos", "tuviéramos")] })),
    write("U54.L05.a08", "G76", "*Completa* (es posible): «Si ___ (salir, tú) temprano, llegas a tiempo.»", ["sales"], "Possible: *si sales*.", { placeholder: "el verbo", wrong: [siCond("saldrías", "sales")] }),
    write("U54.L05.a09", "G76", "*Completa*: «Si viviera más cerca, te ___ (visitar, yo) más seguido.»", ["visitaría"], "The consequence in the conditional.", { placeholder: "el verbo", wrong: [{ answer: "visito", feedback: "With *si viviera*, the consequence goes in the conditional: *visitaría*.", tag: "si-irreal-presente" }] }),
    write("U54.L05.a10", "G76", "*Completa*: «Si no ___ (haber) tanto tráfico, llegaría en diez minutos.»", ["hubiera"], "*Si no hubiera*.", { placeholder: "el verbo", wrong: [siPres("haya", "no hubiera"), siCond("habría", "no hubiera")], accepted: [seForm("hubiese", "hubiera")] }),
    write("U54.L05.a11", "G76", "*Completa*: «Si ___ (ser, yo) tú, no firmaría nada todavía.»", ["fuera"], "*Si yo fuera tú*.", { placeholder: "el verbo", wrong: [siCond("sería", "fuera"), siPres("sea", "fuera")] }),
    dictation("U54.L05.a12", "G76", "If I had money, I'd buy a house.", ["Si tuviera dinero, compraría una casa"], "*Si tuviera dinero, compraría una casa.*", { long: true }),
    own(
      "U54.L05.a13",
      "G76",
      "*Contesta* a Iván: un consejo con *si yo fuera tú* (o *yo que tú*) y un deseo con *ojalá* + imperfecto de subjuntivo.",
      REPLY,
      `^(?=.*${at("(si yo fuera t[uú]|si fuera t[uú]|yo que t[uú]|en tu lugar)")})(?=.*${at(COND)})(?=.*${at(OJALA_IMP)})${NO_SI_COND}${NO_SI_PRES_SUBJ}${NO_OJALA_COND}${notCopy(REPLY)}${PARA}$`,
      "What counts: advice (*si yo fuera tú* + conditional) and a wish (*ojalá* + imperfect subjunctive).",
      { long: true, scene: FRIEND },
    ),
    wrapup(
      "U54.L05.a14",
      ["Unit 54 check done: forms, real and unreal *si*, a dictation and advice for Iván.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 55, *Quería que*: the subjunctive in the past."],
    ),
  ],
};

export const UNIT_54: Unit = {
  id: "U54",
  slug: "u54",
  number: 54,
  level: "b2",
  course: "B2.2",
  title: "Si tuviera",
  english: "If I had…",
  purpose:
    "Imagine what isn't: form the imperfect subjunctive from the preterite (tuvieron → tuviera), unreal conditions (si tuviera tiempo, iría), unlikely wishes (ojalá pudiera) and unreal comparisons (como si fuera), then «Si yo fuera alcalde» and a radio interview.",
  note: "Accent marks on the nosotros form count in Lessons 1 and 5. The -se form (tuviese) is correct and accepted; it's more written, or from Spain. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
