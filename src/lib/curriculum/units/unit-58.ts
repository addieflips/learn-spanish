// Unit 58 — Habrá sido (Course B2.2, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §3, Unidad 58 (U58.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Guessing about the past (G80: *habrá salido* for what has just happened,
// *se habría ido* for a moment in the past) and the perfect subjunctive (G88:
// *espero que hayas llegado bien*). *¡Qué bueno que viniste!* with the
// indicative is also everyday Mexican usage (B1) and is never marked wrong.
// A scenario («Toño no llega»: *se le ponchó una llanta* [V]) and the B2.2
// course check, in two parts, each «Logrado / Todavía no» at 80 % (CB2-10);
// its text is checked by rule-checkable points, overall «pendiente de
// revisión» (CB2-5).
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { CLITICS } from "./b1";
import {
  COND_PERF,
  COND_PERF_GUESS,
  FUT_PERF,
  GUESS_ANY,
  GUESS_PAST,
  NO_REGULARISED_PART,
  NO_SI_COND,
  NO_SI_HABRIA,
  PAST_SUBJ,
  PERF_SUBJ,
  PLUSC,
  RUBRIC_NOTE,
  SI_IRREAL,
  SI_PAST,
} from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_58_CONTENT_KEY = "sobremesa-lesson-content-u58";

