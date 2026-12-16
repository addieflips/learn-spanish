// Unit 83 — Estilo propio (Course C2.1, C2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C2.md §2, Unidad 83 (U83.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Controlling style: the same facts for three readers (rubric J, criterion
// 1), a chronicle with a voice of its own (criterion 3; the answer limit
// rises to 8,000 characters, CC2-7, and the text is saved in the Journal),
// and a revision workshop where every change has its reason (criterion 4).
// The rules check the facts, the form of address, the scenes, the dialogue,
// the declared figures and the reasons; whether the style works stays
// «pendiente de revisión» (CC2-6). Comparing three versions with each other
// needs the tutor: each version is checked on its own. The library, Hana's
// chronicle, the book fair and the paragraphs to revise are originals; the
// list of Mexican chroniclers to read waits for validation [P] and is not
// shown yet.
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup } from "./a1";
import { at } from "./a2";
import { noCopyFrom } from "./b2";
import { LONG_TEXT, NO_COLLOQ, NO_UD, avoids, keeps } from "./c1";
import { NO_LEGAL, OPEN_CLOSE, RUBRIC_NOTE_C2, figures, understand } from "./c2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_83_CONTENT_KEY = "sobremesa-lesson-content-u83";


/** Catalogue senses practised in this unit. */
const CARD = {
  registro: "v-registro-linguistico",
  oficio: "trabajo-oficina-y-administracion-oficio",
  locatario: "v-el-locatario",
  alcaldia: "v-la-alcaldia",
  cronica: "v-la-cronica",
  cronista: "v-el-cronista",
  escena: "extra-ideas-y-conceptos-1-escena",
  detalle: "extra-ideas-y-conceptos-1-detalle",
  ritmo: "avanzado-arte-y-entretenimiento-ritmo",
  repeticion: "v-la-repeticion",
  pulir: "v-pulir",
  tianguis: "basico-lugares-tianguis",
  marchante: "local-cortesia-y-rituales-marchante-marchanta",
  regateo: "v-el-regateo",
  pregon: "v-el-pregon",
  puesto: "v-el-puesto-de-mercado",
};

/** A text as numbered paragraphs, under one heading. */
const paragraphs = (heading: string, ps: string[]): Block => ({
  kind: "dialogue",
  lines: ps.map((es, i) => ({ who: i === 0 ? `${heading} (1/${ps.length})` : `(${i + 1}/${ps.length})`, es })),
});

/** No tú (b2.NO_TU reads the demonstrative *estas* as *estás*). */
const NO_TU = `(?!.*${at("(puedes|podr[ií]as|tienes|quieres|te|ti|t[uú]|tus|contigo|eres|estás|sabes|ven|vente|trae)")})`;
/** The marks of an official letter (oficio). */
const OFFICIAL = "(?=.*(por medio del presente|me permito|nos permitimos|(le|les) (informo|informamos|comunico|comunicamos|hago saber|hacemos saber)|atentamente|solicit|tengo el agrado|tenemos el agrado))";
/** A marker of time or place: a chronicle moves through scenes. */
const MARK =
  "(a las [a-z0-9:]+|al amanecer|en la mañana|por la mañana|al mediod[ií]a|en la tarde|por la tarde|en la noche|por la noche|m[aá]s tarde|horas despu[eé]s|minutos despu[eé]s|al final|en la esquina|en el pasillo|en la entrada|al fondo|junto a|frente a|en el puesto|en la calle|afuera|adentro|en la plaza|en el centro|a un lado|del otro lado|m[aá]s adelante|enfrente)";
/** At least two scenes: two markers of time or place. */
const SCENES = `(?=(.*?${MARK}){2})`;
/** Something seen, heard, smelt or tasted. */
const SENSES = "(?=.*(huel|olor|oler|ruido|grit|color|sabor|calor|fr[ií]o|luz|sol|voz|son[oóa]|suena|brill|dulce|salad|amarg|picante|ves|se ve|se oye|o[ií]a|o[ií]mos))";
/** Somebody speaks: a dash or a verb of saying. */
const DIALOGUE = "(?=.*(—|dice:|dijo:|me dice|me dijo|nos dice|nos dijo|pregunt[aó]|contest[aó]|grit[aó]|respond[eií]|respondi[oó]|explica:|explic[oó]))";
/** Three changes with their reasons (rubric J, criterion 4). */
const REASONS = "(?=(.*?(porque|para (no|que|evitar|dar|variar|quitar|ganar|que se)|ya que|as[ií] (se|no|el|la|queda|suena))){3})";
const CHANGES = "(?=(.*?(cambi|quit|agregu|añad|reemplac|sustitu|mov[ií]|cort[eé]|un[ií]|separ[eé]|elimin|sustitu|divid)){3})";

// ---------------------------------------------------------------------------
// U83.L01 — Un texto, tres públicos

const TWO_MODEL =
  "A) Por medio del presente, los locatarios del Mercado de Santa María informamos a la alcaldía que el mercado permanecerá cerrado del 1 de marzo al 31 de mayo por obras de remodelación. Solicitamos su apoyo para instalar puestos provisionales en la calle Pino. Atentamente, la mesa directiva. B) ¡Nos ponemos guapos! 🛠️ Del 1 de marzo al 31 de mayo el mercado cierra por remodelación. Mientras tanto, encuéntranos en los puestos de la calle Pino. ¡Regresamos más bonitos que nunca!";
