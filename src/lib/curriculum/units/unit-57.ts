// Unit 57 — Si hubiera sabido (Course B2.2, B2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B2.md §3, Unidad 57 (U57.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Unreal past hypotheses (G79): *si hubiera sabido, habría venido*. In Mexico
// *hubiera* in both halves (*si hubiera sabido, hubiera venido*) is the most
// frequent form and correct (RAE) [V]: it is always accepted, with a note,
// never marked wrong; *habría* is modelled for formal texts. Never *si
// habría*. Mixed hypotheses (past → now, always → past), an interview on an
// invented radio show («Voces de la tarde»; transcript until reviewed
// audio), and a personal reflection.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { journal, notCopy, own, read, turn, wrapup, write } from "./a1";
import { PARA, PRET, at, times } from "./a2";
import { COND, COND_PERF, NO_SI_COND, NO_SI_HABRIA, PART, PLUSC, RUBRIC_NOTE, SI_IRREAL, SI_PAST } from "./b2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_57_CONTENT_KEY = "sobremesa-lesson-content-u57";

const CARD = {
  sabido: "frases-avanzado-si-si-hubiera-sabido-no-habria-venido",
  avisado: "frases-avanzado-si-si-me-hubieras-avisado-te-habria-esperado",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

/** A mixed hypothesis: past condition → present result, or present condition → past result. */
/** A simple conditional (not *habría* + participle). */
const COND_NOW = `(?!habr[ií])${COND}`;
const MIXED = `(${SI_PAST}[^.;!?]*(^|[ ,])${COND_NOW}|${SI_IRREAL}(?! ${PART})[^.;!?]*${COND_PERF}|(^|[ ,])${COND_NOW}[^.;!?]*${SI_PAST})`;

const siHabria = (answer: string, form: string) => ({
  answer,
  feedback: `After *si*, never *habría*: *si ${form}*.`,
  tag: "si-habria",
});
const pastSimple = (answer: string, form: string) => ({
  answer,
  feedback: `It's about the past (it didn't happen): *si ${form}*.`,
  tag: "hipotesis-pasado-simple",
});
const hubieraOk = (answer: string) => ({
  answer,
  feedback: "Correct, and the most frequent form in Mexico. In formal writing you'll also see *habría* in this half.",
  tag: "hubiera-hubiera",
});
const mixedTime = (answer: string, form: string) => ({
  answer,
  feedback: `The result is about now: *${form}*.`,
  tag: "hipotesis-mixta-tiempo",
});

// ---------------------------------------------------------------------------
// U57.L01

const BAD_DAY = "Si hubiera revisado el tráfico, habría salido antes. Habría desayunado en casa. Si hubiera cargado el celular, le habría avisado a mi jefa.";
const PARTY = "¡Te perdiste lo mejor! Si hubieras venido, habrías bailado con la abuela. Si hubieras llegado temprano, habrías probado el pozole.";

const L01: Lesson = {
  id: "U57.L01",
  slug: "u57-l01",
  title: "Si hubiera… habría",
  profile: "GR",
  minutes: "9–11",
  objective: "Form and use unreal hypotheses about the past: si hubiera sabido, habría venido.",
  version: "1",
  after: ["U56.L04"],
  activities: [
    {
      id: "U57.L01.a01",
      kind: "explain",
      step: 2,
      title: "Lo que no pasó",
      concepts: ["G79"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "hubiera, hubieras, hubiera, hubiéramos, hubieran + participio", en: "si hubiera sabido…" },
            { es: "habría, habrías, habría, habríamos, habrían + participio", en: "…habría venido" },
            { es: "Si me hubieras avisado, te habría esperado.", en: "" },
            { es: "Si hubiera sabido, hubiera venido.", en: "the most frequent form in Mexico, and correct" },
            { es: "¡Me hubieras dicho!", en: "a common reproach: you should have told me!" },
          ],
        },
        { kind: "text", text: "Lo que no pasó y sus consecuencias, que tampoco pasaron. Después de *si*, nunca *habría* (~~*si habría sabido*~~). En la segunda parte, *habría* o *hubiera*: las dos son correctas." },
        { kind: "note", text: "**In English:** *if I had known, I would have come* = *si hubiera sabido, habría (hubiera) venido*." },
      ],
    },
    write("U57.L01.a02", "G79", "*Pasa al pasado*: «Si tuviera tiempo, iría.» (pero ayer no tuve)", ["Si hubiera tenido tiempo, habría ido"], "*Si hubiera tenido…, habría ido*.", {
      activityType: "GU",
      long: true,
      accepted: [hubieraOk("Si hubiera tenido tiempo, hubiera ido")],
      wrong: [siHabria("Si habría tenido tiempo, habría ido", "hubiera tenido")],
    }),
    write("U57.L01.a03", "G79", "*Pasa al pasado*: «Si me avisas, te espero.» (pero no me avisaste)", ["Si me hubieras avisado, te habría esperado"], "*Si me hubieras avisado, te habría esperado*.", {
      activityType: "GU",
      long: true,
      accepted: [hubieraOk("Si me hubieras avisado, te hubiera esperado")],
    }),
    write("U57.L01.a04", "G79", "*Completa* (ayer): «Si ___ (saber, yo), habría venido.»", ["hubiera sabido"], "*Si hubiera sabido*.", { placeholder: "los verbos", wrong: [siHabria("habría sabido", "hubiera sabido"), pastSimple("supiera", "hubiera sabido")], accepted: [{ answer: "hubiese sabido", feedback: "Correct: the *-se* form, more written.", tag: "imp-subj-se-produccion" }] }),
    write("U57.L01.a05", "G79", "*Completa*: «Si no ___ (llover) ayer, habríamos ido a la playa.»", ["hubiera llovido"], "*Si no hubiera llovido*.", { placeholder: "los verbos", wrong: [pastSimple("lloviera", "no hubiera llovido"), siHabria("habría llovido", "no hubiera llovido")] }),
    write("U57.L01.a06", "G79", "*Completa*: «Si me hubieras avisado, te ___ (esperar, yo).»", ["habría esperado"], "*Habría esperado*.", { placeholder: "los verbos", accepted: [hubieraOk("hubiera esperado")] }),
    write("U57.L01.a07", "G79", "*Completa* (es posible): «Si tienes hambre, ___ (haber) tacos en el refri.»", ["hay"], "Real: *si tienes hambre, hay tacos*.", { placeholder: "el verbo" }),
    write("U57.L01.a08", "G79", "*Completa* (ahora): «Si tuviera más tiempo, ___ (leer, yo) más.»", ["leería"], "Unreal present: *leería*.", { placeholder: "el verbo" }),
    write("U57.L01.a09", "G79", "*Completa*: «Si ___ (salir, nosotros) más temprano ayer, no habríamos perdido el vuelo.»", ["hubiéramos salido"], "*Si hubiéramos salido*.", { placeholder: "los verbos", wrong: [siHabria("habríamos salido", "hubiéramos salido"), pastSimple("saliéramos", "hubiéramos salido")] }),
    own(
      "U57.L01.a10",
      "G79",
      "Piensa en un día que salió mal. *Escribe* tres cosas que habrías hecho diferente.",
      BAD_DAY,
      `^${times(3, COND_PERF)}${NO_SI_HABRIA}${NO_SI_COND}${notCopy(BAD_DAY)}${PARA}$`,
      "What counts: three things you would have done (*habría salido…*, or *hubiera*), and *si hubiera* if you use *si*.",
      { long: true },
    ),
    turn(
      "U57.L01.a11",
      "G79",
      "Tu amigo no fue a la fiesta. *Cuéntale* qué se perdió: *Si hubieras venido, habrías…*",
      PARTY,
      `^(?=.*${at(SI_PAST)})(?=.*${at(COND_PERF)})${NO_SI_HABRIA}${notCopy(PARTY)}${PARA}$`,
      "What counts: *si hubieras* + participle and *habrías* (or *hubieras*) + participle.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Platícame · Toño", es: "No pude ir a la fiesta de tu prima 😔 ¿Estuvo buena?" }] } },
    ),
    wrapup(
      "U57.L01.a12",
      ["*Si hubiera* + participle, *habría* (or *hubiera*) + participle: what didn't happen.", "Never *si habría*."],
      ["Next: mixed hypotheses (*si hubiera…, ahora sería…*)."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U57.L02

const MY_MIXED = "Si no hubiera aprendido español, no viviría en Mérida. Si fuera más paciente, no me habría enojado con mi hermano ayer.";
const HANA_MIXED = "Si no hubiera estudiado diseño, ahora trabajaría en un banco y estaría aburrida.";

const L02: Lesson = {
  id: "U57.L02",
  slug: "u57-l02",
  title: "Hipótesis mixtas",
  profile: "GR",
  minutes: "8–10",
  objective: "Link a past condition with a present result, and the other way round.",
  version: "1",
  after: ["U57.L01"],
  activities: [
    {
      id: "U57.L02.a01",
      kind: "explain",
      step: 2,
      title: "Cada parte en su tiempo",
      concepts: ["G79", "G76"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Si hubiera estudiado medicina, ahora sería doctora.", en: "past condition → result now" },
            { es: "Si no me hubiera mudado a Puebla, no te conocería.", en: "" },
            { es: "Si fuera más organizado, no habría perdido el vuelo.", en: "always true → result in the past" },
            { es: "Si hablara mejor inglés, me habrían dado el trabajo.", en: "" },
          ],
        },
        { kind: "text", text: "Cada parte va en el tiempo de lo que imaginas: si el resultado es **ahora**, condicional simple (*sería*); si el resultado es **pasado**, condicional compuesto (*habría perdido*)." },
        { kind: "note", text: "**In English:** *if I had studied medicine, I would be a doctor now* = *si hubiera estudiado medicina, ahora sería doctora*." },
      ],
    },
    pick("U57.L02.a02", "G79", "«Si hubiera estudiado medicina, ahora ___ doctora.»", ["sería", "habría sido"], 0, "The result is about now: *sería*.", {
      wrong: { 1: { feedback: "*Ahora*: the result is about now, *sería*.", tag: "hipotesis-mixta-tiempo" } },
    }),
    pick("U57.L02.a03", "G79", "«Si fuera más organizado, ayer no ___ el vuelo.»", ["habría perdido", "perdería"], 0, "The result is in the past: *habría perdido*."),
    write("U57.L02.a04", "G79", "*Completa*: «Si no me hubiera mudado, ahora ___ (vivir, yo) en Monterrey.»", ["viviría"], "Now: *viviría*.", { placeholder: "el verbo", wrong: [mixedTime("habría vivido", "viviría")] }),
    write("U57.L02.a05", "G79", "*Completa*: «Si hubiera ahorrado más, ahora ___ (tener, yo) un coche.»", ["tendría"], "Now: *tendría*.", { placeholder: "el verbo", wrong: [mixedTime("habría tenido", "tendría")] }),
    write("U57.L02.a06", "G79", "*Completa*: «Si hablara mejor inglés, la semana pasada me ___ (dar, ellos) el trabajo.»", ["habrían dado"], "In the past: *habrían dado*.", { placeholder: "los verbos", accepted: [hubieraOk("hubieran dado")] }),
    write("U57.L02.a07", "G79", "*Completa*: «Si no fuera tan tímido, en la fiesta del sábado ___ (hablar, yo) con ella.»", ["habría hablado"], "In the past: *habría hablado*.", { placeholder: "los verbos", accepted: [hubieraOk("hubiera hablado")] }),
    own(
      "U57.L02.a08",
      "G79",
      "*Escribe* dos hipótesis sobre tu vida; al menos una mixta (*Si hubiera…, ahora…* o *Si fuera…, habría…*).",
      MY_MIXED,
      `^(?=.*${MIXED})${times(2, `(${SI_PAST}|${SI_IRREAL})`)}${NO_SI_HABRIA}${NO_SI_COND}${notCopy(MY_MIXED)}${PARA}$`,
      "What counts: two hypotheses with *si*, one of them mixed (each half in its own time).",
      { long: true },
    ),
    turn(
      "U57.L02.a09",
      "G79",
      "Hana te pregunta. *Contesta* con una hipótesis mixta.",
      HANA_MIXED,
      `^(?=.*${at(COND)})${NO_SI_HABRIA}${NO_SI_COND}${notCopy(HANA_MIXED)}${PARA}$`,
      "What counts: how your life would be now, in the conditional (*ahora viviría, sería…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Hana", es: "¿Qué sería diferente en tu vida si no hubieras estudiado lo que estudiaste?" }] } },
    ),
    wrapup(
      "U57.L02.a10",
      ["Past condition → now: *si hubiera…, ahora sería*.", "Always → past: *si fuera…, habría…*"],
      ["Next: an interview about life decisions."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U57.L03

const INTERVIEW: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Voces de la tarde» · locutor", es: "Hoy nos acompaña Adriana Ruiz, chef de un pequeño restaurante en Guadalajara. Adriana, usted estudió contaduría, ¿no?" },
    { who: "Adriana Ruiz", es: "Sí, estudié tres años de contaduría. Pero a los veintiuno dejé la carrera y me metí a una escuela de cocina. Mis papás casi se mueren del susto." },
    { who: "«Voces de la tarde» · locutor", es: "¿Y qué habría pasado si no la hubiera dejado?" },
    { who: "Adriana Ruiz", es: "Pues seguramente tendría un trabajo estable en una oficina, con buen sueldo. Pero no sería feliz, de eso estoy segura. Si me hubiera quedado, nunca habría descubierto lo que me gusta." },
    { who: "«Voces de la tarde» · locutor", es: "¿Hay algo de lo que se arrepienta?" },
    { who: "Adriana Ruiz", es: "Solo de una cosa: pedí un préstamo muy grande para abrir el restaurante. Si hubiera empezado con algo más pequeño, como un puesto en el mercado, no habría tenido tantas deudas los primeros años. Fue muy duro." },
    { who: "«Voces de la tarde» · locutor", es: "¿Qué le diría a alguien que quiere cambiar de carrera?" },
    { who: "Adriana Ruiz", es: "Que se arriesgue, pero con calma. Vale la pena, pero hay que hacer cuentas. ¡Para algo estudié contaduría!" },
  ],
};
const QUESTION = "¿Qué habría hecho si el restaurante no hubiera funcionado?";

