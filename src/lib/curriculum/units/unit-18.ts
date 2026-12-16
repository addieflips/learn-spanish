// Unit 18 — ¿Qué estás haciendo? (Course A2.1, A2).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A2.md §2, Unidad 18 (U18.L01–L07).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// What is happening right now (estar + gerund, G32): regular and irregular
// gerunds, the pronoun with a gerund, and when Spanish uses the simple
// present instead (habits, and never the progressive for the future). Then
// the place it's used most: the phone, with Mexican formulas (P07: *¿Bueno?,
// ¿De parte de quién?, Habla…*), *ahorita* and *al rato* (P08), voice
// messages and leaving a message.
//
// A2.1 language (CA2-3): short Spanish instructions, English explanations.
// Voice messages are transcripts until reviewed audio is ready (CA2-11);
// speaking is practice (M6).
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { W, YO_ANY, build, notCopy, own, read, turn, words, wrapup, write } from "./a1";
import { LINE, PARA, TIME, at, dictation, times } from "./a2";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_18_CONTENT_KEY = "sobremesa-lesson-content-u18";

const CARD = {
  ahora: "tiempo-ahora",
  desdeCasa: "frases-medio-en-el-trabajo-manana-trabajo-desde-casa",
  bueno: "local-ojo-espana-y-doble-sentido-bueno",
  quienHabla: "frases-por-telefono-y-mensajes-bueno-quien-habla",
  hablaLaura: "frases-por-telefono-y-mensajes-habla-laura",
  estaAna: "frases-por-telefono-y-mensajes-esta-ana",
  deParteDeQuien: "local-cortesia-y-rituales-de-parte-de-quien",
  seLoPaso: "local-cortesia-y-rituales-ahorita-se-lo-paso",
  unMomento: "basico-frases-salvavidas-un-momento",
  teMarco: "frases-por-telefono-y-mensajes-te-marco-mas-tarde",
  marcar: "medio-mas-verbos-1-marcar",
  colgar: "medio-mas-verbos-1-colgar",
  celular: "basico-la-casa-celular",
  noTeEscucho: "frases-por-telefono-y-mensajes-no-te-escucho-bien",
  ahorita: "mexico-ahorita",
  alRato: "medio-tiempo-y-frecuencia-al-rato",
  ahoritaVoy: "frases-voy-vengo-ahorita-voy",
  ratito: "avanzado-expresiones-naturales-en-un-ratito",
  confirmar: "basico-verbos-comunes-3-confirmar",
  cita: "basico-salud-cita",
  taller: "ciudad-taller",
  parque: "basico-lugares-parque",
  patio: "basico-la-casa-patio",
} as const;

export const UNIT_18_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

const ESTAR = "(estoy|est[aá]s|est[aá]|estamos|est[aá]n)";
/** A gerund, with or without a pronoun glued to it. */
const GER = `${W}(ando|iendo|yendo|ándo(me|te|se|nos)|iéndo(me|te|se|nos)|ando(me|te|se|nos)|iendo(me|te|se|nos))`;
/** Estar + gerund (with or without a pronoun before *estar*). */
const PROG = `${ESTAR} ${GER}`;
/** Regularised irregular gerunds, -iendo on an -ar verb, and a gerund that agrees. */
const NO_BAD_GER = `(?!.*${at(`(leiendo|creiendo|traiendo|caiendo|oiendo|dormiendo|moriendo|deciendo|pediendo|serviendo|repetiendo|seguiendo|vestiendo|sentiendo|veniendo|ponendo|${W}(ando|iendo)s|${W}aiendo|hablendo)`)})`;
/** A gerund without *estar* before it, at the start of a sentence or after a subject pronoun. */
const NO_BARE_GER = `(?!.*${at(`(yo|t[uú]|[eé]l|ella|nosotros|ellos|ellas|ustedes) ${W}(ando|iendo)`)})(?!^${W}(ando|iendo)( |$))`;
/** The progressive used for a future plan. */
const NO_PROG_FUTURE = `(?!.*${at(`${ESTAR} ${W}(ando|iendo) mañana`)})(?!.*${at(`mañana ${ESTAR} ${W}(ando|iendo)`)})`;
/** Tú forms, to keep them out of an usted call. */
const TU_FORMS = "(est[aá]s|tienes|puedes|quieres|eres|te llamas|sabes|vienes)";

const noEstar = (feedback: string) => ({ feedback, tag: "progresivo-sin-estar" });
const irregularGer = (feedback: string) => ({ feedback, tag: "gerundio-irregular" });
const progFuture = (feedback: string) => ({ feedback, tag: "progresivo-futuro" });
const progState = (feedback: string) => ({ feedback, tag: "progresivo-estado" });
const phoneRegister = (feedback: string) => ({ feedback, tag: "registro-telefono" });
const ahoritaWhen = (feedback: string) => ({ feedback, tag: "ahorita-ambiguo" });

/** Write the gerund of a verb (TS). */
const gerund = (id: string, verb: string, english: string, answer: string, explanation: string, extra: Partial<TypeActivity> = {}) =>
  write(id, "G32", `*${verb}* (${english}) → *escribe* the *-ando / -iendo* form.`, [answer], explanation, { placeholder: "…ando / …iendo", ...extra });

/**
 * A phone number read in a transcript (LG): until reviewed audio exists the
 * learner reads it in words and writes it in figures; then it's played.
 */
function number(id: string, concept: string, prompt: string, said: string, digits: string, explanation: string): TypeActivity {
  const groups = digits.split(" ");
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "LG",
    concept,
    direction: "receptiva",
    skill: "Le",
    prompt: `${prompt} *Escribe* it in figures.`,
    cue: said,
    answers: [digits, digits.replace(/ /g, "")],
    pattern: `^${groups.join(" ?")}$`,
    placeholder: "55 …",
    explanation,
    listen: { text: said, prompt: `*Escucha*. ${prompt} *Escribe* it in figures.`, note: `«${said}», in pairs, as numbers are said on the phone in Mexico.` },
  };
}

const SPEAKING_NOTE = "Say your answers aloud too: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U18.L01

const HOUSE: Block = {
  kind: "sign",
  style: "clinic",
  lines: ["Casa de los Ortiz · 8:00 p. m.", "Papá · cocinar", "La abuela · ver la tele", "Los niños · jugar en el patio", "Lupita · estudiar"],
  caption: "Eight in the evening at the Ortiz house",
};
const PARK: Block = {
  kind: "sign",
  style: "street",
  lines: ["Parque de la colonia · domingo", "unos niños · jugar fútbol", "una señora · vender elotes", "dos señores · platicar en una banca", "un joven · correr"],
  caption: "Sunday in the neighbourhood park",
};

