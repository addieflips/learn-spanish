// Unit 76 — Exponer (Course C1.3, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §4, Unidad 76 (U76.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Presenting to a group: the signals a listener needs, prosody marked on a
// script, a 500–700 word script with answers to questions, and the unit
// check. Until the voice check is validated (M6), the talk is prepared and
// assessed in writing and practised aloud as practice only; F37 stays
// «práctica». Hana's thesis and the seminar are invented. Quedo a sus
// órdenes is a frequent Mexican courtesy formula [V].
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { noCopyFrom } from "./b2";
import { CLEFT, LONG_TEXT, REFUTE, RUBRIC_NOTE_C1, interpret } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_76_CONTENT_KEY = "sobremesa-lesson-content-u76";

const G85 = "G85";
const F37 = "F37";

/** Catalogue senses practised in this unit. */
const CARD = {
  exposicion: "v-exposicion-oral",
  seminario: "v-seminario",
  avances: "v-los-avances",
  diapositiva: "v-la-diapositiva",
  publico: "v-el-publico",
  ronda: "v-la-ronda-de-preguntas",
  hipotesis: "avanzado-ideas-y-pensamiento-hipotesis",
  hallazgo: "avanzado-ciencia-y-salud-hallazgo",
  hoyLes: "v-hoy-les-voy-a-hablar-de",
  pasoAhora: "v-paso-ahora-a",
  estoMeLleva: "v-esto-me-lleva-a",
  loQueQuiero: "v-lo-que-quiero-que-se-lleven-es",
  paraTerminar: "v-para-terminar",
  agradezco: "v-les-agradezco-su-atencion",
  buenaPregunta: "v-es-una-muy-buena-pregunta",
  seLoHago: "v-se-lo-hago-llegar",
  siEntiendo: "v-si-entiendo-bien",
  quedoASus: "medio-en-el-trabajo-quedo-a-sus-ordenes",
  enfasis: "v-el-enfasis",
  tono: "extra-ideas-y-conceptos-3-tono",
  guion: "avanzado-arte-y-entretenimiento-guion",
};

const SPEAKING_NOTE = "Say it aloud too, slowly, with the pauses: speaking is practice for now (M6), and it will count once the voice check is ready.";
/** Opening a talk: greeting the audience. */
const GREETING = "(buen[oa]s (d[ií]as|tardes|noches)|hola a todos|hola a todas|muy buenas|estimad[oa]s)";
/** Announcing the topic. */
const TOPIC = "(les voy a hablar|voy a hablar|les voy a presentar|les quiero (hablar|presentar|platicar)|vengo a (hablar|presentar)|el tema de hoy|mi (exposici[oó]n|presentaci[oó]n|charla) (es|trata|tiene)|hoy les (hablo|presento|quiero))";
/** Announcing the parts. */
const PARTS = "(dos partes|tres partes|cuatro partes|dos puntos|tres puntos|cuatro puntos|en primer lugar|primero (voy|les|vamos|veremos)|empiezo por|empezar[eé] (por|con))";
/** Moving between parts. */
const TRANSITION =
  "(paso ahora a|paso al|paso a|pasemos a|pasemos ahora|vamos ahora a|esto me lleva a|en segundo lugar|en tercer lugar|ahora (les )?(quiero|voy a) (hablar|pasar|mostrar)|el (segundo|tercer|siguiente|[uú]ltimo) punto|ahora bien|por [uú]ltimo)";
/** Stressing the main message. */
const EMPHASIS = `(${CLEFT}|${at("(lo que quiero que (se lleven|recuerden|se queden)|lo m[aá]s importante es|quiero subrayar|quiero destacar|quiero insistir en|si se llevan una (sola )?idea|lo que (les )?pido es)")})`;
/** Closing the talk. */
const CLOSING = "(para terminar|para cerrar|para concluir|en resumen|en conclusi[oó]n|en s[ií]ntesis|antes de terminar)";
const THANKS = "(les agradezco|muchas gracias|gracias por su atenci[oó]n|gracias por escuchar|agradezco su atenci[oó]n)";
/** Saying you don't have the data, and offering to send it. */
const NO_DATA = "(no tengo (aqu[ií] )?(el dato|la cifra|ese dato|esa cifra|el n[uú]mero|los n[uú]meros|la informaci[oó]n|el porcentaje)|no lo s[eé] con (exactitud|precisi[oó]n)|no sabr[ií]a decirle|no s[eé] (la cifra|el dato|exactamente)|no tengo ese n[uú]mero|no lo tengo (aqu[ií]|a la mano)|se lo hago llegar|se la hago llegar|se los hago llegar|lo reviso y|lo consulto y|le escribo con|lo verifico)";
/** An invented figure: digits, or numbers in words with an amount. */
const NO_FIGURE = `(?!.*\\d)(?!.*${at("(mil|millones|por ciento|porciento|la mitad|el doble|cien|veinte|treinta|cuarenta|cincuenta)")})`;
const invented = (answer: string) => ({ answer, feedback: "That figure isn't in your data: say you don't have it and offer to send it (*no tengo el dato aquí, pero se lo hago llegar*).", tag: "dato-inventado" });

