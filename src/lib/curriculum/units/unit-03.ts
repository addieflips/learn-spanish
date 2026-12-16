// Unit 3 — Pronunciación y reconocimiento auditivo (Course PA.1, Pre-A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §2, Unidad 3.
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Built so far: U03.L06 (¿Mande?) and U03.L07 (greetings), which work in
// writing. U03.L01–L05 and the unit check (L08) teach listening itself:
// different voices, p/b t/d k/g by ear, stress by ear, linking, and question
// intonation. They have no honest reading version, so they are added when
// recorded Mexican voices exist (D1: never browser speech). The unit page
// says so (Unit.note).
import { beforeAccents } from "../answers";
import type { ChoiceActivity, Lesson, TypeActivity, Unit } from "../types";
import { sayIt } from "../build";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_03_CONTENT_KEY = "sobremesa-lesson-content-u03";

const CARD = {
  mande: "saludos-mande",
  como: "preguntas-como",
  otraVez: "tiempo-otra-vez",
  porFavor: "saludos-por-favor",
  masDespacio: "basico-frases-salvavidas-mas-despacio-por-favor",
  noEntiendo: "basico-frases-salvavidas-no-entiendo",
  perdon: "saludos-perdon",
  comoSeEscribe: "local-frases-para-aprender-como-se-escribe",
  buenosDias: "saludos-buenos-dias",
  buenasTardes: "saludos-buenas-tardes",
  buenasNoches: "saludos-buenas-noches",
  queTal: "saludos-que-tal",
  buenas: "local-cortesia-y-rituales-buenas",
  buenDia: "v-buen-dia",
  bien: "basico-como-estas-bien",
  yTu: "basico-como-estas-y-tu",
  hola: "saludos-hola",
} as const;

export const UNIT_03_CARDS: readonly string[] = Object.values(CARD);

/** What do you say? Written without options (TS, productive). */
function say(id: string, concept: string, situation: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept,
    direction: "productiva",
    skill: "Es",
    prompt: `${situation} *Escribe* what you say.`,
    answers,
    placeholder: "in Spanish",
    explanation,
    ...extra,
  };
}

/** Answer a message or a line in a scene, in writing (EC, a scenario turn). */
function reply(id: string, concept: string, prompt: string, scene: TypeActivity["scene"], answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 6,
    activityType: "EC",
    concept,
    direction: "productiva",
    skill: "In",
    prompt,
    scene,
    answers,
    placeholder: "your reply",
    explanation,
    ...extra,
  };
}

function pick(id: string, concept: string, prompt: string, options: string[], answer: number, explanation: string, extra: Partial<ChoiceActivity> = {}): ChoiceActivity {
  return {
    id,
    kind: "choice",
    step: 3,
    activityType: "OM",
    concept,
    direction: "receptiva",
    skill: "Le",
    prompt,
    options,
    answer,
    explanation,
    ...extra,
  };
}

// Any of the ways to ask someone to repeat (P04).
const REPEAT = beforeAccents("¿Mande?", "¿Cómo?", "¿Perdón?", "Otra vez, por favor", "¿Otra vez, por favor?", "¿Mande? Otra vez, por favor");
const SLOWER = beforeAccents("Más despacio, por favor", "¿Más despacio, por favor?", "Más despacio", "¿Mande? Más despacio, por favor", "No entiendo. Más despacio, por favor");
const LOST = beforeAccents("No entiendo", "No entiendo. Otra vez, por favor", "No entiendo. Más despacio, por favor", "¿Mande? No entiendo");

// ---------------------------------------------------------------------------

