// Unit 65 — Palabras casi iguales (Course C1.1, C1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_C1.md §2, Unidad 65 (U65.L01–L05).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Near-synonyms (ver / mirar / observar / contemplar; decir / sostener /
// insinuar; pedir / rogar / exigir; molestarse / enojarse / indignarse),
// restricted collocations (cometer un error, tomar medidas, poner en duda,
// llevar a cabo…) and connotation (económico / barato, tradicional /
// anticuado). Each activity's concept is the catalogue sense it practises,
// so the words are linked to the lessons (Tarjeta 06). The restaurant, the
// newspaper and the theatre company are invented. *Codo* and *metiche* are
// colloquial Mexican words for recognition only.
import { bank, pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { notCopy, own, words, wrapup, write } from "./a1";
import { PARA, at } from "./a2";
import { distinctN } from "./b2";
import { COLLOCATIONS, NO_CALQUE, RUBRIC_NOTE_C1, avoids, interpret, keeps, stem } from "./c1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_65_CONTENT_KEY = "sobremesa-lesson-content-u65";

/** Catalogue senses practised in this unit. */
const CARD = {
  ver: "verbos-ver",
  mirar: "basico-verbos-comunes-1-mirar",
  observar: "extra-verbos-3-observar",
  contemplar: "avanzado-mas-verbos-avanzados-1-contemplar",
  fijarse: "avanzado-verbos-con-preposicion-fijarse-en",
  percibir: "avanzado-verbos-avanzados-2-percibir",
  afirmar: "extra-verbos-1-afirmar",
  sostener: "extra-verbos-4-sostener",
  insinuar: "avanzado-mas-verbos-avanzados-2-insinuar",
  rogar: "medio-mas-verbos-3-rogar",
  exigir: "medio-mas-verbos-2-exigir",
  reclamar: "avanzado-verbos-avanzados-2-reclamar",
  molestar: "medio-mas-verbos-2-molestar",
  enojarse: "medio-mas-verbos-2-enojarse",
  indignarse: "v-indignarse",
  cometer: "extra-verbos-1-cometer",
  plantear: "avanzado-verbos-avanzados-2-plantear",
  decision: "medio-expresiones-con-tener-hacer-y-dar-tomar-una-decision",
  medidas: "v-tomar-medidas",
  giro: "v-dar-un-giro",
  duda: "v-poner-en-duda",
  marcha: "v-poner-en-marcha",
  cabo: "v-llevar-a-cabo",
  rotundo: "v-fracaso-rotundo",
  grave: "medio-adjetivos-utiles-2-grave",
  profundo: "medio-adjetivos-utiles-2-profundo",
  barato: "basico-adjetivos-2-barato",
  economico: "v-economico",
  tradicional: "extra-adjetivos-2-tradicional",
  anticuado: "v-anticuado",
  terco: "medio-adjetivos-utiles-2-terco",
  prudente: "avanzado-adjetivos-avanzados-2-prudente",
  sencillo: "medio-adjetivos-utiles-1-sencillo",
  ambicioso: "v-ambicioso",
  tacano: "medio-adjetivos-utiles-1-tacano",
  metiche: "v-metiche",
};

// ---------------------------------------------------------------------------
// Feedback

const nuance = (answer: string, feedback: string) => ({ answer, feedback, tag: "matiz-intensidad" });
const register = (answer: string, feedback: string) => ({ answer, feedback, tag: "matiz-registro" });
const calque = (answer: string, feedback: string) => ({ answer, feedback, tag: "colocacion-calco" });
const wrongVerb = (answer: string, feedback: string) => ({ answer, feedback, tag: "colocacion-verbo" });

/** Plain *ver* and *decir*, which the precise description avoids. */
const NO_VER_DECIR = `${avoids("(ver|veo|ves|ve|vemos|ven|vi|viste|vio|vimos|vieron|ve[ií]a|ve[ií]an|visto)")}${avoids("(decir|digo|dice|dicen|dije|dijo|dijeron|dec[ií]a|dec[ií]an|dicho)")}`;

// ---------------------------------------------------------------------------
// U65.L01 — Mirar, ver, observar, contemplar

const L01_MODEL =
  "Desde mi ventana observé que el señor de la tienda abre antes de las siete. Me fijé en que siempre saluda a los niños que van a la escuela. Los domingos, mis vecinos contemplan el atardecer desde la azotea.";
const DIFF_MODEL =
  "Sostener es defender una idea con firmeza y claridad. Insinuar es dar a entender algo sin decirlo abiertamente.";

const L01: Lesson = {
  id: "U65.L01",
  slug: "u65-l01",
  title: "Mirar, ver, observar, contemplar",
  profile: "PE",
  minutes: "10–12",
  objective: "Choose the verb of seeing, saying or asking that matches the intention and the register.",
  version: "1",
  after: ["U64.L04"],
  activities: [
    {
      id: "U65.L01.a01",
      kind: "explain",
      step: 2,
      title: "Los sinónimos casi nunca son iguales",
      concepts: [CARD.ver, CARD.mirar, CARD.observar, CARD.contemplar, CARD.fijarse],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Vi a Toño en el mercado.", en: "ver: without intending to" },
            { es: "Mira esta foto.", en: "mirar: on purpose" },
            { es: "Los científicos observaron el fenómeno durante meses.", en: "observar: with attention and method" },
            { es: "Contemplamos el atardecer desde la azotea.", en: "contemplar: for a long time, with pleasure" },
            { es: "Me fijé en que nadie aplaudía.", en: "fijarse en: to notice a detail" },
          ],
        },
        { kind: "text", text: "En C1 la palabra exacta importa. Los sinónimos cambian **la intención**, **la intensidad** o **el registro**. Lo mismo pasa al decir y al pedir:" },
        {
          kind: "examples",
          items: [
            { es: "El autor sostiene que… / afirma que…", en: "he defends it openly" },
            { es: "El autor insinúa que…", en: "he hints at it without saying it" },
            { es: "Te lo pido. → Te lo ruego. → Te lo exijo.", en: "asking → begging → demanding" },
            { es: "Se molestó. → Se enojó. → Se indignó.", en: "annoyed → angry → outraged (at an injustice)" },
          ],
        },
        { kind: "note", text: "*Me fijé que* is very common in Mexico; the model in writing is *me fijé **en** que*." },
      ],
    },
    pick("U65.L01.a02", CARD.indignarse, "¿Cuál es la reacción **más fuerte**, con sentido de injusticia?", ["indignarse", "molestarse", "enojarse"], 0, "*Molestarse* < *enojarse* < *indignarse* (outrage at something unfair)."),
    pick("U65.L01.a03", CARD.observar, "«Los científicos ___ el comportamiento de las abejas durante tres años.»", ["observaron", "vieron", "miraron"], 0, "With attention and method: *observar*."),
    write("U65.L01.a04", CARD.contemplar, "*Completa* (mirar con calma y con placer, mucho rato): «Nos sentamos en la azotea a ___ el atardecer.»", ["contemplar"], "*Contemplar*: a long, pleased look.", {
      placeholder: "el verbo",
      wrong: [nuance("ver", "*Ver* is just seeing; for a long, pleased look, *contemplar*."), nuance("mirar", "*Mirar* is looking on purpose; for a long, pleased look, *contemplar*.")],
    }),
    write("U65.L01.a05", CARD.fijarse, "*Completa* (notar un detalle): «¿Te ___ en que nadie aplaudió al final?»", ["fijaste"], "*¿Te fijaste en que…?* Did you notice that…?", {
      placeholder: "el verbo",
      wrong: [nuance("viste", "*Ver* doesn't take *en*: here it's noticing a detail, *te fijaste en que*.")],
    }),
    write("U65.L01.a06", CARD.insinuar, "*Completa* (lo da a entender, pero no lo dice): «El columnista no acusa al alcalde directamente: solo lo ___.»", ["insinúa"], "*Insinuar*: to hint without saying it openly.", {
      placeholder: "el verbo",
      wrong: [nuance("afirma", "*Afirmar* is saying it openly; here he only hints: *insinúa*."), nuance("dice", "*Decir* is too general, and he doesn't say it openly: *insinúa*.")],
    }),
    write("U65.L01.a07", CARD.sostener, "*Completa* (defender una idea con firmeza): «La autora ___ que las calles deben ser para los peatones.»", ["sostiene", "afirma"], "*Sostiene* (or *afirma*): she defends it openly.", {
      placeholder: "el verbo",
      wrong: [nuance("insinúa", "She defends it openly, she doesn't just hint: *sostiene*.")],
    }),
    write("U65.L01.a08", CARD.exigir, "*Completa* (no es un favor, es una obligación): «No te lo pido por favor: te lo ___.»", ["exijo"], "*Exigir*: to demand.", {
      placeholder: "el verbo",
      wrong: [nuance("ruego", "*Rogar* is begging: the opposite intention. Here, *exijo*.")],
    }),
    write("U65.L01.a09", CARD.rogar, "*Completa* (pedir con mucha humildad, casi suplicando): «Doña Chayo le ___ al doctor que atendiera a su nieto esa misma noche.»", ["rogó", "suplicó"], "*Rogar*: to beg humbly.", {
      placeholder: "el verbo",
      wrong: [nuance("exigió", "*Exigir* is demanding; she begs humbly: *rogó*.")],
    }),
    write("U65.L01.a10", CARD.indignarse, "*Completa* (muy enojados, porque les parece injusto): «Los vecinos se ___ cuando supieron que iban a talar los árboles del parque.»", ["indignaron"], "*Indignarse*: outrage at an injustice.", {
      placeholder: "el verbo",
      wrong: [nuance("molestaron", "*Molestarse* is too weak for an injustice: *se indignaron*.")],
    }),
    write("U65.L01.a11", CARD.ver, "*Completa* (registro): en una conversación con un amigo sobre la tele de anoche, «¿___ el partido?»", ["Viste"], "Between friends about TV: *¿Viste el partido?*", {
      placeholder: "el verbo",
      wrong: [register("Contemplaste", "*Contemplar* is a long, pleased look, almost poetic: about TV with a friend, *¿Viste…?*"), register("Observaste", "*Observar* sounds scientific here: *¿Viste el partido?*")],
    }),
    own(
      "U65.L01.a12",
      CARD.insinuar,
      "*Explica* con tus palabras la diferencia entre *sostener* e *insinuar*.",
      DIFF_MODEL,
      `^${words(10)}(?=.*${at(stem("sost[eu]"))})(?=.*${at(stem("insin[uú]"))})(?=.*(abiertamente|directamente|claramente|con claridad|firme|firmeza|sin decir|no (lo )?dice|indirect|dar a entender|da a entender|sugier|defiend|afirm))${notCopy(DIFF_MODEL)}${PARA}$`,
      "What counts: both verbs, and the difference (openly and firmly / without saying it).",
      { long: true },
    ),
    own(
      "U65.L01.a13",
      CARD.observar,
      "*Describe* en tres oraciones algo que notaste en tu barrio, **sin usar** *ver* ni *decir*.",
      L01_MODEL,
      `^${words(18)}${distinctN(2, [`${at(stem("observ"))}`, `${at(stem("contempl"))}`, `${at(`(me|te|se|nos) ${stem("fij")}`)}`, `${at(stem("not[aeé]"))}`, `${at(stem("percib"))}`])}${NO_VER_DECIR}${notCopy(L01_MODEL)}${PARA}$`,
      "What counts: at least two different precise verbs (*observar, contemplar, fijarse en, notar, percibir*) and no *ver* or *decir*.",
      { long: true },
    ),
    wrapup(
      "U65.L01.a14",
      ["*Ver / mirar / observar / contemplar / fijarse en*: intention and attention.", "*Afirmar, sostener / insinuar*; *pedir / rogar / exigir*; *molestarse / enojarse / indignarse*."],
      ["Next: words that always go together (*cometer un error*)."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U65.L02 — Cometer un error, tomar una decisión

const DECISION_MODEL =
  "Hace cinco años tomé la decisión de mudarme a Puebla. Al principio cometí el error de rentar un departamento lejos del trabajo, pero después puse en marcha un plan: busqué uno cerca y llevé a cabo la mudanza en un fin de semana. Fue un cambio profundo en mi vida.";

const L02: Lesson = {
  id: "U65.L02",
  slug: "u65-l02",
  title: "Cometer un error, tomar una decisión",
  profile: "PE",
  minutes: "10–12",
  objective: "Use fixed verb + noun and adjective + noun pairs instead of English calques.",
  version: "1",
  after: ["U65.L01"],
  activities: [
    {
      id: "U65.L02.a01",
      kind: "explain",
      step: 2,
      title: "Palabras que van juntas",
      concepts: [CARD.cometer, CARD.decision, CARD.medidas, CARD.plantear, CARD.giro, CARD.duda, CARD.marcha, CARD.cabo, CARD.rotundo],
      blocks: [
        { kind: "text", text: "Algunas palabras tienen **pareja fija**. En inglés *make a mistake*; en español **cometer** un error. No hay regla: se aprenden juntas, como un bloque." },
        {
          kind: "examples",
          items: [
            { es: "cometer un error, un delito, una injusticia", en: "to make a mistake / commit a crime / an injustice" },
            { es: "tomar una decisión, tomar medidas", en: "to make a decision, to take measures" },
            { es: "plantear un problema, una pregunta, una duda", en: "to raise a problem, a question, a doubt" },
            { es: "dar un giro, dar un paso, dar la razón", en: "to take a turn, a step; to agree someone is right" },
            { es: "poner en duda, en marcha, en práctica", en: "to question, to launch, to put into practice" },
            { es: "llevar a cabo", en: "to carry out (formal)" },
            { es: "un fracaso rotundo, un éxito rotundo, un no rotundo", en: "a total flop, a resounding success, a flat no" },
            { es: "un error grave, un cambio profundo", en: "a serious mistake, a deep change" },
          ],
        },
        { kind: "note", text: "The usual calques: ✘ *hacer un error*, ✘ *hacer una decisión*, ✘ *hacer medidas*. *Tomar una foto* is fine." },
      ],
    },
    pick("U65.L02.a02", CARD.cometer, "¿Cuál suena natural?", ["Cometí un error.", "Hice un error."], 0, "*Cometer un error*.", { wrong: { 1: { feedback: "*Hacer un error* is a calque of *make a mistake*: *cometí un error*.", tag: "colocacion-calco" } } }),
    write("U65.L02.a03", CARD.plantear, "*Completa* (con ayuda: *cometer, plantear, tomar*): «En la junta, la directora ___ una pregunta difícil.»", ["planteó"], "*Plantear una pregunta*.", {
      activityType: "GU",
      placeholder: "el verbo",
      wrong: [calque("hizo", "*Hacer una pregunta* is fine in conversation, but to raise one in a meeting: *planteó*.")],
    }),
    write("U65.L02.a04", CARD.cometer, "*Completa*: «Cometí el ___ de no leer el contrato.»", ["error"], "*Cometer el error de* + infinitive.", { placeholder: "la palabra" }),
    write("U65.L02.a05", CARD.medidas, "*Completa*: «Ante tantos accidentes, la alcaldía ___ medidas.»", ["tomó"], "*Tomar medidas*.", {
      placeholder: "el verbo",
      wrong: [calque("hizo", "Measures are taken: *tomó medidas*.")],
    }),
    write("U65.L02.a06", CARD.giro, "*Completa*: «Con la llegada de la nueva directora, el proyecto ___ un giro.»", ["dio"], "*Dar un giro*.", {
      placeholder: "el verbo",
      wrong: [wrongVerb("hizo", "A project *da un giro*."), wrongVerb("tomó", "In Spanish the project *da* (gives) a turn: *dio un giro*.")],
    }),
    write("U65.L02.a07", CARD.duda, "*Completa*: «Nadie creyó las cifras: los periodistas las pusieron en ___.»", ["duda"], "*Poner en duda*.", { placeholder: "la palabra" }),
    write("U65.L02.a08", CARD.marcha, "*Completa*: «El ayuntamiento va a poner en ___ un plan de reciclaje.»", ["marcha"], "*Poner en marcha*.", { placeholder: "la palabra" }),
    write("U65.L02.a09", CARD.cabo, "*Completa*: «La encuesta se llevó a ___ en marzo.»", ["cabo"], "*Llevar a cabo*.", { placeholder: "la palabra" }),
    write("U65.L02.a10", CARD.rotundo, "*Completa*: «Nadie fue al estreno: fue un fracaso ___.»", ["rotundo", "total"], "*Un fracaso rotundo* (or *total*).", { placeholder: "el adjetivo" }),
    write("U65.L02.a11", CARD.grave, "*Completa* (serio, con consecuencias): «Firmar sin leer fue un error ___.»", ["grave"], "*Un error grave*.", {
      placeholder: "el adjetivo",
      wrong: [calque("serio", "*Un error serio* is understood, but the usual pair is *un error grave*."), calque("grande", "*Grande* is general: *un error grave*.")],
    }),
    write("U65.L02.a12", CARD.cometer, "*Corrige* el calco: «Hice un error en el informe.»", ["Cometí un error en el informe"], "*Cometí un error en el informe.*", {
      long: true,
      placeholder: "la oración corregida",
      wrong: [calque("Hice un error en el informe", "That's the calque: *cometí un error*.")],
    }),
    write("U65.L02.a13", CARD.decision, "*Corrige* el calco: «Tenemos que hacer una decisión hoy.»", ["Tenemos que tomar una decisión hoy"], "*Tomar una decisión.*", {
      long: true,
      placeholder: "la oración corregida",
      wrong: [calque("Tenemos que hacer una decisión hoy", "That's the calque: *tomar una decisión*.")],
    }),
    own(
      "U65.L02.a14",
      CARD.decision,
      "*Cuenta* una decisión importante de tu vida con al menos **tres** de estas parejas.",
      DECISION_MODEL,
      `^${words(30)}${distinctN(3, COLLOCATIONS.map((c) => at(c)))}${NO_CALQUE}${notCopy(DECISION_MODEL)}${PARA}$`,
      "What counts: three different collocations from the lesson, and no calque (*hacer un error / una decisión*).",
      { long: true },
    ),
    wrapup(
      "U65.L02.a15",
      ["*Cometer un error, tomar una decisión / medidas, plantear un problema, dar un giro, poner en duda / en marcha, llevar a cabo, un fracaso rotundo, un error grave*."],
      ["Next: words that say the same thing but judge it differently."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U65.L03 — Connotación

const REVIEW_A =
  "«La Cocina de Lupe» abrió hace un mes en la calle Hidalgo y ya tiene clientes fieles. Es un lugar sencillo y tradicional: seis mesas de madera, manteles de cuadros y una cocina a la vista. El menú del día cuesta noventa pesos e incluye sopa de fideo, guisado, arroz y agua de jamaica. Los precios son económicos y las porciones, generosas. Doña Lupe, la dueña, es firme con sus recetas: no ha cambiado el mole de su abuela ni para los turistas. El servicio es tranquilo; hay que tener paciencia a la hora de la comida, pero vale la pena. Un rincón prudente en un barrio que cambia demasiado rápido.";
const REVIEW_B =
  "«La Cocina de Lupe» abrió hace un mes en la calle Hidalgo. Es un lugar simplón y anticuado: seis mesas de madera, manteles de cuadros que parecen de otra época y una cocina a la vista, sin ninguna ambición. El menú del día cuesta noventa pesos e incluye sopa de fideo, guisado, arroz y agua de jamaica. Es barato, y se nota. Doña Lupe, la dueña, es terca: no ha cambiado el mole de su abuela ni para los turistas. El servicio es lento; a la hora de la comida se espera demasiado. Un restaurante miedoso, que prefiere no arriesgarse en un barrio que por fin se está moviendo.";
const REVIEW_A_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Reseña 1 · La Voz de Santa María", es: REVIEW_A }] };
const REVIEW_B_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Reseña 2 · La Voz de Santa María", es: REVIEW_B }] };
const BOTH: Block = { kind: "dialogue", lines: [...REVIEW_A_BLOCK.lines, ...REVIEW_B_BLOCK.lines] };
const POSITIVE_MODEL = "Es un lugar sencillo y clásico. El menú del día cuesta noventa pesos: es económico, y las porciones son generosas.";

const L03: Lesson = {
  id: "U65.L03",
  slug: "u65-l03",
  title: "Connotación",
  profile: "CO",
  minutes: "12–14",
  objective: "Notice the positive or negative judgement words carry, and work out the writer's position.",
  version: "1",
  after: ["U65.L02"],
  activities: [
    {
      id: "U65.L03.a01",
      kind: "explain",
      step: 2,
      title: "Los mismos datos, otra valoración",
      concepts: [CARD.economico, CARD.barato, CARD.tradicional, CARD.anticuado, CARD.terco, CARD.prudente, CARD.sencillo, CARD.ambicioso],
      blocks: [
        { kind: "text", text: "*Económico* y *barato* dicen casi lo mismo, pero **valoran distinto**. Quien escribe *terco* en lugar de *firme* no está de tu lado. Lee las palabras, no solo los datos." },
        {
          kind: "examples",
          items: [
            { es: "económico / barato", en: "affordable / cheap (and it shows)" },
            { es: "firme / terco", en: "firm / stubborn" },
            { es: "prudente / miedoso", en: "careful / timid" },
            { es: "tradicional / anticuado", en: "traditional / outdated" },
            { es: "sencillo / simplón", en: "simple / simplistic" },
            { es: "ahorrador / tacaño (codo, coloquial en México)", en: "thrifty / stingy" },
            { es: "curioso / metiche (coloquial en México)", en: "curious / nosy" },
          ],
        },
        { kind: "note", text: "*Codo* and *metiche* are everyday Mexican words, for recognising: they're mildly critical, so avoid them with people you don't know well." },
      ],
    },
    pick("U65.L03.a02", CARD.terco, "*Terco* es una palabra…", ["negativa", "positiva", "neutra"], 0, "*Terco*: stubborn, a criticism. The positive word is *firme*."),
    pick("U65.L03.a03", CARD.prudente, "*Prudente* es una palabra…", ["positiva", "negativa", "neutra"], 0, "*Prudente*: careful, a compliment. The negative word is *miedoso*."),
    pick("U65.L03.a04", CARD.metiche, "Tu vecina pregunta siempre a dónde vas. Una amiga dice: «Es bien metiche». ¿Qué opina?", ["Le molesta: la vecina se mete en lo que no le importa.", "La admira por curiosa."], 0, "*Metiche*: nosy (colloquial, Mexico)."),
    interpret("U65.L03.a05", CARD.sencillo, "*Lee las dos reseñas*. ¿Qué piensa del restaurante la autora de la primera?", REVIEW_A_BLOCK, ["(gust|recomien|buen|bien|positiv|like|recommend|good|vale la pena|worth)"], "Le gusta: lo recomienda como un lugar sencillo, tradicional y económico.", "*Clientes fieles, generosas, vale la pena*: she likes it.", { not: "(no le gust|no lo recomien|doesn.t like|dislike|not good)" }),
    interpret("U65.L03.a06", CARD.anticuado, "¿Y la autora de la segunda reseña?", REVIEW_B_BLOCK, ["(no le gust|no lo recomien|negativ|mal|critic|doesn.t like|dislike|negative|bad|aburrid|anticuad|simpl)"], "No le gusta: lo critica por anticuado, simplón y sin ambición.", "*Simplón, anticuado, barato, terca, miedoso*: she doesn't like it."),
    interpret("U65.L03.a07", CARD.economico, "¿Qué dato sobre el precio comparten las dos reseñas?", BOTH, ["(90|noventa|ninety)"], "El menú del día cuesta noventa pesos.", "Both: *El menú del día cuesta noventa pesos.* Only the judgement changes."),
    interpret("U65.L03.a08", CARD.terco, "Las dos dicen que doña Lupe no cambia el mole de su abuela. ¿Con qué palabra lo valora cada una?", BOTH, ["firme", "terc"], "La primera dice que es firme; la segunda, que es terca.", "*Firme* (positive) / *terca* (negative): same fact, opposite judgement."),
    interpret("U65.L03.a09", CARD.prudente, "En tu opinión, ¿cuál de las dos reseñas es más justa? ¿Por qué?", BOTH, ["(primera|segunda|first|second|1|2|ninguna|las dos|both|neither)", "(porque|ya que|because|since|dato|fact|palabra|word|valor|judg|exager|opini)"], "La primera, porque da los mismos datos sin exagerar; la segunda usa palabras negativas para todo.", "Any answer that picks one and gives a reason counts: what matters is noticing the words."),
    write("U65.L03.a10", CARD.tradicional, "*Reescribe* con una palabra positiva: «Es un lugar anticuado.»", ["Es un lugar tradicional", "Es un lugar clásico"], "*Tradicional* or *clásico*.", {
      placeholder: "la oración",
      wrong: [nuance("Es un lugar viejo", "*Viejo* is still negative here: *tradicional* or *clásico*.")],
    }),
    write("U65.L03.a11", CARD.economico, "*Reescribe* con una palabra positiva: «Es barato, y se nota.»", ["Es económico", "Es accesible"], "*Económico* (or *accesible*).", { placeholder: "la oración" }),
    own(
      "U65.L03.a12",
      CARD.economico,
      "*Reescribe* dos oraciones de la segunda reseña con palabras positivas, **sin cambiar los datos** (el precio, el menú, las mesas).",
      POSITIVE_MODEL,
      `^${words(12)}${keeps("(90|noventa)")}(?=.*${at(`(${stem("econ[oó]mic")}|${stem("sencill")}|${stem("tradicional")}|${stem("cl[aá]sic")}|${stem("acogedor")}|${stem("accesible")}|${stem("generos")})`)})${avoids(`(${stem("barat")}|${stem("anticuad")}|${stem("simpl[oó]n")}|simplona)`)}${notCopy(POSITIVE_MODEL)}${PARA}$`,
      "What counts: the price kept (noventa pesos), positive words (*económico, sencillo, tradicional…*) and none of the negative ones.",
      { long: true, scene: REVIEW_B_BLOCK },
    ),
    wrapup(
      "U65.L03.a13",
      ["Connotation: *económico / barato, firme / terco, tradicional / anticuado, prudente / miedoso*.", "Same facts, different judgement: read the words to find the writer's position."],
      ["Next: rewrite a text with precise words."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U65.L04 — Reescribir con precisión

const IVAN_EMAIL =
  "Licenciada Ortega: le escribo para decirle una cosa del proyecto de la ciclovía. El viernes 15 tuvimos un problema grande con el proveedor de las señales: hizo un error con las medidas y tenemos que hacer una decisión rápido. Yo digo que hagamos un plan nuevo y que hagamos la instalación en dos partes. Los vecinos dijeron cosas malas del retraso en la junta. También tenemos que ver el presupuesto, porque las señales nuevas cuestan 20 000 pesos más. Le digo esto para que lo sepa antes de la reunión del lunes. Saludos, Iván.";
const IVAN_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Correo de Iván a la licenciada Ortega", es: IVAN_EMAIL }] };
const REWRITE_MODEL =
  "Licenciada Ortega: le escribo para informarle de un problema del proyecto de la ciclovía. El viernes 15 surgió un problema grave con el proveedor de las señales: cometió un error en las medidas y debemos tomar una decisión pronto. Propongo que pongamos en marcha un plan nuevo y que llevemos a cabo la instalación en dos etapas. En la junta, los vecinos se quejaron del retraso. Además, conviene revisar el presupuesto, ya que las señales nuevas cuestan 20 000 pesos más. Se lo comento para que esté al tanto antes de la reunión del lunes. Saludos cordiales, Iván.";

const L04: Lesson = {
  id: "U65.L04",
  slug: "u65-l04",
  title: "Reescribir con precisión",
  profile: "ES",
  minutes: "14–16",
  objective: "Improve a text by replacing general words with precise ones, keeping its facts.",
  version: "1",
  after: ["U65.L03"],
  activities: [
    {
      id: "U65.L04.a01",
      kind: "explain",
      step: 2,
      title: "Una lista para revisar",
      concepts: [CARD.marcha, CARD.cabo, CARD.cometer],
      blocks: [
        { kind: "text", text: "Antes de enviar un texto importante, revísalo en tres pasadas: **1)** cambia *hacer, poner, decir, cosa, tener* por un verbo o un sustantivo exacto; **2)** revisa las parejas fijas (*cometer un error*, no *hacer*); **3)** cuida la valoración de las palabras." },
        {
          kind: "examples",
          items: [
            { es: "Hicimos una cosa para resolver el problema. → Pusimos en marcha un plan para resolver el problema." },
            { es: "Dijo que no. → Se negó rotundamente." },
            { es: "Tenemos que ver el presupuesto. → Conviene revisar el presupuesto." },
          ],
        },
        { kind: "note", text: RUBRIC_NOTE_C1 },
      ],
    },
    bank("U65.L04.a08", "extra-verbos-1-cometer", "Pareja fija: *Iván ___ un error en el pedido.*", ["hizo", "cometió", "puso"], 1, "Con *error*, la pareja fija es *cometer*: *cometió un error*."),
    own(
      "U65.L04.a02",
      CARD.marcha,
      "*Reescribe* sin *hacer* ni *cosa*: «Hicimos una cosa para resolver el problema.»",
      "Pusimos en marcha un plan para resolver el problema.",
      `^(?=.*(${stem("pus")} en marcha|${stem("llev")} a cabo|${stem("aplic")}|${stem("implement")}|${stem("dise[ñn]")}|${stem("propus")}|${stem("adopt")}|${stem("tom")} medidas))${avoids(`(${stem("hic")}|${stem("hac")}|${stem("hiz")}|cosa|cosas)`)}${PARA}$`,
      "What counts: a precise verb (*poner en marcha, llevar a cabo, aplicar…*) and no *hacer* or *cosa*.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U65.L04.a03",
      CARD.fijarse,
      "*Reescribe* sin *cosa*: «Hay que poner atención a esta cosa.»",
      "Hay que fijarse en este detalle.",
      `^(?=.*(${stem("fij")}|${stem("observ")}|${stem("not[aá]r")}|atenci[oó]n (a|en) (este|esta|ese|esa) (detalle|punto|aspecto|asunto|problema|tema|cuesti[oó]n|dato)))${avoids("(cosa|cosas)")}${PARA}$`,
      "What counts: a precise noun or verb (*fijarse en este detalle, este punto*) and no *cosa*.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U65.L04.a04",
      CARD.afirmar,
      "*Reescribe* sin *decir*, con un verbo más exacto: «Ella dijo que el informe tenía errores.»",
      "Ella señaló que el informe tenía errores.",
      `^(?=.*${at(`(${stem("señal")}|${stem("afirm")}|${stem("sostuv")}|${stem("sost")}|${stem("coment")}|${stem("advirt")}|${stem("reconoci")}|${stem("asegur")}|${stem("insinu")}|${stem("observ")}|${stem("indic")}|${stem("apunt")}|${stem("explic")})`)})(?=.*${stem("error")})${avoids("(dijo|dice|dijeron|dec[ií]a)")}${PARA}$`,
      "What counts: a precise verb of saying (*señalar, afirmar, advertir…*) instead of *dijo*, and the same fact.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U65.L04.a05",
      CARD.grave,
      "*Reescribe* sin *grande*: «Tuvimos un problema grande con el proveedor.»",
      "Surgió un problema grave con el proveedor.",
      `^(?=.*${at("(grave|serio|importante|considerable)")})(?=.*${stem("proveedor")})${avoids("grande")}${PARA}$`,
      "What counts: a precise adjective (*grave, serio*) and no *grande*.",
      { long: true, activityType: "TS", step: 5 },
    ),
    own(
      "U65.L04.a06",
      CARD.cabo,
      "*Reescribe* el correo de Iván a la licenciada Ortega con palabras precisas (120–250 palabras). Mantén **los datos**: el viernes 15, el proveedor, la instalación en dos partes, los 20 000 pesos, la reunión del lunes.",
      REWRITE_MODEL,
      `^${words(80)}(?!(\\S+\\s+){260})${keeps("(15|quince)", "proveedor", "(20 000|20,000|20000|20 mil|veinte mil)", "lunes", "(dos (partes|etapas|fases))")}${distinctN(3, COLLOCATIONS.map((c) => at(c)))}${NO_CALQUE}${avoids("(cosa|cosas)")}${avoids("(t[uú]|te|tus?)")}${notCopy(IVAN_EMAIL, REWRITE_MODEL)}${PARA}$`,
      "What counts (C1 rubric, points checked now): the five facts kept, at least three collocations from the unit, no calques, no *cosa*, and *usted* throughout. Whether it reads naturally is «pendiente de revisión».",
      { long: true, scene: IVAN_BLOCK, activityType: "OP" },
    ),
    wrapup(
      "U65.L04.a07",
      ["Three passes: general words → precise ones, collocations, judgement.", "The facts stay; the words change."],
      ["Next: the Unit 65 check, in a day or two."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U65.L05 — Comprobación de la Unidad 65

const THEATRE =
  "La compañía Teatro del Zaguán estrenó el jueves «La última función» en el Foro de la colonia Centro. La obra dura dos horas, tiene cuatro actores y la entrada cuesta ciento veinte pesos. La directora sostiene que el teatro debe ser para todos, y se nota: la escenografía es sencilla y los diálogos, claros. Algunos críticos la llaman anticuada; a mí me pareció clásica en el mejor sentido. El público se puso de pie al final. Un éxito rotundo que, ojalá, siga en cartelera hasta diciembre.";
const THEATRE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Reseña · La Voz de Santa María", es: THEATRE }] };
const NOTICE =
  "Vecinos: el comité hizo una cosa para el problema del agua. Vamos a hacer una junta el sábado 9 a las 10 en el salón. Ahí vamos a hacer una decisión sobre la cisterna nueva. Si alguien tiene una cosa que decir, que venga.";
const NOTICE_BLOCK: Block = { kind: "dialogue", lines: [{ who: "Aviso del comité de vecinos", es: NOTICE }] };
const NOTICE_MODEL =
  "Estimados vecinos: el comité puso en marcha un plan para resolver el problema del agua. Los invitamos a una junta el sábado 9 a las 10 en el salón, donde tomaremos una decisión sobre la cisterna nueva. Si alguien quiere plantear una duda o una propuesta, lo esperamos.";

const L05: Lesson = {
  id: "U65.L05",
  slug: "u65-l05",
  title: "Comprobación de la Unidad 65",
  profile: "CP",
  minutes: "12–14",
  objective: "Show, on your own and in new situations, that you choose precise words, collocations and judgement.",
  version: "1",
  after: ["U65.L04"],
  spacedDays: 1,
  activities: [
    {
      id: "U65.L05.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [{ kind: "text", text: "Sin ayudas. Primero, la palabra exacta; después, una reseña; al final, un aviso para reescribir. Nada se bloquea: si algo sale «Todavía no», vuelve en tus repasos." }],
    },
    write("U65.L05.a02", CARD.observar, "*Completa*: «Durante un mes, la investigadora ___ cómo usan el parque los niños.»", ["observó"], "*Observar*: with attention and method.", { placeholder: "el verbo", wrong: [nuance("vio", "With attention and method: *observó*."), nuance("miró", "With attention and method: *observó*.")] }),
    write("U65.L05.a03", CARD.insinuar, "*Completa*: «No lo acusó de mentir, pero lo ___ con una sonrisa.»", ["insinuó"], "*Insinuar*.", { placeholder: "el verbo", wrong: [nuance("afirmó", "She didn't say it openly: *insinuó*.")] }),
    write("U65.L05.a04", CARD.exigir, "*Completa*: «Los clientes ___ que les devolvieran su dinero.»", ["exigieron", "reclamaron"], "*Exigir* (or *reclamar*): they demand it.", { placeholder: "el verbo", wrong: [nuance("rogaron", "Customers demanding a refund don't beg: *exigieron*.")] }),
    write("U65.L05.a05", CARD.indignarse, "*Completa*: «La gente se ___ con la noticia: era una injusticia.»", ["indignó"], "*Indignarse*.", { placeholder: "el verbo", wrong: [nuance("molestó", "For an injustice, stronger: *se indignó*.")] }),
    write("U65.L05.a06", CARD.medidas, "*Completa*: «La escuela ___ medidas para la salida de los niños.»", ["tomó"], "*Tomar medidas*.", { placeholder: "el verbo", wrong: [calque("hizo", "*Tomó medidas*.")] }),
    write("U65.L05.a07", CARD.cabo, "*Completa*: «La obra se llevó a ___ en dos años.»", ["cabo"], "*Llevar a cabo*.", { placeholder: "la palabra" }),
    write("U65.L05.a08", CARD.plantear, "*Completa*: «El estudio ___ un problema que nadie había visto.»", ["planteó"], "*Plantear un problema*.", { placeholder: "el verbo" }),
    write("U65.L05.a09", CARD.duda, "*Completa*: «El abogado puso en ___ la versión del testigo.»", ["duda"], "*Poner en duda*.", { placeholder: "la palabra" }),
    interpret("U65.L05.a10", CARD.rotundo, "*Lee la reseña*. ¿Le gustó la obra a la autora? ¿Qué palabras lo muestran?", THEATRE_BLOCK, ["(si|yes|gust|like|recomien|positiv)", "(clasic|exito|rotundo|sencill|clar|mejor sentido|de pie|ojala)"], "Sí: dice que es clásica en el mejor sentido y un éxito rotundo.", "*Clásica en el mejor sentido, un éxito rotundo, ojalá siga*: she liked it."),
    interpret("U65.L05.a11", CARD.anticuado, "¿Qué palabra usan algunos críticos para la misma obra, y cómo la cambia la autora?", THEATRE_BLOCK, ["anticuad", "clasic"], "Algunos la llaman anticuada; la autora dice que es clásica.", "*Anticuada* (negative) → *clásica en el mejor sentido* (positive)."),
    own(
      "U65.L05.a12",
      CARD.marcha,
      "*Reescribe* el aviso del comité con palabras precisas y tono formal. Mantén los datos (sábado 9, a las 10, el salón, la cisterna).",
      NOTICE_MODEL,
      `^${words(30)}${keeps("(9|nueve)", "(10|diez)", "salon", "cisterna")}${distinctN(2, COLLOCATIONS.map((c) => at(c)))}${NO_CALQUE}${avoids("(cosa|cosas)")}${notCopy(NOTICE, NOTICE_MODEL)}${PARA}$`,
      "What counts: the four facts, at least two collocations (*poner en marcha, tomar una decisión…*), no calques and no *cosa*.",
      { long: true, scene: NOTICE_BLOCK, activityType: "OP" },
    ),
    wrapup(
      "U65.L05.a13",
      ["Unit 65 check done: precise verbs, collocations, connotation and a rewrite.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 66, *El subjuntivo que cambia el sentido*."],
    ),
  ],
};

export const UNIT_65: Unit = {
  id: "U65",
  slug: "u65",
  number: 65,
  level: "c1",
  course: "C1.1",
  title: "Palabras casi iguales",
  english: "Near-synonyms",
  purpose:
    "Choose the exact word: near-synonyms that change intention or strength (observar, contemplar, insinuar, exigir, indignarse), fixed pairs like cometer un error or tomar medidas, and the judgement words carry (económico or barato, firme or terco).",
  note: "The restaurant, the theatre company and the newspaper are invented. Codo and metiche are colloquial Mexican words, for recognising. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05],
};