// ---------------------------------------------------------------------------
// U76.L01 — Estructura de una exposición

const H1 =
  "Buenas tardes a todos. Gracias, doctora Salgado, por la invitación. Hoy les voy a hablar de los avances de mi tesis: «Movilidad a pie en el centro de Puebla». Mi exposición tiene tres partes. Primero, les voy a contar qué pregunta me hice y cómo la estudié. Después, les voy a mostrar lo que encontré. Y al final, les voy a proponer algunas ideas para seguir.";
const H2 =
  "Empiezo por la pregunta. Todos sabemos que el centro de Puebla es precioso, pero también sabemos que caminar por él no siempre es fácil. Mi pregunta fue muy sencilla: ¿qué hace que la gente decida caminar o no caminar en el centro? Mi hipótesis era que la distancia importaba menos de lo que creemos, y que lo que más pesaba era la calidad de las banquetas. Para comprobarlo, durante cuatro meses observé seis calles a distintas horas y entrevisté a ochenta personas: vendedores, estudiantes, turistas y vecinos.";
const H3 =
  "Paso ahora a los resultados. El primer hallazgo me sorprendió: casi nadie mencionó la distancia. Cuando le preguntaba a la gente por qué había tomado un taxi para recorrer tres cuadras, la respuesta casi siempre era la misma: «es que las banquetas están imposibles». Esto me lleva al segundo hallazgo. En las dos calles donde la banqueta es ancha y no hay obstáculos, el número de peatones era tres veces mayor que en las calles vecinas, aunque las tiendas fueran las mismas. En la siguiente diapositiva pueden ver el mapa: las calles en verde son las que la gente prefiere.";
const H4 =
  "El tercer hallazgo tiene que ver con las personas mayores. De las ochenta entrevistas, las más duras fueron las de señoras y señores de más de setenta años. Muchos me dijeron que ya no van al centro, no porque no quieran, sino porque tienen miedo de caerse. Es aquí donde la movilidad a pie deja de ser un tema de urbanismo y se convierte en un tema de derechos.";
const H5 =
  "Para terminar, quiero volver a la pregunta del principio. ¿Por qué la gente no camina en el centro? No es por flojera, ni por la distancia. Es porque las banquetas no están hechas para caminar. Lo que quiero que se lleven es esto: si mejoramos las banquetas, la gente va a caminar. En los próximos meses voy a comparar estos datos con los de Oaxaca y Querétaro, para ver si el patrón se repite. Les agradezco mucho su atención. Quedo a sus órdenes para la ronda de preguntas.";
const HANA = [H1, H2, H3, H4, H5].join(" ");
const HANA_BLOCK: Block = {
  kind: "dialogue",
  lines: [
    { who: "Hana · seminario de la doctora Salgado · guion (1/5)", es: H1 },
    { who: "(2/5)", es: H2 },
    { who: "(3/5)", es: H3 },
    { who: "(4/5)", es: H4 },
    { who: "(5/5)", es: H5 },
  ],
};
const OPENING_MODEL =
  "Buenas tardes a todos. Hoy les voy a hablar de cómo organizamos el trabajo desde casa en mi equipo. Mi presentación tiene tres partes: primero, cómo empezamos; después, qué problemas tuvimos; y al final, qué aprendimos.";
const opening = (model: string) =>
  `^${words(20)}(?!(\\S+\\s+){120})(?=.*${at(GREETING)})(?=.*${at(TOPIC)})(?=.*${at(PARTS)})${notCopy(model)}${PARA}$`;