const L06: Lesson = {
  id: "U03.L06",
  slug: "u03-l06",
  title: "¿Mande? Pedir que repitan",
  profile: "PE",
  minutes: "7–9",
  objective: "Ask someone to repeat or slow down, or say you don't understand, choosing what fits the situation.",
  version: "1",
  after: ["U01.L09"],
  activities: [
    {
      id: "U03.L06.a01",
      kind: "explain",
      step: 1,
      title: "When you don't catch something",
      concepts: ["P04", CARD.mande, CARD.como, CARD.perdon],
      blocks: [
        {
          kind: "text",
          text: "When you don't catch something, say *¿Mande?* It's the polite, everyday Mexican way to say «Sorry?» or «Pardon?».",
        },
        {
          kind: "dialogue",
          lines: [
            { who: "Ximena", es: "Me llamo Ximena.", en: "My name is Ximena." },
            { who: "Tú", es: "¿Mande?", en: "Sorry?" },
            { who: "Ximena", es: "Ximena.", en: "Ximena." },
            { who: "Tú", es: "¿Cómo se escribe?", en: "How do you spell it?" },
          ],
        },
        {
          kind: "text",
          text: "Mexicans also answer *¿Mande?* when someone calls their name, like «Yes?». *¿Cómo?* and *¿Perdón?* work too, everywhere.",
        },
        {
          kind: "note",
          text: "A bare *¿Qué?* can sound abrupt to some people in Mexico, so start with *¿Mande?*. In other countries *¿mande?* is less common, but people understand it.",
        },
      ],
    },
    {
      id: "U03.L06.a02",
      kind: "explain",
      step: 1,
      title: "Again, slower, I don't understand",
      concepts: ["P04", CARD.otraVez, CARD.masDespacio, CARD.noEntiendo, CARD.porFavor],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Otra vez, por favor.", en: "Again, please." },
            { es: "Más despacio, por favor.", en: "Slower, please." },
            { es: "No entiendo.", en: "I don't understand." },
          ],
        },
        {
          kind: "text",
          text: "Learn them as whole blocks; the single words come later. Add *por favor* to *Más despacio*: on its own it can sound like an order.",
        },
        {
          kind: "note",
          text: "«Sorry?» is not *Lo siento*. *Lo siento* is for apologising or saying you're sorry about something, not for asking someone to repeat.",
        },
      ],
    },
    pick("U03.L06.a03", "P04", "A waiter says something you didn't catch. What do you say?", ["¿Mande?", "Lo siento.", "¿Qué?"], 0, "*¿Mande?* is the polite way to ask again.", {
      wrong: {
        1: { feedback: "*Lo siento* is for apologising. To ask someone to repeat, say *¿Mande?*", tag: "lo-siento" },
        2: { feedback: "A bare *¿Qué?* can sound abrupt. *¿Mande?* is the polite choice.", tag: "que-seco" },
      },
    }),
    pick("U03.L06.a04", "P04", "Your neighbour calls «¡Lupita!». Lupita answers…", ["¿Mande?", "No entiendo.", "Más despacio, por favor."], 0, "Answering your name with *¿Mande?* means «Yes?»."),
    {
      id: "U03.L06.a05",
      kind: "order",
      step: 4,
      activityType: "GU",
      concept: "P04",
      direction: "productiva",
      skill: "Es",
      prompt: "Put the conversation in order.",
      items: ["Me llamo Ximena.", "¿Mande?", "Ximena.", "¿Cómo se escribe?", "Equis, i, eme, e, ene, a."],
      explanation: "Name → *¿Mande?* → the name again → *¿Cómo se escribe?* → the spelling.",
    },
    say("U03.L06.a06", CARD.mande, "It's noisy in the market and you don't catch what the seller says. Ask, the Mexican way, for them to repeat.", beforeAccents("¿Mande?"), "*¿Mande?*", {
      wrong: [{ answer: "Lo siento", feedback: "*Lo siento* is an apology. To ask someone to repeat, say *¿Mande?*", tag: "lo-siento" }],
    }),
    say("U03.L06.a07", CARD.masDespacio, "Someone gives you directions very fast. Ask them, politely, to speak more slowly.", SLOWER, "*Más despacio, por favor.*", {
      wrong: [{ answer: "Despacio", feedback: "Say *Más despacio, por favor*: with *por favor*, so it isn't an order." }],
    }),
    say("U03.L06.a08", CARD.noEntiendo, "A friend uses a word you've never heard. Say you don't understand.", LOST, "*No entiendo.*"),
    say("U03.L06.a09", "P04", "You hear a name but miss it. Ask them to say it again: any polite way.", [...REPEAT, ...SLOWER], "*¿Mande?*, *¿Cómo?* or *Otra vez, por favor* all work.", {
      step: 6,
      wrong: [{ answer: "Lo siento", feedback: "*Lo siento* is an apology. To ask again, say *¿Mande?* or *Otra vez, por favor*.", tag: "lo-siento" }],
    }),
    reply(
      "U03.L06.a10",
      "P04",
      "You're signing up for a pottery workshop at a cultural centre. The clerk tells you the teacher's name, very fast. *Escribe* your reply.",
      {
        kind: "dialogue",
        lines: [{ who: "Empleada", es: "El maestro del taller es Guillermo Juárez Echeverría.", en: "The workshop teacher is…" }],
      },
      [...REPEAT, ...SLOWER, ...LOST, ...beforeAccents("¿Cómo se escribe?", "¿Mande? ¿Cómo se escribe?")],
      "Any polite request works: *¿Mande?*, *Más despacio, por favor*, or *¿Cómo se escribe?* to get it spelled.",
      { wrong: [{ answer: "Lo siento", feedback: "*Lo siento* is an apology. Try *¿Mande?* or *Más despacio, por favor*.", tag: "lo-siento" }] },
    ),
    {
      id: "U03.L06.a11",
      kind: "spell",
      step: 6,
      activityType: "TS",
      concept: "F02",
      direction: "productiva",
      skill: "Es",
      prompt: "You wrote the surname down. Spell it back to the clerk to check, letter by letter, with Spanish letter names.",
      target: "Juárez",
      explanation: "*jota, u, a, ere, e, zeta*: Juárez.",
    },
    sayIt("U03.L06.a13", "P04", "The clerk says the teacher's name very fast. Out loud, ask them, politely, to say it again more slowly.", "¿Mande? Más despacio, por favor.", ["vowels", "melody"], "*¿Mande?* goes up at the end, like a question; *Más despacio, por favor* comes down. *Otra vez, por favor* also works."),
    {
      id: "U03.L06.a12",
      kind: "wrapup",
      step: 7,
      learned: [
        "*¿Mande?* (or *¿Cómo?*, *¿Perdón?*) when you don't catch something; *¿Mande?* also answers your name.",
        "*Otra vez, por favor*, *Más despacio, por favor*, *No entiendo*.",
      ],
      comesBack: ["You'll use these in every conversation from now on. Next lesson: greetings for each time of day."],
    },
  ],
};

