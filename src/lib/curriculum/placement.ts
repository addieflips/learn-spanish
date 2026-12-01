// The check to skip Pre-A1 (D3): U09.L08 in skip mode.
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §3 U09.L08 and §6.4
// («El salto de Pre-A1»); Master Product Blueprint §4.5.
//
// Server-only content: imported by src/server/placement.server.ts and tests,
// never by a page (answers live here). Item ids are permanent.
//
// - The same six parts as the course-mode check, with 3–4 items each and all
//   new material (none of these items appears in a lesson).
// - Typed answers only, no options, no models, no hints: every item can count
//   as evidence, and is recorded like any lesson answer.
// - A part ends early once its result can't change (D3: «termina antes si el
//   resultado ya es claro»).
// - A part is achieved at the same threshold as course mode: at least 80 % of
//   its items right. Its units are then «assumed», not mastered: they are
//   skipped when Tu camino recommends the next lesson, and stay open.
// - The check can't be failed and locks nothing (M2).
import { fromGuide, say } from "./build";
import type { TypeActivity } from "./types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const PLACEMENT_CONTENT_KEY = "sobremesa-placement-content-pa";

/** Stored as the lesson id of its evidence and of its saved place (lesson_progress). */
export const PLACEMENT_ID = "PA.SALTO";
/** Bump when items change in a way that should restart saved places. */
export const PLACEMENT_VERSION = "1";
/** Course-mode threshold (U09.L08 §Dominio), the same in skip mode. */
export const PASS_SHARE = 0.8;

export interface PlacementPart {
  /** b1…b6, permanent. */
  id: string;
  title: string;
  english: string;
  /** Units this part stands for: a unit is assumed when every part that covers it is achieved. */
  units: string[];
  items: TypeActivity[];
}

/** Placement items are typed and stand alone: no listening version yet (none of them has reviewed audio). */
function plain(a: TypeActivity): TypeActivity {
  const { listen: _listen, ...rest } = a;
  return rest;
}

/** A name with capitals (María José, Ana de la Cruz): capitals for names are part of Pre-A1 (F03). */
const NAME = "[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( (de |del |de la |y )?[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+)*";

const id = (part: string, n: number) => `${PLACEMENT_ID}.${part}.i${n}`;