const L01: Lesson = {
  id: "U18.L01",
  slug: "u18-l01",
  title: "Estoy comiendo: estar + gerundio",
  profile: "GR",
  minutes: "8–10",
  objective: "Form the regular gerund and say what someone is doing right now.",
  version: "1",
  after: ["U17.L08"],
  activities: [
    {
      id: "U18.L01.a01",
      kind: "explain",
      step: 1,
      title: "Right now: estar + -ando / -iendo",
      concepts: ["G32", "G07", CARD.ahora, CARD.patio],
      blocks: [
        { kind: "text", text: "To say what is happening right now, use *estar* + a verb ending in *-ando* (for *-ar* verbs) or *-iendo* (for *-er* and *-ir* verbs). The *-ando / -iendo* part never changes; only *estar* changes. This form is the *gerund / gerundio*." },
        {
          kind: "examples",
          items: [
            { es: "cocinar → cocinando · comer → comiendo · escribir → escribiendo" },
            { es: "Estoy cocinando.", en: "I'm cooking." },
            { es: "Mi hermana está estudiando.", en: "My sister is studying." },
            { es: "Los niños están jugando en el patio.", en: "The children are playing in the yard." },
            { es: "—¿Qué estás haciendo? —Estoy viendo una película.", en: "What are you doing? — I'm watching a film." },
          ],
        },
        { kind: "note", text: "✗ *Yo comiendo* (no *estar*) · ✗ *Están comiendos* (the gerund never agrees) · ✗ *hablendo* (*-ar* verbs take *-ando*). *En este momento, ahora mismo*: right now." },
      ],
    },
    pick("U18.L01.a02", "G32", "*¿Qué estás haciendo?* Which answer is correct?", ["Estoy cocinando.", "Yo cocinando.", "Estar cocinando."], 0, "*Estoy cocinando*: *estar* conjugated + the gerund.", {
      wrong: { 1: noEstar("It needs *estar*: *Estoy cocinando*."), 2: noEstar("*Estar* changes with the person: *Estoy cocinando*.") },
    }),
    pick("U18.L01.a03", "G32", "*Completa*: *Los niños ___ jugando.*", ["están", "está", "son"], 0, "Several children: *están jugando*.", { wrong: { 1: { feedback: "Several children: *están*.", tag: "sujeto-verbo" }, 2: { feedback: "Right now is *estar*: *están jugando*.", tag: "ser-estar" } } }),
    build("U18.L01.a04", "G32", "*Ordena*.", ["Mi", "hermana", "está", "estudiando", "en su cuarto."], "*Mi hermana está estudiando en su cuarto.*"),
    gerund("U18.L01.a05", "hablar", "to speak", "hablando", "*-ar* → *-ando*: *hablando*.", { wrong: [{ answer: "hablendo", feedback: "*-ar* verbs take *-ando*: *hablando*.", tag: "iendo-en-ar" }] }),
    gerund("U18.L01.a06", "comer", "to eat", "comiendo", "*-er* → *-iendo*: *comiendo*.", { wrong: [{ answer: "comando", feedback: "*-er* verbs take *-iendo*: *comiendo*.", tag: "iendo-en-ar" }] }),
    gerund("U18.L01.a07", "escribir", "to write", "escribiendo", "*-ir* → *-iendo*: *escribiendo*."),
    write("U18.L01.a08", "G32", "*cocinar*, with *nosotros*, right now: *escribe* it.", ["estamos cocinando"], "*Estamos cocinando*.", { wrong: [{ answer: "cocinamos", feedback: "That's the simple present. Right now: *estamos cocinando*." }, { answer: "estamos cocinandos", feedback: "The gerund never changes: *estamos cocinando*.", tag: "gerundio-concordado" }] }),
    write("U18.L01.a09", "G32", "*Escribe una oración*: what is Dad doing?", ["Papá está cocinando.", "Está cocinando"], "*Papá está cocinando.*", {
      scene: HOUSE,
      pattern: "^(papá |papa |él |el )?está cocinando( en la cocina)?$",
      wrong: [{ answer: "Papá cocinando", ...noEstar("It needs *estar*: *Papá está cocinando*.") }],
    }),
    write("U18.L01.a10", "G32", "*Escribe una oración*: what are the children doing?", ["Los niños están jugando en el patio.", "Están jugando en el patio", "Los niños están jugando", "Están jugando"], "*Los niños están jugando en el patio.*", {
      scene: HOUSE,
      wrong: [{ answer: "Los niños está jugando en el patio", feedback: "Several children: *están jugando*.", tag: "sujeto-verbo" }],
    }),
    own(
      "U18.L01.a11",
      "G32",
      "Sunday in the park: *escribe* three sentences about what people are doing.",
      "Unos niños están jugando fútbol. Una señora está vendiendo elotes. Un joven está corriendo.",
      `^${times(2, PROG)}${NO_BAD_GER}${NO_BARE_GER}${notCopy("Unos niños están jugando fútbol. Una señora está vendiendo elotes. Un joven está corriendo.")}${PARA}$`,
      "What counts: two or more *está / están* + gerund.",
      { long: true, scene: PARK, wrong: [{ answer: "Unos niños jugando. Un joven corriendo.", ...noEstar("It needs *estar*: *Unos niños están jugando*.") }] },
    ),
    turn(
      "U18.L01.a12",
      "G32",
      "Your friend Pau writes. *Contesta*: what you're doing, and what someone at home is doing.",
      "Estoy cocinando la cena y mi hijo está haciendo la tarea.",
      `^(?=.*${at(`estoy ${GER}`)})(?=.*${at(`(est[aá]|est[aá]n) ${GER}`)})${NO_BAD_GER}${NO_BARE_GER}${PARA}$`,
      "What counts: *estoy* + gerund for you, *está / están* + gerund for them.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Pau", es: "¡Hola! ¿Qué estás haciendo? ¿Y tu familia?" }] }, wrong: [{ answer: "Yo cocinando y mi hijo estudiando.", ...noEstar("It needs *estar*: *Estoy cocinando y mi hijo está estudiando*.") }] },
    ),
    wrapup("U18.L01.a13", ["*Estar* + *-ando / -iendo* for what's happening right now.", "Only *estar* changes: *estoy, está, están cocinando*."], ["Next: irregular gerunds, and when Spanish doesn't use this form."]),
  ],
};

// ---------------------------------------------------------------------------
// U18.L02

