// Unit 36 — Noticias de la colonia (Course B1.1, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §2, Unidad 36 (U36.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Local news: the pluperfect for recognition only (G54, CU2: *había* +
// participle is understood at B1 and produced at B2, so no activity asks for
// it), the structure of a news item, and summarising for a friend in one's
// own words (no run of six words copied from the source). L04 is the B1.1
// course check (U32–U36), reported part by part, «Logrado / Todavía no» at
// 80 % (B1_1_COURSE_CHECK in level-check.ts); the neighbour's flood story is
// a transcript until reviewed audio exists.
// «La Voz de Santa María» is a made-up paper; *alcaldía* is Mexico City's
// borough (elsewhere, *municipio*) [V]. Low-drama local news only.
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { IMPF, NO_IMPF_SLIPS, PARA, PRET, at, times } from "./a2";
import { LINE, MARKER, NO_SE_SLIPS, SE_ACC, noLongCopy } from "./b1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_36_CONTENT_KEY = "sobremesa-lesson-content-u36";

const CARD = {
  totalQue: "frases-medio-contar-lo-que-paso-total-que-llegamos-tardisimo",
  teCuento: "frases-medio-contar-lo-que-paso-te-cuento-lo-que-me-paso-hoy",
};

/** Telling news to someone: *¿Supiste que…?, Fíjate que…, Dicen que…, Según…* */
const NEWS_OPENER = "(supiste|f[ií]jate( que)?|dicen que|seg[uú]n|resulta que|te enteraste|sab[ií]as que|oye)";

// ---------------------------------------------------------------------------
// U36.L01

const CONCHAS: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "El blog de Lucía · Un sábado sin conchas",
      es: "El sábado quería comprar conchas para el desayuno. Cuando llegué a la panadería, el señor Fermín ya había vendido todas. Me dijo que una señora había comprado cincuenta para una fiesta. Entonces fui al mercado, pero el puesto de pan todavía no había abierto. Esperé veinte minutos. Mientras esperaba, me encontré a Hana. Ella ya había desayunado, pero me acompañó. Cuando por fin abrieron, el señor del puesto nos contó que se le había descompuesto el horno en la mañana. Compré pan de elote y regresé a mi casa. Toño ya se había despertado y había hecho café. Al final desayunamos juntos, sin conchas, pero muy contentos.",
    },
  ],
};
const SIT = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Situación", es }] });

