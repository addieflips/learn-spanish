// Unit 14 — Expresión oral y escrita básica (Course A1.2, A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §5, Unidad 14 (U14.L01–L14).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// From understanding to producing, in the situations of Unit 13: the learner
// introduces themselves, describes people and a home, asks and answers about
// routines, orders, buys, asks the way, invites, says what the weather is and
// how they feel, explains what hurts and writes about themselves. Writing
// counts as evidence; free text counts for the target element that rules can
// check (Tarjeta 03 §3.13 F). Speaking stays practice until voice is
// validated (M6), so this unit has no spoken items yet.
import { bank, check, pick, say, sayIt, tiles } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { INF, TEXT, TU, UD, W, YO_ANY, agree, build, copied, form, journal, notCopy, own, pre, read, serEstar, sp, tuQuestion, tuUsted, turn, udQuestion, words, wrapup, write } from "./a1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_14_CONTENT_KEY = "sobremesa-lesson-content-u14";

const CARD = {
  pareja: "gente-pareja",
  primo: "basico-familia-y-personas-primo",
  prima: "basico-familia-y-personas-prima",
  tio: "basico-familia-y-personas-tio",
  tia: "basico-familia-y-personas-tia",
  mayor: "basico-adjetivos-1-mayor",
  menor: "basico-adjetivos-1-menor",
  papas: "basico-familia-y-personas-papas",
  serio: "medio-adjetivos-utiles-1-serio",
  amable: "basico-adjetivos-1-amable",
  platicador: "medio-adjetivos-utiles-1-platicador",
  pelo: "cuerpo-pelo",
  lentes: "basico-ropa-lentes",
  sillon: "basico-la-casa-sillon",
  escritorio: "medio-trabajo-y-oficina-escritorio",
  estufa: "ciudad-estufa",
  closet: "medio-casa-y-vida-diaria-closet",
  escalera: "herramientas-escalera",
  chico: "basico-adjetivos-1-chico",
  depa: "v-depa",
  recamara: "ciudad-recamara",
  normalmente: "medio-adverbios-normalmente",
  siempre: "tiempo-siempre",
  aVeces: "tiempo-a-veces",
  descansar: "basico-verbos-comunes-3-descansar",
  gimnasio: "medio-salud-y-bienestar-gimnasio",
  finDeSemana: "basico-tiempo-y-calendario-fin-de-semana",
  propina: "basico-comida-propina",
  paraLlevar: "basico-pedir-y-comprar-para-llevar",
  cuenta: "comida-cuenta",
  comidaCorrida: "v-comida-corrida",
  aguaDeJamaica: "v-agua-de-jamaica",
  tortilla: "basico-comida-tortilla",
  esto: "basico-pronombres-esto",
  eso: "basico-pronombres-eso",
  ese: "basico-pronombres-ese",
  kilo: "dinero-kilo",
  pina: "mercado-pina",
  cajero: "dinero-cajero",
  derecha: "basico-transporte-y-direcciones-derecha",
  izquierda: "basico-transporte-y-direcciones-izquierda",
  cuadra: "basico-lugares-cuadra",
  cine: "basico-lugares-cine",
  pelicula: "v-pelicula",
  chamarra: "ropa-chamarra",
  sueter: "ropa-sueter",
  playera: "ropa-playera",
  tenis: "tiempo-libre-tenis",
  sandalias: "basico-ropa-sandalias",
  paraguas: "extra-objetos-y-materiales-paraguas",
  hambre: "basico-sentimientos-hambre",
  haceCalor: "basico-naturaleza-y-clima-hace-calor",
  haceFrio: "basico-naturaleza-y-clima-hace-frio",
  cabeza: "cuerpo-cabeza",
  estomago: "cuerpo-estomago",
  garganta: "basico-el-cuerpo-garganta",
  espalda: "cuerpo-espalda",
  pie: "cuerpo-pie",
  gripa: "basico-salud-gripa",
  tos: "basico-salud-tos",
  fiebre: "basico-salud-fiebre",
  pastilla: "basico-salud-pastilla",
  primero: "descripciones-primero",
  despues: "basico-tiempo-y-calendario-despues",
  luego: "tiempo-luego",
  platicar: "basico-verbos-comunes-1-platicar",
} as const;

export const UNIT_14_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

const POLITE = "(me (da|trae|regala|pasa)|quisiera)";
const HELLO = "(hola|buenos d[ií]as|buenas tardes|buenas noches|qu[eé] tal|querid[oa])";
const BYE = "(saludos|un abrazo|hasta pronto|hasta luego|nos vemos|adi[oó]s|bye|besos|te espero|platicamos|cu[ií]date)";
const DAYS = "(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)s?";

const registro = (feedback: string) => ({ feedback, tag: "registro-mezclado" });
const possNumber = (feedback: string) => ({ feedback, tag: "posesivo-numero" });
const hayEsta = (feedback: string) => ({ feedback, tag: "hay-esta" });
const person = (feedback: string) => ({ feedback, tag: "pregunta-persona" });
const calque = (feedback: string) => ({ feedback, tag: "pedir-calco" });
const demo = (feedback: string) => ({ feedback, tag: "demostrativo-concordancia" });
const doler = (feedback: string) => ({ feedback, tag: "doler-concordancia" });
const tenerFrio = (feedback: string) => ({ feedback, tag: "tener-frio" });
const noConnector = (feedback: string) => ({ feedback, tag: "conector-ausente" });
const serTener = (feedback: string) => ({ feedback, tag: "ser-tener" });
const derechoDerecha = (feedback: string) => ({ feedback, tag: "derecho-derecha" });
const tenerQue = (feedback: string) => ({ feedback, tag: "tener-que-sin-que" });

const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U14.L01

const RECEPTION: Block = {
  kind: "dialogue",
  lines: [
    { who: "Recepcionista", es: "Buenos días. ¿En qué le puedo ayudar?", en: "Good morning. How can I help you?" },
    { who: "Sarah", es: "Buenos días. Quiero inscribirme al taller de cocina." },
    { who: "Recepcionista", es: "Claro. ¿Cómo se llama?" },
    { who: "Sarah", es: "Me llamo Sarah Miller." },
  ],
};

