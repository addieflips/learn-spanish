// Unit 68 — Decirlo con otras palabras (Course C1.1, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §2, Unidad 68 (U68.L01–L04).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// G93 (reformulating: es decir, o sea, mejor dicho, en pocas palabras…) and
// G92 (nominal style: el aumento, el cierre, la llegada), then summarising an
// article without copying it (rubric D, no comment). *O sea* is the
// conversational choice in Mexico; in a formal text it is pointed out, never
// marked wrong. The newspaper, the article, its study and the city are
// invented.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";
import { distinctN, noCopyFrom } from "./b2";
import { CITE, RUBRIC_NOTE_C1, avoids, interpret, keeps, stem } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_68_CONTENT_KEY = "sobremesa-lesson-content-u68";

const G92 = "G92";
const G93 = "G93";

/** Catalogue senses practised in this unit. */
const CARD = {
  esDecir: "medio-conectores-es-decir",
  oSea: "medio-para-conversar-o-sea",
  otrasPalabras: "avanzado-frases-para-argumentar-en-otras-palabras",
  mejorDicho: "avanzado-frases-para-argumentar-mejor-dicho",
  masBien: "medio-adverbios-mas-bien",
  dichoDeOtroModo: "v-dicho-de-otro-modo",
  enPocasPalabras: "v-en-pocas-palabras",
  totalQue: "medio-para-conversar-total-que",
  aumento: "medio-trabajo-y-oficina-aumento",
  reduccion: "v-reduccion",
  cierre: "v-cierre",
  apertura: "v-apertura",
  llegada: "viaje-llegada",
  crecimiento: "avanzado-negocios-y-finanzas-crecimiento",
  mejora: "v-mejora",
  deterioro: "v-deterioro",
  construccion: "extra-noticias-gobierno-y-ley-construccion",
  propuesta: "v-propuesta",
  tomaDeDecisiones: "trabajo-liderazgo-y-gestion-toma-de-decisiones",
  movilidad: "v-movilidad",
  peaton: "extra-personas-y-sociedad-peaton",
  afluencia: "v-afluencia",
  comerciante: "v-comerciante",
  estudio: "avanzado-ciencia-y-salud-estudio",
  hallazgo: "avanzado-ciencia-y-salud-hallazgo",
  revertir: "v-revertir",
};

// ---------------------------------------------------------------------------
// Shared patterns

/** Reformulators taught in U68.L01. */
const REFORM = "(es decir|o sea|en otras palabras|mejor dicho|m[aá]s bien|dicho de otro modo|en pocas palabras|en resumen|total que)";
/** Reformulators that clarify (not those that correct). */
const CLARIFY = "(es decir|o sea|en otras palabras|dicho de otro modo|o sea que)";
/** Nouns of the nominal style taught in U68.L02. */
const NOMINAL =
  "(aumento|reducci[oó]n|cierre|apertura|llegada|falta|crecimiento|mejora|mejoras|deterioro|construcci[oó]n|propuesta|ca[ií]da|disminuci[oó]n|uso|venta|ventas|transformaci[oó]n|recuperaci[oó]n|p[eé]rdida|desaparici[oó]n|creaci[oó]n|instalaci[oó]n|ampliaci[oó]n|peatonalizaci[oó]n|regreso|salida|subida|alza|baja|inauguraci[oó]n|suspensi[oó]n|renovaci[oó]n|remodelaci[oó]n|llegada|aprobaci[oó]n|rechazo|protesta|decisi[oó]n|revisi[oó]n|producci[oó]n|participaci[oó]n|consulta|afluencia|movilidad|iniciativa)";
/** A personal opinion, which a summary leaves out. */
const NO_OPINION = avoids("(creo que|pienso que|en mi opini[oó]n|me parece|para m[ií]|yo creo|estoy de acuerdo|no estoy de acuerdo|considero que|opino que)");
/** Citing the author: a reporting verb or *según*. */
const CITES = `(?=.*(${CITE.join("|")}|${at("(seg[uú]n|sostiene|afirma|se[ñn]ala|explica|propone|plantea|concluye|advierte|asegura|reconoce)")}))`;

const sufijo = (answer: string, feedback: string) => ({ answer, feedback, tag: "nominal-sufijo" });
const funcion = (answer: string, feedback: string) => ({ answer, feedback, tag: "reformulador-funcion" });

// ---------------------------------------------------------------------------
// U68.L01 — O sea, es decir, en otras palabras

