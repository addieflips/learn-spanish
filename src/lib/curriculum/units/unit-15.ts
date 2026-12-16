// Unit 15 — Español mexicano cotidiano y contexto cultural (Course A1.2, A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §5, Unidad 15 (U15.L01–L12).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Consolidates the Mexican Spanish the learner has used since Unit 1 and makes
// the system visible: neutral or colloquial, formal or informal, who says what
// to whom, everyday customs, and how Spanish varies inside Mexico and between
// countries. Colloquial forms are taught to understand (TM, LG); producing
// them is optional. Spain's forms are accepted with a note, never marked
// wrong. The last three lessons close A1: an integrated reading and message,
// a chained scenario, and the A1 level check (reading, writing and written
// interaction; the listening part waits for reviewed audio and speaking stays
// practice, M6).
import { bank, pick } from "../build";
import type { Block, Lesson, TypeActivity, Unit } from "../types";
import { INF, TEXT, TU, UD, W, YO_ANY, journal, own, pre, read, sp, tuQuestion, tuUsted, turn, udQuestion, words, wrapup, write, type ReadExtra } from "./a1";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_15_CONTENT_KEY = "sobremesa-lesson-content-u15";

const CARD = {
  aquiNomas: "basico-como-estas-aqui-nomas",
  ahiLaLlevo: "v-ahi-la-llevo",
  queTal: "saludos-que-tal",
  igualmente: "basico-nombres-y-presentaciones-igualmente",
  cuidese: "v-cuidese",
  cuidate: "basico-saludos-cuidate",
  provecho: "local-cortesia-y-rituales-provecho",
  buenProvecho: "basico-palabras-de-cortesia-buen-provecho",
  conPermiso: "basico-palabras-de-cortesia-con-permiso",
  disculpe: "basico-palabras-de-cortesia-disculpe",
  mande: "saludos-mande",
  joven: "basico-adjetivos-1-joven",
  senorita: "basico-familia-y-personas-senorita",
  ustedes: "preguntas-ustedes",
  carro: "basico-transporte-y-direcciones-carro",
  celular: "basico-la-casa-celular",
  computadora: "basico-la-casa-computadora",
  departamento: "ciudad-departamento",
  jugo: "mercado-jugo",
  alberca: "extra-naturaleza-ciencia-y-lugares-1-alberca",
  popote: "local-palabras-del-nahuatl-popote",
  chamba: "mexico-chamba",
  lana: "mexico-lana",
  quePadre: "mexico-que-padre",
  neta: "mexico-la-neta",
  orale: "mexico-orale",
  andale: "basico-si-no-y-respuestas-andale",
  aguas: "mexico-aguas",
  queOnda: "mexico-que-onda",
  sale: "mexico-sale",
  ahorita: "mexico-ahorita",
  alRato: "medio-tiempo-y-frecuencia-al-rato",
  luegoLuego: "v-luego-luego",
  ofrenda: "basico-celebraciones-ofrenda",
  entreSemana: "v-entre-semana",
  troca: "v-troca",
  coche: "basico-transporte-y-direcciones-coche",
  izquierda: "basico-transporte-y-direcciones-izquierda",
} as const;

export const UNIT_15_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Pattern snippets and local builders

const STATE = "(bien|mal|m[aá]s o menos|regular|todo bien|aqu[ií] nom[aá]s|ah[ií] la llevo|cansad[oa]|content[oa]|ocupad[oa]|enferm[oa]|feliz|triste)";
/** Words that only fit tú: never in a turn to someone you call usted. */
const TU_ONLY = "(t[uú]|te|tus?|oye|cu[ií]date|que te vaya|bye|bai|qu[eé] onda|dame|tr[aá]eme)";
const TU_MORE = `(${TU.slice(1, -1)}|estás|estas|vienes|sabes|necesitas|prefieres)`;
const USTEDES = "(ustedes|quieren|buscan|tienen|necesitan|van|viajan|vienen|son|están|estan|se llaman|les gusta|les gustan|prefieren|pueden|viven|trabajan|hacen|llegan|regresan|salen|toman)";
const COLLOQ = "(depa|refri|chamba|lana|qu[eé] padre|qu[eé] onda|neta|[oó]rale|sale|bye|bai|aguas)";
const SPAIN = "(vosotros|vosotras|quer[eé]is|ten[eé]is|vais|sois|est[aá]is|pod[eé]is)";
const POLITE = "(me (da|trae|regala|pone|pasa|vende|cobra)|quisiera|me podr[ií]a)";
const DAYS = "(lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)s?";
/** Asking for a concrete time after *ahorita* or *al rato* (P08). */
const PRECISE = "(qu[eé] hora|cu[aá]nto|cu[aá]ntos minutos|ahorita ahorita|exactamente|d[oó]nde est[aá]s|en cu[aá]nto|a las|cu[aá]ndo)";

const registro = (feedback: string) => ({ feedback, tag: "registro-mezclado" });
const colloquial = (feedback: string) => ({ feedback, tag: "registro-coloquial" });
const formula = (feedback: string) => ({ feedback, tag: "formula-cortesia" });
const noReturn = (feedback: string) => ({ feedback, tag: "pregunta-de-vuelta" });
const timeOfDay = (feedback: string) => ({ feedback, tag: "saludo-hora" });
const vocative = (feedback: string) => ({ feedback, tag: "vocativo" });
const ahoritaNow = (feedback: string) => ({ feedback, tag: "ahorita-literal" });
const variant = (answer: string, feedback: string) => ({ answer, feedback, tag: "variante-regional" });

/** What an expression means in its context (TM, receptive): every key must appear. */
function gist(id: string, concept: string, prompt: string, scene: Block, keys: string[], model: string, explanation: string, extra: ReadExtra = {}): TypeActivity {
  return { ...read(id, concept, prompt, scene, keys, model, explanation, extra), step: 5, activityType: "TM" };
}

const line = (who: string, es: string, en?: string) => (en ? { who, es, en } : { who, es });
const say1 = (who: string, es: string, en?: string): Block => ({ kind: "dialogue", lines: [line(who, es, en)] });

const SPEAKING_NOTE = "Say the phrases aloud too, warmly: speaking is practice for now, and it will count once the voice check is ready.";

// ---------------------------------------------------------------------------
// U15.L01