const CARD = {
  salido: "frases-avanzado-donde-estara-habra-salido-a-comer",
  serian: "frases-avanzado-donde-estara-serian-las-diez-cuando-sono-el-timbre",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** In a longer text, *habría* + participle is usually a hypothesis's result, so a guess there is *habrá* + participle, or *habría* after *supongo que, seguramente…*. */
const GUESS_IN_TEXT = `(${FUT_PERF}|(supongo que|me imagino que|seguramente|probablemente|tal vez|quiz[aá]s?|a lo mejor) ${CLITICS}${COND_PERF_GUESS})`;

const literal = (answer: string, form: string) => ({
  answer,
  feedback: `It already happened (or not): it's a guess about the past, *${form}*.`,
  tag: "probabilidad-literal",
});
const noPart = (answer: string, form: string) => ({
  answer,
  feedback: `After *habrá* or *habría*, the participle: *${form}*.`,
  tag: "probabilidad-sin-participio",
});
const perfTime = (answer: string, form: string) => ({
  answer,
  feedback: `It has already happened, so the perfect subjunctive: *${form}*.`,
  tag: "perfecto-subj-tiempo",
});
const irregPart = (answer: string, form: string) => ({
  answer,
  feedback: `An irregular participle: *${form}*.`,
  tag: "haya-participio-irregular",
});

// ---------------------------------------------------------------------------
// U58.L01

const GUESSES_A = "El perro de mi vecina ladra mucho: se habrá quedado solo, o a lo mejor habrá visto un gato. Mi hermano no contestó anoche: se habría quedado dormido, o estaría en el cine.";
const GUESSES_B = "La oficina está cerrada: habrán salido a comer, o a lo mejor ya se habrán ido. Hay agua en el piso: alguien habrá dejado la llave abierta, o habrá llovido. El camión no pasó: se habría descompuesto, o habría mucho tráfico.";
const IVAN = "No sé. Se habrá quedado dormido, o a lo mejor se le habrá olvidado. Seguramente habría mucho tráfico en el periférico.";

const L01: Lesson = {
  id: "U58.L01",
  slug: "u58-l01",
  title: "Habrá salido, habría llegado",
  profile: "GR",
  minutes: "9–11",
  objective: "Guess what has happened or what happened: habrá salido, se habría ido.",
  version: "1",
  after: ["U57.L05"],
  activities: [
    {
      id: "U58.L01.a01",
      kind: "explain",
      step: 2,
      title: "Suponer qué pasó",
      concepts: ["G80"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Estará en el tráfico.", en: "now: I suppose he's in traffic (B1)" },
            { es: "Habrá salido tarde.", en: "just now: he must have left late (habré, habrás, habrá, habremos, habrán + participio)" },
            { es: "Ya se habría ido cuando llamé.", en: "at a past moment: he'd probably left already (habría + participio)" },
            { es: "Serían las tres cuando llegaron. Habría unas cien personas.", en: "at a past moment, without a participle" },
            { es: "¿Qué habrá pasado?", en: "in a question: I wonder what happened" },
          ],
        },
        { kind: "text", text: "La escala de B1, más grande: **ahora** *estará*; **hace poco** *habrá salido* (supongo que ha salido); **en un momento del pasado** *se habría ido* (supongo que se había ido). Con *a lo mejor* (Unidad 52) va el indicativo: *A lo mejor salió tarde.*" },
        { kind: "note", text: "**In English:** *habrá salido* is not the future: *he must have left / he's probably left*. *Quedarse sin pila* (to run out of battery) is everyday Mexican Spanish." },
      ],
    },
    pick("U58.L01.a02", CARD.salido, "Llamas a la oficina de tu amiga a la una y nadie contesta. «___ a comer.»", ["Habrán salido", "Saldrán", "Habrían salido"], 0, "A guess about what has just happened: *habrán salido*.", {
      wrong: { 1: { feedback: "*Saldrán* is the future (they'll go out). It already happened: *habrán salido*.", tag: "probabilidad-literal" } },
    }),
    pick("U58.L01.a03", CARD.serian, "Ayer sonó el timbre muy tarde; no viste el reloj. «___ las diez cuando sonó el timbre.»", ["Serían", "Serán", "Habrán sido"], 0, "A moment in the past, without a participle: *serían*."),
    write("U58.L01.a04", "G80", "*Completa*: «Toño no contesta. Se ___ (quedar) sin pila.»", ["habrá quedado"], "Just happened: *se habrá quedado*.", {
      placeholder: "los verbos",
      wrong: [literal("quedará", "se habrá quedado"), noPart("habrá quedar", "habrá quedado")],
    }),
    write("U58.L01.a05", "G80", "*Completa* (ahora): «¿Dónde está Ana? —No sé, ___ (estar) en el tráfico.»", ["estará"], "Now: *estará*.", { placeholder: "el verbo" }),
    write("U58.L01.a06", "G80", "*Completa* (un momento del pasado): «Cuando llamé, ya no estaba: se ___ (ir) a comer.»", ["habría ido"], "Before a past moment: *se habría ido*.", {
      placeholder: "los verbos",
      wrong: [noPart("habría ir", "habría ido")],
    }),
    write("U58.L01.a07", "G80", "*Completa*: «¿Quién ___ (dejar) la puerta abierta?»", ["habrá dejado"], "I wonder who did it: *¿quién habrá dejado…?*", {
      placeholder: "los verbos",
      wrong: [literal("dejará", "habrá dejado")],
    }),
    write("U58.L01.a08", "G80", "*Completa* (ayer, sin reloj): «___ (ser) las tres cuando llegaron.»", ["serían"], "A past moment: *serían*.", { placeholder: "el verbo" }),
    write("U58.L01.a09", "G80", "*Completa*: «Mi vecina no vino a la junta de hoy. ___ (tener) mucho trabajo.»", ["habrá tenido", "tendrá"], "*Habrá tenido* (today, already) or *tendrá* (she's busy now): both work.", { placeholder: "el verbo" }),
    write("U58.L01.a10", "G80", "*Completa*: «No encuentro mis llaves. ¿Dónde las ___ (dejar, yo)?»", ["habré dejado"], "*¿Dónde las habré dejado?*", {
      placeholder: "los verbos",
      wrong: [literal("dejaré", "habré dejado")],
    }),
    write("U58.L01.a11", "G80", "*Completa* (anoche): «Cuando llegamos a la fiesta, ___ (haber) unas cien personas.»", ["habría"], "A past moment: *habría unas cien personas*.", { placeholder: "el verbo" }),
    own(
      "U58.L01.a12",
      "G80",
      "*Da dos suposiciones* para cada situación: (1) el perro de tu vecina ladra mucho; (2) tu hermano no contestó anoche.",
      GUESSES_A,
      `^${times(4, GUESS_ANY)}${times(2, GUESS_PAST)}${NO_REGULARISED_PART}${notCopy(GUESSES_A)}${PARA}$`,
      "What counts: four guesses, at least two with *habrá* or *habría* + participle.",
      { long: true },
    ),
    own(
      "U58.L01.a13",
      "G80",
      "*Da dos suposiciones* para cada situación: (3) la oficina está cerrada a las doce; (4) hay agua en el piso de la cocina; (5) ayer el camión no pasó.",
      GUESSES_B,
      `^${times(6, GUESS_ANY)}${times(3, GUESS_PAST)}${NO_REGULARISED_PART}${notCopy(GUESSES_B)}${PARA}$`,
      "What counts: six guesses, at least three with *habrá* or *habría* + participle.",
      { long: true },
    ),
    turn(
      "U58.L01.a14",
      "G80",
      "Tu amiga pregunta por Iván. *Contesta* con tres suposiciones.",
      IVAN,
      `^${times(3, GUESS_ANY)}(?=.*${at(GUESS_PAST)})${NO_REGULARISED_PART}${notCopy(IVAN)}${PARA}$`,
      "What counts: three guesses, at least one with *habrá* or *habría* + participle.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Fer", es: "Oye, ¿por qué no habrá venido Iván? Dijo que sí venía 🤔" }] } },
    ),
    wrapup(
      "U58.L01.a15",
      ["*Estará* (now), *habrá salido* (just now), *se habría ido* (at a past moment): guesses, not the future.", "Never *habrá salir*: always the participle."],
      ["Next: *espero que hayas llegado bien*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U58.L02

const WISHES = "Espero que hayas descansado en tus vacaciones. Me alegra que te haya gustado el libro. Ojalá que tu hermano haya encontrado su cartera.";
const EXAM = "¡Hola, Caro! Espero que te haya ido muy bien en el examen. Seguro que no fue tan difícil como pensabas. Me alegra que ya hayas terminado. ¿Vamos por un café?";

const L02: Lesson = {
  id: "U58.L02",
  slug: "u58-l02",
  title: "Espero que hayas",
  profile: "GR",
  minutes: "8–10",
  objective: "Use the perfect subjunctive to wish, value or doubt something that has already happened.",
  version: "1",
  after: ["U58.L01"],
  activities: [
    {
      id: "U58.L02.a01",
      kind: "explain",
      step: 2,
      title: "Algo que ya pasó",
      concepts: ["G88"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "haya, hayas, haya, hayamos, hayan + participio", en: "" },
            { es: "Espero que llegues bien.", en: "you haven't travelled yet" },
            { es: "Espero que hayas llegado bien.", en: "you travelled already: I hope you got there okay" },
            { es: "No creo que lo haya hecho a propósito.", en: "I don't think he did it on purpose" },
            { es: "Cuando hayas terminado, avísame.", en: "when you've finished, let me know" },
          ],
        },
        { kind: "text", text: "Los mismos disparadores del subjuntivo (*espero que, me alegra que, no creo que, dudo que, ojalá, cuando*), pero para algo que ya pasó, o que habrá pasado antes de un momento. Los participios irregulares no cambian: *haya hecho, haya puesto, haya dicho*." },
        { kind: "note", text: "**In English:** *espero que hayas llegado* = I hope you got there (already). In Mexico you also hear *¡Qué bueno que viniste!* with the indicative: it's correct." },
      ],
    },
    pick("U58.L02.a02", "G88", "Tu amiga tiene el examen mañana. «Espero que te ___ bien.»", ["vaya", "haya ido"], 0, "It hasn't happened yet: *espero que te vaya bien*."),
    pick("U58.L02.a03", "G88", "Tu amiga salió del examen hace una hora. «Espero que te ___ bien.»", ["haya ido", "vaya"], 0, "It already happened: *espero que te haya ido bien*.", {
      wrong: { 1: { feedback: "The exam is over: *espero que te haya ido bien*.", tag: "perfecto-subj-tiempo" } },
    }),
    write("U58.L02.a04", "G88", "*Completa* (viajaste ayer): «Espero que ___ (llegar, tú) bien.»", ["hayas llegado"], "Already happened: *hayas llegado*.", {
      placeholder: "los verbos",
      wrong: [perfTime("llegues", "hayas llegado")],
    }),
    write("U58.L02.a05", "G88", "*Completa* (sales mañana): «Espero que ___ (llegar, tú) bien.»", ["llegues"], "Not yet: *llegues*.", { placeholder: "el verbo" }),
    write("U58.L02.a06", "G88", "*Completa*: «No creo que lo ___ (hacer, él) a propósito.»", ["haya hecho"], "*Haya hecho*: *hecho* is irregular.", {
      placeholder: "los verbos",
      wrong: [irregPart("haya hacido", "haya hecho")],
    }),
    write("U58.L02.a07", "G88", "*Completa* (ya comieron): «Me alegra que les ___ (gustar) la comida.»", ["haya gustado"], "Already happened: *haya gustado*.", {
      placeholder: "los verbos",
      wrong: [perfTime("guste", "haya gustado")],
      accepted: [{ answer: "gustó", feedback: "Heard in Mexico, and correct in speech (like *qué bueno que viniste*). The model: *me alegra que les haya gustado*.", tag: "perfecto-subj-tiempo" }],
    }),
    write("U58.L02.a08", "G88", "*Completa*: «Ojalá ___ (hacer) buen tiempo el sábado.»", ["haga"], "The future: *ojalá haga*.", { placeholder: "el verbo" }),
    write("U58.L02.a09", "G88", "*Completa*: «Cuando ___ (terminar, tú) el informe, mándamelo.»", ["hayas terminado", "termines"], "*Cuando hayas terminado* (once it's done) or *cuando termines*: both work.", { placeholder: "el verbo" }),
    write("U58.L02.a10", "G88", "*Completa* (ya son las nueve): «Dudo que la farmacia ___ (cerrar) tan temprano.»", ["haya cerrado"], "Doubt about something already done: *haya cerrado*.", {
      placeholder: "los verbos",
      wrong: [{ answer: "cerró", feedback: "*Dudo que* takes the subjunctive: *haya cerrado*.", tag: "duda-indicativo" }],
    }),
    write("U58.L02.a11", "G88", "*Completa* (ya llegaste a casa con el pastel): «Ojalá ___ (poner, tú) el pastel en el refri.»", ["hayas puesto"], "*Hayas puesto*: *puesto* is irregular.", {
      placeholder: "los verbos",
      wrong: [irregPart("hayas ponido", "hayas puesto")],
    }),
    own(
      "U58.L02.a12",
      "G88",
      "*Escribe* tres mensajes cortos con buenos deseos o alegría sobre algo que ya pasó (un viaje, un regalo, una entrevista…).",
      WISHES,
      `^${times(3, PERF_SUBJ)}${NO_REGULARISED_PART}${notCopy(WISHES)}${PARA}$`,
      "What counts: three perfect subjunctives (*espero que hayas…, me alegra que haya…*).",
      { long: true },
    ),
    turn(
      "U58.L02.a13",
      "G88",
      "Tu amiga Caro acaba de salir de un examen difícil. *Escríbele*.",
      EXAM,
      `^${words(12)}(?=.*${at(PERF_SUBJ)})${NO_REGULARISED_PART}${notCopy(EXAM)}${PARA}$`,
      "What counts: at least 12 words and a perfect subjunctive (*espero que te haya ido bien…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Caro", es: "¡Ya salí del examen! 😮‍💨 Fueron tres horas." }] } },
    ),
    wrapup(
      "U58.L02.a14",
      ["*Haya* + participle: a wish, joy or doubt about something that already happened.", "*Espero que llegues* (not yet) / *espero que hayas llegado* (already)."],
      ["Next: Toño doesn't arrive. What could have happened?"],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U58.L03 — scenario «Toño no llega»

const SCENE = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });
const WAIT = "No sé, ya me preocupé. Se habrá quedado dormido, o a lo mejor habrá tenido un contratiempo en el trabajo.";
const WORRY = "Toño, ¿dónde andas? Ya son las cinco. Espero que no te haya pasado nada. Avísame, porfa.";
const RELIEF = "¡Qué susto! Me alegra que no te hayas lastimado. ¿Ya estás bien? Te guardamos comida.";
const REPROACH = "Ay, Toño, si me hubieras avisado, no me habría preocupado tanto. La próxima vez manda un mensaje desde otro celular.";
const TELL = "Ya habló Toño: se le ponchó una llanta en la carretera y se quedó sin pila. Por eso no contestaba. Ya viene.";

