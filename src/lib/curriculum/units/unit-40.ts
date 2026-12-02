// Unit 40 — El lugar donde vivo (Course B1.2, B1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_B1.md §3, Unidad 40 (U40.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Describing and defining with relative clauses (G64: *que*, which never
// disappears as in English; *donde*, *con quien*, *lo que*), explaining a
// word you don't know (*es una cosa que sirve para…*), the many uses of
// *quedar, pasar, llevar* and *llevar* + time + gerund (G129). Mexican
// usage [V]: *quedar de* (also *quedar en*), *¡pásale!*, *tengo tres años
// viviendo aquí* (correct and accepted, like *llevo*), *la cuadra, la fonda,
// la comida corrida, la sazón*. B1 language (CB1-3); comprehension answers
// in Spanish or English (CB1-4); open writing checked by target elements,
// rubric pending (CB1-9). Coyoacán and San Cristóbal de las Casas are real;
// the fonda, the hostel, the hardware shop and the review app are made up.
import { pick } from "../build";
import type { Block, Lesson, Unit } from "../types";
import { W, journal, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { PARA, at, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_40_CONTENT_KEY = "sobremesa-lesson-content-u40";

const CARD = {
  esquina: "basico-lugares-esquina",
  cuadra: "basico-lugares-cuadra",
  atender: "medio-mas-verbos-1-atender",
  nacer: "basico-verbos-comunes-1-nacer",
  quedar: "basico-verbos-comunes-1-quedar",
  pasale: "local-palabras-casuales-pasale-pasele",
  herramienta: "herramientas-herramienta",
  recomendar: "medio-mas-verbos-3-recomendar",
  dosCuadras: "frases-donde-esta-esta-a-dos-cuadras",
};

// ---------------------------------------------------------------------------
// Pattern snippets and feedback

const DET = "(el|la|los|las|un|una|unos|unas|este|esta|estos|estas|ese|esa|esos|esas|mi|mis|tu|tus|su|sus|nuestr[oa]s?)";
/** A relative *que* after a noun: *la vecina que…, el pan que…, la calle en la que…* */
const REL_QUE = `${DET}( ${W}){1,2},? ((en|con|a|de|para|por) )?(el |la |los |las )?que`;
/** *Donde* (no accent) or *en el que* for places. */
const DONDE = "(donde|en (el|la|los|las) que)";
/** A preposition + *quien* or + article + *que* for people. */
const QUIEN = "(con|a|para|de|por) (quien(es)?|(el|la|los|las) que)";
const LO_QUE = "lo que";
/** Any relative. */
const REL = `(${REL_QUE}|${DONDE}|${QUIEN}|${LO_QUE})`;
/** A relative other than plain *que*. */
const REL_OTHER = `(${DONDE}|${QUIEN}|${LO_QUE})`;
/** A definition: *es una cosa que sirve para…, es un lugar donde…, es como…* */
const DEF = `(es (una|un) ${W}( ${W})? (que|donde|para|en (el|la) que|con (el|la) que|de)|sirve para|se usa para|es como|son como|es lo que|es algo que|es para|la usas|lo usas|se come|se pone)`;
/** *Quedar* for a location. */
const QUEDA = "(queda|quedan|me queda|nos queda) (a|en|cerca|lejos|junto|enfrente|frente|al lado|atr[aá]s|por|sobre|entre)";
/** *Llevar / tener* + time (+ gerund) [V]. */
const TIME = `((casi|como|m[aá]s de|unos|unas) )?(${W}|\\d+) (a[nñ]os?|meses|mes|semanas?|d[ií]as?|horas?|minutos?|rato|ratito)( y medio)?`;
const LLEVO = `(llevo|llevas|lleva|llevamos|llevan|tengo|tienes|tiene|tenemos|tienen) ${TIME} (${W}(ando|iendo|yendo)|de ${W}(ar|er|ir)|aqu[ií]|ac[aá]|en)`;
/** A plan to meet. */
const MEET = "(quedamos|quedemos|nos vemos|paso por ti|te paso a buscar|te late|vamos por|vamos a tomar|vamos a ir|¿quieres|quieres ir|te invito|tomamos)";
/** Advice or a recommendation. */
const RECOMMEND = "(te recomiendo|le recomiendo|les recomiendo|yo que t[uú]|deber[ií]as|vale la pena|no te pierdas|tienes que (ir|probar|pedir)|te aconsejo|pide|prueba|ve temprano|llega temprano|lleva)";
const REASON = "(porque|ya que|como|as[ií] que|por eso|entonces)";

const queOmitted = { feedback: "In Spanish the *que* never disappears: *el pan **que** compré*.", tag: "que-omitido" };
const loQue = (answer: string) => ({ answer, feedback: "For «what / the thing that», *lo que*: *Lo que más me gusta…*", tag: "lo-que" });
const llevarTiempo = (answer: string) => ({ answer, feedback: "«I've been …ing for…» is *llevo* (or *tengo*) + time + gerund: *llevo dos horas esperando*.", tag: "llevar-tiempo" });

// ---------------------------------------------------------------------------
// U40.L01

const BARRIO =
  "En mi cuadra hay una señora que vende tamales en las mañanas. El señor que atiende la papelería es muy chistoso. Hay un parque que tiene juegos para niños, una tienda que abre las veinticuatro horas y un café que siempre está lleno.";
const DIRECTIONS = "Bájate en la estación que está junto al mercado. Mi casa es la que tiene la puerta azul, enfrente de una tienda que se llama «La Esperanza». Toca el timbre que dice 4.";

const L01: Lesson = {
  id: "U40.L01",
  slug: "u40-l01",
  title: "La panadería que está en la esquina",
  profile: "GR",
  minutes: "8–10",
  objective: "Join two ideas with que to describe people, things and places.",
  version: "1",
  after: ["U39.L07"],
  activities: [
    {
      id: "U40.L01.a01",
      kind: "explain",
      step: 2,
      title: "Que une dos ideas",
      concepts: ["G64"],
      blocks: [
        { kind: "text", text: "*Que* une dos oraciones y evita repetir: *Tengo una vecina. La vecina hace tamales.* → *Tengo una vecina **que** hace tamales.* Sirve para personas y cosas." },
        { kind: "text", text: "**No se puede omitir** como en inglés: *the bread I bought* → *el pan **que** compré*. Con preposición: *la calle **en la que** vivo* (o *en que*)." },
        {
          kind: "examples",
          items: [
            { es: "El señor que atiende la panadería se llama Fermín.", en: "*atender* = to serve, to run (a shop)" },
            { es: "El pan que compré ayer está duro.", en: "the bread (that) I bought" },
            { es: "Es una colonia que tiene mucha vida.", en: "a lively neighbourhood" },
            { es: "La calle en la que vivo es muy tranquila.", en: "the street I live on" },
          ],
        },
        { kind: "note", text: "*La cuadra* = a block (Mexico) [V]. Para personas, después de un nombre, se usa *que*: *el señor que atiende* (no ~~*el señor quien atiende*~~)." },
        { kind: "note", text: "**In English:** *que* = who, which, that; English can drop «that», Spanish never drops *que*. The verb after *que* agrees with the noun: *las señoras que venden*." },
      ],
    },
    write("U40.L01.a02", "G64", "*Une* con *que*: «Tengo una vecina. La vecina hace tamales.»", ["Tengo una vecina que hace tamales"], "*Tengo una vecina que hace tamales.*", { activityType: "GU", long: true, placeholder: "una oración" }),
    write("U40.L01.a03", "G64", "*Completa*: «El pan ___ compré ayer está duro.»", ["que"], "*El pan que compré…*", { placeholder: "una palabra" }),
    write("U40.L01.a04", "G64", "*Escribe* en español: «the bread I bought»", ["el pan que compré"], "*El pan **que** compré.*", { placeholder: "en español", wrong: [{ answer: "el pan compré", ...queOmitted }, { answer: "el pan yo compré", ...queOmitted }] }),
    pick("U40.L01.a05", CARD.atender, "«El señor ___ atiende la panadería se llama Fermín.»", ["que", "quien"], 0, "After a noun, for people too: *que*.", {
      wrong: { 1: { feedback: "Right after the noun, *que*: *el señor que atiende*. *Quien* goes after a preposition (*con quien*).", tag: "quien-sin-preposicion" } },
    }),
    write("U40.L01.a06", "G64", "*Completa*: «Las señoras que ___ (vender) tamales llegan a las siete.»", ["venden"], "*Las señoras… venden*: the verb agrees with *las señoras*.", {
      placeholder: "el verbo",
      wrong: [{ answer: "vende", feedback: "The verb agrees with *las señoras*: *venden*.", tag: "relativo-concordancia" }],
    }),
    write("U40.L01.a07", "G64", "*Completa*: «La calle en ___ que vivo es muy tranquila.»", ["la"], "*La calle en la que vivo.*", { placeholder: "una palabra" }),
    own(
      "U40.L01.a08",
      CARD.cuadra,
      "*Describe* cuatro personas o lugares de tu barrio con *que*.",
      BARRIO,
      `^${times(4, REL_QUE)}${notCopy(BARRIO)}${PARA}$`,
      "What counts: four descriptions with *que* after a noun (*una señora que vende…, un parque que tiene…*).",
      { long: true },
    ),
    turn(
      "U40.L01.a09",
      CARD.esquina,
      "*Explícale* a Toño cómo llegar a tu casa, con tres *que*.",
      DIRECTIONS,
      `^${times(3, REL_QUE)}${notCopy(DIRECTIONS)}${PARA}$`,
      "What counts: three descriptions with *que* (*el edificio que tiene…, la tienda que está…*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Chat · Toño", es: "Oye, ¿cómo llego a tu casa el sábado? Nunca he ido." }] } },
    ),
    wrapup(
      "U40.L01.a10",
      ["*Que* joins two ideas, for people and things, and never disappears.", "The verb after *que* agrees with the noun."],
      ["Next: *donde, con quien, lo que*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U40.L02

const LIKES = "Lo que más me gusta de mi ciudad es la comida. Lo que menos me gusta es el tráfico. Lo que me molesta es el ruido en la noche. Lo que extraño cuando viajo son los tacos.";
const GREW_UP =
  "Crecí en Tlaquepaque, un pueblo donde todos se conocían. Mi abuela, con quien pasaba las tardes, me enseñó a cocinar. Lo que más extraño es el olor del pan en la mañana.";

const L02: Lesson = {
  id: "U40.L02",
  slug: "u40-l02",
  title: "Donde, quien, lo que",
  profile: "GR",
  minutes: "8–10",
  objective: "Use donde for places, a preposition + quien for people, and lo que for ideas.",
  version: "1",
  after: ["U40.L01"],
  activities: [
    {
      id: "U40.L02.a01",
      kind: "explain",
      step: 2,
      title: "Lugares, personas, ideas",
      concepts: ["G64"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Este es el café **donde** conocí a Hana.", en: "*donde* = *en el que*, for places; *conocer a alguien* = to meet" },
            { es: "Mi tía, **con quien** vivo, es enfermera.", en: "*con / a / para quien*: people, after a preposition" },
            { es: "**Lo que** necesito es un buen descanso.", en: "*lo que* = what, the thing that" },
            { es: "Haz lo que quieras.", en: "do whatever you like: a fixed phrase for now" },
          ],
        },
        { kind: "text", text: "Sin tilde: *donde, quien* (con tilde solo en preguntas: *¿Dónde? ¿Quién?*). Y ojo: *Lo que más me gusta…*, no ~~*Que más me gusta*~~. *No entiendo lo que dices* y *no entiendo qué dices* son correctas." },
        { kind: "note", text: "**In English:** *donde* = where; *con quien* = with whom; *lo que* = what (the thing that). No accent mark when they aren't questions." },
      ],
    },
    pick("U40.L02.a02", "G64", "«Este es el café ___ conocí a Hana.»", ["donde", "que"], 0, "A place: *donde* (or *en el que*).", { wrong: { 1: { feedback: "For a place, *donde* or *en el que*: *el café donde conocí a Hana*.", tag: "relativo-lugar" } } }),
    write("U40.L02.a03", "G64", "*Completa*: «Mi tía, con ___ vivo, es enfermera.»", ["quien"], "*Con quien* (or *con la que*).", { activityType: "GU", placeholder: "una palabra", accepted: [{ answer: "la que", feedback: "Correct too: *con la que vivo*." }] }),
    write("U40.L02.a04", "G64", "*Completa*: «___ más me gusta es el mercado.»", ["Lo que"], "*Lo que más me gusta…*", { activityType: "GU", placeholder: "una o dos palabras", wrong: [loQue("Que")] }),
    write("U40.L02.a05", CARD.nacer, "*Completa*: «El pueblo ___ nací es muy pequeño.»", ["donde", "en el que", "en que"], "*Donde* (no accent: it's not a question).", {
      placeholder: "el relativo",
      wrong: [{ answer: "dónde", feedback: "No accent mark: it's not a question. *El pueblo donde nací.*", tag: "donde-tilde" }],
    }),
    write("U40.L02.a06", "G64", "*Completa*: «No entiendo ___ dices.»", ["lo que", "qué"], "*Lo que dices* (or *qué dices*).", { placeholder: "una o dos palabras", wrong: [loQue("que")] }),
    write("U40.L02.a07", "G64", "*Completa*: «La amiga ___ viajé a Oaxaca se llama Pau.»", ["con quien", "con la que", "con la cual"], "*Con quien viajé.*", { placeholder: "dos palabras", wrong: [{ answer: "que", feedback: "You travel *with* her: *con quien* (or *con la que*).", tag: "relativo-preposicion" }] }),
    write("U40.L02.a08", "G64", "*Completa*: «Es una ciudad ___ tiene mucha historia.»", ["que"], "A thing, right after the noun: *que*.", { placeholder: "una palabra", wrong: [{ answer: "donde", feedback: "*Donde* is for «where something happens». Here the city *has* history: *que*.", tag: "relativo-lugar" }] }),
    own(
      "U40.L02.a09",
      "G64",
      "*Escribe* cuatro frases sobre tu ciudad: *Lo que más me gusta / menos me gusta / me molesta / extraño es…*",
      LIKES,
      `^${times(4, LO_QUE)}${notCopy(LIKES)}${PARA}$`,
      "What counts: four sentences with *lo que*.",
      { long: true },
    ),
    own(
      "U40.L02.a10",
      "G64",
      "*Escribe* un párrafo: el lugar donde creciste, una persona con quien pasabas tiempo y lo que extrañas.",
      GREW_UP,
      `^${words(25)}(?=.*${at(DONDE)})(?=.*${at(QUIEN)})(?=.*${at(LO_QUE)})${notCopy(GREW_UP)}${PARA}$`,
      "What counts: at least 25 words with *donde*, a preposition + *quien* and *lo que*.",
      { long: true },
    ),
    wrapup(
      "U40.L02.a11",
      ["*Donde* for places, *con / a / para quien* for people, *lo que* for ideas.", "No accent mark unless it's a question."],
      ["Next: explaining a word you don't know."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U40.L03

const TOOL = "Buenas. Busco una cosa que sirve para apretar tornillos. Es como una herramienta pequeña, con la punta en forma de cruz.";

const L03: Lesson = {
  id: "U40.L03",
  slug: "u40-l03",
  title: "Es una cosa que sirve para…",
  profile: "PE",
  minutes: "8–10",
  objective: "Explain a word you don't know with a definition or a paraphrase.",
  version: "1",
  after: ["U40.L02"],
  activities: [
    {
      id: "U40.L03.a01",
      kind: "explain",
      step: 2,
      title: "Cuando no sabes la palabra",
      concepts: ["G64"],
      blocks: [
        { kind: "text", text: "Cuando no sabes una palabra, **no te detengas: descríbela**. *Es una cosa que sirve para…, Es un lugar donde…, Es una persona que…, Es como un… pero…, Se usa para…, Es lo que usas cuando…*" },
        {
          kind: "examples",
          items: [
            { es: "Es una cosa que sirve para abrir latas.", en: "a tin opener" },
            { es: "Es un lugar donde arreglan zapatos.", en: "a shoe repair shop" },
            { es: "Es como una tortilla grande, pero de harina, que se usa mucho en el norte.", en: "a flour tortilla" },
          ],
        },
        { kind: "note", text: "**In English:** describe what it is, what it's for or where it is: *sirve para* (not ~~*sirve a*~~), *se usa para*, *es como…*. Don't drop in the English word without explaining it." },
      ],
    },
    pick("U40.L03.a02", "G64", "«Es una cosa que sirve para abrir latas.»", ["un abrelatas", "un sacacorchos"], 0, "*Un abrelatas*: *abre latas*."),
    pick("U40.L03.a03", "G64", "«Es un lugar donde arreglan zapatos.»", ["una reparadora de calzado", "una papelería"], 0, "*Una reparadora de calzado* (also *un zapatero*)."),
    own(
      "U40.L03.a04",
      "G64",
      "*Define* «la sombrilla» sin decir la palabra.",
      "Es una cosa que usas cuando llueve, para no mojarte.",
      `^(?!.*(sombrilla|paraguas|umbrella))(?=.*${at(DEF)})${words(5)}${PARA}$`,
      "What counts: a definition (*es una cosa que…, sirve para…, se usa para…*) without the word.",
      { activityType: "TS", long: true },
    ),
    own(
      "U40.L03.a05",
      "G64",
      "*Define* «la licuadora» sin decir la palabra.",
      "Es un aparato de la cocina que sirve para hacer jugos y salsas.",
      `^(?!.*(licuadora|blender))(?=.*${at(DEF)})${words(5)}${PARA}$`,
      "What counts: a definition without the word.",
      { activityType: "TS", long: true },
    ),
    own(
      "U40.L03.a06",
      "G64",
      "*Define* «la tortillería» sin decir la palabra.",
      "Es un lugar donde hacen y venden tortillas calientes, por kilo.",
      `^(?!.*(tortiller[ií]a))(?=.*${at(DEF)})${words(5)}${PARA}$`,
      "What counts: a definition (*es un lugar donde…*) without the word.",
      { activityType: "TS", long: true },
    ),
    own(
      "U40.L03.a07",
      "G64",
      "*Define* «el plomero» sin decir la palabra.",
      "Es una persona que arregla las tuberías y los baños cuando hay una fuga.",
      `^(?!.*(plomer|plumber))(?=.*${at(DEF)})${words(5)}${PARA}$`,
      "What counts: a definition (*es una persona que…*) without the word.",
      { activityType: "TS", long: true },
    ),
    turn(
      "U40.L03.a08",
      CARD.herramienta,
      "No sabes cómo se llama el desarmador. *Pídelo* describiéndolo.",
      TOOL,
      `^(?!.*(desarmador|destornillador|screwdriver))(?=.*${at(DEF)})${words(6)}${notCopy(TOOL)}${PARA}$`,
      "What counts: describe the tool (*una cosa que sirve para…, es como…*) without its name.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Ferretería «El Tornillo Feliz» · el dependiente", es: "Buenas tardes, ¿qué le damos?" }] } },
    ),
    wrapup(
      "U40.L03.a09",
      ["*Es una cosa que sirve para…, es un lugar donde…, es una persona que…, es como…*", "Don't stop: describe."],
      ["Next: *quedar, pasar, llevar*, and *llevo tres años aquí*."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U40.L04

const HOW_LONG = "Llevo dos años viviendo en esta colonia. Tengo seis meses estudiando español. Llevo diez años trabajando en la misma empresa.";
const NEIGHBOUR_REPLY = "¡Bienvenida! La farmacia queda a dos cuadras, junto a la tienda de la esquina. Yo llevo cinco años viviendo aquí. ¿Quedamos para un café el sábado?";

const L04: Lesson = {
  id: "U40.L04",
  slug: "u40-l04",
  title: "Queda cerca; llevo tres años aquí",
  profile: "PE",
  minutes: "9–11",
  objective: "Use quedar, pasar and llevar in their frequent senses, and say how long you've been doing something.",
  version: "1",
  after: ["U40.L03"],
  activities: [
    {
      id: "U40.L04.a01",
      kind: "explain",
      step: 2,
      title: "Un verbo, varios usos",
      concepts: ["G129"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "La farmacia **queda** a dos cuadras.", en: "*quedar*: where something is" },
            { es: "**Quedamos de** vernos a las ocho.", en: "*quedar de / en*: to arrange to (Mexico: *quedar de*) [V]" },
            { es: "El pantalón me **queda** chico.", en: "*quedar*: how clothes fit" },
            { es: "No **quedó** pan.", en: "*quedar*: to be left" },
            { es: "**Paso por** ti a las siete. · ¡**Pásale**!", en: "*pasar por*: to pick up; *¡pásale!*: come in (very Mexican) [V]" },
            { es: "**Llevo** pastel a la fiesta.", en: "*llevar*: to bring, to take" },
          ],
        },
        { kind: "text", text: "**Llevar + tiempo + gerundio** dice cuánto tiempo hace que algo continúa: *Llevo tres años viviendo aquí.* *Llevo dos horas esperando el camión.* En México también se dice mucho *Tengo tres años viviendo aquí* [V]; las dos son correctas. Y ya conoces otra forma: *Hace tres años que vivo aquí* (Unidad 23)." },
        { kind: "note", text: "**In English:** «I've been living here for three years» = *llevo tres años viviendo aquí*, never ~~*estoy viviendo aquí por tres años*~~. *Llevo tres años aquí* works too, without a gerund." },
      ],
    },
    pick("U40.L04.a02", CARD.dosCuadras, "«La farmacia queda a dos cuadras.» Quiere decir…", ["La farmacia está a dos cuadras.", "La farmacia se quedó cerrada."], 0, "*Quedar* + place = where it is.", {
      wrong: { 1: { feedback: "*Queda a dos cuadras* tells you where it is: it's two blocks away.", tag: "quedar-sentido" } },
    }),
    pick("U40.L04.a03", CARD.quedar, "«El pantalón me queda chico.» Quiere decir…", ["It's too small for me.", "I have a small pair left."], 0, "*Quedar* with clothes: how they fit.", {
      wrong: { 1: { feedback: "With clothes, *quedar* is how they fit: it's too small for me.", tag: "quedar-sentido" } },
    }),
    pick("U40.L04.a04", CARD.pasale, "Doña Chayo abre la puerta y te dice «¡Pásale!». Quiere decir…", ["Come in!", "It happened!"], 0, "*¡Pásale!* = come in (very Mexican; with *usted*: *¡pásele!*)."),
    write("U40.L04.a05", "G129", "*Completa*: «Llevo tres años ___ (vivir) aquí.»", ["viviendo"], "*Llevar* + time + gerund: *viviendo*.", {
      activityType: "GU",
      placeholder: "el verbo",
      accepted: [{ answer: "de vivir", feedback: "Heard in Mexico and accepted; the model is *llevo tres años viviendo aquí*.", tag: "llevar-de" }],
      wrong: [llevarTiempo("vivir")],
    }),
    write(
      "U40.L04.a06",
      "G129",
      "*Escribe* en español: «I've been waiting for the bus for two hours.»",
      ["Llevo dos horas esperando el camión", "Llevo dos horas esperando el autobús", "Tengo dos horas esperando el camión", "Tengo dos horas esperando el autobús", "Llevo dos horas esperando el camion"],
      "*Llevo (tengo) dos horas esperando el camión.*",
      { long: true, placeholder: "en español", wrong: [llevarTiempo("Estoy esperando el camión por dos horas"), llevarTiempo("He estado esperando el camión por dos horas")] },
    ),
    write("U40.L04.a07", "G129", "*Completa*: «Quedamos ___ vernos a las ocho en el metro.»", ["de", "en"], "*Quedar de* (Mexico) or *quedar en*.", { placeholder: "una palabra" }),
    write("U40.L04.a08", CARD.quedar, "*Completa*: «Ya no ___ pan; se acabó en la mañana.» (quedar)", ["quedó", "queda", "hay"], "*No quedó pan* = there was none left.", { placeholder: "el verbo" }),
    write("U40.L04.a09", "G129", "*Completa*: «Paso ___ ti a las siete.»", ["por"], "*Pasar por alguien* = to pick someone up.", { placeholder: "una palabra", wrong: [{ answer: "para", feedback: "*Pasar **por** alguien* = to pick someone up.", tag: "quedar-sentido" }] }),
    own(
      "U40.L04.a10",
      "G129",
      "*Contesta*: ¿Cuánto tiempo llevas…? Tres cosas de tu vida (tu casa, tu trabajo, el español…).",
      HOW_LONG,
      `^${times(3, LLEVO)}${notCopy(HOW_LONG)}${PARA}$`,
      "What counts: three answers with *llevo* (or *tengo*) + time (+ gerund).",
      { long: true },
    ),
    turn(
      "U40.L04.a11",
      CARD.quedar,
      "*Contesta* a tu vecina nueva: dónde queda la farmacia, cuánto tiempo llevas aquí, y propón un café.",
      NEIGHBOUR_REPLY,
      `^(?=.*${at(QUEDA)})(?=.*${at(LLEVO)})(?=.*${at(MEET)})${notCopy(NEIGHBOUR_REPLY)}${PARA}$`,
      "What counts: *queda* + where, *llevo / tengo* + time, and a plan to meet (*¿quedamos…?, ¿te late…?*).",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Chat del edificio · Mónica (depto. 2)", es: "¡Hola! Soy nueva en el edificio. ¿Dónde hay una farmacia por aquí? ¿Y tú cuánto tiempo llevas en la colonia?" }] } },
    ),
    wrapup(
      "U40.L04.a12",
      ["*Quedar*: where, arranging, how it fits, what's left. *Pasar por, ¡pásale!* *Llevar*: to bring.", "*Llevo (tengo) tres años viviendo aquí.*"],
      ["Next: reviews of a fonda in Coyoacán."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U40.L05

const REVIEWS: Block = {
  kind: "dialogue",
  lines: [
    { who: "App «Probadito» · Fonda Doña Lupe, Coyoacán · ★★★★☆ (212 reseñas)", es: "Comida corrida de lunes a sábado, de 1 a 5. $95: sopa, arroz, guisado, agua del día y postre." },
    { who: "Carmen R. · ★★★★★", es: "La sopa de fideo que hace doña Lupe es lo que más me gusta de Coyoacán. Tiene una sazón de abuela. Voy cada jueves, que es el día de chiles rellenos. Barato, rico y el ambiente es muy familiar." },
    { who: "Javier M. · ★★☆☆☆", es: "La comida está buena, no lo niego, pero esperé cuarenta minutos para una mesa y otros veinte para el guisado. Si tienes una hora para comer, mejor busca otro lugar. Eso sí: el agua de jamaica, excelente." },
    { who: "Ana y Pedro · ★★★☆☆", es: "Rica y abundante, pero no hay opciones vegetarianas, aparte del arroz. El lugar es pequeño y algo ruidoso. Ideal para ir con la familia un sábado, no tanto para una cita." },
    { who: "Respuesta de la dueña", es: "Gracias a todos por sus comentarios. Javier, tiene razón: los sábados se llena mucho. Ya contratamos a una persona más para atender las mesas. Ana y Pedro: desde la próxima semana vamos a tener un guisado sin carne cada día. ¡Los esperamos!" },
  ],
};
const WOULD_I_GO = "Sí iría, porque me encanta la comida casera y queda cerca de mi trabajo. Lo que haría es llegar temprano, a la una, para no esperar.";

const L05: Lesson = {
  id: "U40.L05",
  slug: "u40-l05",
  title: "Reseñas",
  profile: "CO",
  minutes: "10–12",
  objective: "Understand reviews of a place, and tell facts from opinions.",
  version: "1",
  after: ["U40.L04"],
  activities: [
    {
      id: "U40.L05.a01",
      kind: "explain",
      step: 1,
      title: "Leer reseñas",
      concepts: [],
      blocks: [
        { kind: "text", text: "Busca **qué recomienda** cada persona, **qué critica** y **para quién** es el lugar. No cuentes solo las estrellas: lee las razones." },
        { kind: "note", text: "Palabras [V]: *la fonda* (restaurante pequeño y familiar), *la comida corrida* (menú del día: sopa, arroz, guisado, agua y postre a un precio), *la sazón* (el sabor que alguien le da a la comida), *el guisado*, *el ambiente*, *la espera*, *recomendable*. La fonda y la app son inventadas." },
        { kind: "note", text: "**In English:** find what each review praises, what it criticises and who the place suits. A fact can be checked (*cuesta $95*); an opinion can't (*tiene sazón de abuela*). Answer in Spanish or English." },
      ],
    },
    pick("U40.L05.a02", "G64", "«La comida corrida cuesta 95 pesos.» ¿Es un hecho o una opinión?", ["Un hecho", "Una opinión"], 0, "It can be checked: a fact."),
    pick("U40.L05.a03", "G64", "«Tiene una sazón de abuela.» ¿Es un hecho o una opinión?", ["Una opinión", "Un hecho"], 0, "It's Carmen's taste: an opinion."),
    read("U40.L05.a04", "G64", "*Lee las reseñas y contesta*: ¿qué es lo que más le gusta a Carmen?", REVIEWS, ["(sopa|fideo|noodle|soup)"], "La sopa de fideo de doña Lupe.", "*La sopa de fideo que hace doña Lupe es lo que más me gusta.*"),
    read("U40.L05.a05", "G64", "*Contesta*: ¿por qué Javier solo pone dos estrellas?", REVIEWS, ["(esper|wait|tard|slow|lent|minut|time|tiempo)"], "Porque esperó mucho: cuarenta minutos para la mesa y veinte para la comida.", "*Esperé cuarenta minutos para una mesa y otros veinte para el guisado.*"),
    read("U40.L05.a06", "G64", "*¿Para quién* es buena esta fonda, según Ana y Pedro? ¿Para quién no?", REVIEWS, ["(famil)", "(cita|date|vegetarian|romantic|prisa|hurry|parejas?|couple)"], "Para ir con la familia; no tanto para una cita (ni para vegetarianos, por ahora).", "*Ideal para ir con la familia un sábado, no tanto para una cita.*"),
    read("U40.L05.a07", "G64", "*¿Para qué* responde la dueña?", REVIEWS, ["(agradec|thank|gracias|soluc|solve|fix|explic|mejor|improv|contrat|hire|carne|vegetarian|cambi|change|respond|answer)"], "Para dar las gracias y decir qué va a cambiar: una persona más y un guisado sin carne.", "*Ya contratamos a una persona más… vamos a tener un guisado sin carne cada día.*"),
    own(
      "U40.L05.a08",
      "G64",
      "¿Irías a la Fonda Doña Lupe? *Contesta* en tres o cuatro oraciones, con una razón.",
      WOULD_I_GO,
      `^${words(15)}(?=.*${at(REASON)})${notCopy(WOULD_I_GO)}${PARA}$`,
      "What counts: at least 15 words with a reason (*porque, como, así que…*).",
      { long: true },
    ),
    wrapup(
      "U40.L05.a09",
      ["You read what each review praised, criticised and who the place suits.", "You told facts from opinions."],
      ["Next: recommending your favourite place, and helping Hana choose."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U40.L06

const FAVOURITE =
  "Te recomiendo «La Tacita», un café que queda en la esquina de Madero y Tacuba, en el centro. Es un lugar pequeño donde siempre huele a pan recién hecho. Lo que más me gusta es el café de olla, que preparan con canela y piloncillo, como el de mi abuela. La dueña, con quien platico a veces, conoce a todos sus clientes por su nombre. Es perfecto para leer o trabajar un rato, porque hay mucha luz y casi no hay ruido en las mañanas. También es barato, así que puedes ir seguido, y los fines de semana tocan música en vivo en el patio de atrás. Eso sí, yo que tú, llegaría antes de las once, ya que después se llena de turistas.";
const HANA = (es: string): Block => ({ kind: "dialogue", lines: [{ who: "Platícame · Hana", es }] });
const ASK_HANA = "¿Qué tipo de comida te gusta? ¿Y cuántas personas van a ir?";
const RECOMMEND_HANA = "Te recomiendo un restaurante que queda a una cuadra del metro Coyoacán. Tienen un menú vegetariano que está riquísimo.";
const DEFINE = "Es un menú del día: por un precio te dan sopa, arroz, un guisado, agua y postre.";

const L06: Lesson = {
  id: "U40.L06",
  slug: "u40-l06",
  title: "Te recomiendo un lugar",
  profile: "ES",
  minutes: "12–14",
  objective: "Recommend a place with details, relative clauses and reasons.",
  version: "1",
  after: ["U40.L05"],
  activities: [
    {
      id: "U40.L06.a01",
      kind: "explain",
      step: 5,
      title: "Una recomendación",
      concepts: ["G64", "G129"],
      blocks: [
        { kind: "text", text: "**1)** Qué es y dónde queda. **2)** Lo que lo hace especial (con *que, donde, lo que*). **3)** Para quién es. **4)** Un consejo práctico (*yo que tú, iría temprano*)." },
        { kind: "text", text: "*Te recomiendo una fonda que queda a dos cuadras del metro. Lo que más me gusta es la sazón de la dueña, que cocina como mi abuela…*" },
        { kind: "note", text: "**In English:** what and where (*queda…*), what makes it special (relative clauses), who it suits, and a practical tip." },
      ],
    },
    write("U40.L06.a02", CARD.recomendar, "*Completa*: «Te recomiendo una fonda ___ queda a dos cuadras del metro.»", ["que"], "*Una fonda que queda…*", { activityType: "GU", placeholder: "una palabra" }),
    journal(
      "U40.L06.a03",
      CARD.recomendar,
      "*Escribe* «Mi lugar favorito» (120–160 palabras): qué es y dónde queda, lo que lo hace especial, para quién es y un consejo.",
      FAVOURITE,
      `^${words(120)}${times(3, REL)}(?=.*${at(REL_QUE)})(?=.*${at(REL_OTHER)})(?=.*${at(QUEDA)})${times(2, REASON)}(?=.*${at(RECOMMEND)})${notCopy(FAVOURITE)}${PARA}$`,
      "What counts: at least 120 words, three relatives of two kinds (*que* and *donde / con quien / lo que*), *queda*, two reasons and a tip. (Rubric pending.)",
    ),
    turn(
      "U40.L06.a04",
      CARD.recomendar,
      "Hana busca dónde celebrar su cumpleaños. *Hazle* dos preguntas sobre sus gustos antes de recomendar.",
      ASK_HANA,
      `^(?=(.*?\\?){2})${notCopy(ASK_HANA)}${PARA}$`,
      "What counts: two questions (*¿Qué te gusta…? ¿Cuántas personas…?*).",
      { long: true, scene: HANA("¡El viernes es mi cumpleaños! ¿Me recomiendas un lugar para comer con unas amigas?") },
    ),
    turn(
      "U40.L06.a05",
      CARD.recomendar,
      "*Recomiéndale* un lugar que le sirva, con un relativo y dónde queda.",
      RECOMMEND_HANA,
      `^(?=.*${at(REL)})(?=.*${at(QUEDA)})${notCopy(RECOMMEND_HANA)}${PARA}$`,
      "What counts: a recommendation with a relative (*un lugar que…, donde…*) and *queda* + where.",
      { long: true, scene: HANA("Soy vegetariana y no tengo coche, así que tiene que estar cerca del metro.") },
    ),
    turn(
      "U40.L06.a06",
      "G64",
      "Hana no conoce una palabra. *Explícasela*.",
      DEFINE,
      `^${words(8)}(?=.*${at(`(${DEF}|men[uú] del d[ií]a|te dan|incluye|trae)`)})${notCopy(DEFINE)}${PARA}$`,
      "What counts: a clear definition (*es un menú…, te dan…, es como…*).",
      { long: true, scene: HANA("Me dijeron que tienen «comida corrida». ¿Qué es eso?") },
    ),
    wrapup(
      "U40.L06.a07",
      ["You recommended your favourite place with relatives, *queda*, reasons and a tip.", "You asked Hana first, recommended a place that suits her and explained *comida corrida*.", "Try it out loud too: speaking is practice for now."],
      ["Your review is saved in your Journal. Next: the Unit 40 check."],
    ),
  ],
};

// ---------------------------------------------------------------------------
// U40.L07 — check

const HOSTEL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Hostal «Los Colibríes», San Cristóbal de las Casas · ★★★★☆", es: "Habitaciones privadas y compartidas, a tres cuadras del andador. Desayuno incluido." },
    { who: "Lena (Alemania) · ★★★★★", es: "Lo que más me gustó fue el patio, donde desayunábamos con vista a las montañas. Don Ernesto, quien atiende la recepción, nos recomendó un pueblo que no está en las guías. ¡Increíble!" },
    { who: "Rodrigo (Monterrey) · ★★★☆☆", es: "Buen lugar, pero en la noche hace muchísimo frío y las cobijas que nos dieron eran delgadas. Si vas en diciembre, lleva ropa caliente." },
    { who: "Majo (CDMX) · ★★★★☆", es: "Llevo cinco años viajando por Chiapas y este es el hostal donde mejor me han tratado. El único problema: el wifi queda solo en la recepción." },
  ],
};
const NEWCOMER: Block = { kind: "dialogue", lines: [{ who: "Chat · Iván", es: "¡Ya me mudé a tu colonia! No conozco nada. ¿Qué me recomiendas?" }] };
const CHECK_RECOMMEND =
  "¡Bienvenido! Te recomiendo el mercado que queda a dos cuadras de tu edificio. Lo que más me gusta son las quesadillas de doña Rosa, que hace con tortilla azul. También hay un parque donde puedes correr en las mañanas, porque es grande y tiene árboles. Yo que tú, iría al mercado el domingo, ya que hay más puestos.";

const L07: Lesson = {
  id: "U40.L07",
  slug: "u40-l07",
  title: "Comprobación de la Unidad 40",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, that you can describe with relatives, define a word, use quedar, pasar and llevar, and recommend a place.",
  version: "1",
  after: ["U40.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U40.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "Situaciones nuevas: reseñas de un hostal en San Cristóbal de las Casas, relativos, definiciones, *quedar, pasar, llevar* y una recomendación para Iván, que acaba de mudarse." },
        { kind: "note", text: "**In English:** this check gathers evidence; it doesn't lock anything. Whatever needs more practice comes back in your reviews." },
      ],
    },
    read("U40.L07.a02", "G64", "*Lee las reseñas y contesta*: ¿qué fue lo que más le gustó a Lena?", HOSTEL, ["(patio|courtyard|montan|mountain|desayun|breakfast)"], "El patio, donde desayunaban con vista a las montañas.", "*Lo que más me gustó fue el patio, donde desayunábamos…*"),
    read("U40.L07.a03", "G64", "*Contesta*: ¿quién es don Ernesto y qué hizo?", HOSTEL, ["(recep|front desk|atiende|works|trabaja)", "(recomend|recommend|pueblo|village|town)"], "Atiende la recepción; les recomendó un pueblo que no está en las guías.", "*Don Ernesto, quien atiende la recepción, nos recomendó un pueblo…*"),
    read("U40.L07.a04", "G129", "*Contesta*: ¿qué problema tuvo Rodrigo, y qué aconseja?", HOSTEL, ["(frio|cold|cobija|blanket)", "(ropa|clothes|caliente|warm|lleva|bring)"], "Hacía mucho frío y las cobijas eran delgadas; aconseja llevar ropa caliente.", "*Si vas en diciembre, lleva ropa caliente.*"),
    read("U40.L07.a05", "G129", "*Contesta*: ¿cuánto tiempo lleva Majo viajando por Chiapas, y cuál es el problema del hostal?", HOSTEL, ["(5|cinco|five)", "(wifi|internet|recep)"], "Cinco años; el wifi solo funciona en la recepción.", "*Llevo cinco años viajando… el wifi queda solo en la recepción.*"),
    write("U40.L07.a06", "G64", "*Completa*: «El libro ___ me prestaste está buenísimo.»", ["que"], "*El libro que…*: the *que* never disappears.", { placeholder: "una palabra" }),
    write("U40.L07.a07", "G64", "*Completa*: «___ necesito es dormir.»", ["Lo que"], "*Lo que necesito…*", { placeholder: "una o dos palabras", wrong: [loQue("Que")] }),
    write("U40.L07.a08", "G64", "*Completa*: «Es el restaurante ___ celebramos mi boda.»", ["donde", "en el que", "en que"], "A place: *donde*.", { placeholder: "el relativo", wrong: [{ answer: "que", feedback: "A place where something happened: *donde* (or *en el que*).", tag: "relativo-lugar" }, { answer: "dónde", feedback: "No accent mark: it's not a question.", tag: "donde-tilde" }] }),
    own(
      "U40.L07.a09",
      "G64",
      "*Define* «el cajero automático» sin decir la palabra.",
      "Es una máquina que está en la calle y sirve para sacar dinero con tu tarjeta.",
      `^(?!.*(cajero|atm))(?=.*${at(DEF)})${words(5)}${PARA}$`,
      "What counts: a definition without the word.",
      { activityType: "TS", long: true },
    ),
    own(
      "U40.L07.a10",
      "G64",
      "*Define* «la papelería» sin decir la palabra.",
      "Es una tienda donde venden cuadernos, plumas y cosas para la escuela.",
      `^(?!.*(papeler|stationer))(?=.*${at(DEF)})${words(5)}${PARA}$`,
      "What counts: a definition (*es una tienda donde…*) without the word.",
      { activityType: "TS", long: true },
    ),
    write("U40.L07.a11", CARD.quedar, "*Completa*: «¿Dónde ___ el mercado? —A la vuelta.» (quedar)", ["queda"], "*¿Dónde queda…?* = where is it?", { placeholder: "el verbo", wrong: [{ answer: "quedó", feedback: "For where something is: *queda* (present).", tag: "quedar-sentido" }] }),
    write("U40.L07.a12", "G129", "*Completa*: «Llevamos una hora ___ (buscar) estacionamiento.»", ["buscando"], "*Llevar* + time + gerund.", { placeholder: "el verbo", wrong: [llevarTiempo("buscar")] }),
    write("U40.L07.a13", "G129", "*Completa*: «Te ___ (pasar, yo) a buscar a las ocho.»", ["paso"], "*Te paso a buscar* = I'll pick you up.", { placeholder: "el verbo" }),
    turn(
      "U40.L07.a14",
      CARD.recomendar,
      "*Recomiéndale* a Iván un lugar de tu colonia (60–100 palabras): con relativos, *queda*, una razón y un consejo.",
      CHECK_RECOMMEND,
      `^${words(45)}${times(2, REL)}(?=.*${at(QUEDA)})(?=.*${at(REASON)})(?=.*${at(RECOMMEND)})${notCopy(CHECK_RECOMMEND)}${PARA}$`,
      "What counts: two relatives, *queda* + where, a reason and a tip.",
      { long: true, scene: NEWCOMER },
    ),
    wrapup(
      "U40.L07.a15",
      ["Unit 40 check done: relatives, definitions, *quedar, pasar, llevar*, and a recommendation.", "Anything to reinforce comes back in your reviews."],
      ["Next: Unit 41, *Trabajo y estudios*."],
    ),
  ],
};

export const UNIT_40: Unit = {
  id: "U40",
  slug: "u40",
  number: 40,
  level: "b1",
  course: "B1.2",
  title: "El lugar donde vivo",
  english: "The place where I live",
  purpose:
    "Describing and defining with que, donde, con quien and lo que; explaining a word you don't know; quedar, pasar and llevar in their everyday senses, and llevo tres años viviendo aquí. Then reviews of a fonda and recommending your favourite place.",
  note: "Mexican usage is taught and accepted: quedar de, ¡pásale!, tengo tres años viviendo aquí, la cuadra, la fonda, la comida corrida, la sazón. Coyoacán and San Cristóbal are real; the fonda, the hostel, the shop and the app are made up. Speaking is practice.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