const L01: Lesson = {
  id: "U36.L01",
  slug: "u36-l01",
  title: "Cuando llegó, ya se había ido",
  profile: "CO",
  minutes: "9–11",
  objective: "Recognise the pluperfect (había + participle) in stories and work out what happened first.",
  version: "1",
  after: ["U35.L06"],
  activities: [
    {
      id: "U36.L01.a01",
      kind: "explain",
      step: 1,
      title: "Lo que pasó antes",
      concepts: ["G54"],
      blocks: [
        { kind: "text", text: "*Había* + participio cuenta algo que pasó **antes** de otro momento del pasado: *Cuando llegué a la fiesta, Ana ya se había ido*. Primero Ana se fue; después llegué yo. **No tienes que usarlo todavía: aprende a entenderlo.**" },
        {
          kind: "examples",
          items: [
            { es: "Cuando llegué a la panadería, el señor Fermín ya había vendido todas las conchas.", en: "1) he sold them all · 2) I arrived" },
            { es: "Me dijo que una señora había comprado cincuenta.", en: "the lady bought them before he told me" },
            { es: "El puesto todavía no había abierto.", en: "it hadn't opened yet" },
            { es: "Había mucha gente.", en: "careful: here *había* = there was (like *hay*)" },
          ],
        },
        { kind: "note", text: "*Las conchas*: pan dulce redondo, con azúcar encima." },
        { kind: "note", text: "**In English:** *había* + participle = had done: the earlier of two past events. At B1 you only need to understand it." },
      ],
    },
    pick("U36.L01.a02", "G54", "«Cuando llegué, Ana ya se había ido.» ¿Qué pasó primero?", ["Ana se fue.", "Yo llegué."], 0, "*Se había ido*: primero se fue Ana."),
    pick("U36.L01.a03", "G54", "«Cuando llegaron los bomberos, el fuego ya se había apagado.» ¿Qué pasó primero?", ["El fuego se apagó.", "Llegaron los bomberos."], 0, "*Se había apagado*: antes de que llegaran."),
    pick("U36.L01.a04", "G54", "En «*Había* mucha gente en la calle», *había* es…", ["there was / there were (como *hay*)", "had (+ participio)"], 0, "Sin participio, *había* = there was."),
    read("U36.L01.a05", "G54", "*Lee el blog y contesta*: ¿por qué ya no había conchas?", CONCHAS, ["(senora|woman|lady|cincuenta|fifty|50|fiesta|party|vendi|sold|compr|bought)"], "Una señora había comprado cincuenta para una fiesta.", "*Una señora había comprado cincuenta para una fiesta.*"),
    read(
      "U36.L01.a06",
      "G54",
      "*Contesta*: cuando Lucía llegó al mercado, ¿estaba abierto el puesto de pan?",
      CONCHAS,
      ["(no|todavia|not yet|closed|cerrad)"],
      "No: todavía no había abierto. Esperó veinte minutos.",
      "*El puesto de pan todavía no había abierto.*",
      { not: "(si estaba|yes it was|it was open)" },
    ),
    read("U36.L01.a07", "G54", "*Contesta*: ¿desayunó Hana con Lucía? ¿Por qué?", CONCHAS, ["(ya|already|antes|before|had|habia)"], "No, ya había desayunado (pero la acompañó).", "*Ella ya había desayunado, pero me acompañó.*"),
    read("U36.L01.a08", "G54", "*Contesta*: ¿por qué abrió tarde el puesto?", CONCHAS, ["(horno|oven)"], "Se le había descompuesto el horno.", "*Se le había descompuesto el horno en la mañana.*"),
    read("U36.L01.a09", "G54", "*Contesta*: ¿quién hizo el café? ¿Antes o después de que llegó Lucía?", CONCHAS, ["(tono)", "(antes|before|ya|already)"], "Toño, antes de que llegara Lucía.", "*Toño ya se había despertado y había hecho café.*"),
    read("U36.L01.a10", "G54", "¿Qué pasó primero?", SIT("Cuando Lucía llegó a la estación, el tren ya había salido."), ["(tren|train)", "(sali|left|leave|gone|departed|se fue|went)"], "El tren salió; después llegó Lucía.", "*Ya había salido*: first the train left."),
    read("U36.L01.a11", "G54", "¿Por qué no tenía hambre Toño?", SIT("Toño no tenía hambre porque ya había comido en la oficina."), ["(comi|ate|eaten|lunch|already|ya)"], "Porque ya había comido.", "*Ya había comido*: he had already eaten."),
    wrapup(
      "U36.L01.a12",
      ["*Había* + participle = had done: what happened before another past moment.", "You only need to understand it at B1; you'll use it at B2."],
      ["Next: a news item from the neighbourhood paper."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U36.L02

const TREE: Block = {
  kind: "dialogue",
  lines: [
    { who: "«La Voz de Santa María» · Jueves 14 de marzo", es: "Cae un árbol sobre dos coches en la calle Sabino" },
    {
      who: "La Voz de Santa María",
      es: "Un árbol de más de veinte años cayó ayer en la tarde sobre dos coches estacionados en la calle Sabino, durante la tormenta que pasó por la colonia. Nadie resultó herido.",
    },
    {
      who: "La Voz de Santa María",
      es: "Según los vecinos, el árbol estaba enfermo desde hacía meses. «Ya habíamos pedido a la alcaldía una revisión, pero nunca vinieron», dijo doña Chayo, que vive en la esquina. Otros vecinos contaron que una rama grande ya se había caído en enero.",
    },
    {
      who: "La Voz de Santa María",
      es: "La tormenta empezó a las cinco de la tarde, con lluvia muy fuerte y viento. A las cinco y media se escuchó un ruido enorme: el árbol había caído sobre la calle. Los bomberos llegaron media hora después, cortaron el árbol y abrieron la calle a las nueve de la noche.",
    },
    {
      who: "La Voz de Santa María",
      es: "Los dueños de los coches, un maestro y una enfermera, no estaban en sus coches en ese momento. «Por suerte estaba en mi casa», dijo el maestro. La alcaldía informó que el lunes va a revisar los otros árboles de la calle. Los vecinos dicen que van a estar pendientes.",
    },
    { who: "La Voz de Santa María", es: "¿Usted vio algo o tiene fotos? Escríbanos." },
  ],
};
const HEADLINE = "Tormenta tumba un árbol enfermo en Sabino";

const L02: Lesson = {
  id: "U36.L02",
  slug: "u36-l02",
  title: "La noticia",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand a local news item: what, who, when, where, how and why, and what the paper wants from its readers.",
  version: "1",
  after: ["U36.L01"],
  activities: [
    {
      id: "U36.L02.a01",
      kind: "explain",
      step: 1,
      title: "Seis preguntas",
      concepts: [],
      blocks: [
        { kind: "text", text: "Una noticia responde a seis preguntas: **¿qué pasó?, ¿a quién?, ¿cuándo?, ¿dónde?, ¿cómo?, ¿por qué?** El primer párrafo tiene lo más importante. Las noticias también dicen quién lo cuenta: *según los vecinos, la alcaldía informó…*" },
        { kind: "note", text: "Palabras: *la tormenta* (lluvia fuerte con viento), *los bomberos*, *la alcaldía* (el gobierno de una parte de la Ciudad de México; en otros estados, *el municipio*), *herido* (lastimado), *según* (*according to*), *revisar*, *informar*." },
        { kind: "note", text: "**In English:** a news item answers what, who, when, where, how and why; the first paragraph carries the essentials. Answer in Spanish or English. «La Voz de Santa María» is a made-up paper." },
      ],
    },
    read("U36.L02.a02", "G51", "*Lee la noticia y contesta*: ¿qué pasó?", TREE, ["(arbol|tree)", "(coche|car|auto)"], "Un árbol cayó sobre dos coches.", "*Un árbol… cayó ayer en la tarde sobre dos coches.*"),
    read("U36.L02.a03", "G51", "*Contesta*: ¿cuándo y dónde?", TREE, ["(ayer|yesterday|tarde|afternoon|tormenta|storm|miercoles|wednesday|cinco|five|5)", "(sabino)"], "Ayer en la tarde, durante la tormenta, en la calle Sabino.", "*Cayó ayer en la tarde… en la calle Sabino, durante la tormenta.*"),
    read("U36.L02.a04", "G51", "*Contesta*: ¿hubo heridos?", TREE, ["(nadie|no one|nobody|none|no)"], "No, nadie resultó herido.", "*Nadie resultó herido.*", { not: "(si hubo|yes|two people|dos heridos)" }),
    read("U36.L02.a05", "G38", "*Contesta*: según los vecinos, ¿por qué se cayó el árbol?", TREE, ["(enfermo|sick|ill|disease|diseased|rotten|podrido)"], "Porque estaba enfermo desde hacía meses.", "*Según los vecinos, el árbol estaba enfermo desde hacía meses.*"),
    read(
      "U36.L02.a06",
      "G54",
      "*Contesta*: ¿qué había pasado antes de la tormenta?",
      TREE,
      ["(alcaldia|council|borough|city|municip|rama|branch|enero|january|pedido|pidieron|asked|request)"],
      "Los vecinos ya habían pedido una revisión a la alcaldía, y en enero ya se había caído una rama.",
      "*Ya habíamos pedido a la alcaldía una revisión… una rama grande ya se había caído en enero.*",
    ),
    read("U36.L02.a07", "G51", "*Contesta*: ¿qué hicieron los bomberos?", TREE, ["(cort|cut|abri|open|clear|remov|quit)"], "Cortaron el árbol y abrieron la calle.", "*Cortaron el árbol y abrieron la calle a las nueve de la noche.*"),
    read(
      "U36.L02.a08",
      "G54",
      "*¿Por qué crees que* los vecinos están molestos?",
      TREE,
      ["(alcaldia|council|borough|city|municip|government|gobierno|nunca|never|pidi|pedido|asked|ignor|vinieron|came|warn|avis)"],
      "Porque ya habían pedido una revisión a la alcaldía y nadie vino.",
      "*Ya habíamos pedido a la alcaldía una revisión, pero nunca vinieron.*",
    ),
    read(
      "U36.L02.a09",
      "G51",
      "*¿Para qué* escribe el periódico la última línea?",
      TREE,
      ["(foto|photo|picture|info|testig|witness|help|ayud|more|mas|contact|escrib|write|reader|lector|saw|vio)"],
      "Para pedir a los lectores fotos o información.",
      "*¿Usted vio algo o tiene fotos? Escríbanos*: the paper wants readers' photos and information.",
    ),
    bank("U36.L02.a12", "G51", "Un titular dice lo esencial en pocas palabras. ¿Cuál funciona como titular?", ["Ayer en la tarde hubo una tormenta y entonces pasó que un árbol se cayó", "Árbol enfermo cae sobre dos coches en Sabino", "Los vecinos están molestos"], 1, "Un titular dice qué pasó, a qué y dónde, sin palabras de más: *Árbol enfermo cae sobre dos coches en Sabino*."),
    own("U36.L02.a10", "G51", "*Escribe* tu propio titular para la noticia.", HEADLINE, `^${words(3)}(?=.*(arbol|árbol|[aá]rboles|tormenta|sabino|coches))${notCopy(HEADLINE, "Cae un árbol sobre dos coches en la calle Sabino")}.{1,90}$`, "What counts: a short headline (3+ words) about the tree or the storm, in your words.", {
      long: true,
      scene: TREE,
    }),
    wrapup(
      "U36.L02.a11",
      ["You read a news item for its six questions, who says what (*según…*), and what the paper wants from you.", "*Ya habían pedido…*: you understood what had happened before."],
      ["Next: telling the news to a friend, in your own words."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U36.L03

const PLANTS_TEXT =
  "El domingo la Alameda de Santa María tuvo su primera feria de plantas. Llegaron más de dos mil personas. Había vendedores de Xochimilco con flores, árboles pequeños y plantas para cocinar. A las dos de la tarde ya se habían acabado los nopales y las macetas de barro. Los vecinos dijeron que fue un día muy bonito, pero que faltaron baños. La alcaldía dice que la feria va a ser cada mes.";
const PLANTS: Block = { kind: "dialogue", lines: [{ who: "«La Voz de Santa María» · Primera feria de plantas en la Alameda", es: PLANTS_TEXT }] };
const PLANTS_SUMMARY =
  "¿Supiste que el domingo hubo una feria de plantas en la Alameda? Fueron como dos mil personas y vendieron de todo, desde flores hasta nopales, que se terminaron rapidísimo. Según el periódico, a la gente le gustó, aunque no había suficientes baños. Dicen que la van a repetir cada mes, ¡vamos la próxima!";
const TONO = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Platícame · Toño", es }] });
const TELL = "¿Supiste que se cayó el árbol de la calle Sabino? Fue en la tormenta de ayer y cayó sobre dos coches, pero no hubo heridos.";
const OWNERS = "Según el periódico, de un maestro y una enfermera.";
const DONT_KNOW = "No dice, pero creo que la alcaldía debería pagar.";

const L03: Lesson = {
  id: "U36.L03",
  slug: "u36-l03",
  title: "Resumir",
  profile: "ES",
  minutes: "10–12",
  objective: "Summarise a news item for a friend, in a chat and in a paragraph, in your own words.",
  version: "1",
  after: ["U36.L02"],
  activities: [
    {
      id: "U36.L03.a01",
      kind: "explain",
      step: 5,
      title: "Contar la noticia",
      concepts: ["G51"],
      blocks: [
        { kind: "text", text: "**1)** Quédate con las seis preguntas. **2)** Empieza con lo más importante. **3)** Usa tus palabras: no copies frases enteras. **4)** Cierra con lo que va a pasar o con tu reacción." },
        {
          kind: "examples",
          items: [
            { es: "¿Supiste que…? · Fíjate que… · Dicen que… · Según el periódico…", en: "*fíjate que* is very common in Mexico" },
            { es: "¿Supiste que se cayó el árbol de la esquina? Fue durante la tormenta del jueves. Cayó sobre dos coches, pero no hubo heridos. Según el periódico, los vecinos ya lo habían reportado…", en: "" },
          ],
        },
        { kind: "note", text: "**In English:** keep the six questions, start with the main point, use your own words (never more than five words in a row from the text), and end with what comes next or your reaction. Say where it comes from: *según…*" },
      ],
    },
    pick(
      "U36.L03.a02",
      "G51",
      "*Lee* la noticia de la feria. ¿Cuál es el mejor resumen para un amigo?",
      [
        "¿Supiste que hubo una feria de plantas en la Alameda? Fue muchísima gente y se acabó todo rápido. Dicen que la van a hacer cada mes.",
        "El domingo la Alameda de Santa María tuvo su primera feria de plantas. Llegaron más de dos mil personas.",
        "Fíjate que en la feria faltaron baños.",
      ],
      0,
      "El primero tiene lo importante, con sus palabras, y lo que va a pasar. El segundo copia el periódico; el tercero solo cuenta un detalle.",
      { scene: PLANTS },
    ),
    own(
      "U36.L03.a03",
      "G51",
      "*Resume* la noticia de la feria para un amigo (60–80 palabras), sin copiar más de cinco palabras seguidas.",
      PLANTS_SUMMARY,
      `^${words(40)}(?=.*${at(NEWS_OPENER)})(?=.*${at(PRET)})${noLongCopy(PLANTS_TEXT)}${notCopy(PLANTS_SUMMARY)}${PARA}$`,
      "What counts: about 60 words, a news opener (*¿Supiste que…?, Según…*), the past, and your own words (no six words in a row from the paper).",
      { long: true, scene: PLANTS },
    ),
    turn(
      "U36.L03.a04",
      CARD.teCuento,
      "*Contesta* a Toño: cuéntale la noticia del árbol.",
      TELL,
      `^${words(10)}(?=.*${at(NEWS_OPENER)})(?=.*(arbol|árbol))(?=.*${at(PRET)})${notCopy(TELL)}${PARA}$`,
      "What counts: a news opener (*¿Supiste que…?, Fíjate que…*), the tree, and the past.",
      { long: true, scene: TONO("¿Qué onda? ¿Qué pasó en tu calle? Vi unas fotos.") },
    ),
    turn(
      "U36.L03.a05",
      "G51",
      "*Contesta* a Toño.",
      OWNERS,
      `^(?=.*(maestr|enfermer|vecin|no s[eé]|no dice))${notCopy(OWNERS)}${PARA}$`,
      "What counts: what the paper says (a teacher and a nurse).",
      { long: true, scene: TONO("¿Y de quién eran los coches?") },
    ),
    turn(
      "U36.L03.a06",
      "G51",
      "Toño pregunta algo que la noticia no dice. *Contéstale*.",
      DONT_KNOW,
      `^(?=.*${at("(no (lo )?s[eé]|no dice|no sabemos|ni idea|no (lo )?dicen|no viene|no explica|no menciona|qui[eé]n sabe)")})${notCopy(DONT_KNOW)}${PARA}$`,
      "What counts: saying the news doesn't say (*No dice, pero…, No sé…*).",
      { long: true, scene: TONO("¿Y cuánto les va a costar arreglar los coches?") },
    ),
    wrapup(
      "U36.L03.a07",
      ["You summarised the news in your own words, with *¿Supiste que…?* and *según…*", "When the news doesn't say, you said so: *No dice, pero…*"],
      ["Next: the B1.1 course check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U36.L04 — B1.1 course check

const FLOOD: Block = {
  kind: "dialogue",
  lines: [
    {
      who: "Transcripción · Don Beto, vecino de la calle Pino",
      es: "Fue en septiembre del año pasado. Llovía desde la mañana y yo estaba viendo el fútbol en la tele. De repente mi esposa gritó: «¡Beto, el agua!». Cuando abrí la puerta, la calle ya se había convertido en un río. El agua entró a la sala y se nos mojaron los sillones. Los vecinos de enfrente nos ayudaron a subir las cosas al segundo piso. Estuvimos toda la noche sacando agua con cubetas. Al otro día vino la alcaldía y limpió la coladera de la esquina: estaba llena de basura. Desde entonces, cada vez que llueve fuerte, salgo a revisar la coladera.",
    },
  ],
};
const FAIR_TEXT =
  "El sábado, la primera Feria del Libro de Santa María reunió a más de tres mil personas en la Alameda. Hubo libros para niños, talleres de cuentos y música. La idea fue de un grupo de vecinas que ya había organizado lecturas en el mercado el año pasado. La feria estaba planeada para dos días, pero el domingo llovió muy fuerte y los organizadores la cancelaron. Cuando la alcaldía ofreció un salón, la gente ya se había ido a su casa. Los organizadores dicen que en octubre va a haber otra feria, esta vez con carpas.";
const FAIR: Block = { kind: "dialogue", lines: [{ who: "«La Voz de Santa María» · Feria del Libro en la Alameda", es: FAIR_TEXT }] };
const TRIP: Block = {
  kind: "dialogue",
  lines: [
    { who: "Viñeta 1", es: "Hana y Lucía en la central de autobuses, felices, con sus maletas. Hace sol." },
    { who: "Viñeta 2", es: "En el camión, Hana busca en su bolsa: no encuentra su cartera." },
    { who: "Viñeta 3", es: "Llegan a Veracruz. Llueve muchísimo y el hotel está cerrado." },
    { who: "Viñeta 4", es: "Una señora les ofrece su casa. Las tres cenan juntas y se ríen." },
  ],
};
const TRIP_MODEL =
  "Era viernes y hacía mucho sol. Hana y Lucía estaban muy contentas en la central de autobuses porque por fin se iban de vacaciones a Veracruz. Primero todo iba bien, pero en el camión Hana buscó su cartera y no la encontró: ¡se le olvidó en la casa!\n—¿Y ahora qué hacemos? —preguntó Hana.\n—No te preocupes, yo traigo dinero —le contestó Lucía.\nCuando llegaron, llovía muchísimo y el hotel estaba cerrado. De repente una señora salió de una casa y les ofreció un cuarto. Al final cenaron las tres juntas y se rieron mucho.";
const FAIR_SUMMARY =
  "¿Supiste que hubo una feria del libro en la Alameda? Fueron como tres mil personas, había talleres y música para los niños. La iban a hacer dos días, pero el domingo llovió y la cancelaron. Según el periódico, en octubre van a hacer otra, ahora con carpas. ¿Vamos?";

const L04: Lesson = {
  id: "U36.L04",
  slug: "u36-l04",
  title: "Comprobación del curso B1.1",
  profile: "CP",
  minutes: "25–30",
  objective: "Show, in new situations, what you can do after B1.1: follow a story and a news item, and tell a story with all the B1 past tenses. Reported part by part.",
  version: "1",
  after: ["U36.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U36.L04.a01",
      kind: "explain",
      step: 1,
      title: "Lo que puedes hacer al terminar B1.1",
      concepts: [],
      blocks: [
        { kind: "text", text: "Esta comprobación tiene dos partes: **comprensión** (un relato de un vecino y una noticia) y **expresión** (verbos en pasado, un relato y un resumen). Puedes hacer una hoy y otra después: tu avance se guarda." },
        { kind: "note", text: "**In English:** two parts, comprehension and writing, each reported «Logrado / Todavía no» at 80 %, never one score. Nothing is locked. The neighbour's story is a transcript until reviewed audio is ready; listening and speaking join the check later." },
      ],
    },
    read("U36.L04.a02", "G128", "*Parte 1. Lee* (pronto: escucha) *y contesta*: ¿qué estaba haciendo don Beto cuando empezó todo?", FLOOD, ["(futbol|football|soccer|tele|tv|game|partido)"], "Estaba viendo el fútbol en la tele.", "*Yo estaba viendo el fútbol en la tele.*"),
    read("U36.L04.a03", "G54", "*Contesta*: ¿qué vio cuando abrió la puerta?", FLOOD, ["(rio|river|agua|water|flood|inund)"], "La calle ya se había convertido en un río.", "*La calle ya se había convertido en un río.*"),
    read("U36.L04.a04", "G69", "*Contesta*: ¿qué se les mojó, y quién los ayudó?", FLOOD, ["(sillon|sofa|couch|armchair|sala|living)", "(vecin|neighbo)"], "Los sillones; los vecinos de enfrente.", "*Se nos mojaron los sillones. Los vecinos de enfrente nos ayudaron.*"),
    read(
      "U36.L04.a05",
      "G51",
      "*¿Por qué crees que* ahora revisa la coladera cada vez que llueve?",
      FLOOD,
      ["(basura|trash|garbage|rubbish|tap|block|clog|llena|full|agua|water|flood|inund|otra vez|again|happen|pas)"],
      "Porque la coladera estaba llena de basura y por eso se inundó la calle; no quiere que pase otra vez.",
      "Any reason from the story counts: the drain was full of rubbish and he doesn't want another flood.",
    ),
    read("U36.L04.a06", "G51", "*Lee la noticia y contesta*: ¿qué hubo en la feria?", FAIR, ["(libro|book|taller|workshop|music|musica|cuento|stor|nin|child|kid)"], "Libros para niños, talleres de cuentos y música.", "*Hubo libros para niños, talleres de cuentos y música.*"),
    read("U36.L04.a07", "G54", "*Contesta*: ¿de quién fue la idea, y qué habían hecho antes?", FAIR, ["(vecina|neighbo|women|mujeres|grupo|group)", "(lectura|reading|mercado|market)"], "De un grupo de vecinas que ya había organizado lecturas en el mercado.", "*La idea fue de un grupo de vecinas que ya había organizado lecturas en el mercado.*"),
    read(
      "U36.L04.a08",
      "G54",
      "*Contesta*: ¿por qué no sirvió el salón de la alcaldía?",
      FAIR,
      ["(gente|people|ido|gone|left|tarde|late|casa|home|already|ya|nadie|nobody)"],
      "Porque cuando lo ofrecieron, la gente ya se había ido a su casa.",
      "*Cuando la alcaldía ofreció un salón, la gente ya se había ido a su casa.*",
    ),
    write("U36.L04.a09", "G38", "*Parte 2. Completa*: «Cuando era niño, ___ (vivir, yo) cerca del mar.»", ["vivía"], "La escena de la infancia: *vivía*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "viví", feedback: "Es cómo era tu vida de niño: *vivía*.", tag: "preterito-por-imperfecto" }],
    }),
    write("U36.L04.a10", "G128", "*Completa*: «___ (ver, yo) la tele cuando empezó a llover.»", ["Estaba viendo", "Veía"], "La acción en curso: *estaba viendo*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "Vi", feedback: "Lo que pasaba cuando empezó a llover: *estaba viendo*.", tag: "interrupcion-imperfecto" }],
    }),
    write("U36.L04.a11", "G69", "*Completa*: «Ayer se me ___ (olvidar) las llaves.»", ["olvidaron"], "*Las llaves*, plural: *se me olvidaron*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "olvidó", feedback: "El verbo va con *las llaves*: *olvidaron*.", tag: "se-accidental-concordancia" }],
    }),
    write("U36.L04.a12", "G53", "*Completa*: «¿Alguna vez ___ (estar, tú) en una inundación?»", ["has estado"], "Experiencia: *¿has estado?*", {
      placeholder: "el verbo",
      accepted: [{ answer: "estuviste", feedback: "Correct, and very common in Mexico. For a life experience you'll also hear *has estado*.", tag: "preterito-experiencia" }],
    }),
    write("U36.L04.a13", "G51", "*Completa*: «De repente ___ (irse) la luz.»", ["se fue"], "*De repente* + pretérito: *se fue*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "se iba", feedback: "*De repente* va con pretérito: *se fue*.", tag: "de-repente-imperfecto" }],
    }),
    own(
      "U36.L04.a14",
      "G51",
      "*Cuenta* el viaje de las viñetas (120–200 palabras): la escena, lo que pasó con un *se le…*, tres marcadores y dos líneas de diálogo con raya.",
      TRIP_MODEL,
      `^${words(120)}${times(2, IMPF)}${times(3, PRET)}(?=.*${at(SE_ACC)})${times(3, MARKER)}${times(2, LINE)}${NO_SE_SLIPS}${NO_IMPF_SLIPS}${notCopy(TRIP_MODEL)}.+$`,
      "What counts: at least 120 words, two scene verbs in the imperfect, three actions in the preterite, *se le…*, three markers and two lines of dialogue. (Narrative rubric pending.)",
      { long: true, scene: TRIP },
    ),
    own(
      "U36.L04.a15",
      "G51",
      "*Resume* la noticia de la feria del libro para un amigo (60–80 palabras), con tus palabras.",
      FAIR_SUMMARY,
      `^${words(40)}(?=.*${at(NEWS_OPENER)})(?=.*${at(PRET)})${noLongCopy(FAIR_TEXT)}${notCopy(FAIR_SUMMARY)}${PARA}$`,
      "What counts: about 60 words, a news opener, the past, and your own words (no six words in a row from the paper).",
      { long: true, scene: FAIR },
    ),
    wrapup(
      "U36.L04.a16",
      ["B1.1 course check done: each part shows «Logrado» or «Todavía no».", "A part marked «Todavía no» points you to the unit to review; nothing is locked."],
      ["Next: course B1.2, *Planes, opiniones y razones*, starting with Unit 37."],
    ),
  ],
};

export const UNIT_36: Unit = {
  id: "U36",
  slug: "u36",
  number: 36,
  level: "b1",
  course: "B1.1",
  title: "Noticias de la colonia",
  english: "Neighbourhood news",
  purpose:
    "Understanding local news: what happened before what (había + participle, to recognise), the six questions of a news item, and summarising the news for a friend in your own words. Then the B1.1 course check.",
  note: "The pluperfect is for understanding only at B1; no activity asks you to write it. «La Voz de Santa María» is a made-up paper; alcaldía is Mexico City's borough (elsewhere, municipio). The course check reports each part «Logrado / Todavía no» and locks nothing. Listening parts are transcripts until reviewed audio is ready, and speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