const L01: Lesson = {
  id: "U76.L01",
  slug: "u76-l01",
  title: "Estructura de una exposición",
  profile: "CO",
  minutes: "12–14",
  objective: "Recognise the parts and the signals of a talk.",
  version: "1",
  after: ["U75.L06"],
  activities: [
    {
      id: "U76.L01.a01",
      kind: "explain",
      step: 1,
      title: "Un texto para el oído",
      concepts: [G85, CARD.exposicion, CARD.seminario, CARD.avances, CARD.diapositiva, CARD.publico, CARD.ronda, CARD.hipotesis, CARD.hallazgo, CARD.quedoASus],
      blocks: [
        { kind: "text", text: "Un texto para el oído repite más que uno escrito: **anuncia** lo que va a decir, **lo dice** y **lo resume**. El público no puede volver atrás, así que necesita señales." },
        {
          kind: "examples",
          items: [
            { es: "Buenas tardes. Hoy les voy a hablar de… Mi exposición tiene tres partes.", en: "opening: topic and parts" },
            { es: "Paso ahora a… · Esto me lleva al segundo punto.", en: "transition" },
            { es: "Lo que quiero que se lleven es…", en: "emphasis: the key message" },
            { es: "Para terminar… Les agradezco su atención. Quedo a sus órdenes para preguntas.", en: "closing" },
          ],
        },
        { kind: "text", text: "Lee el guion de Hana: presenta los avances de su tesis en el seminario de la doctora Salgado. (Cuando haya audio, lo vas a escuchar; por ahora, se lee.)" },
        { kind: "note", text: "**In English:** *quedo a sus órdenes* (I'm at your service) is a frequent courtesy formula in Mexico to close a talk or an email [V]. *El hallazgo* = finding; *los avances* = progress; *la ronda de preguntas* = Q&A." },
      ],
    },
    pick("U76.L01.a02", CARD.pasoAhora, "«Paso ahora a los resultados.» ¿Qué señal es?", ["Una transición", "El cierre"], 0, "It moves to the next part.", { scene: HANA_BLOCK }),
    pick("U76.L01.a03", CARD.loQueQuiero, "«Lo que quiero que se lleven es esto…» ¿Qué señal es?", ["El énfasis: el mensaje central", "Una transición"], 0, "It marks the one idea she wants you to remember.", { scene: HANA_BLOCK }),
    pick("U76.L01.a04", CARD.paraTerminar, "«Para terminar, quiero volver a la pregunta del principio.» ¿Qué señal es?", ["El cierre", "Una transición al siguiente punto"], 0, "*Para terminar* announces the end, not another part.", { scene: HANA_BLOCK, wrong: { 1: { feedback: "*Para terminar* closes the talk; a transition opens another part (*paso ahora a…*).", tag: "transicion-cierre" } } }),
    interpret("U76.L01.a05", CARD.exposicion, "¿Cuántas partes anuncia Hana y cuáles son?", HANA_BLOCK, ["(tres|3|three)", "(pregunta|question|resultad|result|encontr|found|hallazgo|finding|propuest|propon|ideas|seguir|next)"], "Tres: la pregunta y cómo la estudió, lo que encontró, y algunas ideas para seguir.", "Three: the question and method, the findings, ideas for what comes next."),
    interpret("U76.L01.a06", CARD.hallazgo, "¿Cuál es su hallazgo principal?", HANA_BLOCK, ["(banqueta|sidewalk|pavement)", "(no la distancia|not (the )?distance|mal estado|estado de las|condition|distancia (importa|pesa) menos|calidad|quality|imposibles|obst[aá]culo|anch|wide)"], "Que la gente no deja de caminar por la distancia, sino por el mal estado de las banquetas.", "People don't avoid walking because of distance but because of the sidewalks."),
    interpret("U76.L01.a07", CARD.loQueQuiero, "¿Qué quiere que recuerde el público?", HANA_BLOCK, ["(banqueta|sidewalk|pavement)", "(camin|walk)"], "Que si se mejoran las banquetas, la gente va a caminar.", "Better sidewalks, more walking."),
    own(
      "U76.L01.a08",
      CARD.hoyLes,
      "*Escribe* la apertura de una exposición sobre tu trabajo o tus estudios (20–100 palabras): saluda, anuncia el tema y las partes.",
      OPENING_MODEL,
      opening(OPENING_MODEL),
      "What counts: 20–100 words, a greeting, the topic (*hoy les voy a hablar de…*) and the parts (*tiene tres partes; en primer lugar…*), in your own words.",
      { long: true, wrong: [{ answer: "Buenas tardes a todos. Hoy les voy a hablar de cómo organizamos el trabajo desde casa en mi equipo, que es un tema que me interesa mucho y que creo que les va a gustar bastante.", feedback: "Topic, yes; but the listener needs the map: *mi presentación tiene tres partes: primero…*", tag: "partes-sin-anunciar" }] },
    ),
    wrapup(
      "U76.L01.a09",
      ["A talk announces, says and sums up: an opening with the parts, transitions, an emphasis, a closing with thanks.", "*Para terminar* closes; *paso ahora a* moves on."],
      ["Next: marking pauses and emphasis on a script."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U76.L02 — Prosodia del discurso

const PLAIN_CLOSE =
  "Para terminar, quiero volver a la pregunta del principio. ¿Por qué la gente no camina en el centro? No es por flojera. Es porque las banquetas no están hechas para caminar. Lo que quiero que se lleven es esto: si mejoramos las banquetas, la gente va a caminar.";
const MARKED_CLOSE =
  "Para terminar, / quiero volver a la pregunta del principio. // ¿Por qué la gente no camina en el centro? // No es por flojera. // Es porque las banquetas no están hechas para CAMINAR. // Lo que quiero que se lleven / es esto: / si mejoramos las banquetas, / la gente va a caminar.";
const PLAIN_RESULT = "El primer hallazgo me sorprendió. Casi nadie mencionó la distancia. Lo que importaba era la calidad de las banquetas.";
const MARKED_RESULT = "El primer hallazgo / me sorprendió. // Casi NADIE mencionó la distancia. // Lo que importaba / era la calidad de las banquetas.";
const MARKED_OWN = "Buenas tardes a todos. // Hoy les voy a hablar / de cómo trabajamos desde CASA. // Mi presentación tiene tres partes: / cómo empezamos, / qué problemas tuvimos / y qué aprendimos.";
/** One to three words in capitals for emphasis (four or more letters), not the whole text. */
const CAPS = "(^|[ /¿¡])[A-ZÁÉÍÓÚÑ]{4,}(?=[ /.,;:?!]|$)";
const EMPHASIS_MARKS = `(?=.*${CAPS})(?!(.*?${CAPS}){4})`;
/** A long pause after n sentence ends, and at least one short pause. */
const pauses = (n: number) => `(?=(.*?[.?!:] ?//){${n}})(?=.*[^/ ] ?/(?!/))`;
/** A word kept from the text, in lower case or in capitals (it may be the stressed one). */
const kept = (word: string) => `(?=.*(${word}|${word.toUpperCase()}))`;
const marked = (model: string, n: number, ...keys: string[]) =>
  `^${keys.map(kept).join("")}${pauses(n)}${EMPHASIS_MARKS}${notCopy(model)}[^<>{}]+$`;

const L02: Lesson = {
  id: "U76.L02",
  slug: "u76-l02",
  title: "Prosodia del discurso",
  profile: "SL",
  minutes: "10–12",
  objective: "Mark pauses and emphasis on a script and practise reading it aloud.",
  version: "1",
  after: ["U76.L01"],
  activities: [
    {
      id: "U76.L02.a01",
      kind: "explain",
      step: 2,
      title: "La pausa antes de lo importante",
      concepts: [F37, CARD.enfasis, CARD.tono, CARD.guion],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "/", en: "a short pause: after a marker, before a list, between items" },
            { es: "//", en: "a long pause: at the end of a sentence, before the key message" },
            { es: "MAYÚSCULAS", en: "the one word you stress in the sentence, not every word" },
            { es: "↘ / ↗", en: "the tone falls at the end of a statement; it rises in an open list" },
          ],
        },
        { kind: "text", text: "«La pausa antes de lo importante lo destaca más que el volumen.» Un guion marcado: *Lo que quiero que se lleven / es esto: // si mejoramos las banquetas, / la gente va a CAMINAR.*" },
        { kind: "note", text: `**In English:** the marking is checked in writing: long pauses at sentence ends, at least one short pause, and one to three words in capitals. ${SPEAKING_NOTE}` },
      ],
    },
    pick("U76.L02.a02", F37, "¿Dónde va la pausa larga (//)?", ["Al final de una oración y antes del mensaje central", "Después de cada palabra importante"], 0, "Long pauses separate ideas; too many and the talk breaks apart."),
    pick("U76.L02.a03", CARD.enfasis, "«Es porque las BANQUETAS NO ESTÁN HECHAS PARA CAMINAR.» ¿Qué pasa?", ["Demasiado énfasis: si todo se destaca, nada se destaca", "Está bien: es la idea central"], 0, "One stressed word per sentence: *…hechas para CAMINAR*.", { wrong: { 1: { feedback: "If everything is stressed, nothing is: one word.", tag: "enfasis-exceso" } } }),
    write("U76.L02.a04", F37, "*Marca* el párrafo: pausas largas (//) al final de cada oración, al menos una pausa breve (/) y una palabra en MAYÚSCULAS. «El primer hallazgo me sorprendió. Casi nadie mencionó la distancia. Lo que importaba era la calidad de las banquetas.»", [MARKED_RESULT], "*El primer hallazgo / me sorprendió. // Casi NADIE mencionó la distancia. // Lo que importaba / era la calidad de las banquetas.*", {
      long: true,
      keepPunctuation: true,
      caseSensitive: true,
      placeholder: "el párrafo marcado",
      activityType: "TS",
      pattern: marked(MARKED_RESULT, 2, "hallazgo", "distancia", "banquetas"),
      wrong: [{ answer: PLAIN_RESULT, feedback: "No marks yet: // at the end of each sentence, a / inside, one word in capitals.", tag: "lectura-de-corrido" }],
    }),
    write("U76.L02.a05", F37, `*Marca* el cierre de Hana: pausas largas (//) al final de cada oración, pausas breves (/) y una a tres palabras en MAYÚSCULAS. «${PLAIN_CLOSE}»`, [MARKED_CLOSE], "Long pauses after each sentence, short ones after *para terminar* and before *es esto*, and the stress on one word.", {
      long: true,
      keepPunctuation: true,
      caseSensitive: true,
      placeholder: "el cierre marcado",
      activityType: "TS",
      pattern: marked(MARKED_CLOSE, 4, "principio", "flojera", "se lleven"),
      wrong: [{ answer: "Para terminar, / quiero VOLVER a la PREGUNTA del PRINCIPIO. // ¿Por qué la GENTE no CAMINA en el centro? // No es por flojera. // Es porque las banquetas no están hechas para caminar. // Lo que quiero que se lleven / es esto: / si mejoramos las banquetas, / la gente va a caminar.", feedback: "Too much stress: one word per sentence, and fewer than four in all.", tag: "enfasis-exceso" }],
    }),
    own(
      "U76.L02.a06",
      F37,
      "*Marca* tu propia apertura de la lección anterior (o una nueva): pausas largas y breves, y una a tres palabras en MAYÚSCULAS. Luego léela en voz alta.",
      MARKED_OWN,
      `^${words(12)}${pauses(1)}${EMPHASIS_MARKS}${notCopy(MARKED_OWN)}[^<>{}]+$`,
      `What counts: at least 12 words, a long pause after a sentence, a short pause, and one to three words in capitals. ${SPEAKING_NOTE}`,
      { long: true, keepPunctuation: true, caseSensitive: true, activityType: "TS", step: 5, placeholder: "tu apertura marcada" },
    ),
    wrapup(
      "U76.L02.a07",
      ["// at the end of a sentence and before the key message; / after markers and between items.", "One stressed word per sentence; the tone falls at the end of a statement."],
      ["Next: your own script, and answers to the audience's questions."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U76.L03 — Exposición

const SCRIPT =
  "Buenas tardes a todos. Gracias por estar aquí. Hoy les voy a hablar de cómo organizamos el trabajo desde casa en mi equipo de atención a clientes, y de lo que aprendimos en un año. Mi exposición tiene tres partes: primero, cómo empezamos; después, los problemas que tuvimos; y al final, las tres reglas que hoy nos funcionan. " +
  "Empiezo por el principio. Hace un año, la empresa nos dio la opción de trabajar tres días desde casa. Al principio todos estábamos contentos: menos tráfico, más tiempo con la familia y comida hecha en casa. Pero a las pocas semanas empezaron las dudas. ¿Quién contestaba los correos urgentes a las seis de la tarde? ¿Cómo sabíamos si un compañero estaba saturado? Nadie lo había pensado. " +
  "Paso ahora a los problemas. El primero fue la comunicación. En la oficina, bastaba con voltear y preguntar; desde casa, una duda pequeña se convertía en una cadena de mensajes que duraba toda la mañana. El segundo problema fue el horario. Como la computadora estaba siempre en la mesa del comedor, mucha gente seguía conectada hasta las diez de la noche. Y el tercero, quizá el más serio, fue el aislamiento: dos compañeros nuevos nos dijeron, meses después, que se habían sentido solos y que no se atrevían a preguntar. " +
  "Esto me lleva a la tercera parte: lo que aprendimos. Después de muchas pruebas, nos quedamos con tres reglas. La primera: una junta breve cada mañana, de quince minutos, con la cámara prendida. No es para controlar a nadie, sino para vernos las caras y repartir el trabajo del día. La segunda: un horario de desconexión. Después de las seis, nadie está obligado a contestar, y los mensajes urgentes van por teléfono, no por chat. La tercera: cada persona nueva tiene un compañero asignado durante sus primeros tres meses, alguien a quien puede preguntarle cualquier cosa sin pena. " +
  "Fue esta tercera regla la que más cambió el ambiente del equipo. Los nuevos ya no se pierden, y los que llevamos más tiempo también aprendemos al explicar. " +
  "Para terminar, quiero volver a la idea del principio. El trabajo desde casa no funciona solo porque la empresa lo permita; funciona si el equipo se pone de acuerdo en cómo hacerlo. Lo que quiero que se lleven es esto: antes de decidir dónde se trabaja, hay que decidir cómo se trabaja. Les agradezco mucho su atención. Quedo a sus órdenes para la ronda de preguntas.";
const SCRIPT_CHECK =
  "Rubric G (written part), points checked now: 500–700 words, an opening with the topic and the parts, at least three transitions (*paso ahora a, esto me lleva a, en segundo lugar*), an emphasis (*lo que quiero que se lleven es…* or a cleft), and a closing with thanks. Clarity, examples and how it sounds aloud are «pendiente de revisión»; reading it aloud is practice (M6).";
const Q_SMALL: Block = { kind: "dialogue", lines: [{ who: "Alguien del público", es: "¿Y eso funcionaría igual en una empresa pequeña, de cinco personas?" }] };
const Q_DATA: Block = { kind: "dialogue", lines: [{ who: "Alguien del público", es: "¿Y cuánto dinero ahorró la empresa con el trabajo desde casa?" }] };
const Q_DOUBT: Block = { kind: "dialogue", lines: [{ who: "Alguien del público", es: "¿No cree que, desde casa, la gente trabaja menos?" }] };
const A_SMALL = "Si entiendo bien, lo que me pregunta es si estas reglas sirven en un equipo muy pequeño. Creo que sí, e incluso más fácil: con cinco personas, la junta de la mañana puede durar cinco minutos.";
const A_DATA = "Es una muy buena pregunta. No tengo el dato aquí, pero lo reviso con el área de finanzas y se lo hago llegar esta semana.";
const A_DOUBT = "Entiendo la preocupación; es la primera que tuvimos. Sin embargo, en nuestro equipo los casos resueltos por semana se mantuvieron igual, y la gente falta menos.";

const L03: Lesson = {
  id: "U76.L03",
  slug: "u76-l03",
  title: "Exposición",
  profile: "ES",
  minutes: "20–25",
  objective: "Prepare the script of a 4–5 minute talk and answers to three likely questions.",
  version: "1",
  after: ["U76.L02"],
  activities: [
    {
      id: "U76.L03.a01",
      kind: "explain",
      step: 4,
      title: "Cinco pasos",
      concepts: [G85, CARD.hoyLes, CARD.pasoAhora, CARD.estoMeLleva, CARD.loQueQuiero, CARD.paraTerminar, CARD.agradezco, CARD.buenaPregunta, CARD.seLoHago, CARD.siEntiendo],
      blocks: [
        { kind: "text", text: "**1)** Un mensaje central en una oración. **2)** Tres partes. **3)** Señales de apertura, transición y cierre. **4)** Un ejemplo por parte. **5)** Tres preguntas que te podrían hacer, y cómo las contestarías." },
        {
          kind: "examples",
          items: [
            { es: "Es una muy buena pregunta.", en: "thanks, and a second to think (not for every question)" },
            { es: "Si entiendo bien, lo que me pregunta es…", en: "rephrase before answering" },
            { es: "No tengo el dato aquí, pero se lo hago llegar.", en: "when you don't know: never invent a figure" },
          ],
        },
        { kind: "text", text: "**Rúbrica G (parte escrita):** guion de 500–700 palabras (unos 4–5 minutos en voz alta); apertura con el tema y las partes; al menos tres transiciones; un énfasis (*lo que quiero que se lleven es…* o una hendida); cierre con agradecimiento. Un guion escrito como ensayo, sin señales, se pierde en el oído." },
        { kind: "note", text: `${SPEAKING_NOTE} ${RUBRIC_NOTE_C1}` },
      ],
    },
    build("U76.L03.a02", G85, "*Ordena* las partes de un guion.", ["Buenas tardes. Hoy les voy a hablar de… Mi exposición tiene tres partes.", "Empiezo por el principio…", "Paso ahora a los problemas…", "Esto me lleva a lo que aprendimos…", "Para terminar… Les agradezco su atención."], "Opening, first part, transition, transition, closing."),
    own(
      "U76.L03.a03",
      G85,
      "*Escribe* el guion de tu exposición (500–700 palabras) sobre tu trabajo, tus estudios o un proyecto que conozcas bien.",
      SCRIPT,
      `^${words(500)}(?!(\\S+\\s+){720})(?=.*${at(GREETING)})(?=.*${at(TOPIC)})(?=.*${at(PARTS)})${times(3, TRANSITION)}(?=.*${EMPHASIS})(?=.*${at(CLOSING)})(?=.*${at(THANKS)})${noCopyFrom(SCRIPT.slice(SCRIPT.indexOf("Empiezo"), SCRIPT.indexOf("Para terminar")))}${noCopyFrom([H2, H3, H4].join(" "))}${notCopy(SCRIPT)}${LONG_TEXT}$`,
      SCRIPT_CHECK,
      { long: true, maxChars: 5000, activityType: "OP", placeholder: "tu guion" },
    ),
    own(
      "U76.L03.a04",
      CARD.siEntiendo,
      "*Contesta* la pregunta (usted): reformúlala primero y luego responde.",
      A_SMALL,
      `^${words(12)}(?=.*${at("(si entiendo bien|si le entiendo bien|lo que me pregunta es|me pregunta si|entiendo que (me )?pregunta)")})(?=.*(peque[ñn]|cinco|equipo))${notCopy(A_SMALL)}${PARA}$`,
      "What counts: the question rephrased (*si entiendo bien, lo que me pregunta es…*) and an answer about a small company.",
      { long: true, scene: Q_SMALL },
    ),
    own(
      "U76.L03.a05",
      CARD.seLoHago,
      "*Contesta* la pregunta: no tienes ese dato. No lo inventes.",
      A_DATA,
      `^${words(8)}(?=.*${at(NO_DATA)})${NO_FIGURE}${notCopy(A_DATA)}${PARA}$`,
      "What counts: saying you don't have the figure and offering to send it (*se lo hago llegar*), with no number invented.",
      { long: true, scene: Q_DATA, wrong: [invented("Ahorró como dos millones de pesos en un año, más o menos."), invented("Es una muy buena pregunta. Más o menos un treinta por ciento, pero no tengo el dato exacto aquí.")] },
    ),
    own(
      "U76.L03.a06",
      CARD.buenaPregunta,
      "*Contesta* la objeción con respeto: reconócela y respóndela.",
      A_DOUBT,
      `^${words(12)}(?=.*${at("(entiendo|es (una )?(muy )?buena pregunta|es cierto que|es una preocupaci[oó]n|tiene raz[oó]n en|comprendo|es normal pensar)")})(?=.*${at(REFUTE)})${notCopy(A_DOUBT)}${PARA}$`,
      "What counts: acknowledging the doubt (*entiendo la preocupación, es cierto que…*) and then answering it (*sin embargo, pero…*).",
      { long: true, scene: Q_DOUBT, wrong: [{ answer: "No, eso no es cierto. La gente trabaja igual o más desde casa.", feedback: "Answer, yes; but acknowledge the doubt first: *Entiendo la preocupación; sin embargo, …*", tag: "respuesta-seca" }] },
    ),
    wrapup(
      "U76.L03.a07",
      ["A script for the ear: opening with the parts, transitions, an emphasis, a closing with thanks.", "Questions: rephrase, answer, and if you don't know, *se lo hago llegar*: never invent a figure."],
      ["Next: the Unit 76 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U76.L04 — Comprobación de la Unidad 76

const OUTLINE =
  "Buenas tardes, vecinos. Hoy les voy a hablar del nuevo sistema de reciclaje del edificio. Mi presentación tiene tres partes: primero, por qué lo hacemos; en segundo lugar, cómo vamos a separar la basura; y por último, los horarios. Lo que quiero que se lleven es esto: separar no cuesta nada si lo hacemos todos. Para terminar, les agradezco su atención. Quedo a sus órdenes para preguntas.";
const Q_COST: Block = { kind: "dialogue", lines: [{ who: "Una vecina", es: "¿Y cuánto nos van a cobrar de más en el mantenimiento?" }] };
const Q_WHERE: Block = { kind: "dialogue", lines: [{ who: "Un vecino", es: "¿Y dónde van a estar los botes? Porque en el estacionamiento ya no cabe nada." }] };
const A_COST = "Es una muy buena pregunta. Todavía no tengo esa cifra, porque la administración está pidiendo presupuestos; en cuanto la tenga, se la hago llegar por el grupo.";
const A_WHERE = "Si entiendo bien, le preocupa el espacio. Los botes van a estar junto a la entrada de servicio, no en el estacionamiento.";

const L04: Lesson = {
  id: "U76.L04",
  slug: "u76-l04",
  title: "Comprobación de la Unidad 76",
  profile: "CP",
  minutes: "14–16",
  objective: "Show, on your own, that you can plan a talk with signals for the listener and answer the audience's questions.",
  version: "1",
  after: ["U76.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U76.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 76",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas. Vas a presentarles a tus vecinos un proyecto de reciclaje: **1)** completa las señales de un guion; **2)** escribe el esquema de tu exposición, con apertura y cierre; **3)** contesta dos preguntas del público. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    write("U76.L04.a02", CARD.hoyLes, "*Completa* la apertura: «Buenas tardes, vecinos. ___ hablar del nuevo sistema de reciclaje.»", ["Hoy les voy a", "Hoy les quiero", "Hoy voy a", "Les voy a", "Les quiero"], "*Hoy les voy a hablar de…*", { placeholder: "las palabras" }),
    write("U76.L04.a03", CARD.pasoAhora, "*Completa* la transición: «___ al segundo punto: cómo separar la basura.»", ["Paso ahora", "Pasemos ahora", "Paso", "Pasamos ahora", "Pasemos", "Vamos ahora"], "*Paso ahora al segundo punto.*", { placeholder: "las palabras", wrong: [{ answer: "Para terminar", feedback: "That closes the talk; here you move on: *paso ahora al…*", tag: "transicion-cierre" }] }),
    write("U76.L04.a04", CARD.loQueQuiero, "*Completa* el énfasis: «Lo que quiero que se ___ es esto: separar no cuesta nada.»", ["lleven", "queden con"], "*Lo que quiero que se lleven es…*", { placeholder: "la palabra" }),
    write("U76.L04.a05", CARD.agradezco, "*Completa* el cierre: «Para terminar, les ___ su atención.»", ["agradezco"], "*Les agradezco su atención.*", { placeholder: "la palabra" }),
    own(
      "U76.L04.a06",
      G85,
      "*Escribe* el esquema de tu exposición a los vecinos (50–200 palabras): apertura con el tema y las partes, una transición, el mensaje central y el cierre con agradecimiento.",
      OUTLINE,
      `^${words(50)}(?!(\\S+\\s+){210})(?=.*${at(GREETING)})(?=.*${at(TOPIC)})(?=.*${at(PARTS)})(?=.*${at(TRANSITION)})(?=.*${EMPHASIS})(?=.*${at(CLOSING)}|.*${at(THANKS)})${notCopy(OUTLINE)}${LONG_TEXT}$`,
      "Rubric G (written part), points checked now: 50–200 words, a greeting, the topic and the parts, a transition, the key message, and a closing with thanks.",
      { long: true, placeholder: "tu esquema" },
    ),
    own(
      "U76.L04.a07",
      CARD.seLoHago,
      "*Contesta* a la vecina: no tienes la cifra.",
      A_COST,
      `^${words(8)}(?=.*${at(`(${NO_DATA.slice(1, -1)}|todav[ií]a no (tengo|sabemos|s[eé])|a[uú]n no (tengo|sabemos|s[eé]))`)})${NO_FIGURE}${notCopy(A_COST)}${PARA}$`,
      "What counts: saying you don't have the figure yet and offering to send it, with no number invented.",
      { long: true, scene: Q_COST, wrong: [invented("Van a ser como cincuenta pesos más al mes, más o menos.")] },
    ),
    own(
      "U76.L04.a08",
      CARD.siEntiendo,
      "*Contesta* al vecino: primero muestra que entendiste su preocupación.",
      A_WHERE,
      `^${words(10)}(?=.*${at("(si entiendo bien|si le entiendo bien|lo que me pregunta es|le preocupa|entiendo (su|la) preocupaci[oó]n|es una (muy )?buena pregunta|tiene raz[oó]n)")})(?=.*(bote|contenedor|lugar|espacio|entrada|patio|azotea|junto|lado|cuarto))${notCopy(A_WHERE)}${PARA}$`,
      "What counts: showing you understood (*si entiendo bien, le preocupa…*) and saying where the bins go.",
      { long: true, scene: Q_WHERE },
    ),
    wrapup(
      "U76.L04.a09",
      ["Unit 76 check done: a talk planned for the ear, and questions answered without inventing anything.", "Anything to reinforce comes back in your reviews."],
      ["Next: reading literature (Unit 77)."],
    ),
  ],
};

export const UNIT_76: Unit = {
  id: "U76",
  slug: "u76",
  number: 76,
  level: "c1",
  course: "C1.3",
  title: "Exponer",
  english: "Giving a talk",
  purpose:
    "Plan a talk for the ear: an opening with the parts, transitions, one key message, a closing with thanks, pauses and emphasis marked, and clear answers to the audience, including when you don't have the data.",
  note: "Until the voice check is validated, the talk is prepared and checked in writing, and reading it aloud is practice (M6). Hana's thesis and the seminar are invented.",
  lessons: [L01, L02, L03, L04],
};