const L02: Lesson = {
  id: "U18.L02",
  slug: "u18-l02",
  title: "Leyendo, durmiendo, diciendo",
  profile: "GR",
  minutes: "9–11",
  objective: "Use the frequent irregular gerunds, place the pronoun with a gerund, and choose between the simple present and the progressive.",
  version: "1",
  after: ["U18.L01"],
  activities: [
    {
      id: "U18.L02.a01",
      kind: "explain",
      step: 1,
      title: "Irregular gerunds, and when not to use them",
      concepts: ["G32", "G30", CARD.desdeCasa],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "pedir → pidiendo · decir → diciendo · servir → sirviendo · dormir → durmiendo", en: "*-ir* verbs with a stem change change here too" },
            { es: "leer → leyendo · traer → trayendo · oír → oyendo", en: "vowel + *-iendo* → *-yendo*" },
            { es: "Me estoy bañando. = Estoy bañándome.", en: "the pronoun: as with infinitives, before *estar* or glued on, with an accent mark" },
          ],
        },
        { kind: "text", text: "Spanish uses the progressive less than English. Use it for what's happening right now. For routines and your job in general, use the simple present: *Trabajo en un banco.* For future plans, never the progressive: *Mañana salgo para Monterrey* or *Voy a salir mañana*, not *Estoy saliendo mañana*. Verbs like *tener, querer, gustar* almost never go in the progressive." },
        { kind: "note", text: "In Mexico you'll hear *Esta semana estoy trabajando desde casa* for something temporary: that's correct. *Ir → yendo* exists but is rare: *Voy para allá* (I'm on my way) is more natural." },
      ],
    },
    pick("U18.L02.a02", "G32", "*Completa*: *Mañana ___ para Monterrey.*", ["salgo", "estoy saliendo"], 0, "A plan for tomorrow: *salgo* (or *voy a salir*).", { wrong: { 1: progFuture("For the future, not the progressive: *Mañana salgo* or *voy a salir*.") } }),
    pick("U18.L02.a03", "G32", "«I have a car.»", ["Tengo un carro.", "Estoy teniendo un carro."], 0, "*Tener* almost never goes in the progressive: *Tengo un carro*.", { wrong: { 1: progState("*Tener* almost never goes in the progressive: *Tengo un carro*.") } }),
    bank("U18.L02.a15", "G32", "*oír* → the *-iendo* form, with *y* between vowels:", ["oíendo", "oyendo", "oiyendo"], 1, "Like *leyendo*, the *i* between vowels becomes *y*: *oyendo*."),
    gerund("U18.L02.a04", "leer", "to read", "leyendo", "Vowel + *-iendo* → *leyendo*.", { wrong: [{ answer: "leiendo", ...irregularGer("Between two vowels, *i* becomes *y*: *leyendo*.") }] }),
    gerund("U18.L02.a05", "dormir", "to sleep", "durmiendo", "*o → u*: *durmiendo*.", { wrong: [{ answer: "dormiendo", ...irregularGer("*Dormir* changes: *durmiendo*.") }] }),
    gerund("U18.L02.a06", "decir", "to say", "diciendo", "*e → i*: *diciendo*.", { wrong: [{ answer: "deciendo", ...irregularGer("*Decir* changes: *diciendo*.") }] }),
    gerund("U18.L02.a07", "pedir", "to ask for", "pidiendo", "*e → i*: *pidiendo*.", { wrong: [{ answer: "pediendo", ...irregularGer("*Pedir* changes: *pidiendo*.") }] }),
    gerund("U18.L02.a08", "traer", "to bring", "trayendo", "Vowel + *-iendo* → *trayendo*.", { wrong: [{ answer: "traiendo", ...irregularGer("Between two vowels, *i* becomes *y*: *trayendo*.") }] }),
    write("U18.L02.a09", "G32", "*Escribe* it the other way: *Me estoy bañando.*", ["Estoy bañándome"], "*Estoy bañándome*, with an accent mark to keep the stress on *-ÁN-*.", {
      accepted: [{ answer: "Estoy bañandome", feedback: "Right. Glued to the gerund, add an accent mark: *bañándome*.", tag: "tilde" }],
      wrong: [{ answer: "Estoy me bañando", feedback: "Not in the middle: *Estoy bañándome* or *Me estoy bañando*.", tag: "pronombre-en-medio" }],
    }),
    write(
      "U18.L02.a10",
      "G32",
      "Tell a friend you're leaving for Monterrey tomorrow.",
      ["Mañana salgo para Monterrey.", "Mañana voy a salir para Monterrey", "Mañana me voy a Monterrey", "Salgo para Monterrey mañana", "Mañana voy a Monterrey", "Me voy a Monterrey mañana"],
      "*Mañana salgo para Monterrey* (or *voy a salir, me voy*): never the progressive for a plan.",
      {
        pattern: "^(mañana )?(salgo|voy a salir|me voy|voy a ir|me voy a ir|voy|viajo|voy a viajar) (para|a) monterrey( mañana)?$",
        wrong: [{ answer: "Mañana estoy saliendo para Monterrey", ...progFuture("For a plan, not the progressive: *Mañana salgo para Monterrey*.") }],
      },
    ),
    write("U18.L02.a11", "G32", "*Escribe* in Spanish: «I'm reading a very good book.»", ["Estoy leyendo un libro muy bueno"], "*Estoy leyendo un libro muy bueno.*", {
      wrong: [{ answer: "Estoy leiendo un libro muy bueno", ...irregularGer("*Leyendo*, with *y*.") }, { answer: "Leo un libro muy bueno", feedback: "Right now, as you speak: *Estoy leyendo…*" }],
    }),
    own(
      "U18.L02.a12",
      "G32",
      "Imagine it's Sunday. *Escribe*: what you normally do on Sundays, and what you're doing right now that's different.",
      "Los domingos normalmente descanso y veo series. Pero hoy estoy trabajando porque tengo mucho trabajo.",
      `^${words(8)}(?=.*${at(`(${YO_ANY.slice(1, -1)}|normalmente|siempre|los domingos)`)})(?=.*${at(PROG)})${NO_BAD_GER}${NO_BARE_GER}${notCopy("Los domingos normalmente descanso y veo series. Pero hoy estoy trabajando porque tengo mucho trabajo.")}${PARA}$`,
      "What counts: the simple present for the habit and *estoy* + gerund for now.",
      { long: true },
    ),
    turn(
      "U18.L02.a13",
      "G32",
      "Your boss writes. *Contesta*: what you're doing now, and whether you can leave early tomorrow.",
      "Estoy terminando el reporte. Sí, mañana puedo salir temprano.",
      `^(?=.*${at(PROG)})(?=.*${at("(puedo|no puedo|salgo|voy a salir|s[ií])")})${NO_PROG_FUTURE}${NO_BAD_GER}${PARA}$`,
      "What counts: *estoy* + gerund for now, and the present or *voy a* for tomorrow.",
      { long: true, scene: { kind: "dialogue", lines: [{ who: "Tu jefa", es: "Hola, ¿qué estás haciendo? ¿Puedes salir mañana temprano a ver a un cliente?" }] }, wrong: [{ answer: "Estoy terminando el reporte. Sí, mañana estoy saliendo temprano.", ...progFuture("For tomorrow: *Sí, mañana salgo temprano* or *puedo salir temprano*.") }] },
    ),
    wrapup("U18.L02.a14", ["*leyendo, trayendo, durmiendo, diciendo, pidiendo*; *estoy bañándome = me estoy bañando*.", "Progressive for now; present for habits; never the progressive for the future."], ["Next: the phone in Mexico: *¿Bueno?*"]),
  ],
};

