// Unit 12 — Construcción guiada de frases y oraciones (Course A1.1, A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §4, Unidad 12 (U12.L01–L13).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Independent production starts here: own sentences about the learner's
// life or about new situations, checked by patterns. Each pattern rejects
// the forms the curriculum lists as errors (they are `wrong` entries with
// their tag), and in L12 it rejects copying the model text. Gustar is taught
// rule first (L06). Times accept both *menos cuarto* and the Mexican
// *un cuarto para* [V]. Socially loaded words for people (güero, moreno,
// chaparro, gordito) are for recognition only. The first text (L12) is
// kept in the Journal; until the tutor exists it counts through what rules can check.
import { aloud, bank, check, fromGuide, meaning, pick } from "../build";
import type { Lesson, TypeActivity, Unit } from "../types";
import { INF, NUMBER, TEXT, W, WORDS, YO, ac, agree, build, form, irregular, marked, own, serEstar, subjectVerb, tuUsted, turn, words, wrapup, write } from "./a1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_12_CONTENT_KEY = "sobremesa-lesson-content-u12";

const CARD = {
  hora: "tiempo-hora",
  queHoraEs: "tiempo-que-hora-es",
  aQueHora: "basico-palabras-para-preguntar-a-que-hora",
  mediodia: "basico-tiempo-y-calendario-mediodia",
  clase: "basico-escuela-clase",
  desayunar: "basico-verbos-comunes-3-desayunar",
  llegar: "basico-verbos-comunes-1-llegar",
  regresar: "basico-verbos-comunes-1-regresar",
  cenar: "basico-verbos-comunes-3-cenar",
  manejar: "verbos-manejar",
  desayuno: "comida-desayuno",
  comida: "comida-comida",
  cena: "comida-cena",
  trabajo: "ciudad-trabajo",
  companero: "basico-familia-y-personas-companero",
  todosLosDias: "medio-tiempo-y-frecuencia-todos-los-dias",
  normalmente: "medio-adverbios-normalmente",
  despues: "basico-tiempo-y-calendario-despues",
  camion: "viaje-camion",
  necesitar: "verbos-accion-necesitar",
  descansar: "basico-verbos-comunes-3-descansar",
  algo: "basico-pronombres-algo",
  boleto: "basico-transporte-y-direcciones-boleto",
  gustar: "verbos-gustar",
  encantar: "basico-verbos-comunes-2-encantar",
  preferir: "v-preferir",
  tampoco: "palabras-tampoco",
  finDeSemana: "basico-tiempo-y-calendario-fin-de-semana",
  playa: "naturaleza-playa",
  salir: "verbos-salir",
  aprender: "basico-verbos-comunes-2-aprender",
  ayudar: "basico-verbos-comunes-3-ayudar",
  viajar: "verbos-accion-viajar",
  puedoPasar: "frases-puedo-puedes-puedo-pasar",
  simpatico: "basico-adjetivos-1-simpatico",
  amable: "basico-adjetivos-1-amable",
  divertido: "basico-adjetivos-1-divertido",
  inteligente: "basico-adjetivos-1-inteligente",
  delgado: "basico-adjetivos-1-delgado",
  trabajador: "medio-adjetivos-utiles-1-trabajador",
  serio: "medio-adjetivos-utiles-1-serio",
  timido: "medio-adjetivos-utiles-1-timido",
  pelo: "cuerpo-pelo",
  lentes: "basico-ropa-lentes",
  saludos: "trabajo-correos-electronicos-saludos",
} as const;

export const UNIT_12_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** Rejects a sentence the learner has seen (Tarjeta 05 §11.8: copying a model is not evidence). */
const notCopy = (...seen: string[]) => `(?!(${seen.map((s) => ac(esc(s.replace(/[.!]+$/, "")))).join("|")})$)`;
const copied = (answer: string, feedback = "That's the example. *Escribe* one about you: a detail of your own.") => ({ answer, feedback, tag: "copia-modelo" });

/** Question words with their marks (F40). */
const Q = "(qué|dónde|de dónde|cuántos|cuántas|cuánto|cómo|con quién|a qué hora|cuándo|por qué|quién|a qué)";
const BARE_Q = "¿?(que|donde|de donde|cuantos|cuantas|cuanto|como|con quien|a que hora|cuando|por que|quien|a que) ";
const HOUR = "(la una|las (dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce)|la 1|las \\d{1,2})";
/** a las ocho, a la una y media, a las 7:30, a las seis de la tarde, al mediodía. */
const AT_TIME = `(a ${HOUR}(:\\d\\d| y (cuarto|media|${W}))?( de la (${ac("mañana")}|tarde|noche))?|al ${ac("mediodía")})`;

/** A question where the question word's accent mark counts (F40). */
function ask(id: string, concept: string, prompt: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, concept, prompt, answers, explanation, { placeholder: "¿…?", ...extra, wrong: [...marked(answers), ...(extra.wrong ?? [])] });
}

/** A clock time in words (TS); listening version: the time said aloud. */
function clock(id: string, figure: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return write(id, "G25", "*¿Qué hora es?* *Escribe* the time in words, as a sentence.", answers, explanation, {
    cue: figure,
    placeholder: "Es la… / Son las…",
    listen: { text: answers[0], prompt: "*Escucha* the time. *Escribe* it in words, as a sentence.", note: `«${answers[0]}», said as an answer to «¿Qué hora es?».` },
    ...extra,
  });
}

const esSon = (feedback: string) => ({ feedback, tag: "hora-es-son" });
const para = (feedback: string) => ({ feedback, tag: "hora-para" });
const gustarAgree = (feedback: string) => ({ feedback, tag: "gustar-concordancia" });
const gustarWho = (feedback: string) => ({ feedback, tag: "gustar-persona" });
const tenerQue = (feedback: string) => ({ feedback, tag: "tener-que-sin-que" });
const irA = (feedback: string) => ({ feedback, tag: "ir-a-sin-a" });
const infinitive = (feedback: string) => ({ feedback, tag: "infinitivo" });
const serTener = (feedback: string) => ({ feedback, tag: "ser-tener" });
const noPlace = (feedback: string) => ({ feedback, tag: "no-posicion" });
const tambienTampoco = (feedback: string) => ({ feedback, tag: "tambien-tampoco" });
const questionOrder = (feedback: string) => ({ feedback, tag: "orden-pregunta" });

// ---------------------------------------------------------------------------
// U12.L01

