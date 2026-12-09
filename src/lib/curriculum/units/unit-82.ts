// Unit 82 — Recursos retóricos (Course C2.1, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §2, Unidad 82 (U82.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Naming and using rhetorical devices (G103): figures of meaning (metaphor,
// metonymy, hyperbole, litotes) in a chronicle of a night at la Merced, then
// figures of construction (parallelism, antithesis, chiasmus, anaphora,
// rhetorical question) in Dr. Salgado's graduation speech, then the
// learner's own toast (rubric J). The technical names help to talk about a
// text, but no comprehension answer requires them (doc §G). In the learner's
// own texts, figures the rules cannot see are declared in parentheses, as
// rubric J asks; the ones they can see (a question, a repeated opening, a
// repeated word, a pair of opposites) must really be there. The chronicle,
// the speech, the toast and the column are originals written for Sobremesa;
// the only real quotation is Benito Juárez's 1867 sentence.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { build, notCopy, own, words, wrapup, write } from "./a1";
import { noCopyFrom } from "./b2";
import { LONG_TEXT, keeps } from "./c1";
import { CONTRAST, FIGURE_NAMES, OPEN_CLOSE, QUESTION, RUBRIC_NOTE_C2, anaphora, declared, figures, repeatedWord, understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_82_CONTENT_KEY = "sobremesa-lesson-content-u82";

const G103 = "G103";

/** Catalogue senses practised in this unit. */
const CARD = {
  metafora: "v-la-metafora",
  metonimia: "v-la-metonimia",
  hiperbole: "v-la-hiperbole",
  paralelismo: "v-el-paralelismo",
  antitesis: "v-la-antitesis",
  discurso: "v-el-discurso",
  brindis: "v-el-brindis",
  litote: "v-la-litote",
  quiasmo: "v-el-quiasmo",
  anafora: "v-la-anafora",
  pregunta: "v-la-pregunta-retorica",
  enumeracion: "v-la-enumeracion",
  figurado: "v-el-sentido-figurado",
  literal: "v-el-sentido-literal",
  veinte: "avanzado-expresiones-naturales-ya-me-cayo-el-veinte",
  ganas: "medio-expresiones-con-tener-hacer-y-dar-echarle-ganas",
  brindar: "avanzado-verbos-avanzados-1-brindar",
  mercado: "ciudad-mercado",
};

/** A text as numbered paragraphs, under one heading. */
const paragraphs = (heading: string, ps: string[]): Block => ({
  kind: "dialogue",
  lines: ps.map((es, i) => ({ who: i === 0 ? `${heading} (1/${ps.length})` : `(${i + 1}/${ps.length})`, es })),
});

// ---------------------------------------------------------------------------
// U82.L01 — Metáfora y metonimia

const CHRONICLE_P = [
  "A las tres de la mañana, cuando el resto de la ciudad apenas respira, la Merced ya tiene el corazón acelerado. Los camiones llegan de Puebla, de Michoacán, de Veracruz, y vomitan cajas y cajas de jitomate, de cebolla, de mango, de chile poblano. Aquí no duerme nadie: ni los diableros, ni las marchantas, ni los gatos.",
  "Don Arturo lleva cuarenta años en el mismo puesto de chiles secos. Tiene las manos de cuero y una voz que rompe la madrugada: «¡Pásele, güerita, pásele!». Dice que ha visto pasar mil generaciones de clientes, y uno casi le cree.",
  "A su lado, doña Toña vende flores. Su puesto es un incendio de cempasúchil en noviembre y un mar de rosas en febrero. «Aquí vivimos del campo», dice, «aunque el campo nunca venga a la ciudad».",
  "A las cinco llegan las cocineras de las fondas. No compran jitomates: compran la comida de toda una colonia. Cada caja que sale de aquí terminará, horas después, en un plato de oficina, en una mesa de familia, en la lonchera de un niño.",
  "El mercado no es bonito, y tampoco pretende serlo. No es poca cosa, sin embargo, alimentar a una ciudad de veinte millones. El piso huele a fruta machucada, a diésel, a café de olla; los pasillos son ríos de gente que no se detienen.",
  "Cuando sale el sol, la Merced cambia de piel. Llegan las señoras con su bolsa del mandado, los turistas con su cámara, los estudiantes con hambre. Los que trabajaron toda la noche se retiran sin aplausos: la ciudad desayuna sin saber a quién se lo debe.",
  "Le pregunto a don Arturo si no está cansado. Se ríe: «Cansado está el que no tiene trabajo». Y vuelve a gritar, como si la noche apenas empezara.",
];
const CHRONICLE = paragraphs("Crónica · «La ciudad que no duerme»", CHRONICLE_P);
const STREET_MODEL =
  "Mi calle es un río angosto entre edificios viejos (metáfora). En las mañanas, toda la cuadra desayuna tamales de la esquina (metonimia), y a las ocho el tráfico ya tiene los nervios de punta (metáfora). En la noche, los vecinos sacan sillas a la banqueta y platican hasta tarde.";

const L01: Lesson = {
  id: "U82.L01",
  slug: "u82-l01",
  title: "Metáfora y metonimia",
  profile: "CO",
  minutes: "12–14",
  objective: "Identificar y explicar la metáfora, la metonimia, la hipérbole y la lítote en textos y en expresiones de todos los días.",
  version: "1",
  after: ["U81.L04"],
  activities: [
    {
      id: "U82.L01.a01",
      kind: "explain",
      step: 1,
      title: "Decir una cosa con otra",
      concepts: [G103, CARD.metafora, CARD.metonimia, CARD.hiperbole, CARD.litote, CARD.figurado, CARD.literal, CARD.ganas],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Mi abuela es un roble.", en: "metáfora: dice que es fuerte, comparándola sin *como*" },
            { es: "Se tomó una copa.", en: "metonimia: el recipiente por lo que contiene" },
            { es: "Leí a Rulfo.", en: "metonimia: el autor por su obra" },
            { es: "Te lo dije mil veces.", en: "hipérbole: exagera para insistir" },
            { es: "No es tonto.", en: "lítote: dice «es listo» negando lo contrario" },
          ],
        },
        { kind: "text", text: "La **metáfora** nombra una cosa con el nombre de otra que se le parece. Si aparece *como* (*fuerte como un roble*), es una **comparación**, no una metáfora. La **metonimia** nombra una cosa con otra que está junto a ella: el recipiente, el lugar, el autor (*la Casa Blanca anunció* = el gobierno de Estados Unidos). La **hipérbole** exagera; la **lítote** afirma negando lo contrario." },
        { kind: "note", text: "Están en el habla de todos los días: *ya me cayó el veinte*, *échale ganas* (esfuérzate), *el corazón de la ciudad*. Leerlas en **sentido literal** es el error más común (*figura-literal*). Los nombres te sirven para hablar del texto, pero ninguna respuesta los exige: «compara dos cosas sin decir *como*» vale igual que «metáfora»." },
      ],
    },
    pick("U82.L01.a02", CARD.metafora, "«Mi abuela es un roble.» ¿Qué es?", ["Una metáfora: dice que es fuerte, sin usar *como*.", "Una comparación: usa *como*.", "Una hipérbole: exagera una cantidad."], 0, "Nombra a la abuela con el nombre del árbol: metáfora."),
    pick("U82.L01.a03", CARD.metafora, "«Es fuerte como un roble.» ¿Es una metáfora?", ["No: es una comparación, porque dice *como*.", "Sí: compara a una persona con un árbol."], 0, "Con *como* (o *igual que, parece*) es una comparación o símil.", { wrong: { 1: { feedback: "Compara, sí, pero con *como*: eso es una comparación (símil). La metáfora dice *es un roble*." } } }),
    pick("U82.L01.a04", CARD.metonimia, "«Se tomó una copa en la boda.» ¿Qué se tomó en realidad?", ["El vino: el recipiente por lo que contiene (metonimia).", "La copa de cristal."], 0, "Metonimia: *la copa* por lo que hay dentro.", { wrong: { 1: { feedback: "Eso es leerlo al pie de la letra: se tomó lo que había en la copa.", tag: "figura-literal" } } }),
    pick("U82.L01.a05", CARD.hiperbole, "«¡Te lo he dicho mil veces!» ¿Qué quiere decir?", ["Que lo ha dicho muchas veces y está harta: exagera (hipérbole).", "Que lo ha dicho exactamente mil veces."], 0, "Hipérbole: el número no es un dato, es insistencia.", { wrong: { 1: { feedback: "Nadie las contó: *mil veces* es una exageración para insistir.", tag: "figura-literal" } } }),
    pick("U82.L01.a06", CARD.litote, "«Tu hermano no es nada tonto, eh.» ¿Qué dice en realidad?", ["Que es muy listo: niega lo contrario (lítote).", "Que no es tonto, pero tampoco listo."], 0, "Lítote: negar lo contrario para afirmar, a veces con fuerza.", { wrong: { 1: { feedback: "La lítote afirma: *no es nada tonto* = es muy listo.", tag: "figura-literal" } } }),
    pick("U82.L01.a07", CARD.metonimia, "«La Casa Blanca anunció nuevas medidas.» ¿Quién las anunció?", ["El gobierno de Estados Unidos: el edificio por quien trabaja en él.", "Los que viven en una casa pintada de blanco."], 0, "Metonimia: el lugar por las personas.", { wrong: { 1: { feedback: "Es el edificio del gobierno: el lugar por las personas (metonimia).", tag: "figura-literal" } } }),
    pick("U82.L01.a08", CARD.veinte, "«Ya me cayó el veinte.» ¿Qué quiere decir?", ["Que por fin entendí algo.", "Que se me cayó una moneda de veinte."], 0, "Viene de los teléfonos públicos: cuando caía la moneda de veinte centavos, se hacía la llamada. Hoy es una imagen fija: por fin entendí.", { wrong: { 1: { feedback: "Es una expresión mexicana en sentido figurado: por fin entendí.", tag: "figura-literal" } } }),
    {
      id: "U82.L01.a09",
      kind: "explain",
      step: 2,
      title: "Una crónica de madrugada",
      concepts: [CARD.mercado],
      blocks: [
        { kind: "text", text: "Lee la crónica de una noche en un mercado de la Merced, en el centro de la Ciudad de México. Casi cada oración dice una cosa con otra. Después te preguntamos qué dicen las imágenes en realidad y qué efecto buscan." },
        CHRONICLE,
        { kind: "note", text: "*Diablero*: el que carga mercancía en un *diablito* (carretilla de dos ruedas). *Marchanta*: la vendedora o la clienta de siempre en el mercado. *Machucada*: aplastada." },
      ],
    },
    understand("U82.L01.a10", CARD.figurado, "«La Merced ya tiene el corazón acelerado»: ¿qué dice en realidad esta imagen?", CHRONICLE, ["(activ|movimiento|trabaj|mucha gente|ajetre|ocupad|lleno|llena|despiert|ritmo|prisa|r[aá]pido|vida|vivo)"], "Que a esa hora el mercado ya está lleno de movimiento y de trabajo, como un cuerpo con el pulso rápido.", "Metáfora: el mercado es un cuerpo; su corazón acelerado es la actividad de la madrugada."),
    understand("U82.L01.a11", CARD.metafora, "«Tiene las manos de cuero»: ¿qué dice del vendedor?", CHRONICLE, ["(dur[ao]s?|[aá]sper|grues|callos|curtid|gastad|maltratad|resecas|trabaj)"], "Que tiene las manos duras y gastadas por cuarenta años de trabajo.", "Metáfora: no son de cuero; son duras como el cuero, por el trabajo.", { not: "(guantes|de cuero de verdad|son de cuero)" }),
    understand("U82.L01.a12", CARD.metafora, "«Su puesto es un incendio de cempasúchil»: ¿qué hay en realidad, y qué efecto busca la imagen?", CHRONICLE, ["(flor|cempas)", "(much[oa]s?|lleno|llena|tant[oa]s|montones|cantidad|abundan|brill|intens|naranja|amarill|color)"], "Muchísimas flores de cempasúchil, de un naranja intenso: la imagen transmite el color y la abundancia, como si el puesto ardiera.", "Metáfora: el color naranja de tantas flores juntas parece fuego."),
    understand("U82.L01.a13", CARD.litote, "«No es poca cosa alimentar a una ciudad de veinte millones»: ¿qué opina el cronista del trabajo del mercado?", CHRONICLE, ["(important|much[oa]|gran|enorme|dif[ií]cil|admir|m[eé]rito|valor|impresionante|esencial|necesari)"], "Que es un trabajo enorme e importante; lo dice negando lo contrario (*no es poca cosa*), una lítote.", "Lítote: *no es poca cosa* = es muchísimo."),
    understand("U82.L01.a14", CARD.metonimia, "«La ciudad desayuna sin saber a quién se lo debe»: ¿quién desayuna, y qué critica el cronista?", CHRONICLE, ["(gente|habitantes|personas|capitalinos|chilangos|todos|todo el mundo|quienes viven|los que viven|vecinos)", "(no (lo |les )?(sabe|saben|conoce|conocen|reconoce|reconocen|agradece|agradecen|piensa|piensan|valora|valoran)|ignor|sin (saber|reconocer|agradecer)|invisib|nadie (sabe|agradece|reconoce|piensa|valora)|olvid)"], "La gente que vive en la ciudad (la ciudad por sus habitantes, metonimia); critica que nadie reconoce el trabajo nocturno del mercado.", "Metonimia: *la ciudad* = sus habitantes. La crítica: el trabajo de la noche es invisible."),
    own(
      "U82.L01.a15",
      CARD.metafora,
      "*Describe* tu calle (30–120 palabras) con **dos metáforas y una metonimia** tuyas. Después de cada una, escribe su nombre entre paréntesis: «(metáfora)», «(metonimia)».",
      STREET_MODEL,
      `^${words(30)}(?!(\\S+\\s+){130})(?=(?:.*?${declared(FIGURE_NAMES.metafora)}){2})(?=.*${declared(FIGURE_NAMES.metonimia)})${notCopy(STREET_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: 30–120 palabras, dos metáforas y una metonimia marcadas entre paréntesis. Si las imágenes funcionan queda «pendiente de revisión».",
      { long: true, placeholder: "tu calle, con tus figuras" },
    ),
    wrapup(
      "U82.L01.a16",
      ["Metáfora: una cosa con el nombre de otra, sin *como*. Metonimia: una cosa por otra que está junto a ella (*una copa, la Casa Blanca*).", "Hipérbole: exagerar para insistir. Lítote: afirmar negando lo contrario (*no es poca cosa*)."],
      ["Después: las figuras que construyen un discurso, *llegaron con dudas, salen con respuestas*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U82.L02 — Paralelismo, antítesis, quiasmo

const SPEECH_P = [
  "Buenas tardes a las familias, a los maestros y, sobre todo, a ustedes, que hoy terminan. ¿Quién no ha dudado, alguna vez, de llegar a este día? ¿Quién no ha escrito una tesis a las tres de la mañana, con el café frío y la fe todavía más fría?",
  "Hace dos años llegaron con dudas; hoy salen con respuestas. Llegaron solos; hoy salen juntos. Llegaron sabiendo lo que querían estudiar; hoy salen sabiendo, por fin, lo que no saben.",
  "Esta maestría no les enseñó a tener razón. Les enseñó algo más difícil: a escuchar. Porque el buen investigador no busca datos para defender sus ideas: busca ideas para entender los datos.",
  "Queremos una universidad que escuche, una universidad que cuide, una universidad que recuerde de dónde viene. Y queremos egresados que hagan lo mismo en cada oficina, en cada aula, en cada comunidad a la que lleguen.",
  "Benito Juárez dijo en 1867 que «el respeto al derecho ajeno es la paz». Pocas frases han envejecido tan bien. Hoy les pido una versión pequeña: respeten la idea ajena, sobre todo cuando no la compartan.",
  "Hoy no termina nada: hoy empieza todo. Vayan, equivóquense, pregunten. Y cuando alguien les diga que ya saben suficiente, recuerden la primera pregunta de esta tarde: ¿quién no ha dudado? Felicidades.",
];
const SPEECH = paragraphs("Discurso de la doctora Beatriz Salgado · graduación de la maestría de Hana", SPEECH_P);
const WEDDING_MODEL = "Ayer eran dos caminos; hoy son un solo camino (antítesis). Que se cuiden en los días buenos y se cuiden más en los días malos (paralelismo).";

const L02: Lesson = {
  id: "U82.L02",
  slug: "u82-l02",
  title: "Paralelismo, antítesis, quiasmo",
  profile: "CO",
  minutes: "12–14",
  objective: "Identificar y explicar las figuras de construcción (paralelismo, antítesis, quiasmo, anáfora, pregunta retórica) en un discurso.",
  version: "1",
  after: ["U82.L01"],
  activities: [
    {
      id: "U82.L02.a01",
      kind: "explain",
      step: 1,
      title: "Figuras que dan ritmo",
      concepts: [G103, CARD.paralelismo, CARD.antitesis, CARD.quiasmo, CARD.anafora, CARD.pregunta, CARD.enumeracion, CARD.discurso],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Llegamos con dudas, salimos con respuestas; llegamos solos, salimos juntos.", en: "paralelismo (la misma estructura) y antítesis (ideas opuestas)" },
            { es: "Comer para vivir, no vivir para comer.", en: "quiasmo: A-B / B-A, en orden cruzado" },
            { es: "Queremos una ciudad que escuche, una ciudad que cuide, una ciudad que recuerde.", en: "anáfora: se repite el principio" },
            { es: "¿Quién no ha esperado un camión bajo la lluvia?", en: "pregunta retórica: no espera respuesta" },
            { es: "En cada oficina, en cada aula, en cada comunidad.", en: "enumeración: una lista que da amplitud" },
          ],
        },
        { kind: "text", text: "Estas figuras dan ritmo y hacen que una idea se recuerde. Una frase célebre de la historia de México lo muestra: *El respeto al derecho ajeno es la paz* (Benito Juárez, 1867). En exceso, en cambio, suenan a discurso vacío: cinco figuras en un párrafo cansan (*retorica-exceso*)." },
        { kind: "note", text: "El paralelismo no es repetir por repetir: repite una **estructura** (*llegaron con… / salen con…*) para que el contraste o la suma se note." },
      ],
    },
    {
      id: "U82.L02.a02",
      kind: "explain",
      step: 2,
      title: "Un discurso de graduación",
      concepts: [CARD.discurso],
      blocks: [{ kind: "text", text: "La doctora Beatriz Salgado habla en la graduación de la maestría de Hana. Léelo buscando las figuras." }, SPEECH],
    },
    pick("U82.L02.a03", CARD.paralelismo, "«Llegaron con dudas; hoy salen con respuestas.» ¿Qué figuras hay?", ["Paralelismo con antítesis: la misma estructura con ideas opuestas.", "Quiasmo: el orden se cruza."], 0, "*Llegaron con X / salen con Y*: misma estructura (paralelismo); *dudas / respuestas*: opuestos (antítesis)."),
    pick("U82.L02.a04", CARD.quiasmo, "«El buen investigador no busca datos para defender sus ideas: busca ideas para entender los datos.» ¿Qué figura es?", ["Quiasmo: datos… ideas / ideas… datos, en orden cruzado.", "Anáfora: repite el principio de cada frase."], 0, "A-B / B-A: *datos → ideas*, *ideas → datos*."),
    pick("U82.L02.a05", CARD.anafora, "«Una universidad que escuche, una universidad que cuide, una universidad que recuerde.» ¿Qué figura es?", ["Anáfora: repite *una universidad que* al principio.", "Antítesis: contrapone ideas opuestas."], 0, "La repetición al principio de cada parte es la anáfora."),
    pick("U82.L02.a06", CARD.pregunta, "«¿Quién no ha dudado, alguna vez, de llegar a este día?» ¿Qué espera la doctora?", ["Nada: es una pregunta retórica, todos saben la respuesta.", "Que alguien levante la mano y conteste."], 0, "Pregunta retórica: busca complicidad, no respuesta.", { wrong: { 1: { feedback: "No espera respuesta: es una pregunta retórica.", tag: "figura-literal" } } }),
    pick("U82.L02.a07", CARD.antitesis, "«Hoy no termina nada: hoy empieza todo.» ¿Qué figura es?", ["Antítesis: *termina / empieza*, *nada / todo*.", "Metonimia."], 0, "Dos pares de opuestos en una sola frase: antítesis."),
    understand("U82.L02.a08", CARD.antitesis, "¿Qué contrapone la antítesis «Llegaron solos; hoy salen juntos»?", SPEECH, ["(sol[oa]s?|aislad|individual|sin conocer|no se conoc)", "(junt|grupo|compañer|comunidad|amig|unid|equipo|acompañ)"], "Cómo llegaron, sin conocerse, con cómo salen: unidos, como grupo.", "*Solos / juntos*: la maestría los convirtió en comunidad."),
    understand("U82.L02.a09", CARD.anafora, "¿Por qué la doctora repite «una universidad que…»? ¿Qué efecto tiene?", SPEECH, ["(ritmo|[eé]nfasis|insist|subray|recuerd|memori|fuerza|intens|reforz|destac|important|suma|acumul)"], "Para dar ritmo e insistir: cada repetición suma un valor (escuchar, cuidar, recordar) y la idea se queda en la memoria.", "Anáfora: la repetición marca el ritmo y acumula."),
    understand("U82.L02.a10", CARD.pregunta, "¿Por qué el discurso termina con la misma pregunta del principio?", SPEECH, ["(principio|inicio|empez|apertura|primer|vuelv|regres|c[ií]rculo|redond|une|conect|cierr|enlaz)"], "Para cerrar el círculo: vuelve a la imagen del principio, el discurso se siente completo y la pregunta se recuerda.", "Apertura y cierre conectados: lo que se repite al final se recuerda."),
    understand("U82.L02.a11", CARD.discurso, "La doctora cita a Juárez y luego dice «respeten la idea ajena». ¿Qué hace con la frase célebre?", SPEECH, ["(adapt|aplic|versi[oó]n|cambi|transform|lleva|actualiz|imita|parecid|reformul|basa|inspir)", "(idea|opini|pensa|creencia)"], "La adapta: pasa del *derecho ajeno* a la *idea ajena*, para aplicarla a la vida académica de quienes se gradúan.", "Una sentencia célebre, transformada para este público."),
    write("U82.L02.a12", G103, "*Completa* el quiasmo: «Hay que comer para vivir, no ___ para comer.»", ["vivir"], "*Comer para vivir / vivir para comer*: orden cruzado.", { activityType: "TS", step: 5, placeholder: "la palabra" }),
    write("U82.L02.a13", G103, "*Completa* el quiasmo: «No vivimos para trabajar: trabajamos para ___.»", ["vivir"], "*Vivir → trabajar / trabajar → vivir*.", { activityType: "TS", step: 5, placeholder: "la palabra" }),
    write("U82.L02.a14", G103, "*Completa* el quiasmo: «Hay que pensar lo que se dice, y no decir lo que se ___.»", ["piensa"], "*Pensar… dice / decir… piensa*: el orden se cruza.", { activityType: "TS", step: 5, placeholder: "la palabra", accepted: [{ answer: "piense", feedback: "También funciona; lo más común es *lo que se piensa*." }] }),
    own(
      "U82.L02.a15",
      CARD.paralelismo,
      "*Escribe* dos frases memorables para el brindis de la boda de Toño y Mariana, con **paralelismo o quiasmo** (y, si quieres, una antítesis). Marca cada figura entre paréntesis.",
      WEDDING_MODEL,
      `^${words(10)}(?!(\\S+\\s+){80})(?=${repeatedWord()})${figures(1)}${notCopy(WEDDING_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: una palabra que se repite (el paralelismo o el quiasmo la necesitan) y al menos una figura marcada entre paréntesis; si marcas una antítesis, los opuestos deben estar ahí. Si la frase se recuerda queda «pendiente de revisión».",
      { long: true, placeholder: "tus dos frases" },
    ),
    wrapup(
      "U82.L02.a16",
      ["Paralelismo: la misma estructura. Antítesis: ideas opuestas. Quiasmo: A-B / B-A.", "Anáfora: repetir el principio. Pregunta retórica: no espera respuesta. Una figura por párrafo; más cansa."],
      ["Después: tu propio discurso, el brindis de Lucía en el café de doña Chayo."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U82.L03 — Un discurso

const FLAT = "El café estuvo cerrado tres meses por la remodelación. Hubo mucho polvo y mucho ruido. Ahora ya está terminado y los clientes pueden volver.";
const FLAT_MODEL = "Durante tres meses, el café tuvo polvo en lugar de pan y ruido en lugar de música. Hoy vuelve el pan, vuelve la música y vuelven ustedes: el café estuvo cerrado, pero hoy está abierto para todos.";
const TOAST_MODEL = [
  "Hace tres meses, estas mesas estaban cubiertas de polvo, y muchos nos preguntábamos si el café de doña Chayo volvería a abrir sus puertas. Hoy estamos aquí, con una taza en la mano, y la respuesta está a la vista.",
  "¿Quién de ustedes no ha pasado por esta esquina en los últimos meses y se ha asomado por la ventana, con un poco de miedo? (pregunta retórica) Yo lo hice casi todos los días, de camino al trabajo, y cada vez me iba con la misma pregunta: ¿y si no vuelve a abrir? Veía andamios, cubetas, cables, costales de cemento y, en medio de todo, a doña Chayo con su delantal, dando órdenes como si siguiera sirviendo cafés (enumeración).",
  "Este lugar no es solo un negocio. Este café es la sala de la colonia (metáfora): aquí se han celebrado cumpleaños, se han terminado tesis, se han reconciliado parejas y se han planeado bodas. Aquí aprendí a pedir un café de olla sin miedo a equivocarme, y aquí conocí a la mitad de mis amigos. Aquí, también, lloré una tarde de lluvia, y doña Chayo me trajo un chocolate sin que se lo pidiera.",
  "Durante la remodelación se cerraron las puertas, pero la comunidad siguió abierta (antítesis). Los vecinos seguían preguntando por el pan de elote, por el chocolate caliente, por las conchas de los sábados. Doña Chayo nos contestaba siempre lo mismo: «Ya merito». Y ese «ya merito» duró, me parece, mil años (hipérbole).",
  "Por eso quiero brindar. Por las manos que levantaron estas paredes otra vez. Por las manos que amasan el pan antes de que salga el sol. Por las manos que nos sirven, con paciencia, el mismo café de siempre (anáfora).",
  "Doña Chayo, usted dice que solo vende café. No es poca cosa (lítote): vende un lugar donde nadie se siente solo. Los que llegamos aquí como clientes nos quedamos como familia, y eso no se remodela ni se compra.",
  "Hace tres meses, estas mesas tenían polvo; hoy tienen tazas, risas y amigos. Levantemos el café, o lo que tengan en la mano, por doña Chayo y por estas mesas, que hoy vuelven a llenarse: ¡salud!",
].join(" ");
const TOAST_CHECK =
  "Rúbrica J, puntos que se comprueban ya: 350–500 palabras; doña Chayo y el café; al menos tres figuras distintas marcadas entre paréntesis (las que la regla puede ver deben estar: la pregunta con ¿?, la anáfora con el mismo principio, la antítesis con dos opuestos); la última oración repite una palabra importante de la primera (apertura y cierre conectados).";

const L03: Lesson = {
  id: "U82.L03",
  slug: "u82-l03",
  title: "Un discurso",
  profile: "ES",
  minutes: "18–22",
  objective: "Escribir un discurso breve con al menos tres recursos retóricos usados con intención, con apertura y cierre conectados.",
  version: "1",
  after: ["U82.L02"],
  activities: [
    {
      id: "U82.L03.a01",
      kind: "explain",
      step: 2,
      title: "Seis pasos para un discurso",
      concepts: [G103, CARD.discurso, CARD.brindis, CARD.brindar],
      blocks: [
        { kind: "text", text: "**1)** Una idea central. **2)** Una apertura que llame la atención: una pregunta retórica o una imagen. **3)** Un cuerpo con paralelismo o anáfora. **4)** Una antítesis o un quiasmo para la frase que quieres que recuerden. **5)** Un cierre que vuelva a la imagen del principio. **6)** No más de un recurso por párrafo." },
        {
          kind: "examples",
          items: [
            { es: "¿Quién no ha dudado, alguna vez, de llegar a este día?", en: "apertura de la doctora Salgado: pregunta retórica" },
            { es: "Llegaron solos; hoy salen juntos.", en: "cuerpo: paralelismo y antítesis, en un párrafo propio" },
            { es: "…recuerden la primera pregunta de esta tarde: ¿quién no ha dudado?", en: "cierre: vuelve a la apertura" },
          ],
        },
        { kind: "note", text: "En tus textos de esta unidad, escribe entre paréntesis el nombre de cada figura después de usarla: «(metáfora)», «(anáfora)». Así la regla puede contar las que no ve sola. Figuras sin una idea que defender suenan vacías (*retorica-sin-idea*)." },
      ],
    },
    build("U82.L03.a02", G103, "*Ordena* el plan del brindis de Lucía, del principio al final.", ["Idea central: el café de doña Chayo es la casa de la colonia.", "Apertura: una pregunta retórica sobre la esquina cerrada.", "Cuerpo: lo que pasó en el café, con una anáfora.", "Frase para recordar: una antítesis sobre las puertas cerradas.", "Cierre: volver a las mesas con polvo del principio y brindar."], "Idea, apertura, cuerpo, frase memorable y un cierre que vuelve al principio."),
    pick("U82.L03.a03", G103, "El brindis empieza con «Hace tres meses, estas mesas estaban cubiertas de polvo». ¿Qué cierre lo conecta mejor?", ["«Hace tres meses, estas mesas tenían polvo; hoy tienen tazas, risas y amigos. ¡Salud!»", "«Bueno, ya no tengo más que decir. ¡Salud!»"], 0, "El cierre vuelve a la imagen inicial (las mesas) y la transforma: el discurso se siente completo."),
    pick("U82.L03.a04", G103, "«¿Quién no ama este café, este café eterno, este café que es un sol, un mar, un universo de aromas?» ¿Qué problema tiene?", ["Demasiadas figuras juntas: suena a discurso vacío.", "Ninguno: cuantas más figuras, mejor."], 0, "Pregunta, anáfora, hipérbole y tres metáforas en una sola frase: *retorica-exceso*.", { wrong: { 1: { feedback: "En exceso, las figuras cansan y esconden la idea.", tag: "retorica-exceso" } } }),
    own(
      "U82.L03.a05",
      CARD.paralelismo,
      `*Reescribe* este párrafo plano con un **paralelismo** y una **antítesis**: «${FLAT}»`,
      FLAT_MODEL,
      `^${words(15)}(?!(\\S+\\s+){120})${keeps("caf")}(?=${repeatedWord()})(?=.*${CONTRAST})${notCopy(FLAT)}${notCopy(FLAT_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: el café, una palabra que se repite (la estructura paralela) y dos ideas opuestas (cerrado / abierto, polvo / pan, ruido / música, antes / hoy…). El efecto queda «pendiente de revisión».",
      { long: true, placeholder: "el párrafo con figuras" },
    ),
    own(
      "U82.L03.a06",
      CARD.brindis,
      "*Escribe* el brindis de Lucía en la reapertura del café de doña Chayo después de la remodelación (350–500 palabras): una idea central, **al menos tres figuras distintas** (márcalas entre paréntesis), una por párrafo, un registro constante y un cierre que vuelva a la imagen de la primera oración.",
      TOAST_MODEL,
      `^${words(350)}(?!(\\S+\\s+){520})${keeps("chayo", "caf")}${figures(3)}${OPEN_CLOSE}${notCopy(TOAST_MODEL)}${LONG_TEXT}$`,
      TOAST_CHECK,
      { long: true, maxChars: 4500, placeholder: "el brindis de Lucía" },
    ),
    {
      id: "U82.L03.a07",
      kind: "explain",
      step: 7,
      title: "La rúbrica J",
      concepts: [],
      blocks: [
        { kind: "text", text: "Rúbrica J (estilo y retórica): **1)** el registro va con el público; **2)** los recursos se usan con intención, al menos los que pide la tarea; **3)** el discurso tiene apertura y cierre conectados; **4)** cuando hay revisión, cada cambio tiene su razón." },
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    wrapup(
      "U82.L03.a08",
      ["Un discurso: idea central, apertura que atrapa, cuerpo con ritmo, una frase memorable y un cierre que vuelve al principio.", "Una figura por párrafo, siempre al servicio de la idea."],
      ["Después: la comprobación de la unidad, en un día o dos."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U82.L04 — Comprobación de la Unidad 82

const COLUMN_P = [
  "Cada sábado, el mercado de San Juan abre los ojos antes que nosotros. Cuando llego, ya huele a cilantro, a pan dulce, a guayaba madura, a café recién hecho.",
  "Me dicen que los supermercados son el futuro. Puede ser. Pero en el supermercado nadie sabe mi nombre, y en el mercado nadie olvida el de mi abuela. Allá se compra con tarjeta; aquí se compra con conversación.",
  "¿Quién no ha recibido, de una marchanta, un pedazo de mango «para que pruebe»? Ese mango vale más que todas las ofertas del mundo.",
  "No es poca cosa lo que se pierde cuando cierra un mercado: se pierde una plaza, un archivo de recetas, una escuela de paciencia.",
  "Los mercados de barrio no necesitan nuestra nostalgia; necesitan nuestras bolsas del mandado. Vayan el sábado. El mercado ya estará despierto, esperándolos.",
];
const COLUMN = paragraphs("Columna · «El mercado de mi barrio», por Yolanda Pech", COLUMN_P);
const PLAIN_MARKET = "En el mercado conoces a los vendedores. Te dan a probar la fruta. Te guardan lo mejor. Eso no pasa en el supermercado.";
const MARKET_MODEL = "En el mercado te conocen por tu nombre, en el mercado te dan a probar la fruta, en el mercado te guardan lo mejor. ¿Dónde más te tratan así? En el supermercado, desde luego, no.";
const CLOSING_MODEL =
  "Hace un año, este mercado tenía goteras en el techo y miedo en los pasillos (metáfora). Hoy tiene techo nuevo, luz nueva y, sobre todo, ganas nuevas. ¿Quién iba a pensar que lo lograríamos? (pregunta retórica) Lo logramos porque nadie se rindió: ni las marchantas, ni los diableros, ni los vecinos que firmaron cada carta al municipio, ni los niños que pintaron los letreros (enumeración). Ahora les pido una sola cosa. Vengan a comprar, vengan a platicar, vengan a enseñarles a sus hijos cómo se escoge un aguacate (anáfora). Un mercado no se sostiene con palabras bonitas y bolsas vacías; se sostiene con bolsas del mandado llenas (antítesis). Que este techo nuevo nos cubra muchos años, que las fondas nunca se queden sin clientes, y que nunca vuelva a haber miedo en estos pasillos.";

const L04: Lesson = {
  id: "U82.L04",
  slug: "u82-l04",
  title: "Comprobación de la Unidad 82",
  profile: "CP",
  minutes: "16–18",
  objective: "Demostrar sin ayuda que identificas y explicas figuras retóricas en un texto nuevo y que las usas con intención.",
  version: "1",
  after: ["U82.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U82.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 82",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas. Una columna de opinión sobre los mercados de barrio: explica sus figuras, reescribe un párrafo con dos figuras pedidas y escribe el cierre de un discurso. Nada se bloquea: puedes seguir y repasar." },
        COLUMN,
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    understand("U82.L04.a02", CARD.figurado, "«El mercado de San Juan abre los ojos antes que nosotros»: ¿qué quiere decir?", COLUMN, ["(temprano|madrug|primero|empieza a (funcionar|trabajar|vender)|ya est[aá] (abierto|funcionando|trabajando)|abren? muy|abre? antes|antes de que (nos levantemos|la gente))"], "Que el mercado empieza a trabajar muy temprano, antes de que la gente se levante.", "Metáfora: el mercado es alguien que despierta."),
    understand("U82.L04.a03", CARD.antitesis, "«Allá se compra con tarjeta; aquí se compra con conversación»: ¿qué contrapone la autora y qué defiende?", COLUMN, ["(tarjeta|supermercado)", "(platic|convers|habl|relaci[oó]n|trato|conoc|personal|human|cercan|amistad)"], "Contrapone el supermercado, donde solo pagas, y el mercado, donde compras platicando y te conocen; defiende el trato humano del mercado.", "Antítesis con paralelismo: *allá… tarjeta / aquí… conversación*."),
    understand("U82.L04.a04", CARD.hiperbole, "«Ese mango vale más que todas las ofertas del mundo»: ¿qué hace la frase y qué quiere decir?", COLUMN, ["(exager|hip[eé]rbole)", "(gesto|regalo|detalle|trato|amabilid|generosid|important|valor|vale m[aá]s|cari[ñn]o|confianza)"], "Exagera (hipérbole) para decir que ese pequeño regalo, ese gesto, importa más que cualquier descuento.", "Hipérbole: nadie comparó todas las ofertas; importa el gesto."),
    understand("U82.L04.a05", CARD.litote, "«No es poca cosa lo que se pierde cuando cierra un mercado»: ¿qué dice en realidad?", COLUMN, ["(much|grande|important|enorme|grave|demasiad|bastante|valios)"], "Que se pierde muchísimo: niega lo contrario (lítote) para decir que la pérdida es grande.", "Lítote: *no es poca cosa* = es mucho."),
    understand("U82.L04.a06", CARD.metafora, "La autora llama al mercado «una escuela de paciencia». ¿Qué se aprende ahí, según ella, y cómo?", COLUMN, ["(esper|fila|turno|calma|tiempo|despacio|sin prisa|pacien)", "(aprend|ense[ñn]|practic|acostumbr)"], "A esperar tu turno y a tratar a la gente sin prisa: se aprende sin clases, viviéndolo cada sábado.", "Metáfora: el mercado enseña, aunque no sea una escuela."),
    own(
      "U82.L04.a07",
      G103,
      `*Reescribe* este párrafo con una **anáfora** y una **pregunta retórica**: «${PLAIN_MARKET}»`,
      MARKET_MODEL,
      `^${words(15)}(?!(\\S+\\s+){100})${keeps("mercado")}(?=${anaphora()})(?=.*${QUESTION})${notCopy(PLAIN_MARKET)}${notCopy(MARKET_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: el mercado, dos partes que empiezan con las mismas palabras (anáfora) y una pregunta con ¿? (pregunta retórica). El efecto queda «pendiente de revisión».",
      { long: true, placeholder: "el párrafo con figuras" },
    ),
    own(
      "U82.L04.a08",
      G103,
      "*Escribe* el cierre de un discurso (120–180 palabras) para la reapertura del mercado de San Juan después de una remodelación: **al menos dos figuras distintas**, marcadas entre paréntesis, y una frase final que se recuerde.",
      CLOSING_MODEL,
      `^${words(120)}(?!(\\S+\\s+){190})${keeps("mercado")}${figures(2)}${noCopyFrom(COLUMN_P.join(" "))}${notCopy(CLOSING_MODEL)}${LONG_TEXT}$`,
      "Rúbrica J, puntos que se comprueban ya: 120–180 palabras; el mercado; al menos dos figuras distintas marcadas (las que la regla puede ver deben estar); sin copiar seis palabras seguidas de la columna.",
      { long: true, placeholder: "el cierre del discurso" },
    ),
    wrapup(
      "U82.L04.a09",
      ["Comprobación de la Unidad 82 terminada: leer las figuras de un texto, explicarlas y usarlas con intención.", "Lo que haya que reforzar vuelve en tus repasos."],
      ["Siguiente: tu estilo propio (Unidad 83)."],
    ),
  ],
};

export const UNIT_82: Unit = {
  id: "U82",
  slug: "u82",
  number: 82,
  level: "c2",
  course: "C2.1",
  title: "Recursos retóricos",
  english: "Rhetorical devices",
  purpose:
    "Dar nombre y uso consciente a los recursos que hacen memorable un texto: la metáfora y la metonimia, también en el habla diaria; el paralelismo, la antítesis y el quiasmo de los discursos; y un discurso propio.",
  note: "La crónica, el discurso de la doctora Salgado, el brindis y la columna son inventados; la única cita real es la frase de Benito Juárez (1867). Los nombres de las figuras ayudan a hablar del texto, pero ninguna respuesta los exige.",
  lessons: [L01, L02, L03, L04],
};
