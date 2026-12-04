// Unit 78 — Lenguaje académico y especializado (Course C1.3, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §4, Unidad 78 (U78.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Academic and specialised writing: impersonal se, nominal style, the
// passive with ser, absolute constructions and the perfect infinitive (G98);
// common academic vocabulary and three fields (health, education, business,
// CC1-12); a 400–600 word report; and the C1.3 course check (U78.L04). The
// field is context, not a professional track (CU4). Hana's study, Lucía's
// report for «Ruedas Libres», the Toluca reading survey and the San Andrés
// library survey are invented, with invented data.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { noCopyFrom } from "./b2";
import { LONG_TEXT, NOMINAL, RUBRIC_NOTE_C1, interpret } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_78_CONTENT_KEY = "sobremesa-lesson-content-u78";

const G98 = "G98";
const G92 = "G92";

/** Catalogue senses practised in this unit. */
const CARD = {
  plantear: "avanzado-verbos-avanzados-2-plantear",
  abordar: "v-abordar-un-tema",
  analizar: "extra-verbos-1-analizar",
  evaluar: "avanzado-verbos-avanzados-3-evaluar",
  senalar: "medio-mas-verbos-3-senalar",
  destacar: "avanzado-verbos-avanzados-2-destacar",
  darCuenta: "v-dar-cuenta-de",
  enCuanto: "avanzado-adverbios-y-conectores-avanzados-en-cuanto-a",
  enLaMedida: "v-en-la-medida-en-que",
  aPartir: "avanzado-lenguaje-formal-a-partir-de",
  enfoque: "avanzado-ideas-y-pensamiento-enfoque",
  muestra: "avanzado-ciencia-y-salud-muestra",
  resultado: "medio-ideas-abstractas-resultado",
  conclusion: "v-conclusion",
  limitacion: "v-limitacion",
  propuesta: "v-propuesta",
  cabeSenalar: "avanzado-lenguaje-formal-cabe-senalar-que",
  seObserva: "v-se-observa-que",
  conviene: "v-conviene-destacar",
  trasHaber: "v-tras-haber-participio",
  unaVez: "v-una-vez-participio",
  diagnostico: "medio-salud-y-bienestar-diagnostico",
  tratamiento: "medio-salud-y-bienestar-tratamiento",
  seguimiento: "trabajo-servicio-al-cliente-seguimiento",
  prevencion: "avanzado-ciencia-y-salud-prevencion",
  aprendizaje: "avanzado-sustantivos-abstractos-1-aprendizaje",
  evaluacion: "v-evaluacion",
  planDeEstudios: "avanzado-educacion-plan-de-estudios",
  rezago: "v-rezago",
  rentabilidad: "v-rentabilidad",
  indicador: "v-indicador",
  meta: "medio-ideas-abstractas-meta",
  presupuesto: "medio-trabajo-y-oficina-presupuesto",
  encuesta: "avanzado-leyes-y-gobierno-encuesta",
  encuestado: "v-el-encuestado",
  deAcuerdo: "avanzado-lenguaje-formal-de-acuerdo-con",
  seRecomienda: "v-se-recomienda",
  objetivoInforme: "v-el-objetivo-de-este-informe-es",
  segunDatos: "trabajo-datos-y-reportes-segun-los-datos",
  informe: "medio-trabajo-y-oficina-informe",
  metodologia: "v-metodologia",
  fuente: "avanzado-medios-y-noticias-fuente",
};

const SPEAKING_NOTE = "Then present your results aloud in two minutes: speaking is practice for now (M6), and it will count once the voice check is ready.";

/** Impersonal academic forms: se observa, cabe señalar, se aplicaron… */
const IMPERSONAL =
  "(se observa|se observ[oó]|se aprecia|se constata|se constat[oó]|cabe (se[ñn]alar|destacar|mencionar|recordar|concluir)|conviene (destacar|se[ñn]alar|recordar)|se (registr[oó]|registraron|detect[oó]|detectaron|encontr[oó]|encontraron|aplic[oó]|aplicaron|realiz[oó]|realizaron|analiz[oó]|analizaron|consult[oó]|consultaron|entrevist[oó]|revis[oó]|revisaron|identific[oó]|identificaron)|se recomienda|se recomiendan|se sugiere|se propone|puede afirmarse|es posible afirmar)";
/** An absolute construction or a perfect infinitive (G98). */
const ABSOLUTE =
  "((tras|despu[eé]s de|antes de|por|al) haber [a-záéíóúñü]+(ado|ido|to|cho|sto|erto)|una vez [a-záéíóúñü]+(ad|id)[oa]s?|(^|[.;:] )(terminad|concluid|finalizad|realizad|revisad|analizad|aprobad|aplicad|cerrad|publicad|recibid|obtenid)[oa]s? (el|la|los|las) [^,.;]{1,50},)";
