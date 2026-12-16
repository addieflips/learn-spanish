// Unit 88 — Cultura en profundidad (Course C2.2, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §3, Unidad 88 (U88.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Many Mexican phrases only make sense with the culture behind them: the
// historical referents (la Malinche, el Grito, la Revolución, la Villa), the
// Golden Age of cinema and Cantinflas, the song genres, political satire
// (P16, P17), and a cultural commentary (rubric H at C2). L05 is the C2.2
// course check (C2_2_COURSE_CHECK in level-check.ts), in two parts.
// CC2-12: no political judgement, no parties or real politicians; the satire
// is about bureaucracy and the language of power in general, with invented
// characters. CC2-11: real works are named (title, author, year) and never
// quoted beyond a line; no lyrics. Lucía's chronicle, doña Chayo and Emi's
// episode, El Licenciado Sinfín's columns, the strip, the mural, the film
// and the after-dinner conversation are originals; the mural and the film are
// invented works. Historical notes are marked for cultural review [V].
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { journal, notCopy, own, words, wrapup } from "./a1";
import { at, times } from "./a2";
import { noCopyFrom } from "./b2";
import { LONG_TEXT, NO_CALQUE, NO_MARKER_WITHOUT_COMMA, avoids, keeps } from "./c1";
import { CONTRAST, QUESTION, RUBRIC_NOTE_C2, figures, understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_88_CONTENT_KEY = "sobremesa-lesson-content-u88";

const P16 = "P16";
const P17 = "P17";

/** Catalogue senses practised in this unit. */
const CARD = {
  malinchista: "v-malinchista",
  malinchismo: "v-el-malinchismo",
  darElGrito: "v-dar-el-grito",
  pegarElGrito: "v-pegar-el-grito",
  adelita: "v-la-adelita",
  bola: "v-la-bola-revolucion",
  villa: "v-el-que-se-fue-a-la-villa",
  cantinflear: "v-cantinflear",
  epocaDeOro: "v-la-epoca-de-oro",
  bolero: "v-el-bolero",
  corrido: "v-el-corrido",
  ranchera: "v-la-ranchera",
  sonJarocho: "v-el-son-jarocho",
  cumbia: "v-la-cumbia",
  mariachi: "avanzado-cultura-e-historia-de-mexico-mariachi",
  satira: "v-la-satira",
  satirico: "v-satirico",
  caricatura: "v-la-caricatura-politica",
  monero: "v-el-monero",
  teatroDeRevista: "v-el-teatro-de-revista",
  burocracia: "v-la-burocracia",
  ventanilla: "v-la-ventanilla",
  tramite: "medio-mas-sustantivos-tramite",
  situar: "v-situar",
  contexto: "avanzado-sustantivos-abstractos-1-contexto",
  obra: "avanzado-arte-y-entretenimiento-obra",
};

/** An expression read literally instead of through its referent (referente-literal). */
const literal = (answer: string, feedback: string) => ({ answer, feedback, tag: "referente-literal" });
/** Satire read as real advice (ironia-literal). */
const ironyLiteral = (answer: string) => ({ answer, feedback: "Así leído, es un consejo de verdad. La columna exagera para criticar: ¿qué está criticando?", tag: "ironia-literal" });

// ---------------------------------------------------------------------------
// U88.L01 — Referentes históricos

const NIGHT: Block = {
  kind: "dialogue",
  lines: [
    { who: "Crónica · «Noche de grito en la colonia», por Lucía · ¶1", es: "A las ocho, la plaza de la colonia ya olía a pozole y a pólvora. Doña Chayo llegó temprano con su silla plegable, su rebozo tricolor y un termo de café, porque, según ella, quien llega tarde al grito lo ve parado." },
    { who: "¶2", es: "Su sobrino Brayan apareció con la camiseta de un equipo europeo y unos tenis importados. —Ay, mijo, ¡tan malinchista! —le dijo doña Chayo—. Hoy es noche de México, ¿no tienes una playera de la selección? Brayan se rio: —Tía, la Malinche era intérprete, ¿eh? Ahora dicen que era bien lista. Doña Chayo hizo como que no oyó." },
    { who: "¶3", es: "Las niñas de la primaria desfilaron vestidas de adelitas, con cananas de cartón y trenzas con listones. Don Fermín, el de la panadería, contó por enésima vez que su abuelo se había ido a la bola a los quince años y había regresado con una cicatriz y un corrido aprendido de memoria." },
    { who: "¶4", es: "A las nueve, doña Chayo se levantó a comprar esquites. Cuando volvió, un señor de bigote estaba sentado en su silla, muy quitado de la pena. —Perdone, ese es mi lugar. —Ay, señora —le contestó con una sonrisa—, el que se fue a la Villa perdió su silla. Doña Chayo pegó el grito en el cielo, y el señor, entre risas, le devolvió la silla y le invitó un ponche." },
    { who: "¶5", es: "Antes de las once, alguien colgó del balcón de la biblioteca una manta con una frase de Juárez: «Entre los individuos, como entre las naciones, el respeto al derecho ajeno es la paz». Nadie aplaudió mucho; todos estaban esperando lo otro." },
    { who: "¶6", es: "A las once en punto, el delegado tocó la campana y dio el grito. La plaza contestó con un ¡viva! que se oyó hasta el mercado. Brayan, con su camiseta europea, gritó más fuerte que nadie. Doña Chayo lo miró de reojo y, por primera vez en la noche, no dijo nada." },
  ],
};

const HANA_MODEL =
  "Hana, *el que se fue a la Villa perdió su silla* se dice cuando alguien se levanta y otra persona le gana el lugar. La Villa es la Basílica de Guadalupe, en la Ciudad de México, adonde va muchísima gente; el refrán juega con la rima: si te vas, pierdes tu asiento. Por eso el señor se lo dijo a doña Chayo cuando volvió de comprar esquites. Es una broma, no un insulto.";

const L01: Lesson = {
  id: "U88.L01",
  slug: "u88-l01",
  title: "Referentes históricos",
  profile: "CO",
  minutes: "14–16",
  objective: "Entender expresiones y alusiones que vienen de la historia de México.",
  version: "1",
  after: ["U87.L04"],
  activities: [
    {
      id: "U88.L01.a01",
      kind: "explain",
      step: 1,
      title: "La historia que se esconde en una frase",
      concepts: [CARD.malinchista, CARD.malinchismo, CARD.darElGrito, CARD.pegarElGrito, CARD.adelita, CARD.bola, CARD.villa],
      blocks: [
        { kind: "text", text: "**La Malinche**, intérprete de Hernán Cortés → *malinchista, malinchismo*: preferir lo extranjero. Puede ofender; y hoy muchos historiadores revaloran a la figura histórica, una mujer que dominaba varias lenguas [V]. **El Grito de Independencia** (madrugada del 16 de septiembre de 1810, en Dolores) → *dar el grito*: celebrarlo la noche del 15. Ojo: *pegar el grito (en el cielo)* = quejarse fuerte [V]." },
        { kind: "text", text: "**Benito Juárez** → *El respeto al derecho ajeno es la paz*. **La Revolución** (1910–1920) → *las adelitas* (las soldaderas) y *la bola* (la Revolución, en la literatura: *irse a la bola*). **La Villa** (la Basílica de Guadalupe) → *el que se fue a la Villa perdió su silla*: si te levantas, pierdes el lugar." },
        { kind: "note", text: "Aquí se explica de dónde viene cada expresión, sin juicios políticos. Leer una expresión al pie de la letra (*pegar el grito* = celebrar) es *referente-literal*." },
      ],
    },
    pick("U88.L01.a02", CARD.malinchista, "*Malinchista* viene de…", ["La Malinche, intérprete de Hernán Cortés.", "Un barrio de la Ciudad de México.", "Una canción de la Revolución."], 0, "La Malinche [V]."),
    pick("U88.L01.a03", CARD.darElGrito, "*Dar el grito* recuerda…", ["El inicio de la Independencia, en 1810.", "El fin de la Revolución.", "Una protesta de vecinos."], 0, "El Grito de Dolores, 16 de septiembre de 1810."),
    pick("U88.L01.a04", CARD.adelita, "*Las adelitas* eran…", ["Las mujeres soldado de la Revolución.", "Las cantantes de la Época de Oro.", "Las vendedoras del mercado."], 0, "Soldaderas de la Revolución [V]."),
    pick("U88.L01.a05", CARD.villa, "En *el que se fue a la Villa perdió su silla*, la Villa es…", ["La Basílica de Guadalupe.", "Una casa de campo.", "Un pueblo de Puebla."], 0, "La Villa de Guadalupe, en la Ciudad de México."),
    pick("U88.L01.a06", CARD.pegarElGrito, "«Cuando vio la cuenta, mi jefe pegó el grito en el cielo.» ¿Qué hizo?", ["Se quejó muy fuerte.", "Celebró la Independencia."], 0, "*Pegar el grito* = quejarse fuerte.", { wrong: { 1: { feedback: "Al pie de la letra no: *pegar el grito (en el cielo)* es quejarse fuerte; *dar el grito* es celebrar.", tag: "referente-literal" } } }),
    {
      id: "U88.L01.a07",
      kind: "explain",
      step: 2,
      title: "Noche de grito en la colonia",
      concepts: [],
      blocks: [{ kind: "text", text: "Lucía cuenta la noche del 15 de septiembre en la plaza de su colonia. Lee y responde en español." }, NIGHT],
    },
    understand("U88.L01.a08", CARD.malinchista, "¿Por qué doña Chayo llama *malinchista* a su sobrino?", NIGHT, ["(camis|playera|equipo|europe|extranjer|importad|tenis)"], "Porque llegó con la camiseta de un equipo europeo y tenis importados en la noche de México.", "Prefiere lo extranjero, según ella."),
    understand("U88.L01.a09", CARD.malinchismo, "¿Qué le contesta Brayan sobre la Malinche?", NIGHT, ["(int[eé]rprete|traductora|lista|inteligente|lenguas)"], "Que la Malinche era intérprete y que hoy dicen que era muy lista.", "La revaloración de la figura histórica [V]."),
    understand("U88.L01.a10", CARD.villa, "¿Qué quiere decir el señor con «el que se fue a la Villa perdió su silla»?", NIGHT, ["(silla|lugar|asiento)", "(se fue|se levant|dej[oó]|ausen|irse|se par[oó])"], "Que doña Chayo perdió su lugar porque se levantó.", "No tiene que ver con ir a la Basílica.", { wrong: [literal("Que doña Chayo fue a la Basílica.", "Al pie de la letra no: el refrán dice que quien se levanta pierde su lugar.")] }),
    understand("U88.L01.a11", CARD.pegarElGrito, "¿Qué hizo doña Chayo cuando «pegó el grito en el cielo»?", NIGHT, ["(quej|protest|enoj|reclam|molest)"], "Se quejó fuerte, enojada porque le quitaron la silla.", "*Pegar el grito* ≠ *dar el grito*.", { wrong: [literal("Celebró la Independencia.", "Esa es *dar el grito*. *Pegar el grito en el cielo* es quejarse fuerte.")] }),
    understand("U88.L01.a12", CARD.bola, "¿Qué quiere decir que el abuelo de don Fermín «se fue a la bola»?", NIGHT, ["(revoluci|guerra|pelear|lucha|armas|soldado)"], "Que se fue a pelear en la Revolución.", "*La bola* = la Revolución."),
    own(
      "U88.L01.a13",
      CARD.darElGrito,
      "*Explícale* a Hana (60–100 palabras) una de las expresiones de la crónica, con su historia y lo que significa en la escena.",
      HANA_MODEL,
      `^${words(60)}(?!(\\S+\\s+){110})${keeps("(malinch|grito|villa|adelita|la bola|ju[aá]rez)", "(historia|viene de|origen|se refiere|1810|cort[eé]s|bas[ií]lica|revoluci|independencia|intérprete)", "(significa|quiere decir|se dice|se usa|es cuando)")}${notCopy(HANA_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: una expresión, su historia y qué significa, con tus palabras. La claridad queda «pendiente de revisión».",
      { long: true, placeholder: "tu explicación para Hana" },
    ),
    wrapup(
      "U88.L01.a14",
      ["*Malinchista* (la Malinche), *dar el grito* (1810), *las adelitas* y *la bola* (la Revolución), *el que se fue a la Villa…* (la Basílica).", "*Pegar el grito* = quejarse; *dar el grito* = celebrar."],
      ["Después: el cine y la música."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U88.L02 — Cine y música

const RECORDS: Block = {
  kind: "dialogue",
  lines: [
    { who: "«Mil voces» · Doña Chayo y Emi", es: "EMI: Doña Chayo, ¿qué música oía usted a mi edad? DOÑA CHAYO: Boleros, mija. Los domingos mi papá ponía a Los Panchos en el tocadiscos y mi mamá cantaba mientras planchaba. Un bolero es para enamorarse despacito." },
    { who: "2", es: "EMI: ¿Y las rancheras? DOÑA CHAYO: Esas eran para las fiestas y para el despecho. Cuando a mi tía la dejó el novio, se encerró una semana con los discos de José Alfredo Jiménez. Las rancheras no lloran: gritan." },
    { who: "3", es: "EMI: Mi abuelo oye corridos. DOÑA CHAYO: Los corridos cuentan historias: un caballo, una batalla, un bandido. Eran el periódico de los que no leían periódico. Hoy hay corridos que cuentan otras cosas, y no a todo mundo le gustan." },
    { who: "4", es: "EMI: Yo bailo cumbia en las bodas, y un amigo de Veracruz me llevó a un fandango de son jarocho. Todos zapateaban en una tarima de madera. DOÑA CHAYO: ¡Ay, qué bonito! Eso no lo conocí de joven; en mi barrio era pura cumbia." },
    { who: "5", es: "DOÑA CHAYO: Y el cine, mija. Yo vi a Pedro Infante en el cine de la colonia. Y a Cantinflas, que hablaba y hablaba y no decía nada. Por eso, cuando alguien cantinflea, todos entendemos. EMI: Mi profe de historia cantinflea cuando no sabe una respuesta. DOÑA CHAYO: ¡Pues ahí está el detalle!" },
  ],
};

const GENRES = ["El corrido.", "La ranchera.", "El bolero.", "El son jarocho.", "La cumbia."];
const CANTINFLEAR_MODEL = "*Cantinflear* es hablar mucho sin decir nada, como los personajes de Cantinflas. Por ejemplo, cuando le pregunté a mi casero cuándo iba a arreglar la regadera, cantinfleó diez minutos sobre los plomeros y la situación del país, y no me dio ninguna fecha.";
const RECOMMEND_MODEL =
  "Si quieres entender por qué en México todos dicen *cantinflear*, te recomiendo *Ahí está el detalle*, una película de 1940 con Cantinflas. No te voy a contar el final, pero hay una escena en un juzgado donde habla tanto y tan enredado que al final nadie sabe de qué se le acusa. Te va a gustar porque el humor no depende de chistes, sino de las palabras, y porque vas a reconocer a muchos políticos y funcionarios de hoy. Véla con alguien mayor: te va a contar dónde la vio por primera vez.";

const L02: Lesson = {
  id: "U88.L02",
  slug: "u88-l02",
  title: "Cine y música",
  profile: "CO",
  minutes: "14–16",
  objective: "Entender referencias al cine y la música de México y hablar de ellos.",
  version: "1",
  after: ["U88.L01"],
  activities: [
    {
      id: "U88.L02.a01",
      kind: "explain",
      step: 1,
      title: "La Época de Oro, Cantinflas y cinco géneros",
      concepts: [CARD.epocaDeOro, CARD.cantinflear, CARD.bolero, CARD.corrido, CARD.ranchera, CARD.sonJarocho, CARD.cumbia, CARD.mariachi],
      blocks: [
        { kind: "text", text: "**La Época de Oro** del cine mexicano (más o menos de 1936 a 1959): sus películas se veían en todo el mundo hispanohablante, con estrellas como Pedro Infante, Jorge Negrete, María Félix y Dolores del Río. **Cantinflas** (Mario Moreno) hacía personajes que hablaban sin parar sin decir nada; de ahí **cantinflear**, que recoge el diccionario de la RAE. Una película para empezar: *Ahí está el detalle* (1940)." },
        { kind: "text", text: "**El bolero**: canción romántica y lenta, nacida en Cuba y adoptada en México (Agustín Lara, Los Panchos). **La ranchera**: sentimientos fuertes, con mariachi (José Alfredo Jiménez). **El corrido**: cuenta una historia, desde la Revolución. **El son jarocho**: música del sur de Veracruz, con jaranas y zapateado en una tarima (*La bamba* es tradicional). **La cumbia**: de Colombia, para bailar; en México tiene estilos propios [V]." },
        { kind: "note", text: "Aquí no se copian letras ni escenas: se nombran obras para que las busques y las escuches. No confundas *corrido* (cuenta una historia) con *ranchera* (canta un sentimiento)." },
      ],
    },
    pick("U88.L02.a02", CARD.corrido, "Una canción que cuenta la historia de un caballo famoso y de su dueño.", GENRES, 0, "El corrido cuenta historias.", { wrong: { 1: { feedback: "La ranchera canta un sentimiento; el que cuenta una historia es el corrido.", tag: "referente-literal" } } }),
    pick("U88.L02.a03", CARD.ranchera, "Una canción de despecho, con mariachi, para cantar a todo pulmón en una fiesta.", GENRES, 1, "La ranchera."),
    pick("U88.L02.a04", CARD.bolero, "Una canción romántica y lenta, de un trío con guitarras, nacida en Cuba.", GENRES, 2, "El bolero."),
    pick("U88.L02.a05", CARD.sonJarocho, "Música del sur de Veracruz, con jaranas y zapateado en una tarima de madera.", GENRES, 3, "El son jarocho."),
    pick("U88.L02.a06", CARD.cumbia, "Música de origen colombiano que en México se baila en todas las bodas.", GENRES, 4, "La cumbia."),
    {
      id: "U88.L02.a07",
      kind: "explain",
      step: 2,
      title: "La música de su juventud",
      concepts: [],
      blocks: [{ kind: "text", text: "Un episodio de *Mil voces*: doña Chayo y Emi (Unidad 80) comparan la música de su juventud. Con el audio revisado, se podrá oír. Lee y responde en español." }, RECORDS],
    },
    understand("U88.L02.a08", CARD.bolero, "¿Para qué era el bolero, según doña Chayo?", RECORDS, ["(enamor|amor|rom[aá]ntic|despacito)"], "Para enamorarse despacito.", "Parte 1."),
    understand("U88.L02.a09", CARD.ranchera, "¿En qué se distinguen las rancheras de los boleros, según ella?", RECORDS, ["(fiesta|despecho|gritan|fuert|dolor)"], "Las rancheras eran para las fiestas y el despecho, y no lloran: gritan.", "Parte 2."),
    understand("U88.L02.a10", CARD.corrido, "¿Por qué dice que los corridos eran «el periódico»?", RECORDS, ["(cuentan|historia|noticia|lo que pasaba|batalla)", "(no le[ií]an|no sab[ií]an leer|sin peri[oó]dico|los que no)"], "Porque contaban historias y noticias a quienes no leían periódico.", "Parte 3."),
    understand("U88.L02.a11", CARD.cantinflear, "¿Qué es *cantinflear* y cuándo lo hace el profe de Emi?", RECORDS, ["(habl)", "(nada|sin decir|no sabe)"], "Hablar mucho sin decir nada; el profe lo hace cuando no sabe una respuesta.", "Parte 5."),
    own(
      "U88.L02.a12",
      CARD.cantinflear,
      "*Explica* qué es *cantinflear* (20–70 palabras), con un ejemplo tuyo.",
      CANTINFLEAR_MODEL,
      `^${words(20)}(?!(\\S+\\s+){80})${keeps("cantinfle", "(habl)", "(sin decir|nada|no dice|no dijo|vueltas|rodeos|enredad)", "(ejemplo|una vez|cuando|ayer)")}${notCopy(CANTINFLEAR_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: *cantinflear*, su sentido (hablar sin decir nada) y un ejemplo.",
      { long: true, placeholder: "tu explicación y tu ejemplo" },
    ),
    own(
      "U88.L02.a13",
      CARD.bolero,
      "*Recomiéndale* a un amigo (80–120 palabras) una película o una canción mexicana que conozcas, y *di* por qué. Sin copiar la letra ni el guion.",
      RECOMMEND_MODEL,
      `^${words(80)}(?!(\\S+\\s+){130})${keeps("(pel[ií]cula|canci[oó]n|disco|[aá]lbum|serie|bolero|corrido|ranchera|cumbia|son)", "(porque|por eso|ya que|te va a|te gustar)", "(recomiend|tienes que|deber[ií]as|te sugiero|no te pierdas|b[eé]la|esc[uú]chala|ve[ln]a)")}${notCopy(RECOMMEND_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: la obra, la recomendación y el porqué. Que no copies letras ni escenas queda «pendiente de revisión».",
      { long: true, placeholder: "tu recomendación" },
    ),
    wrapup(
      "U88.L02.a14",
      ["Época de Oro (1936–1959); Cantinflas → *cantinflear*.", "Bolero (amor lento), ranchera (sentimiento fuerte), corrido (una historia), son jarocho (Veracruz), cumbia (para bailar)."],
      ["Después: el humor político."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U88.L03 — Humor político

const MANUAL_LINES = [
  "Estimado funcionario en formación: tarde o temprano, alguien le hará una pregunta. Puede ser un periodista, una vecina o, peor aún, un niño. No se alarme. Con estos siete consejos, probados durante décadas en las mejores ventanillas del país, usted podrá hablar durante horas sin decir absolutamente nada.",
  "Primero: agradezca la pregunta. Agradézcala tanto, con tanto entusiasmo y durante tanto tiempo, que a quien la hizo se le olvide qué preguntó.",
  "Segundo: conteste otra pregunta. Si le preguntan cuándo se arreglará el bache de la calle Hidalgo, hable con emoción del gran futuro de la infraestructura nacional. Nadie podrá decir que no habló de calles.",
  "Tercero: use palabras largas. «Implementación», «coordinación interinstitucional», «mesa de trabajo». Una frase con tres palabras de más de cinco sílabas no necesita significar nada: impresiona sola.",
  "Cuarto: forme una comisión. Una comisión es la mejor respuesta, porque convierte cualquier pregunta en una reunión, y cualquier reunión, en otra reunión.",
  "Quinto: cantinflee con dignidad. «Como bien sabemos, y no es que no sepamos, lo que se sabe es lo que hay que saber, y en eso estamos.» Si alguien entiende la frase, repítala hasta que deje de entenderla.",
  "Sexto: pida el trámite correspondiente. Toda pregunta debe presentarse por escrito, en original y tres copias, en la ventanilla 4, que abre los martes de 10:00 a 10:15, excepto los martes.",
  "Séptimo, y más importante: sonría. Una sonrisa amplia es el único documento que nunca le pedirán sellado. Siga estos consejos y llegará lejos; tan lejos, que nadie podrá encontrarlo para hacerle otra pregunta.",
];
const MANUAL: Block = {
  kind: "dialogue",
  lines: [
    ...MANUAL_LINES.map((es, i) => ({ who: i === 0 ? "Columna satírica · «Manual para no contestar una pregunta», por El Licenciado Sinfín" : `Consejo ${i}`, es })),
    { who: "Tira cómica, descrita en palabras", es: "Viñeta 1: un ciudadano llega a la ventanilla con un fólder. —Vengo por mi constancia. —Necesita la copia del comprobante de que entregó la copia. Viñeta 2: el mismo ciudadano, en otra ventanilla. —Vengo por la copia del comprobante. —Necesita la constancia. Viñeta 3: el ciudadano, con barba larga y canas, sigue en la fila. Detrás de él, un letrero: «Trámite rápido»." },
  ],
};

const ADVICE_MODEL = "Octavo: prometa una fecha. Que sea lejana, redonda y, de preferencia, en un año que todavía no exista en el calendario. Cuando llegue, no se preocupe: nadie recuerda las fechas, y si alguien las recuerda, forme otra comisión.";

const L03: Lesson = {
  id: "U88.L03",
  slug: "u88-l03",
  title: "Humor político",
  profile: "CO",
  minutes: "14–16",
  objective: "Entender la sátira y el humor político como forma de crítica, sin tomar partido.",
  version: "1",
  after: ["U88.L02"],
  activities: [
    {
      id: "U88.L03.a01",
      kind: "explain",
      step: 1,
      title: "La sátira exagera para criticar",
      concepts: [P16, P17, CARD.satira, CARD.satirico, CARD.caricatura, CARD.monero, CARD.teatroDeRevista, CARD.burocracia, CARD.ventanilla],
      blocks: [
        { kind: "text", text: "**La sátira exagera para criticar.** En México tiene una larga tradición: la **caricatura política** de los periódicos (los dibujantes se llaman **moneros**) y el **teatro de revista**, con sketches y canciones sobre la actualidad [V]. Sus recursos: la hipérbole, la ironía sostenida (todo el texto dice lo contrario de lo que quiere decir), el juego de palabras, el funcionario que *cantinflea*, el trámite imposible." },
        { kind: "note", text: "Los ejemplos de esta lección se burlan de la **burocracia** y del lenguaje del poder en general, con personajes inventados: sin partidos ni personas reales. Leer una sátira como consejo de verdad es *ironia-literal*." },
      ],
    },
    pick("U88.L03.a02", P17, "El título *Manual para no contestar una pregunta* es…", ["Una ironía: critica a quienes no contestan.", "Un manual de verdad para funcionarios."], 0, "Ironía sostenida: dice lo contrario de lo que quiere decir.", { wrong: { 1: { feedback: "No es un manual de verdad: la columna exagera para criticar a quienes evitan contestar.", tag: "ironia-literal" } } }),
    pick("U88.L03.a03", P16, "«Abre los martes de 10:00 a 10:15, excepto los martes.» ¿Qué recurso es?", ["Una exageración absurda: la ventanilla no abre nunca.", "Un horario de verdad."], 0, "Hipérbole y absurdo: el trámite imposible."),
    pick("U88.L03.a04", P16, "«Convierte cualquier pregunta en una reunión, y cualquier reunión, en otra reunión.» ¿Qué critica?", ["Que las comisiones sirven para no resolver nada.", "Que hay pocas reuniones."], 0, "La repetición muestra el círculo sin salida."),
    {
      id: "U88.L03.a05",
      kind: "explain",
      step: 2,
      title: "El Licenciado Sinfín",
      concepts: [],
      blocks: [{ kind: "text", text: "Una columna satírica y una tira, con personajes inventados. Lee y responde en español." }, MANUAL],
    },
    understand("U88.L03.a06", CARD.satira, "¿Qué critica en realidad la columna?", MANUAL, ["(funcionari|pol[ií]tic|poder|autoridad|burocr|gobierno)", "(no contest|evad|evit|no responde|sin decir|no dice nada|no resuelv)"], "A los funcionarios que hablan mucho para no contestar ni resolver nada.", "La crítica está detrás de los consejos.", { wrong: [ironyLiteral("Da consejos para que los funcionarios contesten mejor.")] }),
    understand("U88.L03.a07", CARD.cantinflear, "¿Qué recurso usa el quinto consejo?", MANUAL, ["(cantinfl|palabrer|hablar sin decir|juego de palabras|repetici|absurd|sab)"], "Cantinflear: un juego de palabras con *saber* que no dice nada.", "Consejo 5."),
    understand("U88.L03.a08", P17, "¿Por qué el título es irónico?", MANUAL, ["(critic|burla|lo contrario|no es (un )?manual|no aconseja|denuncia|se r[ií]e)"], "Porque no es un manual de verdad: se burla de quienes no contestan y critica esa costumbre.", "Ironía sostenida."),
    understand("U88.L03.a09", P16, "¿Qué exageración hay en el sexto consejo?", MANUAL, ["(martes|10:15|quince minutos|excepto|copias|nunca abre)"], "La ventanilla abre quince minutos los martes, excepto los martes: o sea, nunca.", "Hipérbole hasta el absurdo."),
    understand("U88.L03.a10", CARD.tramite, "¿Qué tiene de absurdo la tira?", MANUAL, ["(c[ií]rculo|copia|constancia|nunca termina|vuelta|barba|canas|r[aá]pido|una pide la otra)"], "Cada ventanilla pide lo que da la otra, así que el trámite nunca termina, y el letrero dice «Trámite rápido».", "El círculo burocrático."),
    bank("U88.L03.a13", "v-la-satira", "Un consejo más, en la misma voz: ¿cuál sigue el estilo del manual?", ["Octavo: conteste con claridad y dé una fecha.", "Octavo: prometa una fecha. Que sea lejana, redonda y, de preferencia, imposible de verificar.", "Octavo: los funcionarios no deberían hacer eso."], 1, "La sátira mantiene la ironía: un consejo «útil» que en realidad critica.", { wrong: { 0: { feedback: "Es un consejo de verdad: se pierde la ironía.", tag: "ironia-literal" } } }),
    own(
      "U88.L03.a11",
      CARD.satira,
      "*Escribe* un consejo más para el manual (25–80 palabras), en la misma voz: con *usted*, exagerando, sin personas ni partidos reales.",
      ADVICE_MODEL,
      `^${words(25)}(?!(\\S+\\s+){90})${keeps("(octav|noven|consejo|[uú]ltimo)", `(${["diga", "conteste", "responda", "pida", "cite", "mencione", "prometa", "haga", "forme", "mande", "recuerde", "evite", "use", "ponga", "cambie", "agradezca", "felicite", "sonr[ií]a", "no se preocupe", "invente", "anuncie", "presente", "deje"].join("|")})`)}${avoids("(t[uú]|haz|di|pide|contesta|promete)")}${avoids("(pri|prd|pan|morena|amlo|obrador|sheinbaum|calder[oó]n|fox|pe[nñ]a nieto)")}${noCopyFrom(MANUAL_LINES.join(" "))}${notCopy(ADVICE_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: un consejo numerado, con *usted* (*prometa, forme…*), sin nombres de partidos ni de políticos reales y sin copiar seis palabras seguidas de la columna. Que sea gracioso queda «pendiente de revisión».",
      { long: true, placeholder: "Octavo: …" },
    ),
    wrapup(
      "U88.L03.a12",
      ["La sátira exagera para criticar: hipérbole, ironía sostenida, juego de palabras, el trámite imposible.", "Se critica la burocracia y el lenguaje del poder, no a personas ni partidos."],
      ["Después: tu comentario cultural."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U88.L04 — Comentario cultural

/** Rubric H at C2: context, analysis, a larger connection and a figure of one's own. */
const CONTEXT = keeps("(19\\d\\d|20\\d\\d|siglo|[eé]poca|a[nñ]os)", "(pint|escrib|compu|grab|dirig|film|constru|autor|cantante|artista|arquitect|m[uú]sic)");
const ANALYSIS = times(2, "(lo que llama la atenci[oó]n|llama la atenci[oó]n|en primer lugar|en segundo lugar|por un lado|por otro lado|por otra parte|adem[aá]s|asimismo|destaca|sobresale|el contraste)");
const LARGER = keeps("(m[eé]xico|pa[ií]s|tradici[oó]n|[eé]poca|sociedad|para m[ií]|mi experiencia|me recuerda|historia|ciudad)");
const OWN_FIGURE = `(?:(?=.*${QUESTION})|(?=.*${CONTRAST})|${figures(1)})`;
const comment = (min: number, max: number, model: string) =>
  `^${words(min)}(?!(\\S+\\s+){${max + 20}})${CONTEXT}${ANALYSIS}${LARGER}${OWN_FIGURE}${NO_MARKER_WITHOUT_COMMA}${NO_CALQUE}${noCopyFrom(model)}${notCopy(model)}${LONG_TEXT}$`;
const COMMENT_CHECK =
  "Rúbrica H (comentario), lo que se comprueba ya: la extensión; el contexto (época o año, y quién la hizo); dos observaciones de análisis (*lo que llama la atención, en primer lugar, por otra parte…*); la relación con algo más grande (México, una época, tu experiencia); un recurso retórico propio (una pregunta, una antítesis o una figura declarada); coma tras cada marcador inicial; ni calcos ni seis palabras seguidas del modelo. Que no sea un resumen y que no copies letras queda «pendiente de revisión».";

const MURAL = [
  "El mural «Las manos del mercado» cubre la pared del fondo del mercado de mi colonia, en Santa María, desde 1987 (es una obra inventada para esta lección). Lo pintó Rosa Tejeda, maestra de dibujo de la secundaria del barrio, con ayuda de sus alumnos, dos años después del terremoto que dejó el edificio con grietas y a medio vecindario sin casa. Hay que situarlo en esa época: la ciudad se estaba reconstruyendo con poco dinero y mucha organización vecinal, y el mercado fue uno de los primeros lugares que volvieron a abrir.",
  "A primera vista, el mural muestra una escena cotidiana: una larga fila de personas frente a los puestos, de izquierda a derecha, desde la madrugada hasta la noche. Al fondo se ven los volcanes; en primer plano, cajas de jitomate, montones de chiles, una báscula y un perro dormido.",
  "Lo que llama la atención, en primer lugar, es que casi no se ven caras. Tejeda pintó manos: manos que pesan, que cobran, que cargan bolsas, que le dan una probadita de queso a un niño. Esa decisión cambia el sentido de la escena. El mercado no aparece como un lugar de compras, sino como una red de trabajo y de favores en la que nadie es protagonista y todos son necesarios.",
  "En segundo lugar, la luz no es la de una sola hora. A la izquierda amanece, en el centro es mediodía y a la derecha ya se prendieron los focos de los puestos. El día entero cabe en una pared, como si la pintora quisiera decir que el mercado no se detiene nunca, ni siquiera después de un terremoto.",
  "Por otra parte, el mural dialoga con una tradición más grande. Los muralistas de la primera mitad del siglo XX pintaron la historia de México en edificios públicos, con héroes y batallas. Tejeda, en cambio, pintó a la señora de los nopales y al cargador del pasillo tres. ¿No es esa también una manera de contar la historia de un país?",
  "Para mí, el mural es parte de la vida diaria. Paso frente a él cada sábado y, durante años, ni lo miraba. Lo vi de verdad la tarde en que doña Chayo me señaló una mano con un anillo de plata: era la de su mamá, que vendía flores en la entrada y posó para la pintora. Desde entonces, cada vez que hago fila, busco esa mano.",
  "En definitiva, «Las manos del mercado» no es una obra famosa ni aparece en las guías, pero dice algo que muchas obras famosas callan: que un barrio se levanta con las manos de todos.",
].join(" ");

const CONTEXT_MODEL = "«Las manos del mercado» es un mural de 1987 que pintó Rosa Tejeda, maestra de dibujo, con sus alumnos de secundaria. Hay que situarlo dos años después del terremoto, cuando el barrio se reconstruía con poco dinero y mucha organización de los vecinos.";

const L04: Lesson = {
  id: "U88.L04",
  slug: "u88-l04",
  title: "Comentario cultural",
  profile: "ES",
  minutes: "22–26",
  objective: "Escribir un comentario de una obra cultural mexicana: libro, película, canción, pintura o lugar.",
  version: "1",
  after: ["U88.L03"],
  activities: [
    {
      id: "U88.L04.a01",
      kind: "explain",
      step: 1,
      title: "Situar, describir, analizar, relacionar",
      concepts: [CARD.situar, CARD.contexto, CARD.obra],
      blocks: [
        { kind: "text", text: "El comentario **sitúa** la obra (época, autor, **contexto**), la **describe** brevemente, la **analiza** (qué dice y cómo lo dice) y la **relaciona** con algo más grande: una época, una idea de México, tu propia experiencia. Usa los marcadores de C1 (*en primer lugar, por otra parte, en definitiva*)." },
        { kind: "text", text: "No es una reseña que cuenta la obra (*resena-resumen*), ni un análisis sin contexto (*comentario-sin-contexto*). Si comentas una canción o un libro, no copies más de una línea: describe con tus palabras." },
        { kind: "note", text: "Del comentario de Lucía sobre un mural de su mercado: «*Lo que llama la atención, en primer lugar, es que casi no se ven caras.*» «*¿No es esa también una manera de contar la historia de un país?*»" },
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    pick("U88.L04.a02", CARD.obra, "¿Cuál de estas frases comenta y no solo resume?", ["Que casi no se vean caras convierte el mercado en una red de trabajo.", "En el mural hay una fila de personas y unos volcanes."], 0, "Explica qué efecto tiene una decisión de la pintora.", { wrong: { 1: { feedback: "Eso solo describe. El comentario dice qué significa lo que se ve.", tag: "resena-resumen" } } }),
    bank("U88.L04.a06", "v-situar", "El párrafo de contexto *sitúa* la obra. ¿Qué incluye?", ["Qué es, quién la hizo, cuándo y dónde", "Todo lo que pasa en la obra, en orden", "Si te gustó o no"], 0, "Situar es dar época, autor y contexto; el análisis viene después.", { wrong: { 1: { feedback: "Contarla entera es resumir, no situar.", tag: "resena-resumen" } } }),
    own(
      "U88.L04.a03",
      CARD.situar,
      "*Escribe* el párrafo de contexto (30–100 palabras) de la obra que vas a comentar: qué es, quién la hizo, cuándo y en qué época.",
      CONTEXT_MODEL,
      `^${words(30)}(?!(\\S+\\s+){110})${CONTEXT}${notCopy(CONTEXT_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: el año o la época, y quién la hizo.",
      { long: true, placeholder: "el contexto de tu obra" },
    ),
    {
      ...journal(
        "U88.L04.a04",
        CARD.obra,
        "*Escribe* tu comentario cultural (400–600 palabras) de una obra mexicana que conozcas: contexto, descripción breve, al menos dos observaciones de análisis, la relación con algo más grande y al menos un recurso retórico propio. Sin copiar letras ni fragmentos. Se guarda en tu Diario.",
        MURAL,
        comment(400, 600, MURAL),
        COMMENT_CHECK,
        { maxChars: 6000, placeholder: "tu comentario" },
      ),
    },
    wrapup(
      "U88.L04.a05",
      ["Comentario: situar, describir poco, analizar mucho, relacionar con algo más grande.", "Una pregunta o una antítesis propias le dan voz."],
      ["Siguiente: la comprobación de la Unidad 88 y del curso C2.2."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U88.L05 — Comprobación de la Unidad 88 y del curso C2.2

const AFTER_DINNER_LINES = [
  { who: "Sobremesa en casa de los papás de Mariana (guion) · Don Arturo", es: "Pásenle, pásenle. ¿Quién quiere más café?" },
  { who: "Rodrigo", es: "Yo sí, gracias. Mañana subo al cerro de la Silla temprano, pero hoy aguanto. Ayer me dieron raite desde el aeropuerto en una troca, ¡bien a gusto!" },
  { who: "Dulce", es: "Yo no, que me da mucho calor. ¡Bo', qué rico está este pan! En la tarde siempre comemos pam dulce, y mi mamá le pone frijol con puerco a todo, hasta que no queda ni el xix." },
  { who: "Quique", es: "Este flan está bien bueno; mi abuela hacía uno igual. Sorry, ahorita le llamo para atrás a mi mamá, que me marcó dos veces." },
  { who: "Doña Luz", es: "Ay, Quique, ¡no seas malinchista con tu sorry! —se rio—. Aquí todos hablamos como queremos. Bueno, menos tu tío, que cada que pierde su equipo pega el grito en el cielo." },
  { who: "Don Arturo", es: "Y el que se levante por más flan, ya sabe: el que se fue a la Villa perdió su silla. (Rodrigo se levanta; Dulce se sienta en su lugar, muerta de risa.)" },
  { who: "Mariana", es: "Mi tía Rosa le pidió a la alcaldía que arreglaran la banqueta, y un funcionario le habló media hora sin decirle nada. DON ARTURO: Ah, la cantinfleó. ¡Ahí está el detalle!" },
];
const AFTER_DINNER: Block = { kind: "dialogue", lines: AFTER_DINNER_LINES };
const GUIDE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Columna satírica · «Guía del ciudadano paciente», por El Licenciado Sinfín", es: "Querido ciudadano: si un trámite le parece lento, felicidades: está usted viviendo la experiencia completa. Le recomendamos traer lonche, cobija y una novela larga, de preferencia en varios tomos. Si la ventanilla cierra justo cuando usted llega, no lo tome personal: cierra para todos, aunque a algunos les cierra más. Recuerde que la paciencia es una virtud, y la nuestra es una oficina muy virtuosa: aquí se practica la paciencia todos los días, en horario corrido, de 9:00 a 9:10." },
  ],
};
const ATOLE: Block = {
  kind: "dialogue",
  lines: [
    { who: "Artículo · «Dar atole con el dedo»", es: "*Dar atole con el dedo* significa engañar a alguien con promesas o con muy poco, para que se quede tranquilo sin darle lo que pide. La explicación más repetida viene de la cocina: a un bebé que llora se le moja el dedo en atole para que lo pruebe y se calme, aunque no coma de verdad [V]. El atole, bebida de maíz de origen prehispánico, aparece en muchas expresiones; esta es, quizá, la más usada para hablar de autoridades que prometen y no cumplen." },
  ],
};
const CHECK: Block = { kind: "dialogue", lines: [...AFTER_DINNER.lines, ...GUIDE.lines, ...ATOLE.lines] };

const GUESTS = ["rodrigo", "dulce", "quique", "(do[nñ]a )?luz", "(don )?arturo", "mariana"];
/** Two different people of the after-dinner talk named (cita-sin-fuente). */
const TWO_GUESTS = `(?:${GUESTS.flatMap((a, i) => GUESTS.slice(i + 1).map((b) => `(?=.*${at(a)})(?=.*${at(b)})`)).join("|")})`;
const NUANCE = `(?=.*${at("(ahora bien|no obstante|sin que eso signifique|sin embargo|aun as[ií]|con todo|dicho esto)")})`;
const FIRST_PERSON = `(?=.*${at("(yo|me|mi|mis|conmigo|recuerdo)")})`;
const OPEN_END = `(?=[\\s\\S]*(\\?|${at("(quiz[aá]s?|tal vez|todav[ií]a|a[uú]n no|sigo|seguir[eé])")}[^.?!]*)[.!]*$)`;

const REFLECTION_MODEL =
  "¿Por qué nos reímos tanto en esa sobremesa? Al principio pensé que era por el flan, pero después me di cuenta de que todos estaban jugando con la lengua. Doña Luz llamó malinchista a Quique por un simple «sorry», y él se rio en lugar de ofenderse; Rodrigo y Dulce hablaban cada uno con las palabras de su tierra, y nadie corrigió a nadie. Me acordé de mis primeras semanas en México, cuando pedía perdón cada vez que no entendía una palabra. Ahora bien, no todo fue tan inocente: detrás del chiste de la cantinfleada había una queja real, la de la tía de Mariana, que nunca consiguió que le arreglaran la banqueta. El humor nos permite decir cosas serias sin pelear, sin que eso signifique que las cosas cambien. Quizá por eso en México la sobremesa dura tanto: es el lugar donde se puede criticar, presumir el acento propio y reírse del ajeno, todo al mismo tiempo y en la misma mesa.";
const SHORT_COMMENT_MODEL = [
  "«La última función» es una película de 2009 del director poblano Tomás Arreola (obra inventada para esta lección). Se filmó en un cine de barrio que de verdad iba a cerrar, en los años en que las salas pequeñas desaparecían frente a los complejos de las plazas comerciales. Hay que situarla en esa época para entender su tristeza.",
  "La historia es sencilla: don Lalo, el proyeccionista, prepara la última función antes de que demuelan el cine, y los vecinos llegan uno por uno con sus recuerdos.",
  "Lo que llama la atención, en primer lugar, es que casi toda la película ocurre en la cabina de proyección: vemos la pantalla de lejos, como la ve don Lalo. En segundo lugar, el sonido de la película que se proyecta se mezcla con las conversaciones de la sala, de modo que el pasado y el presente hablan al mismo tiempo.",
  "Para mí, la película habla de algo más grande que un cine: de cómo las ciudades mexicanas cambian sus lugares de encuentro por lugares de consumo. En mi colonia pasó lo mismo con el cine Variedades, que hoy es una farmacia. ¿Dónde se juntan hoy los vecinos de un barrio? Arreola no responde; solo apaga el proyector y deja la sala a oscuras.",
].join(" ");

const L05: Lesson = {
  id: "U88.L05",
  slug: "u88-l05",
  title: "Comprobación de la Unidad 88 y del curso C2.2",
  profile: "CP",
  minutes: "32–40",
  objective: "Demostrar sin ayuda lo aprendido en el curso C2.2: variedades, lengua y sociedad, referentes culturales, sátira, reflexión y comentario.",
  version: "1",
  after: ["U88.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U88.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación del curso C2.2",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas, en dos partes. **Parte 1 (comprensión y variación):** una sobremesa en casa de los papás de Mariana, con invitados de Monterrey, Mérida y San Antonio (guion leído; con el audio revisado se podrá oír), una columna satírica nueva y un artículo sobre una expresión. **Parte 2 (escritura):** un párrafo de reflexión y un comentario breve. Cada parte se califica por separado: «Logrado» desde el 80 %. Nada se bloquea." },
        { kind: "note", text: RUBRIC_NOTE_C2 },
        CHECK,
      ],
    },
    understand("U88.L05.a02", "F34", "Parte 1 · ¿De dónde es Rodrigo y qué palabras lo muestran?", CHECK, ["(monterrey|norte|nuevo le[oó]n|regio)", "(cerro de la silla|troca|raite)"], "De Monterrey, en el norte: el cerro de la Silla, *raite* y *troca*.", "Unidad 85."),
    understand("U88.L05.a03", "F34", "Parte 1 · ¿De dónde es Dulce y qué palabras lo muestran?", CHECK, ["(m[eé]rida|yucat[aá]n|pen[ií]nsula|sureste)", "(bo|pam|xix)"], "De Yucatán (Mérida): *bo'*, *pam* por *pan* y *xix*.", "Unidad 85."),
    understand("U88.L05.a04", "v-la-alternancia-de-lenguas", "Parte 1 · ¿De dónde es Quique y qué lo muestra en su forma de hablar?", CHECK, ["(san antonio|texas|estados unidos)", "(sorry|para atr[aá]s|ingl[eé]s|alternancia|calco)"], "De San Antonio, Texas: alterna con el inglés (*sorry*) y usa el calco *llamar para atrás*.", "Unidad 86."),
    understand("U88.L05.a05", CARD.malinchista, "Parte 1 · ¿Por qué doña Luz llama *malinchista* a Quique, y en qué tono?", CHECK, ["(sorry|ingl[eé]s)", "(broma|risa|se ri[oó]|cari[nñ]o|jugando|juego|en serio no)"], "Por decir *sorry* en inglés; lo dice en broma, riéndose.", "El referente, en tono de juego.", { wrong: [literal("Porque Quique traicionó a México.", "Al pie de la letra no: lo dice en broma, por una palabra en inglés.")] }),
    understand("U88.L05.a06", CARD.villa, "Parte 1 · ¿Qué pasa cuando Rodrigo se levanta, y qué expresión lo anunciaba?", CHECK, ["(silla|lugar|asiento|se sienta)", "(villa)"], "Dulce se sienta en su lugar: *el que se fue a la Villa perdió su silla*.", "Referente: la Basílica."),
    understand("U88.L05.a07", CARD.satira, "Parte 1 · ¿Qué critica la «Guía del ciudadano paciente»?", CHECK, ["(tr[aá]mite|burocr|oficina|ventanilla|lent|espera)"], "La lentitud de los trámites y de las oficinas que hacen esperar a la gente.", "Sátira de la burocracia.", { wrong: [ironyLiteral("Que los ciudadanos deben ser más pacientes.")] }),
    understand("U88.L05.a08", P17, "Parte 1 · ¿Qué ironía hay en «la nuestra es una oficina muy virtuosa»?", CHECK, ["(paciencia|esperar|hace esperar|obliga|lent|9:10|diez minutos)"], "Que la oficina es «virtuosa» porque obliga a la gente a tener paciencia, es decir, porque es lentísima.", "Dice lo contrario de lo que quiere decir."),
    understand("U88.L05.a09", "v-dar-atole-con-el-dedo", "Parte 1 · ¿Qué significa *dar atole con el dedo* y de dónde viene, según el artículo?", CHECK, ["(engañ|promesa|poco|calmar|tranquil)", "(beb[eé]|dedo|probar|cocina|atole)"], "Engañar con promesas o con poco; viene de calmar a un bebé con un dedo mojado en atole.", "Un referente de la vida diaria [V]."),
    own(
      "U88.L05.a10",
      "avanzado-sustantivos-abstractos-1-identidad",
      "Parte 2 · *Escribe* un párrafo de reflexión (150–200 palabras) sobre lo que pasó en la sobremesa: una pregunta, tu experiencia, al menos dos personas de la sobremesa nombradas, un matiz y un cierre abierto.",
      REFLECTION_MODEL,
      `^${words(150)}(?!(\\S+\\s+){220})(?=.*¿[^?]{6,}\\?)${FIRST_PERSON}${TWO_GUESTS}${NUANCE}${OPEN_END}${avoids("(este ensayo sostiene|queda demostrado|est[aá] claro que|es evidente que|sin lugar a dudas)")}${NO_MARKER_WITHOUT_COMMA}${noCopyFrom(AFTER_DINNER_LINES.map((l) => l.es).join(" "))}${notCopy(REFLECTION_MODEL)}${LONG_TEXT}$`,
      "Rúbrica E, lo que se comprueba ya: la extensión, una pregunta, la primera persona, dos personas nombradas, un matiz, un cierre abierto, ninguna tesis cerrada, y sin copiar seis palabras seguidas del guion.",
      { long: true, placeholder: "tu reflexión" },
    ),
    own(
      "U88.L05.a11",
      CARD.obra,
      "Parte 2 · *Escribe* un comentario breve (200–300 palabras) de una obra mexicana que conozcas (libro, película, canción, pintura o lugar). Sin copiar letras ni fragmentos.",
      SHORT_COMMENT_MODEL,
      comment(200, 300, SHORT_COMMENT_MODEL),
      COMMENT_CHECK,
      { long: true, maxChars: 4000, placeholder: "tu comentario" },
    ),
    wrapup(
      "U88.L05.a12",
      ["Comprobación del curso C2.2 terminada: variedades, lengua y sociedad, cultura, sátira, reflexión y comentario.", "Lo que haya que reforzar vuelve en tus repasos."],
      ["Siguiente: el proyecto final y la comprobación del nivel C2 (Unidad 89)."],
    ),
  ],
};

export const UNIT_88: Unit = {
  id: "U88",
  slug: "u88",
  number: 88,
  level: "c2",
  course: "C2.2",
  title: "Cultura en profundidad",
  english: "Culture in depth",
  purpose:
    "Los referentes históricos y culturales que más aparecen en la conversación, el cine y la música, el humor político como forma de crítica y un comentario cultural propio. Cierra el curso C2.2 con su comprobación.",
  note: "Sin juicios políticos, partidos ni personas reales en la sátira. Las obras reales se nombran sin copiar letras ni escenas; el mural y la película de los modelos son inventados. Las notas históricas están pendientes de revisión cultural.",
  lessons: [L01, L02, L03, L04, L05],
};