const L01: Lesson = {
  id: "U12.L01",
  slug: "u12-l01",
  title: "Del sustantivo a la oración",
  profile: "GR",
  minutes: "8–10",
  objective: "Grow a noun step by step into a full sentence, keeping the article, the describing word and the verb in agreement at every step.",
  version: "1",
  after: ["U11.L13"],
  activities: [
    {
      id: "U12.L01.a01",
      kind: "explain",
      step: 1,
      title: "A sentence grows in steps",
      concepts: ["G116", "G04"],
      blocks: [
        {
          kind: "text",
          text: "Start with a thing, describe it, put it in a sentence, then change who has it or where it is. At every step, check two things: the describing word matches the thing (*roja, rojos*), and the verb matches who does it (*tengo, tiene*).",
        },
        {
          kind: "examples",
          items: [
            { es: "un carro", en: "a car" },
            { es: "un carro rojo", en: "the describing word goes after" },
            { es: "Tengo un carro rojo.", en: "now it's a sentence" },
            { es: "Mi hermano tiene un carro rojo.", en: "new person → new verb form" },
            { es: "Mis hermanos tienen dos carros rojos.", en: "plural: everything changes" },
          ],
        },
        { kind: "text", text: "The describing word can also come after *es*: *El carro de mi hermano es rojo.* And with *hay*, use *un, una* or a number, never *el* or *la*: *Hay un perro negro en el parque.*" },
        { kind: "note", text: "From this unit on, the sentences you write are your own. Writing back an example you've just seen doesn't count: use a detail from your life." },
      ],
    },
    check("U12.L01.a02", "G04", "*Mis hermanos tienen dos carros ___.*", ["rojos", "rojo"], 0, "Two cars: *carros rojos*.", { wrong: { 1: agree("Two cars → *rojos*.") } }),
    check("U12.L01.a03", "G116", "*Mi hermano ___ un carro rojo.*", ["tiene", "tengo"], 0, "One person, not *yo*: *tiene*.", { wrong: { 1: subjectVerb("*Mi hermano* → *tiene*. *Tengo* is for *yo*.") } }),
    build("U12.L01.a04", "G116", "Build the sentence.", ["Mis abuelos", "viven", "en una casa grande", "cerca del centro."], "*Mis abuelos viven en una casa grande cerca del centro.*"),
    write("U12.L01.a05", "G04", "Make it plural: *una casa grande*", ["unas casas grandes", "dos casas grandes"], "*unas casas grandes*: article, noun and describing word all change.", {
      wrong: [{ answer: "unas casas grande", ...agree("Several houses → *grandes*.") }],
      placeholder: "unas…",
    }),
    write("U12.L01.a06", "G04", "Make it plural: *el perro negro*", ["los perros negros"], "*los perros negros*.", {
      wrong: [{ answer: "los perros negro", ...agree("Several dogs → *negros*.") }],
      placeholder: "los…",
    }),
    write("U12.L01.a07", "G116", "Change who has it: *Tengo un carro rojo.* → *Mi hermano…*", ["Mi hermano tiene un carro rojo."], "*Mi hermano tiene un carro rojo.*", {
      wrong: [{ answer: "Mi hermano tengo un carro rojo.", ...subjectVerb("New person, new verb: *tiene*.") }],
      placeholder: "Mi hermano…",
    }),
    write("U12.L01.a08", "G04", "“My brothers have two red cars.”", ["Mis hermanos tienen dos carros rojos."], "*Mis hermanos tienen dos carros rojos.*", {
      wrong: [
        { answer: "Mis hermanos tienen dos carros rojo.", ...agree("Two cars → *rojos*.") },
        { answer: "Mis hermanos tienen dos rojos carros.", feedback: "The colour goes after the noun: *dos carros rojos*.", tag: "posicion-adjetivo" },
      ],
      placeholder: "Mis hermanos…",
    }),
    write("U12.L01.a09", "G20", "“There's a black dog in the park.”", ["Hay un perro negro en el parque."], "*Hay un perro negro en el parque.*", {
      wrong: [{ answer: "Hay el perro negro en el parque.", feedback: "After *hay*: *un, una* or a number. *Hay un perro negro…*", tag: "hay-esta" }],
      placeholder: "Hay…",
    }),
    write("U12.L01.a10", "G116", "Say the car is red, with *es*: *El carro de mi hermano…*", ["El carro de mi hermano es rojo."], "*El carro de mi hermano es rojo.*", { placeholder: "El carro de mi hermano…" }),
    own("U12.L01.a11", "G04", "Something you have, with a describing word: *Tengo…* (or *No tengo…*)", "Tengo una bicicleta azul.", `^(yo )?(no )?tengo (un|una|unos|unas|${NUMBER}|muchos|muchas|${W}) ${W}( ${W}){1,4}$`, "A thing + a describing word that matches it: *una bicicleta azul, dos gatos negros*.", {
      placeholder: "Tengo…",
    }),
    own("U12.L01.a12", "G116", "Make it longer with two new details (where, with whom, when…): *Ana trabaja.*", "Ana trabaja en una farmacia cerca de mi casa.", `^ana (no )?trabaja( ${W}){2,}$`, "*Ana trabaja* + where, with whom or when: *Ana trabaja en una farmacia cerca de mi casa.*", {
      wrong: [{ answer: "Ana trabajo en una farmacia.", ...subjectVerb("*Ana* → *trabaja*.") }],
      placeholder: "Ana trabaja…",
    }),
    own(
      "U12.L01.a13",
      "G04",
      "A photo on your phone: your pet (or a friend's) somewhere in the house. *Escribe* the caption: *Mi gato… / Mi perra…*, a describing word, and where it is.",
      "Mi gato negro está en la silla de la cocina.",
      `^mi (gat|perr)[oa] ${W}( ${W})? (est[aá]) (en|sobre|debajo de|al lado de|cerca de|enfrente de)( ${W})+$`,
      "*Mi gato negro está en la silla de la cocina.* With *está* for where.",
      {
        wrong: [{ answer: "Mi gato negro es en la silla.", ...serEstar("Where something is: *está*.") }],
        placeholder: "Mi gato…",
      },
    ),
    own("U12.L01.a14", "G20", "Your neighbourhood: *En mi colonia hay…* + a place + a describing word.", "En mi colonia hay un mercado grande.", `^en mi colonia (no )?hay (un|una|unos|unas|muchos|muchas|${NUMBER}) ${W}( ${W}){1,5}$`, "*hay* + *un, una* or a number + the place + a describing word.", {
      wrong: [{ answer: "En mi colonia hay el mercado grande.", feedback: "After *hay*: *un* or *una*. *Hay un mercado grande.*", tag: "hay-esta" }],
      placeholder: "En mi colonia hay…",
    }),
    wrapup("U12.L01.a15", ["Grow a sentence: thing → describing word → verb → new person or place.", "At every step: the describing word matches the thing; the verb matches who does it."], ["Next: describing a person."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L02

/** Ser for the body or tener for character: the two swaps the curriculum lists. */
const SER_TENER_OK = "(?!.*(^| )(es|son) (el |los )?(pelo|ojos))(?!.*(^| )tienen? (muy |un poco )?(alt|baj|delgad|joven|simp))";
const ADJ = `(muy |un poco )?${W}`;
const NOT_UN_POCO_NICE = "(?!.*un poco (simp|amable|divert|intelig|trabajad|buen))";

const L02: Lesson = {
  id: "U12.L02",
  slug: "u12-l02",
  title: "¿Cómo es? Describir a una persona",
  profile: "PE+GR",
  minutes: "9–11",
  objective: "Describe what someone looks like and what they're like with ser, tener and usar, make it stronger or softer with muy and un poco, and choose words that are kind to use about others.",
  version: "1",
  after: ["U12.L01"],
  activities: [
    {
      id: "U12.L02.a01",
      kind: "explain",
      step: 1,
      title: "Ser, tener, usar",
      concepts: ["G06", "G09", "G27", CARD.pelo, CARD.lentes],
      blocks: [
        { kind: "text", text: "Use *ser* for what someone is like: *Es alta. Es simpático.* Use *tener* for features: *Tiene el pelo negro. Tiene los ojos verdes.* Spanish says *the* hair, not *his* hair, because *tiene* already shows whose. For glasses: *usa lentes*." },
        {
          kind: "examples",
          items: [
            { es: "Mi hermana es alta y delgada.", en: "what she's like: ser" },
            { es: "Tiene el pelo largo y usa lentes.", en: "features: tener; glasses: usar" },
            { es: "Es muy simpática, pero un poco seria.", en: "muy makes it stronger, un poco softer" },
            { es: "Mi abuelo es bajo y tiene el pelo blanco." },
          ],
        },
        {
          kind: "text",
          text: "Hair: *negro, castaño, rubio, blanco; corto, largo, lacio, chino* (curly, in Mexico). Eyes: *cafés* (in Mexico; *marrones* elsewhere), *verdes, azules, negros*. Character: *simpático, amable, trabajador, serio, divertido, tímido, inteligente*. *Un poco* softens something less positive (*un poco serio*); *un poco simpático* sounds odd.",
        },
        {
          kind: "note",
          text: "In Mexico you'll hear *güero, güera* (light hair or skin), *moreno, morena* (dark hair or skin), *chaparro* (short) and *gordito* every day, sometimes as nicknames. They're about skin colour and bodies, so they can be sensitive: learn to recognise them, and describe people you don't know well with neutral words (*alto, bajo, joven, mayor, delgado*). *Mayor* is the polite word for an older person.",
        },
      ],
    },
    check("U12.L02.a02", "G06", "*¿Cómo es tu hermana?* — *___ alta.*", ["Es", "Tiene", "Está"], 0, "What she's like: *Es alta.*", {
      wrong: { 1: serTener("Height is what she's like: *es*."), 2: serEstar("*¿Cómo es?* asks what she's like: *Es alta.*") },
    }),
    check("U12.L02.a03", "G09", "*Mi papá ___ el pelo blanco.*", ["tiene", "es"], 0, "Features: *tiene el pelo blanco*.", { wrong: { 1: serTener("Hair is a feature: *tiene*.") } }),
    pick("U12.L02.a04", "G06", "In Mexico, *güero* or *güera* describes someone…", ["with light hair or skin", "who is short", "who talks a lot"], 0, "*Güero*: light hair or skin. Very common and informal, also as a nickname. Recognise it; you don't need to use it."),
    pick("U12.L02.a05", "G27", "Which sounds natural?", ["Es un poco serio.", "Es un poco simpático."], 0, "*Un poco* softens something less positive: *un poco serio*.", { wrong: { 1: { feedback: "With a positive word, *un poco* sounds odd. Try *muy simpático*.", tag: "un-poco" } } }),
    meaning("U12.L02.a06", "simpático", CARD.simpatico, ["nice", "likable", "likeable", "friendly", "pleasant", "nice person"], "*simpático*: nice, likeable (not «sympathetic»)."),
    meaning("U12.L02.a07", "trabajador", CARD.trabajador, ["hard-working", "hardworking", "hard working", "worker", "a hard worker"], "*trabajador*: hard-working (and, as a noun, a worker)."),
    write("U12.L02.a08", CARD.timido, "Describe a shy woman: *Ella es…*", ["Ella es tímida.", "Es tímida.", "tímida"], "*tímida*: *tímido* changes for a woman.", {
      wrong: [{ answer: "Ella es tímido.", ...agree("A woman: *tímida*.") }],
      placeholder: "Ella es…",
    }),
    write("U12.L02.a09", CARD.pelo, "“He has black hair.”", ["Tiene el pelo negro.", "Él tiene el pelo negro."], "*Tiene el pelo negro*: with *el*, not *su*.", {
      accepted: [
        { answer: "Tiene su pelo negro.", feedback: "Understood. Spanish says *the* hair: *Tiene el pelo negro.*", tag: "articulo-cuerpo" },
        { answer: "Tiene pelo negro.", feedback: "Right. Most often with *el*: *Tiene el pelo negro.*" },
      ],
      wrong: [{ answer: "Es pelo negro.", ...serTener("Hair is a feature: *Tiene el pelo negro.*") }],
      placeholder: "Tiene…",
    }),
    write("U12.L02.a10", CARD.lentes, "“She wears glasses.”", ["Usa lentes.", "Ella usa lentes.", "Usa anteojos.", "Ella usa anteojos."], "*Usa lentes.*", {
      accepted: [
        { answer: "Tiene lentes.", feedback: "Understood. To describe someone, Mexicans say *usa lentes*." },
        { answer: "Lleva gafas.", feedback: "Right in Spain. In Mexico: *usa lentes*.", tag: "variante" },
        { answer: "Usa gafas.", feedback: "Right; *gafas* is the word in Spain. In Mexico: *lentes*.", tag: "variante" },
      ],
      placeholder: "Usa…",
    }),
    write("U12.L02.a11", CARD.amable, "“My mom is tall and very kind.”", ["Mi mamá es alta y muy amable."], "*alta* matches *mamá*; *amable* doesn't change.", {
      wrong: [
        { answer: "Mi mamá es alto y muy amable.", ...agree("*Mi mamá* → *alta*.") },
        { answer: "Mi mamá está alta y muy amable.", ...serEstar("What she's like: *es*.") },
      ],
      placeholder: "Mi mamá…",
    }),
    write("U12.L02.a12", CARD.serio, "“He's a bit serious at work.”", ["Es un poco serio en el trabajo.", "Él es un poco serio en el trabajo."], "*un poco serio*.", { placeholder: "Es…" }),
    own(
      "U12.L02.a13",
      "G09",
      "Someone in your family or a friend: what do they look like? Two features (*es…, tiene el pelo…, usa lentes*).",
      "Mi hermano es alto y tiene el pelo corto.",
      `^${SER_TENER_OK}(mi|mis|nuestro|nuestra) ${W}( ${W})? (es|son|tiene|tienen|usa|usan) ${WORDS}( (y|pero) (es|son|tiene|tienen|usa|usan) ${WORDS})?$`,
      "*Es* for what they're like, *tiene* for hair and eyes, *usa* for glasses.",
      {
        wrong: [
          { answer: "Mi hermano es pelo corto.", ...serTener("Hair is a feature: *tiene el pelo corto*.") },
          { answer: "Mi hermano tiene alto.", ...serTener("Height is what he's like: *es alto*.") },
        ],
        placeholder: "Mi…",
      },
    ),
    own(
      "U12.L02.a14",
      "G27",
      "Now what they're like: two words for character, with *muy* or *un poco*.",
      "Es muy simpático y un poco tímido.",
      `^${NOT_UN_POCO_NICE}((mi|mis) ${W}( ${W})? )?(es|son) ${ADJ}(,? (y|pero) (es |son )?${ADJ}( en ${WORDS})?)+$`,
      "*Muy* makes it stronger; *un poco* softens something less positive.",
      {
        wrong: [{ answer: "Es un poco simpático y muy divertido.", feedback: "*Un poco* with a positive word sounds odd: *muy simpático*.", tag: "un-poco" }],
        placeholder: "Es…",
      },
    ),
    turn(
      "U12.L02.a15",
      "G06",
      "Your friend Diego arrives at the bus station. Your cousin is picking him up and has never seen him. Describe him so she can find him: at least two features.",
      "Es alto y delgado. Tiene el pelo negro y corto y usa lentes.",
      `^${SER_TENER_OK}${words(5)}(diego |mi amigo |él |el )?(es|tiene|usa) ${TEXT}$`,
      "Anything that helps her find him: height, hair, glasses, clothes.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Tu prima", es: "Ya estoy en la central de autobuses. ¿Cómo es tu amigo?", en: "I'm at the bus station now. What does your friend look like?" }] },
        wrong: [{ answer: "Es pelo negro y es alto.", ...serTener("Hair is a feature: *tiene el pelo negro*.") }],
      },
    ),
    wrapup("U12.L02.a16", ["*Es* + what someone is like; *tiene el pelo / los ojos…*; *usa lentes*.", "*Muy* makes it stronger; *un poco* softens something less positive.", "*Güero, moreno, chaparro, gordito*: recognise them; describe people you don't know with neutral words."], ["Next: telling the time."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L03

const AGENDA = ["Martes", "10:30 — Reunión con el equipo", "18:00 — Clase de español"];

const L03: Lesson = {
  id: "U12.L03",
  slug: "u12-l03",
  title: "¿Qué hora es? ¿A qué hora…?",
  profile: "PE",
  minutes: "8–10",
  objective: "Say and ask the time, and say at what time something happens.",
  version: "1",
  after: ["U12.L02"],
  activities: [
    {
      id: "U12.L03.a01",
      kind: "explain",
      step: 1,
      title: "Es la una, son las dos",
      concepts: ["G25", CARD.queHoraEs, CARD.aQueHora],
      blocks: [
        { kind: "text", text: "To tell the time, use *ser* + *la* or *las* + the number: *Es la una* (one o'clock: singular), *Son las dos, Son las diez.* Add minutes with *y*: *y cinco, y diez, y cuarto, y media.*" },
        {
          kind: "examples",
          items: [
            { es: "—¿Qué hora es? —Es la una y media.", en: "1:30" },
            { es: "Son las cuatro y cuarto.", en: "4:15" },
            { es: "Son las nueve de la noche.", en: "9:00 p.m." },
            { es: "Es un cuarto para las tres. / Son las tres menos cuarto.", en: "2:45, both correct" },
            { es: "Son cinco para las ocho.", en: "7:55" },
          ],
        },
        { kind: "text", text: "In Mexico people very often count the minutes *to* the next hour with *para*: *un cuarto para las tres* is 2:45, not 3:15. *Menos cuarto* is correct too. With digital clocks you'll also hear *las ocho treinta*." },
        { kind: "text", text: "To say *when*: *¿A qué hora es la clase? — A las seis.* With a time: *de la mañana, de la tarde, de la noche* (*a las siete de la mañana*). Without a time: *en la mañana* (*Trabajo en la mañana*). *Al mediodía*: at noon." },
        { kind: "note", text: "You'll also hear *¿Qué horas son?* in relaxed Mexican speech: it means the same." },
      ],
    },
    check("U12.L03.a02", "G25", "1:00 — *___ la una.*", ["Es", "Son"], 0, "One o'clock is singular: *Es la una.*", { wrong: { 1: esSon("*La una* is one: *Es la una.*") } }),
    check("U12.L03.a03", "G25", "3:00 — *___ las tres.*", ["Son", "Es"], 0, "*Son las tres.*", { wrong: { 1: esSon("*Las tres* is plural: *Son las tres.*") } }),
    pick("U12.L03.a04", "G25", "*Es un cuarto para las tres* is…", ["2:45", "3:15", "3:25"], 0, "*Para* = before that hour: a quarter before three.", { wrong: { 1: para("*Para* means before: 2:45. 3:15 is *las tres y cuarto*.") } }),
    pick("U12.L03.a05", "G25", "*—¿A qué hora es la clase?* The answer is…", ["A las seis.", "Son las seis."], 0, "*¿A qué hora…?* → *A las seis.*", {
      wrong: { 1: { feedback: "*Son las seis* answers *¿Qué hora es?* For *¿A qué hora…?*: *A las seis.*", tag: "hora-pregunta" } },
    }),
    clock("U12.L03.a06", "4:15", ["Son las cuatro y cuarto.", "Son las cuatro quince."], "*Son las cuatro y cuarto.*", {
      wrong: [{ answer: "Es las cuatro y cuarto.", ...esSon("*Las cuatro* is plural: *Son las…*") }],
    }),
    clock("U12.L03.a07", "1:30", ["Es la una y media.", "Es la una treinta."], "*Es la una y media.*", {
      wrong: [
        { answer: "Son la una y media.", ...esSon("One o'clock is singular: *Es la una…*") },
        { answer: "Son las una y media.", ...esSon("*Es la una y media.*") },
      ],
    }),
    clock("U12.L03.a08", "2:45", ["Es un cuarto para las tres.", "Son las tres menos cuarto.", "Son un cuarto para las tres.", "Falta un cuarto para las tres.", "Son las dos cuarenta y cinco."], "*Es un cuarto para las tres* (Mexico) or *Son las tres menos cuarto*.", {
      wrong: [{ answer: "Son las tres y cuarto.", ...para("That's 3:15. 2:45 is *un cuarto para las tres*.") }],
    }),
    clock("U12.L03.a09", "7:55", ["Son cinco para las ocho.", "Son las ocho menos cinco.", "Faltan cinco para las ocho.", "Son las siete cincuenta y cinco."], "*Son cinco para las ocho.*", {
      wrong: [{ answer: "Son las ocho y cinco.", ...para("That's 8:05. 7:55 is *cinco para las ocho*.") }],
    }),
    clock("U12.L03.a10", "9:00 p.m.", ["Son las nueve de la noche."], "*Son las nueve de la noche.*", {
      accepted: [{ answer: "Son las nueve.", feedback: "Right. For 9 p.m., add *de la noche*: *Son las nueve de la noche.*" }],
    }),
    ask("U12.L03.a11", CARD.aQueHora, "Ask a coworker what time the meeting (*la reunión*) is.", ["¿A qué hora es la reunión?"], "*¿A qué hora es la reunión?*", {
      wrong: [{ answer: "¿Qué hora es la reunión?", feedback: "That asks the time now. For *when*: *¿A qué hora es…?*", tag: "hora-pregunta" }],
    }),
    write("U12.L03.a12", "G25", "“I eat at two in the afternoon.”", ["Como a las dos de la tarde.", "Como a las dos."], "*Como a las dos de la tarde.*", {
      wrong: [
        { answer: "Como en las dos de la tarde.", feedback: "*At* a time is *a*: *a las dos*.", tag: "hora-a" },
        { answer: "Como las dos de la tarde.", feedback: "Don't forget *a*: *a las dos*.", tag: "hora-a" },
        { answer: "Como a la dos de la tarde.", ...esSon("*las dos* (plural): *a las dos*.") },
      ],
      placeholder: "Como…",
    }),
    own(
      "U12.L03.a13",
      "G25",
      "Something you do every day, and at what time.",
      "Desayuno a las siete.",
      `^((normalmente|${ac("todos los días")}),? )?(yo )?(no )?${YO}( ${WORDS})? ${AT_TIME}( ${WORDS})?$`,
      "A verb + *a la una / a las…*: *Trabajo a las nueve. Como a las dos.*",
      {
        wrong: [
          { answer: "Trabajo en las nueve.", feedback: "*At* a time is *a*: *a las nueve*.", tag: "hora-a" },
          { answer: "Como a las una.", ...esSon("*a la una* (singular).") },
        ],
        placeholder: "… a las…",
      },
    ),
    turn(
      "U12.L03.a14",
      "G25",
      "Your coworker Lupita writes. Look at your planner and answer both questions.",
      "La reunión es a las diez y media y la clase es a las seis de la tarde.",
      `^(?=.*a las diez (y media|treinta))(?=.*a las (seis|18:00|6))${TEXT}$`,
      "*La reunión es a las diez y media. La clase es a las seis de la tarde.*",
      {
        scene: { kind: "sign", style: "cafe", lines: AGENDA, caption: "Your planner." },
        wrong: [{ answer: "Son las diez y media y son las seis.", feedback: "She asks *when*: *a las diez y media*, *a las seis*.", tag: "hora-pregunta" }],
      },
    ),
    turn(
      "U12.L03.a15",
      "G25",
      "Now ask Lupita what time she eats (*comer*: *la comida* in Mexico).",
      "¿A qué hora comes?",
      `^¿?a qué hora (comes|vas a comer|es la comida|comen)( ${WORDS})?\\??$`,
      "*¿A qué hora comes?*",
      { wrong: [...marked(["¿A qué hora comes?"]), { answer: "¿Qué hora comes?", feedback: "For *when*: *¿A qué hora…?*", tag: "hora-pregunta" }] },
    ),
    wrapup("U12.L03.a16", ["*Es la una*; *son las dos*; *y cuarto, y media*; *un cuarto para las tres* or *las tres menos cuarto* (2:45).", "*¿A qué hora…? — A las…*; *de la mañana* with a time, *en la mañana* without."], ["Next: your day, with times."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L04

const CARLOS = [
  "Normalmente desayuno a las siete.",
  "Tomo el camión a las ocho y llego al trabajo a las nueve.",
  "Como a las tres con mis compañeros.",
  "Regreso a casa a las siete y ceno con mi familia.",
  "En la noche leo o escucho música.",
];
const ROUTINE_START = `((normalmente|${ac("todos los días")}|primero|${ac("después")}|luego|en la (${ac("mañana")}|tarde|noche)|los ${W}),? )?`;

const L04: Lesson = {
  id: "U12.L04",
  slug: "u12-l04",
  title: "Mi día: acciones y rutinas",
  profile: "GR",
  minutes: "9–11",
  objective: "Tell what you do on a normal day, in the present, with times and words like normalmente, primero and después.",
  version: "1",
  after: ["U12.L03"],
  activities: [
    {
      id: "U12.L04.a01",
      kind: "explain",
      step: 1,
      title: "The present for every day",
      concepts: ["G11", CARD.desayunar, CARD.llegar, CARD.regresar, CARD.cenar, CARD.comida, CARD.camion],
      blocks: [
        { kind: "text", text: "The Spanish present also tells what you usually do: *Trabajo de nueve a cinco* = I work nine to five (every day). The new verbs are regular *-ar* verbs, like *trabajar*: *desayunar* (have breakfast), *llegar a* (arrive at), *regresar a* (come back to), *cenar* (have dinner), *manejar* (drive). *Tomar el camión / el metro*: take the bus / the metro (*el camión* is the city bus in Mexico)." },
        { kind: "examples", items: CARLOS.map((es) => ({ es })) },
        { kind: "text", text: "*La comida* in Mexico is the main meal of the day, between about two and four in the afternoon. *Comer* means «to eat» and also «to have that meal»: *¿A qué hora comes?* The three meals: *el desayuno, la comida, la cena*." },
        { kind: "text", text: "*Duermo* means «I sleep». *Dormir* changes its stem, so learn *duermo* as it is: *Duermo siete horas.* *Me levanto* (I get up) and *me baño* (I shower) have an extra *me*: use them as they are for now." },
        { kind: "note", text: "*Llego al trabajo*, not *en el trabajo*: arriving is *a*. You'll also hear *el almuerzo* in Mexico for a late-morning meal, so it isn't the same as *la comida*." },
      ],
    },
    meaning("U12.L04.a02", "la comida (in Mexico)", CARD.comida, ["the main meal", "main meal", "lunch", "the afternoon meal", "afternoon meal", "midday meal", "the midday meal", "food", "meal", "the main meal of the day"], "*La comida*: food, and in Mexico the main meal, around 2 to 4 p.m. (later than an English «lunch»)."),
    check("U12.L04.a03", "G11", "*Normalmente ___ a las siete.* (I have breakfast)", ["desayuno", "desayunar"], 0, "Who? *yo* → *desayuno*.", { wrong: { 1: infinitive("*Desayunar* is the dictionary form. With *yo*: *desayuno*.") } }),
    check("U12.L04.a04", "G24", "*Llego ___ trabajo a las nueve.*", ["al", "en el"], 0, "Arriving is *a*: *a + el = al trabajo*.", { wrong: { 1: { feedback: "Arriving is *a*: *llego al trabajo*.", tag: "a-lugar" } } }),
    build("U12.L04.a05", "G11", "Carlos's morning: put it in order.", ["Desayuno a las siete.", "Tomo el camión a las ocho.", "Llego al trabajo a las nueve.", "Como a las tres."], "Breakfast, the bus, work, then *la comida*."),
    form("U12.L04.a06", "G11", "tomar el camión", "to take the bus", "Carlos", "toma", "*Carlos toma el camión.*", { cue: "Carlos ___ el camión a las ocho." }),
    form("U12.L04.a07", CARD.regresar, "regresar", "to come back", "Carlos", "regresa", "*Carlos regresa a casa a las siete.*", { cue: "Carlos ___ a casa a las siete." }),
    form("U12.L04.a08", CARD.cenar, "cenar", "to have dinner", "nosotros", "cenamos", "*-ar* with *nosotros*: *cenamos*.", { cue: "Mi familia y yo ___ a las nueve." }),
    write("U12.L04.a09", CARD.llegar, "Rewrite with *yo*: *Carlos llega al trabajo a las nueve.*", ["Llego al trabajo a las nueve.", "Yo llego al trabajo a las nueve."], "*Llego al trabajo a las nueve.*", {
      wrong: [
        { answer: "Llego en el trabajo a las nueve.", feedback: "Arriving is *a*: *al trabajo*.", tag: "a-lugar" },
        { answer: "Yo llegar al trabajo a las nueve.", ...infinitive("With *yo*: *llego*.") },
      ],
      placeholder: "Llego…",
    }),
    write("U12.L04.a10", "G13", "“I sleep seven hours.”", ["Duermo siete horas.", "Yo duermo siete horas."], "*Duermo*: learned as it is.", {
      wrong: [{ answer: "Dormo siete horas.", ...irregular("*Dormir* changes its stem: *duermo*.") }],
      placeholder: "Duermo…",
    }),
    write("U12.L04.a11", CARD.manejar, "“I drive to work every day.”", ["Manejo al trabajo todos los días.", "Todos los días manejo al trabajo."], "*Manejo al trabajo todos los días.*", {
      wrong: [{ answer: "Estoy manejando al trabajo todos los días.", feedback: "For what you do every day, the simple present: *Manejo…*", tag: "presente-habito" }],
      placeholder: "Manejo…",
    }),
    own(
      "U12.L04.a12",
      "G11",
      "Your morning: two things you do, with at least one time.",
      "Desayuno a las siete y tomo el metro a las ocho.",
      `^${notCopy(...CARLOS)}(?=.*${AT_TIME})${ROUTINE_START}(yo )?(no )?${YO}( ${WORDS})?([,.]? (y |pero |${ac("después")} |luego )?(yo )?(no )?${YO}( ${WORDS})?)+$`,
      "Two verbs with *yo* (*desayuno, tomo, llego…*) and a time.",
      {
        wrong: [
          { answer: "Yo desayunar a las siete y tomar el metro.", ...infinitive("With *yo*: *desayuno, tomo*.") },
          copied(CARLOS[1], "That's Carlos's morning. *Escribe* yours."),
        ],
        placeholder: "Desayuno…",
      },
    ),
    own(
      "U12.L04.a13",
      "G11",
      "Your evening: two things you do after work or class (*después, en la noche…*).",
      "Regreso a casa a las seis y en la noche leo.",
      `^${ROUTINE_START}(yo )?(no )?${YO}( ${WORDS})?([,.]? (y |pero |o |${ac("después")} |luego |en la noche )?(yo )?(no )?${YO}( ${WORDS})?)+$`,
      "Two verbs with *yo*: *regreso, ceno, leo, camino, descanso…*",
      {
        wrong: [{ answer: "En la noche yo cenar y leer.", ...infinitive("With *yo*: *ceno, leo*.") }],
        placeholder: "En la noche…",
      },
    ),
    turn(
      "U12.L04.a14",
      "G25",
      "Emma, a friend in Canada, writes. Answer both questions.",
      "Como a las tres; en México la comida es tarde. En la tarde trabajo y después camino.",
      `^(?=.*(como|la comida es|comemos) ${AT_TIME})(?=.*(^| )${YO}( |[.,]|$).*(^| )${YO}( |[.,]|$))${TEXT}$`,
      "*Como a las…*, then what you do in the afternoon.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Emma", es: "¿A qué hora comes? ¿Qué haces en la tarde?", en: "What time do you eat? What do you do in the afternoon?" }] },
        wrong: [{ answer: "Como las tres. En la tarde trabajo.", feedback: "*At* a time is *a*: *Como a las tres.*", tag: "hora-a" }],
      },
    ),
    wrapup("U12.L04.a15", ["The present tells what you usually do: *Desayuno a las siete.*", "*llegar al trabajo*, *regresar a casa*, *tomar el camión*; *duermo*.", "*La comida*: the main meal in Mexico, in the afternoon."], ["Next: what you need and what you have to do."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L05

const L05: Lesson = {
  id: "U12.L05",
  slug: "u12-l05",
  title: "Necesito… y tengo que…",
  profile: "GR",
  minutes: "8–10",
  objective: "Say what you need with necesitar + a thing or a verb, and what you have to do with tener que + a verb.",
  version: "1",
  after: ["U12.L04"],
  activities: [
    {
      id: "U12.L05.a01",
      kind: "explain",
      step: 1,
      title: "Needs and things to do",
      concepts: ["G118", "G23", CARD.necesitar, CARD.descansar, CARD.algo],
      blocks: [
        { kind: "text", text: "*Necesitar* is a regular *-ar* verb: *necesito, necesitas, necesita…* After it, put a thing (*Necesito un taxi*) or another verb in its dictionary form (*Necesito comprar pan*)." },
        { kind: "text", text: "*Tener que* + verb means *have to*: *Tengo que trabajar el sábado.* Don't forget *que*. The second verb never changes: *tengo que trabajar, tiene que trabajar, tenemos que trabajar*." },
        {
          kind: "examples",
          items: [
            { es: "Necesitamos dos boletos.", en: "a thing" },
            { es: "Estoy cansada; necesito descansar.", en: "a verb" },
            { es: "¿Necesitas algo?", en: "Do you need anything?" },
            { es: "Mi hermana tiene que trabajar mañana." },
            { es: "—¿Vamos al parque? —No puedo, tengo que trabajar." },
          ],
        },
        { kind: "note", text: "*Necesito* is a need; *tengo que*, something you must do. Often both work: *Necesito estudiar / Tengo que estudiar.*" },
      ],
    },
    check("U12.L05.a02", "G23", "*Tengo ___ trabajar el sábado.*", ["que", "a"], 0, "*tener que* + verb.", { wrong: { 1: tenerQue("It's *tengo que trabajar*.") } }),
    check("U12.L05.a03", "G118", "*Necesito ___ pan.*", ["comprar", "a comprar", "compro"], 0, "*Necesito* + dictionary form, no *a*.", {
      wrong: { 1: { feedback: "No *a* after *necesito*: *Necesito comprar pan.*", tag: "necesitar-a" }, 2: infinitive("The second verb stays in the dictionary form: *comprar*.") },
    }),
    pick("U12.L05.a04", "G118", "*Estoy cansada.* What does she need?", ["Necesito descansar.", "Necesito un taxi.", "Tengo que comprar pan."], 0, "Tired → *Necesito descansar.*"),
    bank("U12.L05.a16", "G23", "Your to-do list says *la tarea*. *Tengo que ___ la tarea.*", ["hago", "hacer", "haces"], 1, "After *tengo que*, the verb stays in the dictionary form: *hacer*."),
    form("U12.L05.a05", CARD.necesitar, "necesitar", "to need", "tú", "necesitas", "*-ar* with *tú*: *necesitas*."),
    write("U12.L05.a06", "G23", "“I have to study for the exam.”", ["Tengo que estudiar para el examen."], "*Tengo que estudiar para el examen.*", {
      wrong: [
        { answer: "Tengo estudiar para el examen.", ...tenerQue("Don't forget *que*: *tengo que estudiar*.") },
        { answer: "Tengo que estudio para el examen.", ...infinitive("The second verb stays as it is: *estudiar*.") },
      ],
      placeholder: "Tengo que…",
    }),
    write("U12.L05.a07", "G23", "“My sister has to work tomorrow.”", ["Mi hermana tiene que trabajar mañana.", "Mañana mi hermana tiene que trabajar."], "*Mi hermana tiene que trabajar mañana.*", {
      wrong: [
        { answer: "Mi hermana tengo que trabajar mañana.", ...subjectVerb("*Mi hermana* → *tiene que*.") },
        { answer: "Mi hermana tiene que trabaja mañana.", ...infinitive("Only *tener* changes: *tiene que trabajar*.") },
      ],
      placeholder: "Mi hermana…",
    }),
    write("U12.L05.a08", CARD.boleto, "“We need two tickets.”", ["Necesitamos dos boletos.", "Nosotros necesitamos dos boletos."], "*Necesitamos dos boletos.*", {
      accepted: [{ answer: "Necesitamos dos billetes.", feedback: "Right in Spain. In Mexico a ticket is *un boleto*; *un billete* is a bank note.", tag: "variante" }],
      placeholder: "Necesitamos…",
    }),
    write("U12.L05.a09", CARD.algo, "Ask a friend: “Do you need anything?”", ["¿Necesitas algo?"], "*¿Necesitas algo?*", { placeholder: "¿…?" }),
    write(
      "U12.L05.a10",
      "G118",
      "Your phone has no battery. Say you need to charge it (*cargar* = to charge).",
      ["Necesito cargar mi teléfono.", "Necesito cargar el teléfono.", "Necesito cargar mi celular.", "Necesito cargar el celular.", "Tengo que cargar mi teléfono.", "Tengo que cargar el celular.", "Tengo que cargar mi celular.", "Tengo que cargar el teléfono."],
      "*Necesito cargar mi celular*: in Mexico the phone is usually *el celular*.",
      {
        wrong: [
          { answer: "Necesito a cargar mi teléfono.", feedback: "No *a* after *necesito*.", tag: "necesitar-a" },
          { answer: "Tengo cargar mi teléfono.", ...tenerQue("*Tengo que cargar…*") },
        ],
        placeholder: "Necesito…",
      },
    ),
    own(
      "U12.L05.a11",
      "G23",
      "You have an exam on Monday. What do you have to do? (*Tengo que…*)",
      "Tengo que estudiar el fin de semana.",
      `^(el ${W},? )?(yo )?tengo que ${INF}( ${WORDS})?$`,
      "*Tengo que* + a verb in its dictionary form.",
      {
        step: 5,
        activityType: "TS",
        wrong: [
          { answer: "Tengo estudiar.", ...tenerQue("*Tengo que estudiar.*") },
          { answer: "Tengo que estudio mucho.", ...infinitive("*Tengo que estudiar.*") },
        ],
        placeholder: "Tengo que…",
      },
    ),
    own(
      "U12.L05.a12",
      "G23",
      "Your week: something you have to do, and when.",
      "El jueves tengo que ir al banco.",
      `^${notCopy("Tengo que trabajar el sábado")}((el|este) ${W}( ${W})?,? |${ac("mañana")},? )?(yo )?(no )?tengo que ${INF}( ${WORDS})?$`,
      "*Tengo que* + verb, with a day if you like: *El jueves tengo que ir al banco.*",
      {
        wrong: [
          { answer: "El jueves tengo ir al banco.", ...tenerQue("*Tengo que ir…*") },
          { answer: "Tengo que trabajar el sábado.", feedback: "That's the example. *Escribe* something you really have to do this week.", tag: "copia-modelo" },
        ],
        placeholder: "Tengo que…",
      },
    ),
    own(
      "U12.L05.a13",
      "G118",
      "Something you need this week: a thing (*Necesito un…*) or something to do (*Necesito comprar…*).",
      "Necesito comprar un regalo para mi mamá.",
      `^(?!.*necesit\\w* a )(?!necesito (comprar pan|un taxi)$)(esta semana,? )?(yo )?(no )?necesito ${WORDS}$`,
      "*Necesito* + a thing, or + a verb in its dictionary form. No *a* in between.",
      {
        wrong: [
          { answer: "Necesito a comprar fruta.", feedback: "No *a* after *necesito*: *Necesito comprar fruta.*", tag: "necesitar-a" },
          { answer: "Me necesito un taxi.", feedback: "No *me*: *Necesito un taxi.*", tag: "necesitar-me" },
          { answer: "Necesito comprar pan.", feedback: "That's the example. *Escribe* something you really need.", tag: "copia-modelo" },
        ],
        placeholder: "Necesito…",
      },
    ),
    turn(
      "U12.L05.a14",
      "G23",
      "Toño, who shares your apartment, writes. Answer: two things you need from the market, and one thing he has to do this weekend.",
      "Necesitamos tortillas y fruta. Tú tienes que limpiar la cocina.",
      `^(?=.*necesit(amos|o) )(?=.*tienes que ${INF})${TEXT}$`,
      "*Necesitamos…* for what you both need; *Tienes que…* for his job.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Toño", es: "Oye, el sábado voy al mercado. ¿Qué necesitamos? ¿Y qué tengo que hacer yo?", en: "Hey, I'm going to the market on Saturday. What do we need? And what do I have to do?" }] },
        wrong: [{ answer: "Necesitamos fruta. Tienes limpiar la cocina.", ...tenerQue("*Tienes que limpiar…*") }],
      },
    ),
    wrapup("U12.L05.a15", ["*Necesito* + a thing or + a verb (dictionary form).", "*Tengo que* + verb: don't forget *que*; the second verb doesn't change."], ["Next: *me gusta, me gustan*."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L06

/** Me gusta + el/la/mi/tu or a verb; me gustan + los/las/mis/tus. */
const GUSTA = `(gusta (el|la|mi|tu|su|${INF})|gustan (los|las|mis|tus|sus))`;
const ME_GUSTA = (who: string) => `^(a ${ac("mí")},? |a ti,? )?(no )?${who} ${GUSTA}( ${WORDS})?$`;

const L06: Lesson = {
  id: "U12.L06",
  slug: "u12-l06",
  title: "Me gusta, me gustan",
  profile: "GR",
  minutes: "9–11",
  objective: "Say what you and other people like and don't like, with gusta for one thing or an activity and gustan for several things.",
  version: "1",
  after: ["U12.L05"],
  activities: [
    {
      id: "U12.L06.a01",
      kind: "explain",
      step: 1,
      title: "The rule first",
      concepts: ["G15", CARD.gustar],
      blocks: [
        { kind: "text", text: "*Gustar* works differently from *like*. In *Me gusta el café*, the coffee is what does the action: coffee is pleasing to me. So *gustar* changes with the thing you like: *gusta* for one thing or an activity, *gustan* for several things." },
        {
          kind: "examples",
          items: [
            { es: "Me gusta el café.", en: "one thing → gusta" },
            { es: "Me gustan los tacos.", en: "several things → gustan" },
            { es: "Me gusta leer y caminar.", en: "activities → gusta" },
            { es: "No me gustan los perros grandes.", en: "no before me" },
            { es: "¿Te gusta caminar?" },
          ],
        },
        { kind: "text", text: "Who feels it: *me* (I), *te* (you), *le* (he, she, you with *usted*), *nos* (we), *les* (they, you with *ustedes*). These are the *to whom* words. *Le* and *les* can mean several people, so make it clear with *a* + person: *A Ana le gusta leer. A mis papás les gusta caminar.*" },
        { kind: "note", text: "For things in general, use *el, la, los, las*: *Me gusta el café*, not *Me gusta café*. And not *Yo gusto*: *Me gusta*, or *A mí me gusta* for emphasis." },
      ],
    },
    check("U12.L06.a02", "G15", "*Me ___ los tacos.*", ["gustan", "gusta"], 0, "Several tacos: *gustan*.", { wrong: { 1: gustarAgree("*Los tacos* are several: *me gustan*.") } }),
    check("U12.L06.a03", "G15", "*Me ___ leer y caminar.*", ["gusta", "gustan"], 0, "Activities: *gusta*, even two.", { wrong: { 1: gustarAgree("Activities take *gusta*, even two of them.") } }),
    check("U12.L06.a04", "G15", "“I like coffee.”", ["Me gusta el café.", "Yo gusto el café."], 0, "*Me gusta el café*: the coffee pleases me.", { wrong: { 1: gustarWho("Not *yo gusto*: *Me gusta el café.*") } }),
    pick("U12.L06.a05", "G15", "*A mi hermana ___ gusta leer.*", ["le", "me", "les"], 0, "One person, not you: *le*.", { wrong: { 2: gustarWho("One sister: *le*. *Les* is for several people.") } }),
    write("U12.L06.a06", "G15", "“I like coffee.”", ["Me gusta el café.", "A mí me gusta el café."], "*Me gusta el café.*", {
      wrong: [
        { answer: "Me gusta café.", feedback: "In general, with *el*: *Me gusta el café.*", tag: "articulo-generalizacion" },
        { answer: "Me gusto el café.", ...gustarWho("*Me gusto* = I like myself. *Me gusta el café.*") },
        { answer: "Yo me gusta el café.", ...gustarWho("*Me gusta*, or *A mí me gusta* for emphasis.") },
      ],
      placeholder: "Me…",
    }),
    write("U12.L06.a07", "G15", "“I don't like big dogs.”", ["No me gustan los perros grandes."], "*No me gustan los perros grandes.*", {
      wrong: [
        { answer: "Me no gustan los perros grandes.", ...noPlace("*No* goes before *me*: *No me gustan…*") },
        { answer: "No me gusta los perros grandes.", ...gustarAgree("Several dogs: *gustan*.") },
      ],
      placeholder: "No me…",
    }),
    write("U12.L06.a08", "G15", "Ask a friend: “Do you like walking?”", ["¿Te gusta caminar?"], "*¿Te gusta caminar?*", {
      wrong: [{ answer: "¿Te gustan caminar?", ...gustarAgree("An activity: *gusta*.") }],
      placeholder: "¿…?",
    }),
    write("U12.L06.a09", "G15", "Ask an older woman at the market, politely: “Do you like fruit?”", ["¿Le gusta la fruta?", "Señora, ¿le gusta la fruta?", "¿A usted le gusta la fruta?"], "*¿Le gusta la fruta?* (*usted*).", {
      wrong: [{ answer: "¿Te gusta la fruta?", ...tuUsted("With an older woman you don't know: *usted* → *¿Le gusta…?*") }],
      placeholder: "¿…?",
    }),
    write("U12.L06.a10", "G15", "“My parents like walking.”", ["A mis papás les gusta caminar."], "*A mis papás les gusta caminar.*", {
      accepted: [{ answer: "A mis papás le gusta caminar.", feedback: "Understood, and you'll hear it. Written, for several people: *les gusta*." }],
      wrong: [{ answer: "A mis papás les gustan caminar.", ...gustarAgree("An activity: *gusta*.") }],
      placeholder: "A mis papás…",
    }),
    write("U12.L06.a11", "G15", "“We like eating at the market.”", ["Nos gusta comer en el mercado.", "A nosotros nos gusta comer en el mercado."], "*Nos gusta comer en el mercado.*", { placeholder: "Nos…" }),
    own("U12.L06.a12", "G15", "Two true sentences: one thing you like and several things you like (*Me gusta… Me gustan…*). *Escribe* one of them.", "Me gustan las películas de terror.", ME_GUSTA("me"), "*Me gusta el / la…* or a verb; *Me gustan los / las…*", {
      wrong: [
        { answer: "Me gusta los tacos.", ...gustarAgree("Several things: *gustan*.") },
        { answer: "Me gustan caminar.", ...gustarAgree("An activity: *gusta*.") },
        { answer: "Me gusta café.", feedback: "In general, with *el*: *el café*.", tag: "articulo-generalizacion" },
      ],
      placeholder: "Me gusta…",
    }),
    own("U12.L06.a13", "G15", "Something you don't like (*No me gusta… / No me gustan…*).", "No me gusta el tráfico.", `^(a ${ac("mí")},? )?no me ${GUSTA}( ${WORDS})?$`, "*No* before *me*.", {
      wrong: [
        { answer: "Me no gusta el tráfico.", ...noPlace("*No me gusta…*") },
        { answer: "No me gusta las arañas.", ...gustarAgree("Several: *gustan*.") },
      ],
      placeholder: "No me…",
    }),
    own(
      "U12.L06.a14",
      "G15",
      "Lucía's card: what she likes and doesn't like. *Escribe* one thing she likes and one she doesn't.",
      "A Lucía le gusta cocinar, pero no le gustan los gatos.",
      `^(?=.*(^| )le gusta (cocinar|el f[uú]tbol))(?=.*no le gustan los gatos)(a luc[ií]a )?${TEXT}$`,
      "*A Lucía le gusta…*, *no le gustan los gatos*.",
      {
        scene: { kind: "sign", style: "cafe", lines: ["Lucía", "✓ el futbol", "✓ cocinar", "✗ los gatos"], caption: "A card from the language exchange." },
        wrong: [{ answer: "A Lucía le gusta cocinar, pero no le gusta los gatos.", ...gustarAgree("*Los gatos* are several: *no le gustan*.") }],
      },
    ),
    turn(
      "U12.L06.a15",
      "G15",
      "Beto, a new coworker, is doing a little survey. Answer both questions in full sentences, then ask him one.",
      "Sí, me gusta el café, pero no me gustan los perros. ¿Te gusta el té?",
      `^(?=.*me gusta el caf[eé])(?=.*me gustan los perros)(?=.*¿?te gusta(n)? )${TEXT}$`,
      "*Me gusta el café*; *me gustan los perros*; *¿Te gusta…?*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Beto", es: "¿Te gusta el café? ¿Te gustan los perros?", en: "Do you like coffee? Do you like dogs?" }] },
        wrong: [{ answer: "Sí, me gusta el café y me gusta los perros. ¿Te gusta el té?", ...gustarAgree("*Los perros*: *me gustan*.") }],
      },
    ),
    wrapup("U12.L06.a16", ["*Gusta* for one thing or an activity; *gustan* for several things.", "*me, te, le, nos, les*: who feels it. *No* before them.", "In general: *el, la, los, las* (*Me gusta el café*)."], ["Next: *a mí también*, *a mí tampoco*, *me encanta*, *prefiero*."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L07

const PROFILES = [
  "Valeria, 29 · Guadalajara: Me encanta caminar. No me gustan las películas de terror.",
  "Jorge, 35 · Mérida: Me gusta cocinar. Prefiero el té.",
];
const A_MI = `a ${ac("mí")}`;

const L07: Lesson = {
  id: "U12.L07",
  slug: "u12-l07",
  title: "A mí también, a mí tampoco; me encanta; prefiero",
  profile: "GR",
  minutes: "9–11",
  objective: "Agree or disagree with what someone likes, and say what you love and what you prefer.",
  version: "1",
  after: ["U12.L06"],
  activities: [
    {
      id: "U12.L07.a01",
      kind: "explain",
      step: 1,
      title: "Agreeing and disagreeing",
      concepts: ["G27", "G15", CARD.tampoco, CARD.encantar, CARD.preferir],
      blocks: [
        { kind: "text", text: "Someone says they like something and you do too → *A mí también*. They say they don't like something and you don't either → *A mí tampoco*. You disagree → *A mí sí* (I do) or *A mí no* (I don't)." },
        {
          kind: "examples",
          items: [
            { es: "—Me gusta el café. —A mí también.", en: "both like it" },
            { es: "—No me gustan los perros. —A mí tampoco.", en: "both don't" },
            { es: "—No me gustan los perros. —¡A mí sí!", en: "I do" },
            { es: "—Me gusta el café. —A mí no; prefiero el té.", en: "I don't" },
          ],
        },
        { kind: "text", text: "Why *a mí* and not *yo*? With *gustar* the person is a *to whom*: *a mí* = to me. *Mí* has a mark; *ti* doesn't. After ordinary verbs, use *yo*: *—Trabajo aquí. —Yo también.* (You'll also hear *Yo también* after *me gusta*: understood, but learn *A mí también*.)" },
        { kind: "text", text: "*Encantar* (to love things and activities) works like *gustar*: *Me encanta el café. Me encantan los tacos.* It's already strong, so it usually goes without *mucho*. *Preferir* doesn't: the person who prefers is the subject, as with *querer*, and the stem changes the same way: *prefiero, prefieres, prefiere*. *¿Prefieres café o té?*" },
      ],
    },
    check("U12.L07.a02", "G27", "*—Me gusta el café.* You like it too:", ["A mí también.", "A mí tampoco."], 0, "Both like it: *A mí también.*", { wrong: { 1: tambienTampoco("*Tampoco* answers something negative.") } }),
    check("U12.L07.a03", "G27", "*—No me gustan los perros.* You don't like them either:", ["A mí tampoco.", "A mí también."], 0, "Both don't: *A mí tampoco.*", { wrong: { 1: tambienTampoco("To agree with a negative: *A mí tampoco.*") } }),
    check("U12.L07.a04", "G27", "*—No me gusta el frío.* But you do like it:", ["A mí sí.", "A mí no.", "A mí también."], 0, "You disagree, you do: *A mí sí.*"),
    check("U12.L07.a05", "G27", "*—Trabajo aquí.* You do too:", ["Yo también.", "A mí también."], 0, "*Trabajo* is an ordinary verb: *Yo también.*", { wrong: { 1: { feedback: "*A mí* is for *gustar*. With *trabajo*: *Yo también.*", tag: "a-mi-yo" } } }),
    bank("U12.L07.a16", "G27", "*—Me encanta bailar.* You don't like it:", ["A mí no.", "A mí tampoco.", "A mí sí."], 0, "They like it and you don't: *A mí no.* (*tampoco* answers a *no*.)", { wrong: { 1: { feedback: "*tampoco* agrees with a negative. Here they said they love it.", tag: "tambien-tampoco" } } }),
    write("U12.L07.a06", "G27", "React: *—Me gusta caminar.* You like it too.", ["A mí también.", "A mí también me gusta."], "*A mí también.*", {
      accepted: [
        { answer: "Yo también.", feedback: "Understood, and you'll hear it. With *gustar*: *A mí también.*", tag: "variante" },
        { answer: "A mi también.", feedback: "Right. Mind the mark: *a mí* (me) is not *mi* (my).", tag: "tilde" },
      ],
      wrong: [{ answer: "Mi también.", feedback: "With *a*: *A mí también.*", tag: "a-mi" }],
      placeholder: "A…",
    }),
    write("U12.L07.a07", CARD.tampoco, "React: *—No me gusta el tráfico.* You don't like it either.", ["A mí tampoco.", "A mí tampoco me gusta."], "*A mí tampoco.*", {
      accepted: [
        { answer: "Yo tampoco.", feedback: "Understood. With *gustar*: *A mí tampoco.*", tag: "variante" },
        { answer: "A mi tampoco.", feedback: "Right. Mind the mark: *a mí* (me) is not *mi* (my).", tag: "tilde" },
      ],
      wrong: [{ answer: "A mí también.", ...tambienTampoco("Agreeing with a negative: *tampoco*.") }],
      placeholder: "A…",
    }),
    write("U12.L07.a08", CARD.encantar, "“I love tacos.”", ["Me encantan los tacos."], "*Me encantan los tacos*: several tacos.", {
      wrong: [{ answer: "Me encanta los tacos.", ...gustarAgree("Several: *encantan*.") }],
      placeholder: "Me…",
    }),
    write("U12.L07.a09", CARD.encantar, "“I love walking in the park.”", ["Me encanta caminar en el parque."], "*Me encanta caminar en el parque.*", {
      accepted: [{ answer: "Me encanta mucho caminar en el parque.", feedback: "Right, and you'll hear it. *Encanta* is already strong, so *mucho* isn't needed." }],
      wrong: [{ answer: "Me encantan caminar en el parque.", ...gustarAgree("An activity: *encanta*.") }],
      placeholder: "Me…",
    }),
    form("U12.L07.a10", CARD.preferir, "preferir", "to prefer", "tú", "prefieres", "Like *quieres*: *prefieres*.", { wrong: [{ answer: "preferes", ...irregular("The stem changes, like *quieres*: *prefieres*.") }] }),
    write("U12.L07.a11", CARD.preferir, "Ask a friend: “Do you prefer coffee or tea?”", ["¿Prefieres café o té?", "¿Prefieres el café o el té?", "¿Tú prefieres café o té?"], "*¿Prefieres café o té?*", {
      wrong: [{ answer: "¿Te prefieres café o té?", feedback: "*Preferir* works like *querer*, without *te*: *¿Prefieres…?*", tag: "preferir-me" }],
      placeholder: "¿…?",
    }),
    own(
      "U12.L07.a12",
      "G27",
      "*—Me encanta el futbol.* Your real reaction, and why (*porque…*) or a contrast (*pero…*).",
      "A mí no, porque prefiero el beisbol.",
      `^(${A_MI} (${ac("también")}|${ac("sí")}|no)( me (encanta|gusta)( el f[uú]tbol)?)?)[.,;!]? ?(porque|pero) ${TEXT}$`,
      "*A mí también* (you love it too), *a mí no* (you don't), and a reason.",
      {
        wrong: [{ answer: "A mí tampoco, porque es aburrido.", ...tambienTampoco("He loves it, so *tampoco* doesn't fit: *A mí también* or *A mí no*.") }],
        placeholder: "A mí…",
      },
    ),
    own(
      "U12.L07.a13",
      "G15",
      "A preference of yours, with a reason: *Prefiero… porque…*",
      "Prefiero comer en casa porque me gusta cocinar.",
      `^${notCopy("Prefiero el té porque no me gusta el café")}(yo )?prefiero ${WORDS},? porque ${TEXT}$`,
      "*Prefiero* + a thing or a verb, then *porque*.",
      {
        wrong: [
          { answer: "Me prefiero el té porque es bueno.", feedback: "*Preferir* works like *querer*: *Prefiero…*", tag: "preferir-me" },
          { answer: "Prefero el té porque es bueno.", ...irregular("*prefiero*, with *ie*.") },
        ],
        placeholder: "Prefiero…",
      },
    ),
    turn(
      "U12.L07.a14",
      "G27",
      "Profiles from a language-exchange app. Comment on one: something you have in common and something different.",
      "¡A mí también me encanta caminar! Pero a mí sí me gustan las películas de terror.",
      `^(?=.*(${A_MI} (${ac("también")}|tampoco|${ac("sí")}|no)|yo ${ac("también")}|yo tampoco|${ac("también")} me (gusta|encanta)))${words(5)}${TEXT}$`,
      "*A mí también…*, *a mí tampoco…*, *a mí sí / no…*, with what you like.",
      { scene: { kind: "sign", style: "cafe", lines: PROFILES, caption: "Intercambio de idiomas." } },
    ),
    wrapup("U12.L07.a15", ["*A mí también* / *a mí tampoco* to agree; *a mí sí* / *a mí no* to disagree.", "*Me encanta, me encantan*: like *gustar*.", "*Prefiero, prefieres, prefiere*: like *quiero*."], ["Next: plans with *voy a…*"]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L08

const L08: Lesson = {
  id: "U12.L08",
  slug: "u12-l08",
  title: "Voy a…: planes",
  profile: "GR",
  minutes: "8–10",
  objective: "Say and ask about plans with ir a + a verb, and words for when: mañana, el fin de semana, la próxima semana.",
  version: "1",
  after: ["U12.L07"],
  activities: [
    {
      id: "U12.L08.a01",
      kind: "explain",
      step: 1,
      title: "Ir + a + verb",
      concepts: ["G14", CARD.finDeSemana],
      blocks: [
        { kind: "text", text: "For plans, use *ir* + *a* + the dictionary form: *Voy a comer.* Only *ir* changes: *voy, vas, va, vamos, van*. Don't forget the *a*." },
        {
          kind: "examples",
          items: [
            { es: "Mañana voy a trabajar en casa." },
            { es: "El sábado vamos a comer con mis abuelos." },
            { es: "—¿Qué vas a hacer hoy en la noche? —Voy a estudiar." },
            { es: "Mis amigos van a ir a la playa.", en: "ir twice: correct" },
            { es: "No voy a salir el domingo." },
          ],
        },
        { kind: "text", text: "When: *hoy en la noche* (tonight), *mañana* (tomorrow), *mañana en la mañana* (tomorrow morning), *el sábado, el fin de semana, la próxima semana*." },
        { kind: "note", text: "*¡Vamos a comer!* also means «Let's eat!». And the present works for fixed plans too: *Mañana trabajo* is not a mistake." },
      ],
    },
    check("U12.L08.a02", "G14", "Which is right?", ["Voy a comer.", "Voy comer."], 0, "*Voy a comer*: with *a*.", { wrong: { 1: irA("Don't forget *a*: *Voy a comer.*") } }),
    check("U12.L08.a03", "G14", "*Mis amigos ___ a ir a la playa.*", ["van", "va", "vamos"], 0, "*Mis amigos* → *van*.", { wrong: { 1: subjectVerb("Several friends: *van*."), 2: subjectVerb("*Vamos* is *nosotros*: *van*.") } }),
    pick("U12.L08.a04", "G14", "*mañana en la mañana* means…", ["tomorrow morning", "this morning", "in the morning"], 0, "*mañana* (tomorrow) + *en la mañana* (in the morning)."),
    build("U12.L08.a05", "G14", "Build the question.", ["¿Qué", "vas", "a hacer", "el sábado?"], "*¿Qué vas a hacer el sábado?*"),
    write("U12.L08.a06", "G14", "“Tomorrow I'm going to work at home.”", ["Mañana voy a trabajar en casa.", "Voy a trabajar en casa mañana."], "*Mañana voy a trabajar en casa.*", {
      wrong: [
        { answer: "Mañana voy trabajar en casa.", ...irA("*voy a trabajar*.") },
        { answer: "Mañana voy a trabajo en casa.", ...infinitive("After *voy a*, the dictionary form: *trabajar*.") },
      ],
      placeholder: "Mañana…",
    }),
    write("U12.L08.a07", "G14", "“On Saturday we're going to eat with my grandparents.”", ["El sábado vamos a comer con mis abuelos.", "Vamos a comer con mis abuelos el sábado."], "*El sábado vamos a comer con mis abuelos.*", {
      wrong: [{ answer: "El sábado vamos comer con mis abuelos.", ...irA("*vamos a comer*.") }],
      placeholder: "El sábado…",
    }),
    ask("U12.L08.a08", "G14", "Ask a friend: “What are you going to do tonight?”", ["¿Qué vas a hacer hoy en la noche?", "¿Qué vas a hacer esta noche?", "¿Qué vas a hacer en la noche?"], "*¿Qué vas a hacer hoy en la noche?*", {
      wrong: [{ answer: "¿Qué vas hacer hoy en la noche?", ...irA("*vas a hacer*: the *a* is easy to lose when speaking, but write it.") }],
    }),
    write("U12.L08.a09", "G14", "“I'm going to go to the market.”", ["Voy a ir al mercado."], "*Voy a ir al mercado*: *ir* twice is right.", {
      wrong: [
        { answer: "Voy a al mercado.", feedback: "With a plan: *voy a ir al mercado*. (Or just now: *voy al mercado*.)", tag: "ir-a-lugar" },
        { answer: "Voy ir al mercado.", ...irA("*Voy a ir…*") },
      ],
      placeholder: "Voy a…",
    }),
    write("U12.L08.a10", "G14", "*Hoy trabajo.* Make it a plan for Saturday: *El sábado…*", ["El sábado voy a trabajar.", "El sábado yo voy a trabajar."], "*El sábado voy a trabajar.*", { placeholder: "El sábado…" }),
    write("U12.L08.a11", CARD.salir, "“I'm not going to go out on Sunday.”", ["No voy a salir el domingo.", "El domingo no voy a salir."], "*No voy a salir el domingo*: *no* before *voy*.", {
      wrong: [{ answer: "Voy a no salir el domingo.", ...noPlace("*No* before the verb that changes: *No voy a salir.*") }],
      placeholder: "No…",
    }),
    own("U12.L08.a12", "G14", "Your plan for tonight: *Hoy en la noche voy a…*", "Hoy en la noche voy a ver una película.", `^(hoy en la noche|esta noche|en la noche),? (yo )?(no )?voy a ${INF}( ${WORDS})?$`, "*voy a* + the dictionary form.", {
      wrong: [
        { answer: "Hoy en la noche voy cenar.", ...irA("*voy a cenar*.") },
        { answer: "Hoy en la noche voy a ceno.", ...infinitive("*voy a cenar*.") },
      ],
      placeholder: "Hoy en la noche…",
    }),
    own(
      "U12.L08.a13",
      "G14",
      "This weekend, with someone: *El fin de semana mi… va a… / vamos a…*",
      "El fin de semana mi esposa y yo vamos a visitar a mis papás.",
      `^(?=.*fin de semana)(?=.*(^| )(vamos|va|van) a ${INF}( |$))${TEXT}$`,
      "*vamos a* (you and someone), *va a* (one person), *van a* (they).",
      {
        wrong: [{ answer: "El fin de semana mi hermana va visitar a mi abuela.", ...irA("*va a visitar*.") }],
        placeholder: "El fin de semana…",
      },
    ),
    own(
      "U12.L08.a14",
      "G14",
      "Ask a friend about their plans: *¿Qué vas a…?* or *¿Vas a…?*",
      "¿Vas a ir a la fiesta de Ana?",
      `^¿?(${Q} )?vas a ${INF}( ${WORDS})?\\??$`,
      "*¿Qué vas a hacer…? ¿Vas a ir…?*",
      { wrong: [{ answer: "¿Vas ir al cine?", ...irA("*¿Vas a ir…?*") }], placeholder: "¿…?" },
    ),
    turn(
      "U12.L08.a15",
      "G14",
      "It's Friday. Mau writes. Answer with two plans, and ask him about his.",
      "El sábado voy a ir al mercado y el domingo voy a descansar. ¿Y tú?",
      `^(?=.*voy a ${INF}.*(^| |, )(y|pero|,|\\.) )(?=.*(¿y t[uú]|vas a))${TEXT}$`,
      "Two plans with *voy a…*, then *¿Y tú?* or *¿Qué vas a hacer tú?*",
      { scene: { kind: "dialogue", lines: [{ who: "Mau", es: "¡Hola! ¿Qué vas a hacer el fin de semana?", en: "Hi! What are you going to do this weekend?" }] } },
    ),
    wrapup("U12.L08.a16", ["*voy, vas, va, vamos, van* + *a* + dictionary form.", "*hoy en la noche, mañana en la mañana, el fin de semana, la próxima semana*."], ["Next: *quiero, puedo, tengo que* + a verb."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L09

const L09: Lesson = {
  id: "U12.L09",
  slug: "u12-l09",
  title: "Quiero, puedo y tengo que + infinitivo",
  profile: "GR",
  minutes: "8–10",
  objective: "Say what you want, can and have to do, and use it to ask a favour, ask permission, accept and say no with a reason.",
  version: "1",
  after: ["U12.L08"],
  activities: [
    {
      id: "U12.L09.a01",
      kind: "explain",
      step: 1,
      title: "A verb in place of a thing",
      concepts: ["G23", "G13", CARD.aprender, CARD.ayudar],
      blocks: [
        { kind: "text", text: "You already say *Quiero un café*. Put a verb in place of the thing: *Quiero comer.* It works the same with *puedo* (I can) and *tengo que* (I have to). The first verb changes for the person; the second stays in the dictionary form." },
        {
          kind: "examples",
          items: [
            { es: "quiero, quieres, quiere, queremos, quieren" },
            { es: "puedo, puedes, puede, podemos, pueden", en: "queremos, podemos keep the e, o" },
            { es: "Quiero aprender español." },
            { es: "¿Puedes hablar más despacio?", en: "asking a favour" },
            { es: "¿Puedo pasar?", en: "asking permission" },
            { es: "Quiero ir, pero no puedo: tengo que trabajar.", en: "no, with a reason" },
          ],
        },
        { kind: "note", text: "*¿Me puede ayudar?* is the polite way to ask for help (*usted*). No *a* and no *que* after *quiero* or *puedo*: *Quiero comer*." },
      ],
    },
    check("U12.L09.a02", "G23", "*Quiero ___.*", ["comer", "a comer", "como"], 0, "*Quiero* + dictionary form.", { wrong: { 1: { feedback: "No *a* after *quiero*: *Quiero comer.*", tag: "perifrasis-a" }, 2: infinitive("The second verb stays: *Quiero comer.*") } }),
    check("U12.L09.a03", "G23", "*No puedo ir; tengo que estudiar.* *Tengo que estudiar* says…", ["something she has to do", "something she wants to do", "something she can do"], 0, "*Tengo que* = have to."),
    check("U12.L09.a04", "G13", "*Nosotros ___ ir mañana.*", ["podemos", "puedemos"], 0, "*podemos* keeps the *o*.", { wrong: { 1: irregular("With *nosotros*, no *ue*: *podemos*.") } }),
    form("U12.L09.a05", "G13", "querer", "to want", "ellos", "quieren", "*quieren*.", { wrong: [{ answer: "queren", ...irregular("*quieren*, with *ie*.") }] }),
    form("U12.L09.a06", "G13", "poder", "can, to be able", "tú", "puedes", "*puedes*.", { wrong: [{ answer: "podes", ...irregular("In Mexico: *puedes*, with *ue*.") }] }),
    write("U12.L09.a07", "G23", "Ask a friend: “Can you speak more slowly?”", ["¿Puedes hablar más despacio?", "¿Puedes hablar más lento?"], "*¿Puedes hablar más despacio?*", { placeholder: "¿…?" }),
    write("U12.L09.a08", CARD.puedoPasar, "At an office door: ask “May I come in?”", ["¿Puedo pasar?", "¿Se puede?", "¿Puedo entrar?"], "*¿Puedo pasar?*", { placeholder: "¿…?" }),
    write("U12.L09.a09", CARD.ayudar, "Ask a shop assistant (*usted*): “Can you help me?”", ["¿Me puede ayudar?", "¿Puede ayudarme?", "¿Me puede ayudar, por favor?"], "*¿Me puede ayudar?*", {
      wrong: [{ answer: "¿Me puedes ayudar?", ...tuUsted("A shop assistant: *usted* → *¿Me puede ayudar?*") }],
      placeholder: "¿…?",
    }),
    write("U12.L09.a10", CARD.viajar, "“My parents want to travel.”", ["Mis papás quieren viajar."], "*Mis papás quieren viajar.*", {
      wrong: [
        { answer: "Mis papás quieren a viajar.", feedback: "No *a* after *quieren*.", tag: "perifrasis-a" },
        { answer: "Mis papás quiere viajar.", ...subjectVerb("*Mis papás* → *quieren*.") },
      ],
      placeholder: "Mis papás…",
    }),
    write("U12.L09.a11", "G23", "Say no with a reason: “I want to go, but I can't: I have to work.”", ["Quiero ir, pero no puedo: tengo que trabajar."], "*Quiero ir, pero no puedo: tengo que trabajar.*", {
      pattern: `^(yo )?quiero ir,? pero no puedo[:;,.]? (porque )?tengo que trabajar$`,
      wrong: [{ answer: "Quiero ir, pero no puedo, tengo trabajar.", ...tenerQue("*tengo que trabajar*.") }],
      placeholder: "Quiero ir…",
    }),
    own("U12.L09.a12", "G23", "Something you want to do this year: *Este año quiero…*", "Este año quiero aprender a cocinar.", `^${notCopy("Quiero aprender español")}(este ${ac("año")},? )?(yo )?(no )?quiero ${INF}( ${WORDS})?$`, "*quiero* + the dictionary form.", {
      wrong: [
        { answer: "Este año quiero a viajar.", feedback: "No *a*: *quiero viajar*.", tag: "perifrasis-a" },
        { answer: "Este año quiero que viajar.", feedback: "No *que*: *quiero viajar*.", tag: "perifrasis-a" },
      ],
      placeholder: "Este año quiero…",
    }),
    own("U12.L09.a13", "G23", "Something you can already do in Spanish: *Ya puedo…*", "Ya puedo pedir tacos en español.", `^(ya |en ${ac("español")},? )?(ya )?(yo )?puedo ${INF}( ${WORDS})?$`, "*puedo* + the dictionary form.", {
      wrong: [{ answer: "Ya podo hablar un poco.", ...irregular("*puedo*, with *ue*.") }],
      placeholder: "Ya puedo…",
    }),
    own(
      "U12.L09.a14",
      "G23",
      "Sofi invites you. Say no, with a reason (*tengo que…* or *voy a…*).",
      "Gracias, pero no puedo. El sábado voy a trabajar.",
      `^(?=.*no (puedo|podemos))(?=.*(tengo que|tenemos que|voy a|vamos a) ${INF})${TEXT}$`,
      "*No puedo* + a reason: *tengo que…* or *voy a…*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Sofi", es: "¿Quieres comer con nosotros el sábado?", en: "Do you want to eat with us on Saturday?" }] },
        wrong: [{ answer: "Gracias, pero no puedo. Tengo trabajar.", ...tenerQue("*Tengo que trabajar.*") }],
      },
    ),
    turn(
      "U12.L09.a15",
      "G23",
      "A group chat. Ana and Luis are planning. Answer Luis: say yes to Saturday and suggest a time.",
      "¡Sí! El sábado puedo. ¿Vamos a las once?",
      `^(?=.*(puedo|podemos|${ac("sí")}|perfecto|va))(?=.*a (la una|las ))${TEXT}$`,
      "*Sí, el sábado puedo. ¿A las once?*",
      {
        scene: {
          kind: "dialogue",
          lines: [
            { who: "Ana", es: "¿Vamos al parque el domingo?", en: "Shall we go to the park on Sunday?" },
            { who: "Luis", es: "No puedo el domingo, tengo que trabajar. ¿Y el sábado? ¿A qué hora?", en: "I can't on Sunday, I have to work. And Saturday? What time?" },
          ],
        },
      },
    ),
    wrapup("U12.L09.a16", ["*quiero, puedo, tengo que* + dictionary form: no *a*, no extra *que*.", "*¿Puedes…?* asks a favour; *¿Puedo…?* asks permission; *¿Me puede ayudar?* is polite."], ["Next: a conversation of your own with Itzel."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L10

/** A question of one's own on a topic, with the question word's mark (F40). */
function myQuestion(id: string, topic: string, about: string, model: string, explanation: string): TypeActivity {
  return own(id, "G16", `A question for Itzel about ${topic}.`, model, `^(?!${BARE_Q})(?=.*(${about}))¿?(${Q} )?${W}( ${W}){0,7}\\??$`, explanation, {
    wrong: marked([model]).map((w) => ({ ...w, feedback: `When you ask, the question word has its mark: *${model}*` })),
    placeholder: "¿…?",
  });
}

const L10: Lesson = {
  id: "U12.L10",
  slug: "u12-l10",
  title: "Preguntar y responder con oraciones propias",
  profile: "ES",
  minutes: "10–12",
  objective: "Keep up a short written exchange with a new coworker: ask your own questions and answer in full sentences about your real life.",
  version: "1",
  after: ["U12.L09"],
  activities: [
    {
      id: "U12.L10.a01",
      kind: "explain",
      step: 1,
      title: "No script",
      concepts: ["G16", "G17", "P02"],
      blocks: [
        { kind: "text", text: "You're meeting Itzel, a new coworker. There's no script. Ask what you want to know and answer about your real life. Good answers are full sentences; good questions get new information." },
        {
          kind: "dialogue",
          lines: [
            { who: "Itzel", es: "¿De dónde eres?" },
            { who: "Tú", es: "Soy de Toronto, pero vivo en Puebla. ¿Y tú?" },
            { who: "Itzel", es: "Soy de aquí. ¿Te gusta Puebla?" },
            { who: "Tú", es: "Sí, me encanta, pero no me gusta el tráfico." },
          ],
        },
        { kind: "text", text: "Three habits: answer, then send the question back (*¿Y tú?*); ask them to repeat or spell (*¿Mande? ¿Cómo se escribe?*); use *tú* with a coworker your age and *usted* with the boss (*la jefa*)." },
        { kind: "note", text: "This is a model of turns, not a script: your answers are about you." },
      ],
    },
    pick("U12.L10.a02", "G16", "Itzel asks *¿De dónde eres?* Which reply really answers?", ["Soy de Toronto, pero vivo en Puebla.", "Sí, me gusta mucho.", "Tengo treinta años."], 0, "*¿De dónde?* asks where you're from: *Soy de…*"),
    pick("U12.L10.a03", "P02", "Your new boss (*la jefa*) asks how you are. You say…", ["Bien, gracias. ¿Y usted?", "Bien, gracias. ¿Y tú?"], 0, "The boss: *usted*.", { wrong: { 1: tuUsted("With the boss: *¿Y usted?*") } }),
    ask("U12.L10.a04", "G16", "*—¿…? —Soy de Toronto.* *Escribe* Itzel's question (*tú*).", ["¿De dónde eres?", "¿De dónde eres tú?"], "*¿De dónde eres?*"),
    ask("U12.L10.a05", "G16", "*—¿…? —Trabajo en una escuela.*", ["¿Dónde trabajas?", "¿Dónde trabajas tú?"], "*¿Dónde trabajas?*", {
      wrong: [{ answer: "¿Dónde tú trabajas?", ...questionOrder("The verb right after the question word: *¿Dónde trabajas?*") }],
    }),
    ask("U12.L10.a06", "G16", "*—¿…? —Tengo dos hermanos.*", ["¿Cuántos hermanos tienes?", "¿Tienes hermanos?", "¿Cuántos hermanos tienes tú?"], "*¿Cuántos hermanos tienes?*", {
      wrong: [{ answer: "¿Cuántos tienes hermanos?", ...questionOrder("Keep *cuántos hermanos* together: *¿Cuántos hermanos tienes?*") }],
    }),
    write("U12.L10.a07", "G15", "*—¿…? —Sí, me encanta, pero no me gusta el tráfico.* (about Puebla)", ["¿Te gusta Puebla?", "¿Te gusta vivir en Puebla?"], "*¿Te gusta Puebla?*", { placeholder: "¿…?" }),
    ask("U12.L10.a08", "G14", "*—¿…? —Voy a descansar.*", ["¿Qué vas a hacer el fin de semana?"], "*¿Qué vas a hacer…?*", { pattern: `^¿?qué vas a hacer( ${WORDS})?\\??$` }),
    myQuestion("U12.L10.a09", "where she's from or where she lives", "de d[oó]nde|eres de|vives|naciste", "¿Vives cerca de la oficina?", "*¿De dónde eres? ¿Dónde vives? ¿Vives cerca?*"),
    myQuestion("U12.L10.a10", "her work or studies", "trabaj|estudi|oficina|jef", "¿Te gusta tu trabajo?", "*¿Te gusta tu trabajo? ¿Qué estudias?*"),
    myQuestion("U12.L10.a11", "her family", "herman|hij|pap[aá]|mam[aá]|famili|espos|abuel|novi", "¿Tienes hijos?", "*¿Tienes hermanos? ¿Cómo se llama tu hermana?*"),
    myQuestion("U12.L10.a12", "what she likes", "gusta|encanta|prefieres", "¿Te gusta la comida de Puebla?", "*¿Te gusta…? ¿Prefieres…?*"),
    myQuestion("U12.L10.a13", "her plans", "vas a|quieres|puedes", "¿Qué vas a hacer el sábado?", "*¿Qué vas a hacer…? ¿Quieres…?*"),
    turn(
      "U12.L10.a14",
      "G16",
      "Itzel asks about your family. Answer in a full sentence and send the question back.",
      "Sí, tengo una hermana. Vive en Chicago. ¿Y tú?",
      `^(?=.*(tengo|no tengo|soy hij|vivo con|somos))(?=.*(¿y t[uú]|tienes))${TEXT}$`,
      "*Tengo… / No tengo…*, then *¿Y tú?* or *¿Tienes…?*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Itzel", es: "Oye, ¿y tu familia? ¿Tienes hermanos?", en: "Hey, and your family? Do you have brothers and sisters?" }] },
        wrong: [{ answer: "Sí. ¿Y tú?", feedback: "Socially fine, but here write a full sentence: *Sí, tengo una hermana. ¿Y tú?*", tag: "respuesta-completa" }],
      },
    ),
    turn(
      "U12.L10.a15",
      "G16",
      "Itzel asks something new. Answer with at least one full sentence.",
      "Me gusta leer y caminar. Los sábados voy al mercado.",
      `^${words(4)}(?=.*((^| )(me gusta|me encanta|prefiero|voy a|voy al|voy|no)( |$)|(^| )${YO}( |[.,]|$)))${TEXT}$`,
      "*Me gusta…, me encanta…, los sábados voy…*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Itzel", es: "¿Y qué haces en tu tiempo libre?", en: "And what do you do in your free time?" }] },
        wrong: [{ answer: "Leer.", feedback: "Understood! Now as a sentence: *Me gusta leer.*", tag: "respuesta-completa" }],
      },
    ),
    wrapup("U12.L10.a16", ["Answer in full sentences and send the question back: *¿Y tú?*", "Questions of your own: question word with its mark, then the verb."], ["Next: changing sentences, all the parts at once."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L11

const INVITE = ["Hola, Paty:", "El sábado voy a hacer una comida en mi casa.", "¿Puedes venir a las tres?", "Sam"];

const L11: Lesson = {
  id: "U12.L11",
  slug: "u12-l11",
  title: "Transformar oraciones",
  profile: "RI",
  minutes: "9–11",
  objective: "Change a sentence to negative, to a question, to plural or to another person, adjusting everything that has to change.",
  version: "1",
  after: ["U12.L10"],
  activities: [
    {
      id: "U12.L11.a01",
      kind: "explain",
      step: 1,
      title: "Change one part, check the rest",
      concepts: ["G121"],
      blocks: [
        { kind: "text", text: "When you change one part of a sentence, other parts may have to change too. Change the subject → change the verb. Plural → articles, describing words and the verb. Question → add *¿ ?* and maybe move the subject. Negative → *no* before the verb, or before *me, te, le* with *gustar*." },
        {
          kind: "examples",
          items: [
            { es: "Mi amiga es simpática. → Mis amigas son simpáticas." },
            { es: "→ ¿Tus amigas son simpáticas? → Mis amigas no son simpáticas." },
            { es: "Yo tomo el camión. → Ella toma el camión. → Ustedes toman el camión." },
            { es: "Me gusta el mercado. → A ella no le gustan los mercados." },
            { es: "Hay un parque cerca. → Hay dos parques cerca.", en: "hay never changes" },
            { es: "Voy a comer. → Ellos van a comer.", en: "comer never changes" },
          ],
        },
        { kind: "note", text: "Checklist: who? (verb) · how many? (article, describing word, *gusta/gustan*) · *no* in its place · *¿ ?* · *mi/tu/su/nuestro*. Some words never change: *hay*, and the dictionary form after *voy a, tengo que, quiero, puedo*." },
      ],
    },
    check("U12.L11.a02", "G04", "*Mi amiga es simpática.* → *Mis amigas son ___.*", ["simpáticas", "simpática"], 0, "Plural: *simpáticas*.", { wrong: { 1: agree("Change everything: *simpáticas*.") } }),
    check("U12.L11.a03", "G15", "*Me gusta el mercado.* → *Me ___ los mercados.*", ["gustan", "gusta"], 0, "Several markets: *gustan*.", { wrong: { 1: gustarAgree("*Los mercados*: *gustan*.") } }),
    check("U12.L11.a04", "G20", "*Hay un parque cerca.* → *___ dos parques cerca.*", ["Hay", "Hayn", "Están"], 0, "*Hay* never changes.", { wrong: { 1: { feedback: "*Hay* never changes: *Hay dos parques.*", tag: "hay-esta" }, 2: { feedback: "New information: *hay*, for one or many.", tag: "hay-esta" } } }),
    check("U12.L11.a05", "G14", "*Voy a comer.* → *Ellos van a ___.*", ["comer", "comen"], 0, "Only *ir* changes.", { wrong: { 1: infinitive("After *van a*, the dictionary form: *comer*.") } }),
    write("U12.L11.a06", "G04", "Plural: *Mi amiga es simpática.*", ["Mis amigas son simpáticas."], "*Mis amigas son simpáticas*: four words change.", {
      wrong: [
        { answer: "Mis amigas son simpática.", ...agree("Change everything: *simpáticas*.") },
        { answer: "Mis amigas es simpáticas.", ...subjectVerb("Plural: *son*.") },
      ],
      placeholder: "Mis amigas…",
    }),
    write("U12.L11.a07", "G16", "Ask a friend about theirs: *Mis amigas son simpáticas.* → *¿Tus…?*", ["¿Tus amigas son simpáticas?", "¿Son simpáticas tus amigas?"], "*¿Tus amigas son simpáticas?*", { placeholder: "¿Tus…?" }),
    write("U12.L11.a08", "G17", "Negative: *Me gusta el mercado.*", ["No me gusta el mercado."], "*No* before *me*.", {
      wrong: [{ answer: "Me no gusta el mercado.", ...noPlace("*No me gusta…*") }],
      placeholder: "No…",
    }),
    write("U12.L11.a09", "G11", "Change to *ella*: *Yo tomo el camión.*", ["Ella toma el camión."], "*Ella toma el camión.*", {
      wrong: [{ answer: "Ella tomo el camión.", ...subjectVerb("*Ella* → *toma*.") }],
      placeholder: "Ella…",
    }),
    write("U12.L11.a10", "G11", "Change to *ustedes*: *Yo tomo el camión.*", ["Ustedes toman el camión."], "*Ustedes toman el camión.*", {
      wrong: [{ answer: "Ustedes toma el camión.", ...subjectVerb("*Ustedes* → *toman*.") }],
      placeholder: "Ustedes…",
    }),
    write("U12.L11.a11", "G15", "Three changes: *Me gusta el mercado.* → about her, plural, negative: *A ella…*", ["A ella no le gustan los mercados."], "*A ella no le gustan los mercados.*", {
      wrong: [
        { answer: "A ella no le gusta los mercados.", ...gustarAgree("Several markets: *gustan*.") },
        { answer: "A ella no me gustan los mercados.", ...gustarWho("About her: *le*.") },
      ],
      placeholder: "A ella…",
    }),
    write("U12.L11.a12", "G14", "*Voy a comer en casa.* → *Mis papás…*", ["Mis papás van a comer en casa."], "*Mis papás van a comer en casa.*", {
      wrong: [{ answer: "Mis papás van a comen en casa.", ...infinitive("Only *ir* changes: *van a comer*.") }],
      placeholder: "Mis papás…",
    }),
    write("U12.L11.a13", "G18", "Two changes: *Vivo con mi gato.* → *Mi esposo y yo…*", ["Mi esposo y yo vivimos con nuestro gato."], "*vivimos*, *nuestro gato*.", {
      accepted: [{ answer: "Mi esposo y yo vivimos con mi gato.", feedback: "Right if it's only your cat. If it's both of yours: *nuestro gato*." }],
      wrong: [{ answer: "Mi esposo y yo vivo con nuestro gato.", ...subjectVerb("*Mi esposo y yo* = *nosotros*: *vivimos*.") }],
      placeholder: "Mi esposo y yo…",
    }),
    check("U12.L11.a14", "G121", "A student changed *Mi hermano tiene un carro rojo* to plural and wrote *Mis hermanos tiene dos carros rojos.* What's wrong?", ["The verb: tienen", "The describing word: rojo", "Nothing"], 0, "*Mis hermanos tienen*: the verb has to change too."),
    write(
      "U12.L11.a15",
      "G18",
      "Sam's invitation. Rewrite the second line so Sam and her husband both sign it: *Mi esposo y yo…*",
      ["El sábado mi esposo y yo vamos a hacer una comida en nuestra casa."],
      "*vamos a hacer*, *nuestra casa*.",
      {
        scene: { kind: "sign", style: "cafe", lines: INVITE, caption: "A message." },
        pattern: `^(el s[aá]bado,? )?mi esposo y yo vamos a hacer una comida en nuestra casa( el s[aá]bado)?$`,
        accepted: [{ answer: "El sábado mi esposo y yo vamos a hacer una comida en mi casa.", feedback: "Right. It's both of yours now: *en nuestra casa*.", tag: "posesivo-persona" }],
        wrong: [
          { answer: "El sábado mi esposo y yo voy a hacer una comida en nuestra casa.", ...subjectVerb("*Mi esposo y yo* = *nosotros*: *vamos*.") },
          { answer: "El sábado mi esposo y yo vamos a hacemos una comida en nuestra casa.", ...infinitive("Only *ir* changes: *vamos a hacer*.") },
        ],
        placeholder: "El sábado mi esposo y yo…",
      },
    ),
    wrapup("U12.L11.a16", ["Change one part, check the rest: who, how many, *no*, *¿ ?*, *mi/tu/nuestro*.", "*Hay* and the dictionary form after *voy a, tengo que, quiero, puedo* never change."], ["Next: your first text."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L12

const SAM = [
  "Me llamo Sam y soy de Canadá.",
  "Tengo treinta y dos años.",
  "Vivo en un depa chico en Querétaro con mi esposa y nuestro gato.",
  "Trabajo en una escuela.",
  "En la tarde estudio español porque me gusta mucho.",
  "Los sábados voy al mercado.",
];
const SAM_TEXT = `¡Hola! ${SAM.join(" ")} ¡Saludos!`;
const notSam = notCopy(...SAM, SAM_TEXT);
const samWrong = (i: number) => [copied(SAM[i], "That's Sam's sentence. *Escribe* yours, with your own details.")];

const L12: Lesson = {
  id: "U12.L12",
  slug: "u12-l12",
  title: "Me presento: mi primer texto",
  profile: "ES",
  minutes: "12–15",
  objective: "Write an original text of 30–50 words to introduce yourself to a language-exchange partner: name, where you're from, family, home, your day and what you like.",
  version: "1",
  after: ["U12.L11"],
  activities: [
    {
      id: "U12.L12.a01",
      kind: "explain",
      step: 1,
      title: "Your first text",
      concepts: ["F39", "G112", CARD.saludos],
      blocks: [
        { kind: "text", text: "This is your first text. It doesn't have to be long or perfect. It has to be yours. It's for a language-exchange partner, so use *tú*, and open and close it: *¡Hola! … ¡Saludos!*" },
        { kind: "text", text: "Four steps: (1) choose four to six topics; (2) write one sentence for each; (3) join two ideas with *y, pero* or *porque*; (4) check it: every verb matches its subject, every describing word its noun, a full stop after each sentence, commas in lists (*tacos, sopa y agua*) and before *pero*." },
        { kind: "sign", style: "cafe", lines: [SAM_TEXT], caption: "Sam's text (45 words). You'll write without it." },
        { kind: "note", text: "*Depa* (apartment) is relaxed Mexican Spanish, fine in a friendly message. If you want to say something you don't have the Spanish for yet, like the past, say it with what you know or leave it for later." },
      ],
    },
    check("U12.L12.a02", "F39", "Where does the comma go?", ["Me gusta el café, pero no me gusta el té.", "Me gusta el café pero, no me gusta el té."], 0, "A comma before *pero*."),
    build("U12.L12.a03", "G112", "Put the start of Sam's text in order.", ["¡Hola!", "Me llamo Sam y soy de Canadá.", "Tengo treinta y dos años.", "Vivo en Querétaro."], "Greeting, name and origin, age, home."),
    own("U12.L12.a04", "G06", "*¿Cómo te llamas y de dónde eres?* One sentence.", "Me llamo Ana y soy de Texas.", `^${notSam}(me llamo|soy) ${W}( ${W})?,? (y |pero )?(soy|vivo) (de|en) ${WORDS}$`, "*Me llamo… y soy de…*", { wrong: samWrong(0), placeholder: "Me llamo…" }),
    own("U12.L12.a05", "G09", "*¿Cuántos años tienes? ¿Con quién vives?* One or two sentences.", "Tengo cuarenta años y vivo con mi hija.", `^${notSam}(?=.*(tengo ${W}( y ${W})? ${ac("años")}|vivo (con|sol[oa])))${TEXT}$`, "*Tengo … años. Vivo con…*", {
      wrong: [...samWrong(1), { answer: "Soy cuarenta años.", feedback: "Age uses *tener*: *Tengo cuarenta años.*", tag: "edad-tener" }],
      placeholder: "Tengo…",
    }),
    own("U12.L12.a06", "G04", "*¿Dónde vives? ¿Cómo es tu casa?*", "Vivo en una casa grande cerca del centro.", `^${notSam}(?=.*vivo en)${TEXT}$`, "*Vivo en un depa / una casa…* + a describing word.", { wrong: samWrong(2), placeholder: "Vivo en…" }),
    own("U12.L12.a07", "G11", "*¿Trabajas o estudias?*", "Soy enfermera y trabajo en un hospital.", `^${notSam}(?=.*(^| )(trabajo|estudio|soy|no trabajo)( |$))${TEXT}$`, "*Trabajo en… / Estudio… / Soy…*", { wrong: samWrong(3), placeholder: "Trabajo…" }),
    own("U12.L12.a08", "G15", "Something you like, and why: *porque…* or *pero…*", "Me encanta cocinar, pero no me gusta lavar los platos.", `^${notSam}(?!.*me (gusta|encanta) (los|las|mis|tus) )(?=.*(me gusta|me encanta|prefiero))(?=.*(porque|pero) )${TEXT}$`, "*Me gusta… porque… / Me encanta…, pero…*", {
      wrong: [...samWrong(4), { answer: "Me gusta los tacos porque son buenos.", ...gustarAgree("*Los tacos*: *me gustan*.") }],
      placeholder: "Me gusta…",
    }),
    own("U12.L12.a09", "G14", "Your weekends or your plans: *Los sábados… / El fin de semana voy a…*", "El domingo voy a visitar a mi mamá.", `^${notSam}(?=.*((^| )voy a ${INF}|los (s[aá]bados|domingos|fines de semana)|el fin de semana))${TEXT}$`, "*Los sábados… / El fin de semana voy a…*", {
      wrong: [...samWrong(5), { answer: "El domingo voy visitar a mi mamá.", ...irA("*voy a visitar*.") }],
      placeholder: "Los sábados…",
    }),
    {
      ...own(
        "U12.L12.a10",
        "G11",
        "Now your whole text, without Sam's (30–50 words). Open with *¡Hola!*, close with *¡Saludos!*, and join two ideas with *y, pero* or *porque*. Then read it through with the checklist before you send it.",
        "¡Hola! Me llamo Ana y soy de Texas. Tengo cuarenta años. Vivo en Puebla con mi hija y dos perros. Soy enfermera y trabajo en un hospital. Me encanta cocinar, pero no me gusta lavar los platos. El domingo voy a visitar a mi mamá. ¡Saludos!",
        `^${notSam}${words(28)}(?!(\\S+ ){60})(?=¡?(hola|buenos d[ií]as|buenas tardes|qu[eé] tal))(?=.*(^| )(y|pero|porque) )(?=.*(^| )${YO}( |[.,!]|$))(?=.*(saludos|un abrazo|hasta pronto|hasta luego|nos vemos|adi[oó]s|bye)[!.]*$)${TEXT}$`,
        "What counts here: a greeting and a goodbye, at least one *y / pero / porque*, verbs in the present, and your own details. It's kept in your Journal: in Unit 14 you write a new one and can compare.",
        { wrong: [copied(SAM_TEXT, "That's Sam's text. *Escribe* yours, about you.")], placeholder: "¡Hola! …", long: true },
      ),
      activityType: "JO",
      direction: "productiva",
    },
    turn(
      "U12.L12.a11",
      "G15",
      "Your exchange partner, Rodrigo, answers your text with a question. Reply with a sentence.",
      "Me gusta caminar en el parque y leer.",
      `^${words(3)}(?=.*((^| )(me gusta|me encanta|prefiero|voy|no)( |$)|(^| )${YO}( |[.,]|$)))${TEXT}$`,
      "*Me gusta… / Los sábados voy… / Prefiero…*",
      {
        scene: { kind: "dialogue", lines: [{ who: "Rodrigo", es: "¡Hola! Mucho gusto. ¿Y qué te gusta hacer los fines de semana?", en: "Hi! Nice to meet you. And what do you like to do at weekends?" }] },
        wrong: [{ answer: "Leer.", feedback: "Understood! As a sentence: *Me gusta leer.*", tag: "respuesta-completa" }],
      },
    ),
    aloud("U12.L12.a13", "F39", "Read your text out loud from the start, as if you were sending a voice message to your partner. Pause at each comma and full stop.", "Hola, me llamo… Soy de… y vivo en…", ["linking", "melody"], "Read your own text. Short pauses at commas, the voice coming down at each full stop."),
    wrapup("U12.L12.a12", ["Your first text: greeting, one sentence per topic, *y / pero / porque*, a goodbye.", "Check: verbs with their subjects, describing words with their nouns, full stops, a comma before *pero*."], ["Next, after at least a day: the A1.1 course check.", "Your text comes back in Unit 14, to compare with a new one."]),
  ],
};

// ---------------------------------------------------------------------------
// U12.L13 — A1.1 course check

const ROSA_DAY = [
  "Doña Rosa vive en la colonia desde hace muchos años. Tiene un puesto de fruta en el mercado.",
  "Todos los días desayuna a las seis y abre su puesto a las siete.",
  "Al mediodía come con su hija, que trabaja en una farmacia cerca del mercado.",
  "En la tarde vende fruta y platica con los vecinos.",
  "En la noche cena y ve la televisión. Le encanta bailar, y los sábados va a bailar a la plaza con sus amigas.",
];
const NEIGHBOURS = [
  { who: "Toño", es: "¿Te gustan los tamales?" },
  { who: "Lalo", es: "Sí, me encantan. ¿Y a ti?" },
  { who: "Toño", es: "A mí también. El domingo voy a hacer tamales con mi mamá." },
  { who: "Lalo", es: "¡Qué rico! Yo no puedo el domingo: tengo que trabajar." },
  { who: "Toño", es: "¿Y el sábado? ¿Quieres ir al mercado conmigo?" },
  { who: "Lalo", es: "Sí, ¿a qué hora?" },
  { who: "Toño", es: "A las diez." },
];
const PLAZA = ["La plaza de la colonia: un árbol grande, dos bancas.", "Don Pepe: en una banca, contento.", "La plaza: bonita y tranquila."];
const LALO = ["Lalo", "Alto, delgado, pelo corto y negro, lentes.", "Simpático, un poco tímido."];

const L13: Lesson = {
  id: "U12.L13",
  slug: "u12-l13",
  title: "Comprobación del curso A1.1",
  profile: "CP",
  minutes: "18–22",
  objective: "Show, with new neighbours and new situations, what you can do from Units 10 to 12, and that the Pre-A1 foundations are still there.",
  version: "1",
  after: ["U12.L12"],
  spacedDays: 1,
  activities: [
    {
      id: "U12.L13.a01",
      kind: "explain",
      step: 1,
      title: "Una semana en la colonia",
      concepts: [],
      blocks: [
        { kind: "text", text: "This check shows what you can already do and what to review next. It doesn't lock anything. A week in a neighbourhood, with two new neighbours: spelling, verbs you haven't seen (*bailar*, to dance; *abrir*, to open), times, a description, a reading about Doña Rosa's day, a conversation, and a message to a new neighbour." },
        { kind: "note", text: "There are two parts: up to the time (part 1), then Doña Rosa onwards (part 2). You can stop between them and come back another day: your place is saved." },
      ],
    },
    fromGuide("U12.L13.a02", "kee-OHS-koh", "quiosco", "F07", "*quiosco*: the «k» sound before *i* is *qu*.", { accepted: [{ answer: "kiosco", feedback: "Right: *kiosco* is also correct. By the rules you know, «ki» is written *qui*: *quiosco*.", tag: "variante" }], wrong: [{ answer: "quiosko", feedback: "In Spanish words, «k» before *o* is *c*: *quiosco*.", tag: "ortografia-c-qu" }] }),
    fromGuide("U12.L13.a03", "kah-RREH-tah", "carreta", "F12", "*carreta*: the long trilled sound between vowels is *rr*.", { wrong: [{ answer: "careta", feedback: "That's a single *r* (a mask). The trill is *rr*: *carreta*.", tag: "r-rr" }] }),
    ask("U12.L13.a04", "F40", "Ask your new neighbour Lalo when the party is (*la fiesta*).", ["¿Cuándo es la fiesta?"], "*¿Cuándo es la fiesta?*"),
    form("U12.L13.a05", "G11", "bailar", "to dance", "nosotros", "bailamos", "Regular *-ar*: *bailamos*.", { cue: "Los sábados mis amigas y yo ___ en la plaza." }),
    form("U12.L13.a06", "G12", "abrir", "to open", "la tienda", "abre", "Regular *-ir*, like *vivir*: *abre*.", { cue: "La tienda ___ a las nueve." }),
    own(
      "U12.L13.a07",
      "G20",
      "The neighbourhood square. Three short sentences: one with *hay*, one with *está*, one with *es*.",
      "En la plaza hay un árbol grande. Don Pepe está en una banca. La plaza es bonita.",
      `^(?=.*(^| )hay (un|una|dos|tres|${W}) )(?=.*(^| )est[aá] )(?=.*(^| )es )(?!.*hay (el|la|los|las) )${TEXT}$`,
      "New information: *hay*. Where Don Pepe is: *está*. What the square is like: *es*.",
      {
        scene: { kind: "sign", style: "street", lines: PLAZA, caption: "Colonia Roma." },
        wrong: [{ answer: "En la plaza hay el árbol. Don Pepe es en una banca. La plaza está bonita.", ...serEstar("Where someone is: *está*; what something is like: *es*; after *hay*: *un*.") }],
        placeholder: "En la plaza hay…",
      },
    ),
    clock("U12.L13.a08", "4:50", ["Son diez para las cinco.", "Son las cinco menos diez.", "Faltan diez para las cinco.", "Son las cuatro cincuenta."], "*Son diez para las cinco.*", {
      wrong: [
        { answer: "Son las cinco y diez.", ...para("That's 5:10. 4:50 is *diez para las cinco*.") },
        { answer: "Es las cinco menos diez.", ...esSon("*Son las…*") },
      ],
    }),
    write("U12.L13.a09", "G23", "“I have to work on Saturday.”", ["Tengo que trabajar el sábado.", "El sábado tengo que trabajar."], "*Tengo que trabajar el sábado.*", {
      wrong: [{ answer: "Tengo trabajar el sábado.", ...tenerQue("*Tengo que trabajar.*") }],
      placeholder: "Tengo…",
    }),
    {
      id: "U12.L13.a10",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G25",
      direction: "receptiva",
      skill: "Le",
      prompt: "Part 2. Read about Doña Rosa's day. At what time does she open her stall? *Escribe* it in words.",
      scene: { kind: "sign", style: "cafe", lines: ROSA_DAY, caption: "Doña Rosa." },
      answers: ["a las siete", "las siete", "a las siete de la mañana", "abre a las siete", "abre su puesto a las siete", "7", "7:00", "a las 7"],
      placeholder: "a las…",
      explanation: "*…abre su puesto a las siete.*",
    },
    {
      id: "U12.L13.a11",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G15",
      direction: "receptiva",
      skill: "Le",
      prompt: "Same text. What does Doña Rosa love doing? *Escribe* it in Spanish or English.",
      scene: { kind: "sign", style: "cafe", lines: ROSA_DAY, caption: "Doña Rosa." },
      answers: ["bailar", "le encanta bailar", "dancing", "dance", "to dance"],
      placeholder: "…",
      explanation: "*Le encanta bailar.*",
    },
    {
      id: "U12.L13.a12",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G14",
      direction: "receptiva",
      skill: "Le",
      prompt: "Two neighbours talking. What is Toño going to do on Sunday? *Escribe* it in Spanish or English.",
      scene: { kind: "dialogue", lines: NEIGHBOURS },
      answers: ["hacer tamales", "va a hacer tamales", "hacer tamales con su mamá", "va a hacer tamales con su mamá", "make tamales", "make tamales with his mom", "make tamales with his mother", "he's going to make tamales"],
      placeholder: "…",
      explanation: "*El domingo voy a hacer tamales con mi mamá.*",
    },
    {
      id: "U12.L13.a13",
      kind: "type",
      step: 6,
      activityType: "LG",
      concept: "G23",
      direction: "receptiva",
      skill: "Le",
      prompt: "Same conversation. Why can't Lalo on Sunday? *Escribe* it in Spanish or English.",
      scene: { kind: "dialogue", lines: NEIGHBOURS },
      answers: ["tiene que trabajar", "porque tiene que trabajar", "tengo que trabajar", "he has to work", "because he has to work", "he's working", "work", "trabajar"],
      placeholder: "…",
      explanation: "*Yo no puedo el domingo: tengo que trabajar.*",
    },
    own(
      "U12.L13.a14",
      "G06",
      "Lalo's card. Describe him: what he looks like and what he's like.",
      "Lalo es alto y delgado. Tiene el pelo corto y negro y usa lentes. Es simpático, pero un poco tímido.",
      `^${SER_TENER_OK}${words(6)}(?=.*(^| )(es|tiene|usa) )(lalo |él |el )?(es|tiene|usa) ${TEXT}$`,
      "*Es alto…; tiene el pelo…; usa lentes; es simpático…*",
      {
        scene: { kind: "sign", style: "cafe", lines: LALO, caption: "Ficha." },
        wrong: [{ answer: "Lalo es alto y es pelo corto. Usa lentes.", ...serTener("Hair is a feature: *tiene el pelo corto*.") }],
        placeholder: "Lalo…",
      },
    ),
    turn(
      "U12.L13.a15",
      "G16",
      "A new neighbour writes. Answer in 30–50 words: who you are, what your day is like and what you're going to do this weekend. Ask two questions of your own.",
      "¡Hola! Me llamo Ana y soy de Texas. Trabajo en una escuela de nueve a tres. En la tarde estudio español y camino. El sábado voy a ir al mercado. ¿Vives aquí con tu familia? ¿Dónde hay una buena panadería?",
      `^${words(25)}(?!(\\S+ ){65})(?=.*(^| )voy a ${INF})(?=(.*\\?){2})(?!.*¿(que|donde|cuantos|cuantas|cuanto|como|quien|cuando|por que) )${TEXT}$`,
      "Who you are, your day, *voy a…* for the weekend, and two questions with *¿ ?*.",
      {
        long: true,
        placeholder: "¡Hola! …",
        scene: { kind: "dialogue", lines: [{ who: "Lupe", es: "¡Hola, vecino! Soy Lupe, del número 8. ¿Quién eres? ¿Cómo es tu día? ¿Y qué vas a hacer el fin de semana?", en: "Hi, neighbour! I'm Lupe, from number 8. Who are you? What's your day like? And what are you doing this weekend?" }] },
      },
    ),
    wrapup("U12.L13.a16", ["A1.1: sentences of your own, people, time, routines, needs, likes, plans and a first text."], ["Next: A1.2, everyday life in Spanish (Unit 13). Anything still marked *Practicando* comes back in your reviews."]),
  ],
};

export const UNIT_12: Unit = {
  id: "U12",
  slug: "u12",
  number: 12,
  level: "a1",
  course: "A1.1",
  title: "Construcción guiada de frases y oraciones",
  english: "Your own sentences",
  purpose:
    "Put the pieces together and say things about your own life: describe people, tell the time, tell your day, say what you need, like, prefer and plan, ask and answer without a script, change sentences with control, and write your first short text.",
  note: "Times and a few questions can be heard as dictation once their recordings are reviewed; until then they're read. Your first text (Lesson 12) is checked for what rules can check: a greeting and goodbye, joining words, verbs in the present and your own details. It's kept in your Journal, where you can read it again or keep working on it.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13],
};