/** Nouns of the nominal style (U68) and of academic writing. */
const ACADEMIC_NOMINAL = `(${NOMINAL.slice(1, -1)}|an[aá]lisis|evaluaci[oó]n|aplicaci[oó]n|implementaci[oó]n|incremento|seguimiento|prevenci[oó]n|aprendizaje|colocaci[oó]n|difusi[oó]n|percepci[oó]n|distribuci[oó]n)`;
/** A cited source. */
const SOURCE = "(seg[uú]n (el|la|los|las|datos|un|una|cifras)|de acuerdo con|conforme a|con base en|(datos|cifras) (del|de la|de los|de las)|fuente)";
/** No tú in a report. Like b2.NO_TU, but *estas* without an accent is the demonstrative (*estas medidas*). */
const NO_TU = `(?!.*${at("(puedes|podr[ií]as|tienes|quieres|te|ti|t[uú]|tus|contigo|eres|estás|sabes|necesitas|debes)")})`;
/** Colloquial Mexican words that don't belong in a report. */
const NO_COLLOQ_AC = `(?!.*${at("(checar|checamos|chec[oó]|checaron|chamba|ahorita|porfa|qu[eé] onda|padr[ií]simo|muy padres?|chido|chidos|g[uü]ey|wey|neta|un buen de|un chorro|chavos|chavas|cel|s[uú]per|vimos|o sea)")})`;
const colloquial = (answer: string, feedback = "Colloquial words (*checamos, vimos, un buen de, el cel*) don't fit a report: *se revisaron, se observó, numerosos, el celular*.") => ({ answer, feedback, tag: "academico-coloquial" });
/** The parts of a report, each with its markers. */
const OBJECTIVE = "(el objetivo de (este|el presente) (informe|documento|estudio|trabajo) es|(este|el presente) informe (tiene (como|por) objetivo|busca|pretende)|objetivo)";
const METHOD = "(m[eé]todo|metodolog[ií]a|fuentes|se (aplic[oó]|aplicaron|realiz[oó]|realizaron|consult[oó]|consultaron|entrevist[oó]|revis[oó]|revisaron)|encuesta|entrevistas)";
const RESULTS = "(resultados|se observa|se observ[oó]|los datos (muestran|indican|revelan))";
const CONCLUDE_R = "(conclusi[oó]n|conclusiones|en suma|en definitiva|por todo lo anterior|puede afirmarse|cabe concluir)";
const RECOMMEND_R = "(se recomienda|se recomiendan|recomendaciones|se sugiere|se propone)";
/** Three sentences: at least two sentence ends before the last one. */
const THREE_SENTENCES = "(?=(.*?[.!?;] ){2})";

// ---------------------------------------------------------------------------
// U78.L01 — Rasgos del registro académico

const STUDY_P = [
  "Movilidad peatonal y calidad de las banquetas en el centro histórico de Puebla. Resumen. El presente estudio aborda la relación entre la calidad de las banquetas y la decisión de caminar en el centro histórico de Puebla. A partir de 120 entrevistas y de la observación de seis calles durante cuatro meses, se analizan los factores que favorecen o dificultan los desplazamientos a pie.",
  "Método. Las entrevistas fueron aplicadas entre marzo y junio a residentes, comerciantes, estudiantes y visitantes. Una vez transcritas las entrevistas, se clasificaron las respuestas en cinco categorías. Paralelamente, se contó el número de peatones por hora en cada calle, en tres horarios distintos.",
  "Resultados. Se observa que la distancia apenas aparece entre los motivos para no caminar: solo el 8 % de los entrevistados la menciona. En cambio, el 64 % señala el mal estado de las banquetas como el principal obstáculo. Cabe señalar que en las dos calles con banquetas anchas y sin obstáculos, el flujo peatonal fue tres veces mayor que en las calles vecinas, a pesar de contar con un número similar de comercios. Conviene destacar, asimismo, el caso de las personas mayores de setenta años: la mayoría afirma haber reducido sus visitas al centro por temor a una caída.",
  "Discusión. Tras haber comparado estos resultados con la bibliografía, planteamos que la calidad de la banqueta funciona como una condición previa: en la medida en que no se garantiza un recorrido seguro, otros factores, como la cercanía o la oferta comercial, pierden peso. Una limitación del estudio es el tamaño de la muestra, que no permite generalizar los resultados a otras ciudades.",
  "Conclusión. Los datos dan cuenta de que la mejora de las banquetas es una medida prioritaria para fomentar la movilidad peatonal. Terminada esta primera fase, el estudio se ampliará a Oaxaca y Querétaro.",
];
const STUDY_BLOCK: Block = {
  kind: "dialogue",
  lines: STUDY_P.map((es, i) => ({ who: i === 0 ? `Hana · resumen de su estudio (1/${STUDY_P.length})` : `(${i + 1}/${STUDY_P.length})`, es })),
};
const MY_PROJECT =
  "El presente proyecto aborda el uso de la biblioteca de la escuela. A partir de una encuesta a cincuenta alumnos, se observa que la mayoría solo la visita durante los exámenes. Una vez analizados los datos, se propondrán nuevos horarios.";

