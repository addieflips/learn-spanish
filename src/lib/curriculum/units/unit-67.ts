// Unit 67 — Concordancia de tiempos (Course C1.1, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §2, Unidad 67 (U67.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// G91, tense agreement across a long text: from a past reference point,
// before = había + participle, at the same time = imperfect, after =
// conditional or iba a; past wishes and fears in the past subjunctive. What is
// still true may stay in the present. *Temía que llegue*, frequent in Mexican
// conversation, is accepted with a note (CC1-16); the written model is
// *llegara*. U67.L03 is the first answer of up to 6,000 characters (CC1-7).
// Hana, the clinic, the university and the neighbourhood are invented.
import { build, notCopy, own, words, wrapup, write } from "./a1";
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { PARA, at, times } from "./a2";
import { distinctN } from "./b2";
import { CITE, FUT_PAST, NO_SAY_FUTURE, PLUPERF, REQUEST_PAST, RUBRIC_NOTE_C1, interpret, keeps } from "./c1";
import { IMP_SUBJ, PAST_SUBJ, PRON } from "./b2";
import { CLITICS } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_67_CONTENT_KEY = "sobremesa-lesson-content-u67";

const G91 = "G91";
const G81 = "G81";

/** Catalogue senses practised in this unit. */
const CARD = {
  advertir: "avanzado-verbos-avanzados-1-advertir",
  asegurar: "avanzado-verbos-avanzados-1-asegurar",
  reconocer: "medio-mas-verbos-3-reconocer",
  admitir: "extra-verbos-1-admitir",
  quejarse: "basico-verbos-comunes-3-quejarse",
  rogar: "medio-mas-verbos-3-rogar",
  contestar: "verbos-accion-contestar",
  comentar: "v-comentar",
  temer: "medio-mas-verbos-3-temer",
  esperar: "basico-verbos-comunes-1-esperar",
  suponer: "medio-mas-verbos-3-suponer",
  maestria: "avanzado-educacion-maestria",
  tesis: "avanzado-educacion-tesis",
  director: "v-director-de-tesis",
  posgrado: "v-posgrado",
  seminario: "v-seminario",
  bibliografia: "v-bibliografia",
};

// ---------------------------------------------------------------------------
// Feedback

const presSubj = (answer: string, feedback: string) => ({ answer, feedback, tag: "correlacion-presente-subj" });
const future = (answer: string, feedback: string) => ({ answer, feedback, tag: "correlacion-futuro" });
const plup = (answer: string, feedback: string) => ({ answer, feedback, tag: "pluscuamperfecto-omitido" });
const citeMood = (answer: string, feedback: string) => ({ answer, feedback, tag: "cita-modo" });

/** A wish or fear in the past + past subjunctive (*temía que llegara, esperaba que hubiera…*). */
const PAST_WISH = `(${PAST_SUBJ}|(tem[ií]a|tem[ií]an|tem[ií]amos|tem[ií]|temi[oó]|tenía miedo de|ten[ií]a miedo de) que ${PRON}${CLITICS}${IMP_SUBJ}|${REQUEST_PAST})`;

// ---------------------------------------------------------------------------
// U67.L01 — Correlación completa

const PRESENT_NOTE =
  "Llego a la oficina y veo que Hana ya se fue. En su escritorio hay una nota: dice que vuelve a las diez y que no me preocupe. Temo que la junta empiece sin ella.";
const PRESENT_NOTE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "En presente", es: PRESENT_NOTE }] };
const PAST_NOTE =
  "Llegué a la oficina y vi que Hana ya se había ido. En su escritorio había una nota: decía que volvería a las diez y que no me preocupara. Temía que la junta empezara sin ella.";
const WAITED_MODEL =
  "El año pasado esperaba que mi hermano viniera a mi graduación. Me había prometido que llegaría el viernes en la noche y yo le había guardado un lugar en la primera fila. El viernes me llamó: me dijo que el vuelo se había cancelado y que no iba a llegar a tiempo. Me puse muy triste, aunque entendí que no era su culpa. Al final vimos la ceremonia juntos por videollamada.";