const L03: Lesson = {
  id: "U58.L03",
  slug: "u58-l03",
  title: "¿Qué habrá pasado?",
  profile: "ES",
  minutes: "12–14",
  objective: "Guess about a delay and write messages of worry and relief.",
  version: "1",
  after: ["U58.L02"],
  activities: [
    {
      id: "U58.L03.a01",
      kind: "explain",
      step: 4,
      title: "«Toño no llega»",
      concepts: ["G80", "G88", "G79"],
      blocks: [
        { kind: "text", text: "Toño iba a llegar a la comida a las tres y ya son las cinco. Tres momentos: **la espera** (suposiciones con *habrá* o *habría*), **la noticia** (qué pasó) y **el mensaje final** (deseos sobre lo que ya pasó y un reproche cariñoso: *Si me hubieras avisado…*)." },
        { kind: "text", text: "Palabras: *preocuparse, el contratiempo, ¡qué susto!, el accidente*. *Se me ponchó una llanta* (una *ponchadura*) es mexicano." },
        { kind: "note", text: "**In English:** you talk to Lucía and to Toño, both *tú*. Try your worried voice message out loud too: speaking is practice for now." },
      ],
    },
    build("U58.L03.a02", "G80", "*Ordena* los mensajes de la tarde.", ["Lucía: Ya son las cinco y Toño no llega.", "Tú: Se habrá quedado dormido.", "Toño: Perdón, se me ponchó una llanta y me quedé sin pila.", "Tú: ¡Qué susto! Espero que no te hayas lastimado.", "Toño: No, todo bien. Ya voy para allá."], "The wait, the news, then the relief."),
    turn(
      "U58.L03.a03",
      "G80",
      "Lucía te pregunta por Toño. *Contesta* con dos suposiciones (*habrá…, habría…*).",
      WAIT,
      `^${times(2, GUESS_PAST)}${NO_REGULARISED_PART}${notCopy(WAIT)}${PARA}$`,
      "What counts: two guesses with *habrá* or *habría* + participle.",
      { long: true, scene: SCENE("Lucía", "Ya son las cinco y Toño no llega. ¿Qué habrá pasado? Él siempre es puntual.") },
    ),
    turn(
      "U58.L03.a04",
      "G88",
      "Toño no contesta. *Mándale* un mensaje preocupado.",
      WORRY,
      `^(?=.*${at(PERF_SUBJ)})${NO_REGULARISED_PART}${notCopy(WORRY)}${PARA}$`,
      "What counts: a perfect subjunctive (*espero que no te haya pasado nada…*).",
      { long: true, scene: SCENE("Platícame · Toño", "(Toño no ha leído tus mensajes desde las dos.)") },
    ),
    turn(
      "U58.L03.a05",
      "G88",
      "Por fin contesta Toño. *Responde* con alivio y un deseo sobre lo que ya pasó.",
      RELIEF,
      `^(?=.*${at(PERF_SUBJ)})${NO_REGULARISED_PART}${notCopy(RELIEF)}${PARA}$`,
      "What counts: a perfect subjunctive (*me alegra que no te hayas lastimado…*).",
      { long: true, scene: SCENE("Platícame · Toño", "¡Perdón! Se me ponchó una llanta en la carretera y luego me quedé sin pila. Ya me ayudaron con la ponchadura. Estoy bien.") },
    ),
    turn(
      "U58.L03.a06",
      "G79",
      "*Hazle* un reproche cariñoso a Toño: qué habría pasado si te hubiera avisado.",
      REPROACH,
      `^(?=.*${at(`(${SI_PAST}|${COND_PERF})`)})${NO_SI_HABRIA}${NO_SI_COND}${NO_REGULARISED_PART}${notCopy(REPROACH)}${PARA}$`,
      "What counts: a hypothesis about the past (*si me hubieras avisado, no me habría preocupado*).",
      { long: true, scene: SCENE("Platícame · Toño", "Ya voy para allá. ¿Están muy enojados? 😅") },
    ),
    turn(
      "U58.L03.a07",
      "G80",
      "*Cuéntale* a Lucía qué le pasó a Toño.",
      TELL,
      `^${words(10)}${NO_REGULARISED_PART}${notCopy(TELL)}${PARA}$`,
      "What counts: at least 10 words telling what happened.",
      { long: true, scene: SCENE("Lucía", "¿Ya sabes algo de Toño?") },
    ),
    wrapup(
      "U58.L03.a08",
      ["You guessed (*se habrá quedado dormido*), worried (*espero que no te haya pasado nada*), were relieved and teased him (*si me hubieras avisado…*).", "Leave Toño a worried voice message out loud: speaking is practice for now."],
      ["Next: the B2.2 course check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U58.L04 — B2.2 course check

const STORY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Relato · «El viaje que no planeé» · por Inés Robles", es: "Hace diez años yo trabajaba en un banco en Monterrey. Tenía un buen sueldo, pero cada lunes sentía que la semana no se iba a acabar nunca. Mis papás estaban orgullosos: querían que yo tuviera un trabajo seguro y que no me arriesgara como mi tío, que había dejado todo para abrir un taller de cerámica en Oaxaca." },
    { who: "(sigue)", es: "Ese año mi jefe me pidió que tomara una semana de vacaciones porque había trabajado demasiado. No había planeado nada, así que compré un boleto de camión a Oaxaca, casi sin pensarlo. Mi tío me recibió en su taller. Nunca había tocado el barro y al principio todo me salía chueco, pero él se reía y me decía que siguiera." },
    { who: "(sigue)", es: "El último día me dijo algo que no olvido: «Si yo me hubiera quedado en la oficina, habría tenido más dinero, pero no habría sido yo». Regresé a Monterrey y durante meses pensé en esa frase. Un año después renuncié al banco. A mis papás no les gustó que me fuera, y mi mamá lloró cuando le conté." },
    { who: "(sigue)", es: "Hoy tengo mi propio taller en Oaxaca. No gano lo que ganaba, y hay meses difíciles. A veces me pregunto qué habría pasado si no hubiera tomado ese camión. Supongo que seguiría en el banco y que tendría una casa más grande. Mis papás ya vinieron a visitarme; mi papá se compró tres tazas y me dijo que estaba orgulloso." },
    { who: "(sigue)", es: "No creo que todos tengan que dejar su trabajo para ser felices. Pero sí creo que vale la pena preguntarse, de vez en cuando, si la vida que uno lleva es la que eligió o la que le tocó." },
  ],
};
const DECISION =
  "Hace cinco años decidí mudarme de Puebla a la Ciudad de México. Hasta ese momento nunca había vivido sola y nunca había pagado una renta. Mis papás querían que me quedara en Puebla y que estudiara una maestría allá. Mi abuela, en cambio, me dijo que me fuera, porque ella siempre se había arrepentido de no haberse ido de su pueblo. Me sorprendió que mi abuela me apoyara tanto. El primer año fue muy difícil. Mi departamento era pequeño, el trabajo me cansaba y extrañaba la comida de mi mamá. Habrá sido por eso que me enfermé tanto ese invierno. Pero poco a poco conocí gente, encontré un trabajo mejor y empecé a disfrutar la ciudad. Si me hubiera quedado en Puebla, habría terminado la maestría, pero no habría conocido a mis mejores amigos. Si no viviera aquí, tampoco trabajaría en lo que me gusta. A veces pienso que si hubiera escuchado solo a mis papás, ahora tendría una vida más tranquila, pero menos mía. No me arrepiento. Aprendí que una decisión difícil no siempre es una mala decisión, y que está bien tener miedo y hacerlo de todas formas.";

const L04: Lesson = {
  id: "U58.L04",
  slug: "u58-l04",
  title: "Comprobación del curso B2.2",
  profile: "CP",
  minutes: "25–30",
  objective: "Show what you can do at the end of course B2.2: understand a life story and write about a decision with hypotheses and complex pasts.",
  version: "1",
  after: ["U58.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U58.L04.a01",
      kind: "explain",
      step: 1,
      title: "Lo que puedes hacer al terminar B2.2",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación tiene dos partes: **comprensión** (el relato de un viaje que cambió una vida) y **expresión** (frases con todos los tiempos del curso y un texto de 180 a 250 palabras, «Una decisión que cambió mi vida»). Puedes hacer una hoy y otra después: tu avance se guarda." },
        { kind: "note", text: `**In English:** two parts, each reported «Logrado / Todavía no» at 80 %, never one score. Nothing is locked. Listening and speaking join the check later. ${RUBRIC_NOTE}` },
      ],
    },
    read("U58.L04.a02", "G78", "*Parte 1.* Lee el relato y contesta: ¿qué había hecho el tío antes de que Inés lo visitara?", STORY, ["(dej|left|quit|abri|open|taller|workshop|ceramic|ceramica|oaxaca)"], "Había dejado todo para abrir un taller de cerámica en Oaxaca.", "*Mi tío… había dejado todo para abrir un taller de cerámica en Oaxaca.*"),
    read("U58.L04.a03", "G77", "*Contesta*: ¿qué querían sus papás?", STORY, ["(trabajo seguro|safe job|secure|segur|no se arriesgara|not take risk|risk|estable|stable|banco|bank)"], "Que tuviera un trabajo seguro y que no se arriesgara.", "*Querían que yo tuviera un trabajo seguro y que no me arriesgara.*"),
    read("U58.L04.a04", "G79", "*Contesta*: según Inés, ¿qué habría pasado si no hubiera tomado ese camión?", STORY, ["(banco|bank|casa|house|seguiria|still|grande|bigger)"], "Seguiría en el banco y tendría una casa más grande.", "*Supongo que seguiría en el banco y que tendría una casa más grande.*"),
    read("U58.L04.a05", "G85", "*¿Cuál es la postura* de Inés al final: todos deberían dejar su trabajo?", STORY, ["(no|not|pregunt|ask|wonder|elegi|chose|choose|toco)"], "No: no cree que todos tengan que dejarlo, pero sí que vale la pena preguntarse si la vida que uno lleva es la que eligió.", "*No creo que todos tengan que dejar su trabajo… pero sí creo que vale la pena preguntarse…*"),
    write("U58.L04.a06", "G76", "*Parte 2.* *Completa* (ahora): «Si ___ (tener, yo) más tiempo, aprendería cerámica.»", ["tuviera"], "Unreal present: *si tuviera*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "tendría", feedback: "After *si*, never the conditional: *si tuviera*.", tag: "si-condicional" }],
    }),
    write("U58.L04.a07", "G77", "*Completa*: «Mi jefe me pidió que ___ (tomar, yo) vacaciones.»", ["tomara"], "A past request: *que tomara*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "tome", feedback: "The main verb is in the past: *que tomara*.", tag: "correlacion-presente" }],
      accepted: [{ answer: "tomase", feedback: "Correct: the *-se* form, more written.", tag: "imp-subj-se-produccion" }],
    }),
    write("U58.L04.a08", "G78", "*Completa*: «Cuando llegué a la estación, el camión ya ___ (salir).»", ["había salido"], "Before another past: *había salido*.", {
      placeholder: "los verbos",
      wrong: [{ answer: "salió", feedback: "It happened before you arrived: *ya había salido*.", tag: "pluscuam-por-preterito" }],
    }),
    write("U58.L04.a09", "G79", "*Completa*: «Si me ___ (avisar, tú), te habría esperado.»", ["hubieras avisado"], "*Si me hubieras avisado*.", {
      placeholder: "los verbos",
      wrong: [{ answer: "habrías avisado", feedback: "After *si*, never *habría*: *si me hubieras avisado*.", tag: "si-habria" }],
      accepted: [{ answer: "hubieses avisado", feedback: "Correct: the *-se* form, more written.", tag: "imp-subj-se-produccion" }],
    }),
    write("U58.L04.a10", "G79", "*Completa*: «Si hubiera aceptado ese trabajo, ahora ___ (vivir, yo) en Monterrey.»", ["viviría"], "The result is now: *viviría*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "habría vivido", feedback: "The result is about now: *viviría*.", tag: "hipotesis-mixta-tiempo" }],
    }),
    write("U58.L04.a11", "G80", "*Completa*: «Lucía no contesta. Se ___ (quedar) sin pila.»", ["habrá quedado"], "A guess about what has just happened: *se habrá quedado*.", {
      placeholder: "los verbos",
      wrong: [literal("quedará", "se habrá quedado"), noPart("habrá quedar", "habrá quedado")],
    }),
    write("U58.L04.a12", "G88", "*Completa* (el viaje fue ayer): «Espero que ___ (llegar, ustedes) bien.»", ["hayan llegado"], "Already happened: *hayan llegado*.", {
      placeholder: "los verbos",
      wrong: [perfTime("lleguen", "hayan llegado")],
    }),
    write("U58.L04.a13", "G75", "*Completa*: «Habla como si ___ (ser) la dueña del taller.»", ["fuera"], "*Como si* + imperfect subjunctive.", {
      placeholder: "el verbo",
      wrong: [{ answer: "es", feedback: "*Como si* always takes the imperfect subjunctive: *fuera*.", tag: "como-si-presente" }],
      accepted: [{ answer: "fuese", feedback: "Correct: the *-se* form, more written.", tag: "imp-subj-se-produccion" }],
    }),
    write("U58.L04.a14", "G77", "*Completa*: «A mi mamá le sorprendió que ___ (renunciar, yo).»", ["renunciara"], "Past emotion: *que renunciara*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "renuncié", feedback: "An emotion takes the subjunctive, here in the past: *renunciara*.", tag: "emocion-indicativo" }],
      accepted: [{ answer: "renunciase", feedback: "Correct: the *-se* form, more written.", tag: "imp-subj-se-produccion" }],
    }),
    own(
      "U58.L04.a15",
      "G79",
      "*Escribe* «Una decisión que cambió mi vida» (180–250 palabras): qué decidiste y qué había pasado antes, qué querían o te pidieron otras personas, qué habría pasado si no, cómo sería tu vida ahora, y una suposición sobre algo del pasado. Incluye al menos dos pluscuamperfectos (*había…*), dos hipótesis irreales (*si tuviera…, si hubiera…*), dos subjuntivos en pasado tras influencia o emoción (*querían que me quedara, me sorprendió que…*) y una suposición sobre el pasado (*habrá sido…, supongo que se habría…*).",
      DECISION,
      `^${words(180)}(?!(\\S+\\s+){280})${times(2, PLUSC)}${times(2, `(${SI_IRREAL}|${SI_PAST})`)}${times(2, PAST_SUBJ)}(?=.*${at(GUESS_IN_TEXT)})${NO_SI_HABRIA}${NO_SI_COND}${NO_REGULARISED_PART}${notCopy(DECISION)}${PARA}$`,
      "What counts: 180–250 words, two *había* + participle, two unreal hypotheses with *si*, two past subjunctives after influence or emotion, and one guess about the past (*habrá* + participle, or *supongo que habría…*). The overall judgement is «pendiente de revisión».",
      { long: true, placeholder: "tu texto" },
    ),
    wrapup(
      "U58.L04.a16",
      ["Course B2.2 check done: a life story and your own decision, with hypotheses and complex pasts.", "Each part shows «Logrado» or «Todavía no»; anything to reinforce comes back in your reviews."],
      ["Next: course B2.3, *Medios, trabajo y sociedad*: Unit 59, *Me dijo que*."],
    ),
  ],
};

export const UNIT_58: Unit = {
  id: "U58",
  slug: "u58",
  number: 58,
  level: "b2",
  course: "B2.2",
  title: "Habrá sido",
  english: "It must have been",
  purpose:
    "Guess what happened (habrá salido temprano, se habría quedado dormido), wish or value something that already happened (espero que hayas llegado bien), a scenario when a friend doesn't arrive, and the B2.2 course check.",
  note: "Se me ponchó una llanta and quedarse sin pila are everyday Mexican Spanish. ¡Qué bueno que viniste! with the indicative is also correct. Speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