// ---------------------------------------------------------------------------
// U18.L03

const OFFICE_CALL: Block = {
  kind: "dialogue",
  lines: [
    { who: "Recepción", es: "¿Bueno? Grupo Ortega, buenas tardes." },
    { who: "Sam", es: "Buenas tardes. ¿Se encuentra la señora López?" },
    { who: "Recepción", es: "¿De parte de quién?" },
    { who: "Sam", es: "De parte de Sam Lee." },
    { who: "Recepción", es: "Un momento, por favor. Ahorita se la paso." },
  ],
};

const L03: Lesson = {
  id: "U18.L03",
  slug: "u18-l03",
  title: "¿Bueno? Fórmulas de teléfono",
  profile: "PE",
  minutes: "8–10",
  objective: "Answer the phone, say who you are, ask for someone and say they're not there, with the formulas people use in Mexico.",
  version: "1",
  after: ["U18.L02"],
  activities: [
    {
      id: "U18.L03.a01",
      kind: "explain",
      step: 1,
      title: "¿Bueno?",
      concepts: ["P07", CARD.bueno, CARD.deParteDeQuien, CARD.hablaLaura, CARD.estaAna, CARD.unMomento, CARD.seLoPaso, CARD.teMarco, CARD.marcar, CARD.colgar, CARD.celular],
      blocks: [
        { kind: "text", text: "In Mexico people answer the phone with *¿Bueno?*, long and rising. (In other countries: *¿Aló?*, *¿Diga?* or *Hola*.) Then:" },
        OFFICE_CALL,
        {
          kind: "examples",
          items: [
            { es: "¿Está Ana? · ¿Se encuentra la señora López?", en: "Is Ana there? (friend) · Is Mrs López in? (office)" },
            { es: "¿De parte de quién? — De parte de Sam. / Habla Sam.", en: "Who's calling? — It's Sam." },
            { es: "Ahorita no está. · No se encuentra.", en: "She's not here right now. · She's not in." },
            { es: "Te marco. · Te hablo al rato.", en: "I'll call you. · I'll call you later. (In Mexico *hablar* and *marcar* also mean «to call».)" },
            { es: "Gracias, hasta luego. · Bye. · Nos hablamos.", en: "Goodbyes (*bye* is common in Mexico)" },
          ],
        },
        { kind: "note", text: `To say who you are, *Habla Sam* is what people say; *Soy Sam* is understood. *¿Quién es?* is fine at home, too direct at an office. *Ahorita se la paso* (I'll put you through) is one to understand. ${SPEAKING_NOTE}` },
      ],
    },
    pick("U18.L03.a02", "P07", "The phone rings. Which one do most people in Mexico say?", ["¿Bueno?", "¿Aló?", "¿Diga?"], 0, "*¿Bueno?* is the Mexican way to answer.", {
      wrong: { 1: { feedback: "Correct Spanish, used in other countries (Peru, Colombia…). In Mexico: *¿Bueno?*", tag: "variante-regional" }, 2: { feedback: "Correct Spanish, used in Spain. In Mexico: *¿Bueno?*", tag: "variante-regional" } },
    }),
    build("U18.L03.a03", "P07", "*Ordena* the call.", ["¿Bueno?", "Buenas tardes, ¿se encuentra la señora López?", "¿De parte de quién?", "De parte de Sam.", "Un momento, por favor."], "Answer, ask for someone, who's calling, your name, wait."),
    write("U18.L03.a04", "P07", "You call an office (*usted*). Ask if Mr Ruiz is in.", ["¿Se encuentra el señor Ruiz?", "¿Está el señor Ruiz?", "Buenas tardes, ¿se encuentra el señor Ruiz?", "Buenos días, ¿se encuentra el señor Ruiz?"], "*¿Se encuentra el señor Ruiz?* (or *¿Está…?*).", {
      pattern: "^(buen[oa]s (d[ií]as|tardes|noches),? )?¿(se encuentra|est[aá]) el señor ruiz(, por favor)?\\?$",
      wrong: [{ answer: "¿Estás el señor Ruiz?", ...phoneRegister("*¿Está el señor Ruiz?*: about him, not *tú*.") }],
    }),
    write("U18.L03.a05", "P07", "*¿De parte de quién?* Say it's Sam calling.", ["De parte de Sam", "Habla Sam", "Le habla Sam"], "*De parte de Sam* or *Habla Sam*.", {
      accepted: [{ answer: "Soy Sam", ...phoneRegister("Understood. On the phone people usually say *Habla Sam* or *De parte de Sam*.") }],
    }),
    write("U18.L03.a06", "P07", "Someone calls for your flatmate, who's out. Tell them she's not there right now.", ["Ahorita no está", "No está", "No se encuentra", "Ahorita no se encuentra", "No está ahorita"], "*Ahorita no está* (or *no se encuentra*)."),
    write("U18.L03.a07", CARD.teMarco, "Tell a friend you'll call them later (the Mexican way).", ["Te marco al rato", "Te hablo al rato", "Te marco más tarde", "Te hablo más tarde"], "*Te marco / Te hablo al rato*.", {
      pattern: "^(ahorita no puedo,? )?te (marco|hablo|llamo) (al rato|m[aá]s tarde|luego|despu[eé]s)$",
    }),
    dictation("U18.L03.a08", "P07", "Who's calling? (as a receptionist asks)", ["¿De parte de quién?"], "*¿De parte de quién?*: *quién* with its accent mark."),
    dictation("U18.L03.a09", "P07", "It's Sam speaking. Is Ana there?", ["Habla Sam. ¿Está Ana?", "Habla Sam, ¿está Ana?"], "*Habla Sam. ¿Está Ana?*"),
    turn(
      "U18.L03.a10",
      "P07",
      "You call a clinic. Greet the receptionist and ask for Dr Méndez (a woman).",
      "Buenas tardes. ¿Se encuentra la doctora Méndez?",
      `^(?=.*${at("(se encuentra|est[aá])")})(?=.*${at("(doctora|m[eé]ndez)")})(?!.*${at(TU_FORMS)})${PARA}$`,
      "What counts: *¿Se encuentra / Está la doctora Méndez?*, with *usted* manners.",
      { scene: { kind: "dialogue", lines: [{ who: "Recepción", es: "¿Bueno? Clínica Santa Fe, buenas tardes." }] }, wrong: [{ answer: "Hola, ¿estás la doctora Méndez?", ...phoneRegister("*¿Está la doctora Méndez?*: about her.") }] },
    ),
    turn(
      "U18.L03.a11",
      "P07",
      "*Contesta* the receptionist with your name.",
      "De parte de Sam Lee.",
      `^(?=.*${at(`(de parte de|habla|le habla) ${W}`)})${LINE}$`,
      "*De parte de… / Habla…*",
      { scene: { kind: "dialogue", lines: [{ who: "Recepción", es: "¿De parte de quién?" }] }, accepted: [{ answer: "Soy Sam Lee", ...phoneRegister("Understood. On the phone: *Habla Sam Lee* or *De parte de Sam Lee*.") }] },
    ),
    turn(
      "U18.L03.a12",
      "P07",
      "You answer at home. The caller asks for your flatmate, who's out. *Contesta*.",
      "Ahorita no está. Regresa al rato.",
      `^(?=.*${at("(no est[aá]|no se encuentra|sali[oó])")})${PARA}$`,
      "What counts: *(ahorita) no está / no se encuentra*.",
      { scene: { kind: "dialogue", lines: [{ who: "Llamada", es: "¿Bueno? Hola, ¿está Majo?" }] } },
    ),
    wrapup("U18.L03.a13", ["*¿Bueno? · ¿De parte de quién? · Habla… · ¿Está…? / ¿Se encuentra…? · Ahorita no está.*", "*Te marco / Te hablo al rato*."], ["Next: *ahorita* and *al rato*, the Mexican way."]),
  ],
};