const LIBRARY: Block = {
  kind: "dialogue",
  lines: [
    { who: "Los datos · Biblioteca Pública Amado Nervo, colonia Santa María", es: "Desde el lunes 3 de febrero amplía su horario." },
    { who: "Lunes a sábado", es: "de 8:00 a 21:00 (antes, de 9:00 a 17:00)." },
    { who: "Domingos", es: "de 10:00 a 14:00 (antes, cerrado)." },
    { who: "Por qué", es: "seis vecinos voluntarios se capacitaron para atender." },
    { who: "Además", es: "hora del cuento para niños, los sábados a las 11:00." },
  ],
};
/** Every version keeps every fact (rubric J, criterion 1; estilo-datos-cambian). */
const LIBRARY_FACTS = keeps("(3|tres) de febrero", "lunes a s[aá]bado", "(8|ocho)", "(21|9 de la noche|nueve de la noche|9 pm|9 p\\. ?m)", "domingo", "(10|diez)", "(14|2 de la tarde|dos de la tarde|2 pm|2 p\\. ?m)");
const OFFICIAL_MODEL =
  "A la Dirección de Cultura de la alcaldía. Asunto: ampliación del horario de la Biblioteca Pública Amado Nervo. Por medio del presente, me permito informarle que, a partir del lunes 3 de febrero, la Biblioteca Pública Amado Nervo, ubicada en la colonia Santa María, ampliará su horario de servicio. De lunes a sábado abrirá de 8:00 a 21:00 horas, en lugar de 9:00 a 17:00, y por primera vez dará servicio los domingos, de 10:00 a 14:00 horas. La ampliación es posible gracias a la incorporación de seis voluntarios capacitados, sin costo adicional para la alcaldía. Asimismo, los sábados a las 11:00 se ofrecerá la hora del cuento para niñas y niños. Sin otro particular, le envío un cordial saludo. Atentamente, Rosa Elena Domínguez, coordinadora de la biblioteca.";
const NOTICE_MODEL =
  "Vecinas y vecinos de Santa María: ¡buenas noticias! A partir del lunes 3 de febrero, la biblioteca de la colonia va a abrir más horas. De lunes a sábado los esperamos de 8 de la mañana a 9 de la noche, ya no solo de 9 a 5. Y ahora también abrimos los domingos, de 10 de la mañana a 2 de la tarde. Esto es posible gracias a seis vecinos voluntarios que se capacitaron para ayudar. Los sábados a las 11, además, hay hora del cuento para los más pequeños. Vengan a estudiar, a leer el periódico o simplemente a sentarse un rato en silencio. La biblioteca es de todos.";
const POSTER_MODEL =
  "¡Hola, lector o lectora! Tu biblioteca, la Amado Nervo, ahora abre más horas. Desde el lunes 3 de febrero puedes venir de lunes a sábado, de 8 de la mañana a 9 de la noche. ¡Y también los domingos, de 10 de la mañana a 2 de la tarde! Así puedes hacer la tarea, leer cómics o buscar libros de dinosaurios, de piratas o de lo que tú quieras. Los sábados a las 11 te esperamos en la hora del cuento: hay cuentos, dibujos y mucha imaginación. Ven con tu familia o con tus amigos. ¡Aquí cada libro es una puerta a otro mundo!";
const THREE_NOTE =
  "Rúbrica J, puntos que se comprueban ya en esta versión: 80–150 palabras, todos los datos (3 de febrero, lunes a sábado de 8 a 21, domingos de 10 a 14) y un trato constante. Que las tres versiones no repitan frases entre sí queda «pendiente de revisión».";

