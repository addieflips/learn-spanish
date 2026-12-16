// Unit 89 — Proyecto final y comprobación de nivel C2 (Course C2.2, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §3, Unidad 89 (U89.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// The main path ends with a project of one's own, in three lessons that save
// their work in the Diario (doc §0.2 C2): choose a question and read two
// texts (L01), interview someone and report what they said (L02), write the
// 700–900 word project and revise it (L03, rubrics E, I and J). L04 is the C2
// level check (C2_LEVEL_CHECK in level-check.ts), reported skill by skill:
// reading, writing, mediation and written interaction; listening waits for
// reviewed audio (CC2-9) and speaking is practice (M6).
// Every text is original: Marta Ochoa's article, Julián Barrios's column,
// Hana's notes, interview and project, the market rules of an invented
// municipality, the story, El Licenciado Sinfín's column and the vendors'
// chat. Sample topics avoid politics and religion as debate (CC2-12).
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { journal, notCopy, own, turn, words, wrapup, write } from "./a1";
import { at, times } from "./a2";
import { distinctN, noCopyFrom } from "./b2";
import { LONG_TEXT, NO_CALQUE, NO_MARKER_WITHOUT_COMMA, REVISION_VERB, avoids, keeps } from "./c1";
import { CONTRAST, NO_LEGAL, QUESTION, RUBRIC_NOTE_C2, figures, understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_89_CONTENT_KEY = "sobremesa-lesson-content-u89";

const G81 = "G81";
const G100 = "G100";
const G101 = "G101";
const G103 = "G103";
const P17 = "P17";

/** Catalogue senses practised in this unit. */
const CARD = {
  fuente: "avanzado-medios-y-noticias-fuente",
  citar: "extra-verbos-1-citar",
  investigar: "extra-verbos-3-investigar",
  nota: "v-la-nota-apunte",
  pregunta: "v-la-pregunta-de-investigacion",
  entrevista: "medio-trabajo-y-oficina-entrevista",
  ahorita: "mexico-ahorita",
  identidad: "avanzado-sustantivos-abstractos-1-identidad",
  reglamento: "avanzado-leyes-y-gobierno-reglamento",
  claro: "v-el-lenguaje-claro",
  mediar: "avanzado-verbos-avanzados-2-mediar",
  satira: "v-la-satira",
};

/** Shared checks for open texts (rubric E, U87). */
const FIRST_PERSON = `(?=.*${at("(yo|me|mi|mis|conmigo|recuerdo)")})`;
const NUANCE = `(?=.*${at("(ahora bien|no obstante|sin que eso signifique|sin embargo|aun as[ií]|con todo|dicho esto)")})`;
const OPEN_END = `(?=[\\s\\S]*(\\?|${at("(quiz[aá]s?|tal vez|todav[ií]a|a[uú]n no|sigo|seguir[eé])")}[^.?!]*)[.!]*$)`;
const NO_CLOSED_THESIS = avoids("(este ensayo sostiene|queda demostrado|est[aá] claro que|es evidente que|sin lugar a dudas)");

/** A source named with a citing frame (*según Ochoa, como escribe Barrios*): cita-sin-fuente without one. */
const SOURCE_MARK = "(seg[uú]n|de acuerdo con|como (dice|escribe|explica|señala|cuenta|recuerda)|en (su|un) (art[ií]culo|columna|libro|cr[oó]nica|texto))";
/** Something the interviewee said, in reported speech (*me contó que…*). */
const REPORTED = `(?=.*${at("(me )?(cont[oó]|dijo|explic[oó]|insisti[oó] en|reconoci[oó]|admiti[oó]|record[oó]|asegur[oó]|confes[oó]|coment[oó]|aclar[oó]|aconsej[oó]|prometi[oó])")} que)`;

// ---------------------------------------------------------------------------
// U89.L01 — Elegir y leer

const ARTICLE_P = [
  "Pocas palabras confunden tanto a quien llega a México como *ahorita*. En el diccionario es sencilla: el diminutivo de *ahora*. En la calle, en cambio, puede significar «en este instante», «dentro de un rato» o, con el tono adecuado, «quién sabe cuándo, tal vez nunca».",
  "El diminutivo es la clave. En el español de México, la terminación -ito no siempre achica: también suaviza. Quien dice *un cafecito* o *deme un minutito* no pide un café pequeño ni un minuto corto; pide con cortesía. *Ahorita* funciona igual: suaviza una promesa de tiempo, y por eso se presta a ser flexible.",
  "Los hablantes distinguen los sentidos por el contexto y la entonación, y cuando hace falta precisión, la buscan con la repetición: *ahorita ahorita* o *ahoritita* significan «ya, en este momento». Lo contrario también existe: *al ratito* y *ahorita que pueda* alargan el plazo.",
  "*Ahorita* no es exclusiva de México: se oye en el Caribe y en partes de Centroamérica y de Sudamérica, con matices propios [V]. Lo que sí parece muy mexicano es la cantidad de sentidos que carga una sola palabra.",
  "Conviene desconfiar de una explicación fácil: que *ahorita* demuestre que los mexicanos son impuntuales. La palabra no mide la puntualidad de nadie; mide el cuidado con que se rechaza o se aplaza algo sin ofender. Decir «no» directamente puede sonar brusco; *ahorita* deja la puerta abierta.",
];
const COLUMN_P = [
  "Mi abuela tenía un reloj de pared que nunca funcionó y una palabra que funcionaba para todo: *ahorita*. «Ahorita te sirvo», decía, y el plato llegaba en un minuto. «Ahorita voy al doctor», y pasaban tres meses.",
  "De niño creí que mentía. Ya de grande entendí que negociaba: con *ahorita* no prometía una hora, sino una intención. Si el asunto era urgente, uno le preguntaba «¿ahorita ahorita, abuela?», y ella contestaba con una precisión de notario: «ahorita de ahorita» o «ahorita de la abuela».",
  "Cuando me mudé a Chicago, mis compañeros de trabajo no entendían por qué yo nunca decía que no. Les respondía «ahorita lo hago» a cosas que no pensaba hacer ese día, y ellos me esperaban. Tuve que aprender a decir *later* o *tomorrow* sin sentirme grosero.",
  "Hoy, cuando mi hija me pide que juguemos y le digo «ahorita», me mira con la misma sospecha con que yo miraba a mi abuela. Ella ya aprendió a preguntar: «¿ahorita de ahorita o ahorita de la abuela?».",
];
const TEXTS: Block = {
  kind: "dialogue",
  lines: [
    ...ARTICLE_P.map((es, i) => ({ who: i === 0 ? "Texto 1 · Artículo de divulgación · «¿Por qué en México decimos *ahorita*?», por Marta Ochoa · ¶1" : `¶${i + 1}`, es })),
    ...COLUMN_P.map((es, i) => ({ who: i === 0 ? "Texto 2 · Columna · «Mi abuela y el tiempo elástico», por Julián Barrios · ¶1" : `¶${i + 1}`, es })),
  ],
};
const READINGS = [...ARTICLE_P, ...COLUMN_P].join(" ");

const NOTES_MODEL =
  "1. Ochoa: *ahorita* tiene tres sentidos, de «ya» a «quizá nunca». 2. Ochoa: en México el diminutivo suaviza; es cortesía, no tamaño. 3. Ochoa: para ser precisos, se repite: *ahorita ahorita*. 4. Ochoa: la palabra no prueba impuntualidad; sirve para aplazar sin herir. 5. Barrios: su abuela no daba una hora, daba una intención. 6. Barrios: en Chicago aprendió a negarse sin culpa, en inglés.";
const PLAN_MODEL =
  "Mi pregunta: ¿por qué en México *ahorita* puede querer decir ahora, más tarde o nunca? Plan: voy a leer el artículo de Marta Ochoa y la columna de Julián Barrios y tomar notas con la fuente al lado. Después voy a entrevistar a doña Chayo, que ha vivido toda su vida en la colonia, y al final voy a escribir el proyecto y revisarlo con calma.";

const L01: Lesson = {
  id: "U89.L01",
  slug: "u89-l01",
  title: "Elegir y leer",
  profile: "RI",
  minutes: "20–24",
  objective: "Elegir un tema y una pregunta, leer dos textos sobre él y tomar notas con tus propias palabras.",
  version: "1",
  after: ["U88.L05"],
  activities: [
    {
      id: "U89.L01.a01",
      kind: "explain",
      step: 1,
      title: "Tu proyecto final: una pregunta, dos textos, una entrevista",
      concepts: [CARD.investigar, CARD.pregunta, CARD.fuente, CARD.nota, CARD.citar],
      blocks: [
        { kind: "text", text: "El camino principal termina con un proyecto propio, en tres lecciones que guardan tu trabajo en el Diario: hoy eliges el tema y lees; después entrevistas a alguien; al final escribes el proyecto (700–900 palabras) y lo revisas. Puedes hacer una pausa entre lección y lección." },
        { kind: "text", text: "**Temas sugeridos** (o uno tuyo): *el español de mi barrio*, *una palabra y su historia*, *la comida y sus nombres*, *una lengua originaria*, *el humor de una generación*, *crecer entre dos idiomas*. **Una buena pregunta de investigación cabe en una línea y no se responde con sí o no.** Demasiado amplia (*¿Cómo es el español de México?*) no se puede contestar en 900 palabras." },
        { kind: "text", text: "**Las notas** se escriben con tus palabras, cada una con su **fuente** al lado (*Ochoa: …*). Copiar frases del texto no es tomar notas (*nota-copia*): si quieres **citar** algo literal, ponlo entre comillas y con el nombre." },
        { kind: "note", text: "Tres notas de Hana sobre el tema de muestra, *ahorita*: «Ochoa: el diminutivo suaviza, no achica.» «Ochoa: *ahorita ahorita* = ya.» «Barrios: su abuela negociaba con la palabra.»" },
      ],
    },
    pick("U89.L01.a02", CARD.pregunta, "¿Cuál es la mejor pregunta de investigación?", ["¿Por qué en México *ahorita* puede significar ahora, más tarde o nunca?", "¿Cómo es el español de México?"], 0, "Cabe en una línea, es concreta y no se responde con sí o no.", { wrong: { 1: { feedback: "Es demasiado amplia: no se puede contestar en un proyecto. Elige una palabra, un lugar o un grupo.", tag: "pregunta-amplia" } } }),
    pick("U89.L01.a03", CARD.pregunta, "¿Cuál es la mejor pregunta de investigación?", ["¿Es bonito el náhuatl?", "¿Qué palabras del náhuatl se usan en la cocina de mi familia y cuáles ya no?"], 1, "Concreta, abierta y con algo que investigar.", { wrong: { 0: { feedback: "Se responde con sí o no, y con una opinión. Pregunta qué, cómo o por qué.", tag: "pregunta-cerrada" } } }),
    pick("U89.L01.a04", CARD.nota, "¿Cuál es una buena nota?", ["Ochoa: el diminutivo suaviza la promesa; es cortesía, no tamaño.", "La terminación -ito no siempre achica: también suaviza."], 0, "Con tus palabras y con la fuente al lado.", { wrong: { 1: { feedback: "Está copiada del texto y no dice de quién es la idea. Escríbela con tus palabras, con la fuente.", tag: "nota-copia" } } }),
    {
      id: "U89.L01.a05",
      kind: "explain",
      step: 2,
      title: "Dos textos sobre *ahorita*",
      concepts: [],
      blocks: [{ kind: "text", text: "El tema de muestra: *¿Por qué en México decimos «ahorita»?* Un artículo de divulgación y una columna personal (textos originales). Lee y responde en español." }, TEXTS],
    },
    understand("U89.L01.a06", CARD.ahorita, "Texto 1: según Ochoa, ¿qué hace el diminutivo en *ahorita*?", TEXTS, ["(suaviz|cortes|amable|educad|no achica|no hace m[aá]s peque)"], "Suaviza: no hace el tiempo más pequeño, sino que vuelve la promesa más amable.", "¶2: *no siempre achica: también suaviza*."),
    understand("U89.L01.a07", CARD.ahorita, "Texto 1: ¿qué explicación fácil rechaza Ochoa, y qué propone en su lugar?", TEXTS, ["(impuntual|puntual)", "(ofend|cortes|amable|brusco|rechaz|aplaz|puerta abierta|cuidado)"], "Rechaza que *ahorita* pruebe que los mexicanos son impuntuales; propone que sirve para aplazar o rechazar algo sin ofender.", "¶5."),
    understand("U89.L01.a08", CARD.ahorita, "Texto 2: ¿qué entendió Barrios de grande sobre el *ahorita* de su abuela?", TEXTS, ["(negoci|intenci[oó]n|no ment|no prometía una hora)"], "Que no mentía: negociaba, y con *ahorita* prometía una intención, no una hora.", "¶2 de la columna."),
    understand("U89.L01.a09", CARD.ahorita, "Los dos textos: ¿en qué coinciden Ochoa y Barrios sobre cómo se pide precisión?", TEXTS, ["(repet|ahorita ahorita|ahorita de ahorita|dos veces|preguntar)"], "Los dos muestran que se pide precisión repitiendo la palabra: *ahorita ahorita*, *ahorita de ahorita*.", "Ochoa ¶3 y Barrios ¶2 y ¶4."),
    bank("U89.L01.a13", "v-la-nota-apunte", "Texto de Ochoa: «El diminutivo no achica el tiempo: suaviza la promesa.» ¿Qué nota escribes?", ["El diminutivo no achica el tiempo: suaviza la promesa.", "Ochoa: *-ita* vuelve la promesa más amable, no más corta.", "Diminutivo."], 1, "Con tus palabras y con la fuente al lado.", { wrong: { 0: { feedback: "Es la frase copiada, sin fuente.", tag: "nota-copia" } } }),
    own(
      "U89.L01.a10",
      CARD.nota,
      "*Toma* al menos cinco notas sobre los dos textos (40–200 palabras): cada una con tus palabras y con su fuente al lado (*Ochoa: …*, *Barrios: …*).",
      NOTES_MODEL,
      `^${words(40)}(?!(\\S+\\s+){210})(?=(.*?${at("(ochoa|barrios)")}){5})${noCopyFrom(READINGS)}${notCopy(NOTES_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: cinco notas o más, cada una con su fuente (Ochoa o Barrios), y ninguna con seis palabras seguidas copiadas de los textos (*nota-copia*).",
      { long: true, placeholder: "Ochoa: … Barrios: …", scene: TEXTS },
    ),
    journal(
      "U89.L01.a11",
      CARD.pregunta,
      "*Escribe* tu pregunta de investigación (con *¿…?*) y el plan de tu proyecto (25–200 palabras): qué vas a leer, a quién vas a entrevistar y cuándo vas a escribir. Puede ser *ahorita* u otro tema. Se guarda en tu Diario.",
      PLAN_MODEL,
      `^${words(25)}(?!(\\S+\\s+){210})(?=.*¿[^?]{10,}\\?)${keeps("(le[eo]r|leer[eé]|lectura|le[ií]|art[ií]culo|libro|texto)", "(entrevist|pregunt|platic|hablar con)")}${notCopy(PLAN_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: una pregunta entre *¿…?*, qué vas a leer y a quién vas a entrevistar.",
      { placeholder: "Mi pregunta: ¿…? Plan: …" },
    ),
    wrapup(
      "U89.L01.a12",
      ["Una buena pregunta cabe en una línea y no se responde con sí o no.", "Notas con tus palabras y con la fuente al lado; lo literal, entre comillas."],
      ["Después: la entrevista."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U89.L02 — Entrevistar

const INTERVIEW_LINES = [
  { who: "Entrevista de Hana a doña Chayo · Pregunta 1", es: "HANA: Doña Chayo, ¿desde cuándo dice usted *ahorita*? DOÑA CHAYO: Ay, mija, desde que tengo memoria. Mi mamá lo decía, y su mamá también." },
  { who: "Pregunta 2", es: "HANA: ¿Y qué quiere decir cuando lo dice? DOÑA CHAYO: Depende de cómo lo diga. Si lo digo rápido, es ya. Si lo digo despacito y sin voltear, mejor siéntate, porque va para largo." },
  { who: "Pregunta 3", es: "HANA: ¿Por qué no dice simplemente que no? DOÑA CHAYO: Porque el «no» pega. *Ahorita* es una palabra amable: te dice que sí te oí y que te tengo en cuenta." },
  { who: "Pregunta 4", es: "HANA: Algunos extranjeros dicen que por eso los mexicanos son impuntuales. DOÑA CHAYO: No es que seamos impuntuales; es que no nos gusta quedar mal. Pregúntale a tu jefe qué quiere decir cuando te dice «ahorita lo vemos», y vas a ver." },
  { who: "Pregunta 5", es: "HANA: ¿Le puedo preguntar otra cosa otro día? DOÑA CHAYO: Claro que sí. Mañana te explico lo de *ahorita ahorita*, que eso tiene su ciencia." },
];
const INTERVIEW: Block = { kind: "dialogue", lines: INTERVIEW_LINES };
const INTERVIEW_TEXT = INTERVIEW_LINES.map((l) => l.es).join(" ");

const QUESTIONS_MODEL =
  "¿Desde cuándo usa usted la palabra *ahorita*? ¿Quién se la enseñó? ¿Qué quiere decir cuando la dice rápido, y cuando la dice despacio? ¿Recuerda alguna vez que un *ahorita* le causara un problema? ¿Por qué cree que se usa tanto en México? ¿Qué le diría a una extranjera que todavía no la entiende?";
const REPORT_MODEL =
  "Doña Chayo me contó que decía *ahorita* desde que tenía memoria, porque lo había aprendido de su mamá y de su abuela. Le pregunté qué significaba, y me explicó que todo dependía del tono: si lo decía rápido, quería decir «ya»; si lo decía despacio y sin voltear, había que sentarse a esperar. Cuando quise saber por qué no contestaba simplemente que no, aseguró que un «no» directo lastima, y que *ahorita* era una forma de mostrar que había escuchado a la otra persona. También le conté lo que piensan algunos extranjeros sobre la puntualidad en México. Ella se rio y aclaró que no era que fuéramos impuntuales, sino que no nos gustaba quedar mal con nadie. Al final me aconsejó que le preguntara a mi jefe qué entendía él por «ahorita lo vemos», y me prometió que al día siguiente me explicaría la diferencia entre *ahorita* y *ahorita ahorita*, que, según ella, tiene su ciencia.";
const CITING = ["cont[oó]", "explic[oó]", "insisti[oó]", "reconoci[oó]", "aclar[oó]", "asegur[oó]", "admiti[oó]", "record[oó]", "coment[oó]", "advirti[oó]", "confes[oó]", "(añadi[oó]|agreg[oó])", "dijo", "aconsej[oó]", "prometi[oó]"].map((v) => at(v));
const NO_ONLY_DIJO = `(?!(.*?${at("dijo")}){3})`;

const L02: Lesson = {
  id: "U89.L02",
  slug: "u89-l02",
  title: "Entrevistar",
  profile: "ES",
  minutes: "18–22",
  objective: "Preparar una entrevista, hacerla y transmitir lo que dijo la persona en estilo indirecto.",
  version: "1",
  after: ["U89.L01"],
  activities: [
    {
      id: "U89.L02.a01",
      kind: "explain",
      step: 1,
      title: "Preguntar, escuchar y transmitir",
      concepts: [CARD.entrevista, G81, CARD.citar],
      blocks: [
        { kind: "text", text: "**Preguntas abiertas, una por vez, de lo general a lo concreto.** Escucha y repregunta (*¿cómo es eso?, ¿me da un ejemplo?*). Una pregunta cerrada (*¿Usa usted ahorita?*) se contesta con sí o no y la conversación se acaba." },
        { kind: "text", text: "**Después, transmite** lo que dijo la persona en estilo indirecto, con verbos de cita distintos (*me contó que, insistió en que, reconoció que, aclaró que, me aconsejó que*) y la correlación de tiempos: «Es amable» → *insistió en que era amable*; «Pregúntale» → *me aconsejó que le preguntara*; «No es que seamos…» → *aclaró que no era que fuéramos…*. Usar siempre *dijo que* aplana el texto (*cita-repetida*)." },
        { kind: "note", text: "Si entrevistas a una persona real, **pídele permiso** y dile para qué es. No escribas en tu Diario datos personales de nadie (apellido, dirección, teléfono, edad exacta): un nombre de pila o un apodo basta. Si no tienes a quién entrevistar, entrevista por escrito a doña Chayo: sus respuestas están en esta lección." },
      ],
    },
    pick("U89.L02.a02", CARD.entrevista, "¿Cuál es la versión abierta de «¿Usa usted *ahorita*?»?", ["¿Cuándo y con quién usa usted *ahorita*?", "¿Usa usted mucho *ahorita*?"], 0, "Pide que la persona cuente.", { wrong: { 1: { feedback: "Sigue siendo de sí o no. Pregunta cuándo, cómo, con quién o por qué.", tag: "pregunta-cerrada" } } }),
    pick("U89.L02.a03", CARD.entrevista, "¿Cuál es la versión abierta de «¿Le gusta vivir en la colonia?»?", ["¿Le gusta mucho la colonia?", "¿Qué ha cambiado en la colonia desde que usted llegó?"], 1, "Abre una historia.", { wrong: { 0: { feedback: "Se contesta con sí o no. Pregunta qué, cómo o por qué.", tag: "pregunta-cerrada" } } }),
    pick("U89.L02.a04", CARD.entrevista, "¿Con cuál conviene empezar la entrevista?", ["¿Cómo llegó usted a la colonia?", "¿Por qué cree que *ahorita* confunde a los extranjeros?"], 0, "De lo general a lo concreto: primero la persona, después el tema."),
    own(
      "U89.L02.a05",
      CARD.entrevista,
      "*Escribe* al menos seis preguntas abiertas para tu entrevista (a una persona real o a doña Chayo), de lo general a lo concreto, cada una entre *¿…?*.",
      QUESTIONS_MODEL,
      `^${words(20)}(?!(\\S+\\s+){260})(?=(.*?¿[^?]{4,}\\?){6})${notCopy(QUESTIONS_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: seis preguntas o más, cada una entre *¿…?*. Que sean abiertas y vayan de lo general a lo concreto queda «pendiente de revisión».",
      { long: true, placeholder: "¿…? ¿…?" },
    ),
    {
      id: "U89.L02.a06",
      kind: "explain",
      step: 2,
      title: "Hana entrevista a doña Chayo",
      concepts: [],
      blocks: [{ kind: "text", text: "Hana entrevista a doña Chayo sobre *ahorita*. Con el audio revisado, se podrá oír. Después, transmite sus respuestas." }, INTERVIEW],
    },
    bank("U89.L02.a13", "G81", "Doña Chayo: «Vivo aquí desde 1970.» → *Me contó que ___ ahí desde 1970.*", ["vive", "vivía", "viviera"], 1, "Con *me contó que*, el presente pasa a imperfecto: *vivía*."),
    write("U89.L02.a07", G81, "Doña Chayo: «*Ahorita* es una palabra amable.» → Insistió en que *ahorita* ___ una palabra amable. *Escribe* el verbo.", ["era"], "En el relato en pasado, *es* → *era*.", {
      placeholder: "el verbo",
      scene: INTERVIEW,
      accepted: [{ answer: "es", feedback: "También se puede, porque sigue siendo verdad; con *era*, el relato sigue la correlación del pasado." }],
      wrong: [{ answer: "fuera", feedback: "*Insistir en que* para contar algo va con indicativo: *era*. Con subjuntivo sería exigir que lo fuera.", tag: "cita-modo" }],
    }),
    write("U89.L02.a08", G81, "Doña Chayo: «Pregúntale a tu jefe qué quiere decir.» → Me aconsejó que le ___ a mi jefe qué quería decir. *Escribe* el verbo.", ["preguntara", "preguntase"], "Un consejo en pasado: *me aconsejó que* + imperfecto de subjuntivo.", {
      placeholder: "el verbo",
      scene: INTERVIEW,
      wrong: [
        { answer: "pregunte", feedback: "*Aconsejó* está en pasado: *que le preguntara*.", tag: "correlacion-presente-subj" },
        { answer: "preguntaba", feedback: "Un consejo pide subjuntivo: *me aconsejó que le preguntara*.", tag: "cita-modo" },
      ],
    }),
    write("U89.L02.a09", G81, "Doña Chayo: «No es que seamos impuntuales.» → Aclaró que no era que ___ impuntuales. *Escribe* el verbo.", ["fuéramos", "fuésemos"], "*No era que* + imperfecto de subjuntivo.", {
      placeholder: "el verbo",
      scene: INTERVIEW,
      wrong: [
        { answer: "seamos", feedback: "Con *no era que*, en pasado: *fuéramos*.", tag: "correlacion-presente-subj" },
        { answer: "éramos", feedback: "*No es que* niega con subjuntivo: *no era que fuéramos*.", tag: "cita-modo" },
      ],
    }),
    write("U89.L02.a10", G81, "Doña Chayo (ayer): «Mañana te explico lo de *ahorita ahorita*.» → Me prometió que al día siguiente me ___ lo de *ahorita ahorita*. *Escribe* el verbo.", ["explicaría"], "Un futuro visto desde el pasado: condicional, *me explicaría*.", {
      placeholder: "el verbo",
      scene: INTERVIEW,
      accepted: [{ answer: "iba a explicar", feedback: "Bien: *iba a explicar* también es un futuro visto desde el pasado. La forma de esta unidad es *explicaría*." }],
      wrong: [{ answer: "explica", feedback: "Contado después, el «mañana» ya pasó: *me explicaría*.", tag: "correlacion-tiempos" }],
    }),
    own(
      "U89.L02.a11",
      CARD.citar,
      "*Escribe* un párrafo (150–200 palabras) que transmita tu entrevista (o la de doña Chayo) en estilo indirecto, con al menos tres verbos de cita distintos y sin repetir *dijo que*.",
      REPORT_MODEL,
      `^${words(150)}(?!(\\S+\\s+){220})${distinctN(3, CITING)}${NO_ONLY_DIJO}${NO_MARKER_WITHOUT_COMMA}${noCopyFrom(INTERVIEW_TEXT)}${notCopy(REPORT_MODEL)}${LONG_TEXT}$`,
      "Rúbrica E (criterio 3), lo que se comprueba ya: 150–200 palabras, tres verbos de cita distintos (*contó, aclaró, me aconsejó…*), *dijo* dos veces como mucho (*cita-repetida*) y sin copiar seis palabras seguidas de la entrevista. La correlación de tiempos queda «pendiente de revisión».",
      { long: true, placeholder: "Me contó que…", scene: INTERVIEW },
    ),
    wrapup(
      "U89.L02.a12",
      ["Preguntas abiertas, de lo general a lo concreto; permiso y sin datos personales.", "Transmitir: *me contó que era*, *me aconsejó que preguntara*, *aclaró que no era que fuéramos*, *prometió que explicaría*."],
      ["Después: escribir el proyecto."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U89.L03 — Escribir el proyecto

const PROJECT_MODEL = [
  "Ahorita: una palabra elástica.",
  "La primera vez que oí *ahorita* fue en una fonda de Coyoacán, mi segunda semana en México. Pedí la cuenta, la mesera me sonrió y dijo «ahorita se la traigo». Esperé veinte minutos. Al principio pensé que se había olvidado de mí; después, que yo había entendido mal. ¿Cómo puede una palabra que significa «ahora» tardar tanto en cumplirse? Con esa pregunta empecé este proyecto, y con ella quiero terminarlo, aunque ya no sea la misma pregunta.",
  "Lo primero que descubrí es que la palabra no está sola. Según Marta Ochoa, que escribe sobre lengua para un público general, la clave está en el diminutivo: en México, *-ito* no sirve solo para hacer las cosas pequeñas, sino para pedirlas con suavidad. Nadie que pide *un cafecito* quiere menos café; quiere pedirlo con cariño. Así, *ahorita* no es un «ahora» más corto, sino un «ahora» más amable, y esa amabilidad es justamente lo que lo vuelve flexible. Ochoa recuerda, además, que la palabra se oye también en el Caribe y en otras partes de América, aunque en ningún lugar parece cargar tantos sentidos como aquí.",
  "La columna de Julián Barrios me ayudó a ver la otra cara. Como cuenta Barrios, su abuela usaba *ahorita* para todo, y él tardó años en entender que ella no mentía: negociaba. La palabra no fijaba una hora, sino una intención, y por eso la familia había inventado su propio sistema de precisión. Cuando algo era urgente, se preguntaba si era «ahorita de ahorita» o si era, más bien, «de la abuela». Me gustó esa imagen porque convierte un malentendido en un juego compartido: quien conoce el código no se enoja, pregunta.",
  "Para saber si esto pasaba solo en los libros, entrevisté a doña Chayo, mi vecina, que ha vivido toda su vida en la colonia. Me contó que decía *ahorita* desde que tenía memoria, como su mamá y su abuela antes que ella. Le pregunté qué significaba, y me explicó que dependía del tono: rápido, quería decir «ya»; despacio y sin voltear, había que sentarse a esperar. Cuando le hablé de la fama de impuntuales que algunos extranjeros les ponen a los mexicanos, se rio y aclaró que no era que fueran impuntuales, sino que no les gustaba quedar mal. Esa respuesta me pareció la más honesta de todas: el problema no es el reloj, es el «no».",
  "La entrevista también me obligó a corregir mi pregunta. Yo había llegado con una duda sobre el tiempo, y salí con una duda sobre las relaciones. Pensé en mi propia calle: si la vecina me pide sal, mi *ahorita* es inmediato; si el cobrador del gas me pide la cuota, mi *ahorita* se estira como chicle. Sin darme cuenta, yo ya usaba la palabra como la usa doña Chayo, para medir la cercanía y no los minutos. Esa diferencia no aparece en ningún diccionario, pero cualquiera que haya vivido unos meses en una colonia mexicana la reconoce. Me llamó la atención que mis fuentes escritas la rozaran sin nombrarla: los textos explican la palabra, pero la gente la usa con nombres y apellidos.",
  "Aquí las tres voces se juntan. Ochoa lo explica con la gramática, Barrios con la familia y doña Chayo con la experiencia, pero las tres dicen algo parecido: *ahorita* existe para que nadie tenga que decir que no de frente. Un «no» directo cierra la conversación; un *ahorita* la deja entreabierta (metáfora). Ahora bien, eso no significa que la palabra sea siempre inocente. También puede servir para no comprometerse nunca, y quien la recibe tiene derecho a pedir más claridad. Por eso existe *ahorita ahorita*, que es como poner la palabra en negritas.",
  "Escribir este proyecto me hizo pensar en mi propia lengua. En inglés, cuando no quiero hacer algo, digo *maybe later*, que tampoco es una hora exacta. Quizá todas las lenguas tienen su *ahorita*, una palabra para aplazar sin herir, y lo que cambia es cuánto se usa y cuánto se le perdona. Lo que me sorprendió de México no es que exista esa palabra, sino que todos sepan leerla: el tono, la mirada y el contexto dicen lo que el diccionario no puede decir.",
  "Hoy, cuando alguien me dice «ahorita», ya no miro el reloj. Miro la cara de la persona, escucho cómo lo dice y, si de verdad tengo prisa, pregunto con una sonrisa: «¿ahorita ahorita?». Antes me molestaba no entender; hoy me divierte descifrar. Aquella mesera de Coyoacán, que me hizo esperar veinte minutos, quizá no me estaba haciendo esperar: me estaba enseñando, sin saberlo, mi primera lección de español mexicano. ¿Cuántas palabras más me están esperando así, ahorita, a la vuelta de la esquina?",
].join(" ");
const PROJECT_SOURCES = [READINGS, INTERVIEW_TEXT].join(" ");
/** Rubric J: two figures (a question, an antithesis or declared figures), each declared one really there. */
const TWO_FIGURES = `(?:(?=.*${QUESTION})(?=.*${CONTRAST})|(?=.*(?:${QUESTION}|${CONTRAST}))${figures(1, "1")}|${figures(2, "2")})`;
const project = (min: number, max: number, model: string) =>
  `^${words(min)}(?!(\\S+\\s+){${max + 20}})${times(2, SOURCE_MARK)}${REPORTED}${TWO_FIGURES}${FIRST_PERSON}${NO_MARKER_WITHOUT_COMMA}${NO_CALQUE}${noCopyFrom(PROJECT_SOURCES)}${noCopyFrom(model)}${notCopy(model)}${LONG_TEXT}$`;
const PROJECT_CHECK =
  "Rúbricas E, I y J, lo que se comprueba ya: 700–900 palabras; al menos dos fuentes citadas con su marco (*según Ochoa, como cuenta Barrios*); al menos una cita de la entrevista en estilo indirecto (*me contó que…*); al menos dos recursos retóricos (una pregunta, una antítesis o figuras declaradas entre paréntesis); tu voz en primera persona; coma tras cada marcador inicial; ni calcos ni seis palabras seguidas de las fuentes o del modelo. El registro constante, la mediación fiel de las fuentes y la profundidad quedan «pendiente de revisión».";

const REVISION_MODEL =
  "Cambié el título, porque «Mi proyecto sobre ahorita» no decía nada y «una palabra elástica» resume la idea. Quité tres adjetivos del arranque para que la escena de la fonda se viera sola. Añadí el nombre de Ochoa en el párrafo del diminutivo, ya que la idea era suya y en el borrador parecía mía. Moví la respuesta de doña Chayo al final de su párrafo para que cerrara con su frase más fuerte. Eliminé una tercera metáfora, porque con dos el texto ya tenía voz y la tercera sonaba forzada.";

const L03: Lesson = {
  id: "U89.L03",
  slug: "u89-l03",
  title: "Escribir el proyecto",
  profile: "ES",
  minutes: "30–40",
  objective: "Escribir el proyecto final con fuentes, entrevista y voz propia, y revisarlo.",
  version: "1",
  after: ["U89.L02"],
  activities: [
    {
      id: "U89.L03.a01",
      kind: "explain",
      step: 1,
      title: "Fuentes, entrevista y voz propia",
      concepts: [CARD.fuente, CARD.citar, CARD.investigar],
      blocks: [
        { kind: "text", text: "**Estructura:** un título; un arranque con una escena o una pregunta (U83); lo que dicen las fuentes, citadas por su nombre (*según Ochoa…, como cuenta Barrios…*: mediación, U84); lo que dijo la persona entrevistada, en estilo indirecto; tu reflexión (U87); un cierre que vuelva al principio o deje una pregunta." },
        { kind: "text", text: "**Errores que se vigilan:** notas copiadas (*nota-copia*), ideas sin fuente (*cita-sin-fuente*), opinión donde va el relato (*cronica-opinion*) y figuras de más (*retorica-exceso*): dos bien puestas valen más que cinco. **Revisión** con las cinco pasadas de U83.L03: estructura, fuentes, citas, estilo y ortografía." },
        { kind: "note", text: "Del proyecto de Hana, *Ahorita: una palabra elástica*: «*Un «no» directo cierra la conversación; un ahorita la deja entreabierta (metáfora).*» «*¿Cuántas palabras más me están esperando así, ahorita, a la vuelta de la esquina?*»" },
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    pick("U89.L03.a02", CARD.fuente, "¿Cuál cita bien una fuente?", ["Según Marta Ochoa, el diminutivo de *ahorita* suaviza la promesa.", "Dicen que el diminutivo de *ahorita* suaviza la promesa."], 0, "La idea lleva el nombre de quien la propuso.", { wrong: { 1: { feedback: "¿Quién lo dice? Nombra la fuente: *según Ochoa…*", tag: "cita-sin-fuente" } } }),
    pick("U89.L03.a03", G103, "¿Cuál cabe mejor en el proyecto?", ["*Ahorita* no mide el tiempo: mide la cortesía.", "¡Oh, *ahorita*, palabra eterna, río infinito del tiempo mexicano, océano de promesas, cielo de esperas!"], 0, "Una figura clara, al servicio de la idea.", { wrong: { 1: { feedback: "Demasiadas figuras juntas tapan la idea. Una bien puesta basta.", tag: "retorica-exceso" } } }),
    journal(
      "U89.L03.a04",
      CARD.investigar,
      "*Escribe* tu proyecto final (700–900 palabras) sobre tu pregunta: un título, un arranque, al menos dos fuentes citadas por su nombre, al menos una respuesta de tu entrevista en estilo indirecto, tu reflexión y un cierre, con al menos dos recursos retóricos. Puedes guardarlo y seguir otro día. Se guarda en tu Diario.",
      PROJECT_MODEL,
      project(700, 900, PROJECT_MODEL),
      PROJECT_CHECK,
      { maxChars: 8000, placeholder: "tu proyecto" },
    ),
    journal(
      "U89.L03.a05",
      CARD.investigar,
      "*Revisa* tu proyecto con las cinco pasadas y *escribe* qué cambiaste (40–400 palabras): al menos tres cambios (*cambié, quité, añadí, moví…*), cada uno con su porqué. Se guarda en tu Diario.",
      REVISION_MODEL,
      `^${words(40)}(?!(\\S+\\s+){410})${times(3, REVISION_VERB)}${times(3, "(porque|para que|para no|ya que|pues)")}${notCopy(REVISION_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: tres cambios o más, en primera persona (*cambié, quité, añadí…*), y tres razones (*porque, para que, ya que…*). Que los cambios estén de verdad en tu versión revisada queda «pendiente de revisión».",
      { placeholder: "Cambié… porque…" },
    ),
    wrapup(
      "U89.L03.a06",
      ["Proyecto: título, arranque, fuentes con nombre, la entrevista en estilo indirecto, tu reflexión y un cierre.", "Revisar es decidir: cada cambio, con su porqué."],
      ["Siguiente: la comprobación de nivel C2."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U89.L04 — Comprobación de nivel C2

const RULES_P = [
  "REGLAMENTO INTERIOR DE LOS MERCADOS PÚBLICOS DEL MUNICIPIO DE SANTA MARÍA (texto inventado para esta lección; no es un reglamento real). Artículo 12. El permiso de uso de cada local es personal e intransferible.",
  "Artículo 13. Los locatarios abrirán sus locales de martes a domingo, de las 7:00 a las 18:00 horas. Los lunes se destinarán a la limpieza general del inmueble.",
  "Artículo 14. El locatario que cediere, rentare o traspasare su local sin autorización previa y por escrito de la Administración perderá el permiso de uso, sin responsabilidad para esta.",
  "Artículo 15. La cuota mensual se cubrirá dentro de los primeros cinco días naturales de cada mes. El locatario que no acreditare el pago dentro de dicho plazo cubrirá un recargo del diez por ciento. Si el adeudo excediere de tres meses, se iniciará el procedimiento de revocación del permiso.",
  "Artículo 16. Queda prohibido colocar mercancía en los pasillos. Los productos deberán exhibirse dentro del local; la mercancía que obstruya el paso será retirada por el personal de la Administración.",
  "Artículo 17. Los locatarios conservarán los comprobantes de pago durante un año y los presentarán cuando la Administración lo requiera.",
];
const RULES = RULES_P.join(" ");
const STORY =
  "Cuando Elena volvió al pueblo, la casa que construyera su padre seguía en pie, aunque nadie la habitaba desde hacía veinte años. En la puerta había un letrero escrito a mano, con la letra temblorosa de su tía: «Quien hallare esta llave, que la devuelva a la familia Robles». Elena se rio: la llave la tenía ella, colgada del cuello desde el entierro. La metió en la cerradura y no giró. Probó otra vez, más despacio, como si la casa necesitara reconocerla. Nada. Una vecina se asomó por la barda. —Cambiaron la chapa hace años, mija —le dijo—. Su tía decía que, si usted volvía, ya sabría dónde buscar. Elena miró la maceta de geranios que su madre plantara el último verano antes de irse. Debajo, envuelta en un pañuelo, había una llave nueva y un papel doblado en cuatro: «Te esperé».";
const SIDEWALK =
  "Paso uno: localice una banqueta que ya exista. Construir una nueva es caro, lento y, sobre todo, innecesario: lo importante no es la banqueta, sino la inauguración. Paso dos: consiga un listón tricolor, unas tijeras enormes y tres fotógrafos; si sobra presupuesto, una carpa. Paso tres: pronuncie un discurso de cuarenta minutos sobre la movilidad del futuro, de preferencia mientras los peatones esperan para pasar. Paso cuatro: corte el listón con la sonrisa de quien acaba de cruzar el océano a nado. Paso cinco: retírese antes de que alguien camine por la banqueta y descubra el hoyo de siempre, que la comisión correspondiente sigue estudiando desde hace once años.";
const CHAT_LINES = [
  { who: "Chat de locatarios del Mercado Hidalgo · Pilar (puesto de quesos, de Madrid)", es: "Hola, majos. ¿Vosotros sabéis si con el reglamento nuevo tenemos que pagar la cuota otra vez? Es que pone «quien no acreditare el pago» y no me aclaro." },
  { who: "Facundo (verdulería, de Rosario)", es: "Che, yo entendí que si no pagás antes del día cinco te sacan el puesto. ¿Es así? Me tiene re preocupado." },
  { who: "Yarelis (jugos, de San Juan)", es: "Ay, mi amor, ¿y qué pasa con la mercancía en el pasillo? Yo tengo las chinas en una caja afuera del puesto, porque adentro no caben. ¿Me las van a quitar?" },
];
const CHECK_TEXTS: Block = {
  kind: "dialogue",
  lines: [
    ...RULES_P.map((es, i) => ({ who: i === 0 ? "Texto 1 · reglamento municipal" : `Texto 1 · art. ${12 + i}`, es })),
    { who: "Texto 2 · cuento · «La llave»", es: STORY },
    { who: "Texto 3 · columna satírica · «Instructivo para inaugurar una banqueta», por El Licenciado Sinfín", es: SIDEWALK },
    ...CHAT_LINES.map((l, i) => ({ who: i === 0 ? `Texto 4 · ${l.who}` : l.who, es: l.es })),
  ],
};
const AT_CHAT = (i: number): Block => ({ kind: "dialogue", lines: [CHAT_LINES[i]] });
const ironyLiteral = (answer: string) => ({ answer, feedback: "Así leída, es un instructivo de verdad. La columna exagera para criticar: ¿qué está criticando?", tag: "ironia-literal" });

const ESSAY_MODEL = [
  "¿Quién decide cómo se habla bien? Cuando llegué a México, creía que la respuesta estaba en un libro: la gramática que estudiaba en mi país, con sus reglas claras y sus excepciones en letra pequeña. Durante meses corregí en silencio a la gente que decía *haiga* o *ahorita lo vemos*, como si yo, que apenas empezaba, tuviera autoridad para hacerlo.",
  "Esa seguridad se rompió en una cocina. Una tarde, mi vecina me enseñó a hacer tamales y, mientras amasábamos, me explicó la diferencia entre *nixtamal* y *masa*, entre *hoja* y *totomoxtle*, con una precisión que ningún libro me había dado. Ella no habría pasado un examen de gramática; yo no habría pasado un examen de su cocina. Esa tarde entendí que hablar bien no es una sola cosa, sino muchas, y que cada una tiene sus propios maestros.",
  "Ahora bien, eso no quiere decir que todas las formas valgan lo mismo en todas partes. En una carta al banco, *haiga* me cerraría puertas, y fingir lo contrario sería ingenuo. La norma existe y tiene poder: decide quién consigue un trabajo, quién parece culto y quién parece descuidado. Lo que cambió en mí no es que dejara de ver la norma, sino que dejé de confundirla con la verdad. La norma es un acuerdo útil, no una medida del valor de las personas.",
  "Con el tiempo empecé a fijarme en otras escenas. En el mercado, el señor de la fruta me corregía con paciencia cuando yo pronunciaba *durazno* como mi profesora española; en la oficina, una compañera me pedía que revisara sus correos porque, según ella, yo escribía «más correcto». Me hacía gracia ese elogio, viniendo de alguien que hablaba su lengua desde siempre, y me hizo ver que la seguridad lingüística también se reparte de manera desigual.",
  "Me pregunto, entonces, quién firma ese acuerdo. Las academias lo escriben, las escuelas lo enseñan y los medios lo repiten, pero son los hablantes los que, poco a poco, lo cambian. Palabras que hace cincuenta años se consideraban errores hoy aparecen en el diccionario, y otras que eran elegantes hoy suenan antiguas. La lengua cambia desde abajo, y los diccionarios llegan después, a tomar nota.",
  "Antes buscaba una sola respuesta; ahora prefiero otra pregunta: no quién decide cómo se habla bien, sino para qué y para quién hablamos. Con mi vecina, en la cocina, hablar bien es nombrar cada cosa como ella la nombra; con el banco, es usar la forma que el banco espera. Moverme entre esos dos mundos no me parece una traición, sino una habilidad. Todavía no sé si algún día la sentiré como propia.",
].join(" ");
const OWN_FIGURE = `(?:(?=.*${CONTRAST})|${figures(1)})`;
const essay = (min: number, max: number, model: string) =>
  `^${words(min)}(?!(\\S+\\s+){${max + 20}})(?=.*${QUESTION})${FIRST_PERSON}${NUANCE}${OPEN_END}${OWN_FIGURE}${NO_CLOSED_THESIS}${NO_MARKER_WITHOUT_COMMA}${NO_CALQUE}${noCopyFrom(model)}${notCopy(model)}${LONG_TEXT}$`;
const ESSAY_CHECK =
  "Rúbricas E y J, lo que se comprueba ya: 400–600 palabras; una pregunta; la primera persona; un matiz (*ahora bien, no obstante…*); un cierre abierto; un recurso retórico más (una antítesis o una figura declarada); ninguna tesis cerrada; coma tras cada marcador inicial; ni calcos ni seis palabras seguidas del modelo. La profundidad y el estilo quedan «pendiente de revisión».";

const VENDOR =
  "Hi! I'm Ingrid, I'm opening the bread stall next to the juice stand next month. I don't read Spanish well yet. My cousin wants to run the stall when I travel in the summer. Can I keep my bread baskets in the aisle in the mornings? And how does the monthly fee work?";
const VENDOR_MODEL =
  "Hi Ingrid, welcome to the market! Three rules matter for you. First, your permit is personal: your cousin can only run the stall if the market office authorizes it in writing; if you hand it over without permission, you lose the permit. Second, nothing can stay in the aisle, so keep your baskets inside your stall or the staff will take them away. Third, pay the monthly fee in the first five days of each month. If you pay late, there is a 10% surcharge, and keep your receipts for a year.";
const PLAIN_MODEL =
  "Paga la cuota de tu local en los primeros cinco días de cada mes. Si pagas después, te cobran 10 % más. Si debes más de tres meses, el mercado puede empezar el trámite para quitarte el permiso. Guarda tus recibos un año, porque te los pueden pedir en cualquier momento.";
const OTHER_VARIETY = "(vosotros|vosotras|os|vuestro|vuestra|vuestros|vuestras|sabéis|tenéis|podéis|habéis|sois|estáis|vos|tenés|podés|querés|sabés|pagás|mirá|che|majo|majos|chinas)";
const T_PILAR =
  "Hola, Pilar. No, no hay que pagar otra vez. *Acreditar el pago* quiere decir demostrar que ya pagaste, o sea, enseñar tu recibo si te lo piden. Si pagaste en los primeros cinco días, nomás guarda el comprobante.";
const T_FACUNDO =
  "Tranquilo, Facundo, no te van a quitar el puesto por pagar después del día cinco. Te cobran un recargo del diez por ciento, y ya. El permiso solo corre peligro si debes más de tres meses.";
const T_YARELIS =
  "Sí, Yarelis, mejor mete la caja de naranjas a tu local, porque en el pasillo no se puede dejar mercancía y te la pueden retirar. Si no te cabe, pregúntale a la Administración si hay otro lugar.";

const L04: Lesson = {
  id: "U89.L04",
  slug: "u89-l04",
  title: "Comprobación de nivel C2",
  profile: "CP",
  minutes: "50–60",
  objective: "Demostrar sin ayuda, habilidad por habilidad, lo que pide el nivel C2. Nada se bloquea: cada habilidad dice «Logrado» o «Todavía no».",
  version: "1",
  after: ["U89.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U89.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de nivel C2",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas, todo en español salvo un mensaje en inglés. Cuatro partes que puedes hacer en días distintos: **comprensión lectora** (un reglamento municipal, un cuento y una columna satírica), **expresión escrita** (un ensayo de reflexión), **mediación** (el reglamento explicado en inglés a una vendedora nueva y dos artículos en lenguaje claro) e **interacción escrita** (el chat de los locatarios, en español mexicano). Cada habilidad se marca «Logrado» o «Todavía no» al 80 %. La comprensión auditiva espera el audio revisado y la expresión oral es práctica, así que todavía no se informan." },
        CHECK_TEXTS,
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    understand("U89.L04.a02", CARD.reglamento, "Lectura · Reglamento: ¿qué le pasa al locatario que deja su local a otra persona sin permiso?", CHECK_TEXTS, ["(perd|pierde|quit|revoc)", "(permiso|local|puesto)"], "Pierde el permiso de uso, si lo cede sin autorización de la Administración.", "Artículo 14: *perderá el permiso de uso*."),
    write("U89.L04.a03", G100, "Lectura · Reglamento: «El locatario que no **acreditare** el pago». *Escribe* el verbo marcado en español actual, con el mismo sentido.", ["acredite"], "Futuro de subjuntivo: hoy, *que no acredite*.", {
      activityType: "TM",
      direction: "receptiva",
      step: 5,
      placeholder: "en español actual",
      pattern: "^(el locatario que no )?(acredite|demuestre|compruebe)( el pago)?$",
      wrong: [{ answer: "acreditará", feedback: "Es subjuntivo, no futuro: *que no acredite*.", tag: "futuro-subj-lectura" }],
    }),
    write("U89.L04.a04", G101, "Lectura · Cuento: «la casa que **construyera** su padre». *Escribe* el verbo marcado en español actual, con el mismo sentido.", ["había construido"], "Aquí *construyera* es literario: *que su padre había construido*.", {
      activityType: "TM",
      direction: "receptiva",
      step: 5,
      placeholder: "el verbo",
      accepted: [{ answer: "construyó", feedback: "Se entiende; el sentido exacto es anterior: *había construido*." }],
      wrong: [{ answer: "construya", feedback: "No es un deseo ni una hipótesis: es un pasado literario, *había construido*.", tag: "ra-pluscuamperfecto-lectura" }],
    }),
    understand("U89.L04.a05", G101, "Lectura · Cuento: ¿qué dice el papel «Te esperé» sobre la tía, y qué sugiere el final?", CHECK_TEXTS, ["(esper|confi|cre[ií]a|sab[ií]a|segura)", "(volv|regres|llegar)"], "Que la tía la esperó todos esos años, segura de que Elena volvería, y le dejó la llave nueva donde solo ella la buscaría.", "Lo que no se dice: la tía confiaba en su regreso."),
    understand("U89.L04.a06", CARD.satira, "Lectura · Columna: ¿qué critica en realidad?", CHECK_TEXTS, ["(funcionari|pol[ií]tic|autoridad|gobierno|poder)", "(foto|inaugur|apariencia|imagen|no arregl|no resuelv|no hac|hoyo|discurso|presum)"], "A las autoridades que inauguran obras para la foto y no resuelven los problemas de verdad.", "La crítica está detrás de los pasos.", { wrong: [ironyLiteral("Explica cómo organizar la inauguración de una banqueta.")] }),
    understand("U89.L04.a07", G103, "Lectura · Columna: «corte el listón con la sonrisa de quien acaba de cruzar el océano a nado». ¿Qué recurso es y qué efecto tiene?", CHECK_TEXTS, ["(hip[eé]rbole|exager|comparaci[oó]n|s[ií]mil)", "(burla|rid[ií]cul|orgullo|presum|como si|logro|haza[ñn]a|iron|nada)"], "Una hipérbole: compara cortar un listón con una hazaña enorme, para burlarse del orgullo del funcionario por algo que no es nada.", "Hipérbole al servicio de la ironía."),
    understand("U89.L04.a08", P17, "Lectura · Columna: ¿qué sugiere el final sobre «la comisión correspondiente»?", CHECK_TEXTS, ["(nunca|no hace|no resuelv|no arregl|lent|once a[ñn]os|a[ñn]os|sigue igual|nada|no sirve)"], "Que no sirve para nada: lleva once años «estudiando» el hoyo y no lo arregla.", "Ironía: *estudiar* = no hacer nada."),
    own(
      "U89.L04.a09",
      CARD.identidad,
      "Escritura · *Escribe* un ensayo de reflexión (400–600 palabras) sobre una de estas preguntas: *¿Quién decide cómo se habla bien?* o *¿Se puede ser uno mismo en otra lengua?* Con una pregunta, tu experiencia, un matiz, un cierre abierto y al menos un recurso retórico más.",
      ESSAY_MODEL,
      essay(400, 600, ESSAY_MODEL),
      ESSAY_CHECK,
      { long: true, maxChars: 6000, placeholder: "tu ensayo" },
    ),
    own(
      "U89.L04.a10",
      CARD.mediar,
      `Mediación · Ingrid, una vendedora nueva, te escribe: «${VENDOR}» *Respóndele* en **inglés** (50–150 palabras) con lo que dice el reglamento: su primo, las canastas y la cuota.`,
      VENDOR_MODEL,
      `^${words(50)}(?!(\\S+\\s+){160})(?=.*(cousin|someone else|another person|anyone else))(?=.*(permission|authori[sz]|approv))(?=.*(lose|revoke|take (it|the stall|the permit) away))(?=.*(aisle|hallway|corridor|walkway))(?=.*(inside|within|in your stall))(?=.*(fee|pay))(?=.*(five|5|fifth))(?=.*(10|ten))(?=.*(the|your|you))${notCopy(VENDOR_MODEL)}${LONG_TEXT}$`,
      "Rúbrica I, lo que se comprueba ya: en inglés, el primo solo con autorización (si no, se pierde el permiso), nada en el pasillo, la cuota en los primeros cinco días y el recargo del 10 %.",
      { long: true, placeholder: "in English", scene: CHECK_TEXTS },
    ),
    own(
      "U89.L04.a11",
      CARD.claro,
      "Mediación · *Escribe* los artículos 15 y 17 en lenguaje claro para un cartel del mercado (30–130 palabras), de *tú*, en voz activa y sin fórmulas legales.",
      PLAIN_MODEL,
      `^${words(30)}(?!(\\S+\\s+){140})${keeps("(5|cinco)", "(10|diez)", "(tres|3) meses", "(recib|comprobante)", "(un|1) año")}${NO_LEGAL}${avoids("(locatarios?|adeudo|excediere|acreditare|revocaci[oó]n|dicho plazo|se cubrir[aá]|conservar[aá]n|requiera|cubrir[aá])")}${noCopyFrom(RULES)}${notCopy(PLAIN_MODEL)}${LONG_TEXT}$`,
      "Rúbrica I, lo que se comprueba ya: los datos (cinco días, 10 %, tres meses, guardar los recibos un año), sin fórmulas del reglamento (*locatario, adeudo, dicho plazo…*) y sin copiar seis palabras seguidas.",
      { long: true, placeholder: "el cartel en lenguaje claro", scene: CHECK_TEXTS },
    ),
    turn(
      "U89.L04.a12",
      CARD.reglamento,
      "Interacción · *Responde* a Pilar en español mexicano: aclara qué quiere decir *acreditar el pago*.",
      T_PILAR,
      `^${words(10)}(?=.*(recibo|comprobante|demostrar|demuestr|comprobar|compruebe|enseñ|mostrar|muestr))(?=.*(no hay que|no tienes que|no necesitas|no se paga|no pagas|no vuelves a pagar|no,|no\\.|otra vez no|de nuevo no))${avoids(OTHER_VARIETY)}${notCopy(T_PILAR)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: que no hay que pagar otra vez, que *acreditar* es demostrar (con el recibo), en español mexicano (sin *vosotros* ni *majos*).",
      { long: true, scene: AT_CHAT(0) },
    ),
    turn(
      "U89.L04.a13",
      CARD.reglamento,
      "Interacción · *Responde* a Facundo en español mexicano: ¿le quitan el puesto si paga después del día cinco?",
      T_FACUNDO,
      `^${words(10)}(?=.*(recargo|10|diez|m[aá]s caro|cobran m[aá]s|multa))(?=.*(tres meses|3 meses))${avoids(OTHER_VARIETY)}${notCopy(T_FACUNDO)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: el recargo (10 %) en lugar de perder el puesto, y el límite de tres meses, en español mexicano (sin *vos*, *pagás* ni *che*).",
      { long: true, scene: AT_CHAT(1) },
    ),
    turn(
      "U89.L04.a14",
      CARD.reglamento,
      "Interacción · *Responde* a Yarelis en español mexicano: ¿qué pasa con su caja en el pasillo?",
      T_YARELIS,
      `^${words(10)}(?=.*(dentro|adentro|en (tu|el|su) (local|puesto)|mete|meter))(?=.*(quit|retir|llev))(?=.*naranj)${avoids(OTHER_VARIETY)}${notCopy(T_YARELIS)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: que la caja va dentro del local y que en el pasillo se la pueden retirar, nombrando *naranjas* (lo que en Puerto Rico se dice *chinas*).",
      { long: true, scene: AT_CHAT(2) },
    ),
    wrapup(
      "U89.L04.a15",
      ["Comprobación de nivel C2 terminada: cada habilidad dice «Logrado» o «Todavía no».", "El camino principal termina aquí; sigue el mantenimiento: repasos espaciados, lecturas, tu Diario y el tutor."],
      ["Lo que haya que reforzar vuelve en tus repasos. ¡Felicidades por llegar hasta aquí!"],
    ),
  ],
};

export const UNIT_89: Unit = {
  id: "U89",
  slug: "u89",
  number: 89,
  level: "c2",
  course: "C2.2",
  title: "Proyecto final y comprobación de nivel C2",
  english: "Final project and C2 level check",
  purpose:
    "El camino principal termina con un proyecto propio: elegir una pregunta, leer, entrevistar a alguien y escribir un texto largo con fuentes y voz propia. Después, la comprobación de nivel C2 informa cada habilidad por separado.",
  note: "El proyecto se guarda en tu Diario y se puede hacer en varios días. Si entrevistas a alguien, pide permiso y no escribas datos personales. Todos los textos son originales; el reglamento es inventado.",
  lessons: [L01, L02, L03, L04],
};