const L01: Lesson = {
  id: "U67.L01",
  slug: "u67-l01",
  title: "Correlación completa",
  profile: "GR",
  minutes: "12–14",
  objective: "Choose the tense of each clause from a reference point in the past.",
  version: "1",
  after: ["U66.L05"],
  activities: [
    {
      id: "U67.L01.a01",
      kind: "explain",
      step: 2,
      title: "Un punto de referencia en el pasado",
      concepts: [G91, CARD.temer, CARD.esperar, CARD.suponer],
      blocks: [
        { kind: "text", text: "Elige **un punto de referencia** en el pasado (*aquella noche, cuando llegué*). Desde ahí: lo **anterior** va en pluscuamperfecto; lo **simultáneo**, en imperfecto; lo **posterior**, en condicional o *iba a*. Los deseos y miedos de entonces, en **imperfecto de subjuntivo**." },
        {
          kind: "examples",
          items: [
            { es: "Cuando llegué, Hana ya se había ido.", en: "before the reference point" },
            { es: "Estaba nublado y todos esperaban.", en: "at the same time" },
            { es: "Me dijo que volvería a las diez.", en: "after it (or: que iba a volver)" },
            { es: "Temía que la junta empezara sin ella.", en: "a fear back then" },
            { es: "Esperaba que alguien hubiera guardado las llaves.", en: "a hope about something earlier" },
            { es: "Nos dijeron que el museo abre los lunes.", en: "still true today: the present is fine" },
          ],
        },
        { kind: "note", text: "In English: move every verb one step back from the past reference point; what is still true may stay in the present. *Temía que llegue* is common in Mexican conversation when it's still open; in a written story, *llegara*." },
      ],
    },
    pick("U67.L01.a02", G91, "«Cuando llegué a la fiesta, Toño ya ___.»", ["se había ido", "se fue"], 0, "Before the reference point: *ya se había ido*.", { wrong: { 1: { feedback: "*Ya* and before you arrived: *se había ido*.", tag: "pluscuamperfecto-omitido" } } }),
    pick("U67.L01.a03", G91, "«Me dijo que volvería a las diez.» ¿Cuándo iba a volver?", ["Después de decirlo.", "Antes de decirlo."], 0, "The conditional: the future seen from the past."),
    write("U67.L01.a04", G91, "*Pásalo* al pasado: «Hana me dice que vendrá mañana.» → «Hana me dijo que ___ al día siguiente.»", ["vendría", "iba a venir"], "The future of the past: *vendría* (or *iba a venir*).", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [future("vendrá", "*Dijo* is past: the future moves back to *vendría*.")],
    }),
    write("U67.L01.a05", CARD.temer, "*Pásalo* al pasado: «Temo que llegue tarde.» → «Temía que ___ tarde.»", ["llegara", "llegase"], "A fear back then: *llegara*.", {
      activityType: "GU",
      placeholder: "el verbo",
      accepted: [presSubj("llegue", "Accepted: *temía que llegue* is common in Mexican conversation when it's still open. In a written story, the model is *llegara*.")],
    }),
    write("U67.L01.a06", G91, "*Completa*: «Cuando llegué a la fiesta, Toño ya ___ (irse).»", ["se había ido"], "Before: *se había ido*.", {
      long: true,
      placeholder: "el verbo",
      wrong: [plup("se fue", "He left before you arrived: *ya se había ido*."), plup("fue", "He left before you arrived: *ya se había ido*.")],
    }),
    write("U67.L01.a07", CARD.esperar, "*Completa* (antes de ese momento): «Esperaba que alguien ya ___ (guardar) las llaves.»", ["hubiera guardado", "hubiese guardado"], "A hope about something earlier: *hubiera guardado*.", {
      long: true,
      placeholder: "el verbo",
      accepted: [presSubj("haya guardado", "Accepted in conversation. In a written story, from a past reference point: *hubiera guardado*.")],
      wrong: [{ answer: "guardara", feedback: "With *ya*, it happened before: *hubiera guardado*." }],
    }),
    write("U67.L01.a08", G91, "*Completa* (sigue siendo así): «Nos dijeron que el museo ___ (abrir) los lunes.»", ["abre", "abría"], "Still true: *abre* (*abría* is fine too).", { placeholder: "el verbo" }),
    write("U67.L01.a09", CARD.advertir, "*Completa*: «La doctora me advirtió que el primer año ___ (ser) difícil.»", ["sería", "iba a ser"], "The future of the past: *sería*.", {
      long: true,
      placeholder: "el verbo",
      wrong: [future("será", "She warned you back then: *sería* (or *iba a ser*).")],
    }),
    write("U67.L01.a10", G91, "*Completa*: «Le pedí que no ___ (decir) nada hasta el lunes.»", ["dijera", "dijese"], "A request in the past: *dijera*.", {
      placeholder: "el verbo",
      accepted: [presSubj("diga", "Accepted in conversation if Monday is still ahead. In a written story: *dijera*.")],
    }),
    write("U67.L01.a11", CARD.suponer, "*Completa* (ellos): «Supuse que ya ___ (salir) porque las luces estaban apagadas.»", ["habían salido"], "Before you noticed: *habían salido*.", {
      long: true,
      placeholder: "el verbo",
      wrong: [plup("salieron", "They left before you noticed: *habían salido*.")],
    }),
    own(
      "U67.L01.a12",
      G91,
      "*Pasa* todo el párrafo al pasado (ayer).",
      PAST_NOTE,
      `^(?=.*${at("llegu[eé]")})(?=.*${at("vi")})(?=.*${at("se hab[ií]a ido")})(?=.*${at("hab[ií]a una nota")})(?=.*${at("(volver[ií]a|iba a volver|regresar[ií]a|iba a regresar)")})(?=.*${at("(preocupara|preocupase)")})(?=.*${at("(empezara|empezase|comenzara|comenzase)")})(?=.*${at("tem[ií]a")})${NO_SAY_FUTURE}${PARA}$`,
      "What counts: *se había ido* (before), *había* and *decía* (at the same time), *volvería* (after), *no me preocupara* and *temía que empezara* (a request and a fear back then).",
      { long: true, scene: PRESENT_NOTE_BLOCK, activityType: "TS", step: 5 },
    ),
    own(
      "U67.L01.a13",
      G91,
      "*Cuenta* (80–120 palabras) una vez que esperabas algo que no pasó.",
      WAITED_MODEL,
      `^${words(60)}(?!(\\S+\\s+){150})(?=.*${at(PLUPERF)})(?=.*${at(FUT_PAST)})(?=.*${at(PAST_WISH)})${NO_SAY_FUTURE}${notCopy(WAITED_MODEL)}${PARA}$`,
      "What counts: something before (*había…*), something after (*llegaría, iba a…*), a wish or fear back then in the past subjunctive (*esperaba que viniera*), and no future after *dijo que*.",
      { long: true },
    ),
    wrapup(
      "U67.L01.a14",
      ["From a past reference point: before = *había* + participle; at the same time = imperfect; after = conditional or *iba a*.", "Wishes and fears back then: *esperaba que viniera, temía que hubiera…* What's still true may stay in the present."],
      ["Next: telling a story that quotes what people said, asked and feared."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U67.L02 — Narrar y citar

const HANA_STORY =
  "Nunca voy a olvidar mi primera reunión con la doctora Salgado. Yo acababa de entrar a la maestría y estaba nerviosísima: me habían dicho que era la directora de tesis más exigente del posgrado. Llegué diez minutos antes, pero ella ya me estaba esperando con una taza de café. Primero me preguntó por qué había elegido ese tema. Le expliqué que mi abuela había trabajado treinta años en una fábrica de textiles en Puebla y que quería entender cómo había cambiado el trabajo de las mujeres. Ella me escuchó sin interrumpir y, al final, reconoció que el tema le parecía interesante. Después vino la parte difícil. Me advirtió que el primer año sería el más duro y me pidió que leyera tres libros antes de octubre. Me dio una bibliografía de dos páginas. Le pregunté si podía cambiar un poco el tema, porque temía que fuera demasiado amplio. Me contestó que lo pensaría y que lo hablaríamos en el seminario del jueves. Antes de irme, le confesé que tenía miedo de no estar a la altura. Ella se rio y me aseguró que todos sus estudiantes habían sentido lo mismo. «Lo importante», me dijo, «es que no dejes de escribir ni un solo día». Esa noche le escribí a mi mamá. Le conté que la doctora no era tan terrible como me habían dicho, aunque admití que la lista de libros me había asustado un poco. Mi mamá me rogó que no me desvelara leyendo. No le hice caso, claro: esa misma noche empecé el primer libro.";
const HANA_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Hana cuenta su primera reunión", es: HANA_STORY }] };
const DIALOGUE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Lucía", es: "Don Ernesto, el boiler no prende desde el martes." },
    { who: "Don Ernesto", es: "Ya sé, ya sé. Mañana viene el plomero." },
    { who: "Lucía", es: "¿A qué hora viene? Trabajo todo el día." },
    { who: "Don Ernesto", es: "Como a las diez. Déjele la llave a la vecina, por favor." },
    { who: "Lucía", es: "Está bien, pero es la tercera vez este mes." },
    { who: "Don Ernesto", es: "Tiene razón. Si no lo arregla, le compro uno nuevo." },
  ],
};
const DIALOGUE_MODEL =
  "Lucía se quejó con don Ernesto de que el boiler no prendía desde el martes. Él le aseguró que el plomero iría al día siguiente. Ella le preguntó a qué hora iría, porque trabajaba todo el día, y él le contestó que como a las diez y le pidió que le dejara la llave a la vecina. Lucía aceptó, pero le recordó que era la tercera vez ese mes. Don Ernesto reconoció que tenía razón y le prometió que, si el plomero no lo arreglaba, le compraría uno nuevo.";
const TALK_MODEL =
  "Hace dos años tuve una conversación muy importante con mi papá. Yo le comenté que quería dejar mi trabajo en el banco para estudiar cocina. Él se quedó callado un rato y después me preguntó si lo había pensado bien. Le aseguré que llevaba un año ahorrando y que ya había encontrado una escuela en Guadalajara. Me advirtió que los primeros años serían difíciles y que ganaría mucho menos. Yo reconocí que tenía miedo, pero le expliqué que no quería pasar otros diez años en una oficina. Al final me pidió que le prometiera una cosa: que terminaría la carrera aunque fuera difícil. Se lo prometí. Hoy trabajo en un restaurante y él viene a comer cada domingo.";

const L02: Lesson = {
  id: "U67.L02",
  slug: "u67-l02",
  title: "Narrar y citar",
  profile: "RI",
  minutes: "12–14",
  objective: "Tell a story that quotes what people said, asked, asked for or feared, with varied reporting verbs.",
  version: "1",
  after: ["U67.L01"],
  activities: [
    {
      id: "U67.L02.a01",
      kind: "explain",
      step: 2,
      title: "No todo es «dijo que»",
      concepts: [G81, CARD.comentar, CARD.asegurar, CARD.advertir, CARD.reconocer, CARD.admitir, CARD.quejarse, CARD.rogar, CARD.contestar, CARD.maestria, CARD.tesis, CARD.director, CARD.posgrado, CARD.seminario, CARD.bibliografia],
      blocks: [
        { kind: "text", text: "Un buen relato no repite *dijo que*. Usa *comentó, aseguró, me advirtió, me preguntó si, me rogó que, se quejó de que, reconoció que, admitió que, me contestó que*. **Cada verbo lleva su modo:** los que informan, indicativo; los que piden, subjuntivo." },
        {
          kind: "examples",
          items: [
            { es: "Me advirtió que el examen era difícil.", en: "warned: information (indicative)" },
            { es: "Me advirtió que tuviera cuidado.", en: "warned: advice (subjunctive)" },
            { es: "Me rogó que no me desvelara.", en: "begged: always a request" },
            { es: "Se quejó de que nadie la escuchaba.", en: "complained (that)" },
            { es: "Me preguntó si había elegido bien.", en: "asked whether" },
          ],
        },
        { kind: "text", text: "En la universidad: *la maestría, el posgrado, la tesis, la directora de tesis, el seminario, la bibliografía*." },
      ],
    },
    pick("U67.L02.a02", G81, "«Me advirtió que tuviera cuidado.»", ["Es un consejo o una petición.", "Es una información."], 0, "*Advertir* + subjunctive: advice."),
    pick("U67.L02.a03", G81, "«Me advirtió que el examen era difícil.»", ["Es una información.", "Es una petición."], 0, "*Advertir* + indicative: information."),
    interpret("U67.L02.a04", CARD.advertir, "*Lee el relato de Hana*. ¿Qué le advirtió la doctora Salgado y qué le pidió?", HANA_BLOCK, ["(primer|first year)", "(tres libros|three books|leer|read)"], "Le advirtió que el primer año sería el más duro y le pidió que leyera tres libros antes de octubre.", "*Me advirtió que el primer año sería el más duro y me pidió que leyera tres libros.*"),
    interpret("U67.L02.a05", CARD.contestar, "¿Qué le preguntó Hana a la doctora, y qué le contestó?", HANA_BLOCK, ["(cambiar|change)", "(pensaria|think|seminario|seminar|jueves|thursday)"], "Le preguntó si podía cambiar el tema; le contestó que lo pensaría y que lo hablarían en el seminario.", "*Le pregunté si podía cambiar el tema; me contestó que lo pensaría.*"),
    interpret("U67.L02.a06", CARD.temer, "¿Qué temía Hana antes de irse, y cómo la tranquilizó la doctora?", HANA_BLOCK, ["(miedo|altura|afraid|not good enough|no (ser|estar)|capaz)", "(todos|everyone|all|mismo|same)"], "Tenía miedo de no estar a la altura; la doctora le aseguró que todos sus estudiantes habían sentido lo mismo.", "*Me aseguró que todos sus estudiantes habían sentido lo mismo.*"),
    interpret("U67.L02.a07", CARD.tesis, "¿Por qué eligió Hana ese tema de tesis?", HANA_BLOCK, ["(abuela|grandmother)"], "Porque su abuela había trabajado treinta años en una fábrica de textiles y quería entender cómo había cambiado el trabajo de las mujeres.", "*Mi abuela había trabajado treinta años en una fábrica.*"),
    write("U67.L02.a08", CARD.rogar, "*Completa*: «Mi mamá me rogó que no ___ (desvelarse, yo) leyendo.»", ["me desvelara", "me desvelase"], "*Rogar* is always a request: *me desvelara*.", {
      long: true,
      placeholder: "el verbo",
      wrong: [citeMood("me desvelaba", "*Rogar* asks for something: *que no me desvelara*.")],
      accepted: [presSubj("me desvele", "Accepted in conversation. In a written story: *me desvelara*.")],
    }),
    write("U67.L02.a09", CARD.director, "*Completa*: «Mi ___ de tesis revisa cada capítulo.» (ella)", ["directora"], "*La directora de tesis*.", { placeholder: "la palabra" }),
    own(
      "U67.L02.a10",
      G81,
      "*Convierte* el diálogo en un relato en pasado, con **cinco** verbos de cita distintos (no solo *dijo que*).",
      DIALOGUE_MODEL,
      `^${words(45)}${keeps("boiler", "martes", "(diez|10)", "llave", "vecina", "tercera", "nuevo")}${distinctN(5, CITE)}(?=.*${at(REQUEST_PAST)})(?=.*${at(FUT_PAST)})${NO_SAY_FUTURE}${notCopy(DIALOGUE_MODEL)}${PARA}$`,
      "What counts: the facts (Tuesday, ten o'clock, the key with the neighbour, the third time, a new one), five different reporting verbs, the request in the past subjunctive (*le pidió que dejara*) and the future of the past (*iría, compraría*).",
      { long: true, scene: DIALOGUE, activityType: "TS", step: 5 },
    ),
    own(
      "U67.L02.a11",
      G81,
      "*Cuenta* (120–180 palabras) una conversación importante que tuviste, con **cuatro** verbos de cita distintos.",
      TALK_MODEL,
      `^${words(100)}(?!(\\S+\\s+){210})${distinctN(4, CITE)}${NO_SAY_FUTURE}${notCopy(TALK_MODEL)}${PARA}$`,
      "What counts: 120–180 words, four different reporting verbs, and no future after a reporting verb in the past.",
      { long: true },
    ),
    wrapup(
      "U67.L02.a12",
      ["Reporting verbs: *comentar, asegurar, advertir, preguntar si, rogar, quejarse de que, reconocer, admitir, contestar*.", "Information → indicative; a request → subjunctive."],
      ["Next: a long story with every tense."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U67.L03 — Un relato largo

const SKELETON = [
  "Situación y fondo (imperfecto)",
  "Lo que había pasado antes (pluscuamperfecto)",
  "Los hechos (pretérito)",
  "Lo que alguien dijo, pidió o temía (cita)",
  "Lo que iba a pasar después (condicional o iba a)",
  "Cierre desde hoy",
];
const STORY_MODEL = `${HANA_STORY} Hoy, tres años después, la tesis está casi terminada. La doctora Salgado sigue pidiéndome que escriba todos los días, y yo sigo haciéndole caso, aunque a veces me cueste.`;

const L03: Lesson = {
  id: "U67.L03",
  slug: "u67-l03",
  title: "Un relato largo",
  profile: "ES",
  minutes: "20–25",
  objective: "Write a 400–600-word story with every past tense and quoted speech.",
  version: "1",
  after: ["U67.L02"],
  activities: [
    {
      id: "U67.L03.a01",
      kind: "explain",
      step: 2,
      title: "El esqueleto de un relato",
      concepts: [G91, G81],
      blocks: [
        { kind: "text", text: "Seis pasos: **1)** la situación y el fondo (imperfecto); **2)** lo que había pasado antes (pluscuamperfecto); **3)** los hechos (pretérito); **4)** lo que alguien dijo, pidió o temía (cita con correlación); **5)** lo que iba a pasar o pasaría después; **6)** un cierre o una reflexión desde hoy." },
        { kind: "text", text: "**Rúbrica E (narración):** 400–600 palabras; al menos tres pluscuamperfectos, dos futuros del pasado (*llegaría, iba a…*), dos imperfectos de subjuntivo en citas o deseos (*me pidió que leyera*) y tres verbos de cita distintos; sin futuro después de *dijo que*. Esta respuesta puede tener hasta 6,000 caracteres." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    build("U67.L03.a02", G91, "*Ordena* los seis pasos del relato.", SKELETON, "Background, before, events, what people said, what came next, today."),
    own(
      "U67.L03.a03",
      G91,
      "*Escribe* un relato de 400–600 palabras: algo que te pasó y que cambió algo en tu vida. Sigue el esqueleto.",
      STORY_MODEL,
      `^${words(400)}(?!(\\S+\\s+){620})${times(3, PLUPERF)}${times(2, FUT_PAST)}(?=(.*?${at(PAST_WISH)}){2})${distinctN(3, CITE)}${NO_SAY_FUTURE}${notCopy(STORY_MODEL, HANA_STORY)}${PARA}$`,
      "Rubric E, points checked now: 400–600 words, three past perfects, two futures of the past, two past subjunctives in quotes or wishes, three different reporting verbs, no future after *dijo que*. Overall judgement (interest, coherence, naturalness) is «pendiente de revisión».",
      { long: true, maxChars: 6000, activityType: "OP", placeholder: "tu relato" },
    ),
    wrapup(
      "U67.L03.a04",
      ["A long story keeps its reference point: before, at the same time, after.", "Quotes with varied verbs, each with its mood."],
      ["Next: the Unit 67 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U67.L04 — Comprobación de la Unidad 67

const BLACKOUT_PRESENT =
  "Se va la luz en toda la colonia. Mi vecina toca la puerta: dice que el transformador explotó y que la luz no regresa hasta mañana. Le pido que me preste una vela. Temo que la comida del refri se eche a perder.";
const BLACKOUT_BLOCK: Block = { kind: "dialogue", lines: [{ who: "En presente", es: BLACKOUT_PRESENT }] };
const BLACKOUT_PAST =
  "Se fue la luz en toda la colonia. Mi vecina tocó la puerta: dijo que el transformador había explotado y que la luz no regresaría hasta el día siguiente. Le pedí que me prestara una vela. Temía que la comida del refri se echara a perder.";
const INTERVIEW: Block = {
  kind: "dialogue",
  lines: [
    { who: "Licenciada Ruiz", es: "¿Por qué dejó su trabajo anterior?" },
    { who: "Daniel", es: "Porque la empresa cerró la oficina de Guadalajara." },
    { who: "Licenciada Ruiz", es: "El puesto exige viajar dos semanas al mes. Piénselo bien." },
    { who: "Daniel", es: "No hay problema. Además, ya trabajé con clientes en Monterrey." },
    { who: "Licenciada Ruiz", es: "Muy bien. Le llamaremos el viernes." },
  ],
};
const INTERVIEW_MODEL =
  "La licenciada Ruiz le preguntó a Daniel por qué había dejado su trabajo anterior. Él le explicó que la empresa había cerrado la oficina de Guadalajara. Ella le advirtió que el puesto exigía viajar dos semanas al mes y le pidió que lo pensara bien. Daniel le aseguró que no había problema y comentó que ya había trabajado con clientes en Monterrey. Al final, ella le prometió que lo llamarían el viernes.";

const L04: Lesson = {
  id: "U67.L04",
  slug: "u67-l04",
  title: "Comprobación de la Unidad 67",
  profile: "CP",
  minutes: "14–16",
  objective: "Show, on your own and in new situations, that you keep the tenses in line and quote what people said.",
  version: "1",
  after: ["U67.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U67.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [{ kind: "text", text: "Sin ayudas. Primero, un párrafo para pasar al pasado; después, diez huecos; al final, una entrevista para contar. Nada se bloquea: si algo sale «Todavía no», vuelve en tus repasos." }],
    },
    own(
      "U67.L04.a02",
      G91,
      "*Pasa* el párrafo al pasado (anoche).",
      BLACKOUT_PAST,
      `^(?=.*${at("se fue")})(?=.*${at("(toc[oó])")})(?=.*${at("hab[ií]a explotado")})(?=.*${at("(regresar[ií]a|iba a regresar|volver[ií]a|iba a volver)")})(?=.*${at("(prestara|prestase)")})(?=.*${at("tem[ií]a")})(?=.*${at("(echara|echase)")})${NO_SAY_FUTURE}${PARA}$`,
      "What counts: *había explotado* (before), *regresaría* (after), *que me prestara* and *temía que se echara a perder* (a request and a fear back then).",
      { long: true, scene: BLACKOUT_BLOCK, activityType: "TS", step: 5 },
    ),
    write("U67.L04.a03", G91, "*Completa*: «Cuando llegamos a la estación, el tren ya ___ (salir).»", ["había salido"], "Before: *había salido*.", { long: true, placeholder: "el verbo", wrong: [plup("salió", "It left before you arrived: *había salido*.")] }),
    write("U67.L04.a04", G91, "*Completa*: «Me prometió que me ___ (llamar) en la noche.»", ["llamaría", "iba a llamar"], "*Llamaría*.", { long: true, placeholder: "el verbo", wrong: [future("llamará", "*Prometió* is past: *llamaría*.")] }),
    write("U67.L04.a05", CARD.temer, "*Completa*: «Temíamos que el río ___ (crecer) con la lluvia.»", ["creciera", "creciese"], "*Creciera*.", { placeholder: "el verbo", accepted: [presSubj("crezca", "Accepted in conversation. In a written story: *creciera*.")] }),
    write("U67.L04.a06", CARD.esperar, "*Completa* (antes de ese momento): «Esperaba que ya ___ (terminar, ellos) la obra.»", ["hubieran terminado", "hubiesen terminado"], "*Hubieran terminado*.", { long: true, placeholder: "el verbo", accepted: [presSubj("hayan terminado", "Accepted in conversation. In a written story: *hubieran terminado*.")] }),
    write("U67.L04.a07", CARD.quejarse, "*Completa*: «Los vecinos se quejaron de que nadie les ___ (avisar) del corte de agua.»", ["había avisado", "avisó"], "*Había avisado* (or *avisó*).", { long: true, placeholder: "el verbo" }),
    write("U67.L04.a08", CARD.advertir, "*Completa* (consejo; yo): «El doctor me advirtió que no ___ (cargar) cosas pesadas.»", ["cargara", "cargase"], "Advice: *cargara*.", { placeholder: "el verbo", wrong: [citeMood("cargaba", "Here *advertir* gives advice: *que no cargara*.")], accepted: [presSubj("cargue", "Accepted in conversation. In a written story: *cargara*.")] }),
    write("U67.L04.a09", CARD.reconocer, "*Completa*: «Reconoció que ___ (equivocarse, él) con las cifras.»", ["se había equivocado", "se equivocó"], "*Se había equivocado*.", { long: true, placeholder: "el verbo" }),
    write("U67.L04.a10", G91, "*Completa* (sigue siendo así): «La guía nos explicó que la catedral ___ (tener) dos torres.»", ["tiene", "tenía"], "Still true: *tiene* (*tenía* is fine too).", { placeholder: "el verbo" }),
    write("U67.L04.a11", CARD.suponer, "*Completa*: «Supuse que el examen ___ (ser) fácil, pero no lo fue.»", ["sería", "iba a ser"], "*Sería*.", { long: true, placeholder: "el verbo", wrong: [future("será", "*Supuse* is past: *sería*.")] }),
    write("U67.L04.a12", CARD.rogar, "*Completa* (nosotros): «La maestra nos rogó que ___ (llegar) puntuales.»", ["llegáramos", "llegásemos"], "*Llegáramos*.", { placeholder: "el verbo", wrong: [citeMood("llegábamos", "*Rogar* asks: *llegáramos*.")], accepted: [presSubj("lleguemos", "Accepted in conversation. In a written story: *llegáramos*.")] }),
    own(
      "U67.L04.a13",
      G81,
      "*Cuenta* la entrevista de trabajo de Daniel como relato en pasado, con **cuatro** verbos de cita distintos.",
      INTERVIEW_MODEL,
      `^${words(40)}${keeps("guadalajara", "(dos semanas|quince dias)", "monterrey", "viernes")}${distinctN(4, CITE)}(?=.*${at(PLUPERF)})(?=.*${at(FUT_PAST)})${NO_SAY_FUTURE}${notCopy(INTERVIEW_MODEL)}${PARA}$`,
      "What counts: the facts (Guadalajara, two weeks a month, Monterrey, Friday), four different reporting verbs, a past perfect (*había cerrado*) and a future of the past (*llamarían*).",
      { long: true, scene: INTERVIEW },
    ),
    wrapup(
      "U67.L04.a14",
      ["Unit 67 check done: a paragraph moved to the past, ten forms, and an interview told as a story.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 68, *Decirlo con otras palabras*."],
    ),
  ],
};

export const UNIT_67: Unit = {
  id: "U67",
  slug: "u67",
  number: 67,
  level: "c1",
  course: "C1.1",
  title: "Concordancia de tiempos",
  english: "Tense agreement in a long text",
  purpose:
    "Keep the tenses in line across a whole story: what had happened before, what was going on, what would happen next, and what people said, asked for or feared, quoted with varied verbs.",
  note: "Hana, the clinic, the university and the neighbourhood are invented. Temía que llegue is accepted in conversation; the written model is llegara. Speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