const L01: Lesson = {
  id: "U83.L01",
  slug: "u83-l01",
  title: "Un texto, tres públicos",
  profile: "ES",
  minutes: "18–22",
  objective: "Reescribir la misma información para tres públicos cambiando léxico, oraciones, trato y propósito, sin perder ningún dato.",
  version: "1",
  after: ["U82.L04"],
  activities: [
    {
      id: "U83.L01.a01",
      kind: "explain",
      step: 2,
      title: "Cinco preguntas antes de escribir",
      concepts: [CARD.registro, CARD.oficio, CARD.locatario, CARD.alcaldia],
      blocks: [
        { kind: "text", text: "**¿Quién lee? ¿Qué necesita saber o hacer? ¿Qué trato:** *usted, ustedes, tú* o impersonal? **¿Qué largo? ¿Qué tono?** Las respuestas cambian todo: las palabras, el largo de las oraciones, el orden. Los **datos** no cambian nunca." },
        {
          kind: "examples",
          items: [
            { es: "Por medio del presente, los locatarios del Mercado de Santa María solicitamos…", en: "oficio a la alcaldía: *usted*, formal, asunto y cierre" },
            { es: "Vecinas y vecinos: del 1 de marzo al 31 de mayo el mercado estará cerrado…", en: "aviso: *ustedes*, claro, lo práctico primero" },
            { es: "¡Nos ponemos guapos! 🛠️ Del 1 de marzo al 31 de mayo…", en: "redes del mercado: cercano, breve, con humor" },
          ],
        },
        { kind: "note", text: "Dos errores comunes: una versión pierde o cambia una fecha (*estilo-datos-cambian*), o las tres versiones solo cambian el saludo (*estilo-igual*). Un *oficio* es una carta oficial; un *locatario* es quien tiene un puesto en un mercado público." },
      ],
    },
    pick("U83.L01.a02", CARD.registro, "Hay que pedirle a la alcaldía permiso para cerrar la calle el día de la fiesta del barrio. ¿Qué texto?", ["Un oficio de *usted*: asunto, datos completos y un cierre formal.", "Un mensaje de *tú*, corto y con emojis."], 0, "Autoridad, petición formal: oficio."),
    pick("U83.L01.a03", CARD.registro, "Un cartel para niñas y niños de primaria sobre la hora del cuento. ¿Cómo?", ["Oraciones cortas, *tú*, palabras concretas y una invitación directa.", "Oraciones largas e impersonales: *se informa a los usuarios…*"], 0, "Lectores pequeños: frases cortas, trato cercano, algo que hacer."),
    pick("U83.L01.a04", CARD.registro, "Tres versiones de un aviso cambian solo el saludo: «Estimados señores», «Vecinos», «¡Hola!». El resto es igual. ¿Qué problema tienen?", ["Son iguales por dentro: el léxico, el largo y el tono no cambiaron.", "Ninguno: el saludo basta para cambiar de público."], 0, "Cambiar de público es cambiar todo el texto, no la primera palabra.", { wrong: { 1: { feedback: "Solo cambió el saludo: el resto sigue hablándole a otro público.", tag: "estilo-igual" } } }),
    bank("U83.L01.a12", "v-registro-linguistico", "Mismos datos, otro público. Para el cartel infantil, ¿qué versión de «El horario se amplía a partir del lunes 3 de febrero» sirve?", ["¡Desde el lunes 3 de febrero, tu biblioteca abre más horas!", "Se informa que el horario será ampliado a partir del 3 de febrero.", "¡Tu biblioteca abre más horas!"], 0, "Cambia el tono y el trato (*tú*, frase corta), pero conserva la fecha. La tercera pierde el dato.", { wrong: { 2: { feedback: "Cambió el tono, pero se perdió la fecha.", tag: "estilo-datos-cambian" } } }),
    own(
      "U83.L01.a05",
      CARD.oficio,
      "El mercado del barrio cerrará del 1 de marzo al 31 de mayo por remodelación. *Escribe* dos versiones (25–80 palabras cada una): **A)** un oficio a la alcaldía; **B)** una publicación para las redes del mercado. Empieza cada una con «A)» y «B)».",
      TWO_MODEL,
      `^${words(40)}(?!(\\S+\\s+){180})(?=[\\s\\S]*A\\)[\\s\\S]*B\\))(?=[\\s\\S]*A\\)[\\s\\S]*?(por medio del presente|me permito|nos permitimos|informamos|informo|solicit|atentamente)[\\s\\S]*?B\\))(?=(.*?(1|primero) de marzo){2})(?=(.*?31 de mayo){2})${notCopy(TWO_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: las dos versiones, las dos fechas en cada una y las marcas del oficio en la A. Si la B suena de verdad a redes queda «pendiente de revisión».",
      { long: true, placeholder: "A) … B) …" },
    ),
    {
      id: "U83.L01.a06",
      kind: "explain",
      step: 5,
      title: "Una noticia, tres textos",
      concepts: [],
      blocks: [
        { kind: "text", text: "La biblioteca pública de la colonia amplía su horario. Vas a escribir la noticia tres veces: un oficio para la alcaldía, un aviso para los vecinos y un cartel para niños de primaria. Los datos son estos; en cada versión van **todos**." },
        LIBRARY,
      ],
    },
    own(
      "U83.L01.a07",
      CARD.oficio,
      "*Escribe* el **oficio para la alcaldía** (80–150 palabras): de *usted*, con asunto y cierre formal, todos los datos.",
      OFFICIAL_MODEL,
      `^${words(80)}(?!(\\S+\\s+){160})${LIBRARY_FACTS}${OFFICIAL}${NO_TU}${NO_COLLOQ}${notCopy(OFFICIAL_MODEL)}${LONG_TEXT}$`,
      THREE_NOTE,
      { long: true, placeholder: "el oficio", scene: LIBRARY },
    ),
    own(
      "U83.L01.a08",
      CARD.registro,
      "*Escribe* el **aviso para los vecinos** (80–150 palabras): de *ustedes*, claro y práctico, sin fórmulas de oficio, todos los datos.",
      NOTICE_MODEL,
      `^${words(80)}(?!(\\S+\\s+){160})${LIBRARY_FACTS}${NO_TU}${NO_LEGAL}${avoids("(por medio del presente|me permito|atentamente|sin otro particular)")}${notCopy(NOTICE_MODEL)}${LONG_TEXT}$`,
      THREE_NOTE,
      { long: true, placeholder: "el aviso", scene: LIBRARY },
    ),
    own(
      "U83.L01.a09",
      CARD.registro,
      "*Escribe* el **cartel para niñas y niños de primaria** (80–150 palabras): de *tú*, oraciones cortas, una invitación, todos los datos.",
      POSTER_MODEL,
      `^${words(80)}(?!(\\S+\\s+){160})${LIBRARY_FACTS}(?=.*(cuento|libro))${NO_UD}${NO_LEGAL}${avoids("(asimismo|usuarios|se informa|se les informa)")}${notCopy(POSTER_MODEL)}${LONG_TEXT}$`,
      THREE_NOTE,
      { long: true, placeholder: "el cartel", scene: LIBRARY },
    ),
    {
      id: "U83.L01.a10",
      kind: "explain",
      step: 7,
      title: "La rúbrica J, criterio 1",
      concepts: [],
      blocks: [
        { kind: "text", text: "Adecuación al público: cada versión tiene su registro y su trato de principio a fin, y conserva todos los datos. Compara tus tres textos: si una frase se repite igual en dos versiones, probablemente una de ellas no cambió de público." },
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    wrapup(
      "U83.L01.a11",
      ["Antes de escribir: quién lee, qué necesita, qué trato, qué largo, qué tono.", "Los datos no cambian; todo lo demás, sí."],
      ["Después: la crónica, hechos reales con mirada propia."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U83.L02 — Crónica

const TIANGUIS_P = [
  "A las ocho de la mañana, la calle Pino todavía huele a lluvia. Media hora después ya huele a fritanga, a guayaba y a plástico nuevo: el tianguis de los domingos ha tomado la calle, y la calle se ha dejado tomar sin protestar.",
  "El tianguis de la colonia se pone desde hace más de treinta años. Ocupa seis cuadras, del mercado hasta la iglesia, y tiene más de doscientos puestos. Nadie sabe exactamente cuántos: los puestos cambian según la temporada, como los árboles.",
  "En la esquina de Pino y Fresno, doña Lupe vende fruta desde las seis. Pela un mango con tres cortes rápidos, le pone limón, sal y chile, y me lo da sin preguntar. —Para que pruebe, güerita —me dice—. Si no le gusta, no me paga. Le pago, claro. Y regreso el domingo siguiente.",
  "Más adelante, junto a los puestos de ropa, un muchacho canta un pregón: «¡Lleve, lleve, lleve, que se acaba, que se va!». No se acaba nada, nunca, pero la gente se acerca. El regateo aquí es un baile: el cliente baja el precio un paso, el vendedor sube la sonrisa otro, y al final los dos se van contentos.",
  "Cuando llegué a México, el tianguis me parecía un desorden. Hoy entiendo que tiene un orden propio, que no está escrito en ninguna parte: los de comida al principio, los de fierros al final y, en medio, todo lo demás. Es un orden que se aprende caminando.",
  "A las dos de la tarde, el calor aprieta y llegan las familias a comer. Los puestos de quesadillas se llenan de bancos de plástico y de conversaciones a gritos. Un niño llora porque quiere un juguete; su abuela le compra un elote y el llanto se apaga.",
  "A las seis empiezan a desarmar. Las lonas bajan, los fierros suenan, las camionetas se lo llevan todo. A las ocho de la noche, la calle Pino vuelve a oler a lluvia, como si nada hubiera pasado. Pero algo pasó: yo ya sé dónde comprar los mangos.",
];
const TIANGUIS = paragraphs("Crónica de Hana · «Un domingo en el tianguis de la colonia»", TIANGUIS_P);
const SUMMARY = "El domingo fui al tianguis. Había mucha gente. Compré fruta.";
const SCENE_MODEL = "A las once, en el pasillo de la fruta, no cabía un alma. Una señora me empujó con su bolsa del mandado y me pidió perdón sin voltear. Olía a piña y a mango maduro. —¿Qué le damos, joven? —me gritó el de la fruta, y yo, sin pensarlo, dije: un kilo de lo que huela mejor.";
const OPENING_MODEL =
  "Al amanecer, la terminal de autobuses de Puebla parece una cocina antes de una fiesta. Huele a café de olla y a pan recién horneado; las bocinas anuncian salidas que nadie escucha. En la entrada, un señor con sombrero vende tamales de una olla enorme y despacha sin mirar: uno de verde, uno de dulce, un atole. Los viajeros duermen sentados, abrazados a sus mochilas, como si las mochilas fueran a escaparse. Junto a la taquilla, una niña cuenta los camiones en voz alta. Nadie le ha pedido que lo haga, pero lo hace con la seriedad de quien tiene un trabajo importante. Son las seis y cuarto. Todavía es de noche afuera, pero aquí adentro ya empezó el día.";
const CHRONICLE_MODEL = [
  "A las siete de la mañana, el mercado de Jamaica todavía está a oscuras, pero ya huele a flores. No a un perfume: a montañas de flores, a tierra mojada y a tallos recién cortados. Los camiones de Xochimilco y de Puebla descargan cubetas de rosas, de nube y de alcatraces, y los diableros las llevan por los pasillos como si fueran oro (metáfora).",
  "El mercado de Jamaica es, desde hace décadas, el gran mercado de flores de la Ciudad de México. Abre todo el año, pero hay dos días en que se desborda: el 14 de febrero y el 10 de mayo. Yo fui un 9 de mayo, la víspera del Día de las Madres, porque una amiga me dijo que había que verlo una vez en la vida.",
  "En el pasillo central, don Efraín arma arreglos desde las cinco. Tiene las manos verdes, literalmente: el jugo de los tallos se le queda en los dedos. Corta, amarra, acomoda, y en tres minutos tiene un ramo que parece pintado. Le pregunto cuántos hace en un día como ese. —Ni los cuento, joven —me dice sin levantar la vista—. Si los cuento, me canso.",
  "Más adelante, junto a los puestos de macetas, una señora regatea el precio de una orquídea. El vendedor baja veinte pesos; ella pide treinta; él se lleva la mano al pecho como si le hubieran roto el corazón (hipérbole). Al final se quedan en veinticinco y los dos sonríen. En Jamaica, el regateo no es una pelea: es una conversación con números.",
  "Cuando llegué a México, me sorprendía la cantidad de flores en todas partes: en los altares, en las mesas de las fondas, en los camiones, en las tumbas. Me parecía un exceso. En Jamaica entendí que no lo es. Las flores aquí no adornan: acompañan. Se regalan para pedir perdón, para dar las gracias, para despedir a alguien, para decir lo que no sabemos decir.",
  "Al mediodía el mercado está lleno. Familias enteras caminan cargando ramos más grandes que los niños. Un muchacho en bicicleta lleva un arreglo de rosas rojas atado a la espalda y se abre paso entre la gente tocando el timbre. Los pregones se mezclan con la música de una bocina: «¡Pásele, marchanta, la docena a cien!». Me compro un ramo de girasoles que no pensaba comprar. La vendedora me los envuelve en papel periódico y me dice que les cambie el agua cada dos días, como si me estuviera encargando a un hijo.",
  "Junto a la entrada de la calle de Morelos hay un puesto que no vende flores, sino coronas: grandes círculos de claveles blancos con listones morados. La dueña, doña Socorro, me explica que el negocio nunca descansa, porque la gente se muere también en mayo. Lo dice sin tristeza, mientras acomoda un listón. —Las de cumpleaños se ponen bonitas y se acaban —me dice—; las mías también, pero a las mías la gente las mira más tiempo.",
  "En la tarde, los pasillos se vacían poco a poco. Los vendedores barren hojas y pétalos, cuentan el dinero, comen tacos de canasta sentados en las cubetas vacías. Huele a flor machucada y a cansancio. Don Efraín por fin levanta la vista, estira la espalda y se toma un refresco de un solo trago. —Mañana es el día —me dice—, pero para nosotros ya pasó.",
  "Salgo del mercado de Jamaica a las seis, con los girasoles en la mano y los zapatos llenos de pétalos. Afuera ya no huele a flores; huele a tráfico y a lluvia que viene. Pero en el metro, una señora mira mis girasoles y me sonríe, y entiendo que las flores de Jamaica siguen trabajando lejos del mercado: también acompañan a quien no las compró.",
].join(" ");
const CHRONICLE_CHECK =
  "Rúbrica J, puntos que se comprueban ya: 600–900 palabras; al menos dos escenas (marcas de tiempo o de lugar), al menos un diálogo breve (con raya o con un verbo como *me dice*), detalle sensorial, al menos dos figuras distintas marcadas entre paréntesis, y un cierre que repite una palabra importante de la primera oración. Tu crónica se guarda en tu Diario.";

const L02: Lesson = {
  id: "U83.L02",
  slug: "u83-l02",
  title: "Crónica",
  profile: "ES",
  minutes: "22–28",
  objective: "Escribir una crónica de 600–900 palabras con hechos verificables, escenas, diálogo y una mirada propia.",
  version: "1",
  after: ["U83.L01"],
  activities: [
    {
      id: "U83.L02.a01",
      kind: "explain",
      step: 2,
      title: "Hechos con mirada de escritor",
      concepts: [CARD.cronica, CARD.cronista, CARD.escena, CARD.detalle],
      blocks: [
        { kind: "text", text: "La **crónica** cuenta hechos reales con mirada de escritor: **escenas**, **detalle** que se ve, se oye y se huele, personas con nombre, un diálogo breve, un punto de vista que no se esconde y una idea que el lector se lleva. México tiene una tradición larga y reconocida de crónica." },
        { kind: "text", text: "Sus partes: **1)** un arranque en escena (no un resumen); **2)** el contexto, breve; **3)** el desarrollo, con dos o más escenas; **4)** un cierre que resuena, a menudo volviendo al arranque." },
        { kind: "note", text: "La lista de cronistas mexicanos para leer se está revisando antes de publicarse. Dos errores comunes: resumir en lugar de mostrar (*cronica-sin-escena*) y escribir un ensayo disfrazado, con la opinión en lugar de la escena (*cronica-opinion*)." },
      ],
    },
    {
      id: "U83.L02.a02",
      kind: "explain",
      step: 2,
      title: "La crónica de Hana",
      concepts: [CARD.tianguis, CARD.puesto, CARD.marchante, CARD.regateo, CARD.pregon],
      blocks: [
        TIANGUIS,
        { kind: "note", text: "Fíjate: **arranque en escena** (párrafo 1, la calle que huele), **contexto** (2), **escenas con detalle y diálogo** (3, 4 y 6), **mirada** (5, lo que Hana entendió), **cierre** que vuelve al olor a lluvia del principio (7). *Pregón*: lo que canta o grita un vendedor. *Regateo*: pedir un precio más bajo. *Fierros*: los tubos de metal de los puestos." },
      ],
    },
    understand("U83.L02.a03", CARD.escena, "¿Cómo empieza Hana: con un resumen o con una escena? ¿Qué percibe el lector?", TIANGUIS, ["(escena|huele|olor|oler|lluvia|fritanga|guayaba|pl[aá]stico)"], "Con una escena: la calle Pino a las ocho, que huele a lluvia y luego a fritanga, a guayaba y a plástico nuevo.", "Arranque en escena: el lector está en la calle antes de saber de qué trata el texto."),
    understand("U83.L02.a04", CARD.detalle, "Escribe un detalle sensorial de la crónica: algo que se ve, se oye, se huele o se prueba.", TIANGUIS, ["(mango|lim[oó]n|chile|sal|preg[oó]n|grit|lleve|lluvia|fritanga|guayaba|lonas|fierros|suenan|calor|elote|quesadilla|llora|llanto|baile)"], "Doña Lupe pela un mango con tres cortes y le pone limón, sal y chile.", "El detalle concreto hace ver la escena: *tres cortes rápidos* dice más que *vende fruta*."),
    understand("U83.L02.a05", CARD.cronica, "¿Cuál es la mirada de Hana, su punto de vista? ¿Cómo cambió su forma de ver el tianguis?", TIANGUIS, ["(desorden|caos|confus)", "(orden|entiend|aprend|comprend|ahora|hoy|sentido)"], "Al principio le parecía un desorden; hoy entiende que tiene un orden propio que se aprende caminando.", "La mirada no es una opinión suelta: sale de lo que vivió (párrafo 5)."),
    understand("U83.L02.a06", CARD.cronica, "¿Cómo se conecta el cierre con el arranque, y qué cambió?", TIANGUIS, ["(lluvia|oler|huele|calle pino)", "(mango|sabe|conoc|cambi|ella|hana|aprend|dónde comprar)"], "Vuelve a la calle Pino que huele a lluvia, como al principio; lo que cambió es Hana: ahora sabe dónde comprar los mangos.", "El cierre resuena: repite la imagen del principio con una diferencia."),
    pick("U83.L02.a07", CARD.escena, "¿Qué oración muestra en lugar de resumir?", ["Doña Lupe pela un mango con tres cortes rápidos y me lo da sin preguntar.", "En el tianguis hay vendedores muy amables que regalan fruta."], 0, "La primera es una escena: alguien hace algo concreto, y el lector lo ve.", { wrong: { 1: { feedback: "Eso resume y opina. Una escena muestra: quién, qué hace, cómo.", tag: "cronica-sin-escena" } } }),
    pick("U83.L02.a08", CARD.cronica, "«Los tianguis son importantes para la economía y el gobierno debería apoyarlos más.» ¿Sirve así en una crónica?", ["No así: es opinión sin escena; en la crónica, la mirada sale de lo que se cuenta.", "Sí: toda crónica necesita una tesis explícita."], 0, "Eso es un ensayo disfrazado. La crónica deja que la escena haga pensar.", { wrong: { 1: { feedback: "La crónica no argumenta como un ensayo: muestra, y la idea sale de lo mostrado.", tag: "cronica-opinion" } } }),
    own(
      "U83.L02.a09",
      CARD.escena,
      `*Convierte* este resumen en una escena (30–100 palabras): un momento, un lugar, un detalle que se perciba y, si quieres, una frase de alguien. «${SUMMARY}»`,
      SCENE_MODEL,
      `^${words(30)}(?!(\\S+\\s+){110})(?=.*${MARK})${SENSES}${notCopy(SUMMARY)}${notCopy(SCENE_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: un momento o un lugar y un detalle sensorial. Si la escena se ve queda «pendiente de revisión».",
      { long: true, activityType: "GU", placeholder: "la escena" },
    ),
    own(
      "U83.L02.a10",
      CARD.escena,
      "*Escribe* el arranque (100–150 palabras) de una crónica sobre un lugar de tu ciudad: empieza en una escena, no con un resumen.",
      OPENING_MODEL,
      `^${words(100)}(?!(\\S+\\s+){160})(?=.*${MARK})${SENSES}(?!.*(en este texto|voy a (hablar|contar|escribir)|les voy a contar|esta cr[oó]nica (trata|habla)))${notCopy(OPENING_MODEL)}${LONG_TEXT}$`,
      "Lo que se comprueba ya: 100–150 palabras, un momento o un lugar, un detalle sensorial y ningún anuncio del tipo *en este texto voy a hablar de…*",
      { long: true, placeholder: "el arranque de tu crónica" },
    ),
    {
      ...own(
        "U83.L02.a11",
        CARD.cronica,
        "*Escribe* tu crónica (600–900 palabras) sobre un lugar o un evento real que conozcas: al menos dos escenas, un diálogo breve, al menos dos figuras (márcalas entre paréntesis) y un cierre que vuelva al arranque. Se guarda en tu Diario, para revisarla después.",
        CHRONICLE_MODEL,
        `^${words(600)}(?!(\\S+\\s+){920})${SCENES}${DIALOGUE}${SENSES}${figures(2)}${OPEN_CLOSE}${notCopy(CHRONICLE_MODEL)}${LONG_TEXT}$`,
        CHRONICLE_CHECK,
        { long: true, maxChars: 8000, placeholder: "tu crónica" },
      ),
      activityType: "JO",
    },
    {
      id: "U83.L02.a12",
      kind: "explain",
      step: 7,
      title: "La rúbrica J, criterio 3",
      concepts: [],
      blocks: [
        { kind: "text", text: "Género: la crónica tiene sus partes (arranque en escena, contexto, escenas, cierre) y deja ver una mirada. El interés del texto, lo que hace que alguien quiera seguir leyendo, lo juzga una persona." },
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    wrapup(
      "U83.L02.a13",
      ["Crónica: hechos reales, escenas, detalle, diálogo breve, mirada propia, un cierre que resuena.", "Mostrar antes que resumir; la idea sale de lo que se cuenta."],
      ["Después: el taller de revisión, para pulir el arranque de tu crónica."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U83.L03 — Taller de revisión

const HANA_FIRST = "El tianguis es un lugar muy interesante. Hay muchos puestos muy interesantes. La gente hace muchas cosas: compra, platica, come y hace otras cosas.";
const HANA_FINAL = "El tianguis de los domingos ocupa seis cuadras. Hay más de doscientos puestos. La gente compra, regatea, come de pie y platica a gritos por encima de la música.";
const FLAT = "El mercado de mi colonia es muy bonito. Tiene puestos muy bonitos de fruta y de flores bonitas. La gente hace muchas cosas ahí: compra, platica, come y hace otras cosas. Es un lugar que a mí me gusta mucho que exista, porque es un lugar que tiene vida y que tiene historia. Asimismo, cabe señalar que los precios son baratos.";
const FLAT_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Párrafo para revisar", es: FLAT }] };
const REVISED_MODEL =
  "El mercado de mi colonia abre a las siete. Los puestos de fruta forman pirámides de mango y papaya; los de flores huelen desde la entrada. La gente compra, platica, come de pie. Lo quiero porque está vivo y porque guarda la historia del barrio. Y es barato. Cambios: 1) quité *bonito*, que se repetía tres veces, porque no decía nada concreto; 2) cambié *hace muchas cosas* por verbos precisos, para que se vea la escena; 3) corté los *que* encadenados de la cuarta oración, ya que la enredaban; 4) quité *asimismo, cabe señalar*, porque sonaba a informe y no a crónica.";
const OWN_REVISION_MODEL =
  "Al amanecer, la terminal de Puebla parece una cocina antes de una fiesta: huele a café de olla y a pan recién horneado. En la entrada, un señor con sombrero despacha tamales sin mirar. Los viajeros duermen abrazados a sus mochilas. Junto a la taquilla, una niña cuenta los camiones en voz alta, con la seriedad de quien tiene un trabajo importante. Son las seis y cuarto: afuera todavía es de noche; aquí ya empezó el día. Cambios: 1) uní las dos primeras oraciones porque hablaban del mismo olor; 2) quité *como si las mochilas fueran a escaparse*, ya que era una segunda imagen en el mismo párrafo; 3) corté *Nadie le ha pedido que lo haga*, para que la escena avance más rápido; 4) cambié el final por una antítesis corta, así queda una frase para recordar.";
const REVISION_NOTE =
  "Rúbrica J, criterio 4, lo que se comprueba ya: al menos tres cambios, cada uno con su razón (*porque…, para que…, ya que…*). Si los cambios mejoran el texto queda «pendiente de revisión».";

const L03: Lesson = {
  id: "U83.L03",
  slug: "u83-l03",
  title: "Taller de revisión",
  profile: "RI",
  minutes: "16–20",
  objective: "Revisar un texto con criterios de estilo (repeticiones, ritmo, precisión, registro, lo que sobra) y justificar cada cambio.",
  version: "1",
  after: ["U83.L02"],
  activities: [
    {
      id: "U83.L03.a01",
      kind: "explain",
      step: 2,
      title: "Cinco pasadas",
      concepts: [CARD.pulir, CARD.repeticion, CARD.ritmo],
      blocks: [
        { kind: "text", text: "Para **pulir** un texto, léelo cinco veces, cada vez buscando una sola cosa: **1)** repeticiones (la misma palabra en dos oraciones seguidas); **2)** ritmo (alterna oraciones largas y cortas); **3)** palabras generales (*cosa, hacer, muy, interesante*); **4)** registro constante; **5)** lo que sobra (adjetivos que no aportan, *que* encadenados). Cada cambio se justifica en una línea." },
        {
          kind: "examples",
          items: [
            { es: HANA_FIRST, en: "primera versión de Hana" },
            { es: HANA_FINAL, en: "versión final: datos concretos en lugar de *interesante*, verbos precisos en lugar de *hace cosas*" },
          ],
        },
        { kind: "note", text: "Pulir no es cambiar el sentido. Y revisar no es añadir figuras: si al pulir metes tres metáforas en un párrafo, el problema cambió de lugar (*retorica-exceso*). Un cambio sin razón no cuenta como revisión (*revision-sin-razon*)." },
      ],
    },
    pick("U83.L03.a02", CARD.repeticion, `En el párrafo «${FLAT}», ¿qué palabra se repite demasiado?`, ["*bonito*: tres veces en dos oraciones.", "*mercado*: aparece una vez."], 0, "Primera pasada: repeticiones."),
    pick("U83.L03.a03", CARD.pulir, "«La gente hace muchas cosas ahí: compra, platica, come y hace otras cosas.» ¿Qué problema tiene?", ["Palabras generales: *hacer* y *cosas* no dicen nada concreto.", "Ninguno: la lista es clara."], 0, "Tercera pasada: palabras generales. Mejor verbos precisos y terminar la lista donde termina lo concreto."),
    pick("U83.L03.a04", CARD.pulir, "«Es un lugar que a mí me gusta mucho que exista, porque es un lugar que tiene vida y que tiene historia.» ¿Qué sobra?", ["Los *que* encadenados (y *un lugar* repetido): la oración se enreda.", "Nada: cuantos más *que*, más formal."], 0, "Quinta pasada: lo que sobra."),
    pick("U83.L03.a05", CARD.registro, "«Asimismo, cabe señalar que los precios son baratos.» ¿Qué problema tiene en este párrafo?", ["El registro cambia: suena a informe académico en un texto cercano.", "Ninguno: subir el registro siempre mejora."], 0, "Cuarta pasada: registro constante.", { wrong: { 1: { feedback: "En un texto cercano, *asimismo, cabe señalar* rompe el tono.", tag: "registro-mezcla" } } }),
    pick("U83.L03.a06", CARD.ritmo, "Casi todas las oraciones del párrafo tienen el mismo largo y la misma forma (*Es… Tiene… Hace…*). ¿Qué propone la segunda pasada?", ["Alternar oraciones largas y cortas.", "Hacerlas todas igual de cortas."], 0, "El ritmo nace del contraste: una larga, una corta."),
    bank("U83.L03.a10", "v-pulir", "Pasada 3, palabras generales: «Es un lugar muy interesante.» ¿Qué cambio la pule?", ["Es un lugar muy, muy interesante.", "El tianguis ocupa seis cuadras y tiene doscientos puestos.", "Es un lugar sumamente interesante."], 1, "Un dato concreto dice más que *interesante*."),
    own(
      "U83.L03.a07",
      CARD.pulir,
      "*Revisa* el párrafo con las cinco pasadas. Escribe la versión nueva y después «Cambios:» con al menos tres cambios y su razón (*porque…, para que…, ya que…*).",
      REVISED_MODEL,
      `^${words(50)}(?!(\\S+\\s+){230})(?!(.*?bonit){2})${keeps("mercado", "(fruta|frutas)", "flor", "(barat|precio)")}${REASONS}${CHANGES}${noCopyFrom(FLAT)}${notCopy(REVISED_MODEL)}${LONG_TEXT}$`,
      `${REVISION_NOTE} También: *bonito* una vez como mucho, los datos del mercado (fruta, flores, precios) y sin copiar seis palabras seguidas del original.`,
      { long: true, placeholder: "la versión nueva y «Cambios: 1)… 2)… 3)…»", scene: FLAT_BLOCK },
    ),
    {
      ...own(
        "U83.L03.a08",
        CARD.pulir,
        "*Revisa* el arranque de tu crónica (la que escribiste en la lección anterior; está en tu Diario): escribe la versión revisada y después «Cambios:» con al menos tres cambios y su razón. Se guarda en tu Diario como texto nuevo.",
        OWN_REVISION_MODEL,
        `^${words(80)}(?!(\\S+\\s+){420})${REASONS}${CHANGES}${notCopy(OWN_REVISION_MODEL)}${LONG_TEXT}$`,
        REVISION_NOTE,
        { long: true, maxChars: 4000, placeholder: "tu arranque revisado y «Cambios: …»" },
      ),
      activityType: "JO",
    },
    wrapup(
      "U83.L03.a09",
      ["Cinco pasadas: repeticiones, ritmo, palabras generales, registro, lo que sobra.", "Cada cambio, con su razón; pulir no es cambiar el sentido."],
      ["Después: la comprobación de la unidad, en un día o dos."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U83.L04 — Comprobación de la Unidad 83

const FAIR: Block = {
  kind: "dialogue",
  lines: [
    { who: "Feria del Libro de Santa María", es: "Del viernes 14 al domingo 16 de marzo, en la plaza de Santa María." },
    { who: "Horario", es: "de 10:00 a 20:00. Entrada libre." },
    { who: "Qué hay", es: "40 editoriales y librerías de viejo; taller de cuento para niños, el sábado a las 12:00." },
    { who: "Intercambio", es: "trae un libro y llévate otro." },
  ],
};
const FAIR_FACTS = keeps("(14|catorce)", "(16|diecis[eé]is)", "marzo", "plaza", "(10|diez)", "(20|8 de la noche|ocho de la noche|8 pm|8 p\\. ?m)", "(libre|gratis|gratuit|sin costo|no cuesta|no se paga)");
const FAIR_OFFICIAL_MODEL =
  "A la Dirección de Cultura de la alcaldía. Asunto: Feria del Libro de Santa María. Por medio del presente, me permito informarle que del viernes 14 al domingo 16 de marzo se realizará la Feria del Libro de Santa María en la plaza de la colonia, de 10:00 a 20:00 horas, con entrada libre. Participarán cuarenta editoriales y librerías de viejo. El sábado a las 12:00 habrá un taller de cuento infantil, y durante los tres días funcionará un intercambio de libros. Solicito su apoyo para difundir la feria en los medios de la alcaldía. Atentamente, el comité organizador.";
const FAIR_POST_MODEL =
  "📚 ¿Tienes libros que ya leíste? ¡Tráelos! Del viernes 14 al domingo 16 de marzo, la Feria del Libro llega a la plaza de Santa María, de 10 de la mañana a 8 de la noche. La entrada es libre. Hay 40 editoriales, libros de viejo y un intercambio: traes uno y te llevas otro. El sábado a las 12 hay taller de cuento para los peques. ¡Nos vemos en la plaza!";
const FAIR_SCENE_MODEL =
  "A las diez en punto, cuando todavía están armando las carpas, en la plaza de Santa María ya hay una fila. La encabeza un señor de unos ochenta años con dos bolsas de mandado llenas de libros. Huele a papel viejo y a café de los puestos de la esquina. —Traigo cuarenta —me dice, orgulloso—. Me voy a llevar cuarenta. Más adelante, junto al kiosco, una niña de trenzas lee en voz alta un cuento de piratas a su hermano, que no le hace caso porque está comiendo un esquite. Al mediodía, el sol cae a plomo y la gente se refugia bajo las lonas, hojeando libros que no piensa comprar. Una vendedora de libros de viejo regatea con un estudiante el precio de una novela sin portada: ella pide cincuenta, él ofrece treinta, y terminan en cuarenta y una plática sobre el final del libro. A las tres llega una banda de jazz y toca bajo el kiosco; nadie baila, pero todos leen un poco más despacio. A las cinco, el señor de las bolsas pasa otra vez frente a mí y me saluda con la cabeza, como si ya fuéramos viejos conocidos. Las bolsas siguen llenas, pero los libros ya no son los mismos: llegó con cuarenta libros viejos y se va con cuarenta nuevos (antítesis). En una feria así, nadie se va con las manos vacías (lítote).";
const FAIR_FLAT = "La feria del libro estuvo muy padre. Había muchos libros muy padres y muchas cosas para niños. Fue un evento que la gente disfrutó mucho porque fue un evento que tuvo de todo. Por consiguiente, se concluye que la feria fue exitosa.";
const FAIR_FLAT_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Párrafo para revisar", es: FAIR_FLAT }] };
const FAIR_REVISED_MODEL =
  "La feria del libro llenó la plaza tres días. Cuarenta editoriales, libros de viejo a veinte pesos y un taller de cuento donde los niños inventaron piratas. La gente se fue cargando bolsas. Cambios: 1) quité *padre*, repetido dos veces, porque no decía nada concreto; 2) cambié *muchas cosas para niños* por el taller de cuento, para que se vea qué había; 3) quité *por consiguiente, se concluye*, ya que sonaba a informe y no a crónica.";

const L04: Lesson = {
  id: "U83.L04",
  slug: "u83-l04",
  title: "Comprobación de la Unidad 83",
  profile: "CP",
  minutes: "20–24",
  objective: "Demostrar sin ayuda que adaptas un texto a dos públicos, que escribes una escena de crónica y que revisas un texto con razones.",
  version: "1",
  after: ["U83.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U83.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación de la Unidad 83",
      concepts: [],
      blocks: [
        { kind: "text", text: "Sin ayudas. La feria del libro del barrio: la información para dos públicos, una escena de crónica y la revisión de un párrafo ajeno. Nada se bloquea: puedes seguir y repasar." },
        FAIR,
        { kind: "note", text: RUBRIC_NOTE_C2 },
      ],
    },
    own(
      "U83.L04.a02",
      CARD.oficio,
      "*Escribe* la información de la feria en un **oficio para la alcaldía** (60–120 palabras): de *usted*, con todos los datos.",
      FAIR_OFFICIAL_MODEL,
      `^${words(60)}(?!(\\S+\\s+){130})${FAIR_FACTS}${OFFICIAL}${NO_TU}${NO_COLLOQ}${notCopy(FAIR_OFFICIAL_MODEL)}${LONG_TEXT}$`,
      "Rúbrica J, lo que se comprueba ya: 60–120 palabras, los datos (14 al 16 de marzo, la plaza, de 10 a 20, entrada libre), las marcas del oficio y el trato de *usted* de principio a fin.",
      { long: true, placeholder: "el oficio", scene: FAIR },
    ),
    own(
      "U83.L04.a03",
      CARD.registro,
      "*Escribe* la información de la feria en una **publicación para jóvenes lectores en redes** (40–100 palabras): de *tú*, cercana, con todos los datos y el intercambio.",
      FAIR_POST_MODEL,
      `^${words(40)}(?!(\\S+\\s+){110})${FAIR_FACTS}(?=.*(trae|tr[aá]e|intercambi|cambia|llev))${NO_UD}${NO_LEGAL}${avoids("(asimismo|me permito|atentamente|se informa)")}${notCopy(FAIR_POST_MODEL)}${LONG_TEXT}$`,
      "Rúbrica J, lo que se comprueba ya: 40–100 palabras, los mismos datos, el intercambio y un trato de *tú* sin fórmulas de oficio.",
      { long: true, placeholder: "la publicación", scene: FAIR },
    ),
    own(
      "U83.L04.a04",
      CARD.cronica,
      "*Escribe* una escena de crónica en la feria (200–300 palabras): al menos dos momentos o lugares, un diálogo breve, detalle sensorial y al menos una figura marcada entre paréntesis.",
      FAIR_SCENE_MODEL,
      `^${words(200)}(?!(\\S+\\s+){310})${keeps("(feria|libro)")}${SCENES}${DIALOGUE}${SENSES}${figures(1)}${notCopy(FAIR_SCENE_MODEL)}${LONG_TEXT}$`,
      "Rúbrica J, lo que se comprueba ya: 200–300 palabras, dos momentos o lugares, un diálogo, un detalle sensorial y una figura marcada (si es de las que la regla ve, debe estar).",
      { long: true, maxChars: 4000, placeholder: "la escena" },
    ),
    own(
      "U83.L04.a05",
      CARD.pulir,
      "*Revisa* este párrafo ajeno: escribe la versión nueva y después «Cambios:» con al menos tres cambios y su razón.",
      FAIR_REVISED_MODEL,
      `^${words(40)}(?!(\\S+\\s+){200})(?!(.*?${at("padres?")}){2})${keeps("feria", "libro")}${REASONS}${CHANGES}${noCopyFrom(FAIR_FLAT)}${notCopy(FAIR_REVISED_MODEL)}${LONG_TEXT}$`,
      "Rúbrica J, criterio 4, lo que se comprueba ya: tres cambios con su razón, *padre* una vez como mucho, la feria y los libros, sin copiar seis palabras seguidas del original.",
      { long: true, placeholder: "la versión nueva y «Cambios: …»", scene: FAIR_FLAT_BLOCK },
    ),
    wrapup(
      "U83.L04.a06",
      ["Comprobación de la Unidad 83 terminada: el mismo contenido para públicos distintos, una escena con mirada propia y una revisión con razones.", "Lo que haya que reforzar vuelve en tus repasos."],
      ["Siguiente: mediar entre textos y personas (Unidad 84)."],
    ),
  ],
};

export const UNIT_83: Unit = {
  id: "U83",
  slug: "u83",
  number: 83,
  level: "c2",
  course: "C2.1",
  title: "Estilo propio",
  english: "A style of your own",
  purpose:
    "Controlar el estilo: el mismo contenido para públicos y propósitos muy distintos, una voz reconocible en la crónica y un taller de revisión con criterios de estilo, no solo de corrección.",
  note: "La biblioteca, la crónica de Hana, la feria y los párrafos para revisar son inventados. La crónica y la revisión propias se guardan en tu Diario. La lista de cronistas mexicanos recomendados se publicará cuando esté revisada.",
  lessons: [L01, L02, L03, L04],
};