const L01: Lesson = {
  id: "U15.L01",
  slug: "u15-l01",
  title: "¿Cómo estás? Saludos de verdad",
  profile: "CO",
  minutes: "8–10",
  objective: "Answer *¿Cómo está(s)?* and ask back naturally for the relationship, and understand the relaxed answers you hear in Mexico.",
  version: "1",
  after: ["U14.L14"],
  activities: [
    {
      id: "U15.L01.a01",
      kind: "explain",
      step: 1,
      title: "A greeting, not a health check",
      concepts: ["P01", "P02", "P10", CARD.aquiNomas, CARD.ahiLaLlevo],
      blocks: [
        { kind: "text", text: "You've greeted people since Unit 3. In Mexico, *¿Cómo está?* is usually part of saying hello, not a real question about your health. Answer briefly and ask back: *Bien, gracias, ¿y usted?* Returning the question is polite; skipping it can sound cold." },
        {
          kind: "examples",
          items: [
            { es: "—Buenos días, don Ramón. ¿Cómo está? —Muy bien, gracias, ¿y usted?", en: "an older neighbour: usted" },
            { es: "—¡Hola! ¿Cómo estás? —Aquí nomás, ¿y tú?", en: "a friend: tú. *Aquí nomás*: not much, same as always" },
            { es: "—¿Qué tal? —Ahí la llevo. Mucho trabajo.", en: "a coworker. *Ahí la llevo*: getting by" },
            { es: "¿Cómo le va? · ¿Cómo te va?", en: "how's it going? (usted · tú)" },
          ],
        },
        { kind: "note", text: "*Aquí nomás* and *ahí la llevo* are informal and friendly, used with people you know (Mexico). Understand them; using them is optional. *¿Qué tal?* works with everyone. With older neighbours, *don* or *doña* + first name is respectful and warm: *doña Carmen*." },
        { kind: "note", text: `To say you feel fine, say *Estoy bien*. *Estoy bueno / buena* means something else in Mexico (it comments on looks). ${SPEAKING_NOTE}` },
      ],
    },
    pick("U15.L01.a02", "P01", "Your neighbour passes you in the hallway: *¿Cómo está?* What fits best?", ["Bien, gracias, ¿y usted?", "Bueno, ayer tengo dolor de cabeza, y hoy…", "Estoy bueno."], 0, "Short, and ask back.", {
      wrong: { 1: { feedback: "In passing it's a greeting: answer briefly and ask back." }, 2: { feedback: "*Estoy bueno* comments on looks in Mexico. Say *Estoy bien*.", tag: "estoy-bueno" } },
    }),
    pick("U15.L01.a03", CARD.aquiNomas, "A friend answers *Aquí nomás*. She means…", ["Not much, same as always.", "I'm right here.", "Only here, nowhere else."], 0, "*Aquí nomás*: nothing new, same as always."),
    bank("U15.L01.a13", "P02", "Your older neighbour: *¿Cómo está?* Answer and ask back.", ["Bien, ¿y tú?", "Bien, gracias, ¿y usted?"], 1, "She used *usted*, so you send it back with *usted*.", { wrong: { 0: { feedback: "She spoke with *usted*; answer with *usted* too.", tag: "tu-usted" } } }),
    own("U15.L01.a04", "P01", "Doña Carmen, your older neighbour: *Buenos días. ¿Cómo está?* Answer and ask back.", "Bien, gracias, ¿y usted?", `^(?=.*${sp(STATE)})(?=.*y usted)(?!.*${sp("y t[uú]")})${TEXT}$`, "Answer briefly and ask back with *usted*: *Bien, gracias, ¿y usted?*", {
      wrong: [
        { answer: "Bien, gracias, ¿y tú?", ...tuUsted("With an older neighbour: *¿y usted?*") },
        { answer: "Bien, gracias.", ...noReturn("Ask back too: *Bien, gracias, ¿y usted?*") },
        { answer: "Estoy bueno.", feedback: "*Estoy bueno* comments on looks. Say *Estoy bien, gracias, ¿y usted?*", tag: "estoy-bueno" },
      ],
      placeholder: "…",
    }),
    own("U15.L01.a05", "P01", "Your friend Toño: *¡Hola! ¿Cómo estás?* Answer and ask back.", "Bien, cansada pero bien, ¿y tú?", `^(?=.*${sp(STATE)})(?=.*y t[uú])(?!.*usted)${TEXT}$`, "With a friend: *¿y tú?*", {
      wrong: [
        { answer: "Bien, ¿y usted?", ...tuUsted("Toño is your friend: *¿y tú?*") },
        { answer: "Bien.", ...noReturn("Ask back: *Bien, ¿y tú?*") },
      ],
      placeholder: "…",
    }),
    gist("U15.L01.a06", CARD.ahiLaLlevo, "A coworker answers your *¿Qué tal?* What does she mean?", say1("Lucía", "Ahí la llevo. Mucho trabajo."), ["getting by|so so|not bad|managing|surviv|more or less|mas o menos|regular|ok|okay|alright|all right|hanging in|fine"], "She's getting by: busy, but OK.", "*Ahí la llevo*: getting by, so-so (informal, with people you know).", { not: "very well|great|excellent|muy bien|terrible" }),
    gist("U15.L01.a07", CARD.aquiNomas, "What does your friend mean?", { kind: "dialogue", lines: [line("Tú", "¿Qué tal tu semana?"), line("Andrés", "Aquí nomás. ¿Y la tuya?")] }, ["same|not much|nothing much|nothing new|as usual|the usual|as always|normal|nada nuevo|igual|ok|okay|fine|alright|all right"], "Not much, same as always.", "*Aquí nomás*: nothing new, same as always."),
    write("U15.L01.a08", "P02", "*¿Cómo le va?* is the usted question. Write the tú version.", ["¿Cómo te va?"], "*¿Cómo te va?* (tú) · *¿Cómo le va?* (usted)", {
      wrong: [
        { answer: "¿Cómo le vas?", ...registro("With tú: *te* and *va*: *¿Cómo te va?*") },
        { answer: "¿Cómo te vas?", ...registro("*Te va* («it goes for you»): *¿Cómo te va?*") },
      ],
      placeholder: "¿…?",
    }),
    turn("U15.L01.a09", "P01", "On the way to the tiendita at 10 a.m., doña Carmen stops you. Greet her, answer, ask back and tell her where you're going.", "Buenos días, doña Carmen. Bien, gracias, ¿y usted? Voy a la tiendita.", `^(?=.*(buenos d[ií]as|buen d[ií]a))(?=.*${sp(STATE)})(?=.*y usted)(?=.*voy)(?!.*${sp(TU_ONLY)})${TEXT}$`, "*Buenos días* (morning) + answer + *¿y usted?* + *Voy a…*", {
      scene: say1("Doña Carmen", "Buenos días. ¿Cómo está? ¿Adónde va tan temprano?", "Where are you off to so early?"),
      wrong: [
        { answer: "Buenas noches, doña Carmen. Bien, gracias, ¿y usted? Voy a la tiendita.", ...timeOfDay("At 10 a.m.: *Buenos días*.") },
        { answer: "Buenos días, doña Carmen. Bien, gracias, ¿y tú? Voy a la tiendita.", ...tuUsted("With doña Carmen: *¿y usted?*") },
        { answer: "Buenos días. Voy a la tiendita.", ...noReturn("Answer her *¿Cómo está?* and ask back: *Bien, gracias, ¿y usted?*") },
      ],
    }),
    turn("U15.L01.a10", "P02", "Then your friend Toño. React to what he says with a question.", "¿Por qué? ¿Trabajas mucho?", `^(?=.*\\?)(?=.*(por qu[eé]|${sp(TU_MORE)}))(?!.*${sp("(usted|est[aá] usted|se siente)")})${TEXT}$`, "A question shows interest: *¿Por qué? ¿Trabajas mucho? ¿Dormiste mal?*", {
      scene: { kind: "dialogue", lines: [line("Toño", "¡Hola! ¿Qué tal?"), line("Tú", "Bien, ¿y tú?"), line("Toño", "Uf, ahí la llevo. Estoy muy cansado.")] },
      wrong: [
        { answer: "¿Por qué está cansado usted?", ...tuUsted("Toño is your friend: *¿Por qué estás cansado?*") },
        { answer: "Yo también.", feedback: "Ask him something: *¿Por qué? ¿Trabajas mucho?*", tag: "sin-pregunta" },
      ],
    }),
    turn("U15.L01.a11", "P01", "You keep walking. Say goodbye to doña Carmen.", "Que le vaya bien, doña Carmen. Hasta luego.", `^(?=.*(que le vaya bien|cu[ií]dese|hasta luego|hasta pronto|hasta ma[nñ]ana|nos vemos|adi[oó]s|con permiso|buen d[ií]a))(?!.*${sp(TU_ONLY)})${TEXT}$`, "*Que le vaya bien. Hasta luego.*", {
      wrong: [{ answer: "Cuídate, doña Carmen.", ...tuUsted("*Cuídate* is tú. With her: *Cuídese* or *Que le vaya bien*.") }],
    }),
    wrapup("U15.L01.a12", ["*¿Cómo está?* is a greeting: answer briefly and ask back (*¿y usted? / ¿y tú?*).", "*Aquí nomás* and *ahí la llevo*: relaxed answers among people who know each other."], ["Next: goodbyes and Mexican courtesy."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L02

const L02: Lesson = {
  id: "U15.L02",
  slug: "u15-l02",
  title: "Despedidas y cortesía mexicana",
  profile: "PE",
  minutes: "8–10",
  objective: "Say goodbye and use *con permiso, ¡provecho!, que le vaya bien, cuídese* and *gracias* with their answers, at the right moment.",
  version: "1",
  after: ["U15.L01"],
  activities: [
    {
      id: "U15.L02.a01",
      kind: "explain",
      step: 1,
      title: "Polite phrases come in pairs",
      concepts: ["P03", "P01", "P04", CARD.conPermiso, CARD.provecho, CARD.cuidese, CARD.igualmente],
      blocks: [
        { kind: "text", text: "You know *gracias, con permiso, disculpe* and *¿mande?* from Unit 6. Many polite phrases come in pairs: someone says one thing and you answer with another." },
        {
          kind: "examples",
          items: [
            { es: "Gracias. → De nada. (A usted.)", en: "a vendor may answer *a usted*: thank *you*" },
            { es: "Que le vaya bien. → Igualmente. / Gracias, a usted también.", en: "have a good day → you too" },
            { es: "Cuídese. (usted) / Cuídate. (tú) → Usted también. / Tú también.", en: "take care: a fixed goodbye" },
            { es: "Con permiso. → Pásele. / Adelante.", en: "to pass in front of someone, leave the table or a room, or enter a home" },
            { es: "¡Provecho! (¡Buen provecho!) → Gracias.", en: "to people who are eating, as you pass or leave" },
          ],
        },
        { kind: "note", text: "*¿Mande?* when you didn't hear: polite and very common in Mexico; *¿Cómo?* and *¿Perdón?* are fine too. *¿Qué?* alone can sound abrupt with strangers. *Con permiso* to get past; *disculpe* to get attention; *perdón* after bumping into someone." },
        { kind: "note", text: "*¿Me regala una bolsa?* («could I have a bag?») is a polite request you'll hear in some regions. It doesn't mean «for free». You may also hear *Propio* answering *con permiso*, and *bye* among young people." },
      ],
    },
    pick("U15.L02.a02", "P03", "The lady at the shop says *Que le vaya bien.* You answer…", ["Igualmente.", "De nada.", "Con permiso."], 0, "*Que le vaya bien* → *Igualmente* or *Gracias, a usted también*.", {
      wrong: { 1: { feedback: "*De nada* answers *gracias*.", tag: "formula-cortesia" } },
    }),
    pick("U15.L02.a03", "P05", "At a shop counter: *¿Me regala una bolsa?* It means…", ["Could I have a bag?", "Give me a bag for free.", "Do you sell bags?"], 0, "A polite request; it doesn't mean free."),
    bank("U15.L02.a14", "P03", "You're leaving a friend's house. You say…", ["Con permiso.", "¡Provecho!", "Nos vemos, cuídate."], 2, "Saying goodbye: *Nos vemos, cuídate.* *Con permiso* is for getting past; *¡Provecho!* for people eating."),
    write("U15.L02.a04", "P03", "You need to get past someone in a narrow hallway. What do you say?", ["Con permiso."], "*Con permiso*: to pass in front of someone.", {
      accepted: [
        { answer: "Disculpe.", ...formula("Understood. To get past, the usual phrase is *con permiso*.") },
        { answer: "Permiso.", ...formula("Right, people often shorten it. In full: *Con permiso*.") },
      ],
      wrong: [{ answer: "Perdón.", ...formula("*Perdón* is after bumping into someone. To get past: *Con permiso*.") }],
    }),
    write("U15.L02.a05", CARD.provecho, "You walk past a table where people are eating. What do you say?", ["¡Provecho!", "Provecho", "¡Buen provecho!", "Buen provecho"], "*¡Provecho!* to people who are eating.", { placeholder: "¡…!" }),
    write("U15.L02.a06", CARD.igualmente, "The shop lady says *Que le vaya bien.* You answer.", ["Igualmente.", "Gracias, igualmente.", "Igualmente, gracias.", "Gracias, a usted también.", "A usted también.", "Gracias, usted también.", "Usted también.", "Igualmente, que le vaya bien."], "*Igualmente* or *Gracias, a usted también*.", {
      wrong: [
        { answer: "De nada.", ...formula("*De nada* answers *gracias*. Here: *Igualmente*.") },
        { answer: "Tú también.", ...tuUsted("She said *le* (usted): *Usted también* or *Igualmente*.") },
      ],
    }),
    write("U15.L02.a07", CARD.cuidate, "Your friend says *Cuídate mucho.* You answer.", ["Tú también.", "Tú también, gracias.", "Gracias, tú también.", "Igualmente.", "Gracias, igualmente."], "*Tú también*: she used *tú*.", {
      wrong: [{ answer: "Usted también.", ...tuUsted("Your friend used *tú*: *Tú también*.") }],
    }),
    own("U15.L02.a08", CARD.cuidese, "Saying goodbye to an older woman you've just met. Wish her well or tell her to take care (usted).", "Que le vaya bien. Cuídese.", `^(?=.*(que le vaya bien|cu[ií]dese))(?!.*${sp(TU_ONLY)})${TEXT}$`, "*Que le vaya bien* · *Cuídese*: the usted goodbyes.", {
      wrong: [
        { answer: "Cuídate mucho.", ...tuUsted("*Cuídate* is tú. With her: *Cuídese*.") },
        { answer: "Que te vaya bien.", ...tuUsted("With usted: *Que le vaya bien*.") },
      ],
    }),
    write("U15.L02.a09", "P01", "5 p.m. You walk into a small waiting room where people are sitting. What do you say as you come in?", ["Buenas tardes.", "Buenas tardes a todos.", "Buenas."], "Greeting as you walk in is common: *Buenas tardes*.", {
      wrong: [{ answer: "Buenos días.", ...timeOfDay("At 5 p.m.: *Buenas tardes*.") }],
    }),
    turn("U15.L02.a10", "P03", "Lunch at your friend Mariana's house. Her mother opens the door (usted). Greet her and answer kindly.", "Buenas tardes, señora. Muchas gracias. Con permiso.", `^(?=.*(buenas|buenos|hola))(?=.*(gracias|con permiso|mucho gusto))(?!.*${sp(TU_ONLY)})${TEXT}$`, "*Buenas tardes, señora. Gracias. Con permiso* (as you go in).", {
      scene: say1("Mamá de Mariana", "¡Pásele, pásele! Bienvenido, está en su casa.", "Come in! Welcome, make yourself at home."),
      wrong: [{ answer: "¡Hola! Gracias, ¿y tú cómo estás?", ...tuUsted("With Mariana's mother: *¿y usted cómo está?*") }],
    }),
    turn("U15.L02.a11", "P03", "You've finished eating and want to get up. Mariana's grandmother is still eating. Say the two phrases for this moment.", "Con permiso. ¡Provecho!", `^(?=.*con permiso)(?=.*provecho)${TEXT}$`, "*Con permiso* (you get up) + *¡Provecho!* (she's still eating).", {
      wrong: [
        { answer: "Con permiso.", ...formula("And for the grandmother, who's still eating: *¡Provecho!*") },
        { answer: "¡Provecho!", ...formula("You're getting up from the table: *Con permiso* too.") },
      ],
    }),
    turn("U15.L02.a12", "P01", "Time to go. Thank Mariana's mother for the meal and say goodbye (usted).", "Muchas gracias por la comida, señora. Que le vaya bien.", `^(?=.*gracias)(?=.*(que le vaya bien|cu[ií]dese|hasta luego|hasta pronto|nos vemos|adi[oó]s|con permiso|buenas tardes|buenas noches))(?!.*${sp(TU_ONLY)})${TEXT}$`, "*Gracias por la comida. Que le vaya bien / Hasta luego.*", {
      wrong: [
        { answer: "Gracias por la comida. ¡Bye!", ...tuUsted("*Bye* is for young friends. With her: *Hasta luego* or *Que le vaya bien*.") },
        { answer: "Hasta luego.", ...formula("Thank her for the meal too: *Muchas gracias por la comida.*") },
      ],
    }),
    wrapup("U15.L02.a13", ["Pairs: *gracias → de nada*, *que le vaya bien → igualmente*, *cuídate → tú también*, *¡provecho! → gracias*.", "*Con permiso* to get past or leave; *disculpe* for attention; *perdón* after a bump."], ["Next: how to call someone: *joven, señorita, señor, doña*."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L03

const L03: Lesson = {
  id: "U15.L03",
  slug: "u15-l03",
  title: "Llamar a alguien: joven, señorita, señor",
  profile: "PE",
  minutes: "7–9",
  objective: "Get the attention of a stranger or someone serving you respectfully, and understand what people call you.",
  version: "1",
  after: ["U15.L02"],
  activities: [
    {
      id: "U15.L03.a01",
      kind: "explain",
      step: 1,
      title: "Disculpe always works",
      concepts: ["P06", CARD.disculpe, CARD.joven, CARD.senorita],
      blocks: [
        { kind: "text", text: "*Disculpe* always works and is the safest choice. Then, depending on the person:" },
        {
          kind: "examples",
          items: [
            { es: "Joven, ¿me trae la cuenta, por favor?", en: "*joven*: waiters, shop assistants, young men (even if not so young)" },
            { es: "Señora, ¿a cómo están las naranjas?", en: "*señora* / *señor*: adult women and men" },
            { es: "Señorita, ¿dónde están los baños?", en: "*señorita*: young women. Some prefer *señora*, or just *disculpe*" },
            { es: "Buenas tardes, doña Lupe. · Buenos días, don Ramón.", en: "*don/doña* + first name: people you know, mostly older" },
            { es: "Buenas tardes, señora García.", en: "with a surname: *señor / señora*" },
          ],
        },
        { kind: "note", text: "*Oiga* («excuse me, listen») is direct; on its own it can sound abrupt, and with *disculpe* it's much softer. *¡Oye!* is a tú form: not for strangers. Never whistle or snap your fingers at a waiter." },
        { kind: "note", text: "Vendors may call you *güero/güera, güerito, jefe, amigo, seño, marchante/marchanta*: friendly sales talk in Mexico, not a comment on your looks. You don't need to use them." },
      ],
    },
    pick("U15.L03.a02", "P06", "At the market: *¿Qué le damos, güerita?* The vendor is…", ["Being friendly to a customer: sales talk.", "Commenting on your hair.", "Being rude."], 0, "Vendors' *güerita, jefe, marchanta*: friendly sales talk."),
    bank("U15.L03.a13", "basico-adjetivos-1-joven", "At a fonda, to get the attention of the waiter (about 20):", ["Oye, tú…", "Joven, por favor…", "Señora, por favor…"], 1, "In Mexico *joven* politely calls a young man who serves you."),
    gist("U15.L03.a03", "P06", "At a fonda. Who is *joven* here?", say1("Señora", "Joven, ¿me trae la cuenta, por favor?"), ["waiter|mesero|server|staff|employee|the man serving|the guy serving|young man"], "The waiter.", "*Joven* is how you call a waiter or shop assistant, whatever his age."),
    write("U15.L03.a04", CARD.disculpe, "The safest word to get anyone's attention:", ["Disculpe."], "*Disculpe* works with everyone.", {
      accepted: [
        { answer: "Oiga.", ...vocative("It's correct; alone it can sound direct. *Disculpe* is softer.") },
        { answer: "Perdón.", ...vocative("People say it. The safest for getting attention: *Disculpe*.") },
      ],
      wrong: [{ answer: "Oye.", ...tuUsted("*Oye* is a tú form and sounds abrupt with strangers: *Disculpe*.") }],
    }),
    write("U15.L03.a05", "P06", "Your neighbour Lupe is 70. Greet her in the morning, with respect and warmth.", ["Buenos días, doña Lupe.", "Buen día, doña Lupe."], "*Don/doña* + first name: *Buenos días, doña Lupe.*", {
      accepted: [{ answer: "Buenos días, señora Lupe.", ...vocative("You'll hear it. The usual with a first name: *doña Lupe*.") }],
      wrong: [{ answer: "Buenos días, Lupe.", ...vocative("With an older neighbour, add *doña*: *Buenos días, doña Lupe.*") }],
    }),
    write("U15.L03.a06", "P06", "Your neighbour Mrs. García (surname). Greet her in the afternoon.", ["Buenas tardes, señora García."], "With a surname: *señora García*.", {
      wrong: [{ answer: "Buenas tardes, doña García.", ...vocative("*Doña* goes with a first name; with a surname: *señora García*.") }],
    }),
    own("U15.L03.a07", "P06", "A young shop assistant (a man). Get his attention and ask where something is.", "Joven, ¿dónde está el pan?", `^(?=.*(joven|disculpe|perd[oó]n))(?=.*\\?)(?!.*${sp("(oye|g[uü]er[oa]|amigo|jefe)")})(?!.*${sp(TU)})${TEXT}$`, "*Joven / Disculpe, ¿dónde está…?*", {
      wrong: [{ answer: "Oye, ¿dónde está el pan?", ...tuUsted("*Oye* is tú: *Joven* or *Disculpe*.") }],
    }),
    own("U15.L03.a08", "P06", "An older man in the street. Ask him something.", "Disculpe, señor, ¿dónde está el metro?", `^(?=.*(disculpe|se[nñ]or|perd[oó]n|buenos|buenas))(?=.*\\?)(?!.*${sp("(oye|joven|g[uü]er[oa]|amigo|jefe)")})(?!.*${sp(TU_MORE)})${TEXT}$`, "*Disculpe, señor, ¿…?*", {
      wrong: [
        { answer: "Oye, ¿dónde está el metro?", ...tuUsted("With an older stranger: *Disculpe, señor, ¿dónde está el metro?*") },
        { answer: "Joven, ¿dónde está el metro?", ...vocative("*Joven* is for younger men and staff. With an older man: *señor*.") },
      ],
    }),
    own("U15.L03.a09", "P05", "A waiter of about 50 at a fonda. Ask for the bill.", "Joven, ¿me trae la cuenta, por favor?", `^(?=.*(joven|disculpe|se[nñ]or))(?=.*cuenta)(?!.*${sp("(oye|g[uü]er[oa]|dame|tr[aá]eme)")})${TEXT}$`, "*Joven* works for waiters of any age: *Joven, ¿me trae la cuenta?*", {
      wrong: [{ answer: "¡Oye! La cuenta.", ...tuUsted("*Joven / Disculpe, ¿me trae la cuenta, por favor?*") }],
    }),
    own("U15.L03.a10", "P06", "A police officer, a woman. Ask where the bus stop is.", "Disculpe, señora, ¿dónde está la parada del camión?", `^(?=.*(disculpe|se[nñ]ora|oficial|perd[oó]n|buenos|buenas))(?=.*\\?)(?!.*${sp("(oye|joven|g[uü]er[oa]|amiga|seño)")})(?!.*${sp(TU_MORE)})${TEXT}$`, "*Disculpe, señora / oficial, ¿dónde está…?*", {
      wrong: [{ answer: "Oye, ¿dónde está la parada?", ...tuUsted("*Disculpe, señora, ¿dónde está la parada?*") }],
    }),
    gist("U15.L03.a11", "P06", "At the tianguis a vendor calls you *marchanta*. What is she calling you?", say1("Vendedora", "¿Qué va a llevar, marchanta? Las fresas están muy buenas."), ["customer|client|cliente|clienta|regular|buyer|shopper"], "A customer: friendly sales talk.", "*Marchante/marchanta*: customer, said warmly by vendors."),
    wrapup("U15.L03.a12", ["*Disculpe* always works. *Joven* for staff, *señor/señora* for adults, *doña Lupe* (first name), *señora García* (surname).", "Vendors' *güerita, jefe, marchanta* are friendly sales talk."], ["Next: *tú* or *usted* in new situations, and *ustedes*."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L04

const USTEDES_Q = `^(?=¿)(?=.*${sp(USTEDES)})(?!.*${sp(TU)})(?!.*${sp(SPAIN)})${TEXT}$`;

const L04: Lesson = {
  id: "U15.L04",
  slug: "u15-l04",
  title: "¿Tú o usted? en México",
  profile: "GR",
  minutes: "8–10",
  objective: "Choose *tú* or *usted* in new family, work and service situations; accept an offer to switch to *tú*; use *ustedes* for any group.",
  version: "1",
  after: ["U15.L03"],
  activities: [
    {
      id: "U15.L04.a01",
      kind: "explain",
      step: 1,
      title: "When in doubt, usted",
      concepts: ["P02", CARD.ustedes],
      blocks: [
        { kind: "text", text: "Start with *usted* for adults you don't know, older people and formal services. Use *tú* with friends, people your age in relaxed places, and children. If you're not sure, choose *usted*: a bit too formal is a small problem; too familiar can bother someone." },
        {
          kind: "examples",
          items: [
            { es: "¿Quieres un café? · ¿Quiere un café?", en: "tú · usted: the verb changes" },
            { es: "tu familia · su familia; te llamo · le llamo", en: "tú · usted: possessives and *te/le* change too" },
            { es: "—Señora, ¿usted vive aquí? —Sí, pero háblame de tú. Me llamo Rocío. —Ah, gracias. ¿Y tú trabajas por aquí?", en: "she offers *tú*: switch in your next turn" },
            { es: "¿Ustedes quieren algo de tomar?", en: "*ustedes* for any group, friends or strangers" },
          ],
        },
        { kind: "note", text: "Families vary: in many, children say *tú* to their parents; in some, especially traditional or rural families, *usted* to parents and grandparents. At work, *usted* with clients and with the boss at first; titles like *licenciado/licenciada* or *ingeniero/ingeniera* are common in Mexico. In some cafés young staff say *tú* to young customers." },
        { kind: "note", text: "Usually the older person or the boss offers *tú*: *Háblame de tú*, *Puedes hablarme de tú*. Accept with *Está bien, gracias* (or *¡Sale!* among young people) and use *tú* from then on. *Vosotros* is Spain's plural for friends; in Mexico, *ustedes* for everyone." },
      ],
    },
    pick("U15.L04.a02", "P02", "Your new boss, about 60, on your first day.", ["usted", "tú"], 0, "*Usted* until she offers *tú*."),
    pick("U15.L04.a03", "P02", "A child at the park.", ["tú", "usted"], 0, "*Tú* with children."),
    write("U15.L04.a04", "P02", "Change to usted: *¿Quieres un café?*", ["¿Quiere un café?", "¿Usted quiere un café?", "¿Quiere usted un café?", "¿Quiere un café usted?"], "*¿Quiere (usted) un café?*", {
      wrong: [{ answer: "¿Usted quieres un café?", ...registro("One register: *usted* goes with *quiere*.") }],
      placeholder: "¿…?",
    }),
    write("U15.L04.a05", "P02", "Change to tú: *¿Cómo está su familia?*", ["¿Cómo está tu familia?"], "*Su* (usted) → *tu* (tú). The verb stays: *la familia está*.", {
      wrong: [
        { answer: "¿Cómo estás tu familia?", ...registro("The subject is *tu familia*: *¿Cómo está tu familia?*") },
        { answer: "¿Cómo estás, su familia?", ...registro("Change the possessive: *¿Cómo está tu familia?*") },
      ],
      placeholder: "¿…?",
    }),
    write("U15.L04.a06", CARD.ustedes, "A group of friends: ask if they want something to drink.", ["¿Ustedes quieren algo de tomar?", "¿Quieren algo de tomar?", "¿Quieren algo de beber?", "¿Ustedes quieren algo de beber?", "¿Quieren tomar algo?", "¿Ustedes quieren tomar algo?"], "*¿Quieren algo de tomar?*: *ustedes*, even with friends.", {
      accepted: [
        variant("¿Queréis algo de tomar?", "That's Spain's *vosotros*: right there. In Mexico: *¿Quieren algo de tomar?*"),
        variant("¿Vosotros queréis algo de tomar?", "That's Spain's *vosotros*: right there. In Mexico: *¿Ustedes quieren algo de tomar?*"),
      ],
      wrong: [{ answer: "¿Quieres algo de tomar?", feedback: "*Quieres* is for one person. A group: *¿Quieren…?*", tag: "ustedes-plural" }],
      placeholder: "¿…?",
    }),
    own("U15.L04.a07", "P02", "First day at a small travel agency. Your coworker is 25. Ask him a question (tú).", "¿Desde cuándo trabajas aquí?", tuQuestion, "With a coworker your age: *tú*: *trabajas, vives, eres…*", {
      wrong: [{ answer: "¿Dónde vive usted?", ...tuUsted("With a coworker your age: *¿Dónde vives?*") }],
      placeholder: "¿…?",
    }),
    own("U15.L04.a08", "P02", "The director is about 60. Ask her a question (usted).", "¿Usted trabaja aquí desde hace mucho?", udQuestion, "With the director: *usted*: *trabaja, vive, es…*", {
      wrong: [{ answer: "¿Trabajas aquí desde hace mucho?", ...tuUsted("With the director: *¿Trabaja aquí…?*") }],
      placeholder: "¿…?",
    }),
    own("U15.L04.a09", CARD.ustedes, "Two clients arrive together. Ask them a question (ustedes).", "¿Ustedes adónde quieren viajar?", USTEDES_Q, "Two people: *ustedes*: *¿Quieren…? ¿Buscan…? ¿Viajan…?*", {
      wrong: [
        { answer: "¿Usted quiere viajar?", ...registro("Two clients: *¿Ustedes quieren viajar?*") },
        { answer: "¿Quieres viajar?", feedback: "Two clients: *¿Quieren viajar?*", tag: "ustedes-plural" },
      ],
      placeholder: "¿…?",
    }),
    turn("U15.L04.a10", "P02", "The director offers tú. Accept and ask her something, now with tú.", "Está bien, gracias. ¿Y tú cuántos años tienes en la agencia?", `^(?=.*\\?)(?=.*${sp(TU_MORE)})(?!.*${sp(UD)})${TEXT}$`, "Accept and switch in your next turn: *Gracias. ¿Y tú…?*", {
      scene: say1("Directora", "Oye, por favor, háblame de tú. Me llamo Rocío."),
      wrong: [
        { answer: "Gracias. ¿Y usted dónde vive?", ...tuUsted("She offered *tú*: switch now: *¿Y tú dónde vives?*") },
        { answer: "Gracias. ¿Usted vives aquí?", ...registro("Now with tú: *¿Tú vives aquí?*") },
      ],
    }),
    gist("U15.L04.a11", "P02", "At the agency, a client says: *Licenciada, ¿tiene un minuto?* What is *licenciada*?", say1("Cliente", "Licenciada, ¿tiene un minuto?"), ["degree|graduate|professional|title|university|licenciatura|lawyer|attorney|boss|manager|director"], "A title for a woman with a university degree, used at work.", "*Licenciado/licenciada*: a title for people with a university degree, common at work in Mexico."),
    wrapup("U15.L04.a12", ["Doubt → *usted*. Friends, your age, children → *tú*. Groups → *ustedes*.", "When someone offers *tú* (*háblame de tú*), accept and switch."], ["Next: everyday Mexican words, neutral and colloquial."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L05

const OWNER: Block = say1("Dueña", "Buenas tardes. El departamento tiene dos recámaras y cuesta nueve mil pesos al mes. ¿Le interesa?");

const L05: Lesson = {
  id: "U15.L05",
  slug: "u15-l05",
  title: "Palabras de todos los días en México",
  profile: "PE",
  minutes: "7–9",
  objective: "Use the everyday Mexican words for daily life and recognise their colloquial equivalents, knowing where each one fits.",
  version: "1",
  after: ["U15.L04"],
  activities: [
    {
      id: "U15.L05.a01",
      kind: "explain",
      step: 1,
      title: "Neutral or colloquial",
      concepts: ["P10", CARD.chamba, CARD.lana, CARD.quePadre, CARD.alberca, CARD.popote],
      blocks: [
        { kind: "text", text: "Some words are simply the normal Mexican word: use them anywhere: *carro, celular, camión* (bus), *jugo, recámara, platicar, lentes, computadora, alberca* (swimming pool), *popote* (straw)." },
        {
          kind: "examples",
          items: [
            { es: "depa (departamento) · refri (refrigerador)", en: "informal but very widespread: friends, family, neighbours" },
            { es: "chamba (trabajo) · lana (dinero)", en: "informal: friends and family, not in a formal job" },
            { es: "¡Qué padre! (¡qué bien!, ¡qué bonito!)", en: "informal: friends, family, coworkers" },
            { es: "Mi chamba está lejos. → Mi trabajo está lejos.", en: "informal → neutral" },
          ],
        },
        { kind: "note", text: "*Padre* is also «father» and *lana* is also «wool»: the context tells you which. Some of these words are used in other countries too; not all are only Mexican. *Carro* and *coche* are both correct; *coche* is the usual word in Spain." },
      ],
    },
    pick("U15.L05.a02", CARD.chamba, "*chamba* is…", ["Colloquial: with friends and family.", "The general word: use it anywhere."], 0, "*Chamba* (work, job) is informal. In a formal email: *trabajo*."),
    gist("U15.L05.a03", CARD.lana, "What is *lana* here?", say1("Toño", "¿Tienes lana para el taxi?"), ["money|dinero|cash|feria"], "Money.", "*Lana*: money (informal, Mexico). It's also «wool».", { not: "wool" }),
    gist("U15.L05.a04", CARD.chamba, "What is *chamba* here?", say1("Mari", "Mi chamba está lejos: tomo el camión y luego el metro."), ["job|work|trabajo|office|oficina"], "Her job.", "*Chamba*: job, work (informal)."),
    gist("U15.L05.a05", CARD.quePadre, "What does Toño mean?", say1("Toño", "¡Qué padre tu playera!"), ["cool|nice|great|awesome|pretty|beautiful|bonit|lovely|neat|que bien|i like|like it"], "How cool, he likes your T-shirt.", "*¡Qué padre!*: how cool, how nice (informal).", { not: "father|dad" }),
    write("U15.L05.a06", CARD.popote, "In Mexico, the word for a drinking straw:", ["el popote", "popote"], "*el popote* (from Nahuatl).", { placeholder: "el…" }),
    write("U15.L05.a07", CARD.alberca, "In Mexico, the word for a swimming pool:", ["la alberca", "alberca"], "*la alberca*. You'll also hear *piscina* in other countries.", {
      accepted: [variant("la piscina", "Right in many countries. In Mexico, the usual word is *la alberca*."), variant("piscina", "Right in many countries. In Mexico, the usual word is *la alberca*.")],
      placeholder: "la…",
    }),
    write("U15.L05.a08", "P10", "Rewrite for your teacher (neutral): *Mi chamba está lejos.*", ["Mi trabajo está lejos."], "Neutral: *trabajo*.", {
      wrong: [{ answer: "Mi chamba está lejos.", ...colloquial("For a teacher, the neutral word: *Mi trabajo está lejos.*") }],
    }),
    write("U15.L05.a09", "P10", "Neutral: *Vivo en un depa con dos recámaras.*", ["Vivo en un departamento con dos recámaras."], "Neutral: *departamento*. *Recámara* is already the normal word.", {
      wrong: [{ answer: "Vivo en un depa con dos recámaras.", ...colloquial("The neutral word: *departamento*.") }],
    }),
    write("U15.L05.a10", "P10", "Neutral: *No tengo lana para el taxi.*", ["No tengo dinero para el taxi."], "Neutral: *dinero*.", {
      wrong: [{ answer: "No tengo lana para el taxi.", ...colloquial("The neutral word: *dinero*.") }],
    }),
    turn("U15.L05.a11", "P02", "You want to rent this apartment. Answer the owner (usted, neutral words): say you're interested and ask one question.", "Buenas tardes. Sí, me interesa. ¿Puedo ver el departamento el sábado?", `^(?=.*\\?)(?!.*${sp(COLLOQ)})(?!.*${sp(TU_ONLY)})(?!.*${sp(TU)})${TEXT}$`, "Neutral words and *usted*: *¿Puedo ver el departamento? ¿Incluye el agua?*", {
      scene: OWNER,
      wrong: [
        { answer: "¡Qué padre! ¿Cuándo puedo ver el depa?", ...colloquial("To the owner, neutral words: *¡Qué bien! ¿Cuándo puedo ver el departamento?*") },
        { answer: "Sí, me interesa. ¿Tienes fotos?", ...tuUsted("With the owner: *¿Tiene fotos?*") },
      ],
    }),
    wrapup("U15.L05.a12", ["General Mexican words go anywhere: *carro, celular, camión, recámara, alberca, popote*.", "*Depa, refri, chamba, lana, ¡qué padre!*: informal, for friends and family."], ["Next: expressions you'll hear among friends: *¿qué onda?, ¿neta?, órale*."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L06

const PARTY: Block = {
  kind: "dialogue",
  lines: [line("Paco", "¿Qué onda? ¿Vienes a la fiesta?"), line("Tú", "¿Neta es hoy?"), line("Paco", "Sí, a las ocho."), line("Tú", "¡Órale! Sale, ahí nos vemos.")],
};

const L06: Lesson = {
  id: "U15.L06",
  slug: "u15-l06",
  title: "¿Neta? Expresiones frecuentes",
  profile: "CO",
  minutes: "7–9",
  objective: "Understand the most frequent colloquial expressions among friends and know who they're for.",
  version: "1",
  after: ["U15.L05"],
  activities: [
    {
      id: "U15.L06.a01",
      kind: "explain",
      step: 1,
      title: "Understand first; use them later, with friends",
      concepts: ["P10", CARD.queOnda, CARD.neta, CARD.sale, CARD.orale, CARD.andale, CARD.aguas],
      blocks: [
        { kind: "text", text: "You'll hear these everywhere in informal Mexican Spanish. Understand them first; later, if you want, use them with friends." },
        {
          kind: "examples",
          items: [
            { es: "¿Qué onda?", en: "what's up? Young, informal: friends, not older strangers or services" },
            { es: "¡Qué padre!", en: "how cool! Informal: friends, family, coworkers" },
            { es: "¿Neta? · la neta", en: "really? · the truth. Young, informal: not with the boss" },
            { es: "Sale", en: "OK, deal. Informal: friends, coworkers, informal services" },
            { es: "¡Órale!", en: "OK, wow! or come on!, by the tone. Informal" },
            { es: "Ándale · ándale pues (ándele with usted)", en: "go on, that's it, OK then. Friends, family, neighbours" },
            { es: "¡Aguas!", en: "watch out! A quick warning" },
            { es: "Este…", en: "um… (to think while speaking): with everyone" },
          ],
        },
        { kind: "note", text: "All are Mexican or very common in Mexico; some are heard in other countries too, and they don't all mean the same everywhere. Friends also use rude words; Sobremesa doesn't teach them at this level." },
      ],
    },
    pick("U15.L06.a02", CARD.aguas, "*¡Aguas!* is…", ["A warning", "A greeting", "Agreement"], 0, "*¡Aguas!*: watch out!"),
    gist("U15.L06.a03", CARD.queOnda, "What does Paco's *¿Qué onda?* mean?", PARTY, ["up|hello|hey|how|que tal|hola|greet|salud"], "What's up? (a greeting)", "*¿Qué onda?*: what's up? An informal greeting."),
    gist("U15.L06.a04", CARD.neta, "And *¿Neta es hoy?*", PARTY, ["really|seriously|for real|de verdad|en serio|true|truth|verdad"], "Really? It's today?", "*¿Neta?*: really? for real?"),
    gist("U15.L06.a05", CARD.sale, "And *Sale* at the end?", PARTY, ["ok|okay|deal|alright|all right|fine|sure|de acuerdo|esta bien|agreed|yes|si|va"], "OK, deal.", "*Sale*: OK, deal (informal).", { not: "leave|leaves|exit|go out|goes out|sale price|discount" }),
    gist("U15.L06.a06", CARD.aguas, "On the street:", say1("Señor", "¡Aguas, viene un carro!"), ["watch out|careful|look out|cuidado|danger|heads up|warning|beware"], "Watch out!", "*¡Aguas!*: watch out!", { not: "water|agua " }),
    gist("U15.L06.a07", CARD.andale, "What does *Ándale* mean here?", { kind: "dialogue", lines: [line("Tú", "¿Te ayudo con las bolsas?"), line("Doña Rosa", "Ándale, gracias.")] }, ["yes|ok|okay|sure|please|go ahead|alright|all right|si|thank"], "Yes, please. Go ahead.", "*Ándale*: yes, go ahead, OK."),
    gist("U15.L06.a08", CARD.orale, "Here *¡Órale!* is surprise. What does it mean?", { kind: "dialogue", lines: [line("Lalo", "Me voy a vivir a Japón."), line("Mari", "¡Órale!")] }, ["wow|really|cool|whoa|no way|amazing|surpris|great|que padre|increible|incredible"], "Wow!", "Here *¡Órale!* is surprise: wow!"),
    pick("U15.L06.a09", "P10", "Your boss says *Buenos días*. Is *¿Qué onda?* a good answer?", ["No: Buenos días, ¿cómo está?", "Yes, it's friendly."], 0, "*¿Qué onda?* is for friends. With the boss: *Buenos días, ¿cómo está?*"),
    write("U15.L06.a10", "P01", "For your boss, rewrite *¿Qué onda?* as a neutral greeting.", ["Buenos días, ¿cómo está?"], "*Buenos días / ¿Qué tal? / ¿Cómo está?*", {
      pattern: `^(?=.*(buenos d[ií]as|buenas tardes|buenas noches|qu[eé] tal|c[oó]mo est[aá]|c[oó]mo le va|hola))(?!.*(onda|est[aá]s|te va|${sp("t[uú]")}))${TEXT}$`,
      wrong: [{ answer: "¿Qué onda, jefe?", ...colloquial("With the boss, neutral: *Buenos días, ¿cómo está?*") }],
    }),
    write("U15.L06.a11", "P10", "For a formal message, rewrite *¡Qué padre!*", ["¡Qué bien!"], "*¡Qué bien! / ¡Excelente! / ¡Qué gusto!*", {
      pattern: `^[¡]?(?=.*(qu[eé] (bien|bueno|buena|bonito|bonita|interesante|gusto|maravilla)|excelente|me (da gusto|alegra)|muy bien|perfecto|estupendo))(?!.*(padre|neta|[oó]rale))${TEXT}$`,
      wrong: [{ answer: "¡Qué padre!", ...colloquial("For a formal message: *¡Qué bien!*") }],
    }),
    write("U15.L06.a12", "P10", "To your older neighbour, rewrite *Sale, ahí nos vemos.*", ["Está bien, ahí nos vemos."], "*Está bien / De acuerdo / Claro, nos vemos.*", {
      pattern: `^(?=.*(est[aá] bien|de acuerdo|claro|perfecto|muy bien|${sp("s[ií]")}))(?!.*${sp("(sale|va|[oó]rale|ok|okay)")})${TEXT}$`,
      wrong: [{ answer: "Sale, ahí nos vemos.", ...colloquial("With an older neighbour: *Está bien, ahí nos vemos.*") }],
    }),
    wrapup("U15.L06.a13", ["*¿Qué onda?, ¿neta?, sale, órale, ándale, ¡aguas!*: informal; understand them, use them with friends if you like.", "With the boss or someone older: the neutral version."], ["Next: *ahorita, al rato, luego*: when is now?"]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L07

const GROUP_CHAT: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Mari: Llego como a las siete y media.", "Luis: Yo al rato paso, todavía no sé a qué hora.", "Beto: ¡Ahorita llego!", "Mari: Por cierto, ahorita lo vi en la tienda, a Beto. (vi = I saw)"],
  caption: "Group chat: «¿A qué hora llegan?»",
};

const L07: Lesson = {
  id: "U15.L07",
  slug: "u15-l07",
  title: "Ahorita, al rato, luego",
  profile: "CO",
  minutes: "7–9",
  objective: "Understand *ahorita*, *al rato* and *luego* in context, and ask for a concrete time when it matters.",
  version: "1",
  after: ["U15.L06"],
  activities: [
    {
      id: "U15.L07.a01",
      kind: "explain",
      step: 1,
      title: "When is ahorita?",
      concepts: ["P08", CARD.ahorita, CARD.alRato, CARD.luegoLuego],
      blocks: [
        { kind: "text", text: "*Ahorita* comes from *ahora* («now»), made small. In Mexico it can mean right now, in a little while, later (maybe), or even a moment ago. Context and tone tell you which." },
        {
          kind: "examples",
          items: [
            { es: "Ahorita se lo traigo.", en: "the waiter: in a few minutes" },
            { es: "Ahorita te marco.", en: "a friend: I'll call you (soon… or later). *Marcar*: to call, in Mexico" },
            { es: "Ahorita no, gracias.", en: "to a vendor: a kind no, not «later»" },
            { es: "Nos vemos al rato. · Luego te digo.", en: "later, no exact time" },
            { es: "Viene luego luego.", en: "informal: right away" },
          ],
        },
        { kind: "note", text: "If the time matters, ask: *¿Como a qué hora?*, or among friends *¿Ahorita ahorita?* Being vague is often politeness, not lack of interest. The *-ita* in *ahorita* is a diminutive; you'll see more in A2." },
      ],
    },
    pick("U15.L07.a02", CARD.ahorita, "The waiter: *Ahorita se lo traigo.*", ["In a few minutes.", "Next week.", "He already brought it."], 0, "From a waiter, *ahorita* is a few minutes."),
    pick("U15.L07.a03", CARD.ahorita, "A customer tells a vendor *Ahorita no, gracias.* That's…", ["A kind no.", "Yes, but later.", "Come back in five minutes."], 0, "*Ahorita no, gracias*: a kind no.", {
      wrong: { 1: { feedback: "It's a kind no, not a promise.", tag: "ahorita-literal" } },
    }),
    read("U15.L07.a04", "P08", "When does Mari arrive?", GROUP_CHAT, ["(7(:| )?30|siete y media|seven thirty|half past seven)"], "At about 7:30.", "*Como a las siete y media*: about 7:30."),
    read("U15.L07.a05", CARD.alRato, "When does Luis come?", GROUP_CHAT, ["later|not sure|don t know|dont know|no se|unknown|al rato|mas tarde|no time|unclear|no exact|doesn t know|doesnt know"], "Later; he doesn't know the time.", "*Al rato*: later, no exact time.", { not: "right now|seven|siete|7" }),
    read("U15.L07.a06", CARD.ahorita, "Mari's last message: when did she see Beto?", GROUP_CHAT, ["moment ago|minute ago|minutes ago|just now|just saw|earlier|before|hace un momento|already|ago|recently|antes"], "A moment ago.", "*Ahorita lo vi*: a moment ago. *Ahorita* can even point to the past.", { not: "later|soon|future" }),
    own("U15.L07.a07", "P08", "The movie starts in 40 minutes. Beto writes *¡Ahorita llego!* Ask him for a concrete time.", "¿Como a qué hora llegas?", `^(?=.*\\?)(?=.*${PRECISE})(?!.*${sp("(usted|llega|viene)")})${TEXT}$`, "*¿Como a qué hora? ¿En cuánto llegas? ¿Ahorita ahorita?*", {
      wrong: [
        { answer: "Ok, te espero.", ...ahoritaNow("When the time matters, ask: *¿Como a qué hora llegas?*") },
        { answer: "¿A qué hora llega usted?", ...tuUsted("Beto is your friend: *¿A qué hora llegas?*") },
      ],
      placeholder: "¿…?",
    }),
    turn("U15.L07.a08", "G14", "Beto answers. Write your decision with a reason.", "Voy a comprar los boletos porque la película empieza en cuarenta minutos.", `^(?=.*voy a ${INF})(?=.*${sp("(porque|pero|entonces|as[ií] que|y)")})${TEXT}$`, "*Voy a… porque…*", {
      scene: say1("Beto", "Jaja, la neta estoy como a media hora."),
      wrong: [{ answer: "Te espero.", feedback: "Say what you're going to do and why: *Voy a comprar los boletos porque…*", tag: "conector-ausente" }],
    }),
    write("U15.L07.a09", "P08", "A vendor offers you gum on the metro. Say a kind no.", ["Ahorita no, gracias."], "*Ahorita no, gracias* or *No, gracias*.", {
      pattern: `^(ahorita no|no)(, | )gracias([, ]+(joven|se[nñ]or|se[nñ]ora|se[nñ]orita|do[nñ]a|don)( ${W})?)?$`,
      wrong: [{ answer: "No.", ...formula("Kinder with *gracias*: *Ahorita no, gracias.*") }],
    }),
    write("U15.L07.a10", CARD.alRato, "Tell a friend you'll see them later today (no exact time).", ["Nos vemos al rato.", "Al rato nos vemos.", "Nos vemos más tarde.", "Más tarde nos vemos.", "Nos vemos luego.", "Luego nos vemos."], "*Nos vemos al rato.*", {
      wrong: [{ answer: "Nos vemos ahora.", feedback: "*Ahora* is now. Later: *al rato*.", tag: "ahorita-literal" }],
    }),
    gist("U15.L07.a11", CARD.luegoLuego, "*Viene luego luego.* When is he coming?", say1("Señora", "Ya le hablé al plomero. Viene luego luego."), ["right away|immediately|now|soon|enseguida|straight away|quick|in a minute|at once|ya"], "Right away.", "*Luego luego* (informal): right away. *Luego* alone: later.", { not: "later|tomorrow" }),
    wrapup("U15.L07.a12", ["*Ahorita*: now, soon, later or a moment ago: context decides. *Al rato, luego*: later. *Luego luego*: right away.", "When the time matters: *¿Como a qué hora?*"], ["Next: everyday customs in central Mexico."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L08

const ITZEL: Block = {
  kind: "sign",
  style: "cafe",
  lines: [
    "Me llamo Itzel y vivo en Puebla. Entre semana como a las tres: es la comida más grande del día. Cerca de mi trabajo hay una fonda con comida corrida: sopa, guisado y agua por noventa y cinco pesos.",
    "Los martes hay tianguis en mi calle. Ahí compro fruta, verdura y, a veces, ropa. Para ir al trabajo tomo el camión.",
    "En septiembre, el día 15 en la noche, mi familia y yo vemos el Grito en la tele, y el 16 no trabajo. En noviembre ponemos una ofrenda para el Día de Muertos con fotos de mis abuelos, flores de cempasúchil y pan de muerto.",
  ],
  caption: "Itzel's week (el Grito: the Independence celebration on the night of September 15)",
};

const L08: Lesson = {
  id: "U15.L08",
  slug: "u15-l08",
  title: "Costumbres cotidianas",
  profile: "CO",
  minutes: "8–10",
  objective: "Understand a short text about everyday customs in central Mexico and connect them with the situations of the course.",
  version: "1",
  after: ["U15.L07"],
  activities: [
    {
      id: "U15.L08.a01",
      kind: "explain",
      step: 1,
      title: "Common habits, not rules",
      concepts: [CARD.entreSemana, CARD.ofrenda],
      blocks: [
        { kind: "text", text: "Customs vary across Mexico and from family to family. This text describes common habits in central Mexico, not rules for everyone." },
        {
          kind: "examples",
          items: [
            { es: "la comida", en: "the main meal of the day, usually between 2 and 4 p.m." },
            { es: "el tianguis", en: "a street market on a fixed day of the week" },
            { es: "entre semana", en: "on weekdays" },
            { es: "el Grito, el 16 de septiembre", en: "Independence: the night of the 15th, then the holiday on the 16th" },
            { es: "la ofrenda, el cempasúchil, el pan de muerto", en: "Day of the Dead (1–2 November): an altar with photos, marigolds and a sweet bread to remember family who died" },
          ],
        },
        { kind: "note", text: "Many people say *buenos días* when they walk into a small shop, a waiting room or an elevator. Day of the Dead is not Halloween, even though the dates are close." },
      ],
    },
    pick("U15.L08.a02", "P01", "In Mexico, *la comida* usually means…", ["The main meal, between 2 and 4 p.m.", "A quick lunch at noon.", "Breakfast."], 0, "*La comida*: the main meal, usually 2–4 p.m."),
    read("U15.L08.a03", CARD.entreSemana, "What time does Itzel eat on weekdays?", ITZEL, ["(3|tres|three)"], "At three.", "*Entre semana como a las tres.*"),
    read("U15.L08.a04", "G21", "How much is the comida corrida?", ITZEL, ["(95|noventa y cinco|ninety( |-)?five)"], "95 pesos.", "*Noventa y cinco pesos.*"),
    read("U15.L08.a05", "G20", "What does she buy at the tianguis?", ITZEL, ["frut|fruit", "verdur|vegetable|veg"], "Fruit, vegetables and sometimes clothes.", "*Compro fruta, verdura y, a veces, ropa.*"),
    read("U15.L08.a06", "G11", "What does Itzel's family do on the night of the 15th?", ITZEL, ["grito|tele|tv|television|watch"], "They watch el Grito on TV.", "*Vemos el Grito en la tele.*"),
    read("U15.L08.a07", CARD.ofrenda, "What three things are on the ofrenda?", ITZEL, ["foto|photo|picture", "flor|flower|cempas|marigold", "pan|bread"], "Photos of her grandparents, marigolds and pan de muerto.", "*Fotos de mis abuelos, flores de cempasúchil y pan de muerto.*"),
    write("U15.L08.a08", CARD.entreSemana, "«On weekdays I work.» *Escribe* it in Spanish.", ["Entre semana trabajo.", "Trabajo entre semana.", "Entre semana yo trabajo.", "Yo trabajo entre semana."], "*Entre semana trabajo.*", { placeholder: "…" }),
    pick("U15.L08.a09", CARD.ofrenda, "Día de Muertos is…", ["A time to remember family who died, with ofrendas.", "The Mexican Halloween."], 0, "Not Halloween, even though the dates are close.", {
      wrong: { 1: { feedback: "Not Halloween: it's about remembering family who died." } },
    }),
    own("U15.L08.a10", "G11", "Compare with your country or your family in 2–3 sentences.", "En mi país comemos a las doce. No hay tianguis, pero hay mercados los sábados.", `^${words(6)}(?=.*${sp("en mi (pa[ií]s|familia|casa|ciudad|pueblo)")})(?=.*${sp("(comemos|como|hay|no hay|tenemos|celebramos|ponemos|vamos|es|son|trabajo|trabajamos|cenamos)")})${TEXT}$`, "*En mi país / En mi familia…* + present: *comemos, hay, celebramos*.", {
      wrong: [{ answer: "Comemos a las doce.", feedback: "Say where: *En mi país comemos a las doce…* (2–3 sentences)", tag: "texto-corto" }],
      placeholder: "En mi país…",
    }),
    wrapup("U15.L08.a11", ["*La comida* is the big meal, around 2–4 p.m. The tianguis is a weekly street market.", "September 15–16: Independence. 1–2 November: Day of the Dead, with ofrendas."], ["Next: one country, many ways to speak."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L09

const THREE_CITIES: Block = {
  kind: "sign",
  style: "street",
  lines: [
    "Hugo (Monterrey): Yo voy al trabajo en mi troca. Salgo a las siete porque hay mucho tráfico.",
    "Paty (Ciudad de México): Yo tomo el metro y después camino dos cuadras. Es rápido.",
    "Chuy (Guadalajara): ¡Ira! Mi trabajo está muy cerca. Voy caminando y llevo mi lonche.",
  ],
  caption: "How do you get to work? Three people, three cities (transcript)",
};

const MADRID: Block = say1("Lucía (Madrid)", "¡Hola! ¿Queréis venir al cine el sábado? Voy en coche.");

const L09: Lesson = {
  id: "U15.L09",
  slug: "u15-l09",
  title: "Un país, muchas maneras de hablar",
  profile: "CO",
  minutes: "8–10",
  objective: "Recognise that Spanish varies within Mexico and between countries, identify some examples, and understand that the course's model is one widespread variety, not «the correct one».",
  version: "1",
  after: ["U15.L08"],
  activities: [
    {
      id: "U15.L09.a01",
      kind: "explain",
      step: 1,
      title: "All of them are correct",
      concepts: ["P02", CARD.troca, CARD.coche],
      blocks: [
        { kind: "text", text: "Spanish in Mexico isn't just one thing. People in the north, the centre and the southeast use some different words and sound a little different. All of them are correct. Sobremesa uses central Mexican Spanish as its model because it's understood all over the country, not because it's better." },
        {
          kind: "examples",
          items: [
            { es: "la troca", en: "north of Mexico: pickup truck" },
            { es: "el lonche", en: "north and west: a packed lunch, or a kind of torta, by region" },
            { es: "¡Ira!", en: "Jalisco: ¡Mira! (look!)" },
            { es: "¡Bomba!", en: "Yucatán: announces a funny verse at parties" },
            { es: "coche · zumo · móvil · ordenador · vosotros", en: "Spain: carro · jugo · celular · computadora · ustedes (friends)" },
          ],
        },
        { kind: "note", text: "In parts of the north *ch* can sound softer, like *sh*; on the coasts a final *s* is sometimes weak. The *x* of *México* (like *j*), *Xochimilco* (like *s*) and *Uxmal* (like *sh*) comes from Indigenous languages and old spelling. If you write *coche*, it isn't wrong: Sobremesa accepts it and adds a note." },
      ],
    },
    pick("U15.L09.a02", CARD.troca, "*La troca* (north of Mexico) is…", ["a pickup truck", "a bus", "a train"], 0, "*Troca*: pickup truck (northern Mexico)."),
    read("U15.L09.a03", CARD.troca, "How does Hugo, from Monterrey, get to work?", THREE_CITIES, ["troca|truck|pickup|camioneta"], "In his pickup truck (*troca*).", "*Voy en mi troca*: northern word for a pickup."),
    read("U15.L09.a04", "G11", "And Paty, from Mexico City?", THREE_CITIES, ["metro|subway|underground|tube"], "She takes the metro, then walks.", "*Tomo el metro y después camino dos cuadras.*"),
    read("U15.L09.a05", "P10", "Chuy says *¡Ira!* What does it mean?", THREE_CITIES, ["look|mira|see|hey|listen"], "Look! (¡Mira!)", "*¡Ira!* = *¡Mira!* in Jalisco."),
    write("U15.L09.a06", CARD.carro, "Your friend in Madrid writes *coche*. The word in Sobremesa's Mexican model:", ["carro", "el carro"], "*carro* (Mexico) · *coche* (Spain): both correct.", {
      accepted: [variant("coche", "Correct in Spain. The Mexican word: *carro*."), variant("el coche", "Correct in Spain. The Mexican word: *el carro*.")],
    }),
    write("U15.L09.a07", CARD.jugo, "*zumo* (Spain) → in Mexico:", ["jugo", "el jugo"], "*jugo* (Mexico) · *zumo* (Spain)."),
    write("U15.L09.a08", CARD.celular, "*móvil* (Spain) → in Mexico:", ["celular", "el celular", "cel", "el cel"], "*celular* (Mexico) · *móvil* (Spain)."),
    write("U15.L09.a09", CARD.computadora, "*ordenador* (Spain) → in Mexico:", ["computadora", "la computadora", "compu", "la compu"], "*computadora* (Mexico) · *ordenador* (Spain)."),
    write("U15.L09.a10", CARD.ustedes, "*¿Queréis venir?* (vosotros, Spain) → in Mexico:", ["¿Quieren venir?", "¿Ustedes quieren venir?"], "*¿Quieren venir?*: *ustedes* for any group.", {
      wrong: [{ answer: "¿Quieres venir?", feedback: "That's for one person. A group: *¿Quieren venir?*", tag: "ustedes-plural" }],
      placeholder: "¿…?",
    }),
    turn("U15.L09.a11", "P02", "Answer Lucía in Mexican Spanish: say yes, and ask her group what time they're going (ustedes).", "¡Sí! ¿Ustedes a qué hora van? Yo voy en carro.", `^(?=.*\\?)(?=.*${sp(USTEDES)})(?!.*${sp(SPAIN)})(?!.*${sp("(no puedo|no voy)")})${TEXT}$`, "*¡Sí! ¿Ustedes a qué hora van?*", {
      scene: MADRID,
      accepted: [variant("¡Sí! ¿Vosotros a qué hora vais?", "Right in Madrid. In Mexican Spanish: *¿Ustedes a qué hora van?*")],
      wrong: [{ answer: "¡Sí! ¿A qué hora vas?", feedback: "She asked for her group (*queréis*): *¿A qué hora van?*", tag: "ustedes-plural" }],
    }),
    pick("U15.L09.a12", CARD.coche, "Lucía writes *coche*. That's…", ["Correct: it's the usual word in Spain.", "A mistake."], 0, "Different isn't wrong: *coche* is Spain's word."),
    wrapup("U15.L09.a13", ["Spanish varies inside Mexico (*troca, lonche, ¡ira!*) and between countries (*coche, zumo, vosotros*). None is «the correct one».", "Sobremesa's model is central Mexican Spanish because it's understood everywhere."], ["Next: Unit 15 closes A1: a Saturday in the city."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L10

const SOFIA: Block = {
  kind: "sign",
  style: "cafe",
  lines: [
    "El sábado de Sofía. En la mañana Sofía va al tianguis con su mamá. Compran fruta, tortillas y flores. A las dos come en una fonda con su hermano Diego: los dos piden la comida corrida.",
    "Después Sofía compra unos tenis blancos en el centro. A las cinco su amiga Pau le escribe: «¡Ahorita llego!». Pero Pau llega a las seis menos cuarto.",
    "Al final, las dos van al cine. A Sofía le gustan las películas de miedo, pero a Pau no: ven una comedia.",
  ],
  caption: "El sábado de Sofía (películas de miedo: horror films)",
};
const BETO_VOICE: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Beto: ¡Hola! ¿Qué onda? Oye, el domingo hay partido de futbol en el parque de la colonia, a las cuatro. ¿Vienes? Después vamos a comer tacos. ¡Me avisas!"],
  caption: "Beto's voice message (transcript; audio comes later)",
};
const BETO_REPLY = "¡Hola, Beto! Gracias por la invitación. El domingo no puedo ir al partido porque voy a visitar a mi abuela en Puebla. Normalmente los domingos descanso y cocino con mi familia. Me gusta mucho el futbol, pero este fin de semana no puedo. ¿Vamos al cine el sábado en la tarde? También podemos comer tacos después. ¡Nos vemos! Un abrazo.";

const HELLO_FRIEND = "(hola|qu[eé] onda|qu[eé] tal|querid[oa]|hey|buenas)";
const BYE_FRIEND = "(saludos|un abrazo|abrazos|hasta pronto|hasta luego|nos vemos|adi[oó]s|bye|besos|te espero|platicamos|cu[ií]date|al rato|me avisas)";
/** A message to a friend: 55–85 words, a greeting and a goodbye, two yo verbs, gustar, ir a and three kinds of connector. */
const FRIEND_MESSAGE =
  `^${words(55)}(?!(\\S+ ){85})` +
  `(?=.*${sp(HELLO_FRIEND)})(?=.*${sp(BYE_FRIEND)})` +
  `(?=.*${sp("y")})(?=.*${sp("(pero|porque)")})(?=.*${sp("(también|tambien|primero|después|despues|luego|entonces|además|ademas)")})` +
  `(?=(.*?${sp(YO_ANY)}){2})` +
  `(?=.*(voy a|vamos a) ${INF})` +
  `(?=.*${pre("me (gusta|gustan|encanta|encantan)")} )(?!.*${pre("me (gusta|encanta)")} (los|las|mis|tus) )(?!.*${pre("me (gustan|encantan)")} (el|la|mi|tu) )` +
  `(?!.*${sp("usted")})` +
  `${TEXT}$`;

const L10: Lesson = {
  id: "U15.L10",
  slug: "u15-l10",
  title: "Un sábado en la ciudad",
  profile: "RI",
  minutes: "12–15",
  objective: "Understand a new text and message that bring all of A1 together, and write a 60–80-word message to a friend: who you are, what you usually do and what you're going to do.",
  version: "1",
  after: ["U15.L09"],
  activities: [
    {
      id: "U15.L10.a01",
      kind: "explain",
      step: 1,
      title: "Nothing new today",
      concepts: ["G112", "G14", "P09"],
      blocks: [
        { kind: "text", text: "Nothing new today. You'll read about one Saturday and a message from Beto, then write to him. Strategies you already have: read the questions first, look for numbers and places, plan your message in three parts (greeting, your week, your plan or answer)." },
        { kind: "note", text: "Answer the questions in English or Spanish. Beto's message is written out for now; its audio comes later. Connectors you can use: *y, pero, porque, también, después, entonces*." },
      ],
    },
    read("U15.L10.a02", "G11", "Where does Sofía go in the morning, and with whom?", SOFIA, ["tianguis|market|mercado", "mam|mom|mum|mother|madre"], "To the tianguis with her mother.", "*Va al tianguis con su mamá.*"),
    read("U15.L10.a03", "G21", "What time does she eat, and with whom?", SOFIA, ["(2|dos|two)", "herman|brother|diego"], "At two, with her brother Diego.", "*A las dos come en una fonda con su hermano Diego.*"),
    read("U15.L10.a04", "G11", "What does she buy in the centre?", SOFIA, ["tenis|sneaker|shoe|trainer"], "White sneakers.", "*Compra unos tenis blancos.*"),
    read("U15.L10.a05", "P08", "Pau writes *¡Ahorita llego!* at five. When does she arrive?", SOFIA, ["(5:45|5 45|seis menos cuarto|quarter to six|six|seis|late|tarde)"], "At a quarter to six: late.", "*Pau llega a las seis menos cuarto*: *ahorita* was 45 minutes.", { not: "right away|immediately|at five$" }),
    read("U15.L10.a06", "G15", "Why do they watch a comedy?", SOFIA, ["pau|friend|amiga", "(no|not|doesn|don|miedo|horror|scary)"], "Pau doesn't like horror films.", "*A Sofía le gustan las películas de miedo, pero a Pau no.*"),
    read("U15.L10.a07", "P09", "Beto's message: what does he invite you to, and when?", BETO_VOICE, ["partido|game|match|futbol|soccer|football", "domingo|sunday", "(4|cuatro|four)"], "A football game on Sunday at four.", "*El domingo hay partido… a las cuatro.*"),
    read("U15.L10.a08", "P09", "Where is it, and what are they doing after?", BETO_VOICE, ["parque|park", "taco"], "In the neighbourhood park; tacos after.", "*En el parque de la colonia. Después vamos a comer tacos.*"),
    journal(
      "U15.L10.a09",
      "G112",
      "Answer Beto (60–80 words): say hi, accept or turn down the invitation with a reason, tell him what you usually do on weekends, what you like, and propose a plan. Say goodbye.",
      BETO_REPLY,
      FRIEND_MESSAGE,
      "What counts: 60–80 words; a greeting and a goodbye for a friend; two *yo* verbs; *me gusta(n)*; *voy a / vamos a* + infinitive; *y*, *pero / porque* and *también / después / entonces*; *tú* with Beto. It's kept in your Journal.",
      {
        wrong: [
          { answer: "Hola Beto. No puedo ir. Nos vemos.", feedback: "Too short: 60–80 words, with a reason, your weekend, what you like and a plan.", tag: "texto-corto" },
        ],
      },
    ),
    wrapup("U15.L10.a10", ["You read a Saturday and a message, and answered with your own text.", "*Ahorita llego* can mean 45 minutes."], ["Next: a whole day in the city, station by station."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L11

const JUICES: Block = { kind: "sign", style: "menu", lines: ["Jugos y licuados", "Naranja: chico $25 · grande $40", "Zanahoria: chico $25 · grande $40", "Licuado de plátano: $45"], caption: "Station 1: a juice stand at the market" };
const COCINA: Block = {
  kind: "sign",
  style: "menu",
  lines: ["Cocina económica Lupita", "Comida corrida $95", "Sopa de fideo o arroz", "Guisado: mole, tinga o chiles rellenos", "Agua de jamaica o de horchata"],
  caption: "Station 2: a cocina económica (a small home-cooking restaurant, like a fonda)",
};
const ORDER_OK = `(?=.*(${POLITE}|por favor|quisiera))(?!.*${sp("(dame|tr[aá]eme|oye|quiero que)")})`;

const L11: Lesson = {
  id: "U15.L11",
  slug: "u15-l11",
  title: "Un día completo",
  profile: "ES",
  minutes: "15–20",
  objective: "Get through a chained scenario of four situations in the city (buy, eat, ask the way, meet a friend), adapting the register to each person.",
  version: "1",
  after: ["U15.L10"],
  activities: [
    {
      id: "U15.L11.a01",
      kind: "explain",
      step: 1,
      title: "A Saturday downtown with 300 pesos",
      concepts: ["P02", "P03", "P05", "P06", "P08"],
      blocks: [
        { kind: "text", text: "Your goal: spend Saturday downtown with 300 pesos and meet your friend Pau at two at the Museo del Papel Picado. Four stations: a juice stand, a cocina económica, the street, and a chat with Pau. Any answer that reaches the goal with the right register counts." },
        { kind: "note", text: "Useful words, if you want them: *¿Me da…? · por favor · gracias · que le vaya bien · joven · disculpe · ¿Me trae la cuenta? · ¿Como a qué hora?* Vendors, the waiter and the lady in the street: *usted*. Pau: *tú*." },
      ],
    },
    turn("U15.L11.a02", "P05", "Station 1. Greet the juice vendor and order a juice, politely.", "Buenos días. ¿Me da un jugo de naranja chico, por favor?", `^(?=.*(buenos d[ií]as|buen d[ií]a|buenas|hola))(?=.*(jugo|licuado|naranja|zanahoria))${ORDER_OK}${TEXT}$`, "*Buenos días. ¿Me da un jugo de naranja, por favor?*", {
      scene: JUICES,
      wrong: [
        { answer: "Dame un jugo de naranja.", ...tuUsted("*Dame* is tú and sounds abrupt: *Buenos días. ¿Me da un jugo de naranja, por favor?*") },
        { answer: "¿Me da un jugo de naranja, por favor?", ...formula("Greet first: *Buenos días. ¿Me da…?*") },
      ],
    }),
    turn("U15.L11.a03", "P03", "The vendor answers. You don't need anything else: say so kindly and say goodbye.", "No, gracias. Que le vaya bien.", `^(?=.*(${sp("no")}|es todo|nada m[aá]s|as[ií] est[aá] bien))(?=.*gracias)(?!.*${sp(TU_ONLY)})${TEXT}$`, "*No, gracias. Que le vaya bien.*", {
      scene: say1("Vendedora", "Son veinticinco pesos. ¿Algo más, joven?"),
      wrong: [{ answer: "No.", ...formula("Add *gracias*: *No, gracias. Que le vaya bien.*") }],
    }),
    turn("U15.L11.a04", "P05", "Station 2. The waiter, a young man, comes to your table. Order the comida corrida, politely.", "¿Me trae la comida corrida, por favor? Con sopa de fideo y mole.", `^(?=.*(comida corrida|sopa|arroz|mole|tinga|chiles? rellenos?|agua))${ORDER_OK}${TEXT}$`, "*¿Me trae la comida corrida, por favor?*", {
      scene: { kind: "dialogue", lines: [line("Mesero", "Buenas tardes. ¿Qué le traigo?", "Good afternoon. What can I bring you?")] },
      wrong: [{ answer: "Tráeme la comida corrida.", ...tuUsted("*Tráeme* is tú: *¿Me trae la comida corrida, por favor?*") }],
    }),
    turn("U15.L11.a05", "P05", "The mole is gone. Choose something else.", "Entonces la tinga, por favor.", `^(?=.*(tinga|chiles? rellenos?))(?!.*${sp("(dame|tr[aá]eme|oye)")})${TEXT}$`, "*Entonces la tinga, por favor.*", {
      scene: say1("Mesero", "Uy, una disculpa: el mole ya se acabó. Hay tinga o chiles rellenos."),
      wrong: [{ answer: "Mole, por favor.", feedback: "The mole is gone: choose *tinga* or *chiles rellenos*.", tag: "detalle" }],
    }),
    turn("U15.L11.a06", "P06", "You've finished. Get the waiter's attention and ask for the bill.", "Joven, ¿me trae la cuenta, por favor?", `^(?=.*cuenta)(?=.*(joven|disculpe|por favor|${POLITE}))(?!.*${sp("(oye|dame|tr[aá]eme)")})${TEXT}$`, "*Joven, ¿me trae la cuenta, por favor?*", {
      wrong: [{ answer: "¡Oye! La cuenta.", ...tuUsted("*Joven, ¿me trae la cuenta, por favor?*") }],
    }),
    turn("U15.L11.a07", "P06", "Station 3. You don't know where the museum is. Ask a lady in the street.", "Disculpe, señora, ¿dónde está el Museo del Papel Picado?", `^(?=.*(disculpe|perd[oó]n|se[nñ]ora|buenas|buenos|con permiso))(?=.*museo)(?=.*\\?)(?!.*${sp(TU_ONLY)})(?!.*${sp(TU_MORE)})${TEXT}$`, "*Disculpe, señora, ¿dónde está el museo?*", {
      wrong: [{ answer: "Oye, ¿dónde está el museo?", ...tuUsted("With a lady in the street: *Disculpe, señora, ¿dónde está el museo?*") }],
    }),
    read("U15.L11.a08", CARD.izquierda, "Which way do you turn, and what's the museum in front of?", { kind: "dialogue", lines: [line("Señora", "Mire, siga derecho dos cuadras y en la esquina dé vuelta a la izquierda. El museo está enfrente del parque.")] }, ["izquierda|left", "parque|park"], "Left; it's opposite the park.", "*Dé vuelta a la izquierda… enfrente del parque.*", { not: "derecha|right side|turn right" }),
    turn("U15.L11.a09", "P03", "Thank her and say goodbye.", "Muchas gracias, señora. Que le vaya bien.", `^(?=.*gracias)(?!.*${sp(TU_ONLY)})${TEXT}$`, "*Muchas gracias, señora. Que le vaya bien.*", {
      wrong: [{ answer: "Gracias, cuídate.", ...tuUsted("*Cuídate* is tú: *Gracias, que le vaya bien.*") }],
    }),
    turn("U15.L11.a10", "P02", "Station 4. It's 1:50. Pau writes. Tell her where you are and ask when she's arriving (tú).", "Ya estoy en el museo. ¿Dónde estás? ¿A qué hora llegas?", `^(?=.*\\?)(?=.*${sp(TU_MORE)})(?!.*${sp("(usted|llega|viene)")})${TEXT}$`, "*Ya estoy en el museo. ¿A qué hora llegas?*", {
      scene: say1("Pau", "¡Hola! ¿Ya estás por el museo?"),
      wrong: [{ answer: "¿A qué hora llega usted?", ...tuUsted("Pau is your friend: *¿A qué hora llegas?*") }],
    }),
    turn("U15.L11.a11", "P08", "Pau answers. You want a real time: ask.", "¿Ahorita ahorita? ¿Como a qué hora?", `^(?=.*\\?)(?=.*${PRECISE})(?!.*${sp("usted")})${TEXT}$`, "*¿Como a qué hora? ¿Ahorita ahorita?*", {
      scene: say1("Pau", "¡Ahorita llego!"),
      wrong: [{ answer: "Ok, te espero.", ...ahoritaNow("*Ahorita* could be half an hour: ask *¿Como a qué hora?*") }],
    }),
    turn("U15.L11.a12", "P09", "Pau gives a time. Agree on it.", "Perfecto, te espero a las dos y cuarto enfrente del museo.", `^(?=.*(dos y cuarto|2:15|las dos))(?=.*(${sp("(sale|va|ok|okay|bueno|claro)")}|perfecto|est[aá] bien|nos vemos|de acuerdo|te espero))${TEXT}$`, "*Perfecto, te espero a las dos y cuarto.*", {
      scene: say1("Pau", "Jaja, sí: como a las dos y cuarto."),
      wrong: [{ answer: "Ok.", feedback: "Confirm the time so it's clear: *Ok, a las dos y cuarto.*", tag: "detalle" }],
    }),
    write("U15.L11.a13", "G21", "You paid 25 (juice) + 95 (comida corrida) + 15 (tip). How much is left of your 300 pesos?", ["165", "165 pesos", "ciento sesenta y cinco", "ciento sesenta y cinco pesos", "$165"], "300 − 25 − 95 − 15 = 165.", {
      wrong: [{ answer: "135", feedback: "25 + 95 + 15 = 135 spent; left: 300 − 135 = 165.", tag: "presupuesto" }],
      placeholder: "…",
    }),
    wrapup("U15.L11.a14", ["Four stations: *usted* with vendors, the waiter and the lady; *tú* with Pau; a polite phrase at each step.", "When *ahorita* matters, you asked for a time."], ["Next: the A1 level check, skill by skill."]),
  ],
};

// ---------------------------------------------------------------------------
// U15.L12

const NOTE: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Hola: en el refri hay leche, huevos y tortillas. No hay jitomates y tampoco hay queso. ¿Puedes comprar jitomates y medio kilo de queso Oaxaca? Yo regreso como a las nueve de la noche. ¡Gracias! Leo"],
  caption: "A note from Leo, your roommate, on the fridge",
};
const SWIMMING: Block = {
  kind: "sign",
  style: "street",
  lines: ["Deportivo Las Palmas", "Clases de natación para adultos", "Martes y jueves de 7 a 8 de la noche", "$450 al mes", "Trae traje de baño, gorra y toalla.", "Inscripciones en la recepción"],
  caption: "A poster at the sports centre (natación: swimming; deportivo: sports centre)",
};
const FRIENDS_CHAT: Block = {
  kind: "sign",
  style: "cafe",
  lines: ["Ana: Ya estoy en el café, en la mesa de la ventana.", "Iván: Ahorita llego, estoy a dos cuadras.", "Marisol: Yo llego al rato, todavía estoy en el trabajo.", "Iván: Ya estoy aquí. ¿Dónde estás, Ana?"],
  caption: "Group chat: «Café el viernes»",
};
const HOST_MODEL = "Buenos días, familia Hernández. Me llamo Sam y soy de Canadá. Tengo veintiocho años y soy enfermero. Normalmente me levanto a las seis y camino en el parque. Me gusta mucho cocinar y leer. No como carne: soy vegetariano. ¿A qué hora desayunan ustedes? ¿Puedo usar la cocina en la noche? Muchas gracias.";
const HOST_MESSAGE =
  `^${words(38)}(?!(\\S+ ){85})` +
  `(?=.*(me llamo|mi nombre es|${sp("soy")}))` +
  `(?=(.*?${sp(YO_ANY)}){2})` +
  `(?=.*${pre("me (gusta|gustan|encanta|encantan)")} )(?!.*${pre("me (gusta|encanta)")} (los|las|mis|tus) )(?!.*${pre("me (gustan|encantan)")} (el|la|mi|tu) )` +
  `(?=.*(prefiero|necesito|no como|no puedo comer|soy al[eé]rgic|no me gusta|quisiera|no tomo|no bebo))` +
  `(?=(.*?\\?){2})` +
  `(?!.*${sp(TU)})(?!.*${sp("(t[uú]|te|oye)")})` +
  `${TEXT}$`;
const MONTH = "(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)";

const L12: Lesson = {
  id: "U15.L12",
  slug: "u15-l12",
  title: "Comprobación de nivel A1",
  profile: "CP",
  minutes: "25–35",
  objective: "Show, skill by skill and in new situations, what you can do in Spanish at A1: reading, writing and written interaction.",
  version: "1",
  after: ["U15.L11"],
  spacedDays: 1,
  activities: [
    {
      id: "U15.L12.a01",
      kind: "explain",
      step: 1,
      title: "What you can do at A1, skill by skill",
      concepts: ["P02", "P03", "P08", "G112", "F41"],
      blocks: [
        { kind: "text", text: "This check shows what you can do in Spanish at A1, skill by skill: reading (a note, a poster, a chat), writing (a form and a message) and written interaction (a laundry and a chat with a friend). All the situations are new. No hints." },
        { kind: "note", text: "Each answer is recorded as evidence for its own skill; there's no overall score, and nothing gets locked, whatever the result. The listening part and the dictation join this check once the reviewed audio is ready. Speaking is practice for now: say your interaction answers aloud too." },
      ],
    },
    read("U15.L12.a02", "G20", "Reading. Leo's note: what does he ask you to buy?", NOTE, ["jitomate|tomato", "queso|cheese"], "Tomatoes and half a kilo of cheese.", "*¿Puedes comprar jitomates y medio kilo de queso Oaxaca?*"),
    read("U15.L12.a03", "G21", "What time does Leo come back?", NOTE, ["(9|nueve|nine)"], "At about nine at night.", "*Regreso como a las nueve de la noche.*"),
    read("U15.L12.a04", "G21", "The poster: which days, and what time?", SWIMMING, ["martes|tuesday", "jueves|thursday", "(7|siete|seven)"], "Tuesdays and Thursdays, 7 to 8 p.m.", "*Martes y jueves de 7 a 8 de la noche.*"),
    read("U15.L12.a05", "G21", "How much is it per month?", SWIMMING, ["(450|cuatrocientos cincuenta|four hundred (and )?fifty)"], "450 pesos.", "*$450 al mes.*"),
    read("U15.L12.a06", "G20", "What three things do you need to bring?", SWIMMING, ["traje|swim|bathing", "gorra|cap|hat", "toalla|towel"], "Swimsuit, cap and towel.", "*Traje de baño, gorra y toalla.*"),
    read("U15.L12.a07", CARD.alRato, "The chat: who arrives later, with no time given?", FRIENDS_CHAT, ["marisol"], "Marisol.", "*Yo llego al rato, todavía estoy en el trabajo.*", { not: "ivan|ana" }),
    gist("U15.L12.a08", "G08", "At the laundry: *Su ropa está lista el jueves.* What does *lista* mean here?", say1("Empleada", "Su ropa está lista el jueves."), ["ready|done|finished|clean|terminad"], "Ready.", "*Estar listo/lista*: to be ready.", { not: "list|smart|clever" }),
    write("U15.L12.a09", "F41", "Writing. The swimming form asks *Fecha de nacimiento*. Write a date of birth in Spanish (like *3 de mayo de 1990*).", ["3 de mayo de 1990"], "Day *de* month *de* year, with the month in lower case.", {
      step: 6,
      activityType: "OP",
      caseSensitive: true,
      pattern: `^\\d{1,2} de ${MONTH} de \\d{4}$`,
      wrong: [{ answer: "3 de Mayo de 1990", feedback: "Months go in lower case: *3 de mayo de 1990*.", tag: "mayuscula-mes" }],
      placeholder: "día de mes de año",
    }),
    journal(
      "U15.L12.a10",
      "G112",
      "Writing. You're going to stay with a host family in Mexico. Write to them (40–80 words): introduce yourself, your routine and what you like, one need or preference, and two questions for them.",
      HOST_MODEL,
      HOST_MESSAGE,
      "What counts: 40–80 words; who you are; two *yo* verbs; *me gusta(n)*; a need or preference (*prefiero, necesito, no como…*); two questions; no *tú* with a family you haven't met.",
      {
        wrong: [
          { answer: "Hola, me llamo Sam. ¿Tienes perro? ¿Te gusta cocinar? Me gusta leer. No como carne. Trabajo en un hospital y camino mucho en el parque todos los días. Muchas gracias por todo.", ...tuUsted("To a host family you haven't met: *usted* or *ustedes*: *¿Tienen perro? ¿Les gusta cocinar?*") },
        ],
      },
    ),
    turn("U15.L12.a11", "P05", "Interaction. You take your clothes to a laundry. Greet the employee, say what you're leaving and ask the price or when it's ready (usted).", "Buenas tardes. Quiero dejar dos camisas y un pantalón. ¿Cuánto cuesta?", `^(?=.*(buenas|buenos|buen d[ií]a|hola))(?=.*\\?)(?=.*(cu[aá]nto|precio|cu[aá]ndo|a qu[eé] hora))(?!.*${sp(TU_ONLY)})(?!.*${sp("(cuestas|puedes|tienes|est[aá]s)")})${TEXT}$`, "*Buenas tardes. Quiero dejar… ¿Cuánto cuesta? ¿Cuándo está lista?*", {
      scene: say1("Empleada", "Buenas tardes. ¿Qué va a dejar?"),
      wrong: [{ answer: "Dos camisas.", feedback: "Greet and ask: *Buenas tardes. Dos camisas. ¿Cuánto cuesta?*", tag: "detalle" }],
    }),
    turn("U15.L12.a12", "F42", "She asks for your details. Give a name and a phone number.", "Me llamo Sam Miller. Mi teléfono es 55 1234 5678.", `^(?=.*[a-záéíóúñ]{2,})(?=.*\\d[\\d -]{6,}\\d)(?!.*${sp("(t[uú]|tu)")})${TEXT}$`, "*Me llamo… Mi teléfono es…*", {
      scene: say1("Empleada", "Son ciento veinte pesos. Está lista el jueves después de las cinco. ¿Me da su nombre y un teléfono?"),
      wrong: [{ answer: "Sam Miller.", feedback: "And the phone number: *Mi teléfono es…*", tag: "detalle" }],
    }),
    turn("U15.L12.a13", "P09", "Your friend Lalo invites you, but you can't go. Say no kindly, with a reason and another option (tú).", "¡Qué lástima! Mañana no puedo, tengo que trabajar. ¿Vamos el sábado?", `^(?=.*no puedo)(?=.*(tengo que ${INF}|porque|voy a ${INF}))(?=.*(\\?|otro d[ií]a|y si|${DAYS}))(?!.*tengo ${INF})(?!.*${sp("usted")})${TEXT}$`, "*No puedo, tengo que… ¿Vamos el sábado?*", {
      scene: say1("Lalo", "¿Vamos al cine mañana en la noche?"),
      wrong: [{ answer: "No.", feedback: "Add a reason and another option: *No puedo, tengo que… ¿Otro día?*", tag: "rechazo-seco" }],
    }),
    turn("U15.L12.a14", "P08", "Lalo answers. Make the plan concrete.", "¡Sale! ¿Como a qué hora?", `^(?=.*\\?)(?=.*${PRECISE})(?!.*${sp("usted")})${TEXT}$`, "*¿Como a qué hora? ¿A las seis?*", {
      scene: say1("Lalo", "Va, el sábado. Nos vemos al rato en la tarde, ¿no?"),
      wrong: [{ answer: "Sale.", ...ahoritaNow("*Al rato en la tarde* isn't a time: ask *¿Como a qué hora?*") }],
    }),
    wrapup("U15.L12.a15", ["You read, wrote and interacted in new situations: each answer counts for its own skill.", "Whatever the result, nothing is locked; what to reinforce comes back in short practice."], ["A1 is complete. A2 comes next."]),
  ],
};

export const UNIT_15: Unit = {
  id: "U15",
  slug: "u15",
  number: 15,
  level: "a1",
  course: "A1.2",
  title: "Español mexicano cotidiano y contexto cultural",
  english: "Everyday Mexican Spanish in context",
  purpose:
    "Make the system visible: greet and say goodbye like people in Mexico do, use the polite pairs, call people respectfully, choose tú, usted or ustedes, tell neutral from colloquial, understand ahorita, and see that Spanish varies without one variety being «the correct one». Then close A1 with a Saturday in the city, a day of four stations and the A1 level check.",
  note: "Colloquial words and expressions are here to understand; using them is optional, with friends. Spain's forms are accepted with a note. Listening parts are transcripts until reviewed audio is ready, and speaking is practice. Your Journal texts are kept in your Journal.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11, L12],
};