const RULE: Block = {
  kind: "dialogue",
  lines: [{ who: "Reglamento del edificio, artículo 12", es: "Queda prohibido el uso de las áreas comunes para fines particulares sin previa autorización de la administración." }],
};
const RULE_MODEL =
  "Doña Chayo, el reglamento dice que no se pueden usar el patio ni la azotea para cosas propias sin permiso. O sea, si quiere hacer la fiesta de su nieto en el patio, primero tiene que pedirle permiso al administrador. En pocas palabras: se puede, pero hay que avisar antes.";

const L01: Lesson = {
  id: "U68.L01",
  slug: "u68-l01",
  title: "O sea, es decir, en otras palabras",
  profile: "PE",
  minutes: "10–12",
  objective: "Use reformulators to clarify, correct yourself or sum up.",
  version: "1",
  after: ["U67.L04"],
  activities: [
    {
      id: "U68.L01.a01",
      kind: "explain",
      step: 2,
      title: "Aclarar, corregirse, resumir",
      concepts: [G93, CARD.esDecir, CARD.oSea, CARD.otrasPalabras, CARD.mejorDicho, CARD.masBien, CARD.dichoDeOtroModo, CARD.enPocasPalabras, CARD.totalQue],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "El proyecto se pospone, es decir, no empieza en enero.", en: "clarifying: that is" },
            { es: "Somos cinco, mejor dicho, seis con Rafa.", en: "correcting yourself: or rather" },
            { es: "No es tímido; más bien, es muy reservado.", en: "correcting: rather" },
            { es: "En pocas palabras: no hay presupuesto.", en: "summing up: in short" },
            { es: "Total que no fuimos.", en: "summing up, colloquial: so in the end" },
          ],
        },
        { kind: "text", text: "Tres funciones: **aclarar** (*es decir, o sea, en otras palabras, dicho de otro modo*), **corregirse** (*mejor dicho, más bien*) y **resumir** (*en pocas palabras, en resumen, total que*)." },
        { kind: "note", text: "*O sea* is the everyday reformulator in Mexico, and also a filler (*o sea, como que…*); nothing wrong with it in conversation. In a formal text, *es decir*." },
      ],
    },
    pick("U68.L01.a02", CARD.mejorDicho, "«Somos cinco, mejor dicho, seis.» *Mejor dicho* sirve para…", ["corregirse", "aclarar", "resumir"], 0, "*Mejor dicho*: correcting yourself."),
    pick("U68.L01.a03", CARD.esDecir, "«Se pospone, es decir, no empieza en enero.» *Es decir* sirve para…", ["aclarar", "corregirse", "resumir"], 0, "*Es decir*: clarifying."),
    pick("U68.L01.a04", CARD.totalQue, "«Llovió, se ponchó una llanta y se acabó la pila. Total que no fuimos.» *Total que* sirve para…", ["resumir, en conversación", "aclarar, en un informe"], 0, "*Total que*: summing up, colloquial."),
    write("U68.L01.a05", CARD.mejorDicho, "*Completa* (te corriges): «Somos cinco, ___, seis con Rafa.»", ["mejor dicho", "más bien"], "Correcting yourself: *mejor dicho*.", {
      long: true,
      placeholder: "el reformulador",
      wrong: [funcion("es decir", "You're not clarifying, you're correcting the number: *mejor dicho*."), funcion("o sea", "You're correcting the number: *mejor dicho*.")],
    }),
    write("U68.L01.a06", CARD.esDecir, "*Completa* (aclaras): «El proyecto se pospone, ___, no empieza en enero.»", ["es decir", "o sea", "en otras palabras", "dicho de otro modo"], "Clarifying: *es decir* (or *o sea*).", {
      long: true,
      placeholder: "el reformulador",
      wrong: [funcion("mejor dicho", "Nothing to correct here: you're clarifying, so *es decir*.")],
    }),
    write("U68.L01.a07", CARD.dichoDeOtroModo, "*Completa* (en un informe): «Las ventas bajaron un 30 %; ___, el negocio ya no es rentable.»", ["es decir", "dicho de otro modo", "en otras palabras"], "In a report: *es decir* or *dicho de otro modo*.", {
      long: true,
      placeholder: "el reformulador",
      accepted: [{ answer: "o sea", feedback: "Right meaning. In a formal report, *es decir* or *dicho de otro modo* sounds better than *o sea*.", tag: "o-sea-muletilla" }],
    }),
    write("U68.L01.a08", CARD.enPocasPalabras, "*Completa* (resumes): «Fueron tres horas de discusión y nadie se puso de acuerdo. ___, no hubo acuerdo.»", ["En pocas palabras", "En resumen", "Total que"], "Summing up: *en pocas palabras*.", {
      long: true,
      placeholder: "el reformulador",
      wrong: [funcion("Mejor dicho", "You're not correcting anything: *en pocas palabras*.")],
    }),
    own(
      "U68.L01.a09",
      G93,
      "*Explícale* a un amigo, con un reformulador: «El servicio de agua se suspenderá de manera intermitente durante la semana.»",
      "Esta semana van a cortar el agua a ratos; o sea, algunos días no va a haber agua unas horas.",
      `^(?=.*${at(CLARIFY)})(?=.*agua)(?=.*(a ratos|por ratos|unas horas|algunas horas|algunos d[ií]as|a veces|no siempre|de vez en cuando|cortar|cortes|no va a haber|no habr[aá]|va a faltar|se va a ir|se va a quitar|quitar))${PARA}$`,
      "What counts: a clarifying reformulator (*o sea, es decir…*) and the plain meaning: some days there will be no water for a few hours.",
      { long: true },
    ),
    own(
      "U68.L01.a10",
      G93,
      "*Explícale* a un amigo, con un reformulador: «La reunión queda pospuesta hasta nuevo aviso.»",
      "Cambiaron la junta, es decir, todavía no sabemos cuándo va a ser.",
      `^(?=.*${at(CLARIFY)})(?=.*(no (hay|tiene|tenemos) fecha|sin fecha|no (se )?sabe(mos|n)? cu[aá]ndo|todav[ií]a no|a[uú]n no|ya no es|no va a ser|la cancelaron|la cambiaron|la movieron|otro d[ií]a|m[aá]s adelante|despu[eé]s))${PARA}$`,
      "What counts: a clarifying reformulator and the plain meaning: there's no new date yet.",
      { long: true },
    ),
    own(
      "U68.L01.a11",
      G93,
      "*Explícale* a un amigo, con un reformulador: «El trámite requiere la presentación de una identificación oficial vigente.»",
      "Para el trámite tienes que llevar una identificación, o sea, tu INE o tu pasaporte, pero que no esté vencida.",
      `^(?=.*${at(CLARIFY)})(?=.*(ine|credencial|pasaporte|identificaci[oó]n|licencia))(?=.*(vencid|vigente|v[aá]lid|que sirva|no est[eé] vencid|al d[ií]a|nueva|actual|llevar|lleves|tienes que|hay que))${PARA}$`,
      "What counts: a clarifying reformulator and the plain meaning: bring an official ID that hasn't expired (your INE or passport).",
      { long: true },
    ),
    own(
      "U68.L01.a12",
      G93,
      "*Explícale* a doña Chayo el artículo 12 del reglamento, con **dos** reformulaciones.",
      RULE_MODEL,
      `^${words(20)}${times(2, REFORM)}(?=.*(permiso|autoriz|pedir|pida|avisar|avise|preguntar|pregunte))(?=.*(patio|azotea|pasillo|sal[oó]n|[aá]reas|com[uú]n|del edificio|de todos|estacionamiento|jard[ií]n))${notCopy(RULE_MODEL)}${PARA}$`,
      "What counts: two reformulators, the shared spaces and the permission you need. *Usted* or *tú*, whichever you'd use with her.",
      { long: true, scene: RULE },
    ),
    wrapup(
      "U68.L01.a13",
      ["Clarify: *es decir, o sea, en otras palabras, dicho de otro modo*. Correct: *mejor dicho, más bien*. Sum up: *en pocas palabras, en resumen, total que*.", "*O sea* in conversation, *es decir* in writing."],
      ["Next: the nominal style of news and reports."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U68.L02 — Nominalizar

const HEADLINES_MODEL = "Apertura de una nueva biblioteca en la colonia Centro. Aumento de la renta en los locales del mercado. Cierre temporal de la calle Hidalgo por obras.";

const L02: Lesson = {
  id: "U68.L02",
  slug: "u68-l02",
  title: "Nominalizar",
  profile: "GR",
  minutes: "12–14",
  objective: "Turn verbal sentences into nominal ones for a formal register, and back again.",
  version: "1",
  after: ["U68.L01"],
  activities: [
    {
      id: "U68.L02.a01",
      kind: "explain",
      step: 2,
      title: "El verbo se vuelve sustantivo",
      concepts: [G92, CARD.aumento, CARD.reduccion, CARD.cierre, CARD.apertura, CARD.llegada, CARD.crecimiento, CARD.mejora, CARD.deterioro, CARD.construccion, CARD.propuesta, CARD.tomaDeDecisiones],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Como subieron los precios, la gente compra menos.", en: "verbal: conversation" },
            { es: "El aumento de los precios ha reducido el consumo.", en: "nominal: news, reports" },
            { es: "Tras la llegada del nuevo director…", en: "llegar → la llegada" },
            { es: "La falta de agua obligó al cierre de la escuela.", en: "faltar → la falta; cerrar → el cierre" },
          ],
        },
        { kind: "text", text: "El estilo nominal **condensa**: el verbo se vuelve sustantivo y las personas desaparecen. Sufijos frecuentes: *-ción / -sión* (*construcción*), *-miento* (*crecimiento*), *-ura* (*apertura*), *-eza*, *-idad* (*dificultad*), *-aje*; y sustantivos sin sufijo (*el cierre, el aumento, la baja, el uso*)." },
        { kind: "note", text: "In conversation the nominal style sounds cold: use the verb. *El aumento en los precios* is common too; the model is *de*. Five nouns in a row with no verb is too much, even in a report." },
      ],
    },
    write("U68.L02.a02", CARD.aumento, "*El sustantivo* de *aumentar*:", ["el aumento", "aumento"], "*Aumentar → el aumento* (no suffix).", { activityType: "GU", placeholder: "el sustantivo", wrong: [sufijo("el aumentación", "No suffix here: *el aumento*."), sufijo("la aumentación", "No suffix here: *el aumento*.")] }),
    write("U68.L02.a03", CARD.construccion, "*El sustantivo* de *construir*:", ["la construcción", "construcción"], "*Construir → la construcción*.", { activityType: "GU", placeholder: "el sustantivo", wrong: [sufijo("la construimiento", "*-ción*: *la construcción*.")] }),
    write("U68.L02.a04", CARD.cierre, "*El sustantivo* de *cerrar*:", ["el cierre", "cierre"], "*Cerrar → el cierre*.", { activityType: "GU", placeholder: "el sustantivo", wrong: [sufijo("la cerración", "No suffix: *el cierre*."), sufijo("el cerramiento", "In news, *el cierre*.")] }),
    write("U68.L02.a05", G92, "*El sustantivo* de *decidir*:", ["la decisión", "decisión"], "*Decidir → la decisión*.", { activityType: "GU", placeholder: "el sustantivo", wrong: [sufijo("la decidición", "*La decisión*, with *-sión*.")] }),
    write("U68.L02.a06", CARD.crecimiento, "*El sustantivo* de *crecer*:", ["el crecimiento", "crecimiento"], "*Crecer → el crecimiento*.", { activityType: "GU", placeholder: "el sustantivo", wrong: [sufijo("la creción", "*-miento*: *el crecimiento*.")] }),
    write("U68.L02.a07", G92, "*El sustantivo* de *difícil*:", ["la dificultad", "dificultad"], "*Difícil → la dificultad*.", { activityType: "GU", placeholder: "el sustantivo", wrong: [sufijo("la dificilidad", "*La dificultad*.")] }),
    own(
      "U68.L02.a08",
      CARD.aumento,
      "*Reescribe* en estilo nominal (para una nota): «Como subieron los precios, la gente compra menos.»",
      "El aumento de los precios ha reducido el consumo.",
      `^(?=.*(${stem("reduc")}|${stem("reduj")}|${stem("baj")}|${stem("dismin")}|ca[ií]da|menos|${stem("afect")}|${stem("fren")}))${avoids(stem("subi"))}${PARA}$`,
      "What counts: *el aumento de los precios* (a noun, not *subieron*) and its effect.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U68.L02.a09",
      CARD.llegada,
      "*Reescribe* en estilo nominal: «Cuando llegó el nuevo director, todo cambió.»",
      "Tras la llegada del nuevo director, todo cambió.",
      `^(?=.*${at("(tras|con|desde|despu[eé]s de|a partir de) la llegada del nuevo director")})${avoids("lleg[oó]")}${PARA}$`,
      "What counts: *tras / con la llegada del nuevo director*.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U68.L02.a10",
      CARD.apertura,
      "*Reescribe* como en una noticia: «El gobierno anunció que van a abrir una nueva línea del tren.»",
      "El gobierno anunció la apertura de una nueva línea del tren.",
      `^(?=.*${at("(la|una) (apertura|inauguraci[oó]n|construcci[oó]n) de (una|la) nueva l[ií]nea")})${avoids("(abrir|abrir[aá]n|abren|van a abrir)")}${PARA}$`,
      "What counts: *la apertura de una nueva línea* instead of *van a abrir*.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U68.L02.a11",
      CARD.cierre,
      "*Al revés*: cuéntaselo a una amiga con verbos: «El cierre de la escuela por la falta de agua preocupa a las familias.»",
      "Cerraron la escuela porque no hay agua, y las familias están preocupadas.",
      `^(?=.*${at(stem("cerr"))})(?=.*(no hay|no hab[ií]a|no ten[ií]an|no tienen|falta|faltaba|sin|se acab[oó]|se fue|no lleg[aó])[^.]*agua)${avoids("(el cierre)")}${PARA}$`,
      "What counts: a verb (*cerraron*) and the reason as a clause (*porque no hay agua*), not *el cierre*.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U68.L02.a12",
      CARD.aumento,
      "*Al revés*: convierte el titular en una oración con verbo: «Aumento del precio de la tortilla en Jalisco».",
      "En Jalisco subió el precio de la tortilla.",
      `^(?=.*(${stem("sub")}|${stem("aument")}|${stem("increment")}|est[aá] m[aá]s car|cuesta m[aá]s))(?=.*tortilla)(?=.*jalisco)${avoids("(aumento)")}${PARA}$`,
      "What counts: a verb (*subió, aumentó*) and the same facts.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U68.L02.a13",
      G92,
      "*Escribe* tres titulares nominales para noticias de tu barrio (sin verbo conjugado).",
      HEADLINES_MODEL,
      `^${words(9)}${times(3, NOMINAL)}${avoids("(abrieron|cerraron|subieron|subi[oó]|lleg[oó]|llegaron|construyeron|van a|est[aá]n|est[aá])")}${notCopy(HEADLINES_MODEL)}${PARA}$`,
      "What counts: three headlines built on nouns (*apertura, cierre, aumento, llegada…*) and no conjugated verb like *abrieron* or *van a*.",
      { long: true },
    ),
    wrapup(
      "U68.L02.a14",
      ["Nominal style: *aumentar → el aumento, cerrar → el cierre, llegar → la llegada, construir → la construcción*.", "News and reports use nouns; conversation uses verbs."],
      ["Next: a summary of a whole article."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U68.L03 — Resumen de un artículo

const ARTICLE =
  "Las ciudades que caminan. Por Ana Lucía Pérez, urbanista. Hace dos años, cuando el ayuntamiento de Santa María cerró la calle Juárez a los coches, muchos comerciantes pusieron el grito en el cielo. Temían que, sin estacionamiento en la puerta, sus clientes se fueran a las plazas comerciales de las afueras. Hubo protestas, firmas y hasta una demanda que no prosperó. Hoy tenemos datos para saber si tenían razón. Un estudio de la Universidad de Santa María contó durante doce meses a las personas que pasaban por la calle y entrevistó a ciento veinte comerciantes. El hallazgo principal es claro: la afluencia de peatones creció un cuarenta por ciento y las ventas de los negocios aumentaron, en promedio, un dieciocho por ciento. Los investigadores explican el fenómeno de manera sencilla. Quien llega en coche suele ir a un solo lugar y se va; quien camina se detiene en el puesto de elotes, entra a la papelería, se sienta en una banca y regresa la semana siguiente. La calle dejó de ser un lugar de paso para convertirse en un lugar de estancia. Además, el ruido bajó a la mitad y aparecieron negocios nuevos, como cafeterías y librerías, que antes no tenían espacio. Sin embargo, el estudio no esconde los problemas. No todos ganaron: la refaccionaria y la tienda de llantas, que dependían de clientes en coche, perdieron ventas y una de ellas cerró. Las entregas a los negocios se complicaron, porque ahora solo se permiten antes de las diez de la mañana. Y lo más preocupante: las rentas de los locales subieron casi un treinta por ciento, lo que amenaza justamente a los comercios pequeños que la calle peatonal quería proteger. Por eso la autora sostiene que caminar no basta. Una calle peatonal funciona, dice, cuando forma parte de un plan de movilidad más amplio: camiones frecuentes, estacionamientos en las orillas del centro y ciclovías que lleguen a los barrios. También propone medidas para revertir el alza de las rentas, como acuerdos con los dueños de los locales o apoyos para los negocios que llevan más de diez años en la calle. El ayuntamiento quiere ahora cerrar dos calles más. La autora está a favor, pero pide que antes se consulte a los vecinos y a los comerciantes, y que se aprenda de los errores de la calle Juárez. Las ciudades que caminan, concluye, son ciudades más vivas; pero solo si quienes las hacen vivas pueden quedarse en ellas.";
const ARTICLE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Artículo · La Voz de Santa María", es: ARTICLE }] };
const SUMMARY_MODEL =
  "Según la urbanista Ana Lucía Pérez, cerrar al tráfico la calle Juárez fue un éxito para el comercio, aunque con costos. Un estudio universitario encontró que, dos años después de la peatonalización, la afluencia de personas subió 40 % y las ventas, 18 %. Es decir, quien camina compra en más negocios y regresa. También bajó el ruido y abrieron cafés y librerías. Sin embargo, los negocios que dependían de los coches perdieron clientes, el reparto se volvió más difícil y el aumento de las rentas pone en riesgo a los comercios pequeños. Por eso, Pérez sostiene que una calle peatonal necesita un plan de movilidad con transporte público y medidas contra el alza de las rentas, y pide consultar a vecinos y comerciantes antes de cerrar más calles.";

const L03: Lesson = {
  id: "U68.L03",
  slug: "u68-l03",
  title: "Resumen de un artículo",
  profile: "ES",
  minutes: "18–22",
  objective: "Summarise a long article in 120–180 words, in your own words, with no opinion of your own.",
  version: "1",
  after: ["U68.L02"],
  activities: [
    {
      id: "U68.L03.a01",
      kind: "explain",
      step: 2,
      title: "Cinco pasos para resumir",
      concepts: [G92, G93, CARD.movilidad, CARD.peaton, CARD.afluencia, CARD.comerciante, CARD.estudio, CARD.hallazgo, CARD.revertir],
      blocks: [
        { kind: "text", text: "**1)** La idea principal en una oración. **2)** Tres o cuatro ideas de apoyo. **3)** Con tus palabras: nada de seis palabras seguidas del original. **4)** Sin opiniones tuyas. **5)** Cita a la autora (*según la autora…, la autora sostiene que…*)." },
        { kind: "text", text: "**Rúbrica D (resumen, sin comentario):** 120–180 palabras; al menos tres ideas clave, un verbo de cita, un reformulador y dos nominalizaciones (*el aumento, la afluencia…*); ninguna secuencia de seis palabras copiada." },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    pick(
      "U68.L03.a02",
      G92,
      "*Lee el artículo*. ¿Cuál es la mejor oración de idea principal?",
      [
        "Cerrar una calle a los coches ayudó al comercio, pero solo funciona con un plan de movilidad y medidas para que los negocios pequeños no se vayan.",
        "La refaccionaria y la tienda de llantas perdieron ventas cuando cerraron la calle Juárez.",
        "Las calles peatonales son siempre la mejor solución para cualquier ciudad.",
      ],
      0,
      "The first one: the finding and the condition. The second is a detail; the third is an opinion the article doesn't give.",
      { scene: ARTICLE_BLOCK, wrong: { 1: { feedback: "A secondary detail, not the main idea.", tag: "resumen-detalle" }, 2: { feedback: "An opinion: the author says it works only with conditions.", tag: "resumen-opinion" } } },
    ),
    interpret("U68.L03.a03", CARD.hallazgo, "¿Cuál fue el hallazgo principal del estudio? Da los dos datos.", ARTICLE_BLOCK, ["(40|cuarenta|forty)", "(18|dieciocho|eighteen)"], "La afluencia de peatones creció un 40 % y las ventas aumentaron un 18 % en promedio.", "*La afluencia de peatones creció un cuarenta por ciento y las ventas aumentaron un dieciocho.*"),
    interpret("U68.L03.a04", CARD.revertir, "¿Qué problema considera la autora el más preocupante, y por qué?", ARTICLE_BLOCK, ["(renta|rent)", "(peque|small|negocio|comerci|shops|amenaza|threat)"], "El alza de las rentas, porque amenaza a los comercios pequeños que la calle quería proteger.", "*Las rentas subieron casi un treinta por ciento, lo que amenaza a los comercios pequeños.*"),
    own(
      "U68.L03.a05",
      G92,
      "*Resume* el artículo en 120–180 palabras, con tus palabras y sin dar tu opinión.",
      SUMMARY_MODEL,
      `^${words(120)}(?!(\\S+\\s+){190})${distinctN(3, [`(peatonal|peatones|camin|coches|calle juárez|calle juarez)`, `(${stem("vent")}|${stem("comerci")}|${stem("negoci")}|clientes)`, `(${stem("estudio")}|universidad|investiga|datos|cuarenta|40)`, `(${stem("renta")}|alquiler|movilidad|transporte|cami[oó]n|camiones|consult)`])}${CITES}(?=.*${at(REFORM)})${times(2, NOMINAL)}${NO_OPINION}${noCopyFrom(ARTICLE)}${notCopy(SUMMARY_MODEL)}${PARA}$`,
      "Rubric D, points checked now: 120–180 words, three key ideas, the author cited, a reformulator, two nominalisations, no opinion of yours, and no six words in a row from the article. Whether it's faithful and well balanced is «pendiente de revisión».",
      { long: true, scene: ARTICLE_BLOCK, activityType: "OP", placeholder: "tu resumen" },
    ),
    wrapup(
      "U68.L03.a06",
      ["A summary: the main idea, three or four supporting ideas, your words, no opinion, the author cited.", "Reformulators and the nominal style help to condense."],
      ["Next: the Unit 68 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U68.L04 — Comprobación de la Unidad 68

const GARDENS =
  "Huertos en las azoteas. En la colonia Moderna, doce edificios convirtieron sus azoteas en huertos comunitarios. La idea nació en 2024, cuando un grupo de vecinas jubiladas propuso sembrar jitomates y hierbas en botes reciclados. Hoy participan más de ochenta familias. Según la asociación del barrio, cada huerto produce unos veinte kilos de verduras al mes, que se reparten entre los participantes. Además, las azoteas verdes reducen el calor en los departamentos de los últimos pisos. No todo es fácil: el agua para regar es cara y algunos administradores temen que el peso de la tierra dañe los techos. Por eso la asociación pide al ayuntamiento un programa de revisión de techos y descuentos en el agua para los huertos comunitarios.";
const GARDENS_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Nota · La Voz de Santa María", es: GARDENS }] };
const GARDENS_SUMMARY =
  "Según la asociación de la colonia Moderna, doce edificios transformaron sus techos en huertos que hoy comparten ochenta familias. El proyecto empezó por iniciativa de unas vecinas jubiladas. Cada huerto da unos veinte kilos de verdura mensuales y, además, baja la temperatura de los departamentos de arriba. Es decir, ayuda a comer mejor y a vivir más fresco. Sin embargo, el costo del agua y el peso de la tierra son un problema, por lo que la asociación pide revisiones de techos y un descuento en el recibo del agua.";

const L04: Lesson = {
  id: "U68.L04",
  slug: "u68-l04",
  title: "Comprobación de la Unidad 68",
  profile: "CP",
  minutes: "14–16",
  objective: "Show, on your own and with new texts, that you reformulate, nominalise and summarise without copying.",
  version: "1",
  after: ["U68.L03"],
  spacedDays: 1,
  activities: [
    {
      id: "U68.L04.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [{ kind: "text", text: "Sin ayudas. Primero, sustantivos; después, reformuladores; al final, una nota sobre huertos para leer y resumir. Nada se bloquea: si algo sale «Todavía no», vuelve en tus repasos." }],
    },
    write("U68.L04.a02", CARD.reduccion, "*El sustantivo* de *reducir*:", ["la reducción", "reducción"], "*La reducción*.", { placeholder: "el sustantivo", wrong: [sufijo("la reducimiento", "*-ción*: *la reducción*.")] }),
    write("U68.L04.a03", CARD.apertura, "*El sustantivo* de *abrir*:", ["la apertura", "apertura"], "*La apertura*.", { placeholder: "el sustantivo", wrong: [sufijo("la abrición", "*Abrir → la apertura*.")] }),
    write("U68.L04.a04", CARD.mejora, "*El sustantivo* de *mejorar*:", ["la mejora", "mejora", "el mejoramiento", "mejoramiento"], "*La mejora* (or *el mejoramiento*).", { placeholder: "el sustantivo", wrong: [sufijo("la mejoración", "*La mejora*.")] }),
    write("U68.L04.a05", CARD.deterioro, "*El sustantivo* de *deteriorarse*:", ["el deterioro", "deterioro"], "*El deterioro*.", { placeholder: "el sustantivo", wrong: [sufijo("la deterioración", "No suffix: *el deterioro*.")] }),
    write("U68.L04.a06", CARD.propuesta, "*El sustantivo* de *proponer*:", ["la propuesta", "propuesta"], "*La propuesta*.", { placeholder: "el sustantivo", wrong: [sufijo("la proposición", "*Proposición* exists, but for a plan or a project: *la propuesta*.")] }),
    write("U68.L04.a07", CARD.llegada, "*El sustantivo* de *llegar*:", ["la llegada", "llegada"], "*La llegada*.", { placeholder: "el sustantivo", wrong: [sufijo("el llegamiento", "*La llegada*.")] }),
    write("U68.L04.a08", CARD.masBien, "*Completa* (te corriges): «No es que sea tímido; ___, es muy reservado.»", ["más bien", "mejor dicho"], "Correcting: *más bien*.", { long: true, placeholder: "el reformulador", wrong: [funcion("es decir", "You're correcting *tímido*, not clarifying it: *más bien*.")] }),
    write("U68.L04.a09", CARD.esDecir, "*Completa* (aclaras, en un aviso): «Las inscripciones cierran el 15; ___, después de esa fecha no se reciben documentos.»", ["es decir", "dicho de otro modo", "en otras palabras"], "Clarifying in writing: *es decir*.", { long: true, placeholder: "el reformulador", wrong: [funcion("mejor dicho", "Nothing to correct: *es decir*.")], accepted: [{ answer: "o sea", feedback: "Right meaning. In a written notice, *es decir* sounds better.", tag: "o-sea-muletilla" }] }),
    write("U68.L04.a10", CARD.enPocasPalabras, "*Completa* (resumes): «Subió la renta, bajaron las ventas y se fue la cocinera. ___, el restaurante cerró.»", ["En pocas palabras", "En resumen", "Total que"], "Summing up: *en pocas palabras*.", { long: true, placeholder: "el reformulador", wrong: [funcion("Mejor dicho", "Nothing to correct: *en pocas palabras*.")] }),
    interpret("U68.L04.a11", G92, "*Lee la nota*. ¿Qué dos beneficios tienen los huertos?", GARDENS_BLOCK, ["(verdura|kilos|comida|food|vegetables|jitomate|produc)", "(calor|fresc|temperatura|heat|cool)"], "Producen verduras para las familias y reducen el calor en los departamentos de arriba.", "Vegetables for the families, and less heat on the top floors."),
    interpret("U68.L04.a12", G92, "¿Qué pide la asociación al ayuntamiento?", GARDENS_BLOCK, ["(techo|roof|revis|check)", "(agua|water|descuento|discount)"], "Un programa de revisión de techos y descuentos en el agua.", "*Un programa de revisión de techos y descuentos en el agua.*"),
    own(
      "U68.L04.a13",
      G92,
      "*Resume* la nota en 80–120 palabras, con tus palabras y sin tu opinión.",
      GARDENS_SUMMARY,
      `^${words(80)}(?!(\\S+\\s+){130})${distinctN(3, [`(huerto|sembr|azotea|techo)`, `(familia|vecin|jubilad)`, `(verdura|kilos|calor|fresc|temperatura)`, `(agua|peso|revis|descuento)`])}${CITES}(?=.*${at(REFORM)})${times(2, NOMINAL)}${NO_OPINION}${noCopyFrom(GARDENS)}${notCopy(GARDENS_SUMMARY)}${PARA}$`,
      "Rubric D, points checked now: 80–120 words, three key ideas, the source cited, a reformulator, two nominalisations, no opinion, no six words in a row from the note.",
      { long: true, scene: GARDENS_BLOCK },
    ),
    wrapup(
      "U68.L04.a14",
      ["Unit 68 check done: nouns from verbs, reformulators, and a summary in your own words.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 69, *Lo que importa es…*, and the C1.1 course check."],
    ),
  ],
};

export const UNIT_68: Unit = {
  id: "U68",
  slug: "u68",
  number: 68,
  level: "c1",
  course: "C1.1",
  title: "Decirlo con otras palabras",
  english: "Saying it another way",
  purpose:
    "Clarify, correct yourself and sum up (es decir, mejor dicho, en pocas palabras), switch to the nominal style of news and reports (el aumento, el cierre, la llegada), and summarise an article in your own words.",
  note: "The newspaper, the article, the study and the urban gardens are invented. O sea is the everyday choice in conversation. Speaking is practice.",
  lessons: [L01, L02, L03, L04],
};