export const PLACEMENT_PARTS: PlacementPart[] = [
  {
    id: "b1",
    title: "Letras y sonidos",
    english: "Letters and sounds",
    units: ["U01", "U02", "U05"],
    items: [
      plain(
        fromGuide(id("b1", 1), "or-MEE-gah", "hormiga", "F14", "*hormiga* (ant): the *h* is written but never said.", {
          wrong: [{ answer: "ormiga", feedback: "This one starts with a silent *h*: *hormiga*.", tag: "h-omitida" }],
        }),
      ),
      plain(
        fromGuide(id("b1", 2), "toh-RRAH-cheh", "torrache", "F12", "A made-up word: the trilled sound between vowels is *rr*, and «cheh» is *che*.", {
          prompt: "A made-up word, said like this. *Escribe* it the way Spanish would spell it.",
          wrong: [
            { answer: "torache", feedback: "Between two vowels, the trilled sound is written *rr*: *torrache*.", tag: "r-rr" },
            { answer: "torrachi", feedback: "«eh» is the vowel *e*: *torrache*.", tag: "vocal-e-i" },
          ],
        }),
      ),
      {
        id: id("b1", 3),
        kind: "type",
        step: 6,
        activityType: "TM",
        concept: "F02",
        direction: "receptiva",
        skill: "Le",
        prompt: "At a clinic desk, a woman spells her surname for you. *Escribe* the surname.",
        cue: "be grande, e, ere, ene, a, ele",
        answers: ["Bernal"],
        caseSensitive: true,
        accepted: [{ answer: "bernal", feedback: "Right letters. A surname starts with a capital: *Bernal*.", tag: "mayuscula-nombre" }],
        wrong: [
          { answer: "Vernal", feedback: "*be grande* is *b*; *ve chica* would be *v*: *Bernal*.", tag: "nombre-letra-ingles" },
          { answer: "Bereneal", feedback: "*ere*, *ene* and *ele* are letter names: *r*, *n*, *l*. *Bernal*.", tag: "nombre-letra-ingles" },
        ],
        placeholder: "the surname",
        explanation: "*be grande, e, ere, ene, a, ele* spells *Bernal*.",
      },
    ],
  },
  {
    id: "b2",
    title: "Sílabas y tildes",
    english: "Syllables and accent marks",
    units: ["U03", "U04"],
    items: [
      plain(
        fromGuide(id("b2", 1), "LAHM-pah-rah", "lámpara", "F23", "*lámpara* (lamp): strong on the third syllable from the end, so it always takes a mark.", {
          accepted: [],
          wrong: [{ answer: "lampara", feedback: "Strong syllable third from the end: it needs a mark, *lámpara*.", tag: "tilde-omitida" }],
        }),
      ),
      plain(
        fromGuide(id("b2", 2), "hah-BOHN", "jabón", "F23", "*jabón* (soap): strong on the last syllable and ending in *n*, so it takes a mark.", {
          accepted: [],
          wrong: [
            { answer: "jabon", feedback: "Strong last syllable ending in *n*: it needs a mark, *jabón*.", tag: "tilde-omitida" },
            { answer: "habón", feedback: "«h» here is written *j*: *jabón*.", tag: "ortografia-palabra" },
          ],
        }),
      ),
      say(id("b2", 3), "*Escribe* this question with its signs: *where is the shop?*", ["¿Dónde está la tienda?"], "F26", "*¿Dónde está la tienda?* Spanish opens a question with *¿*.", {
        caseSensitive: true,
        keepPunctuation: true,
        wrong: [
          { answer: "Dónde está la tienda?", feedback: "Open the question with *¿*.", tag: "signo-apertura" },
          { answer: "¿Donde esta la tienda?", feedback: "Question words and *está* take a mark: *¿Dónde está la tienda?*", tag: "tilde-omitida" },
        ],
        accepted: [],
        placeholder: "¿…?",
      }),
    ],
  },
  {
    id: "b3",
    title: "Lectura",
    english: "Reading",
    units: ["U05"],
    items: [
      {
        id: id("b3", 1),
        kind: "type",
        step: 6,
        activityType: "LG",
        concept: "mercado-refresco",
        direction: "receptiva",
        skill: "Le",
        prompt: "Read the stand's menu. How much is a soft drink? *Escribe* the price in figures.",
        scene: { kind: "sign", style: "menu", lines: ["Tacos de guisado: $18", "Gorditas: $25", "Refresco: $20", "Café de olla: $15"], caption: "A breakfast stand on the corner." },
        answers: ["20", "$20", "20 pesos", "veinte"],
        wrong: [{ answer: "15", feedback: "$15 is the *café de olla*. *Refresco* is the soft drink: $20." }],
        placeholder: "$",
        explanation: "*Refresco: $20*. *Refresco* is a soft drink.",
      },
      {
        id: id("b3", 2),
        kind: "type",
        step: 6,
        activityType: "LG",
        concept: "basico-comida-huevo",
        direction: "receptiva",
        skill: "Le",
        prompt: "Read the shopping list. How many eggs? *Escribe* the number.",
        scene: { kind: "sign", style: "cafe", lines: ["Lista del mandado", "1 kilo de tortillas", "12 huevos", "2 jabones", "medio kilo de queso"], caption: "A note on the fridge." },
        answers: ["12", "doce", "12 huevos", "una docena", "a dozen"],
        placeholder: "the number",
        explanation: "*12 huevos*: twelve eggs. *Lista del mandado* is a shopping list in Mexico.",
      },
      {
        id: id("b3", 3),
        kind: "type",
        step: 6,
        activityType: "LG",
        concept: "medio-salud-y-bienestar-consultorio",
        direction: "receptiva",
        skill: "Le",
        prompt: "Read the clinic board. Which room is Dr. Peña in? *Escribe* the number.",
        scene: { kind: "sign", style: "clinic", lines: ["Consultorio 1: Dra. Ruiz", "Consultorio 2: Dr. Núñez", "Consultorio 3: Dr. Peña", "Consultorio 4: Dra. Soto"], caption: "The board at a neighbourhood clinic." },
        answers: ["3", "tres", "consultorio 3", "el 3", "room 3", "el consultorio 3"],
        wrong: [{ answer: "2", feedback: "Room 2 is Dr. *Núñez*. *Peña* is in room 3." }],
        placeholder: "the room",
        explanation: "*Consultorio 3: Dr. Peña*. *Consultorio* is a doctor's room.",
      },
    ],
  },
  {
    id: "b4",
    title: "Vocabulario",
    english: "Words",
    units: ["U06"],
    items: [
      say(id("b4", 1), "Someone knocks. Name what they knock on (the door) — *escribe* it in Spanish, with its article.", ["la puerta"], "ciudad-puerta", "*la puerta*", {
        wrong: [{ answer: "el puerta", feedback: "*la puerta*.", tag: "genero-articulo" }],
        placeholder: "el… / la…",
      }),
      say(id("b4", 2), "For your coffee, at the market: the milk — *escribe* it in Spanish, with its article.", ["la leche"], "mercado-leche", "*la leche*", {
        wrong: [{ answer: "el leche", feedback: "*la leche*.", tag: "genero-articulo" }],
        placeholder: "el… / la…",
      }),
      say(id("b4", 3), "Setting the table for dinner: the plate — *escribe* it in Spanish, with its article.", ["el plato"], "basico-cocina-y-utensilios-plato", "*el plato*", {
        wrong: [{ answer: "la plato", feedback: "*el plato*.", tag: "genero-articulo" }],
        placeholder: "el… / la…",
      }),
      say(id("b4", 4), "In a family photo: the grandmother — *escribe* it in Spanish, with its article.", ["la abuela"], "basico-familia-y-personas-abuela", "*la abuela*", {
        wrong: [{ answer: "el abuela", feedback: "*la abuela*.", tag: "genero-articulo" }],
        placeholder: "el… / la…",
      }),
    ],
  },
  {
    id: "b5",
    title: "Palabras y concordancia",
    english: "Word types and agreement",
    units: ["U07", "U08", "U09"],
    items: [
      {
        ...say(id("b5", 1), "In *una bolsa roja*, *escribe* the word that describes.", ["roja"], "G108", "*roja* says what the bag is like: it's the adjective.", { skill: "Le" }),
        wrong: [{ answer: "bolsa", feedback: "*bolsa* names the thing (the noun). *roja* describes it." }],
        placeholder: "one word",
      },
      say(id("b5", 2), "Two yellow chairs. *Escribe* it in Spanish.", ["dos sillas amarillas"], "G04", "*dos sillas amarillas*: the colour after the noun, feminine and plural like *sillas*.", {
        wrong: [
          { answer: "dos amarillas sillas", feedback: "Colour after the noun: *dos sillas amarillas*.", tag: "posicion-adj" },
          { answer: "dos sillas amarilla", feedback: "Two chairs: *amarillas*, plural.", tag: "concordancia-numero" },
          { answer: "dos sillas amarillos", feedback: "*Silla* is feminine: *amarillas*.", tag: "concordancia-genero" },
        ],
        placeholder: "dos…",
      }),
      say(id("b5", 3), "*el carro rojo* → more than one. *Escribe* the phrase.", ["los carros rojos"], "G04", "*los carros rojos*: article, noun and adjective all plural.", {
        wrong: [
          { answer: "los carros rojo", feedback: "Plural all through: *rojos*.", tag: "concordancia-numero" },
          { answer: "las carros rojos", feedback: "*carro* is masculine: *los*.", tag: "genero-articulo" },
        ],
        placeholder: "los…",
      }),
      say(id("b5", 4), "The map is new. *Escribe* the sentence.", ["El mapa es nuevo."], "G04", "*El mapa es nuevo*: *mapa* ends in *-a* but is masculine.", {
        wrong: [
          { answer: "El mapa es nueva", feedback: "*Mapa* is masculine (an exception): *nuevo*.", tag: "concordancia-genero" },
          { answer: "La mapa es nueva", feedback: "*Mapa* is masculine: *el mapa*, *nuevo*.", tag: "genero-articulo" },
        ],
        placeholder: "El…",
      }),
    ],
  },
  {
    id: "b6",
    title: "Comunicación",
    english: "Greetings and introductions",
    units: ["U03", "U06"],
    items: [
      say(id("b6", 1), "It's 9 in the morning. A neighbour says *¡Buenos días!* Greet her back.", ["Buenos días."], "saludos-buenos-dias", "*Buenos días* until about noon.", {
        step: 6,
        activityType: "EC",
        pattern: "^(¡?hola[,!.]? )?¡?buenos d[ií]as[.,!]?( ¿?c[oó]mo (est[aá]|le va)( usted)?\\??)?$",
        wrong: [
          { answer: "Buenas tardes", feedback: "At 9 a.m.: *buenos días*.", tag: "saludo-hora" },
          { answer: "Buenas noches", feedback: "At 9 a.m.: *buenos días*.", tag: "saludo-hora" },
        ],
        placeholder: "Buenos…",
      }),
      say(id("b6", 2), "At a party, someone asks you: *¿Cómo te llamas?* Answer with your name.", ["Me llamo Ana."], "G119", "*Me llamo…* (or *Soy…*) and your name. Any name works.", {
        step: 6,
        activityType: "EC",
        pattern: "^(hola[,!.]? )?(me llamo|soy|mi nombre es) [a-záéíóúñü]+( [a-záéíóúñü]+)*[.,!]?( ¿?y t[uú]\\??)?$",
        wrong: [{ answer: "Me llamas Ana", feedback: "For yourself: *me llamo*.", tag: "persona-verbo" }],
        placeholder: "Me llamo…",
      }),
      say(
        id("b6", 3),
        "The sign-up sheet for a cooking workshop in the *colonia*, at 4 p.m.: greet the organiser, give your name with *Me llamo…*, and finish with *Mucho gusto*.",
        ["Buenas tardes. Me llamo Ana. Mucho gusto."],
        "saludos-mucho-gusto",
        "*Buenas tardes. Me llamo… Mucho gusto.* Any name works.",
        {
          step: 6,
          activityType: "EC",
          pattern: `^[Bb]uenas tardes[.,!]? [Mm]e llamo ${NAME}[.,!]? [Mm]ucho gusto[.!]?$`,
          caseSensitive: true,
          wrong: [
            { answer: "Buenos días. Me llamo Ana. Mucho gusto.", feedback: "At 4 p.m.: *buenas tardes*.", tag: "saludo-hora" },
            { answer: "Buenas tardes. Me llamo ana. Mucho gusto.", feedback: "Names start with a capital: *Ana*.", tag: "mayuscula-nombre" },
          ],
          placeholder: "Buenas tardes…",
        },
      ),
    ],
  },
];

export const PLACEMENT_ITEMS: { item: TypeActivity; part: PlacementPart; partIndex: number }[] = PLACEMENT_PARTS.flatMap((part, partIndex) =>
  part.items.map((item) => ({ item, part, partIndex })),
);

/**
 * Whether a part's result can no longer change: either it can't reach the
 * threshold any more, or it has reached it whatever the rest.
 */
export function partSettled(total: number, answered: number, correct: number): boolean {
  if (answered >= total) return true;
  const remaining = total - answered;
  return correct + remaining < PASS_SHARE * total || correct >= PASS_SHARE * total;
}

export function partAchieved(total: number, correct: number): boolean {
  return correct >= PASS_SHARE * total;
}