// ---------------------------------------------------------------------------
// U18.L04

const msg = (who: string, es: string): Block => ({ kind: "dialogue", lines: [{ who, es }] });

const L04: Lesson = {
  id: "U18.L04",
  slug: "u18-l04",
  title: "Ahorita, al rato",
  profile: "PE",
  minutes: "7–9",
  objective: "Use *ahorita*, *al rato* and *ahorita no* the Mexican way, and ask for a time when it matters.",
  version: "1",
  after: ["U18.L03"],
  activities: [
    {
      id: "U18.L04.a01",
      kind: "explain",
      step: 1,
      title: "Ahorita: now, soon, or a moment ago",
      concepts: ["P08", CARD.ahorita, CARD.alRato, CARD.ahoritaVoy, CARD.ratito],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "—¿Ya vienes? —Ahorita voy.", en: "I'm coming (now, or in a bit)" },
            { es: "—¿Me ayudas? —Sí, al rato.", en: "later today" },
            { es: "Ahorita lo vi en la tienda.", en: "a moment ago" },
            { es: "—¿Chicles? —Ahorita no, gracias.", en: "a polite no (to a street vendor)" },
            { es: "Ahorita no está; regresa al rato.", en: "right now" },
          ],
        },
        { kind: "text", text: "*Ahorita* can mean *right now*, *in a little while* or *a little while ago*: context and tone tell you which. If it matters, ask: *¿Ahorita ahorita?* or *¿Como a qué hora?* And when someone is waiting for an exact time, give it: *Ahorita voy, como en diez minutos*." },
        { kind: "note", text: "You'll also hear *tantito*, *un ratito*, even *ahoritita*: the diminutive makes things softer and shorter." },
      ],
    },
    pick("U18.L04.a02", "P08", "*Ahorita lo vi en la tienda.* When?", ["A moment ago.", "In a moment.", "Tomorrow."], 0, "*Vi* is past: here *ahorita* is «a moment ago».", { wrong: { 1: ahoritaWhen("*Lo vi* is past: «a moment ago».") } }),
    pick("U18.L04.a03", "P08", "A vendor offers you gum: *¿Chicles, güera?* You don't want any.", ["Ahorita no, gracias.", "Al rato.", "Ahorita voy."], 0, "*Ahorita no, gracias*: the polite way to say no.", { wrong: { 1: { feedback: "That promises «later». A polite no: *Ahorita no, gracias*." }, 2: { feedback: "That's «I'm coming». A polite no: *Ahorita no, gracias*." } } }),
    read("U18.L04.a04", CARD.ahorita, "*Lee*: what does *ahorita* mean here?", msg("Mamá", "Ahorita te llamo, estoy manejando."), ["(later|in a while|soon|few minutes|in a bit|al rato|luego|after|not now|minute|when she|when i)"], "In a little while (she's driving now).", "*Estoy manejando*: she can't now, so *ahorita* = in a while.", { activityType: "TM", not: "right now|ago" }),
    read("U18.L04.a05", CARD.ahorita, "*Lee*: what does *ahorita* mean here?", msg("Beto", "Sí, ahorita lo vi en la oficina."), ["(ago|just|earlier|before|antes|recently|past)"], "A moment ago.", "*Lo vi*: past, so *ahorita* = a moment ago.", { activityType: "TM", not: "later|soon" }),
    read("U18.L04.a06", CARD.ahorita, "*Lee*: what does *ahorita* mean here?", msg("Tu jefa", "Necesito el reporte ahorita, por favor. El cliente está esperando."), ["(now|right away|immediately|ya|ahora)"], "Right now.", "*El cliente está esperando*: it's urgent, so *ahorita* = right now.", { activityType: "TM", not: "later|ago" }),
    own("U18.L04.a07", CARD.ahoritaVoy, "Your flatmate calls you to help carry boxes. You're coming in a minute. *Contesta*.", "¡Ahorita voy!", `^(?=.*${at("ahorita (voy|bajo|salgo|te ayudo)")})${LINE}$`, "*Ahorita voy*: I'm coming."),
    own("U18.L04.a08", "P08", "A vendor at the market offers you a *pulsera*. You don't want it. *Contesta* politely.", "Ahorita no, gracias.", `^(?=.*${at("ahorita no")})${LINE}$`, "*Ahorita no, gracias*.", { wrong: [{ answer: "No.", feedback: "That's dry. Polite: *Ahorita no, gracias*." }] }),
    turn(
      "U18.L04.a09",
      "P08",
      "Your friend says *Ahorita te marco*, but you have to leave at five. Ask when, or say what time works.",
      "¿Como a qué hora? Es que a las cinco tengo que salir.",
      `^(?=.*(c[oó]mo a qu[eé] hora|a qu[eé] hora|ahorita ahorita|antes de las|${TIME}))${PARA}$`,
      "What counts: asking for the time (*¿Como a qué hora?*) or giving yours (*antes de las cinco*).",
      { long: true, scene: msg("Toño", "Ahorita te marco para lo del viernes."), wrong: [{ answer: "Ok.", feedback: "*Ahorita* is open: ask *¿Como a qué hora?*, since you're leaving at five.", tag: "ahorita-ambiguo" }] },
    ),
    wrapup("U18.L04.a10", ["*Ahorita*: right now, in a while or a moment ago; *al rato*: later today; *ahorita no*: a polite no.", "When it matters: *¿Como a qué hora?*"], ["Next: three voice messages."]),
  ],
};