const L01: Lesson = {
  id: "U14.L01",
  slug: "u14-l01",
  title: "Me presento en la recepción",
  profile: "ES",
  minutes: "8–10",
  objective: "Introduce yourself in writing to a receptionist (usted) and to a classmate (tú), give your details, and ask the other person the same things.",
  version: "1",
  after: ["U13.L14"],
  activities: [
    {
      id: "U14.L01.a01",
      kind: "explain",
      step: 1,
      title: "Your answers stay; your questions change",
      concepts: ["P02", "G06", "G119"],
      blocks: [
        { kind: "text", text: "You already understand introductions. Now you make your own. Your answers stay the same with everyone: *Me llamo…, Soy de…, Vivo en…, Soy enfermera.* What changes is how you ask the other person." },
        {
          kind: "examples",
          items: [
            { es: "¿Cómo se llama? ¿De dónde es? ¿Y usted?", en: "to the receptionist (usted)" },
            { es: "¿Cómo te llamas? ¿De dónde eres? ¿Y tú?", en: "to someone your age in class (tú)" },
            { es: "Mucho gusto. · Encantado. · Encantada.", en: "Nice to meet you (*encantado* if you're a man, *encantada* if you're a woman)" },
            { es: "Quiero inscribirme al taller de…", en: "I'd like to sign up for the … workshop" },
          ],
        },
        { kind: "note", text: `Keep one register in one conversation: *¿Cómo se llama usted?*, never *¿Cómo te llama usted?* A Mexican form may ask for both surnames. ${SPEAKING_NOTE}` },
      ],
    },
    pick("U14.L01.a02", "P02", "The receptionist says *¿En qué le puedo ayudar?* You answer…", ["Quiero inscribirme al taller de cocina.", "Me llamo bien.", "Sí, mucho."], 0, "She asks how she can help: say what you want to do."),
    build("U14.L01.a03", "P02", "Ask the receptionist where she's from (usted).", ["¿De", "dónde", "es", "usted?"], "*¿De dónde es usted?*"),
    write("U14.L01.a04", "P02", "To the receptionist (usted): ask her name.", ["¿Cómo se llama?", "¿Cómo se llama usted?", "¿Usted cómo se llama?"], "*¿Cómo se llama (usted)?*", {
      wrong: [
        { answer: "¿Cómo te llamas?", ...tuUsted("That's for a friend. With the receptionist: *¿Cómo se llama?*") },
        { answer: "¿Cómo te llama usted?", ...registro("One register: *¿Cómo se llama usted?*") },
      ],
      placeholder: "¿…?",
    }),
    write("U14.L01.a05", "P02", "To a classmate your age (tú): ask where they're from.", ["¿De dónde eres?", "¿De dónde eres tú?", "¿Tú de dónde eres?"], "*¿De dónde eres (tú)?*", {
      wrong: [
        { answer: "¿De dónde es usted?", ...tuUsted("With a classmate your age: *¿De dónde eres?*") },
        { answer: "¿De dónde es tú?", ...registro("With *tú* the verb is *eres*: *¿De dónde eres tú?*") },
      ],
      placeholder: "¿…?",
    }),
    own("U14.L01.a06", "P02", "Your own question for a classmate (tú): where they live, what they do, what they like… Write one.", "¿Dónde vives?", tuQuestion, "With *tú* the verb ends in *-s*: *vives, trabajas, eres*.", {
      wrong: [{ answer: "¿Dónde vive?", ...tuUsted("That's *usted*. With a classmate: *¿Dónde vives?*") }],
      placeholder: "¿…?",
    }),
    own("U14.L01.a07", "P02", "Now a question for an older woman you've just met (usted). Write one.", "¿A qué se dedica?", udQuestion, "With *usted* the verb has no *-s*: *vive, trabaja, es, se dedica*.", {
      wrong: [{ answer: "¿A qué te dedicas?", ...tuUsted("With an older woman you don't know: *¿A qué se dedica?*") }],
      placeholder: "¿…?",
    }),
    turn("U14.L01.a08", "G06", "The receptionist asks you. Answer with your own details.", "Soy de Canadá, pero vivo en Puebla.", `^${words(3)}(?=.*${sp("soy de")})(?!.*${sp("es de")})${TEXT}$`, "*Soy de…*: origin goes with *ser*.", {
      scene: { kind: "dialogue", lines: [{ who: "Recepcionista", es: "¿De dónde es usted?" }] },
      wrong: [
        { answer: "Estoy de Canadá.", ...serEstar("Origin goes with *ser*: *Soy de Canadá.*") },
        { answer: "Es de Canadá.", ...person("*Es de* is «she/he is from». About you: *Soy de…*") },
      ],
    }),
    turn("U14.L01.a09", "G09", "Your classmate asks you.", "Tengo treinta años.", `^(?=.*${sp(`tengo (\\d+|${W}( y ${W})?) a[nñ]os`)})${TEXT}$`, "Age goes with *tener*: *Tengo … años.*", {
      scene: { kind: "dialogue", lines: [{ who: "Jun", es: "¿Cuántos años tienes?" }] },
      wrong: [
        { answer: "Soy treinta años.", ...serTener("Age goes with *tener*: *Tengo treinta años.*") },
        { answer: "Tienes treinta años.", ...person("*Tienes* is «you have». About you: *Tengo…*") },
      ],
    }),
    turn("U14.L01.a10", "G11", "The receptionist asks you.", "Soy maestra. Trabajo en una escuela.", `^(?=.*${sp(`(soy|trabajo|estudio|no trabajo|estoy jubilad[oa])`)})(?!.*${sp("(trabaja|eres|es)")})${TEXT}$`, "*Soy… / Trabajo en… / Estudio…*", {
      scene: { kind: "dialogue", lines: [{ who: "Recepcionista", es: "¿A qué se dedica?", en: "What do you do?" }] },
      wrong: [{ answer: "Trabaja en un hospital.", ...person("*Trabaja* is «she/he works». About you: *Trabajo…*") }],
    }),
    write("U14.L01.a11", "F42", "The receptionist: *¿Y su correo?* Write yours (or a made-up one).", ["Mi correo es ana.ruiz@correo.com"], "Emails without accent marks: *…@….com*.", {
      step: 6,
      activityType: "TS",
      pattern: "^(mi correo es |es )?[a-z0-9._-]+@[a-z0-9-]+(\\.[a-z]+)+$",
      wrong: [{ answer: "Mi correo es josé@correo.com", feedback: "Emails never take accent marks: *jose@…*", tag: "correo-tilde" }],
      placeholder: "Mi correo es…",
    }),
    turn(
      "U14.L01.a12",
      "G16",
      "You need to know which day the cooking workshop is. Ask the receptionist.",
      "¿Qué día es el taller?",
      `^(?=¿)(?=.*(qu[eé] d[ií]a|cu[aá]ndo|qu[eé] d[ií]as))(?!.*${sp(TU)})${TEXT}$`,
      "*¿Qué día es el taller? / ¿Cuándo es el taller?*",
      { scene: RECEPTION, wrong: [{ answer: "¿Qué día tienes el taller?", ...tuUsted("With the receptionist, no *tú*: *¿Qué día es el taller?*") }] },
    ),
    turn(
      "U14.L01.a13",
      "G06",
      "Your classmate Jun: *Hola, soy Jun. Soy de Corea, pero vivo en Puebla. ¿Y tú?* Answer: where you're from and where you live.",
      "Mucho gusto, Jun. Soy de Canadá y también vivo en Puebla.",
      `^(?=.*${sp("soy de")})(?=.*${sp("vivo en")})${TEXT}$`,
      "*Soy de… y vivo en…*: with *ser* for origin and *vivir* for where you live now.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Jun", es: "Hola, soy Jun. Soy de Corea, pero vivo en Puebla. ¿Y tú?" }] },
        wrong: [{ answer: "Soy de Canadá.", feedback: "And where you live? *Vivo en…*", tag: "respuesta-incompleta" }],
      },
    ),
    sayIt("U14.L01.a15", "P02", "At the reception desk: say out loud your name, where you're from and where you live, with *usted* if you ask anything back.", "Buenos días. Me llamo… Soy de… Vivo en…", ["linking"], "Your own details: *Me llamo… Soy de… Vivo en…* Ask back with *usted*: *¿Y usted?*"),
    wrapup("U14.L01.a14", ["Your answers stay the same; your questions change: *¿Cómo se llama?* (usted), *¿Cómo te llamas?* (tú).", "*Soy de* (origin), *tengo … años* (age), *vivo en, trabajo en*."], ["Next: presenting your family from a photo."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L02

const RELATIVE = "(papá|papa|mamá|mama|hermano|hermana|hijo|hija|primo|prima|tío|tio|tía|tia|abuelo|abuela|esposo|esposa|novio|novia|pareja|sobrino|sobrina|amigo|amiga|perro|perra|gato|gata)";
const RELATIVES = "(papás|papas|padres|hermanos|hermanas|hijos|hijas|primos|primas|tíos|tios|tías|tias|abuelos|abuelas|sobrinos|sobrinas|amigos|amigas|perros|gatos)";
/** A sentence about one of your people: a possessive or este/esta + a verb, possessive with the right number. */
const MY_PEOPLE = `^${words(3)}(?=.*${sp(`(mi|mis|nuestro|nuestra|nuestros|nuestras|este es|esta es|estos son|estas son)`)})(?=.*${sp("(tiene|tienen|se llama|se llaman|vive|viven|es|son|trabaja|trabajan|estudia|estudian)")})(?!.*${sp(`mi ${RELATIVES}`)})(?!.*${sp(`mis ${RELATIVE}`)})(?!.*${sp("esta es mi (papá|papa|hermano|hijo|primo|tío|tio|abuelo|esposo|novio)")})(?!.*${sp("este es mi (mamá|mama|hermana|hija|prima|tía|tia|abuela|esposa|novia)")})${TEXT}$`;

const L02: Lesson = {
  id: "U14.L02",
  slug: "u14-l02",
  title: "Una foto familiar",
  profile: "ES",
  minutes: "8–10",
  objective: "Present your family or the people close to you from a photo: who they are, how they're related to you, their age and one more detail; answer a friend's questions about them.",
  version: "1",
  after: ["U14.L01"],
  activities: [
    {
      id: "U14.L02.a01",
      kind: "explain",
      step: 1,
      title: "Mi, mis, tiene",
      concepts: ["G18", "G09", CARD.papas, CARD.primo, CARD.prima, CARD.tio, CARD.tia, CARD.mayor, CARD.menor, CARD.pareja],
      blocks: [
        { kind: "text", text: "To talk about your people you need *mi / mis* and *tiene*: *Mi hermana tiene treinta años. Mis papás viven en Texas.* *Mi* becomes *mis* when the people are more than one: it depends on them, not on you." },
        {
          kind: "examples",
          items: [
            { es: "Esta es mi mamá. Se llama Teresa.", en: "This is my mom (*esta* for a woman)." },
            { es: "Este es mi hermano mayor.", en: "This is my older brother (*este* for a man)." },
            { es: "Estos son mis primos.", en: "These are my cousins." },
            { es: "mis papás · mi pareja · mi novio, mi novia", en: "my parents (usual in Mexico) · my partner · my boyfriend, girlfriend" },
          ],
        },
        { kind: "text", text: "*Su* can mean his, her, their or your (*usted*). *Mis padres* is correct too and sounds a bit more formal. You choose who you present (friends, a partner, a pet): no private details needed." },
        { kind: "note", text: SPEAKING_NOTE },
      ],
    },
    check("U14.L02.a02", "G18", "Which is right?", ["mis hermanos", "mi hermanos"], 0, "More than one brother: *mis hermanos*.", { wrong: { 1: possNumber("Two or more people: *mis*.") } }),
    pick("U14.L02.a03", "G19", "Pointing at your dad in the photo:", ["Este es mi papá.", "Esta es mi papá."], 0, "*Este* for a man, *esta* for a woman.", { wrong: { 1: demo("*Esta* points to a woman. Your dad: *Este es mi papá.*") } }),
    bank("U14.L02.a15", "basico-familia-y-personas-tio", "From the family tree: your mom's brother is your…", ["primo", "abuelo", "tío"], 2, "Your parents' brother is your *tío*; his children are your *primos*."),
    say("U14.L02.a04", "*Escribe* the family word.", ["tío", "mi tío", "el tío"], CARD.tio, "*mi tío*.", { cue: "your mother's brother" }),
    say("U14.L02.a05", "*Escribe* the family word.", ["prima", "mi prima", "la prima"], CARD.prima, "*mi prima*.", { cue: "your aunt's daughter" }),
    say("U14.L02.a06", "*Escribe* the family word (the usual one in Mexico).", ["papás", "mis papás", "los papás"], CARD.papas, "*mis papás*.", {
      cue: "your parents",
      accepted: [
        { answer: "padres", feedback: "Correct, and a bit more formal. In Mexico *mis papás* is usual.", tag: "variante" },
        { answer: "mis padres", feedback: "Correct, and a bit more formal. In Mexico *mis papás* is usual.", tag: "variante" },
      ],
    }),
    write("U14.L02.a07", "G18", "Lupita's family: *Lupita vive con ___ dos hijos.* (*su* or *sus*?)", ["sus"], "Two children: *sus hijos*.", { wrong: [{ answer: "su", ...possNumber("*Hijos* is plural: *sus hijos*.") }], placeholder: "…" }),
    write("U14.L02.a08", "G18", "*___ hermana Claudia es doctora.* (Lupita's sister)", ["Su"], "One sister: *su hermana*.", { wrong: [{ answer: "Sus", ...possNumber("One sister: *su hermana*.") }], placeholder: "…" }),
    own("U14.L02.a09", "G18", "Your photo (real or imagined). One person: who they are and their age.", "Esta es mi mamá. Se llama Teresa y tiene sesenta y dos años.", MY_PEOPLE, "*Este es / Esta es mi…* + *se llama… / tiene … años*.", {
      wrong: [
        { answer: "Mis hermana se llama Ana.", ...possNumber("One sister: *mi hermana*.") },
        { answer: "Esta es mi papá.", ...demo("For a man: *Este es mi papá.*") },
      ],
    }),
    own("U14.L02.a10", "G18", "Another person, or several: where they live or what they do.", "Mis papás viven en Texas.", `^${notCopy("Esta es mi mamá. Se llama Teresa y tiene sesenta y dos años")}${MY_PEOPLE.slice(1)}`, "*Mis papás viven… / Mi hermano trabaja…*", {
      wrong: [{ answer: "Mi hermanos viven en Toronto.", ...possNumber("More than one: *mis hermanos*.") }],
    }),
    turn("U14.L02.a11", "G09", "Your friend asks about the photo.", "Tengo dos hermanos.", `^(?=.*${sp("(tengo|no tengo|soy hij[oa] [uú]nic[oa])")})(?!.*${sp("tienes")})${TEXT}$`, "*Tengo… / No tengo hermanos.*", {
      scene: { kind: "dialogue", lines: [{ who: "Amigo", es: "¿Cuántos hermanos tienes?" }] },
      wrong: [{ answer: "Tienes dos hermanos.", ...person("About you: *Tengo dos hermanos.*") }],
    }),
    turn("U14.L02.a12", "G18", "Your friend points at someone.", "Es mi prima Sofía.", `^${words(2)}(?=.*${sp("(es|se llama)")})(?=.*${sp("(mi|nuestra|nuestro)")})(?!.*${sp("(su|tu)")})${TEXT}$`, "*Es mi…*: *mi* for yours.", {
      scene: { kind: "dialogue", lines: [{ who: "Amigo", es: "¿Quién es la muchacha de la foto?" }] },
      wrong: [{ answer: "Es su prima Sofía.", feedback: "*Su* is his, her, your (usted). Yours: *mi prima*.", tag: "posesivo-persona" }],
    }),
    turn("U14.L02.a13", "G16", "Ask your friend a question back: do they have brothers or sisters?", "¿Y tú tienes hermanos?", `^(?=¿)(?=.*tienes)(?=.*herman)${TEXT}$`, "*¿Y tú tienes hermanos?*", {
      wrong: [{ answer: "¿Tengo hermanos?", ...person("Asking a friend: *¿Tienes hermanos?*") }],
    }),
    sayIt("U14.L02.a16", "G19", "Point at a photo of people close to you (or picture one) and present two of them out loud.", "Esta es mi hermana. Tiene treinta años. Estos son mis tíos.", ["linking"], "For example: *Esta es mi hermana. Tiene treinta años.* *mi* for one, *mis* for several."),
    wrapup("U14.L02.a14", ["*mi / mis*: it depends on the people: *mi hermana, mis hermanas*.", "*Este es* (a man), *esta es* (a woman), *estos son* (several)."], ["Next: describing someone so others recognise them."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L03

const ARRIVALS: Block = {
  kind: "sign",
  style: "street",
  lines: [
    "1 · a tall woman, short curly hair, glasses",
    "2 · a tall woman, long curly hair, glasses",
    "3 · a short woman, short curly hair, glasses",
    "4 · a tall woman, short curly hair, no glasses",
    "5 · a tall man, short curly hair, glasses",
    "6 · a tall woman, short straight hair, glasses",
  ],
  caption: "The arrivals hall: six people. Your cousin is number 1.",
};
/** Agreement slips the rules can see: *el pelo negra*, *los ojos azul*. */
const HAIR_EYES = `(?!.*el pelo (muy )?${W}a([ ,.!]|$))(?!.*los ojos (muy )?(azul|verde|negro|caf[eé]|gris)([ ,.!]|$))`;

const L03: Lesson = {
  id: "U14.L03",
  slug: "u14-l03",
  title: "Describe a alguien",
  profile: "ES",
  minutes: "8–10",
  objective: "Describe a person in writing (looks and character) so that someone else can pick them out from several people.",
  version: "1",
  after: ["U14.L02"],
  activities: [
    {
      id: "U14.L03.a01",
      kind: "explain",
      step: 1,
      title: "Es, tiene, usa",
      concepts: ["G04", "G06", "G09", CARD.serio, CARD.amable, CARD.platicador, CARD.pelo, CARD.lentes],
      blocks: [
        { kind: "text", text: "A good description picks the features that make this person different from the others. Three frames: *Es alta. Es simpático.* — *Tiene el pelo corto. Tiene los ojos verdes.* — *Usa lentes. Tiene barba.* The describing word agrees with the person (*es alta*) or with *pelo* and *ojos* (*el pelo negro, los ojos cafés*)." },
        {
          kind: "examples",
          items: [
            { es: "Es alta y delgada. Tiene el pelo chino y corto. Usa lentes.", en: "" },
            { es: "Es muy platicadora.", en: "She's very talkative (common in Mexico)." },
            { es: "Es serio, pero muy amable.", en: "He's serious, but very kind." },
            { es: "una señora mayor", en: "an older lady (kinder than *vieja*)" },
          ],
        },
        { kind: "note", text: "Prefer neutral features: height, hair, glasses. Words about weight or skin colour (*gordito, güero, moreno, chaparro*) are common in Mexico and often affectionate, but they carry social weight: avoid them with people you don't know. In Spain glasses are *gafas*; in Mexico, *lentes*." },
      ],
    },
    check("U14.L03.a02", "G04", "*Mi prima es ___.* (tall)", ["alta", "alto"], 0, "A woman: *alta*.", { wrong: { 1: agree("Your cousin is a woman: *alta*.") } }),
    bank("U14.L03.a13", "medio-adjetivos-utiles-1-platicador", "*Mis primos son ___.* (talkative)", ["platicadores", "platicadoras", "platicador"], 0, "*primos* is masculine plural: *platicadores*.", { wrong: { 1: { feedback: "*primos* is masculine: *platicadores*.", tag: "concordancia-adj" }, 2: { feedback: "Several cousins: plural.", tag: "concordancia-adj" } } }),
    write("U14.L03.a03", "G04", "*Tiene los ojos ___.* (green)", ["verdes"], "*los ojos verdes*: plural, like *ojos*.", { wrong: [{ answer: "verde", ...agree("*Ojos* is plural: *verdes*.") }], placeholder: "…" }),
    write("U14.L03.a04", "G04", "*Tiene el pelo ___.* (black)", ["negro"], "*el pelo negro*: like *pelo*, masculine.", { wrong: [{ answer: "negra", ...agree("*Pelo* is masculine: *negro*.") }], placeholder: "…" }),
    say("U14.L03.a05", "*Escribe* the describing word.", ["platicadora"], CARD.platicador, "*platicadora*: talkative, a word you'll hear a lot in Mexico.", {
      cue: "talkative (a woman)",
      wrong: [{ answer: "platicador", ...agree("For a woman: *platicadora*.") }],
    }),
    say("U14.L03.a06", "*Escribe* the describing word.", ["serio"], CARD.serio, "*serio*.", { cue: "serious (a man)", wrong: [{ answer: "seria", ...agree("For a man: *serio*.") }] }),
    say("U14.L03.a07", "*Escribe* the describing word.", ["amable"], CARD.amable, "*amable*: the same for a man and a woman.", { cue: "kind, friendly" }),
    pick("U14.L03.a08", CARD.mayor, "Describing an older lady politely:", ["Es una señora mayor.", "Es una señora vieja."], 0, "*Mayor* is kinder than *vieja*.", {
      wrong: { 1: { feedback: "Understood, but *mayor* is kinder: *una señora mayor*.", tag: "registro-descripcion" } },
    }),
    turn(
      "U14.L03.a09",
      "G04",
      "Your friend is picking up your cousin at the airport and has never met her. Describe her so he can tell her apart from the other five.",
      "Es alta. Tiene el pelo chino y corto, y usa lentes.",
      `^(?=.*${sp("alta")})(?=.*${sp("chino")})(?=.*${sp("corto")})(?=.*${sp("(lentes|anteojos)")})(?!.*${sp("(alto|baja|bajo|largo|lacio|china|corta)")})(?!.*es (el )?pelo)(?!.*est[aá] alta)${HAIR_EYES}${TEXT}$`,
      "She's the only one who is tall, with short curly hair and glasses: four features rule out the other five.",
      {
        scene: ARRIVALS,
        wrong: [
          { answer: "Es alto, tiene el pelo chino y corto y usa lentes.", ...agree("Your cousin is a woman: *alta*.") },
          { answer: "Es alta y tiene el pelo china y corta. Usa lentes.", ...agree("*Pelo* is masculine: *chino, corto*.") },
          { answer: "Es alta y es pelo chino y corto. Usa lentes.", ...serTener("Hair goes with *tener*: *tiene el pelo chino*.") },
          { answer: "Es alta y usa lentes.", feedback: "Numbers 2, 5 and 6 fit too. Add her hair: *chino y corto*.", tag: "rasgo-distintivo" },
        ],
      },
    ),
    turn("U14.L03.a10", "G09", "Your friend writes back.", "Tiene el pelo corto.", `^(?=.*corto)(?!.*(larg|corta))${TEXT}$`, "*(Tiene el pelo) corto.*", {
      scene: { kind: "dialogue", lines: [{ who: "Amigo", es: "¿Tiene el pelo largo o corto?" }] },
      wrong: [{ answer: "Tiene el pelo corta.", ...agree("*Pelo* is masculine: *corto*.") }],
    }),
    own(
      "U14.L03.a11",
      "G04",
      "Describe someone you know (or invent someone), with at least three features: *es…, tiene…, usa…*",
      "Mi amigo Rubén no es muy alto. Tiene bigote y el pelo canoso. Es serio, pero muy amable.",
      `^${words(6)}(?=.*${pre("es")} (muy |un poco |bastante )?${W})(?=.*(tiene (el pelo|los ojos|barba|bigote|una|un)|usa lentes))(?!.*es (el )?pelo)${HAIR_EYES}${TEXT}$`,
      "*Es* + describing word; *tiene el pelo / los ojos…*; *usa lentes*. The describing word agrees.",
      {
        wrong: [
          { answer: "Mi hermana es alta. Tiene los ojos azul y es simpática.", ...agree("*Ojos* is plural: *azules*.") },
          { answer: "Mi tío es pelo corto y es simpático.", ...serTener("Hair goes with *tener*: *tiene el pelo corto*.") },
        ],
      },
    ),
    sayIt("U14.L03.a14", "G04", "Describe someone you know out loud, so a friend could pick them out: looks and character.", "Mi prima es alta y tiene el pelo largo. Es muy platicadora.", ["linking"], "For example: *Mi prima es alta y tiene el pelo largo. Es muy platicadora.* Adjectives agree with the person."),
    wrapup("U14.L03.a12", ["*Es alta. Tiene el pelo corto. Usa lentes.*", "The describing word agrees: *alta, el pelo negro, los ojos verdes*.", "Neutral features with people you don't know."], ["Next: your home, by message."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L04

const PLAN: Block = {
  kind: "sign",
  style: "street",
  lines: ["El depa de Iván", "Sala: un sillón, un escritorio", "Cocina: una estufa, un refri", "Dos recámaras; el baño está entre las recámaras", "El clóset está en la recámara grande"],
  caption: "A floor plan.",
};
const HAY_GOOD = `(?=.*${pre("hay")} ${W})(?!.*${pre("hay")} (el|la|los|las|mi|mis|tu|tus|su|sus)( |$))`;
const ESTA_GOOD = `(?!.*${pre("(está|esta|están|estan)")} (un|una|unos|unas|dos|tres)( |$))(?!.*${sp("de el")})`;

const L04: Lesson = {
  id: "U14.L04",
  slug: "u14-l04",
  title: "Mi casa por mensaje",
  profile: "ES",
  minutes: "8–10",
  objective: "Describe your home by message (which rooms there are, what's in them and where things are) and answer where something is.",
  version: "1",
  after: ["U14.L03"],
  activities: [
    {
      id: "U14.L04.a01",
      kind: "explain",
      step: 1,
      title: "First hay, then está",
      concepts: ["G20", "G22", CARD.sillon, CARD.escritorio, CARD.estufa, CARD.closet, CARD.escalera, CARD.chico, CARD.depa, CARD.recamara],
      blocks: [
        { kind: "text", text: "First say what there is (*hay*), then where it is (*está*). *En mi depa hay dos recámaras. El baño está al lado de la cocina.* Use *hay* with *un/una*, a number or nothing; use *está* with *el/la* or a name." },
        {
          kind: "examples",
          items: [
            { es: "el sillón · el escritorio · la estufa · el clóset · la escalera", en: "armchair · desk · stove (Mexico) · closet · stairs" },
            { es: "Mi depa es chico pero bonito.", en: "My flat is small but nice (*chico* is common in Mexico; *pequeño* too)." },
            { es: "al lado del baño (de + el = del)", en: "next to the bathroom" },
          ],
        },
        { kind: "text", text: "A message has a greeting, the description and a closing (*¡Te espero!, Nos vemos el viernes*). *Depa* is informal and very common with friends; in an ad or a form, *departamento*." },
      ],
    },
    build("U14.L04.a02", "G20", "Put the message in order.", ["¡Hola, Marta!", "Mi depa es chico pero bonito.", "Hay una sala, una cocina y dos recámaras.", "Tu recámara está al lado del baño.", "¡Nos vemos el viernes!"], "Greeting, what there is, where it is, closing."),
    write("U14.L04.a03", "G20", "*En la cocina ___ un refri nuevo.* (*hay* or *está*?)", ["hay"], "*un refri*: something new to the reader, so *hay*.", { wrong: [{ answer: "está", ...hayEsta("With *un*: *hay un refri*.") }], placeholder: "…" }),
    write("U14.L04.a04", "G20", "*El baño ___ al lado de la cocina.*", ["está"], "*el baño*: a definite thing, so *está*.", { wrong: [{ answer: "hay", ...hayEsta("With *el*: *el baño está…*") }], placeholder: "…" }),
    write("U14.L04.a05", "G20", "*En mi depa ___ dos baños.*", ["hay"], "A number: *hay dos baños*.", { wrong: [{ answer: "están", ...hayEsta("A number presents them: *hay dos baños*.") }], placeholder: "…" }),
    write("U14.L04.a06", "G20", "*Las recámaras ___ arriba.*", ["están"], "*las recámaras*: *están*.", { wrong: [{ answer: "hay", ...hayEsta("With *las*: *las recámaras están…*") }], placeholder: "…" }),
    say("U14.L04.a07", "*Escribe* the word, with *el* or *la*.", ["la estufa", "estufa"], CARD.estufa, "*la estufa*.", { cue: "stove (in Mexico)" }),
    say("U14.L04.a08", "*Escribe* the word, with *el* or *la*.", ["el sillón", "sillón"], CARD.sillon, "*el sillón*.", { cue: "armchair" }),
    say("U14.L04.a09", "*Escribe* the word, with *el* or *la*.", ["el clóset", "clóset"], CARD.closet, "*el clóset*.", {
      cue: "closet, wardrobe",
      accepted: [
        { answer: "el armario", feedback: "Right in Spain. In Mexico, *el clóset*.", tag: "variante" },
        { answer: "armario", feedback: "Right in Spain. In Mexico, *el clóset*.", tag: "variante" },
      ],
    }),
    own("U14.L04.a10", "G20", "Iván's floor plan. One sentence with *hay*.", "En la sala hay un sillón y un escritorio.", `^${words(3)}${HAY_GOOD}${TEXT}$`, "*hay* + *un/una*, a number or a plural.", {
      scene: PLAN,
      wrong: [{ answer: "Hay el sillón en la sala.", ...hayEsta("*Hay* doesn't take *el*: *Hay un sillón en la sala.*") }],
    }),
    own("U14.L04.a11", "G22", "One sentence with *está* or *están* and a place word.", "El baño está entre las recámaras.", `^${words(3)}(?=.*${pre("(está|esta|están|estan)")} (al lado|enfrente|cerca|lejos|sobre|debajo|en|entre|arriba|abajo|junto)( |$))${ESTA_GOOD}${TEXT}$`, "*El clóset está en…, el baño está al lado de…*", {
      scene: PLAN,
      wrong: [
        { answer: "Está una estufa en la cocina.", ...hayEsta("To present something: *Hay una estufa en la cocina.*") },
        { answer: "El escritorio está al lado de el sillón.", feedback: "*de + el = del*: *al lado del sillón*.", tag: "del" },
      ],
    }),
    {
      ...turn(
        "U14.L04.a12",
        "G20",
        "A friend is staying with you this weekend. Write a message (30–50 words) so they know your home: a greeting, what there is (*hay*, at least three times), where things are (*está*, at least twice), and a goodbye.",
        "¡Hola, Marta! Mi depa es chico pero bonito. Hay una sala, una cocina y dos recámaras. Tu recámara está al lado del baño. En la cocina hay un refri y en la sala hay un sillón. El metro está cerca. ¡Nos vemos el viernes!",
        `^${words(28)}(?!(\\S+ ){60})(?=¡?${HELLO})(?=(.*?${sp("hay")}){3})(?=(.*?${sp("(está|esta|están|estan)")}){2})${HAY_GOOD}${ESTA_GOOD}(?=.*${BYE}[^.!?]*[!.]*$)${TEXT}$`,
        "What counts: *hay* three times and *está* twice, used correctly, with a greeting and a goodbye.",
        {
          long: true,
          placeholder: "¡Hola! …",
          wrong: [
            copied("¡Hola, Marta! Mi depa es chico pero bonito. Hay una sala, una cocina y dos recámaras. Tu recámara está al lado del baño. ¡Nos vemos el viernes!", "That's the example from the start. *Escribe* about your home."),
          ],
        },
      ),
    },
    turn("U14.L04.a13", "G20", "Your friend asks.", "Sí, hay wifi. La contraseña está en el refri.", `^${words(2)}(?=.*${sp("(hay|tengo|tenemos)")})(?!.*${pre("está")} wifi)${TEXT}$`, "*Sí, hay wifi. / No, no hay.*", {
      scene: { kind: "dialogue", lines: [{ who: "Amiga", es: "¿Hay wifi?" }] },
      wrong: [{ answer: "Sí, está wifi.", ...hayEsta("To say it exists: *Sí, hay wifi.*") }],
    }),
    turn("U14.L04.a14", "G22", "Your friend asks.", "En la calle, enfrente de la casa.", `^${words(2)}(?=.*${sp("(en|enfrente|al lado|cerca|aquí|aqui|afuera|atrás|atras|junto)")})${ESTA_GOOD}${TEXT}$`, "*En la calle, enfrente de… / Está…*", {
      scene: { kind: "dialogue", lines: [{ who: "Amiga", es: "¿Y dónde dejo el carro?", en: "And where do I leave the car?" }] },
    }),
    wrapup("U14.L04.a15", ["*hay* presents what exists (*hay un refri*); *está* says where a known thing is (*el baño está…*).", "*de + el = del*."], ["Next: asking and answering about your day."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L05

const TU_ROUTINE = "(llegas|comes|desayunas|cenas|trabajas|sales|regresas|estudias|duermes|terminas|vas|te levantas|empiezas|haces|tomas|lees|caminas|descansas|cocinas|entras|juegas)";
const MY_DAY = "Normalmente desayuno a las siete. Trabajo de nueve a cinco. En la tarde voy al gimnasio y en la noche ceno con mi esposo. Los domingos no trabajo: leo y descanso.";
const TIME_EXPR = `(a las|a la una|al mediod[ií]a|en la ma[nñ]ana|en la tarde|en la noche|por la (ma[nñ]ana|tarde|noche)|${DAYS}|los fines de semana|normalmente|siempre|a veces|nunca|primero|despu[eé]s|luego|de \\S+ a \\S+)`;

const L05: Lesson = {
  id: "U14.L05",
  slug: "u14-l05",
  title: "¿Y tú qué haces?",
  profile: "ES",
  minutes: "10–12",
  objective: "Ask and answer about daily routines in a written exchange, with your own questions and unrehearsed answers, and write the Journal entry «Mi día».",
  version: "1",
  after: ["U14.L04"],
  activities: [
    {
      id: "U14.L05.a01",
      kind: "explain",
      step: 1,
      title: "You ask too",
      concepts: ["G16", "G11", "G12", "G13", CARD.normalmente, CARD.siempre, CARD.aVeces, CARD.descansar, CARD.gimnasio, CARD.finDeSemana],
      blocks: [
        { kind: "text", text: "A conversation isn't only answering: you ask too. The question word goes first, then the verb: *¿A qué hora comes? ¿Dónde trabajas? ¿Qué haces los domingos?* Notice the switch: the question has *-s* (*trabajas*); your answer has *-o* (*trabajo*)." },
        {
          kind: "examples",
          items: [
            { es: "—¿A qué hora comes? —A las dos.", en: "Short answers are natural." },
            { es: "normalmente · siempre · a veces", en: "usually · always · sometimes" },
            { es: "en la mañana · en la tarde · en la noche", en: "in Mexico (*por la mañana* is also correct)" },
            { es: "Como a las nueve.", en: "Around nine (here *como* isn't *comer*)." },
          ],
        },
        { kind: "note", text: `If you don't understand: *¿Mande? ¿Más despacio, por favor?* ${SPEAKING_NOTE}` },
      ],
    },
    tiles("U14.L05.a15", "G11", "*Trabajo en un hospital.* Now ask your friend the same, with the tiles.", ["¿Trabajas", "en", "un", "hospital?"], "*yo trabajo → tú trabajas*: *¿Trabajas en un hospital?*"),
    write("U14.L05.a02", "G16", "Complete the question: *¿___ hora comes?*", ["A qué"], "*¿A qué hora…?*: with *a*.", { wrong: [{ answer: "Qué", feedback: "Time questions start with *a*: *¿A qué hora comes?*", tag: "hora-a" }], placeholder: "…" }),
    write("U14.L05.a03", "G16", "*¿___ trabajas?* (where)", ["Dónde"], "*¿Dónde trabajas?*", { placeholder: "…" }),
    form("U14.L05.a04", "G12", "comer", "to eat", "tú", "comes", "*tú comes*."),
    form("U14.L05.a05", "G13", "hacer", "to do", "tú", "haces", "*tú haces*: *¿Qué haces los domingos?*", { wrong: [{ answer: "hago", ...person("*Hago* is yo. For tú: *haces*.") }] }),
    own("U14.L05.a06", "G16", "Your own question to find out when someone does something in their day.", "¿A qué hora llegas al trabajo?", `^(?=¿)(?=.*a qu[eé] hora)(?=.*${sp(TU_ROUTINE)})${TEXT}$`, "*¿A qué hora* + a *tú* form?", {
      wrong: [
        { answer: "¿Qué hora comes?", feedback: "*¿A qué hora comes?*: with *a*.", tag: "hora-a" },
        { answer: "¿A qué hora como?", ...person("*Como* is «I eat». Asking someone: *¿A qué hora comes?*") },
      ],
      placeholder: "¿…?",
    }),
    own("U14.L05.a07", "G16", "A question about what someone does at weekends or in the evening.", "¿Qué haces los sábados?", `^(?=¿)(?=.*qu[eé] )(?=.*${sp("(haces|te gusta|vas a hacer|vas)")})${TEXT}$`, "*¿Qué haces…?*", {
      wrong: [{ answer: "¿Qué hago los sábados?", ...person("Asking someone: *¿Qué haces…?*") }],
      placeholder: "¿…?",
    }),
    own("U14.L05.a08", "G16", "A question with *dónde*.", "¿Dónde comes normalmente?", `^(?=¿)(?=.*d[oó]nde)(?=.*${sp(TU_ROUTINE)})(?!.*d[oó]nde t[uú] )${TEXT}$`, "*¿Dónde* + a *tú* form?", {
      accepted: [
        { answer: "¿Dónde tú trabajas?", feedback: "Understood; in Mexico the usual order is *¿Dónde trabajas (tú)?*", tag: "orden-pregunta" },
        { answer: "¿Dónde tú comes?", feedback: "Understood; in Mexico the usual order is *¿Dónde comes (tú)?*", tag: "orden-pregunta" },
      ],
      placeholder: "¿…?",
    }),
    turn("U14.L05.a09", "G11", "A colleague asks you.", "No, no trabajo los sábados.", `^(?=.*${sp(`(${YO_ANY.slice(1, -1)}|no|s[ií])`)})(?!.*${sp("(trabajas|descansas|estudias)")})${TEXT}$`, "*Sí, trabajo… / No, no trabajo…*", {
      scene: { kind: "dialogue", lines: [{ who: "Valeria", es: "¿Trabajas los sábados?" }] },
      wrong: [{ answer: "Sí, trabajas.", ...person("About you: *Sí, trabajo.*") }],
    }),
    turn("U14.L05.a10", "G25", "She asks.", "Como a las dos.", `^(?=.*(a la una|a las ${W}|a las \\d|al mediod[ií]a|como a|de \\S+ a))(?!.*${sp("comes")})${TEXT}$`, "*(Como) a las dos.*", {
      scene: { kind: "dialogue", lines: [{ who: "Valeria", es: "¿A qué hora comes?" }] },
      wrong: [{ answer: "Comes a las dos.", ...person("About you: *Como a las dos.*") }],
    }),
    turn("U14.L05.a11", "G13", "She asks.", "Descanso y leo. A veces voy al cine.", `^(?=.*${sp(YO_ANY)})(?!.*${sp("(haces|descansas|vas|lees)")})${TEXT}$`, "Answer with *yo* forms: *descanso, voy, hago…*", {
      scene: { kind: "dialogue", lines: [{ who: "Valeria", es: "¿Y qué haces los domingos?" }] },
      wrong: [{ answer: "Descansas y lees.", ...person("About you: *Descanso y leo.*") }],
    }),
    turn(
      "U14.L05.a12",
      "G25",
      "You and Valeria want to have lunch together once a week. You eat at 1 every day, but on Tuesdays you have a class at 1. Read her message and propose a day and a time that work for both.",
      "¿Comemos el jueves a la una?",
      `^(?=.*jueves)(?=.*(la una|1(:00)?|13))(?!.*martes)${TEXT}$`,
      "Valeria eats at 1 on Tuesdays and Thursdays; you can't on Tuesday. So: Thursday at one.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Valeria", es: "Los martes y los jueves como a la una. Los otros días como a las tres. ¿Qué día puedes?" }] },
        wrong: [{ answer: "¿El martes a la una?", feedback: "On Tuesdays you have a class at 1. Thursday works for both.", tag: "acuerdo" }],
      },
    ),
    journal(
      "U14.L05.a13",
      "G11",
      "Journal, «Mi día» (30–50 words): your normal day, with at least four verbs with *yo* and two time expressions (*a las…, en la tarde, los domingos…*).",
      "Normalmente me levanto a las seis y media. Desayuno café y fruta. Trabajo en una oficina de ocho a cuatro. En la tarde camino en el parque con mi perro y en la noche cocino. Los sábados voy al tianguis con mi hermana.",
      `^${notCopy(MY_DAY)}${words(28)}(?!(\\S+ ){60})(?=(.*?${sp(YO_ANY)}){4})(?=(.*?${TIME_EXPR}){2})${TEXT}$`,
      "What counts: four *yo* verbs and two time expressions. It's kept in your Journal.",
      { wrong: [copied(MY_DAY, "That's the example. *Escribe* your own day.")] },
    ),
    wrapup("U14.L05.a14", ["Question word + *tú* form: *¿A qué hora comes?*; answer with *yo*: *Como a las dos.*", "*normalmente, siempre, a veces; en la mañana / tarde / noche*."], ["Next: ordering politely."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L06

/** An order with a polite chunk, without the calque *¿Puedo tener…?* or *una agua*. */
const ORDER = `(?!.*puedo tener)(?!.*una agua)(?!.*${pre("dame")})`;

const L06: Lesson = {
  id: "U14.L06",
  slug: "u14-l06",
  title: "Pedir con cortesía",
  profile: "GR",
  minutes: "7–9",
  objective: "Order food, drinks and the bill with polite chunks, and choose the right one for a waiter or for a friend.",
  version: "1",
  after: ["U14.L05"],
  activities: [
    {
      id: "U14.L06.a01",
      kind: "explain",
      step: 1,
      title: "¿Me da…? ¿Me trae…? Quisiera…",
      concepts: ["P05", "G13", CARD.paraLlevar, CARD.cuenta, CARD.comidaCorrida, CARD.aguaDeJamaica],
      blocks: [
        { kind: "text", text: "In Mexico, the most common way to order is a question: *¿Me da un café, por favor?* (literally «do you give me…?»). *¿Me trae…?* asks someone to bring something to your table. *Quiero…* is fine but more direct, so add *por favor* and a friendly tone. *Quisiera…* is extra polite; learn it as a set phrase." },
        {
          kind: "examples",
          items: [
            { es: "Joven, ¿qué hay de comer?", en: "" },
            { es: "¿Me da una comida corrida y un agua de jamaica, por favor?", en: "*un agua*, like *el agua*" },
            { es: "¿Me trae la cuenta, por favor?", en: "" },
            { es: "Dos tacos para llevar, por favor.", en: "to go (*para comer aquí* or *para aquí*: to eat in)" },
            { es: "¿Me pasas la sal?", en: "at home, to a friend (tú)" },
          ],
        },
        { kind: "note", text: "Avoid *¿Puedo tener…?*: it's a word-for-word copy of «Can I have…?». *Dame…* (tú) sounds abrupt with a waiter you don't know. You'll also hear *¿Me regala…?*, polite and regional." },
      ],
    },
    check("U14.L06.a02", "P05", "Which is the usual polite way to order in Mexico?", ["¿Me da un café, por favor?", "¿Puedo tener un café?"], 0, "*¿Me da…?* is the everyday polite order.", { wrong: { 1: calque("That copies English. In Spanish: *¿Me da un café, por favor?*") } }),
    pick("U14.L06.a03", "P05", "To a waiter you don't know:", ["¿Me trae más tortillas, por favor?", "Dame más tortillas."], 0, "*¿Me trae…?* is *usted* and polite.", { wrong: { 1: tuUsted("*Dame* is *tú* and abrupt here: *¿Me trae más tortillas, por favor?*") } }),
    pick("U14.L06.a04", "P05", "At home, to a friend:", ["¿Me pasas la sal?", "¿Me trae la sal, por favor?"], 0, "With a friend, *tú*: *¿Me pasas…?*", { wrong: { 1: tuUsted("Polite, but that's how you speak to a waiter. To a friend: *¿Me pasas la sal?*") } }),
    build("U14.L06.a05", "P05", "Build the order.", ["¿Me", "da", "una", "comida", "corrida,", "por", "favor?"], "*¿Me da una comida corrida, por favor?*"),
    write("U14.L06.a06", CARD.aguaDeJamaica, "Order an agua de jamaica with *¿Me da…?*", ["¿Me da un agua de jamaica, por favor?", "¿Me da un agua de jamaica?"], "*un agua de jamaica*: *un*, like *el agua*.", {
      wrong: [{ answer: "¿Me da una agua de jamaica, por favor?", feedback: "*Agua* takes *un*: *un agua de jamaica*.", tag: "el-agua" }],
      placeholder: "¿Me da…?",
    }),
    write("U14.L06.a07", CARD.cuenta, "Ask the waiter for the bill, politely.", ["¿Me trae la cuenta, por favor?", "¿Me da la cuenta, por favor?", "La cuenta, por favor."], "*¿Me trae la cuenta, por favor?*", {
      wrong: [
        { answer: "Quiero la cuenta.", feedback: "Add a polite chunk: *¿Me trae la cuenta, por favor?*", tag: "pedir-cortesia" },
        { answer: "¿Puedo tener la cuenta?", ...calque("*¿Me trae la cuenta, por favor?*") },
      ],
      placeholder: "…",
    }),
    write("U14.L06.a08", CARD.paraLlevar, "Two tacos to go, please.", ["Dos tacos para llevar, por favor.", "¿Me da dos tacos para llevar, por favor?", "¿Me da dos tacos para llevar?", "Dos tacos para llevar."], "*para llevar* = to go.", { placeholder: "…" }),
    own("U14.L06.a09", "P05", "Table 1: a woman wants a *sopa de fideo* and an *agua de horchata*. Write her order with *¿Me da…?*", "¿Me da una sopa de fideo y un agua de horchata, por favor?", `^(?=.*me da)(?=.*sopa)(?=.*horchata)${ORDER}${TEXT}$`, "*¿Me da una sopa… y un agua de horchata, por favor?*", {
      wrong: [
        { answer: "¿Me da una sopa de fideo y una agua de horchata, por favor?", feedback: "*un agua de horchata*.", tag: "el-agua" },
        { answer: "¿Puedo tener una sopa de fideo y un agua de horchata?", ...calque("*¿Me da…?*") },
      ],
    }),
    own("U14.L06.a10", "P05", "Table 2: a man wants a *comida corrida* and *más tortillas*. Write his order with *¿Me trae…?*", "¿Me trae una comida corrida y más tortillas, por favor?", `^(?=.*me trae)(?=.*comida corrida)(?=.*tortillas)${ORDER}${TEXT}$`, "*¿Me trae una comida corrida y más tortillas, por favor?*", {
      wrong: [{ answer: "Dame una comida corrida y más tortillas.", ...tuUsted("To a waiter: *¿Me trae…?*") }],
    }),
    own("U14.L06.a11", "P05", "Table 3: you want a coffee and a *pan dulce*. Write your order with *Quisiera…*", "Quisiera un café y un pan dulce, por favor.", `^(?=.*quisiera)(?=.*caf[eé])(?=.*pan)${ORDER}${TEXT}$`, "*Quisiera un café y un pan dulce, por favor.*", {
      wrong: [{ answer: "Quiero un café y un pan dulce.", feedback: "This one with *Quisiera…*, the extra-polite chunk.", tag: "bloque" }],
    }),
    own("U14.L06.a12", "P05", "Your table has no tortillas. Ask for some, politely.", "¿Me trae unas tortillas, por favor?", `^(?=.*tortillas)(?=.*${POLITE})${ORDER}${TEXT}$`, "*¿Me trae (unas / más) tortillas, por favor?*"),
    sayIt("U14.L06.a14", "P05", "At a café, order a coffee and ask for the bill, out loud, to a waiter you don't know.", "¿Me da un café, por favor? ¿Me trae la cuenta, por favor?", ["melody"], "*¿Me da…?* and *¿Me trae la cuenta?* with *por favor*: polite, and the usual way in Mexico."),
    wrapup("U14.L06.a13", ["*¿Me da…? ¿Me trae…? Quisiera…*: polite orders; *¿Me pasas…?* with a friend.", "Not *¿Puedo tener…?*; *un agua*."], ["Next: a whole meal at a fonda."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L07

const CHELA_MENU: Block = {
  kind: "dialogue",
  lines: [{ who: "Mesera", es: "Hoy hay tinga de pollo, chiles rellenos de queso y calabacitas con elote. La comida corrida es de noventa y cinco; el agua es aparte, veinte pesos." }],
};

const L07: Lesson = {
  id: "U14.L07",
  slug: "u14-l07",
  title: "En la mesa",
  profile: "ES",
  minutes: "10–12",
  objective: "Get through a meal at a fonda: greet, ask what there is, order to your taste and budget, ask for the bill and pay.",
  version: "1",
  after: ["U14.L06"],
  activities: [
    {
      id: "U14.L07.a01",
      kind: "explain",
      step: 1,
      title: "A meal, step by step",
      concepts: ["P05", "G16", "G21", CARD.propina, CARD.comidaCorrida],
      blocks: [
        { kind: "text", text: "Greet when you arrive (*Buenas tardes*). In many fondas there's no paper menu: the waiter tells you what there is. Ask (*¿Qué guisados hay? ¿Pica?* «is it spicy?»), order, ask for the bill, pay (*Aquí tiene*)." },
        {
          kind: "examples",
          items: [
            { es: "¿Qué guisados hay hoy?", en: "What main dishes are there today?" },
            { es: "¿Las calabacitas pican?", en: "Are the courgettes spicy?" },
            { es: "sin carne · sin chile · con arroz", en: "without meat · without chilli · with rice" },
            { es: "Aquí tiene.", en: "Here you are (*usted*)." },
          ],
        },
        { kind: "note", text: "Tips (*la propina*) are left on the table: in fondas it varies; in restaurants it's usually 10–15 %. Other diners may say *¡Provecho!* as they pass." },
      ],
    },
    pick("U14.L07.a02", "G16", "The waitress: *Buenas tardes. ¿Qué va a querer?* You first want to know the dishes:", ["¿Qué guisados hay hoy?", "Dame la comida."], 0, "Ask before you choose."),
    pick("U14.L07.a03", "G16", "You don't eat spicy food. She says *Tinga, chiles rellenos y calabacitas.* You ask:", ["¿Las calabacitas pican?", "¿Cuánto es?"], 0, "*¿Pica(n)?* = is it spicy?"),
    build("U14.L07.a04", "P05", "Build the order.", ["Una", "comida", "corrida", "con", "calabacitas,", "por", "favor."], "*Una comida corrida con calabacitas, por favor.*"),
    write("U14.L07.a05", "G16", "Ask whether it's spicy (one word, as a question).", ["¿Pica?", "¿Pican?"], "*¿Pica?*", { placeholder: "¿…?" }),
    write("U14.L07.a06", "P05", "without meat", ["sin carne"], "*sin carne*.", { placeholder: "…" }),
    write("U14.L07.a07", "P05", "Paying the waiter: «Here you are.»", ["Aquí tiene.", "Aquí tiene, gracias."], "*Aquí tiene* (*usted*).", { wrong: [{ answer: "Aquí tienes.", ...tuUsted("With the waiter, *usted*: *Aquí tiene.*") }], placeholder: "…" }),
    turn(
      "U14.L07.a08",
      "G16",
      "Fonda Doña Chela. You have $120; you don't eat meat or spicy food. The waitress arrives. Greet her and ask what there is.",
      "Buenas tardes. ¿Qué guisados hay hoy?",
      `^(?=.*${HELLO})(?=.*(qu[eé] (guisados|hay|tiene)))(?!.*${sp("tienes")})${TEXT}$`,
      "*Buenas tardes. ¿Qué guisados hay?*",
      { scene: { kind: "dialogue", lines: [{ who: "Mesera", es: "¿Qué va a querer?" }] }, wrong: [{ answer: "Hola. ¿Qué guisados tienes?", ...tuUsted("With the waitress, *usted*: *¿Qué guisados tiene?* or *¿Qué guisados hay?*") }] },
    ),
    turn(
      "U14.L07.a09",
      "P05",
      "Order a comida corrida that fits (no meat, not spicy) and a drink, within your $120.",
      "Una comida corrida con calabacitas y un agua de jamaica, por favor.",
      `^(?=.*calabacitas)(?!.*(tinga|chiles|pollo))(?=.*(agua|jamaica|horchata|lim[oó]n|refresco|caf[eé]))(?=.*(${POLITE}|por favor))${ORDER}${TEXT}$`,
      "Calabacitas: no meat, not spicy. 95 + 20 = 115: within $120.",
      {
        scene: CHELA_MENU,
        wrong: [{ answer: "Una comida corrida con tinga y un agua de jamaica, por favor.", feedback: "*Tinga de pollo* has meat. *Calabacitas con elote* fits.", tag: "restriccion" }],
      },
    ),
    turn("U14.L07.a10", CARD.cuenta, "You've finished. Ask for the bill.", "¿Me trae la cuenta, por favor?", `^(?=.*cuenta)(?=.*(${POLITE}|por favor))${ORDER}${TEXT}$`, "*¿Me trae la cuenta, por favor?*", {
      wrong: [{ answer: "Quiero la cuenta.", feedback: "Add a polite chunk: *¿Me trae la cuenta, por favor?*", tag: "pedir-cortesia" }],
    }),
    turn("U14.L07.a11", "G21", "She says the total. Pay, and write the amount in words or figures.", "Aquí tiene: ciento quince.", `^(?=.*(115|ciento quince))${TEXT}$`, "95 + 20 = 115: *ciento quince*.", {
      scene: { kind: "dialogue", lines: [{ who: "Mesera", es: "Son ciento quince." }] },
      wrong: [{ answer: "Aquí tiene: cien quince.", feedback: "From 101 on: *ciento quince*.", tag: "cien-ciento" }],
    }),
    journal(
      "U14.L07.a12",
      "G11",
      "Journal (30–50 words): *¿Qué comes normalmente al mediodía?* Where, with whom, what.",
      "Normalmente como a las dos en una fonda cerca de mi trabajo. Pido una comida corrida: sopa, arroz y un guisado. Me gustan las calabacitas. Los domingos como en casa con mi familia.",
      `^${words(28)}(?!(\\S+ ){60})(?=(.*?${sp(YO_ANY)}){2})${TEXT}$`,
      "What counts: at least two *yo* verbs (*como, pido, tomo…*) in your own text.",
    ),
    wrapup("U14.L07.a13", ["Greet, ask (*¿Qué guisados hay? ¿Pica?*), order, ask for the bill, pay (*Aquí tiene*).", "Choose within your budget and your limits."], ["Next: este, ese at the tianguis."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L08

const STALL: Block = {
  kind: "sign",
  style: "street",
  lines: ["Near you: plátanos, una piña", "Near the seller: jitomates, cebollas, chiles"],
  caption: "A stall at the tianguis.",
};
const PRICES: Block = {
  kind: "dialogue",
  lines: [{ who: "Vendedor", es: "El jitomate a cuarenta, la cebolla a treinta, el plátano a veinticinco y el chile a sesenta el kilo, güera." }],
};

const L08: Lesson = {
  id: "U14.L08",
  slug: "u14-l08",
  title: "Este, ese: de compras en el tianguis",
  profile: "GR+ES",
  minutes: "10–12",
  objective: "Point to products with este, esta, estos, estas and ese, esa, esos, esas, ask prices and buy within a budget.",
  version: "1",
  after: ["U14.L07"],
  activities: [
    {
      id: "U14.L08.a01",
      kind: "explain",
      step: 1,
      title: "Este (near me), ese (near you)",
      concepts: ["G19", CARD.esto, CARD.eso, CARD.ese, CARD.kilo, CARD.pina],
      blocks: [
        { kind: "text", text: "*Este* = this (near me). *Ese* = that (near you, or a bit further). They change like describing words: *este jitomate, esta manzana, estos limones, estas naranjas*; *ese, esa, esos, esas*. You'll also hear *aquel* («that one over there»); you don't need it yet." },
        {
          kind: "examples",
          items: [
            { es: "¿A cómo están estos aguacates?", en: "How much are these avocados?" },
            { es: "¿Me da medio kilo de esos jitomates?", en: "Half a kilo of those tomatoes?" },
            { es: "¿Qué es eso?", en: "What's that? (*esto, eso*: no noun after them)" },
            { es: "un cuarto · a diez la pieza", en: "a quarter kilo · ten each" },
          ],
        },
        { kind: "note", text: "*Este es mi hermano* from Lesson 2 is the same word. Careful: *esta* (this) and *está* (is) are different words. *¿Cuánto cuesta(n)?* works everywhere; *¿A cómo…?* is the market's question." },
      ],
    },
    pick("U14.L08.a02", "G19", "The seller says *esos aguacates*. They are…", ["near you, the customer", "near the seller"], 0, "*Ese* = near the person you're talking to."),
    write("U14.L08.a03", "G19", "*___ manzana* (this one, near you)", ["esta"], "*esta manzana*.", {
      wrong: [
        { answer: "este", ...demo("*Manzana* is feminine: *esta*.") },
        { answer: "está", feedback: "*Está* is the verb. This: *esta*.", tag: "esta-esta" },
      ],
      placeholder: "…",
    }),
    write("U14.L08.a04", "G19", "*___ limones* (these)", ["estos"], "*estos limones*.", { wrong: [{ answer: "estas", ...demo("*Limones* is masculine: *estos*.") }], placeholder: "…" }),
    write("U14.L08.a05", "G19", "*___ naranjas* (those, near the seller)", ["esas"], "*esas naranjas*.", { wrong: [{ answer: "esos", ...demo("*Naranjas* is feminine: *esas*.") }], placeholder: "…" }),
    write("U14.L08.a06", "G19", "*___ jitomate* (that one, near the seller)", ["ese"], "*ese jitomate*.", { wrong: [{ answer: "eso", feedback: "*Eso* never goes before a noun: *ese jitomate*.", tag: "esto-eso" }], placeholder: "…" }),
    write("U14.L08.a07", CARD.eso, "Ask what that is (you don't know its name).", ["¿Qué es eso?", "¿Qué es esto?"], "*¿Qué es eso?*", { wrong: [{ answer: "¿Qué es ese?", feedback: "Without a noun: *eso*.", tag: "esto-eso" }], placeholder: "¿…?" }),
    write("U14.L08.a08", CARD.kilo, "Ask the price of these avocados, market style.", ["¿A cómo están estos aguacates?", "¿A cómo están los aguacates?", "¿A cómo los aguacates?", "¿A cómo el aguacate?", "¿Cuánto cuestan estos aguacates?"], "*¿A cómo están estos aguacates?*", { placeholder: "¿…?" }),
    own("U14.L08.a09", "G19", "Ask for a kilo of the tomatoes near the seller.", "¿Me da un kilo de esos jitomates, por favor?", `^(?=.*esos jitomates)(?=.*kilo)${ORDER}${TEXT}$`, "Near the seller: *esos jitomates*.", {
      scene: STALL,
      wrong: [
        { answer: "¿Me da un kilo de esas jitomates, por favor?", ...demo("*Jitomates* is masculine: *esos*.") },
        { answer: "¿Me da un kilo de estos jitomates, por favor?", feedback: "They're near the seller: *esos jitomates*.", tag: "este-ese" },
      ],
    }),
    own("U14.L08.a10", "G19", "Ask for the pineapple near you.", "Esta piña, por favor.", `^(?=.*esta pi[nñ]a)${ORDER}${TEXT}$`, "Near you: *esta piña*.", {
      scene: STALL,
      wrong: [{ answer: "Este piña, por favor.", ...demo("*Piña* is feminine: *esta piña*.") }],
    }),
    own("U14.L08.a11", "G19", "Ask for half a kilo of the onions near the seller.", "¿Me da medio kilo de esas cebollas?", `^(?=.*esas cebollas)(?=.*medio kilo)${ORDER}${TEXT}$`, "*medio kilo de esas cebollas*.", {
      scene: STALL,
      wrong: [{ answer: "¿Me da medio kilo de esos cebollas?", ...demo("*Cebollas* is feminine: *esas*.") }],
    }),
    turn("U14.L08.a12", CARD.kilo, "You need jitomate, chile, cebolla and plátano for a salsa and a smoothie, with $150. Prices aren't marked: ask the price of the chiles.", "¿A cómo están esos chiles?", `^(?=¿)(?=.*(a c[oó]mo|cu[aá]nto))(?=.*chile)${TEXT}$`, "*¿A cómo están esos chiles? / ¿Cuánto cuestan?*"),
    turn(
      "U14.L08.a13",
      CARD.kilo,
      "The seller gives all the prices. Chile is expensive, and you only need a little for the salsa: ask for a quarter kilo of chile.",
      "¿Me da un cuarto de chile, por favor?",
      `^(?=.*cuarto)(?=.*chile)${ORDER}${TEXT}$`,
      "*un cuarto (de kilo) de chile*: $15 instead of $60.",
      { scene: PRICES },
    ),
    turn("U14.L08.a14", "G21", "You buy a kilo of jitomate, a kilo of cebolla, a kilo of plátano and a quarter of chile. How much do you pay?", "Ciento diez.", `^(?=.*(110|ciento diez))${TEXT}$`, "40 + 30 + 25 + 15 = 110: *ciento diez*, within your $150.", {
      scene: PRICES,
      wrong: [{ answer: "155", feedback: "A quarter of chile is 15, not 60: 40 + 30 + 25 + 15 = 110.", tag: "presupuesto" }],
    }),
    turn("U14.L08.a15", "P03", "The seller: *¿Algo más?* Close the purchase.", "Es todo, gracias.", `^(?=.*(es todo|nada m[aá]s|eso es todo))${TEXT}$`, "*Es todo, gracias.*", { scene: { kind: "dialogue", lines: [{ who: "Vendedor", es: "¿Algo más?" }] } }),
    wrapup("U14.L08.a16", ["*este, esta, estos, estas* (near me); *ese, esa, esos, esas* (near you).", "*esto, eso* without a noun; *¿A cómo…?, medio kilo, un cuarto, Es todo*."], ["Next: asking the way."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L09

/** A polite question to a stranger (usted), without tú forms. */
const STRANGER = `(?=.*(disculpe|perd[oó]n|oiga|se[nñ]ora|se[nñ]or|joven|se[nñ]orita|oficial|buenos d[ií]as|buenas tardes))(?!.*${sp("(puedes|sabes|disculpa|oye)")})`;
const FIRST_WAY: Block = { kind: "dialogue", lines: [{ who: "Señor", es: "Mmm… mire, siga derecho dos cuadras y luego… este… a la izquierda, creo." }] };
const SECOND_WAY: Block = {
  kind: "dialogue",
  lines: [{ who: "Señora", es: "No, está cerca. Siga derecho una cuadra más. En la esquina, dé vuelta a la izquierda. El café está enfrente del jardín." }],
};

const L09: Lesson = {
  id: "U14.L09",
  slug: "u14-l09",
  title: "¿Me puede decir dónde está…?",
  profile: "ES",
  minutes: "10–12",
  objective: "Ask a stranger the way politely, check what you understood, and reach a place on a map.",
  version: "1",
  after: ["U14.L08"],
  activities: [
    {
      id: "U14.L09.a01",
      kind: "explain",
      step: 1,
      title: "Disculpe, ¿me puede decir…?",
      concepts: ["P03", "P06", "G20", CARD.cajero, CARD.derecha, CARD.izquierda, CARD.cuadra],
      blocks: [
        { kind: "text", text: "To stop a stranger, start with *Disculpe…* (or *Joven / Señorita / Señor*). Then ask softly: *¿Me puede decir dónde está el mercado?* or *¿Sabe dónde está…?* Check you understood by repeating the key part: *¿Derecho y después a la derecha?* Then thank them." },
        {
          kind: "examples",
          items: [
            { es: "¿Hay un cajero por aquí?", en: "any one: *hay*" },
            { es: "¿Dónde está el mercado?", en: "a particular one: *está*" },
            { es: "¿Está lejos? ¿Está cerca?", en: "Is it far? Is it near?" },
            { es: "Ándele, ahí está.", en: "That's it, there it is (you'll hear it)." },
          ],
        },
        { kind: "note", text: "*Derecho* = straight on; *a la derecha* = to the right. With an older stranger, *usted*: *¿Me puede decir…?* (*¿Me puedes…?* isn't serious, just less polite)." },
      ],
    },
    read("U14.L09.a02", CARD.derecha, "Directions to the market: *Siga derecho tres cuadras y dé vuelta a la derecha. El mercado está en la esquina.* Where do you turn, and after how many blocks?", { kind: "dialogue", lines: [{ who: "Señora", es: "Siga derecho tres cuadras y dé vuelta a la derecha. El mercado está en la esquina." }] }, ["derech|right", "(^|\\D)3(\\D|$)|tres|three"], "Right, after three blocks.", "*Siga derecho tres cuadras* (straight on), *dé vuelta a la derecha* (right).", {
      not: "izquierd|left",
    }),
    build("U14.L09.a03", "P03", "Build the polite question.", ["Disculpe,", "¿me", "puede", "decir", "dónde", "está", "el", "mercado?"], "*Disculpe, ¿me puede decir dónde está el mercado?*"),
    check("U14.L09.a04", "G20", "Which is right?", ["¿Dónde está el mercado?", "¿Dónde es el mercado?"], 0, "Where a place is: *estar*.", { wrong: { 1: serEstar("For where a place is: *está*.") } }),
    pick("U14.L09.a05", "G20", "You need any cash machine:", ["¿Hay un cajero por aquí?", "¿Está un cajero por aquí?"], 0, "Any one: *hay*.", { wrong: { 1: hayEsta("For any one: *¿Hay un cajero por aquí?*") } }),
    own("U14.L09.a06", "P03", "An older woman is at the corner. Ask her where the bus stop is.", "Disculpe, señora, ¿me puede decir dónde está la parada del camión?", `^${STRANGER}(?=.*(me puede decir|sabe|me podr[ií]a decir))(?=.*parada)(?!.*d[oó]nde es )${TEXT}$`, "*Disculpe, señora, ¿me puede decir dónde está…?*", {
      wrong: [
        { answer: "Disculpa, ¿me puedes decir dónde está la parada?", ...tuUsted("With an older stranger: *Disculpe, ¿me puede decir…?*") },
        { answer: "Disculpe, ¿me puede decir dónde es la parada?", ...serEstar("Where it is: *dónde está*.") },
      ],
    }),
    own("U14.L09.a07", "G20", "A young man passes. Ask if there's a cash machine near here.", "Perdón, joven, ¿hay un cajero por aquí?", `^${STRANGER}(?=.*hay un cajero)${TEXT}$`, "*Perdón, joven, ¿hay un cajero por aquí?*", {
      wrong: [{ answer: "Perdón, joven, ¿está un cajero por aquí?", ...hayEsta("Any one: *¿hay un cajero…?*") }],
    }),
    own("U14.L09.a08", "P03", "Ask a police officer where the museum is.", "Disculpe, oficial, ¿sabe dónde está el museo?", `^${STRANGER}(?=.*(est[aá]|queda) el museo)${TEXT}$`, "*Disculpe, ¿sabe dónde está el museo?*"),
    turn(
      "U14.L09.a09",
      "P03",
      "«Lost in Coyoacán». You're going to the café La Jacaranda. The first passer-by isn't sure. Check what he said.",
      "¿Dos cuadras y a la izquierda?",
      `^(?=¿)(?=.*(dos cuadras|derecho))(?=.*izquierda)(?!.*derecha)${TEXT}$`,
      "Repeat the key part: *¿Dos cuadras y a la izquierda?*",
      { scene: FIRST_WAY, wrong: [{ answer: "¿Dos cuadras y a la derecha?", ...derechoDerecha("He said *a la izquierda*.") }] },
    ),
    turn(
      "U14.L09.a10",
      "P03",
      "He wasn't sure. Ask a woman whether the café La Jacaranda is far.",
      "Disculpe, señora, ¿está lejos el café La Jacaranda?",
      `^${STRANGER}(?=.*(lejos|cerca|d[oó]nde est[aá]))(?=.*jacaranda)${TEXT}$`,
      "*Disculpe, ¿está lejos el café La Jacaranda?*",
    ),
    read("U14.L09.a11", "G22", "Where is the café?", SECOND_WAY, ["jardin|garden|park|square"], "In front of the garden.", "*El café está enfrente del jardín.* A *jardín* here is a small public square with trees."),
    turn("U14.L09.a12", "P03", "Thank her.", "Muchas gracias, señora.", `^(?=.*gracias)${TEXT}$`, "*Muchas gracias.*"),
    sayIt("U14.L09.a14", "G20", "You're lost. Stop a stranger and ask, out loud, where the metro is.", "Disculpe, ¿me puede decir dónde está el metro?", ["melody", "linking"], "*Disculpe* first, then *¿me puede decir dónde está…?* With a question word, the voice usually comes down at the end."),
    wrapup("U14.L09.a13", ["*Disculpe, ¿me puede decir dónde está…? / ¿Hay un… por aquí?*", "Check the key part: *¿Dos cuadras y a la izquierda?*, then thank them."], ["Next: inviting, accepting and saying no."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L10

const L10: Lesson = {
  id: "U14.L10",
  slug: "u14-l10",
  title: "¿Vamos al cine? Invitar y responder",
  profile: "ES",
  minutes: "8–10",
  objective: "Invite someone by message, accept or turn down an invitation with a simple reason, and agree on a day, time and place.",
  version: "1",
  after: ["U14.L09"],
  activities: [
    {
      id: "U14.L10.a01",
      kind: "explain",
      step: 1,
      title: "Invite, accept, say no kindly",
      concepts: ["P09", "P10", "G14", "G23", CARD.cine, CARD.pelicula],
      blocks: [
        { kind: "text", text: "To invite: *¿Quieres ir al cine el sábado?* or *¿Vamos a…?* To accept: *¡Sí, claro! ¿A qué hora?* To say no, people in Mexico usually soften it, give a reason and often offer another option: *Uy, el sábado no puedo, tengo que trabajar. ¿El domingo?* A bare *No* can sound cold." },
        {
          kind: "examples",
          items: [
            { es: "¿Vamos al cine? (a + el = al)", en: "" },
            { es: "No puedo, tengo que trabajar.", en: "*tengo que* + infinitive" },
            { es: "¡Qué lástima! ¿Otro día? · ¿Y si vamos a…?", en: "What a pity! Another day? · What if we go to…?" },
            { es: "¡Sale! · ¡Va!", en: "OK! (friends only)" },
          ],
        },
        { kind: "note", text: "*¡Sale!* and *¡Va!* are informal: not with a boss or an older person you don't know. *¿Te late?* you understand; you don't need to use it. The neutral forms always work." },
      ],
    },
    build("U14.L10.a02", "P09", "Put the chat in order.", ["¿Qué vas a hacer el sábado?", "Nada, ¿por qué?", "¿Vamos al cine?", "¡Sale! ¿A qué hora?", "A las cinco."], "Ask about plans, invite, accept, agree on the time."),
    pick("U14.L10.a03", "P09", "*Uy, el sábado no puedo, tengo que trabajar. ¿El domingo?* This answer…", ["says no, with a reason and another option", "accepts", "invites for Saturday"], 0, "*No puedo* + reason + *¿El domingo?*"),
    check("U14.L10.a04", "G24", "Which is right?", ["¿Vamos al cine?", "¿Vamos a cine?"], 0, "*a + el = al*: *al cine*.", { wrong: { 1: { feedback: "*Cine* takes *el*: *al cine*.", tag: "al" } } }),
    pick("U14.L10.a05", "P10", "Your boss asks *¿Puede venir a la junta el lunes?* You answer:", ["Sí, claro.", "¡Sale!"], 0, "*¡Sale!* is for friends.", { wrong: { 1: { feedback: "*¡Sale!* is too informal with a boss: *Sí, claro.*", tag: "registro" } } }),
    own("U14.L10.a06", "P09", "Invite a friend to do something this weekend.", "¿Quieres ir al mercado el domingo?", `^(?=¿)(?=.*(quieres|vamos|te late|puedes))(?!.*${pre("a el")} )${TEXT}$`, "*¿Quieres ir…? / ¿Vamos a…?*", {
      wrong: [{ answer: "¿Quieres ir a el cine?", feedback: "*a + el = al*: *al cine*.", tag: "al" }],
    }),
    turn("U14.L10.a07", "P09", "Ana invites you. Accept and ask what time.", "¡Sí, claro! ¿A qué hora?", `^(?=.*(s[ií]|claro|sale|va|perfecto|me encanta|con gusto|ok|me late))(?=.*(qu[eé] hora|d[oó]nde))${TEXT}$`, "*¡Sí, claro! ¿A qué hora?*", {
      scene: { kind: "dialogue", lines: [{ who: "Ana", es: "¿Vamos a comer al mercado el domingo?" }] },
    }),
    turn(
      "U14.L10.a08",
      "G23",
      "Leo invites you, but you can't. Say no with a reason and offer another day.",
      "Uy, el viernes no puedo, tengo que trabajar. ¿El sábado?",
      `^(?=.*no puedo)(?=.*(tengo que ${INF}|porque|voy a ${INF}))(?=.*(\\?|otro d[ií]a|y si|${DAYS}))(?!.*tengo ${INF})${TEXT}$`,
      "*No puedo, tengo que… ¿El sábado?*: a reason and another option.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Leo", es: "¿Quieres ir al cine el viernes en la noche?" }] },
        wrong: [
          { answer: "No.", feedback: "That can sound cold. Add a reason and another option: *No puedo, tengo que… ¿Otro día?*", tag: "rechazo-seco" },
          { answer: "No puedo porque tengo trabajar. ¿El sábado?", ...tenerQue("*tengo que trabajar*.") },
        ],
      },
    ),
    turn("U14.L10.a09", "P09", "Mía doesn't like horror films. Suggest something else.", "¿Y si vamos a comer tacos?", `^(?=.*(y si|vamos|quieres|prefieres|mejor))(?=.*\\?)${TEXT}$`, "*¿Y si vamos a…?*", {
      scene: { kind: "dialogue", lines: [{ who: "Mía", es: "Uy, no me gustan las películas de terror." }] },
    }),
    turn(
      "U14.L10.a10",
      "P09",
      "The group chat: Leo works on Saturday morning; Mía doesn't like horror films. Write the final message with a day, a time and a place that work for everyone.",
      "¡Va! El sábado a las cinco en el mercado de Coyoacán. Nos vemos en la entrada.",
      `^(?=.*${DAYS})(?=.*(a las|a la una|\\d))(?=.*(${pre("en")} |nos vemos))(?!.*s[aá]bado (en|por) la ma[nñ]ana)(?!.*s[aá]bado[^.]*de la ma[nñ]ana)(?!.*terror)${TEXT}$`,
      "A day, a time and a place; not Saturday morning, no horror.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Leo", es: "El sábado trabajo en la mañana." }, { who: "Mía", es: "¡Pero nada de terror, eh!" }] },
        wrong: [{ answer: "El sábado a las diez de la mañana en el cine.", feedback: "Leo works on Saturday morning. Try the afternoon, or Sunday.", tag: "acuerdo" }],
      },
    ),
    write("U14.L10.a11", "P09", "«What a pity!»", ["¡Qué lástima!"], "*¡Qué lástima!*", { placeholder: "¡…!" }),
    wrapup("U14.L10.a12", ["*¿Quieres…? ¿Vamos a…?*; *¡Claro! ¿A qué hora?*", "Say no kindly: *No puedo, tengo que… ¿Otro día?*", "*¡Sale! ¡Va!* only with friends."], ["Next: weather, clothes and how you feel."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L11

const CLOTHES = "(chamarra|chaqueta|su[eé]ter|playera|camiseta|camisa|pantal[oó]n|pantalones|falda|vestido|zapatos|tenis|sandalias|gorra|impermeable|paraguas|sombrilla|shorts|calcetines|bufanda|guantes|traje de ba[nñ]o)";
const TRIP: Block = { kind: "sign", style: "street", lines: ["Toluca: hace frío en la noche, 5 grados. En el día, hace sol.", "Mérida: hace mucho calor, 36 grados. Llueve un poco en la tarde."], caption: "Four days, two cities." };

const L11: Lesson = {
  id: "U14.L11",
  slug: "u14-l11",
  title: "¿Qué me pongo? Ropa y clima",
  profile: "PE+ES",
  minutes: "10–12",
  objective: "Say what the weather is like and how someone feels, and write what clothes to pack for a trip.",
  version: "1",
  after: ["U14.L10"],
  activities: [
    {
      id: "U14.L11.a01",
      kind: "explain",
      step: 1,
      title: "Hace frío, tengo frío, está frío",
      concepts: ["G09", "G13", CARD.chamarra, CARD.sueter, CARD.playera, CARD.tenis, CARD.sandalias, CARD.paraguas, CARD.hambre, CARD.haceCalor, CARD.haceFrio],
      blocks: [
        { kind: "text", text: "Weather: *Hace frío. Hace calor. Hace sol. Llueve. Está nublado.* How a person feels: *Tengo frío. Tengo calor* (literally «I have cold»). The same pattern works for hunger, thirst and sleepiness: *Tengo hambre. Tengo sed. Tengo sueño.* A thing: *La sopa está fría.* English uses «be» for all three; Spanish doesn't. Don't say *estoy frío* to mean you feel cold." },
        { kind: "text", text: "*Frío* and *calor* are nouns here, so: *mucho frío*, not *muy frío*. Colours agree with the clothes: *una chamarra negra, unos tenis blancos*." },
        {
          kind: "examples",
          items: [
            { es: "la chamarra · la playera · el suéter · los tenis", en: "jacket · T-shirt · sweater · trainers (Mexico)" },
            { es: "el paraguas / la sombrilla · el impermeable", en: "umbrella · raincoat" },
            { es: "En Mérida hace mucho calor: voy a llevar playeras y sandalias.", en: "" },
          ],
        },
      ],
    },
    pick("U14.L11.a02", "G09", "*La sopa está fría.* It's about…", ["a thing", "the weather", "how a person feels"], 0, "A thing: *estar*. Weather: *hace*. A person: *tener*."),
    bank("U14.L11.a15", "ropa-chamarra", "From the picture: something warm to wear over your shirt when it's cold.", ["la playera", "la chamarra", "las sandalias"], 1, "*la chamarra* is a jacket; *la playera* a T-shirt."),
    say("U14.L11.a03", "*Escribe* the clothes word (Mexico).", ["chamarra", "la chamarra", "una chamarra"], CARD.chamarra, "*la chamarra*.", {
      cue: "jacket",
      accepted: [{ answer: "chaqueta", feedback: "Understood everywhere; in Mexico you'll hear *chamarra* more.", tag: "variante" }, { answer: "la chaqueta", feedback: "Understood everywhere; in Mexico you'll hear *chamarra* more.", tag: "variante" }],
    }),
    say("U14.L11.a04", "*Escribe* the clothes word (Mexico).", ["playera", "la playera", "una playera"], CARD.playera, "*la playera*.", {
      cue: "T-shirt",
      accepted: [{ answer: "camiseta", feedback: "Right in many countries; in Mexico, *playera*.", tag: "variante" }, { answer: "la camiseta", feedback: "Right in many countries; in Mexico, *playera*.", tag: "variante" }],
    }),
    say("U14.L11.a05", "*Escribe* the clothes word.", ["tenis", "los tenis", "unos tenis"], CARD.tenis, "*los tenis*: trainers, sneakers (Mexico).", { cue: "trainers, sneakers" }),
    say("U14.L11.a06", "*Escribe* the clothes word.", ["sandalias", "las sandalias", "unas sandalias"], CARD.sandalias, "*las sandalias*.", { cue: "sandals" }),
    say("U14.L11.a07", "*Escribe* the clothes word.", ["suéter", "el suéter", "un suéter"], CARD.sueter, "*el suéter*.", { cue: "sweater, jumper" }),
    write("U14.L11.a08", "G09", "«I'm cold.»", ["Tengo frío."], "*Tengo frío*: with *tener*.", {
      wrong: [
        { answer: "Estoy frío.", ...tenerFrio("For how you feel: *Tengo frío.*") },
        { answer: "Soy frío.", ...tenerFrio("*Soy frío* talks about your character! *Tengo frío.*") },
      ],
      placeholder: "…",
    }),
    write("U14.L11.a09", "G09", "«I'm very hungry.»", ["Tengo mucha hambre."], "*Tengo mucha hambre*: *hambre* is a noun, so *mucha*.", {
      wrong: [
        { answer: "Tengo muy hambre.", ...tenerFrio("*Hambre* is a noun: *mucha hambre*.") },
        { answer: "Estoy hambre.", ...tenerFrio("*Tengo hambre.*") },
        { answer: "Tengo mucho hambre.", ...agree("*Hambre* is feminine: *mucha hambre*.") },
      ],
      placeholder: "…",
    }),
    write("U14.L11.a10", CARD.haceCalor, "«It's hot.» (the weather)", ["Hace calor."], "*Hace calor.*", {
      wrong: [
        { answer: "Es caliente.", feedback: "For weather: *Hace calor.*", tag: "hace-clima" },
        { answer: "Está caliente.", feedback: "*Está caliente* is for a thing. Weather: *Hace calor.*", tag: "hace-clima" },
      ],
      placeholder: "…",
    }),
    own(
      "U14.L11.a11",
      "G09",
      "A picture: a rainy, cold afternoon; a man at a bus stop without a jacket. Write what the weather is like and how he feels.",
      "Hace frío y llueve. El señor tiene mucho frío.",
      `^(?=.*(hace|llueve|est[aá] nublado))(?=.*(tengo|tiene|tienen|tienes) (mucho |un poco de )?(fr[ií]o|calor|hambre|sed|sue[nñ]o))(?!.*${pre("(estoy|est[aá]|soy|es)")} (muy )?(fr[ií]o|caliente)( |[.,!]|$))(?!.*tiene muy )${TEXT}$`,
      "Weather with *hace / llueve*; the man with *tiene frío*.",
      { wrong: [{ answer: "Hace frío. El señor está frío.", ...tenerFrio("For a person: *tiene frío*.") }] },
    ),
    turn("U14.L11.a12", "G13", "«The suitcase». Your friend helps you pack.", "No, en Mérida hace mucho calor.", `^(?=.*${sp("no")})(?=.*hace (mucho )?calor)${TEXT}$`, "*No, en Mérida hace mucho calor.*", {
      scene: { kind: "dialogue", lines: [...(TRIP as { lines: string[] }).lines.map((es) => ({ who: "Pronóstico", es })), { who: "Amigo", es: "¿Llevas tu chamarra a Mérida?" }] },
      wrong: [{ answer: "No, en Mérida es caliente.", feedback: "Weather: *hace calor*.", tag: "hace-clima" }],
    }),
    turn(
      "U14.L11.a13",
      CARD.chamarra,
      "Write your packing list for the two cities: at least five clothes, and say why for one or two (*hace…, necesito…*).",
      "Para Toluca necesito una chamarra negra y un suéter porque hace frío en la noche. Para Mérida, unas playeras, unos shorts, unas sandalias y un paraguas.",
      `^(?=(.*?${CLOTHES}){5})(?=.*(hace|llueve|necesito|tengo))(?!.*(chamarra|playera|camisa|falda|gorra|sombrilla|chaqueta|camiseta) (negro|blanco|rojo|amarillo|morado)s?( |[,.!]|$))(?!.*(su[eé]ter|pantal[oó]n|vestido|impermeable|paraguas) (negra|blanca|roja|amarilla|morada)( |[,.!]|$))${TEXT}$`,
      "Five clothes, a reason with *hace / necesito*, and colours that agree.",
      {
        scene: TRIP,
        long: true,
        wrong: [{ answer: "Necesito una chamarra negro, un suéter, unas playeras, unos shorts y unas sandalias porque hace frío y calor.", ...agree("*Chamarra* is feminine: *una chamarra negra*.") }],
      },
    ),
    wrapup("U14.L11.a14", ["Weather: *hace frío*; a person: *tengo frío*; a thing: *está frío*.", "*mucho frío, mucha hambre*; clothes and colours agree."], ["Next: saying what hurts, at the pharmacy."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L12

const WAITING_ROOM: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["1 · a man holding his back", "2 · a girl coughing, with a thermometer", "3 · a woman rubbing her feet"],
  caption: "A doctor's waiting room.",
};

const L12: Lesson = {
  id: "U14.L12",
  slug: "u14-l12",
  title: "Me duele: en la farmacia",
  profile: "GR+ES",
  minutes: "10–12",
  objective: "Say what hurts and what symptoms you have, and ask for something at a pharmacy, understanding when to take it.",
  version: "1",
  after: ["U14.L11"],
  activities: [
    {
      id: "U14.L12.a01",
      kind: "explain",
      step: 1,
      title: "Me duele, me duelen",
      concepts: ["G26", "G09", CARD.cabeza, CARD.estomago, CARD.garganta, CARD.espalda, CARD.pie, CARD.gripa, CARD.tos, CARD.fiebre, CARD.pastilla],
      blocks: [
        { kind: "text", text: "*Doler* works like *gustar*: the verb agrees with the thing that hurts. *Me duele la cabeza* (one thing). *Me duelen los pies* (more than one). With body parts Spanish normally uses *el, la, los, las*, not *mi*: *me duele la espalda*." },
        {
          kind: "examples",
          items: [
            { es: "la cabeza · el estómago · la garganta · la espalda · la muela", en: "head · stomach · throat · back · back tooth" },
            { es: "los ojos · el oído · los pies · la mano · el brazo · la pierna", en: "eyes · (inner) ear · feet · hand · arm · leg" },
            { es: "Tengo gripa. Tengo tos. Tengo fiebre.", en: "symptoms go with *tener* (*gripa* in Mexico; *gripe* elsewhere)" },
            { es: "¿Tiene algo para la tos?", en: "Do you have something for a cough?" },
          ],
        },
        { kind: "note", text: "This lesson is about everyday, minor complaints: it isn't medical advice. In an emergency in Mexico, call 911." },
      ],
    },
    write("U14.L12.a02", "G26", "*Me ___ la cabeza.*", ["duele"], "One thing: *duele*.", { wrong: [{ answer: "duelen", ...doler("*La cabeza* is one: *duele*.") }], placeholder: "…" }),
    write("U14.L12.a03", "G26", "*Me ___ los pies.*", ["duelen"], "More than one: *duelen*.", { wrong: [{ answer: "duele", ...doler("*Los pies*: more than one, so *duelen*.") }], placeholder: "…" }),
    say("U14.L12.a04", "*Escribe* the body word, with *el* or *la*.", ["la garganta", "garganta"], CARD.garganta, "*la garganta*.", { cue: "throat" }),
    say("U14.L12.a05", "*Escribe* the body word, with *el* or *la*.", ["la espalda", "espalda"], CARD.espalda, "*la espalda*.", { cue: "back (of the body)" }),
    say("U14.L12.a06", "*Escribe* the body word, with *el* or *la*.", ["el estómago", "estómago"], CARD.estomago, "*el estómago*.", { cue: "stomach" }),
    write("U14.L12.a07", CARD.gripa, "«I have a cold.» (Mexico)", ["Tengo gripa."], "*Tengo gripa.*", {
      accepted: [{ answer: "Tengo gripe.", feedback: "Right in many countries; in Mexico, *gripa*.", tag: "variante" }],
      wrong: [{ answer: "Estoy gripa.", feedback: "Symptoms go with *tener*: *Tengo gripa.*", tag: "tener-sintoma" }],
      placeholder: "…",
    }),
    write("U14.L12.a08", "G26", "«My throat hurts.»", ["Me duele la garganta."], "*Me duele la garganta.*", {
      accepted: [{ answer: "Me duele mi garganta.", feedback: "Understood, and you'll hear it; the usual form is *Me duele la garganta.*", tag: "articulo-cuerpo" }],
      wrong: [{ answer: "Yo duelo la garganta.", ...doler("With *doler*, the throat hurts you: *Me duele la garganta.*") }],
      placeholder: "…",
    }),
    own("U14.L12.a09", "G26", "Waiting room, person 1. What does he say?", "Me duele la espalda.", `^(?=.*me duele la espalda)${TEXT}$`, "*Me duele la espalda.*", { scene: WAITING_ROOM }),
    own("U14.L12.a10", "G26", "Person 3. What does she say?", "Me duelen los pies.", `^(?=.*me duelen los pies)${TEXT}$`, "*Me duelen los pies*: more than one.", {
      scene: WAITING_ROOM,
      wrong: [{ answer: "Me duele los pies.", ...doler("*Los pies*: *me duelen*.") }],
    }),
    own("U14.L12.a11", "G09", "Person 2 (the girl). What does she say?", "Tengo tos y fiebre.", `^(?=.*tengo (un poco de |mucha )?(tos|fiebre))(?!.*estoy (tos|fiebre))${TEXT}$`, "*Tengo tos y fiebre.*", {
      scene: WAITING_ROOM,
      wrong: [{ answer: "Estoy tos.", feedback: "Symptoms go with *tener*: *Tengo tos.*", tag: "tener-sintoma" }],
    }),
    turn(
      "U14.L12.a12",
      "G26",
      "«At the pharmacy». Your symptom card: headache and a fever. Answer the pharmacist.",
      "Me duele la cabeza y tengo fiebre.",
      `^(?=.*(me duele la cabeza|dolor de cabeza))(?=.*fiebre)(?!.*me duelen la cabeza)${TEXT}$`,
      "*Me duele la cabeza y tengo fiebre.*",
      { scene: { kind: "dialogue", lines: [{ who: "Farmacéutica", es: "Buenas tardes. ¿Qué le pasa?" }] }, wrong: [{ answer: "Me duelen la cabeza y tengo fiebre.", ...doler("One head: *me duele la cabeza*.") }] },
    ),
    turn("U14.L12.a13", "P05", "She asks since when. Answer, then ask politely for something for the fever.", "Desde ayer. ¿Tiene algo para la fiebre?", `^(?=.*desde)(?=.*tiene algo para)(?!.*tienes)${TEXT}$`, "*Desde ayer. ¿Tiene algo para la fiebre?*", {
      scene: { kind: "dialogue", lines: [{ who: "Farmacéutica", es: "¿Desde cuándo?", en: "Since when?" }] },
      wrong: [{ answer: "Desde ayer. ¿Tienes algo para la fiebre?", ...tuUsted("To the pharmacist: *¿Tiene algo…?*") }],
    }),
    read(
      "U14.L12.a14",
      CARD.pastilla,
      "How many times a day will you take them, and how much do you pay?",
      { kind: "dialogue", lines: [{ who: "Farmacéutica", es: "Le doy estas pastillas. Tome una cada ocho horas. Son ochenta y cinco pesos." }] },
      ["(^|\\D)3(\\D|$)|tres|three", "85|ochenta y cinco|eighty.five"],
      "Three times a day; 85 pesos.",
      "*Cada ocho horas* = three times a day. *Ochenta y cinco pesos.*",
      { not: "(^|\\D)8 (times|veces)|ocho veces|eight times" },
    ),
    wrapup("U14.L12.a15", ["*Me duele* + one thing, *me duelen* + more; with *el, la, los, las*.", "*Tengo gripa, tos, fiebre*; *¿Tiene algo para…?*"], ["Next: a text about you."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L13

const DIEGO_TEXT = "Hola, soy Diego. Soy de Monterrey, pero vivo en la Ciudad de México. Trabajo en una escuela: soy maestro de música. Me gusta mucho cocinar y también me gustan los perros. Los domingos voy al mercado con mi novia y después comemos tacos. Quiero aprender inglés porque voy a viajar a Canadá. ¿Platicamos?";
const DIEGO: Block = { kind: "sign", style: "cafe", lines: [DIEGO_TEXT], caption: "A language-exchange profile." };
const ELENA: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Hola, me llamo Elena y soy de Mérida. Soy maestra jubilada. Vivo con mi hermana y nuestro gato. En la mañana, primero desayuno en el patio, después camino en el parque y luego leo. Me gustan mucho las novelas, pero no me gusta la tele. Quiero aprender a pintar. ¿Platicamos?"],
  caption: "Another profile.",
};
/** The rule-checked elements of a 50–80-word text about yourself (U14-o6). */
const ABOUT_ME = (...seen: string[]) =>
  `^${notCopy(...seen)}${words(48)}(?!(\\S+ ){80})` +
  `(?=.*${sp("y")})(?=.*${sp("(pero|porque)")})(?=.*${sp("(también|tambien|primero|después|despues|luego)")})` +
  `(?=(.*?${sp(YO_ANY)}){4})` +
  `(?=.*${pre("me (gusta|gustan|encanta|encantan)")} )(?!.*${pre("me (gusta|encanta)")} (los|las|mis|tus) )(?!.*${pre("me (gustan|encantan)")} (el|la|mi|tu) )` +
  `(?=.*(voy a|quiero|me gustar[ií]a) ${INF})(?!.*${pre("por qu[eé]")} (${YO_ANY.slice(1, -1)}|voy|quiero|me|es|tengo)( |$))` +
  `${TEXT}$`;

const L13: Lesson = {
  id: "U14.L13",
  slug: "u14-l13",
  title: "Lo que me gusta y lo que hago: un texto sobre mí",
  profile: "ES/JO",
  minutes: "12–15",
  objective: "Write a 50–80-word profile for a language exchange: who you are, what you usually do, what you like and what you want to do, joined with basic connectors; reply to someone else's profile.",
  version: "1",
  after: ["U14.L12"],
  activities: [
    {
      id: "U14.L13.a01",
      kind: "explain",
      step: 1,
      title: "Join your ideas",
      concepts: ["G112", "G15", "G14", CARD.primero, CARD.despues, CARD.luego, CARD.platicar],
      blocks: [
        { kind: "text", text: "A text is more than a list of sentences. Join ideas with *y* (and), *pero* (but), *porque* (because), *también* (also). To tell things in order, use *primero…, después…, luego…*. Stay in the present: *Los sábados voy al tianguis y después cocino con mi hermana.*" },
        { kind: "text", text: "Plan it with three questions: *¿Quién soy? ¿Qué hago? ¿Qué me gusta y qué quiero?* When you check it: one idea per sentence, and verbs with *yo*." },
        {
          kind: "examples",
          items: [
            { es: "¿Platicamos?", en: "Shall we chat? (*platicar* is the everyday word in Mexico)" },
            { es: "porque (because) · ¿por qué? (why?)", en: "" },
          ],
        },
        { kind: "note", text: "This is the second text you write: compare it with your first one from Unit 12, if you kept a copy." },
      ],
    },
    read("U14.L13.a02", "G112", "Read Diego's profile. Why does he want to learn English?", DIEGO, ["canada|viaj|travel|trip|go to"], "Because he's going to travel to Canada.", "*Quiero aprender inglés porque voy a viajar a Canadá.*"),
    read("U14.L13.a03", CARD.primero, "Elena's profile. What does she do first in the morning, and then?", ELENA, ["desayun|breakfast", "camin|walk"], "First she has breakfast, then she walks in the park.", "*Primero desayuno en el patio, después camino en el parque y luego leo.*"),
    write("U14.L13.a04", "G112", "Join with *pero*: *Me gusta cocinar. No me gusta lavar los platos.*", ["Me gusta cocinar, pero no me gusta lavar los platos.", "Me gusta cocinar pero no me gusta lavar los platos."], "*…, pero no me gusta…*", { placeholder: "…" }),
    write("U14.L13.a05", "G112", "Join with *porque*: *Quiero aprender español. Voy a viajar a México.*", ["Quiero aprender español porque voy a viajar a México."], "*…porque voy a viajar…*", {
      wrong: [{ answer: "Quiero aprender español por qué voy a viajar a México.", feedback: "*¿Por qué?* asks why; *porque* (one word) gives the reason.", tag: "porque" }],
      placeholder: "…",
    }),
    write("U14.L13.a06", CARD.despues, "Join with *y después*: *Los sábados voy al tianguis. Cocino con mi hermana.*", ["Los sábados voy al tianguis y después cocino con mi hermana."], "*…y después cocino…*", { placeholder: "…" }),
    build("U14.L13.a07", "G112", "Put Diego's profile back in order.", ["Hola, soy Diego.", "Soy de Monterrey, pero vivo en la Ciudad de México.", "Trabajo en una escuela.", "Me gusta mucho cocinar.", "¿Platicamos?"], "Who I am, what I do, what I like, a question."),
    journal(
      "U14.L13.a08",
      "G112",
      "Your profile (50–80 words): who you are, what you usually do, what you like and what you want to do. Use *y*, *pero* or *porque*, and *también* or *primero / después / luego*.",
      "Hola, me llamo Ana y soy de Texas, pero vivo en Puebla. Soy enfermera y trabajo en un hospital. En la mañana primero camino con mi perro y después desayuno. Me gusta mucho cocinar y también me gustan los mercados. Los domingos voy al tianguis con mi hija. Quiero aprender a bailar porque me encanta la música. ¿Platicamos?",
      ABOUT_ME(DIEGO_TEXT),
      "What counts: 50–80 words; *y*, *pero / porque* and *también / primero / después / luego*; four verbs with *yo*; *me gusta(n)* right; *voy a / quiero* + infinitive. It's kept in your Journal.",
      {
        wrong: [
          copied(DIEGO_TEXT, "That's Diego's profile. *Escribe* yours."),
          {
            answer: "Hola, me llamo Ana. Soy de Texas. Vivo en Puebla. Soy enfermera. Trabajo en un hospital. En la mañana camino con mi perro. Desayuno a las ocho. Me gusta cocinar. Me gustan los mercados. Los domingos voy al tianguis con mi hija. Quiero aprender a bailar. Me encanta la música. ¿Platicamos?",
            ...noConnector("Good details! Now join some ideas: *y, pero, porque, también, después*."),
          },
        ],
      },
    ),
    turn(
      "U14.L13.a09",
      "P09",
      "Reply to Diego (20–30 words): a greeting, something you have in common, and a question.",
      "¡Hola, Diego! Yo también soy maestro y me encanta cocinar. Vivo en Puebla. ¿Qué tacos te gustan más? ¿Platicamos el sábado?",
      `^${words(18)}(?!(\\S+ ){40})(?=¡?${HELLO})(?=.*(también|tambien|como t[uú]|a m[ií] tambi[eé]n|igual))(?=.*\\?)${TEXT}$`,
      "A greeting, *también* (something in common) and a question.",
      { scene: DIEGO, long: true },
    ),
    wrapup("U14.L13.a10", ["Join ideas: *y, pero, porque, también; primero, después, luego*.", "Plan: who I am, what I do, what I like and want."], ["Next, after at least a day: the Unit 14 check."]),
  ],
};

// ---------------------------------------------------------------------------
// U14.L14 — the check: new situations only.

const HOUSE: Block = { kind: "sign", style: "street", lines: ["La casa de Toño", "Planta baja: sala, comedor, cocina", "Arriba: tres recámaras y un baño", "Patio con dos árboles"], caption: "A friend's house plan." };
const VOLUNTEER: Block = { kind: "sign", style: "street", lines: ["a short man, grey beard, glasses, smiling"], caption: "The other volunteer, Don Ramiro." };
const MY_WEEK = "Mi semana";

const L14: Lesson = {
  id: "U14.L14",
  slug: "u14-l14",
  title: "Comprobación de la Unidad 14",
  profile: "CP",
  minutes: "12–15",
  objective: "Show, in new situations, that you can introduce yourself, describe, ask and answer, order and buy, turn down an invitation kindly and write a short text about your week.",
  version: "1",
  after: ["U14.L13"],
  spacedDays: 1,
  activities: [
    {
      id: "U14.L14.a01",
      kind: "explain",
      step: 1,
      title: "Un día de voluntariado",
      concepts: ["P02", "G04", "G20", "G16", "P05", "P09", "G112"],
      blocks: [
        { kind: "text", text: "Your first day volunteering at a community kitchen. New situations, nothing new to learn, no hints. Each answer is one piece of evidence; nothing gets locked." },
        { kind: "note", text: "What counts is checked by rules: register, agreement, *hay/está*, your own questions, polite orders, a kind no, connectors. Other details are fine as you write them." },
      ],
    },
    turn("U14.L14.a02", "P02", "The coordinator, an older woman, greets you. Introduce yourself and ask her a question (usted).", "Buenos días, me llamo Sam y soy de Canadá. ¿Y usted cómo se llama?", `^(?=.*(me llamo|mi nombre es|soy))(?=.*\\?)(?=.*${sp(UD)})(?!.*${sp(TU)})(?!.*${sp("(tú|eres)")})${TEXT}$`, "*Me llamo… ¿Y usted cómo se llama?*", {
      scene: { kind: "dialogue", lines: [{ who: "Coordinadora", es: "Buenos días, bienvenido. Soy la señora Ortega." }] },
      wrong: [{ answer: "Buenos días, me llamo Sam. ¿Cómo te llamas usted?", ...registro("One register: *¿Cómo se llama usted?*") }],
    }),
    turn("U14.L14.a03", "P02", "Another volunteer, your age, says hi. Introduce yourself and ask him a question (tú).", "¡Hola! Soy Sam. ¿De dónde eres?", `^(?=.*(me llamo|mi nombre es|soy))(?=.*\\?)(?=.*${sp(TU)})(?!.*${sp("(usted|se llama|es de)")})${TEXT}$`, "*Soy… ¿De dónde eres?*", {
      scene: { kind: "dialogue", lines: [{ who: "Beto", es: "¡Hola! Soy Beto. ¿Qué tal?" }] },
      wrong: [{ answer: "¡Hola! Soy Sam. ¿De dónde es usted?", ...tuUsted("With someone your age who said *¡Hola!*: *¿De dónde eres?*") }],
    }),
    own("U14.L14.a04", "G04", "Describe Don Ramiro so someone can find him: three features.", "Es bajo. Tiene barba blanca y usa lentes.", `^(?=.*${sp("bajo")})(?=.*barba)(?=.*(lentes|anteojos))(?!.*${sp("(baja|alto|alta)")})(?!.*barba (blanco|gris)( |[,.!]|$))(?!.*es (la )?barba)${HAIR_EYES}${TEXT}$`, "*Es bajo. Tiene barba (gris / canosa) y usa lentes.*", {
      scene: VOLUNTEER,
      wrong: [{ answer: "Es baja. Tiene barba y usa lentes.", ...agree("Don Ramiro is a man: *bajo*.") }],
    }),
    own("U14.L14.a05", "G20", "Toño's house. Two sentences: one with *hay*, one with *está* or *están*.", "En la casa hay tres recámaras. El baño está arriba.", `^${words(5)}${HAY_GOOD}(?=.*${sp("(está|esta|están|estan)")})${ESTA_GOOD}${TEXT}$`, "*Hay tres recámaras. El baño está arriba.*", {
      scene: HOUSE,
      wrong: [{ answer: "Hay el baño arriba. La sala está abajo.", ...hayEsta("*Hay* doesn't take *el*: *El baño está arriba.*") }],
    }),
    turn("U14.L14.a06", "G14", "Beto asks you.", "Voy a visitar a mi hermana. ¿Y tú qué vas a hacer?", `^(?=.*voy a ${INF})(?!.*${pre("vas a")} ${INF}[^?]*$)${TEXT}$`, "*Voy a…*", {
      scene: { kind: "dialogue", lines: [{ who: "Beto", es: "¿Qué vas a hacer el fin de semana?" }] },
      wrong: [{ answer: "Vas a descansar.", ...person("About you: *Voy a descansar.*") }],
    }),
    turn("U14.L14.a07", "G16", "Ask Beto your own question about his weekend or his routine.", "¿A qué hora te levantas los domingos?", tuQuestion, "A question with a *tú* form.", {
      wrong: [{ answer: "¿Qué hago el sábado?", ...person("Asking him: *¿Qué haces el sábado?*") }],
    }),
    turn("U14.L14.a08", "P05", "After work, the taquería. Order for yourself: tacos and a drink, politely.", "¿Me da tres tacos de pastor y un agua de horchata, por favor?", `^(?=.*taco)(?=.*(agua|refresco|horchata|jamaica|caf[eé]|jugo))(?=.*(${POLITE}|por favor))${ORDER}${TEXT}$`, "*¿Me da tres tacos… y un agua de…, por favor?*", {
      wrong: [
        { answer: "¿Puedo tener tres tacos y una agua de horchata?", ...calque("*¿Me da tres tacos y un agua de horchata, por favor?*") },
        { answer: "¿Me da tres tacos y una agua de horchata, por favor?", feedback: "*un agua de horchata*.", tag: "el-agua" },
      ],
    }),
    turn("U14.L14.a09", "G21", "The bakery: conchas are $14 each and you have $50. Ask for as many as you can buy.", "¿Me da tres conchas, por favor?", `^(?=.*(tres|3) conchas)${ORDER}${TEXT}$`, "3 × 14 = 42; four would be 56.", {
      wrong: [{ answer: "¿Me da cuatro conchas, por favor?", feedback: "4 × 14 = 56: more than $50. Three: 42.", tag: "presupuesto" }],
    }),
    turn(
      "U14.L14.a10",
      "P09",
      "Your neighbour invites you to a posada on Friday, but you can't go. Say no kindly, with a reason and another option.",
      "¡Qué lástima! El viernes no puedo, tengo que trabajar. ¿Nos vemos el sábado?",
      `^(?=.*no puedo)(?=.*(tengo que ${INF}|porque|voy a ${INF}))(?=.*(\\?|otro d[ií]a|y si|${DAYS}))(?!.*tengo ${INF})(?!.*${pre("(sale|va)")}[ !.,])${TEXT}$`,
      "*No puedo, tengo que… ¿Otro día?*: kind, with a reason.",
      {
        scene: { kind: "dialogue", lines: [{ who: "Doña Carmen", es: "¡Buenas tardes! El viernes hacemos una posada en la casa. ¿Puede venir?" }] },
        wrong: [{ answer: "No.", feedback: "Add a reason and another option: *No puedo, tengo que…*", tag: "rechazo-seco" }],
      },
    ),
    write("U14.L14.a11", "G26", "*Después de cocinar todo el día: «Me ___ los pies».*", ["duelen"], "*Me duelen los pies.*", { wrong: [{ answer: "duele", ...doler("*Los pies*: *duelen*.") }], placeholder: "…" }),
    write("U14.L14.a12", "G09", "The kitchen is cold. «I'm cold.»", ["Tengo frío."], "*Tengo frío.*", { wrong: [{ answer: "Estoy frío.", ...tenerFrio("*Tengo frío.*") }], placeholder: "…" }),
    write("U14.L14.a13", "G19", "Pointing at the pots near the cook: *¿Me pasa ___ ollas?*", ["esas"], "Near the cook: *esas ollas*.", { wrong: [{ answer: "esos", ...demo("*Ollas* is feminine: *esas*.") }], placeholder: "…" }),
    journal(
      "U14.L14.a14",
      "G112",
      `Journal, «${MY_WEEK}» (50–80 words): what you do on different days this week, what you like, and a plan.`,
      "El lunes y el martes trabajo en la oficina, pero el miércoles trabajo en casa. El jueves voy al gimnasio y después ceno con mis amigos. Me gusta mucho el viernes porque no trabajo en la tarde. El sábado voy a ayudar en el comedor comunitario y también voy a cocinar con Beto. El domingo descanso y leo.",
      ABOUT_ME(DIEGO_TEXT),
      "What counts: the same as your profile: 50–80 words, three kinds of connectors, four *yo* verbs, *me gusta(n)* and a plan.",
    ),
    wrapup("U14.L14.a15", ["You introduced yourself in both registers, described, asked, ordered, bought, said no kindly and wrote about your week.", "Each answer is one piece of evidence: these come back in Unit 15 in new places."], ["Next: Unit 15, Mexican Spanish in context."]),
  ],
};

export const UNIT_14: Unit = {
  id: "U14",
  slug: "u14",
  number: 14,
  level: "a1",
  course: "A1.2",
  title: "Expresión oral y escrita básica",
  english: "Speaking and writing in everyday situations",
  purpose:
    "From understanding to producing, in the situations of Unit 13: introduce yourself and your people, describe a person and a home, ask and answer about your day, order, buy, ask the way, invite and say no kindly, talk about the weather and what hurts, and write a short text about yourself.",
  note: "Your own sentences are checked for what rules can check (register, agreement, hay/está, polite chunks, connectors); other details are yours. Speaking is practice until the voice check is ready. Your Journal texts are kept in your Journal.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12, L13, L14],
};