const L03: Lesson = {
  id: "U57.L03",
  slug: "u57-l03",
  title: "Arrepentimientos",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand an interview about life decisions: what happened, what she imagines, and what she regrets.",
  version: "1",
  after: ["U57.L02"],
  activities: [
    {
      id: "U57.L03.a01",
      kind: "explain",
      step: 1,
      title: "Lo que pasó y lo que imagina",
      concepts: ["G79"],
      blocks: [
        { kind: "text", text: "Lee la entrevista (el audio llega cuando esté revisado). Separa lo que **pasó** de lo que **imagina**: las hipótesis empiezan con *si* o llevan *habría, tendría, sería*." },
        {
          kind: "examples",
          items: [
            { es: "la carrera · estable", en: "degree course · stable" },
            { es: "el préstamo · las deudas", en: "loan · debts" },
            { es: "arriesgarse · valer la pena", en: "to take a risk · to be worth it" },
          ],
        },
        { kind: "note", text: "**In English:** answer in Spanish or English: what counts is understanding." },
      ],
    },
    pick("U57.L03.a02", "G79", "«Dejé la carrera de contaduría.»", ["pasó", "no pasó: es una hipótesis"], 0, "A preterite: it happened."),
    pick("U57.L03.a03", "G79", "«Tendría un trabajo estable en una oficina.»", ["no pasó: es una hipótesis", "pasó"], 0, "*Tendría*: she imagines it."),
    read("U57.L03.a04", "G79", "*Lee la entrevista y contesta*: ¿qué decisión tomó Adriana?", INTERVIEW, ["(dej|left|quit|cocina|cook|chef|carrera)"], "Dejó la carrera de contaduría y estudió cocina.", "*A los veintiuno dejé la carrera y me metí a una escuela de cocina.*"),
    read("U57.L03.a05", "G79", "*Contesta*: ¿qué habría pasado si no la hubiera dejado?", INTERVIEW, ["(estable|stable|oficina|office|sueldo|salary|feliz|happy)"], "Tendría un trabajo estable, pero no sería feliz.", "*Tendría un trabajo estable… Pero no sería feliz.*"),
    read("U57.L03.a06", "G79", "*Contesta*: ¿de qué se arrepiente?", INTERVIEW, ["(prestamo|loan|deuda|debt)"], "De haber pedido un préstamo tan grande.", "*Pedí un préstamo muy grande… no habría tenido tantas deudas.*"),
    read("U57.L03.a07", "G79", "*Contesta*: ¿qué consejo da?", INTERVIEW, ["(arriesg|risk|calma|calm|cuentas|numbers|math|money|plan)"], "Que se arriesguen, pero con calma y haciendo cuentas.", "*Que se arriesgue, pero con calma… hay que hacer cuentas.*"),
    own(
      "U57.L03.a08",
      "G79",
      "*Escribe* la pregunta que tú le harías a Adriana (con una hipótesis).",
      QUESTION,
      `^(?=.*\\?)(?=.*${at(`(${COND}|${COND_PERF}|${SI_PAST}|${SI_IRREAL})`)})${NO_SI_HABRIA}${NO_SI_COND}${notCopy(QUESTION)}${PARA}$`,
      "What counts: a question with a hypothesis (*¿qué habría hecho si…?, ¿qué haría si…?*).",
      { long: true },
    ),
    wrapup(
      "U57.L03.a09",
      ["You told apart what happened and what Adriana imagines.", "Her regret: *si hubiera empezado con algo más pequeño, no habría tenido tantas deudas*."],
      ["Next: your own reflection."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U57.L04

const REFLECTION =
  "Hace diez años tomé una decisión que cambió mi vida: dejé mi trabajo en un banco y me fui a vivir a Oaxaca. Antes de eso nunca había vivido fuera de la Ciudad de México. Mis amigos pensaban que estaba loco. Si me hubiera quedado en el banco, habría ganado más dinero y probablemente habría comprado un departamento. Pero también habría seguido trabajando doce horas al día. Si no me hubiera ido a Oaxaca, no conocería a mi esposa ni hablaría zapoteco, que aprendí con mis vecinos. Al principio fue difícil: no conseguí trabajo durante seis meses y gasté todos mis ahorros. Si hubiera planeado mejor, no habría sufrido tanto ese primer año. Hoy tengo una pequeña escuela de computación y soy feliz. Aprendí que los cambios grandes necesitan valor, pero también un plan.";

const L04: Lesson = {
  id: "U57.L04",
  slug: "u57-l04",
  title: "Lo que cambiaría",
  profile: "ES",
  minutes: "12–14",
  objective: "Write a personal reflection on a decision and its alternatives.",
  version: "1",
  after: ["U57.L03"],
  activities: [
    {
      id: "U57.L04.a01",
      kind: "explain",
      step: 4,
      title: "Una decisión",
      concepts: ["G79", "G76", "G78"],
      blocks: [
        { kind: "text", text: "Esqueleto: la decisión (pretérito, pluscuamperfecto), qué habría pasado si no (*si hubiera…, habría…*), cómo sería tu vida ahora (mixta) y qué aprendiste." },
        { kind: "note", text: `**In English:** your text is saved in your Journal. ${RUBRIC_NOTE}` },
      ],
    },
    read("U57.L04.a02", "G79", "*Vuelve a la entrevista*: ¿qué hipótesis usa Adriana para hablar de su vida **ahora**?", INTERVIEW, ["(tendria|seria|no seria|would have|would be)"], "*Tendría un trabajo estable…, no sería feliz.*", "Past condition, present result: *si no la hubiera dejado, tendría…*"),
    journal(
      "U57.L04.a03",
      "G79",
      "*Escribe* tu reflexión (150–220 palabras): al menos dos hipótesis irreales en pasado, una mixta, dos pretéritos y un pluscuamperfecto.",
      REFLECTION,
      `^(?=(\\S+\\s+){149})(?!(\\S+\\s+){240})${times(2, SI_PAST)}(?=.*${MIXED})${times(2, PRET)}(?=.*${at(PLUSC)})${NO_SI_HABRIA}${NO_SI_COND}${notCopy(REFLECTION)}${PARA}$`,
      "What counts: 150–220 words, two *si hubiera* hypotheses, one mixed, two preterites and one *había* + participle.",
      { placeholder: "Hace unos años…" },
    ),
    wrapup(
      "U57.L04.a04",
      ["Your reflection is in your Journal: the decision, what would have happened, and your life now.", "Try telling it out loud in two minutes: speaking is practice for now."],
      ["Next: the Unit 57 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U57.L05 — check

const FORUM: Block = {
  kind: "dialogue",
  lines: [
    { who: "Foro «Me arrepiento de…» · Lucía_88", es: "El año pasado cancelé un viaje a Chiapas con mis amigas porque tenía mucho trabajo. Al final el proyecto se canceló también y me quedé sin viaje y sin proyecto. Si hubiera ido, habría conocido Palenque. Ahora ellas tienen fotos increíbles y yo solo tengo correos." },
  ],
};
const ADVICE = "No te castigues: si hubieras sabido que el proyecto se iba a cancelar, habrías ido. Yo que tú, organizaría otro viaje este año.";

const L05: Lesson = {
  id: "U57.L05",
  slug: "u57-l05",
  title: "Comprobación de la Unidad 57",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can talk about an unreal past and mixed hypotheses.",
  version: "1",
  after: ["U57.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U57.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Un foro de arrepentimientos, frases mezcladas y un consejo para alguien que se arrepiente." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U57.L05.a02", "G79", "*Lee el foro y contesta*: ¿por qué canceló Lucía el viaje?", FORUM, ["(trabajo|work|proyecto|project)"], "Porque tenía mucho trabajo.", "*Cancelé un viaje… porque tenía mucho trabajo.*"),
    read("U57.L05.a03", "G79", "*Contesta*: ¿qué habría pasado si hubiera ido?", FORUM, ["(palenque|conoc|seen|visit|known)"], "Habría conocido Palenque.", "*Si hubiera ido, habría conocido Palenque.*"),
    read("U57.L05.a04", "G79", "*¿Por qué crees que* se arrepiente tanto?", FORUM, ["(cancel|nada|nothing|sin viaje|no trip|proyecto|project|fotos|photos)"], "Porque el proyecto también se canceló: se quedó sin viaje y sin proyecto.", "*Me quedé sin viaje y sin proyecto.*"),
    write("U57.L05.a05", "G79", "*Completa*: «Si ___ (estudiar, tú) más, habrías pasado el examen.»", ["hubieras estudiado"], "*Si hubieras estudiado*.", { placeholder: "los verbos", wrong: [siHabria("habrías estudiado", "hubieras estudiado"), pastSimple("estudiaras", "hubieras estudiado")] }),
    write("U57.L05.a06", "G79", "*Completa*: «Si hubiéramos comprado los boletos antes, ___ (pagar, nosotros) menos.»", ["habríamos pagado"], "*Habríamos pagado*.", { placeholder: "los verbos", accepted: [hubieraOk("hubiéramos pagado")] }),
    write("U57.L05.a07", "G79", "*Completa*: «Si hubiera aceptado ese trabajo, ahora ___ (vivir, yo) en Tijuana.»", ["viviría"], "Now: *viviría*.", { placeholder: "el verbo", wrong: [mixedTime("habría vivido", "viviría")] }),
    write("U57.L05.a08", "G79", "*Completa*: «Si ___ (tener, yo) coche, te llevaría.» (ahora)", ["tuviera"], "Unreal present: *si tuviera*.", { placeholder: "el verbo" }),
    write("U57.L05.a09", "G79", "*Completa*: «Si me ___ (decir, tú) la verdad ayer, no me habría enojado.»", ["hubieras dicho"], "*Si me hubieras dicho*.", { placeholder: "los verbos", wrong: [pastSimple("dijeras", "me hubieras dicho"), siHabria("habrías dicho", "me hubieras dicho")] }),
    write("U57.L05.a10", "G79", "*Completa*: «Si fuera más puntual, no ___ (perder, yo) el camión esta mañana.»", ["habría perdido"], "In the past: *habría perdido*.", { placeholder: "los verbos", accepted: [hubieraOk("hubiera perdido")] }),
    write("U57.L05.a11", "G79", "*Completa*: «Si llueve, ___ (cancelar, nosotros) el partido.» (es posible)", ["cancelamos", "vamos a cancelar"], "Real: *si llueve, cancelamos*.", { placeholder: "el verbo" }),
    write("U57.L05.a12", "G79", "*Completa*: «Si no ___ (conocer, yo) a Hana, no hablaría japonés.»", ["hubiera conocido"], "*Si no hubiera conocido*: past condition, present result.", { placeholder: "los verbos", wrong: [siHabria("habría conocido", "no hubiera conocido")] }),
    own(
      "U57.L05.a13",
      "G79",
      "*Contesta* a Lucía: una hipótesis en pasado y un consejo para ahora.",
      ADVICE,
      `^(?=.*${at(`(${SI_PAST}|${COND_PERF})`)})(?=.*${at(`(${COND}|yo que t[uú]|si yo fuera t[uú])`)})${NO_SI_HABRIA}${NO_SI_COND}${notCopy(ADVICE)}${PARA}$`,
      "What counts: a hypothesis about the past (*si hubieras…, habrías…*) and advice in the conditional.",
      { long: true, scene: FORUM },
    ),
    wrapup(
      "U57.L05.a14",
      ["Unit 57 check done: a regret, unreal and mixed hypotheses, and advice.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 58, *Habrá sido*: guessing about the past, and the B2.2 course check."],
    ),
  ],
};

export const UNIT_57: Unit = {
  id: "U57",
  slug: "u57",
  number: 57,
  level: "b2",
  course: "B2.2",
  title: "Si hubiera sabido",
  english: "If I had known",
  purpose:
    "Talk about past decisions and what would have happened otherwise: si hubiera sabido, habría venido; mixed hypotheses (si hubiera estudiado medicina, ahora sería doctora); an interview with a chef, and your own reflection.",
  note: "In Mexico si hubiera sabido, hubiera venido is the most frequent form and it's correct: it is always accepted. Never si habría. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