// ---------------------------------------------------------------------------
// U18.L05

const CLINIC_MSG: Block = msg("Buzón · Consultorio", "Buenas tardes, le habla Lucía, del consultorio del doctor Peña. Le llamo para confirmar su cita de mañana martes a las diez. Por favor, llegue quince minutos antes. Cualquier cosa, nuestro número es el cincuenta y cinco, treinta y uno, veinte, cuarenta y cuatro, setenta y ocho. Gracias, hasta luego.");
const FRIEND_MSG: Block = msg("Buzón · Rafa", "¿Bueno? ¿Dónde estás? Ya estoy afuera del cine y no encuentro la entrada. La película empieza en cinco minutos y no contestas. ¡Márcame, porfa!");
const CLEANER_MSG: Block = msg("Buzón · Tintorería", "Buenos días, le llamamos de la Tintorería La Esperanza. Su ropa ya está lista. Puede pasar por ella hoy hasta las siete. Gracias.");

const L05: Lesson = {
  id: "U18.L05",
  slug: "u18-l05",
  title: "Un mensaje de voz",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand in a voice message who's calling, why, what you need to do and how to call back.",
  version: "1",
  after: ["U18.L04"],
  activities: [
    {
      id: "U18.L05.a01",
      kind: "explain",
      step: 1,
      title: "Every message has the same shape",
      concepts: [CARD.confirmar, CARD.cita],
      blocks: [
        { kind: "text", text: "Voice messages follow a pattern: greeting → who's calling → why → what you need to do → number → goodbye. Read (soon: listen) first for *why*, then for the number." },
        { kind: "examples", items: [{ es: "confirmar · la cita", en: "to confirm · the appointment" }, { es: "regresar la llamada", en: "to call back (Mexico)" }, { es: "ya está lista · la tintorería", en: "it's ready now · the dry cleaner's" }, { es: "cualquier cosa", en: "if you need anything" }] },
        { kind: "note", text: "These will be recorded messages. Until the reviewed audio is ready, you read them. Numbers come in pairs: *cincuenta y cinco* is 55." },
      ],
    },
    build("U18.L05.a02", "P07", "*Ordena* the parts of the message.", ["Buenas tardes.", "Le habla Lucía, del consultorio.", "Le llamo para confirmar su cita.", "Por favor, llegue quince minutos antes.", "Nuestro número es el 55 3120 4478.", "Gracias, hasta luego."], "Greeting, who, why, what to do, number, goodbye."),
    read("U18.L05.a03", CARD.cita, "*Lee y contesta*: who's calling, and why?", CLINIC_MSG, ["(doctor|consultorio|clinic|office|lucia|surgery)", "(confirm|appointment|cita)"], "The doctor's office, to confirm an appointment.", "*Le llamo para confirmar su cita.*"),
    read("U18.L05.a04", CARD.cita, "*Lee y contesta*: what do you have to do?", CLINIC_MSG, ["(15|fifteen|quince)", "(early|before|antes)"], "Arrive fifteen minutes early.", "*Llegue quince minutos antes.*"),
    number("U18.L05.a05", "G21", "Lucía's number:", "cincuenta y cinco, treinta y uno, veinte, cuarenta y cuatro, setenta y ocho", "55 31 20 44 78", "In pairs: 55 31 20 44 78."),
    read("U18.L05.a06", "G32", "*Lee y contesta*: what's Rafa's problem?", FRIEND_MSG, ["(entrance|entrada|find|encuentra|outside|afuera|door|way in)"], "He's outside the cinema and can't find the entrance.", "*Ya estoy afuera del cine y no encuentro la entrada.*"),
    read("U18.L05.a07", "P07", "*Lee y contesta*: why do you think Rafa sounds annoyed?", FRIEND_MSG, ["(answer|contest|start|empieza|five|cinco|late|tarde|waiting|esper|phone|pick up)"], "The film starts in five minutes and you're not answering.", "*La película empieza en cinco minutos y no contestas.*"),
    read("U18.L05.a08", CARD.confirmar, "*Lee y contesta*: what's ready, and until when can you pick it up?", CLEANER_MSG, ["(clothes|ropa|laundry|dry)", "(7|seven|siete)"], "Your clothes; until seven today.", "*Su ropa ya está lista… hoy hasta las siete.*"),
    own(
      "U18.L05.a09",
      "P07",
      "Your flatmate's clothes are at the dry cleaner's. Leave them a note with the message.",
      "Majo: llamaron de la tintorería. Tu ropa ya está lista. Puedes pasar hoy hasta las siete.",
      `^(?=.*(tintorer[ií]a|ropa))(?=.*${at("list[ao]s?")})(?=.*(siete|7))${notCopy("Majo: llamaron de la tintorería. Tu ropa ya está lista. Puedes pasar hoy hasta las siete.")}${PARA}$`,
      "What counts: who called (the dry cleaner's), what's ready, and until when (seven).",
      { long: true, scene: CLEANER_MSG, placeholder: "Majo: …" },
    ),
    wrapup("U18.L05.a10", ["A voice message: who, why, what to do, number.", "Numbers in pairs: *cincuenta y cinco* = 55."], ["Next: you call and leave a message yourself."]),
  ],
};

// ---------------------------------------------------------------------------
// U18.L06

const RECEPTION = (line: string): Block => msg("Recepción", line);
const NO_TU = `(?!.*${at(TU_FORMS)})`;