const L01: Lesson = {
  id: "U78.L01",
  slug: "u78-l01",
  title: "Rasgos del registro académico",
  profile: "CO",
  minutes: "14–16",
  objective: "Recognise and use impersonal forms, nominal style, absolute constructions and the perfect infinitive in academic texts.",
  version: "1",
  after: ["U77.L04"],
  activities: [
    {
      id: "U78.L01.a01",
      kind: "explain",
      step: 1,
      title: "Lo que no se dice «yo»",
      concepts: [G98, G92, CARD.seObserva, CARD.cabeSenalar, CARD.conviene, CARD.aPartir, CARD.unaVez, CARD.trasHaber, CARD.muestra, CARD.limitacion, CARD.plantear],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Se observa que… · Cabe señalar que… · Conviene destacar…", en: "impersonal: the data speak, not «I»; planteamos (modest we) is also used" },
            { es: "la mejora de las banquetas", en: "nominal style (Unit 68): a noun instead of a verb" },
            { es: "Las entrevistas fueron aplicadas en marzo.", en: "passive with ser: what was done matters, not who did it" },
            { es: "Terminado el análisis, … · Una vez transcritas las entrevistas, …", en: "absolute construction: the participle agrees with its noun" },
            { es: "Tras haber revisado la bibliografía, …", en: "perfect infinitive: what happened before" },
          ],
        },
        STUDY_BLOCK,
        { kind: "note", text: "**In English:** absolute constructions (*terminado el análisis* = once the analysis was finished) and the perfect infinitive (*tras haber revisado* = after having reviewed) are typical of academic Spanish. The participle agrees: *terminad**as** las encuestas*, never *terminado las encuestas*; and after *haber*, always a participle: *tras haber revis**ado***, never *tras haber revisó*." },
      ],
    },
    pick("U78.L01.a02", CARD.unaVez, "«Una vez transcritas las entrevistas, se clasificaron las respuestas.» ¿Qué rasgo es?", ["Una construcción absoluta: el participio concuerda con «las entrevistas»", "Un infinitivo compuesto"], 0, "*Transcritas* agrees with *las entrevistas*: feminine plural.", { scene: STUDY_BLOCK }),
    pick("U78.L01.a03", CARD.trasHaber, "«Tras haber comparado estos resultados con la bibliografía, planteamos…» ¿Qué rasgo es?", ["Un infinitivo compuesto: lo que pasó antes", "Una pasiva con ser"], 0, "*Haber* + participle after *tras*: first they compared, then they proposed.", { scene: STUDY_BLOCK }),
    pick("U78.L01.a04", G98, "«Las entrevistas fueron aplicadas entre marzo y junio.» ¿Por qué la pasiva con ser?", ["Importan las entrevistas, no quién las aplicó", "Porque suena más coloquial"], 0, "The passive with *ser* leaves the agent out; *se aplicaron las entrevistas* is also possible.", { scene: STUDY_BLOCK }),
    interpret("U78.L01.a05", CARD.resultado, "Según el estudio, ¿cuál es el principal obstáculo para caminar en el centro?", STUDY_BLOCK, ["(banqueta|sidewalk|pavement)"], "El mal estado de las banquetas (lo menciona el 64 %), no la distancia.", "The state of the sidewalks: 64%, against 8% for distance."),
    interpret("U78.L01.a06", CARD.limitacion, "¿Qué limitación reconoce el estudio, y qué consecuencia tiene?", STUDY_BLOCK, ["(muestra|sample|tama[ñn]o|size|peque[ñn]|small)", "(generaliz|otras ciudades|other cities|no (se )?puede|can.?t|cannot|aplicar|apply)"], "El tamaño de la muestra: no permite generalizar los resultados a otras ciudades.", "A small sample: the results can't be generalised to other cities."),
    write("U78.L01.a07", CARD.unaVez, "*Transforma* con una construcción absoluta: «Cuando terminaron las encuestas, se analizaron los datos.»", ["Terminadas las encuestas, se analizaron los datos.", "Una vez terminadas las encuestas, se analizaron los datos."], "*Terminadas las encuestas, …*: the participle agrees with *las encuestas*.", {
      long: true,
      placeholder: "la oración transformada",
      pattern: "^(una vez )?(terminadas|concluidas|finalizadas) las encuestas,? se analizaron los datos$",
      wrong: [{ answer: "Terminado las encuestas, se analizaron los datos.", feedback: "The participle agrees with its noun: *terminad**as** las encuestas*.", tag: "absoluta-concordancia" }],
    }),
    write("U78.L01.a08", CARD.trasHaber, "*Transforma* con *tras haber* + participio: «Después de que revisamos la bibliografía, planteamos la hipótesis.»", ["Tras haber revisado la bibliografía, planteamos la hipótesis."], "*Tras haber revisado…*: after *haber*, the participle.", {
      long: true,
      placeholder: "la oración transformada",
      pattern: "^(tras|despu[eé]s de) haber revisado la bibliograf[ií]a,? (planteamos|se plante[oó]) la hip[oó]tesis$",
      wrong: [{ answer: "Tras haber revisó la bibliografía, planteamos la hipótesis.", feedback: "After *haber*, a participle: *tras haber revis**ado***.", tag: "infinitivo-compuesto-forma" }],
    }),
    write("U78.L01.a09", CARD.unaVez, "*Transforma* con *una vez* + participio: «Cuando se revisaron los datos, se corrigieron tres errores.»", ["Una vez revisados los datos, se corrigieron tres errores."], "*Una vez revisados los datos, …*", {
      long: true,
      placeholder: "la oración transformada",
      pattern: "^(una vez )?revisados los datos,? se corrigieron tres errores$",
      wrong: [{ answer: "Una vez revisado los datos, se corrigieron tres errores.", feedback: "The participle agrees: *revisad**os** los datos*.", tag: "absoluta-concordancia" }],
    }),
    write("U78.L01.a10", CARD.trasHaber, "*Transforma* con *tras haber* + participio: «Después de que entrevistamos a ochenta personas, ampliamos la muestra.»", ["Tras haber entrevistado a ochenta personas, ampliamos la muestra."], "*Tras haber entrevistado a ochenta personas, …*", {
      long: true,
      placeholder: "la oración transformada",
      pattern: "^(tras|despu[eé]s de) haber entrevistado a (ochenta|80) personas,? (ampliamos|se ampli[oó]) la muestra$",
      wrong: [{ answer: "Después de haber entrevistamos a ochenta personas, ampliamos la muestra.", feedback: "After *haber*, a participle: *haber entrevist**ado***.", tag: "infinitivo-compuesto-forma" }],
    }),
    write("U78.L01.a11", G98, "*Transforma* con una construcción absoluta: «Cuando se aprobó el proyecto, se contrató a dos asistentes.»", ["Aprobado el proyecto, se contrató a dos asistentes.", "Una vez aprobado el proyecto, se contrató a dos asistentes."], "*Aprobado el proyecto, …*", {
      long: true,
      placeholder: "la oración transformada",
      pattern: "^(una vez )?aprobado el proyecto,? se contrat[oó] a dos asistentes$",
      wrong: [{ answer: "Una vez que aprobaron el proyecto, se contrató a dos asistentes.", feedback: "Still a clause with a conjugated verb: *aprobado el proyecto, …*", tag: "absoluta-ausente" }],
    }),
    write("U78.L01.a12", CARD.seObserva, "*Reescribe* en registro académico, con formas impersonales: «Checamos los datos y vimos que la gente casi no camina.»", ["Se revisaron los datos y se observó que la gente apenas camina."], "*Se revisaron los datos y se observó que…*", {
      long: true,
      placeholder: "la oración en registro académico",
      pattern: `^${NO_COLLOQ_AC}(?=.*${at("(se (revisaron|analizaron|examinaron|verificaron|comprobaron) los datos|una vez (revisados|analizados) los datos|tras haber (revisado|analizado) los datos|(revisados|analizados) los datos|los datos (fueron )?(revisados|analizados))")})(?=.*${at("(se observ[oó]|se observa|se constat[oó]|se aprecia|se detect[oó]|cabe se[ñn]alar|se comprob[oó]|muestran|indican)")})(?=.*camin)${PARA}$`,
      wrong: [colloquial("Checamos los datos y vimos que la gente casi no camina.")],
    }),
    own(
      "U78.L01.a13",
      G98,
      "*Escribe* tres oraciones sobre un proyecto tuyo (de trabajo, de estudio o de tu comunidad) en registro académico: al menos una forma impersonal y una construcción absoluta o un infinitivo compuesto.",
      MY_PROJECT,
      `^${words(20)}(?!(\\S+\\s+){120})${THREE_SENTENCES}(?=.*${at(IMPERSONAL)})(?=.*${ABSOLUTE})${NO_COLLOQ_AC}${notCopy(MY_PROJECT)}${PARA}$`,
      "What counts: three sentences, 20–120 words, an impersonal form (*se observa, cabe señalar…*) and an absolute construction or a perfect infinitive (*una vez analizados…, tras haber revisado…*), with no colloquial words.",
      { long: true, placeholder: "tres oraciones" },
    ),
    wrapup(
      "U78.L01.a14",
      ["Academic register: impersonal forms, nouns, the passive with ser.", "*Terminadas las encuestas, …* (the participle agrees); *tras haber revisado…* (always a participle)."],
      ["Next: the vocabulary of academic writing and of your field."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U78.L02 — Vocabulario académico y de tu campo

const ACADEMIC_WORD = "(plante[a-záéíóúñü]*|abord[a-záéíóúñü]*|analiz[a-záéíóúñü]*|an[aá]lisis|evalu[a-záéíóúñü]*|se[ñn]al[a-záéíóúñü]*|destac[a-záéíóúñü]*|da cuenta|dan cuenta|dar cuenta|en cuanto a|en la medida en que|a partir de|enfoque|muestra|limitaci[oó]n|propuesta|cabe se[ñn]alar|se observa)";
const FIELD_MODEL =
  "En el área de atención a clientes de mi empresa, uno de los principales problemas es el tiempo de respuesta. A partir de los reportes del último trimestre, se observa que el 30 % de las solicitudes tarda más de tres días en resolverse. En cuanto a las causas, cabe señalar la falta de personal en los turnos de la tarde y la ausencia de un indicador claro de seguimiento. Es necesario analizar este problema, en la medida en que afecta directamente la rentabilidad del área.";

const L02: Lesson = {
  id: "U78.L02",
  slug: "u78-l02",
  title: "Vocabulario académico y de tu campo",
  profile: "PE",
  minutes: "12–14",
  objective: "Use common academic vocabulary and the words of one field: health, education or business.",
  version: "1",
  after: ["U78.L01"],
  activities: [
    {
      id: "U78.L02.a01",
      kind: "explain",
      step: 2,
      title: "Palabras para todos los campos",
      concepts: [CARD.plantear, CARD.abordar, CARD.analizar, CARD.evaluar, CARD.senalar, CARD.destacar, CARD.darCuenta, CARD.enCuanto, CARD.enLaMedida, CARD.aPartir, CARD.enfoque, CARD.muestra, CARD.resultado, CARD.conclusion, CARD.limitacion, CARD.propuesta, CARD.diagnostico, CARD.tratamiento, CARD.seguimiento, CARD.prevencion, CARD.aprendizaje, CARD.evaluacion, CARD.planDeEstudios, CARD.rezago, CARD.rentabilidad, CARD.indicador, CARD.meta, CARD.presupuesto],
      blocks: [
        { kind: "text", text: "**Común a todos los campos:** *plantear, abordar, analizar, evaluar, señalar, destacar, dar cuenta de, en cuanto a, en la medida en que, a partir de; el enfoque, la muestra, el resultado, la conclusión, la limitación, la propuesta.*" },
        {
          kind: "examples",
          items: [
            { es: "El estudio aborda la relación entre el sueño y el aprendizaje.", en: "abordar = to address (not dirigir, a calque)" },
            { es: "En cuanto a los resultados, cabe destacar…", en: "as for the results" },
            { es: "Los datos dan cuenta de un cambio.", en: "the data show a change" },
            { es: "Salud: el diagnóstico, el tratamiento, el seguimiento, la prevención", en: "health" },
            { es: "Educación: el aprendizaje, la evaluación, el plan de estudios, el rezago", en: "education (el rezago = falling behind)" },
            { es: "Empresa: la rentabilidad, el indicador, la meta, el presupuesto", en: "business" },
          ],
        },
        { kind: "note", text: "**In English:** you practise all three fields; your reviews give more weight to the one closest to «mi mundo». The field is context for the language, not a separate track (CU4)." },
      ],
    },
    pick("U78.L02.a02", CARD.abordar, "«El estudio ___ la relación entre el sueño y el aprendizaje.»", ["aborda", "dirige"], 0, "*Abordar* un tema; *dirigir* is a calque of *to address*.", { wrong: { 1: { feedback: "*Dirigir un problema* is a calque of *address*: *abordar*.", tag: "colocacion-calco" } } }),
    pick("U78.L02.a03", CARD.darCuenta, "«Los datos ___ un cambio importante en los hábitos de lectura.»", ["dan cuenta de", "se dan cuenta de"], 0, "*Dar cuenta de* = to show, account for; *darse cuenta de* = to realise (a person does that, not data)."),
    write("U78.L02.a04", CARD.abordar, "*Completa* (registro académico): «El presente estudio ___ la relación entre el ejercicio y el estrés.»", ["aborda", "analiza", "examina", "estudia"], "*El estudio aborda / analiza…*", { placeholder: "el verbo", wrong: [{ answer: "dirige", feedback: "A calque of *address*: *aborda*.", tag: "colocacion-calco" }] }),
    write("U78.L02.a05", CARD.enCuanto, "*Completa* (as for): «___ los resultados, cabe destacar el aumento de la participación.»", ["En cuanto a", "Con respecto a", "Respecto a", "En lo que respecta a"], "*En cuanto a los resultados, …*", { placeholder: "las palabras" }),
    write("U78.L02.a06", CARD.enLaMedida, "*Completa* (to the extent that): «El programa funciona ___ los padres participan.»", ["en la medida en que"], "*En la medida en que…*", { placeholder: "las palabras" }),
    write("U78.L02.a07", CARD.aPartir, "*Completa* (based on): «___ 300 encuestas, se analizan los hábitos de lectura.»", ["A partir de", "Con base en"], "*A partir de 300 encuestas, …*", { placeholder: "las palabras" }),
    write("U78.L02.a08", CARD.diagnostico, "*Completa* (salud): «Un ___ temprano permite empezar el tratamiento a tiempo.»", ["diagnóstico"], "*Un diagnóstico temprano…*", { placeholder: "la palabra" }),
    write("U78.L02.a09", CARD.seguimiento, "*Completa* (salud, follow-up): «Después de la operación, el ___ del paciente es mensual.»", ["seguimiento"], "*El seguimiento del paciente…*", { placeholder: "la palabra" }),
    write("U78.L02.a10", CARD.rezago, "*Completa* (educación, falling behind): «El ___ escolar es mayor en las zonas rurales.»", ["rezago"], "*El rezago escolar…*", { placeholder: "la palabra" }),
    write("U78.L02.a11", CARD.evaluacion, "*Completa* (educación, assessment): «La ___ no debería limitarse a un examen final.»", ["evaluación"], "*La evaluación…*", { placeholder: "la palabra" }),
    write("U78.L02.a12", CARD.rentabilidad, "*Completa* (empresa, profitability): «La ___ del negocio bajó un 10 % este año.»", ["rentabilidad"], "*La rentabilidad del negocio…*", { placeholder: "la palabra" }),
    write("U78.L02.a13", CARD.indicador, "*Completa* (empresa): «El principal ___ de éxito es el número de clientes nuevos.»", ["indicador"], "*El principal indicador…*", { placeholder: "la palabra" }),
    own(
      "U78.L02.a14",
      CARD.plantear,
      "*Describe* un problema de tu campo (salud, educación, empresa u otro) en registro académico (80–130 palabras), con al menos dos palabras académicas de la lección.",
      FIELD_MODEL,
      `^${words(80)}(?!(\\S+\\s+){130})${times(2, ACADEMIC_WORD)}${NO_COLLOQ_AC}${NO_TU}${notCopy(FIELD_MODEL)}${LONG_TEXT}$`,
      "What counts: 80–130 words, at least two academic words (*abordar, en cuanto a, a partir de, cabe señalar…*), no colloquial words and no *tú*.",
      { long: true, placeholder: "tu descripción", wrong: [colloquial("En mi chamba el problema es que checamos los pedidos bien tarde y los clientes se enojan un buen. O sea, hay que contratar más gente.", "That's how you'd tell a colleague; in a report: *en cuanto a…, se observa que…*, and no *chamba, checamos, un buen, o sea*.")] },
    ),
    wrapup(
      "U78.L02.a15",
      ["*Abordar, plantear, dar cuenta de, en cuanto a, en la medida en que, a partir de.*", "Three fields: health, education, business; your reviews favour your own."],
      ["Next: writing a report."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U78.L03 — Informe

const LUCIA_P = [
  "Informe: uso de la ciclovía de la avenida Juárez durante su primer año.",
  "Objetivo. El objetivo de este informe es evaluar el uso de la ciclovía de la avenida Juárez a un año de su inauguración, así como identificar los principales obstáculos para su uso cotidiano.",
  "Método y fuentes. Entre agosto y octubre, la organización Ruedas Libres aplicó una encuesta a 350 personas que circulan por la avenida, tanto ciclistas como peatones y automovilistas. Asimismo, se realizaron conteos de bicicletas en tres puntos de la ciclovía, en horarios de mañana, tarde y noche. Se consultaron, además, los datos de accidentes viales publicados por la Secretaría de Movilidad del municipio.",
  "Resultados. De acuerdo con los conteos, el número de bicicletas por día pasó de 420 en el primer mes a 1,150 en octubre, lo que representa un aumento de casi el triple. Según la encuesta, el 58 % de los encuestados usa la ciclovía al menos tres veces por semana, principalmente para ir al trabajo o a la escuela. Se observa, sin embargo, una diferencia importante entre horarios: después de las ocho de la noche, el uso cae un 70 %. Al preguntar por los motivos, el 46 % de los encuestados menciona la falta de iluminación y el 31 %, la inseguridad en los cruces. Cabe señalar que, de acuerdo con la Secretaría de Movilidad, los accidentes con ciclistas en la avenida disminuyeron un 40 % respecto al año anterior.",
  "Conclusiones. Los datos dan cuenta de que la ciclovía ha sido aceptada por una parte importante de la población y de que su construcción ha contribuido a la reducción de accidentes. No obstante, su uso sigue limitado a las horas de luz. Una vez analizados los resultados, puede afirmarse que la principal barrera no es la falta de interés, sino la percepción de inseguridad en la noche. Una limitación de este informe es que la encuesta se aplicó solo en la avenida Juárez, por lo que sus conclusiones no pueden generalizarse a otras ciclovías de la ciudad.",
  "Recomendaciones. Se recomienda, en primer lugar, la instalación de luminarias a lo largo de toda la ciclovía, con prioridad en los tramos donde se registró menor uso nocturno. En segundo lugar, se recomienda la colocación de semáforos para ciclistas en los cuatro cruces con mayor tránsito. Finalmente, se sugiere repetir este estudio dentro de un año, con el fin de evaluar el efecto de estas medidas y de ampliar la muestra a otras zonas de la ciudad.",
];
const LUCIA = LUCIA_P.join(" ");
const LUCIA_BLOCK: Block = {
  kind: "dialogue",
  lines: LUCIA_P.map((es, i) => ({ who: i === 0 ? `Lucía · informe para Ruedas Libres (1/${LUCIA_P.length})` : `(${i + 1}/${LUCIA_P.length})`, es })),
};
/** The report's own content: its method and results (not the formulas any report shares). */
const LUCIA_BODY = LUCIA_P.slice(2, 4).join(" ");
const REPORT_PATTERN = (min: number, max: number) =>
  `^${words(min)}(?!(\\S+\\s+){${max}})(?=.*${at(OBJECTIVE)})(?=.*${at(RESULTS)})(?=.*${at(CONCLUDE_R)})(?=.*${at(RECOMMEND_R)})${times(2, IMPERSONAL)}(?=.*${ABSOLUTE})(?=.*${at(SOURCE)})${NO_TU}${NO_COLLOQ_AC}`;
const REPORT_CHECK =
  "Rubric H, points checked now: 400–600 words; an objective, the method or sources, results, conclusions and recommendations, each with its markers; at least two impersonal forms (*se observa, cabe señalar*), two nouns of the nominal style, an absolute construction or a perfect infinitive, a cited source (*según, de acuerdo con*), a *se recomienda*; no *tú* and no colloquial words; nothing copied from Lucía's report. Objectivity in the results (no opinion until the recommendations) is «pendiente de revisión».";

const L03: Lesson = {
  id: "U78.L03",
  slug: "u78-l03",
  title: "Informe",
  profile: "ES",
  minutes: "25–30",
  objective: "Write a 400–600 word report with the structure and the register of academic or professional writing.",
  version: "1",
  after: ["U78.L02"],
  activities: [
    {
      id: "U78.L03.a01",
      kind: "explain",
      step: 4,
      title: "Seis partes",
      concepts: [CARD.informe, CARD.objetivoInforme, CARD.metodologia, CARD.encuesta, CARD.encuestado, CARD.deAcuerdo, CARD.segunDatos, CARD.seRecomienda, CARD.fuente, CARD.conclusion],
      blocks: [
        { kind: "text", text: "**Título · objetivo · método o fuentes · resultados · conclusiones · recomendaciones.** Los resultados dan datos con su fuente (*según la encuesta, de acuerdo con*), sin opinión; la opinión llega en las recomendaciones (*se recomienda…*)." },
        LUCIA_BLOCK,
        { kind: "text", text: "**Rúbrica H:** 400–600 palabras; las seis partes con sus marcadores; al menos dos formas impersonales (*se observa, cabe señalar*), dos nominalizaciones, una construcción absoluta o un infinitivo compuesto, una fuente citada, un *se recomienda*; sin *tú* ni coloquialismos." },
        { kind: "note", text: `**In English:** write about your own topic (your work, your school, your neighbourhood), with data you know or a small survey of your own. ${SPEAKING_NOTE} ${RUBRIC_NOTE_C1}` },
      ],
    },
    build("U78.L03.a02", CARD.informe, "*Ordena* las partes de un informe.", ["Objetivo", "Método y fuentes", "Resultados", "Conclusiones", "Recomendaciones"], "Objective, method, results, conclusions, recommendations (after the title)."),
    pick("U78.L03.a03", CARD.resultado, "En los resultados: «Los resultados son muy padres y demuestran que teníamos razón.» ¿Qué problema tiene?", ["Opinión y registro coloquial donde van datos", "Ninguno: es un resultado"], 0, "Results give data with a source: *según la encuesta, el 58 %…*", { wrong: { 1: { feedback: "*Muy padres* is colloquial, and *teníamos razón* is an opinion: results give data.", tag: "academico-coloquial" } } }),
    pick("U78.L03.a04", CARD.seRecomienda, "¿Dónde va «Se recomienda instalar luminarias en toda la ciclovía»?", ["En las recomendaciones", "En los resultados"], 0, "A proposal, not a finding: the last part."),
    own(
      "U78.L03.a05",
      CARD.informe,
      "*Escribe* un informe (400–600 palabras) sobre un tema que conozcas: objetivo, método o fuentes, resultados con datos, conclusiones y recomendaciones.",
      LUCIA,
      `${REPORT_PATTERN(400, 620)}(?=.*${at(METHOD)})${times(2, ACADEMIC_NOMINAL)}${noCopyFrom(LUCIA_BODY)}${notCopy(LUCIA)}${LONG_TEXT}$`,
      REPORT_CHECK,
      { long: true, maxChars: 5000, placeholder: "tu informe" },
    ),
    wrapup(
      "U78.L03.a06",
      ["A report: objective, method, results with sources, conclusions, recommendations.", "Data without opinion in the results; *se recomienda* at the end."],
      ["Next: the C1.3 course check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U78.L04 — Comprobación del curso C1.3

const TEEN_STUDY =
  "La lectura por gusto en adolescentes: resultados de una encuesta en tres secundarias de Toluca. El estudio, realizado por el colectivo Páginas Abiertas, aborda los hábitos de lectura de 540 estudiantes de entre doce y quince años. A partir de un cuestionario y de veinte entrevistas, se observa que el 61 % de los estudiantes lee por gusto al menos una vez por semana, aunque la mayoría lo hace en el celular y no en libros impresos. Cabe señalar que la lectura por gusto disminuye con la edad: pasa del 74 % en primer grado al 48 % en tercero. Los autores sostienen que esta caída no se explica por la falta de interés, sino por la carga de tareas y por la idea, muy extendida entre los propios estudiantes, de que leer «no sirve para la escuela». Una vez analizadas las entrevistas, el estudio propone integrar la lectura libre en el horario escolar, sin exámenes ni resúmenes obligatorios. Como limitación, los autores reconocen que la muestra incluye solo escuelas urbanas.";
const MARINA =
  "Marina cerró el libro cuando escuchó la llave en la puerta. Lo metió debajo de la almohada, junto al celular, y abrió el cuaderno de matemáticas en cualquier página. Su papá asomó la cabeza. —¿Ya terminaste la tarea? —Ya casi. Él asintió y cerró la puerta. Marina esperó a oír sus pasos en la escalera. ¿Por qué tenía que esconderlo? No era nada malo. Era una novela de piratas, de las de su abuelo, con las hojas amarillas y una dedicatoria que nadie había leído en cuarenta años. Volvió a sacarla. En la página ciento doce, el capitán acababa de perder el barco, y ella no podía dejarlo ahí, solo, en medio del mar.";
const CHECK_TEXTS: Block = {
  kind: "dialogue",
  lines: [
    { who: "Texto 1 · resumen de un estudio", es: TEEN_STUDY },
    { who: "Texto 2 · fragmento de un cuento", es: MARINA },
  ],
};
const LIBRARY_DATA: Block = {
  kind: "examples",
  items: [
    { es: "Encuesta sobre la biblioteca municipal de San Andrés (octubre): 200 personas de 15 a 70 años", en: "the data for your report (invented)" },
    { es: "72 % no la ha visitado en el último año", en: "" },
    { es: "Motivos: cierra a las 6 p. m. (48 %), no sabe qué ofrece (30 %), el lugar es incómodo (15 %)", en: "" },
    { es: "80 % de quienes la usan son estudiantes", en: "" },
    { es: "64 % la visitaría si abriera los sábados", en: "" },
  ],
};
const PUNCT_C = "El estudio, realizado en tres secundarias, muestra una caída en la lectura; sin embargo, los autores no la atribuyen al desinterés. Tres factores la explican: la carga de tareas, el celular y la falta de tiempo.";
const LIBRARY_REPORT =
  "Informe sobre el uso de la biblioteca municipal de San Andrés. Objetivo. El presente informe tiene como objetivo analizar por qué la biblioteca municipal recibe pocos visitantes y proponer medidas para aumentar su uso. Método. En octubre se aplicó una encuesta a 200 habitantes del municipio, de entre quince y setenta años, en la plaza principal y en las dos escuelas secundarias. " +
  "Resultados. Según la encuesta, el 72 % de los encuestados no ha visitado la biblioteca en el último año. Entre los motivos, destaca el horario: casi la mitad de las personas que no la visitan (48 %) señala que cierra demasiado temprano, a las seis de la tarde, cuando muchos siguen en el trabajo o en la escuela. Un 30 % afirma no saber qué servicios ofrece, y un 15 % considera que el espacio es incómodo. Cabe señalar que el 80 % de los usuarios actuales son estudiantes, lo que indica que la biblioteca no ha logrado atraer a otros grupos de la población. Se observa, además, un interés claro por un cambio de horario: el 64 % de los encuestados afirma que la visitaría si abriera los sábados. " +
  "Conclusiones. Una vez analizados los datos, puede afirmarse que el problema principal no es la falta de interés por la lectura, sino el horario y la falta de difusión. La biblioteca funciona hoy casi exclusivamente como un espacio para hacer tareas, y su oferta es poco conocida. Una limitación de este informe es que la encuesta no incluyó a personas de las comunidades rurales del municipio. " +
  "Recomendaciones. En primer lugar, se recomienda la ampliación del horario hasta las ocho de la noche y la apertura los sábados por la mañana. En segundo lugar, se sugiere una campaña de difusión en redes sociales y en las escuelas, con información sobre los servicios disponibles. Finalmente, se recomienda repetir la encuesta dentro de seis meses, con el fin de evaluar el efecto de estas medidas.";

const L04: Lesson = {
  id: "U78.L04",
  slug: "u78-l04",
  title: "Comprobación del curso C1.3",
  profile: "CP",
  minutes: "30–35",
  objective: "Show, on your own, what you can do with long texts at C1: read a study and a story, punctuate, write in academic register and write a brief report.",
  version: "1",
  after: ["U78.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U78.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación del curso C1.3",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas ni glosas, en dos partes. **Parte 1 (lectura):** cinco preguntas sobre un estudio y un fragmento literario. **Parte 2 (escritura):** puntuar un párrafo, cuatro transformaciones al registro académico y un informe breve. Cada parte se marca «Logrado» o «Todavía no» al 80 %. Nada se bloquea: puedes seguir y repasar." },
        CHECK_TEXTS,
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    interpret("U78.L04.a02", CARD.resultado, "Texto 1: según los autores, ¿por qué disminuye la lectura por gusto con la edad?", CHECK_TEXTS, ["(tarea|homework|carga|workload|no sirve|useless|not useful|doesn.?t help|escuela|school)"], "Por la carga de tareas y porque los estudiantes creen que leer «no sirve para la escuela», no por falta de interés.", "Homework, and the idea that reading «doesn't help at school»; not lack of interest."),
    interpret("U78.L04.a03", CARD.segunDatos, "Texto 1: ¿qué dato muestra esa disminución?", CHECK_TEXTS, ["(74|48|setenta y cuatro|cuarenta y ocho)"], "Pasa del 74 % en primer grado al 48 % en tercero.", "From 74% in first year to 48% in third."),
    interpret("U78.L04.a04", CARD.limitacion, "Texto 1: ¿qué limitación reconocen los autores, y por qué importa?", CHECK_TEXTS, ["(urban|rural|ciudad|city|cities|muestra|sample)"], "Que la muestra incluye solo escuelas urbanas: los resultados quizá no valen para las zonas rurales.", "Only urban schools: the results may not hold in rural areas."),
    interpret("U78.L04.a05", CARD.resultado, "Texto 2: ¿por qué esconde Marina el libro? ¿Qué sugiere el texto?", CHECK_TEXTS, ["(tarea|homework|matem|math|pap[aá]|father|dad|rega[ñn]|scold|perder el tiempo|wast|no (le )?dejan|not allowed|escuela|school|culpa|guilt|no sirve|useless|cuaderno|notebook)"], "Porque su papá espera que esté haciendo la tarea: el texto sugiere que en su casa leer por gusto se ve como perder el tiempo, como dice el estudio.", "Her father expects homework; reading for pleasure seems not to count, like in the study."),
    interpret("U78.L04.a06", "v-el-estilo-indirecto-libre", "Texto 2: ¿quién narra, y qué recurso aparece en «¿Por qué tenía que esconderlo? No era nada malo.»?", CHECK_TEXTS, ["(tercera|third)", "(indirecto libre|free indirect|pensamiento|thought|piensa|thinks|se pregunta|asks herself|her mind|su mente|su voz|her voice)"], "Un narrador en tercera persona, cercano a Marina; esas preguntas son sus pensamientos en estilo indirecto libre.", "Third person, close to Marina; her thoughts in free indirect style."),
    write("U78.L04.a07", CARD.unaVez, "*Puntúa*: «El estudio realizado en tres secundarias muestra una caída en la lectura sin embargo los autores no la atribuyen al desinterés Tres factores la explican la carga de tareas el celular y la falta de tiempo»", [PUNCT_C], "An aside between commas (or none), a semicolon or full stop before *sin embargo* and a comma after it, and a colon before the list.", {
      long: true,
      keepPunctuation: true,
      placeholder: "el texto puntuado",
      pattern: "^el estudio(, realizado en tres secundarias,| realizado en tres secundarias) muestra una ca[ií]da en la lectura(; | ?\\. )sin embargo, los autores no la atribuyen al desinter[eé]s\\. tres factores la explican: la carga de tareas, el celular y la falta de tiempo\\.?$",
      wrong: [
        { answer: "El estudio, realizado en tres secundarias, muestra una caída en la lectura, sin embargo, los autores no la atribuyen al desinterés. Tres factores la explican: la carga de tareas, el celular y la falta de tiempo.", feedback: "Two sentences joined by *sin embargo*: a semicolon before it.", tag: "punto-y-coma-ausente" },
        { answer: "El estudio, realizado en tres secundarias, muestra una caída en la lectura; sin embargo los autores no la atribuyen al desinterés. Tres factores la explican: la carga de tareas, el celular y la falta de tiempo.", feedback: "A comma after the marker: *sin embargo, los autores…*", tag: "marcador-sin-coma" },
      ],
    }),
    write("U78.L04.a08", CARD.unaVez, "*Transforma* con una construcción absoluta: «Cuando terminaron las entrevistas, los autores escribieron el informe.»", ["Terminadas las entrevistas, los autores escribieron el informe.", "Una vez terminadas las entrevistas, los autores escribieron el informe."], "*Terminadas las entrevistas, …*", {
      long: true,
      placeholder: "la oración transformada",
      pattern: "^(una vez )?(terminadas|concluidas|finalizadas|realizadas) las entrevistas,? los autores (escribieron|redactaron) el informe$",
      wrong: [{ answer: "Terminado las entrevistas, los autores escribieron el informe.", feedback: "The participle agrees: *terminad**as** las entrevistas*.", tag: "absoluta-concordancia" }],
    }),
    write("U78.L04.a09", CARD.trasHaber, "*Transforma* con *tras haber* + participio: «Después de que leyeron los cuestionarios, propusieron cambios.»", ["Tras haber leído los cuestionarios, propusieron cambios."], "*Tras haber leído…*", {
      long: true,
      placeholder: "la oración transformada",
      pattern: "^(tras|despu[eé]s de) haber (le[ií]do|revisado|analizado) los cuestionarios,? propusieron cambios$",
      wrong: [{ answer: "Tras haber leyeron los cuestionarios, propusieron cambios.", feedback: "After *haber*, a participle: *haber leído*.", tag: "infinitivo-compuesto-forma" }],
    }),
    write("U78.L04.a10", CARD.seObserva, "*Reescribe* en registro académico, con una forma impersonal: «Vimos que los chavos leen un buen de cosas en el cel.»", ["Se observó que los adolescentes leen mucho en el celular."], "*Se observó que los adolescentes leen mucho en el celular.*", {
      long: true,
      placeholder: "la oración en registro académico",
      pattern: `^${NO_COLLOQ_AC}(?=.*${at("(se observ[oó]|se observa|se constat[oó]|se aprecia|se detect[oó]|cabe se[ñn]alar|los datos (muestran|indican))")})(?=.*${at("(adolescentes|j[oó]venes|estudiantes|alumnos)")})(?=.*(celular|tel[eé]fono|dispositivo|pantalla|m[oó]vil))${PARA}$`,
      wrong: [colloquial("Vimos que los chavos leen un buen de cosas en el cel.")],
    }),
    write("U78.L04.a11", G92, "*Reescribe* con un sustantivo (*la ampliación…*): «Las bibliotecas escolares abrieron más horas y por eso los alumnos leyeron más.»", ["La ampliación del horario de las bibliotecas escolares aumentó la lectura de los alumnos."], "*La ampliación del horario… aumentó la lectura…*", {
      long: true,
      placeholder: "la oración con un sustantivo",
      pattern: `^(?=.*${at("(la ampliaci[oó]n|el aumento|la extensi[oó]n)")})(?=.*biblioteca)(?=.*(lectura|leer|le[ií]an|leyeron))(?!.*${at("abrieron")})${PARA}$`,
    }),
    own(
      "U78.L04.a12",
      CARD.informe,
      "*Escribe* un informe breve (300–400 palabras) con los datos de la encuesta: objetivo, resultados con su fuente, conclusiones y recomendaciones.",
      LIBRARY_REPORT,
      `${REPORT_PATTERN(300, 420)}${notCopy(LIBRARY_REPORT)}${LONG_TEXT}$`,
      "Rubric H, points checked now: 300–400 words; an objective, results with a source (*según la encuesta*), conclusions and recommendations (*se recomienda*); two impersonal forms; an absolute construction or a perfect infinitive; no *tú* and no colloquial words.",
      { long: true, maxChars: 5000, placeholder: "tu informe", scene: LIBRARY_DATA },
    ),
    wrapup(
      "U78.L04.a13",
      ["C1.3 course check done: reading a study and a story, punctuation, academic register and a brief report.", "Each part says «Logrado» or «Todavía no»; anything to reinforce comes back in your reviews."],
      ["Next: the C1 level check (Unit 79)."],
    ),
  ],
};

export const UNIT_78: Unit = {
  id: "U78",
  slug: "u78",
  number: 78,
  level: "c1",
  course: "C1.3",
  title: "Lenguaje académico y especializado",
  english: "Academic and specialised language",
  purpose:
    "Read and write academic and professional texts: impersonal forms, nominal style, absolute constructions and the perfect infinitive, the common academic vocabulary and that of one field, and a report with objective, method, results, conclusions and recommendations.",
  note: "The field (health, education, business) is context for the language, not a professional track (CU4). The studies and surveys are invented.",
  lessons: [L01, L02, L03, L04],
};