// Greetings for a time of day (P01). Near noon both are fine.
const MORNING = beforeAccents("Buenos días", "Hola, buenos días", "Buen día");
const AFTERNOON = beforeAccents("Buenas tardes", "Hola, buenas tardes");
const NIGHT = beforeAccents("Buenas noches", "Hola, buenas noches");

const L07: Lesson = {
  id: "U03.L07",
  slug: "u03-l07",
  title: "Buenos días, buenas tardes, buenas noches",
  profile: "PE",
  minutes: "7–9",
  objective: "Greet people and answer a greeting according to the time of day and the situation.",
  version: "1",
  after: ["U03.L06"],
  activities: [
    {
      id: "U03.L07.a01",
      kind: "explain",
      step: 1,
      title: "A greeting for each time of day",
      concepts: ["P01", CARD.buenosDias, CARD.buenasTardes, CARD.buenasNoches, CARD.hola],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "Buenos días.", en: "in the morning, until about midday (for some people, until lunch)" },
            { es: "Buenas tardes.", en: "in the afternoon, until it gets dark" },
            { es: "Buenas noches.", en: "in the evening and at night: for hello and for goodbye" },
            { es: "Hola.", en: "any time; a little more casual" },
          ],
        },
        {
          kind: "text",
          text: "When someone greets you, answer with the same greeting. With people you don't know, Mexicans usually use the time greeting, alone or after *hola*: *Hola, buenas tardes*.",
        },
        {
          kind: "note",
          text: "The English idea of «evening» doesn't fit: in Mexico *la tarde* lasts until it gets dark, so 6 p.m. in summer is still *buenas tardes*.",
        },
      ],
    },
    {
      id: "U03.L07.a02",
      kind: "explain",
      step: 1,
      title: "In the neighbourhood",
      concepts: ["P01", CARD.queTal, CARD.buenas, CARD.buenDia, CARD.bien, CARD.yTu],
      blocks: [
        {
          kind: "dialogue",
          lines: [
            { who: "8:00 · panadería", es: "—Buenos días. —Buenos días." },
            { who: "16:00 · consultorio", es: "—Buenas tardes. —Buenas tardes." },
            { who: "Amigos", es: "—Hola, ¿qué tal? —Bien, ¿y tú?", en: "Hi, how's it going? Fine, and you?" },
          ],
        },
        {
          kind: "text",
          text: "Mexican custom: when you walk into a small shop, a doctor's waiting room or a lift, you greet everyone there with *buenos días* or *buenas tardes*.",
        },
        {
          kind: "note",
          text: "You'll also hear *¡Buenas!* (short and casual, any time) and *Buen día* (common in Mexico in the morning). Learn *buenos días* and *buenas tardes* as fixed blocks: *buenas días* and *buenos tardes* are slips.",
        },
      ],
    },
    pick("U03.L07.a03", "P01", "It's 9 p.m. and you visit your friend's grandmother. You say…", ["Buenas noches.", "Buenas tardes.", "Buenos días."], 0, "After dark: *buenas noches*.", {
      wrong: { 1: { feedback: "*Buenas tardes* is until it gets dark. At 9 p.m., *buenas noches*.", tag: "saludo-hora" } },
    }),
    pick("U03.L07.a04", "P01", "Someone says *Buenos días*. Which answer fits?", ["Buenos días.", "Bien.", "Lo siento."], 0, "Answer a greeting with the same greeting.", {
      wrong: { 1: { feedback: "*Buenos días* isn't a question, so *Bien* doesn't fit. Answer *Buenos días*.", tag: "saludo-respuesta" } },
    }),
    {
      id: "U03.L07.a05",
      kind: "choice",
      step: 4,
      activityType: "GU",
      concept: CARD.buenasTardes,
      direction: "productiva",
      skill: "Es",
      prompt: "Complete the greeting: *Buen__ tardes*.",
      options: ["Buenas", "Buenos", "Buen"],
      answer: 0,
      wrong: { 1: { feedback: "It's *buenas tardes* (and *buenos días*). Learn each as a block.", tag: "buenos-buenas" } },
      explanation: "*Buenas tardes*.",
    },
    say("U03.L07.a06", CARD.buenosDias, "It's 8 a.m. You walk into a bakery. Greet the baker.", MORNING, "*Buenos días.*", {
      prompt: "It's 8:00 a.m. You walk into a bakery. *Escribe* your greeting.",
      wrong: [
        { answer: "Buenas días", feedback: "It's *buenos días*, a fixed block.", tag: "buenos-buenas" },
        { answer: "Buenas tardes", feedback: "In the morning it's *buenos días*.", tag: "saludo-hora" },
      ],
    }),
    say("U03.L07.a07", CARD.buenasTardes, "", AFTERNOON, "*Buenas tardes.*", {
      prompt: "It's 5:00 p.m. and still light. You arrive at the doctor's waiting room. *Escribe* your greeting to everyone there.",
      wrong: [
        { answer: "Buenos tardes", feedback: "It's *buenas tardes*, a fixed block.", tag: "buenos-buenas" },
        { answer: "Buenas noches", feedback: "Until it gets dark, it's still *buenas tardes*.", tag: "saludo-hora" },
      ],
    }),
    reply(
      "U03.L07.a08",
      CARD.buenasNoches,
      "It's 21:30. Your neighbour sends you this message. *Escribe* your reply.",
      { kind: "dialogue", lines: [{ who: "Vecina · 21:30", es: "Buenas noches 🌙" }] },
      NIGHT,
      "*Buenas noches*: answer with the same greeting.",
      { wrong: [{ answer: "Buenas tardes", feedback: "At 21:30 it's dark: *buenas noches*.", tag: "saludo-hora" }] },
    ),
    reply(
      "U03.L07.a09",
      "P01",
      "It's 7:45 a.m. at the corner shop. The shopkeeper greets you. *Escribe* your reply.",
      { kind: "dialogue", lines: [{ who: "Tendero · 7:45", es: "Buenos días." }] },
      MORNING,
      "*Buenos días*: the same greeting back.",
      {
        wrong: [
          { answer: "Bien", feedback: "*Buenos días* isn't a question. Answer *Buenos días*.", tag: "saludo-respuesta" },
          { answer: "Buenas días", feedback: "It's *buenos días*, a fixed block.", tag: "buenos-buenas" },
        ],
      },
    ),
    say("U03.L07.a10", "P01", "", [...MORNING, ...AFTERNOON], "Near midday both *buenos días* and *buenas tardes* are fine.", {
      step: 6,
      prompt: "It's 12:15. You go into the corner shop, the *tiendita*. *Escribe* your greeting.",
    }),
    sayIt("U03.L07.a12", "saludos-buenas-tardes", "It's 5 p.m. and you walk into the doctor's waiting room. Greet everyone out loud.", "Buenas tardes.", ["vowels", "linking"], "*Buenas tardes*, said as one piece: «BWEH-nahs TAHR-dehs». A single *r* in *tardes*: one tap."),
    {
      id: "U03.L07.a11",
      kind: "wrapup",
      step: 7,
      learned: ["*Buenos días* in the morning, *buenas tardes* until dark, *buenas noches* after dark (hello and goodbye).", "Answer a greeting with the same greeting."],
      comesBack: [
        "Greetings return in Unit 6 (*¿Cómo estás?*) and in every conversation.",
        "The rest of this unit is about listening: different voices, sounds that are easy to confuse, stress, rhythm and questions. Those lessons arrive with recorded Mexican voices.",
      ],
    },
  ],
};

export const UNIT_03: Unit = {
  id: "U03",
  slug: "u03",
  number: 3,
  level: "pre-a1",
  course: "PA.1 · Letras y sonidos",
  title: "Pronunciación y reconocimiento auditivo",
  english: "Pronunciation and listening",
  purpose:
    "Spanish as it really sounds: different voices, sounds that English ears confuse, stress, rhythm and question melody, plus two tools you need right away: asking people to repeat, and greeting for the time of day.",
  note: "The listening lessons of this unit (different voices, peso and beso by ear, the strong syllable, rhythm, questions by melody) and its check arrive with recorded Mexican voices. These two work in writing now.",
  lessons: [L06, L07],
};