const L06: Lesson = {
  id: "U18.L06",
  slug: "u18-l06",
  title: "Te marco: dejar un recado",
  profile: "ES",
  minutes: "10–12",
  objective: "Make a call: ask for someone, leave a complete message and say goodbye; then take a message for someone else.",
  version: "1",
  after: ["U18.L05"],
  activities: [
    {
      id: "U18.L06.a01",
      kind: "explain",
      step: 1,
      title: "A message in four pieces",
      concepts: ["P07", "P08", CARD.noTeEscucho],
      blocks: [
        { kind: "text", text: "A message has four pieces: who you are, why you're calling, what you want them to do, and your number." },
        {
          kind: "dialogue",
          lines: [
            { who: "Recepción", es: "¿Bueno?" },
            { who: "Sam", es: "Buenas tardes, ¿se encuentra el licenciado Ramírez?" },
            { who: "Recepción", es: "No, ahorita no está. ¿Quiere dejarle un recado?" },
            { who: "Sam", es: "Sí, por favor. Habla Sam Lee, de la escuela de idiomas. Es para confirmar la reunión de mañana. ¿Le puede decir que me marque? Mi número es el 55 2431 0987." },
          ],
        },
        { kind: "note", text: `*¿Le puede decir que me marque / me hable?* is a polite chunk: learn it whole (Unit 27 explains *le*). *El licenciado / la licenciada* is a common title in Mexico for someone with a degree. ${SPEAKING_NOTE}` },
      ],
    },
    build("U18.L06.a02", "P07", "*Ordena* the message.", ["Habla Sam Lee, de la escuela de idiomas.", "Es para confirmar la reunión de mañana.", "¿Le puede decir que me marque?", "Mi número es el 55 2431 0987."], "Who, why, what to do, number."),
    turn(
      "U18.L06.a03",
      "P07",
      "*La llamada.* You need to confirm tomorrow's meeting with *la licenciada Ramírez*. Greet and ask for her.",
      "Buenas tardes, ¿se encuentra la licenciada Ramírez?",
      `^(?=.*${at("(se encuentra|est[aá])")})(?=.*(licenciada|ram[ií]rez))${NO_TU}${PARA}$`,
      "What counts: *¿Se encuentra la licenciada Ramírez?*, *usted* manners.",
      { scene: RECEPTION("¿Bueno? Grupo Ortega, buenas tardes."), wrong: [{ answer: "Hola, ¿estás la licenciada Ramírez?", ...phoneRegister("*¿Está / Se encuentra la licenciada Ramírez?*: about her.") }] },
    ),
    turn("U18.L06.a04", "P07", "*Contesta*: say who's calling.", "Habla Sam Lee, de la escuela de idiomas.", `^(?=.*${at(`(de parte de|habla|le habla) ${W}`)})${NO_TU}${PARA}$`, "*Habla… / De parte de…*", {
      scene: RECEPTION("Ahorita no se encuentra. ¿De parte de quién?"),
      accepted: [{ answer: "Soy Sam Lee", ...phoneRegister("Understood. On the phone: *Habla Sam Lee*.") }],
    }),
    turn(
      "U18.L06.a05",
      "P07",
      "Leave the message: why you're calling and what you want her to do.",
      "Sí, por favor. Es para confirmar la reunión de mañana. ¿Le puede decir que me marque?",
      `^(?=.*${at("para")})(?=.*${at("(me marque|me hable|me llame|me regrese la llamada|marcarme|hablarme|llamarme)")})${NO_TU}${PARA}$`,
      "What counts: why (*es para…*) and what to do (*¿Le puede decir que me marque?*).",
      { long: true, scene: RECEPTION("¿Quiere dejarle un recado?"), wrong: [{ answer: "Sí. Mi número es el 55 2431 0987.", feedback: "Add why you're calling and what she should do: *Es para… ¿Le puede decir que me marque?*", tag: "recado-incompleto" }] },
    ),
    turn(
      "U18.L06.a06",
      "G21",
      "Repeat your number, in pairs (use 55 2431 0987 or your own).",
      "Claro: cincuenta y cinco, veinticuatro, treinta y uno, cero nueve, ochenta y siete.",
      "^(?=.*(\\d[\\d ]{7,}|cincuenta|veinti|treinta|cuarenta|sesenta|setenta|ochenta|noventa))[¡¿]?[a-záéíóúñü0-9:'-]+([,.:;!?]* [¡¿]?[a-záéíóúñü0-9:'-]+)*[?!.]*$",
      "In pairs: *cincuenta y cinco, veinticuatro…* (or in figures).",
      { scene: RECEPTION("Perdón, no le escuché bien. ¿Me repite su número?") },
    ),
    turn("U18.L06.a07", "P07", "Say goodbye.", "Muchas gracias. Hasta luego.", `^(?=.*${at("(gracias|hasta luego|que est[eé] bien|bye|adi[oó]s|buenas tardes)")})${NO_TU}${PARA}$`, "*Muchas gracias, hasta luego.*", { scene: RECEPTION("Perfecto, yo le doy su recado.") }),
    own(
      "U18.L06.a08",
      "P07",
      "Now you take a message. Write a note for your flatmate Majo with who called, why, and the number.",
      "Majo: te habló Rodrigo, del gimnasio. Mañana no hay clase de yoga. Su número es el 55 1876 2290.",
      `^(?=.*(rodrigo|gimnasio))(?=.*(yoga|clase))(?=.*(\\d\\d|cincuenta))${notCopy("Majo: te habló Rodrigo, del gimnasio. Mañana no hay clase de yoga. Su número es el 55 1876 2290.")}${PARA}$`,
      "What counts: who (Rodrigo, from the gym), why (no yoga tomorrow) and the number.",
      { long: true, scene: msg("Llamada", "Hola, habla Rodrigo, del gimnasio. Es para decirle a Majo que mañana no hay clase de yoga. Mi número es el 55 1876 2290."), placeholder: "Majo: …" },
    ),
    wrapup("U18.L06.a09", ["You called, asked for someone, left a four-piece message and repeated your number in pairs.", "You took a message for someone else."], ["Next: the Unit 18 check, after at least a day."]),
  ],
};

// ---------------------------------------------------------------------------
// U18.L07

const GARAGE_MSG: Block = msg("Buzón · Taller", "Buenas tardes, le habla Memo, del Taller Mecánico Hermanos Soto. Su carro ya está listo, pero hoy cerramos a las seis. Si no puede venir hoy, puede pasar mañana a partir de las nueve. Nuestro número es el cincuenta y cinco, cuarenta y dos, diez, ochenta y ocho, treinta y seis.");
const PARTY: Block = {
  kind: "sign",
  style: "street",
  lines: ["La fiesta de Lupita · foto", "Lupita · abrir regalos", "sus primos · bailar", "la abuela · servir pastel", "dos amigos · tomar fotos", "el perro · dormir debajo de la mesa"],
  caption: "A photo from Lupita's birthday party",
};

