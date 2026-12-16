// Unit 87 — Lengua y sociedad (Course C2.2, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §3, Unidad 87 (U87.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// After variation, what it means: prestige and stigma, the norm and the
// academies, loanwords, code-switching and Spanglish, and a reflective essay
// on language and identity (rubric E at the C2 threshold). This is a unit of
// analysis, not opinion: Sobremesa describes attitudes without adopting them
// (CC2-12), and the analysis questions reject an answer that gives an opinion
// instead (actitud-postura). *Haiga* and *fuistes* are described with their
// history, never mocked [V]. The two columns in «La Voz de Santa María», the
// second part of Quique's interview, Hana's essay and the comment thread
// (with an invented dictionary entry) are originals.
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { journal, notCopy, own, words, wrapup } from "./a1";
import { at } from "./a2";
import { noCopyFrom } from "./b2";
import { LONG_TEXT, NO_CALQUE, NO_MARKER_WITHOUT_COMMA, avoids, keeps } from "./c1";
import { RUBRIC_NOTE_C2, understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_87_CONTENT_KEY = "sobremesa-lesson-content-u87";

/** Catalogue senses practised in this unit. */
const CARD = {
  prestigio: "v-el-prestigio",
  estigma: "v-el-estigma",
  norma: "v-la-norma",
  actitud: "extra-ideas-y-conceptos-1-actitud",
  identidad: "avanzado-sustantivos-abstractos-1-identidad",
  spanglish: "v-el-spanglish",
  adaptar: "v-adaptar",
  estigmatizar: "v-estigmatizar",
  normativo: "v-normativo",
  academia: "v-la-academia-de-la-lengua",
  purismo: "v-el-purismo",
  anglicismo: "v-el-anglicismo",
  arabismo: "v-el-arabismo",
  nahuatlismo: "v-el-nahuatlismo",
  cursiva: "v-la-cursiva",
  haiga: "v-haiga",
  prestamo: "v-el-prestamo-linguistico",
  calco: "v-el-calco",
  alternancia: "v-la-alternancia-de-lenguas",
  bilingue: "trabajo-adjetivos-profesionales-bilingue",
};

/** An analysis question answered with an opinion instead (actitud-postura). */
const OPINION = "(yo creo|creo que|en mi opini[oó]n|opino|tiene raz[oó]n|no tiene raz[oó]n|estoy de acuerdo|no estoy de acuerdo|exagera|me parece que)";
const postura = (answer: string) => ({ answer, feedback: "Eso es tu opinión. La pregunta pide qué dice o supone el texto: primero el análisis, después, si quieres, la opinión.", tag: "actitud-postura" });

/** A nuance marker (ahora bien, no obstante, sin que eso signifique…). */
const NUANCE = `(?=.*${at("(ahora bien|no obstante|sin que eso signifique|sin embargo|aun as[ií]|con todo|dicho esto)")})`;
/** The first person: a reflection, not a debate. */
const FIRST_PERSON = `(?=.*${at("(yo|me|mi|mis|conmigo|recuerdo)")})`;
/** An open ending: the last sentence asks, or leaves room (quizá, tal vez, todavía). */
const OPEN_END = `(?=[\\s\\S]*(\\?|${at("(quiz[aá]s?|tal vez|todav[ií]a|a[uú]n no|sigo|seguir[eé])")}[^.?!]*)[.!]*$)`;
/** A closed thesis turns the reflection into a debate (ensayo-tesis-cerrada). */
const NO_CLOSED_THESIS = avoids("(este ensayo sostiene|queda demostrado|est[aá] claro que|es evidente que|sin lugar a dudas)");

// ---------------------------------------------------------------------------
// U87.L01 — Prestigio y estigma

const COLUMN_1 = [
  "Cada mañana, en el camión, oigo a los jóvenes y me pregunto en qué momento dejamos de saber hablar. «Ya fuistes a la tienda», «no creo que haiga clases», «o sea, literal, nada que ver». Cuando yo era maestro, una frase así se corregía en el pizarrón, delante de todos, y nadie se ofendía. Hoy se corrige a un alumno y los papás se quejan.",
  "No se trata de nostalgia. La lengua es un patrimonio, como el centro histórico o los murales de la presidencia municipal, y un patrimonio se cuida. Si cada quien habla como quiere, pronto no nos vamos a entender. Para eso existen las academias: para decirnos qué está bien y qué está mal.",
  "Me dirán que exagero. Pero basta leer los mensajes que se mandan los muchachos: sin acentos, sin comas, llenos de palabras en inglés que tienen su equivalente en español. ¿Por qué decir «el meeting» si tenemos «la junta»? ¿Por qué «hacer match» si podemos «coincidir»? Cada palabra que se pierde es una pequeña derrota.",
  "Yo no pido que todos hablen como Juan Rulfo. Pido que en la escuela se enseñe la forma correcta y que en la casa se respete. Una lengua descuidada es el reflejo de una sociedad descuidada. Y la nuestra, me temo, se está descuidando.",
];
const COLUMN_2 = [
  "Leí con interés la columna de don Ernesto Villaseñor, y le doy la razón en algo: la lengua importa. Pero la historia del español cuenta otra cosa.",
  "*Haiga* no es un invento de los jóvenes. Es una forma antigua del verbo *haber* que aparece en textos de los siglos XVI y XVII y que sobrevivió en el habla de muchas regiones de México y de América [V]. Con el tiempo, *haya* se impuso en la escritura culta y *haiga* quedó asociada a hablantes con poca escolaridad. No cambió la forma: cambió quién la usaba. Lo mismo pasa con *fuistes*: la *-s* se agrega por analogía con las demás formas de *tú* (*comes, vas, eres*), una regularidad que la gramática conoce bien [V].",
  "Las academias, por su parte, se describen hoy como observadoras del uso: la Academia Mexicana de la Lengua y la Asociación de Academias (ASALE) registran lo que dicen los hablantes cultos de cada país y no imponen el español de Madrid [V]. Por eso el diccionario académico incluye palabras como *chamba*, *ahorita* o *apapachar*.",
  "¿Y el inglés? El español tomó del árabe *almohada* y *aceite*, del náhuatl *chocolate* y *aguacate*, del francés *jardín*. Ninguna de esas palabras nos empobreció. Algunas palabras nuevas se quedarán; otras, como tantas modas, desaparecerán solas.",
  "Nada de esto significa que todo dé igual. Saber escribir una carta formal o una solicitud abre puertas, y la escuela debe enseñarlo. Pero se puede enseñar la norma culta sin despreciar la forma en que habla la abuela de nadie. La lengua siempre ha cambiado; lo que está en juego no es si cambia, sino cómo tratamos a quienes la hablan.",
];
const COLUMNS: Block = {
  kind: "dialogue",
  lines: [
    ...COLUMN_1.map((es, i) => ({ who: i === 0 ? "«La Voz de Santa María» · «Ya nadie sabe hablar», por Ernesto Villaseñor, maestro jubilado · ¶1" : `Villaseñor · ¶${i + 1}`, es })),
    ...COLUMN_2.map((es, i) => ({ who: i === 0 ? "«La lengua que cambia», por Paula Ríos, lingüista · ¶1" : `Ríos · ¶${i + 1}`, es })),
  ],
};

const HAIGA_MODEL =
  "*Haiga* es una forma antigua del subjuntivo de *haber*: se documenta en escritos de hace cinco siglos y se conservó en el habla popular de muchas zonas. Más tarde, la escritura culta prefirió *haya*, y *haiga* se quedó sobre todo en boca de personas con menos estudios. Por eso hoy está estigmatizada: el juicio no viene de la forma, que tiene historia y sigue una lógica, sino del grupo social que la usa. En la norma culta mexicana se recomienda *haya*, y quien dice *haiga* suele ser juzgado por ello.";

const L01: Lesson = {
  id: "U87.L01",
  slug: "u87-l01",
  title: "Prestigio y estigma",
  profile: "CO",
  minutes: "14–16",
  objective: "Analizar actitudes lingüísticas en textos y conversaciones, sin adoptarlas.",
  version: "1",
  after: ["U86.L06"],
  activities: [
    {
      id: "U87.L01.a01",
      kind: "explain",
      step: 1,
      title: "Que una forma «suene mal» depende de quién la usa",
      concepts: [CARD.prestigio, CARD.estigma, CARD.norma, CARD.actitud, CARD.identidad, CARD.estigmatizar, CARD.normativo, CARD.academia, CARD.purismo, CARD.haiga],
      blocks: [
        { kind: "text", text: "**Todas las variedades tienen gramática.** Que una forma «suene bien» o «suene mal» depende de quién la usa, no de la forma. Las formas que usan los grupos con poder ganan **prestigio**; las de grupos sin poder cargan un **estigma**. En México: *haiga* (forma antigua de *haya*, que aparece en textos clásicos y hoy está estigmatizada) [V]; *fuistes, dijistes* (con *-s* por analogía con *comes, vas*) [V]; la *s* aspirada de la costa vista desde el centro; el «acento chilango» visto desde otras regiones." },
        { kind: "text", text: "**La norma:** las academias (la RAE, la Academia Mexicana de la Lengua, y todas juntas en la ASALE) describen el uso y hacen recomendaciones. La **norma culta mexicana** es la de los hablantes cultos de México, no la de España. El **purismo** es la actitud de rechazar los cambios y los préstamos para mantener una lengua «pura»." },
        { kind: "note", text: "En esta unidad se analiza, no se opina. Ante «¿qué supone el autor?», la respuesta es lo que dice el texto, no si tiene razón (*actitud-postura*)." },
      ],
    },
    pick("U87.L01.a02", CARD.actitud, "«*Haiga* aparece en textos del siglo XVI.» ¿Qué es?", ["Una afirmación: se puede comprobar.", "Una valoración: expresa un juicio."], 0, "Un dato que se comprueba en los textos [V]."),
    pick("U87.L01.a03", CARD.actitud, "«Decir *haiga* es una vergüenza.» ¿Qué es?", ["Una valoración: expresa un juicio.", "Una afirmación: se puede comprobar."], 0, "*Vergüenza* es un juicio, no un dato."),
    pick("U87.L01.a04", CARD.academia, "«La Academia Mexicana de la Lengua se fundó en 1875.» ¿Qué es?", ["Una afirmación: se puede comprobar.", "Una valoración: expresa un juicio."], 0, "Una fecha: se comprueba."),
    pick("U87.L01.a05", CARD.actitud, "Te preguntan: «¿Qué supone el primer columnista sobre la lengua?». ¿Qué respuesta analiza?", ["Que hay una forma correcta y fija, y que los cambios la empobrecen.", "Que exagera y que tendría que modernizarse."], 0, "Análisis: lo que el texto supone, sin juzgarlo.", { wrong: { 1: { feedback: "Eso es una opinión sobre el autor. La pregunta pide qué supone el texto.", tag: "actitud-postura" } } }),
    {
      id: "U87.L01.a06",
      kind: "explain",
      step: 2,
      title: "Dos columnas",
      concepts: [],
      blocks: [{ kind: "text", text: "Dos columnas de *La Voz de Santa María*. No tienes que elegir: analiza qué dice y qué supone cada una. Responde en español." }, COLUMNS],
    },
    understand("U87.L01.a07", CARD.norma, "¿Qué supone Villaseñor sobre la lengua?", COLUMNS, ["(correct|bien y (qu[eé] est[aá] )?mal|una forma|fija|patrimonio|se cuida|se pierde|empobrec|derrota|descuid)"], "Que hay una forma correcta, que la lengua es un patrimonio que se cuida y que los cambios la empobrecen.", "Lo dice en los párrafos 2 y 4.", { not: OPINION, wrong: [postura("Creo que exagera y que no tiene razón.")] }),
    understand("U87.L01.a08", CARD.actitud, "¿Qué ejemplos usa Villaseñor?", COLUMNS, ["(fuistes|haiga|meeting|match|o sea|literal|mensajes|acentos|comas)"], "Frases de los jóvenes (*fuistes, haiga, o sea, literal*) y palabras del inglés (*meeting, hacer match*).", "Párrafos 1 y 3.", { not: OPINION }),
    understand("U87.L01.a09", CARD.actitud, "¿Qué palabra o frase muestra la actitud de Villaseñor hacia los cambios?", COLUMNS, ["(derrota|descuidad|dejamos de saber|ya nadie sabe|me temo|patrimonio|se pierde)"], "«Una pequeña derrota» (también «descuidada», «dejamos de saber hablar»).", "Ve los cambios como pérdidas.", { not: OPINION }),
    understand("U87.L01.a10", CARD.norma, "¿Qué supone Ríos sobre la lengua y la norma?", COLUMNS, ["(cambi|historia|uso|hablantes|registran|describ)"], "Que la lengua siempre cambia, y que la norma describe el uso de los hablantes cultos de cada país.", "Párrafos 3 y 5.", { not: OPINION }),
    understand("U87.L01.a11", CARD.estigma, "¿Qué ejemplo usa Ríos para mostrar que el estigma depende de quién habla?", COLUMNS, ["(haiga|haber)", "(antigu|siglo|qui[eé]n la usaba|escolaridad|cambi[oó] qui[eé]n)"], "*Haiga*: una forma antigua que quedó estigmatizada cuando la usaban sobre todo hablantes con poca escolaridad.", "«No cambió la forma: cambió quién la usaba.»", { not: OPINION }),
    bank("U87.L01.a14", "extra-ideas-y-conceptos-1-actitud", "Antes de escribir sin opinar: ¿cuál de estas frases describe y no juzga?", ["*Haiga* es una forma fea que hay que corregir.", "*Haiga* se usaba en textos clásicos y hoy está estigmatizada.", "Quien dice *haiga* no sabe hablar."], 1, "Describe lo que se puede comprobar, sin valorar.", { wrong: { 0: { feedback: "*fea* y *hay que corregir* son valoraciones.", tag: "actitud-postura" }, 2: { feedback: "Eso es un juicio sobre las personas.", tag: "actitud-postura" } } }),
    own(
      "U87.L01.a12",
      CARD.estigma,
      "*Explica* (80–120 palabras), sin opinar, por qué *haiga* está estigmatizada aunque tiene historia.",
      HAIGA_MODEL,
      `^${words(80)}(?!(\\S+\\s+){130})${keeps("haiga", "haya", "(antigu|historia|siglo|cl[aá]sic|se usaba|textos)", "(estigma|estigmatiz|prestigio|mal vist|se juzga|juzgad|se asocia|asociad)")}${avoids(OPINION)}${avoids("(es incorrect[oa]|est[aá] mal|ignorantes?|nacos?|incultos?)")}${noCopyFrom(COLUMN_2.join(" "))}${notCopy(HAIGA_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: *haiga* y *haya*, su historia, la razón social del estigma, y ninguna opinión ni juicio (*incorrecto, ignorante…*); sin copiar seis palabras seguidas de la columna. La precisión queda «pendiente de revisión».",
      { long: true, placeholder: "tu explicación" },
    ),
    wrapup(
      "U87.L01.a13",
      ["Prestigio y estigma dependen de quién usa una forma, no de la forma.", "Las academias describen y recomiendan; la norma culta mexicana es la de los hablantes cultos de México."],
      ["Después: los préstamos y la identidad."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U87.L02 — Préstamos e identidad

const QUIQUE_2: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Mil voces» · Quique Garza, segunda parte · Pregunta 1", es: "—¿Cuándo cambias de lengua? —Depende de con quién hable y de qué. Con mis primos de San Antonio cambio todo el tiempo: empezamos en inglés, contamos un chisme en español, y el remate va en el idioma que pegue más. Con mi abuela, puro español; con mis alumnos, primero en la lengua que ellos escojan." },
    { who: "Pregunta 2", es: "—¿Hay reglas? —Sin darnos cuenta, sí. No digo «the casa»; digo «la casa» o «the house». Cambio donde las dos gramáticas encajan: entre una frase y otra, o después de una conjunción: «Fuimos al mall and then we went home». Los lingüistas lo han estudiado durante décadas: los bilingües que cambian así dominan las dos gramáticas, no las confunden [V]." },
    { who: "Pregunta 3", es: "—¿Qué te dijeron en México la primera vez? —Fue en Monterrey, en la boda de una prima. Dije «voy a parquear la troca» y un tío me corrigió delante de todos: «Se dice estacionar la camioneta, mijo, no seas pocho». Me dio tanta vergüenza que en toda la fiesta casi no hablé. Al día siguiente, el mismo tío me pidió que le revisara un correo en inglés para su trabajo." },
    { who: "Pregunta 4", es: "—¿Y el spanglish? —A mí me gusta la palabra, aunque a algunos les molesta. Para mí no es una tercera lengua ni un español roto: es lo que pasa cuando dos lenguas viven en la misma casa. Hay palabras que ya son nuestras, como troca o lonche, y hay momentos en que cambio de lengua porque una palabra dice exactamente lo que quiero: en inglés, «apapachar» no tiene traducción; en español, «awkward» tampoco." },
    { who: "Pregunta 5", es: "—¿Qué les dices a tus alumnos? —Que aprendan las dos normas cultas, la del inglés y la del español, para el examen, la entrevista de trabajo y la carta formal. Y que en la casa, con los primos, hablen como quieran. Saber cuándo usar cada cosa también es saber una lengua." },
  ],
};

const ORIGINS = ["Del árabe.", "Del náhuatl.", "Del inglés."];
const KINDS_MODEL =
  "Un préstamo toma una palabra de otra lengua, a veces adaptada: *fútbol* viene del inglés *football*, y *chocolate*, del náhuatl. Un calco traduce palabra por palabra una expresión de otra lengua con palabras propias: *llamar para atrás* traduce *call back*, y *aplicar para un trabajo*, *apply for a job*.";
const GRANDMA_MESSAGE = "Abuela, mañana I'm gonna pick you up a las diez, ¿ok? Tenemos appointment con el doctor at eleven, so be ready. Y después vamos al mall a comprarte los zapatos que you wanted.";
const GRANDMA_MODEL =
  "Abuela, mañana paso por ti a las diez, ¿sale? Tenemos cita con el doctor a las once, así que ten todo listo. Y después vamos a la plaza a comprarte los zapatos que querías. Lo que se pierde es la voz de Quique, que habla con sus dos lenguas a la vez.";

const L02: Lesson = {
  id: "U87.L02",
  slug: "u87-l02",
  title: "Préstamos e identidad",
  profile: "CO",
  minutes: "14–16",
  objective: "Entender el spanglish y los préstamos como fenómenos de contacto y explicar su relación con la identidad.",
  version: "1",
  after: ["U87.L01"],
  activities: [
    {
      id: "U87.L02.a01",
      kind: "explain",
      step: 1,
      title: "Todas las lenguas toman palabras de otras",
      concepts: [CARD.prestamo, CARD.calco, CARD.alternancia, CARD.spanglish, CARD.adaptar, CARD.anglicismo, CARD.arabismo, CARD.nahuatlismo, CARD.cursiva],
      blocks: [
        { kind: "text", text: "El español tomó del árabe (*almohada, aceite, azúcar*: **arabismos**), del náhuatl (*chocolate, aguacate, popote*: **nahuatlismos**), del inglés (*fútbol, el clic, el meme, el tuit, hacer match*: **anglicismos**) [V]. Muchos se **adaptan** a la ortografía del español (*fútbol, güisqui, estrés*); los que no, las academias recomiendan escribirlos en **cursiva** (*mouse, show*)." },
        { kind: "text", text: "Un **préstamo** toma la palabra (*parquear*, de *park*). Un **calco** traduce la expresión con palabras propias (*llamar para atrás*, de *call back*). La **alternancia de lenguas** (*Fuimos al mall and then we went home*) sigue reglas: se cambia donde las dos gramáticas encajan. Es una habilidad de bilingües, no una falta. *Spanglish* es el nombre popular de esa mezcla: a unos les gusta, a otros les molesta." },
        { kind: "note", text: "No confundas préstamo y calco (*prestamo-calco*): el préstamo trae la palabra; el calco trae la estructura." },
      ],
    },
    pick("U87.L02.a02", CARD.arabismo, "*Almohada* viene…", ORIGINS, 0, "Arabismo, como *aceite* y *azúcar*."),
    pick("U87.L02.a03", CARD.nahuatlismo, "*Chocolate* viene…", ORIGINS, 1, "Nahuatlismo (U85)."),
    pick("U87.L02.a04", CARD.anglicismo, "*Fútbol* viene…", ORIGINS, 2, "Anglicismo adaptado: *football → fútbol*."),
    pick("U87.L02.a05", CARD.arabismo, "*Aceite* viene…", ORIGINS, 0, "Arabismo."),
    pick("U87.L02.a06", CARD.anglicismo, "*El tuit* viene…", ORIGINS, 2, "Anglicismo reciente, adaptado: *tweet → tuit* [V]."),
    pick("U87.L02.a07", CARD.calco, "*Llamar para atrás* es…", ["Un calco: traduce *call back* palabra por palabra.", "Un préstamo: toma la palabra inglesa."], 0, "Las palabras son españolas; la estructura es inglesa.", { wrong: { 1: { feedback: "No hay ninguna palabra inglesa: es un calco, que traduce la estructura.", tag: "prestamo-calco" } } }),
    {
      id: "U87.L02.a08",
      kind: "explain",
      step: 2,
      title: "Quique, segunda parte",
      concepts: [],
      blocks: [{ kind: "text", text: "La segunda parte de la entrevista de *Mil voces* con Quique Garza (Unidad 86): cuándo cambia de lengua y qué le pasó en México. Lee y responde en español." }, QUIQUE_2],
    },
    understand("U87.L02.a09", CARD.alternancia, "¿De qué depende que Quique cambie de lengua, y con quién no cambia?", QUIQUE_2, ["(primos|depende|con qui[eé]n|de qu[eé]|tema|chisme)", "(abuela)"], "Depende de con quién habla y de qué; con sus primos cambia todo el tiempo, con su abuela no: puro español.", "Pregunta 1.", { not: OPINION }),
    understand("U87.L02.a10", CARD.alternancia, "¿Qué regla sigue la alternancia, según Quique?", QUIQUE_2, ["(gram[aá]tica|encajan|entre una frase|conjunci|the casa|no mezcla)"], "Cambia donde las dos gramáticas encajan: entre frases o después de una conjunción, nunca «the casa».", "Pregunta 2.", { not: OPINION }),
    understand("U87.L02.a11", CARD.estigma, "¿Qué le pasó en la boda y qué tiene de irónico el día siguiente?", QUIQUE_2, ["(t[ií]o|corrig|pocho|verg[uü]enza)", "(correo|ingl[eé]s|revis)"], "Un tío lo corrigió y le dijo pocho delante de todos; al día siguiente, el mismo tío le pidió ayuda con un correo en inglés.", "Pregunta 3.", { not: OPINION }),
    understand("U87.L02.a12", CARD.spanglish, "¿Qué es el spanglish para Quique?", QUIQUE_2, ["(dos lenguas|misma casa|tercera lengua|espa[nñ]ol roto|contacto|viven)"], "Lo que pasa cuando dos lenguas viven en la misma casa: no es una tercera lengua ni un español roto.", "Pregunta 4.", { not: OPINION }),
    own(
      "U87.L02.a13",
      CARD.calco,
      "*Explica* (25–80 palabras) la diferencia entre préstamo y calco, con un ejemplo de cada uno (puede ser tuyo).",
      KINDS_MODEL,
      `^${words(25)}(?!(\\S+\\s+){90})${keeps("pr[eé]stamo", "calco", "(palabra)", "(traduc|palabra por palabra|estructura|literal)")}${notCopy(KINDS_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: los dos términos, que el préstamo trae la palabra y el calco traduce. Que tus ejemplos sean de cada tipo queda «pendiente de revisión».",
      { long: true, placeholder: "tu explicación" },
    ),
    own(
      "U87.L02.a14",
      CARD.adaptar,
      `*Reescribe* en español mexicano, para la abuela de Quique, este mensaje; después, *di* en una frase qué se pierde: «${GRANDMA_MESSAGE}»`,
      GRANDMA_MODEL,
      `^${words(30)}(?!(\\S+\\s+){100})${keeps("(diez|10)", "(once|11)", "(cita|consulta)", "zapatos", "(pierde|perd|se va|desaparece|queda fuera)")}${avoids("(gonna|pick|appointment|eleven|be ready|mall|you|wanted)")}${notCopy(GRANDMA_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: la hora, la cita, los zapatos, nada en inglés, y una frase sobre lo que se pierde.",
      { long: true, placeholder: "el mensaje y lo que se pierde" },
    ),
    wrapup(
      "U87.L02.a15",
      ["Arabismos, nahuatlismos, anglicismos: todas las lenguas toman palabras.", "Préstamo (la palabra) ≠ calco (la estructura). La alternancia sigue reglas: es una habilidad de bilingües."],
      ["Después: tu ensayo de reflexión."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U87.L03 — Ensayo de reflexión

const HANA_ESSAY = [
  "¿En qué idioma soy yo? Me lo pregunté por primera vez una noche en Puebla, cuando doña Chayo, mi vecina, me contó un chisme y me reí antes de entenderlo del todo. Reírse en otra lengua es una forma extraña de pertenecer: el cuerpo llega antes que la gramática.",
  "Crecí en Osaka hablando japonés en casa y estudiando inglés en la escuela. El español llegó tarde, a los veinticinco años, con un diccionario de bolsillo y mucha vergüenza. Recuerdo que durante meses pedía perdón antes de hablar, como si cada error fuera una falta de respeto. Hoy escribo mi tesis en español, a veces sueño en español y sigo contando en japonés. Cuando estoy cansada, el inglés aparece sin permiso en medio de una frase.",
  "Durante mucho tiempo pensé que esa mezcla era un defecto. La columna de Ernesto Villaseñor en La Voz de Santa María expresa bien esa idea: para él, cada palabra prestada es «una pequeña derrota», y la lengua debe protegerse como un monumento. Entiendo de dónde viene ese temor. Cuando una lengua forma parte de quién eres, cualquier cambio puede sentirse como una pérdida.",
  "Ahora bien, Paula Ríos le responde con la historia: el español siempre ha tomado palabras del árabe, del náhuatl y del inglés, y el estigma de formas como haiga depende menos de la forma que de las personas que la dicen. Su argumento me tranquilizó, pero también me hizo pensar en otra cosa. Si el prestigio de una palabra depende de quién la dice, entonces mi español también será juzgado por mi cara, por mi acento y por mi apellido.",
  "La entrevista con Quique Garza me dio otra pista. Él cuenta que un tío lo llamó pocho en una boda por decir que iba a parquear la troca, y que al día siguiente ese mismo tío le pidió ayuda con un correo. Me reconocí en esa escena: a mí también me han corregido con una sonrisa, y también me han pedido que traduzca un menú. Quique dice que no tiene que escoger entre sus lenguas. No estoy segura de poder decir lo mismo, sin que eso signifique que quiera renunciar a alguna de las mías.",
  "Quizá la pregunta está mal planteada. Tal vez no soy una persona en japonés y otra en español, sino alguien que se mueve entre lenguas como se mueve entre las habitaciones de una casa: en la cocina se habla de una manera, en la sala de otra, y la casa sigue siendo la misma. Con mis padres soy prudente y formal; con mis compañeros de la universidad soy más bromista; con doña Chayo soy, sobre todo, alguien que escucha.",
  "No obstante, la metáfora de la casa no lo resuelve todo. Hay palabras que solo existen en una de mis lenguas, como apapachar o natsukashii, y cuando las uso siento que abro una ventana que los demás no ven. Esas palabras no me dividen; me ensanchan.",
  "Después de tres años en Puebla, sé que no voy a sonar como una poblana, y ya no quiero intentarlo. Lo que todavía no sé es si algún día dejaré de pedir perdón antes de hablar. ¿Será que la identidad no es el idioma en el que una piensa, sino aquel en el que se atreve a equivocarse?",
].join(" ");

/** The three sources of the unit, named: at least two (cita-sin-fuente). */
const SOURCE_A = "(villase[nñ]or|don ernesto)";
const SOURCE_B = "(paula|r[ií]os)";
const SOURCE_C = "(quique|garza)";
const TWO_SOURCES = `(?:(?=.*${SOURCE_A})(?=.*${SOURCE_B})|(?=.*${SOURCE_A})(?=.*${SOURCE_C})|(?=.*${SOURCE_B})(?=.*${SOURCE_C}))`;
const SOURCES = [...COLUMN_1, ...COLUMN_2, ...QUIQUE_2.lines.map((l) => l.es)].join(" ");

/** Rubric E for the reflective essay (curriculum §10.3, U87.L03): the rule-checked points. */
const reflection = (min: number, max: number, model: string) =>
  `^${words(min)}(?!(\\S+\\s+){${max + 20}})(?=.*¿[^?]{6,}\\?)${FIRST_PERSON}${TWO_SOURCES}${NUANCE}${OPEN_END}${NO_CLOSED_THESIS}${NO_MARKER_WITHOUT_COMMA}${NO_CALQUE}${noCopyFrom(SOURCES)}${notCopy(model)}${LONG_TEXT}$`;
const REFLECTION_CHECK =
  "Rúbrica E (reflexión), lo que se comprueba ya: la extensión; una pregunta; la primera persona; dos de las tres fuentes nombradas (Villaseñor, Ríos, Quique); un matiz (*ahora bien, no obstante, sin que eso signifique…*); un cierre abierto (una pregunta, *quizá, todavía…*); ninguna tesis cerrada (*este ensayo sostiene, queda demostrado*); coma tras cada marcador inicial; ni calcos ni seis palabras seguidas de las fuentes. La profundidad y la naturalidad quedan «pendiente de revisión».";

const EXPERIENCE_MODEL =
  "Recuerdo la primera vez que pedí un café en Puebla. Había practicado la frase toda la mañana, pero cuando la señora me preguntó «¿de olla o americano?», me quedé callada y señalé el primero que vi. Me dio tanta vergüenza que durante semanas solo pedí café de olla. Hoy me río de esa escena, porque entiendo que no me faltaban palabras, sino confianza para equivocarme delante de alguien.";

const L03: Lesson = {
  id: "U87.L03",
  slug: "u87-l03",
  title: "Ensayo de reflexión",
  profile: "ES",
  minutes: "22–28",
  objective: "Escribir un ensayo de reflexión sobre lengua e identidad, con experiencia propia y fuentes.",
  version: "1",
  after: ["U87.L02"],
  activities: [
    {
      id: "U87.L03.a01",
      kind: "explain",
      step: 1,
      title: "Explorar una pregunta, no ganar un debate",
      concepts: [CARD.identidad],
      blocks: [
        { kind: "text", text: "El ensayo de reflexión no defiende una tesis cerrada como el argumentativo (U75): **explora una pregunta**, cruza tu experiencia con lo que leíste, reconoce matices y termina con una idea abierta o una pregunta nueva. Se escribe en primera persona." },
        { kind: "text", text: "**Partes:** 1) la pregunta (*¿En qué idioma soy yo?*); 2) una experiencia propia; 3) lo que dicen las fuentes, citadas por su nombre (Villaseñor, Ríos, Quique Garza); 4) un matiz (*ahora bien, no obstante, sin que eso signifique que…*); 5) un cierre abierto." },
        { kind: "note", text: "Del ensayo de Hana: «*Ahora bien, Paula Ríos le responde con la historia…*» «*¿Será que la identidad no es el idioma en el que una piensa, sino aquel en el que se atreve a equivocarse?*»" },
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    pick("U87.L03.a02", CARD.identidad, "¿Cuál sirve para empezar un ensayo de reflexión?", ["¿En qué idioma soy yo cuando hablo con mi familia?", "El spanglish debe enseñarse en todas las escuelas."], 0, "Una pregunta que se explora.", { wrong: { 1: { feedback: "Es una tesis para defender, no una pregunta para explorar.", tag: "ensayo-tesis-cerrada" } } }),
    bank("U87.L03.a07", "avanzado-sustantivos-abstractos-1-identidad", "Para el matiz de tu ensayo: «Villaseñor ve la lengua como un patrimonio. ___, Ríos le responde con la historia.»", ["Ahora bien", "Por lo tanto", "En resumen"], 0, "*Ahora bien* introduce un matiz o una idea que cambia la dirección."),
    own(
      "U87.L03.a03",
      CARD.identidad,
      "*Escribe* la pregunta de tu ensayo, sobre lengua e identidad (en tu vida).",
      "¿Soy la misma persona cuando hablo español que cuando hablo inglés?",
      `^(?=.*¿[^?]{10,}\\?)${avoids("(debe|deber[ií]an|hay que)")}[^<>{}]{12,300}$`,
      "Una pregunta abierta (con *¿…?*), no una tesis (*debe…, hay que…*).",
      { placeholder: "¿…?" },
    ),
    own(
      "U87.L03.a04",
      CARD.identidad,
      "*Escribe* el párrafo de tu experiencia (60–150 palabras), en primera persona: un momento concreto con una lengua.",
      EXPERIENCE_MODEL,
      `^${words(60)}(?!(\\S+\\s+){160})${FIRST_PERSON}${keeps("(recuerdo|una vez|cuando|aquel|ese d[ií]a|la primera vez)")}${notCopy(EXPERIENCE_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: la extensión, la primera persona y un momento concreto (*recuerdo, una vez, cuando…*).",
      { long: true, placeholder: "tu experiencia" },
    ),
    {
      ...journal(
        "U87.L03.a05",
        CARD.identidad,
        "*Escribe* tu ensayo de reflexión (500–700 palabras): tu pregunta, tu experiencia, al menos dos fuentes de la unidad (Villaseñor, Ríos, Quique Garza) citadas por su nombre, un matiz y un cierre abierto. Se guarda en tu Diario.",
        HANA_ESSAY,
        reflection(500, 700, HANA_ESSAY),
        REFLECTION_CHECK,
        { maxChars: 6000, placeholder: "tu ensayo" },
      ),
    },
    wrapup(
      "U87.L03.a06",
      ["Reflexión: una pregunta, tu experiencia, las fuentes con nombre, un matiz y un cierre abierto.", "No se gana un debate: se piensa por escrito."],
      ["Siguiente: la comprobación de la Unidad 87."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U87.L04 — Comprobación de la Unidad 87

const THREAD_LINES = [
  { who: "Noticia (inventada para esta lección) · «El Diccionario de Santa María incluye *mensajear*»", es: "La nueva edición del Diccionario de Santa María incluye el verbo *mensajear*, «enviar mensajes por el celular», junto con otras 300 palabras de uso frecuente." },
  { who: "Comentario · Rogelio M.", es: "¡Qué vergüenza! Ahora cualquier palabra entra al diccionario. Lo correcto es «enviar mensajes». Así se pierde nuestra lengua." },
  { who: "Comentario · Itzel C.", es: "*Mensajear* viene de *mensaje*, que es español desde hace siglos; solo se le agregó *-ear*, como a *chatear* o *tuitear*. Los diccionarios registran lo que la gente usa, no lo inventan." },
  { who: "Comentario · Brandon G. (Houston)", es: "Jaja, en mi casa decimos «textéame» desde siempre, y mi abuela lo entiende perfecto. ¿Eso también lo van a meter?" },
  { who: "Comentario · Profa. Leticia Andrade", es: "Pregunta para mis alumnos: ¿*mensajear* es un préstamo, un calco o una palabra formada en español? ¿Y *textear*?" },
  { who: "Comentario · Rogelio M.", es: "Que se use mucho no la hace correcta." },
];
const THREAD: Block = { kind: "dialogue", lines: THREAD_LINES };
const COMMENTERS = ["rogelio", "itzel", "brandon", "(andrade|leticia)"];
/** Two different commenters named (cita-sin-fuente). */
const TWO_COMMENTERS = `(?:${COMMENTERS.flatMap((a, i) => COMMENTERS.slice(i + 1).map((b) => `(?=.*${at(a)})(?=.*${at(b)})`)).join("|")})`;

const FIVE_MODEL =
  "*El clic* es un préstamo del inglés adaptado a la ortografía española. *Llamar para atrás* es un calco: traduce *call back* palabra por palabra. *El aguacate* es un préstamo del náhuatl, un nahuatlismo, muy antiguo. *El mouse* es un préstamo sin adaptar, por eso se escribe en cursiva. *Apapachar* también viene del náhuatl y hoy es una palabra muy mexicana.";
const PARAGRAPH_MODEL =
  "¿Quién decide qué palabra entra en un diccionario? Cuando leí el hilo, pensé primero en mi propio miedo a equivocarme. Rogelio ve cada palabra nueva como una pérdida, y entiendo ese temor: yo también he sentido que mi español no era «correcto». Ahora bien, Itzel recuerda que *mensajear* se formó con piezas del español, igual que *chatear*, y que los diccionarios registran el uso. Brandon, por su parte, muestra que su familia usa *textear* sin que nadie deje de entenderse. Cuando llegué a esta ciudad, corregía a todos en silencio; ahora escucho primero, y me sorprende cuánta lógica hay en las formas que antes me parecían errores. Sin que eso signifique que todo da igual, me parece que la pregunta importante no es si una palabra es correcta, sino para quién lo es y en qué situación. En un correo formal, yo escribiría *enviar mensajes*; con mis amigos, *mensajear*. Quizá saber una lengua sea, sobre todo, saber elegir.";

const L04: Lesson = {
  id: "U87.L04",
  slug: "u87-l04",
  title: "Comprobación de la Unidad 87",
  profile: "CP",
  minutes: "18–22",
  objective: "Demostrar sin ayuda que analizas actitudes lingüísticas, explicas préstamos y calcos, y reflexionas por escrito.",
  version: "1",
  after: ["U87.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U87.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 87",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas. Un hilo de comentarios bajo una noticia sobre una palabra nueva en un diccionario (la noticia y el diccionario son inventados). Analiza, explica y reflexiona. Nada se bloquea." },
        THREAD,
      ],
    },
    understand("U87.L04.a02", CARD.purismo, "¿Qué actitud muestra Rogelio y qué palabras la revelan?", THREAD, ["(purism|correct|verg[uü]enza|se pierde|cualquier palabra|rechaz|negativ|cambio)"], "Una actitud purista: rechaza la palabra nueva; lo muestran «qué vergüenza», «lo correcto» y «así se pierde nuestra lengua».", "Análisis, no opinión.", { not: OPINION, wrong: [postura("No tiene razón: las lenguas cambian.")] }),
    understand("U87.L04.a03", CARD.academia, "¿Qué argumento da Itzel?", THREAD, ["(mensaje|-?ear|chatear|tuitear|formad|deriv)", "(registran|lo que la gente usa|uso|no lo inventan)"], "Que *mensajear* se formó en español, de *mensaje* + *-ear*, y que los diccionarios registran el uso, no lo inventan.", "Su argumento es de formación de palabras y de uso.", { not: OPINION }),
    understand("U87.L04.a04", CARD.anglicismo, "¿Qué muestra el comentario de Brandon?", THREAD, ["(textear|text[eé]ame|text|ingl[eé]s|pr[eé]stamo|anglicismo|estados unidos|houston)"], "Que en el español de Estados Unidos se usa *textear*, un préstamo del inglés *text*, y que la familia se entiende con él.", "Contacto con el inglés (U86).", { not: OPINION }),
    understand("U87.L04.a05", CARD.prestamo, "Contesta a la profesora Andrade: ¿qué es *mensajear* y qué es *textear*?", THREAD, ["mensajear", "(espa[nñ]ol|deriv|formad|-?ear|mensaje)", "textear", "(pr[eé]stamo|ingl[eé]s|anglicismo|text)"], "*Mensajear* es una palabra formada en español (*mensaje* + *-ear*); *textear* es un préstamo del inglés *text*, adaptado con *-ear*.", "Ninguno es un calco: no se traduce una estructura.", { not: OPINION }),
    own(
      "U87.L04.a06",
      CARD.prestamo,
      "*Clasifica y explica* (40–120 palabras) estas cinco palabras: *el clic, llamar para atrás, el aguacate, el mouse, apapachar*.",
      FIVE_MODEL,
      `^${words(40)}(?!(\\S+\\s+){130})${keeps("clic", "llamar para atr[aá]s", "aguacate", "mouse", "apapachar", "calco", "(pr[eé]stamo|anglicismo)", "n[aá]huatl", "(cursiva|sin adaptar|no adaptad)")}${notCopy(FIVE_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: las cinco palabras, *calco*, *préstamo*, el náhuatl y el préstamo sin adaptar (en cursiva).",
      { long: true, placeholder: "tu clasificación" },
    ),
    own(
      "U87.L04.a07",
      CARD.identidad,
      "*Escribe* un párrafo de reflexión (150–200 palabras) a partir del hilo: una pregunta, tu experiencia, al menos dos comentarios citados por el nombre de quien los escribió, un matiz y un cierre abierto.",
      PARAGRAPH_MODEL,
      `^${words(150)}(?!(\\S+\\s+){220})(?=.*¿[^?]{6,}\\?)${FIRST_PERSON}${TWO_COMMENTERS}${NUANCE}${OPEN_END}${NO_CLOSED_THESIS}${NO_MARKER_WITHOUT_COMMA}${noCopyFrom(THREAD_LINES.map((l) => l.es).join(" "))}${notCopy(PARAGRAPH_MODEL)}${LONG_TEXT}$`,
      `${REFLECTION_CHECK.replace("dos de las tres fuentes nombradas (Villaseñor, Ríos, Quique)", "dos comentarios citados por su autor")}`,
      { long: true, placeholder: "tu párrafo" },
    ),
    wrapup(
      "U87.L04.a08",
      ["Comprobación de la Unidad 87 terminada: actitudes, préstamos y calcos, y reflexión.", "Lo que haya que reforzar vuelve en tus repasos."],
      ["Siguiente: cultura en profundidad (Unidad 88)."],
    ),
  ],
};

export const UNIT_87: Unit = {
  id: "U87",
  slug: "u87",
  number: 87,
  level: "c2",
  course: "C2.2",
  title: "Lengua y sociedad",
  english: "Language and society",
  purpose:
    "Analizar lo que significa la variación: por qué unas formas tienen prestigio y otras se estigmatizan, cómo la lengua marca identidad y qué pasa cuando dos lenguas conviven. Una unidad de análisis y reflexión, no de opinión.",
  note: "Sobremesa describe actitudes, no las adopta. La historia de *haiga* y *fuistes* y las afirmaciones sobre las academias están pendientes de validación especializada. La noticia del diccionario es inventada.",
  lessons: [L01, L02, L03, L04],
};