const L07: Lesson = {
  id: "U18.L07",
  slug: "u18-l07",
  title: "Comprobación de la Unidad 18",
  profile: "CP",
  minutes: "10–12",
  objective: "Show, in new situations, what you can do from Unit 18: what's happening now, choosing the tense, the phone and *ahorita*.",
  version: "1",
  after: ["U18.L06"],
  spacedDays: 1,
  activities: [
    {
      id: "U18.L07.a01",
      kind: "explain",
      step: 1,
      title: "Comprobación",
      concepts: [],
      blocks: [
        { kind: "text", text: "New situations, no hints. Answer what you can; nothing is locked, and anything that needs more practice comes back in your reviews." },
        { kind: "note", text: "*Lee y contesta · Escribe · Contesta*. Missing accent marks are pointed out, not counted." },
      ],
    },
    read("U18.L07.a02", CARD.taller, "*Lee y contesta*: who's calling, and why?", GARAGE_MSG, ["(garage|taller|mechanic|mecanic|memo)", "(car|carro|ready|listo)"], "Memo from the garage: your car is ready.", "*Su carro ya está listo.*"),
    read("U18.L07.a03", CARD.taller, "*Lee y contesta*: if you can't go today, when can you go?", GARAGE_MSG, ["(tomorrow|mañana|manana)", "(9|nine|nueve)"], "Tomorrow, from nine.", "*Puede pasar mañana a partir de las nueve.*"),
    number("U18.L07.a04", "G21", "The garage's number:", "cincuenta y cinco, cuarenta y dos, diez, ochenta y ocho, treinta y seis", "55 42 10 88 36", "In pairs: 55 42 10 88 36."),
    own(
      "U18.L07.a05",
      "G32",
      "Describe the party photo: *escribe* at least three things people are doing.",
      "Lupita está abriendo sus regalos. Sus primos están bailando y la abuela está sirviendo el pastel.",
      `^${times(3, PROG)}${NO_BAD_GER}${NO_BARE_GER}${notCopy("Lupita está abriendo sus regalos. Sus primos están bailando y la abuela está sirviendo el pastel.")}${PARA}$`,
      "What counts: three *está / están* + gerund, with irregular gerunds right (*sirviendo, durmiendo*).",
      { long: true, scene: PARTY, wrong: [{ answer: "La abuela está serviendo pastel, el perro está dormiendo y los primos están bailando.", ...irregularGer("*Sirviendo* and *durmiendo*.") }] },
    ),
    write("U18.L07.a06", "G32", "Tell a friend you're cooking right now.", ["Estoy cocinando", "Ahorita estoy cocinando", "Estoy cocinando ahorita", "Ahora estoy cocinando"], "*Estoy cocinando*: right now.", {
      wrong: [{ answer: "Yo cocinando", ...noEstar("*Estoy cocinando*.") }],
    }),
    write("U18.L07.a07", "G32", "Say you work at a hospital (your job, in general).", ["Trabajo en un hospital"], "*Trabajo en un hospital*: the simple present for your job.", {
      accepted: [{ answer: "Estoy trabajando en un hospital", feedback: "Correct for a temporary job (common in Mexico). For your job in general: *Trabajo en un hospital*.", tag: "progresivo-habito" }],
    }),
    write("U18.L07.a08", "G32", "Say you're going to visit your mum tomorrow.", ["Mañana voy a visitar a mi mamá", "Voy a visitar a mi mamá mañana", "Mañana visito a mi mamá"], "*Mañana voy a visitar a mi mamá* (or *visito*).", {
      wrong: [{ answer: "Mañana estoy visitando a mi mamá", ...progFuture("For a plan: *Mañana voy a visitar a mi mamá*.") }],
    }),
    write("U18.L07.a09", "G32", "Say your children are sleeping right now.", ["Mis hijos están durmiendo", "Ahorita mis hijos están durmiendo", "Mis hijos están durmiendo ahorita"], "*Están durmiendo*.", {
      wrong: [{ answer: "Mis hijos están dormiendo", ...irregularGer("*Durmiendo*.") }],
    }),
    read("U18.L07.a10", CARD.ahorita, "*Lee*: what does *ahorita* mean here?", msg("Recepción", "Ahorita no está; regresa al rato."), ["(right now|now|at the moment|at this moment|currently)"], "Right now.", "*Ahorita no está*: at the moment.", { activityType: "TM", not: "later|ago" }),
    read("U18.L07.a11", CARD.ahorita, "*Lee*: what does *ahorita* mean here?", msg("Pau", "Ahorita voy, ¡ya casi termino!"), ["(moment|soon|minute|shortly|coming|bit|while|few)"], "In a moment.", "*Ya casi termino*: she's nearly done, so *ahorita* = in a moment.", { activityType: "TM", not: "ago" }),
    own(
      "U18.L07.a12",
      "P07",
      "You call the garage back but Memo isn't there. Write the message you leave: who you are, why, and what you want.",
      "Buenas tardes. Habla Kim Lee. Es para decirle a Memo que paso por mi carro mañana a las diez. Gracias.",
      `^${words(8)}(?=.*${at("(habla|de parte de|soy|le habla)")})(?=.*${at("para")})${NO_TU}${notCopy("Buenas tardes. Habla Kim Lee. Es para decirle a Memo que paso por mi carro mañana a las diez. Gracias.")}${PARA}$`,
      "What counts: who you are (*Habla…*) and why (*Es para…*), with *usted* manners.",
      { long: true, scene: GARAGE_MSG },
    ),
    wrapup("U18.L07.a13", ["You used Unit 18 in new situations: the progressive, choosing the tense, a voice message, *ahorita*, a message of your own.", "Anything that needs more practice comes back in your reviews."], ["Next: Unit 19, *Comparar*: more, less, as… as."]),
  ],
};

export const UNIT_18: Unit = {
  id: "U18",
  slug: "u18",
  number: 18,
  level: "a2",
  course: "A2.1",
  title: "¿Qué estás haciendo?",
  english: "What are you doing?",
  purpose:
    "Say what's happening right now with estar + gerund, and when Spanish uses the simple present instead. Then the phone in Mexico: ¿Bueno?, ¿De parte de quién?, Habla…, ahorita and al rato, voice messages, and leaving a message with your number in pairs.",
  note: "Voice messages are transcripts until reviewed audio is ready, and speaking is practice. Phone formulas are the Mexican ones; other countries' (¿Aló?, ¿Diga?) are shown as such.",
  lessons: [L01, L02, L03, L04, L05, L06, L07],
};
