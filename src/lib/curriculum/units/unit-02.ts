// Unit 2 — Vocales y sonidos de las consonantes (Course PA.1, Pre-A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §2, Unidad 2 (U02.L01–L11).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Audio: this unit is about sounds, and its counting evidence in the
// curriculum is dictation (DI). Recorded Mexican voices don't exist yet (D1:
// never browser speech), so each sound is shown with the project's
// pronunciation guide (README: ah eh ee oh oo, capitals on the strong
// syllable). The reading version of a dictation shows the guide and asks for
// the spelling: it is recorded as TS (writing Spanish without options), never
// as DI. Reading a written word and writing its sound is recorded as TM
// (receptive). Choosing between sounds is practice (OM, CC), as the
// curriculum's «discriminación» rule says (§1.5).
//
// Spelling from a sound is only asked where the spelling is predictable
// (vowels, c/qu, g/gu, r/rr, ñ, d, g). Where it isn't (b/v, s/c/z, y/ll, j/g,
// h), only words already shown in the lesson are asked, and the evidence goes
// to that word's card, not to a spelling rule (U02-o3).
import { aloud, bank, check, fromGuide, meaning, soundIn } from "../build";
import type { Lesson, Unit } from "../types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_02_CONTENT_KEY = "sobremesa-lesson-content-u02";

// Vocabulary cards (src/lib/vocabulary): evidence for a word goes to its card.
const CARD = {
  agua: "comida-agua",
  uno: "tiempo-uno",
  ojo: "cuerpo-ojo",
  oso: "basico-animales-oso",
  uva: "basico-comida-uva",
  hola: "saludos-hola",
  mesa: "ciudad-mesa",
  si: "basico-si-no-y-respuestas-si",
  piso: "basico-la-casa-piso",
  casa: "ciudad-casa",
  cosa: "palabras-cosa",
  taco: "basico-comida-taco",
  queso: "comida-queso",
  kilo: "dinero-kilo",
  mama: "basico-familia-y-personas-mama",
  mano: "cuerpo-mano",
  luna: "basico-naturaleza-y-clima-luna",
  sol: "tiempo-sol",
  chile: "mercado-chile",
  yo: "preguntas-yo",
  muchoGusto: "saludos-mucho-gusto",
  papa: "basico-familia-y-personas-papa",
  tomate: "basico-comida-tomate",
  vaso: "basico-cocina-y-utensilios-vaso",
  beso: "medio-personalidad-y-relaciones-beso",
  dos: "tiempo-dos",
  nada: "basico-pronombres-nada",
  gato: "animales-gato",
  amigo: "gente-amigo",
  perro: "animales-perro",
  carro: "basico-transporte-y-direcciones-carro",
  rosa: "colores-rosa",
  tres: "tiempo-tres",
  pero: "palabras-pero",
  sopa: "basico-comida-sopa",
  zapatos: "ropa-zapatos",
  jugo: "mercado-jugo",
  gente: "gente-gente",
  guitarra: "extra-tiempo-libre-deportes-y-cultura-guitarra",
  calle: "viaje-calle",
  ano: "tiempo-ano",
  manana: "tiempo-manana",
  hoy: "tiempo-hoy",
  muy: "palabras-muy",
  llave: "ciudad-llave",
  nino: "gente-nino",
  taxi: "basico-transporte-y-direcciones-taxi",
  tlapaleria: "local-palabras-del-nahuatl-tlapaleria",
} as const;

export const UNIT_02_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------

const L01: Lesson = {
  id: "U02.L01",
  slug: "u02-l01",
  title: "Las cinco vocales",
  profile: "SL",
  minutes: "6–8",
  objective: "Know the five Spanish vowel sounds, short and steady, and write the vowel you see in the guide.",
  version: "1",
  after: ["U01.L02"],
  activities: [
    {
      id: "U02.L01.a01",
      kind: "explain",
      step: 1,
      title: "Five vowels, five sounds",
      concepts: ["F01", CARD.agua, CARD.uno, CARD.ojo, CARD.oso, CARD.uva],
      blocks: [
        {
          kind: "text",
          text: "Spanish has only five vowel sounds, and each one is short and steady. Your mouth doesn't slide at the end, the way it does in English *day* or *go*.",
        },
        {
          kind: "examples",
          items: [
            { es: "a · agua", en: "«ah», as in father · water" },
            { es: "e · mesa", en: "«eh», as in bet, never «ay» · table" },
            { es: "i · sí", en: "«ee», as in see · yes" },
            { es: "o · hola", en: "«oh», short, without the English «w» at the end · hello" },
            { es: "u · uno", en: "«oo», as in food, never «yoo» · one" },
          ],
        },
        {
          kind: "text",
          text: "Vowels keep their sound even in the weak syllables. *chocolate* has four clear vowels: «choh-koh-LAH-teh», not «CHAWK-lit».",
        },
        {
          kind: "note",
          text: "Recorded Mexican voices are on their way. Until then, sounds are written with a guide: *ah eh ee oh oo* for the vowels, with the strong syllable in capitals. Read the guide out loud as you go.",
        },
      ],
    },
    check("U02.L01.a02", "F01", "The *e* in *mesa* is…", ["short and steady: «eh»", "a slide, like English «may»"], 0, "Spanish *e* is a steady «eh»: *mesa* is «MEH-sah».", {
      wrong: { 1: { feedback: "English slides *e* into «ay-ee». In Spanish it stays still: «MEH-sah».", tag: "vocal-diptongada" } },
    }),
    {
      id: "U02.L01.a03",
      kind: "choice",
      step: 3,
      activityType: "OM",
      concept: "F01",
      direction: "receptiva",
      skill: "Le",
      prompt: "Which vowel is written «ee» in the guide?",
      options: ["a", "e", "i", "o", "u"],
      answer: 2,
      wrong: { 1: { feedback: "Spanish *e* is «eh». The «ee» sound is written *i*.", tag: "vocal-e-i" } },
      explanation: "*i* sounds «ee», as in *sí*.",
    },
    {
      id: "U02.L01.a04",
      kind: "choice",
      step: 3,
      activityType: "OM",
      concept: "F01",
      direction: "receptiva",
      skill: "Le",
      prompt: "*uno* starts with…",
      options: ["«oo», as in food", "«yoo», as in use"],
      answer: 0,
      wrong: { 1: { feedback: "Spanish *u* never adds a «y» before it: *uno* is «OO-noh».", tag: "vocal-u-yu" } },
      explanation: "*uno* is «OO-noh».",
    },
    fromGuide("U02.L01.a05", "meh", "me", "F01", "«eh» is *e*: *me*.", { wrong: [{ answer: "mi", feedback: "*mi* would be «mee». «eh» is *e*.", tag: "vocal-e-i" }] }),
    fromGuide("U02.L01.a06", "mee", "mi", "F01", "«ee» is *i*: *mi*.", { wrong: [{ answer: "me", feedback: "*me* would be «meh». «ee» is *i*.", tag: "vocal-e-i" }] }),
    fromGuide("U02.L01.a07", "moo", "mu", "F01", "«oo» is *u*: *mu*.", { wrong: [{ answer: "moo", feedback: "Spanish writes the «oo» sound with one letter: *u*.", tag: "vocal-ingles" }] }),
    fromGuide("U02.L01.a08", "OH-soh", "oso", "F01", "*oso* (bear): «oh» is *o*, twice.", { step: 6 }),
    fromGuide("U02.L01.a09", "AH-lah", "ala", "F01", "*ala* (wing): «ah» is *a*, twice.", { step: 6 }),
    meaning("U02.L01.a10", "agua", CARD.agua, ["water"], "*agua* is water: «AH-gwah»."),
    aloud("U02.L01.a12", "F01", "Read the five words out loud, one at a time. Keep every vowel short and steady.", "agua, mesa, uva, oso, uno", ["vowels"], "*A-gwa, ME-sa, U-va, O-so, U-no*: no glide at the end of *e* or *o*.", { guide: "AH-gwah · MEH-sah · OO-bah · OH-soh · OO-noh" }),
    {
      id: "U02.L01.a11",
      kind: "wrapup",
      step: 7,
      learned: ["Five vowels: *a e i o u*, said «ah eh ee oh oo», short and steady.", "*e* is «eh» and *i* is «ee»: English makes them easy to swap."],
      comesBack: ["Next lesson: words that change when one vowel changes, like *mesa* and *misa*."],
    },
  ],
};

const L02: Lesson = {
  id: "U02.L02",
  slug: "u02-l02",
  title: "mesa, misa, masa: cuando cambia una vocal",
  profile: "SL",
  minutes: "5–7",
  objective: "Tell apart words that change only one vowel, and write the right one.",
  version: "1",
  after: ["U02.L01"],
  activities: [
    {
      id: "U02.L02.a01",
      kind: "explain",
      step: 1,
      title: "One vowel, a different word",
      concepts: ["F01", CARD.mesa, CARD.piso, CARD.casa, CARD.cosa, CARD.taco],
      blocks: [
        { kind: "text", text: "Change one vowel and you have a different word. Some of these letters you haven't studied yet: just watch the vowel." },
        {
          kind: "examples",
          items: [
            { es: "mesa · misa · masa", en: "«MEH-sah» table · «MEE-sah» Mass · «MAH-sah» corn dough" },
            { es: "peso · piso · paso · puso", en: "weight, peso · floor · step · (he) put" },
            { es: "casa · cosa", en: "house · thing" },
            { es: "taco · toco", en: "taco · I touch, I play (an instrument)" },
          ],
        },
        { kind: "note", text: "*masa* in Mexico is above all the corn dough for tortillas and tamales." },
      ],
    },
    {
      id: "U02.L02.a02",
      kind: "choice",
      step: 3,
      activityType: "OM",
      concept: "F01",
      direction: "receptiva",
      skill: "Le",
      prompt: "Which one is «PEE-soh» (floor)?",
      options: ["peso", "piso", "paso", "puso"],
      answer: 1,
      wrong: { 0: { feedback: "*peso* is «PEH-soh». «ee» is *i*.", tag: "vocal-e-i" } },
      explanation: "*piso*: «ee» is *i*.",
    },
    {
      id: "U02.L02.a03",
      kind: "choice",
      step: 3,
      activityType: "OM",
      concept: "F01",
      direction: "receptiva",
      skill: "Le",
      prompt: "«KOH-sah» and «KAH-sah»: are they the same word?",
      options: ["the same", "different"],
      answer: 1,
      explanation: "«oh» and «ah» are different vowels: *cosa* (thing), *casa* (house).",
    },
    fromGuide("U02.L02.a04", "MEE-sah", "misa", "F01", "«ee» is *i*: *misa*.", {
      prompt: "This word is said like this and written *m_sa*. *Escribe* the whole word.",
      wrong: [{ answer: "mesa", feedback: "*mesa* is «MEH-sah». «ee» is *i*: *misa*.", tag: "vocal-e-i" }],
    }),
    fromGuide("U02.L02.a05", "PAH-soh", "paso", "F01", "«ah» is *a*: *paso*.", {
      prompt: "This word is said like this and written *p_so*. *Escribe* the whole word.",
    }),
    fromGuide("U02.L02.a06", "POO-soh", "puso", "F01", "«oo» is *u*: *puso*.", {
      prompt: "This word is said like this and written *p_so*. *Escribe* the whole word.",
    }),
    fromGuide("U02.L02.a07", "TOH-koh", "toco", "F01", "«oh» is *o*, twice: *toco*.", {
      prompt: "This word is said like this and written *t_c_*. *Escribe* the whole word.",
    }),
    fromGuide("U02.L02.a08", "MAH-sah", "masa", "F01", "Lupe needs the corn dough: *masa*.", {
      step: 6,
      prompt: "In the kitchen at La Esquina, Lupe asks for «lah MAH-sah». *Escribe* the word she wants (without *la*).",
      scene: {
        kind: "dialogue",
        lines: [{ who: "Lupe", es: "¿Me pasas la… ?", en: "Can you pass me the… ?" }],
      },
      wrong: [{ answer: "mesa", feedback: "«MAH» has «ah»: *masa*. You can't pass a table!", tag: "vocal-a-e" }],
    }),
    meaning("U02.L02.a09", "casa", CARD.casa, ["house", "home", "a house", "the house", "house, home", "home, house"], "*casa* is house, home."),
    {
      id: "U02.L02.a10",
      kind: "wrapup",
      step: 7,
      learned: ["One vowel can change the whole word: *mesa, misa, masa*."],
      comesBack: ["Next lesson: why letters and sounds don't always match one to one."],
    },
  ],
};

const L03: Lesson = {
  id: "U02.L03",
  slug: "u02-l03",
  title: "Letras y sonidos no siempre son uno a uno",
  profile: "SL",
  minutes: "5–7",
  objective: "Explain, with examples, the difference between a written letter and a sound that changes meaning.",
  version: "1",
  after: ["U01.L04", "U02.L02"],
  activities: [
    {
      id: "U02.L03.a01",
      kind: "explain",
      step: 1,
      title: "What you write and what you say",
      concepts: ["F45", CARD.kilo],
      blocks: [
        {
          kind: "text",
          text: "A *letter* (or a pair of letters) is what you write. A *sound* is what changes the meaning when you say it: *mesa* and *misa* differ in one sound. Linguists call them *grapheme* and *phoneme*. You don't need the terms; you need the idea.",
        },
        {
          kind: "examples",
          items: [
            { es: "casa · cena", en: "one letter, two sounds: «k» and «s»" },
            { es: "casa · queso · kilo", en: "one sound, three spellings: c, qu, k" },
            { es: "hola", en: "a letter with no sound: the h" },
            { es: "Beto · Vero", en: "two letters, one sound: b and v" },
          ],
        },
        {
          kind: "note",
          text: "The good news: *reading* Spanish is very regular. You can almost always say a written word correctly. *Writing* is less regular, because a few sounds have two spellings.",
        },
      ],
    },
    check("U02.L03.a02", "F45", "Why do *Beto* and *Vero* start with the same sound?", ["b and v are the same sound in Spanish", "it's a mistake: they should sound different"], 0, "Different letters, one sound. The spelling of b/v words is learned word by word.", {
      wrong: { 1: { feedback: "It isn't a mistake: in Spanish *b* and *v* are simply the same sound.", tag: "b-v" } },
    }),
    {
      id: "U02.L03.a03",
      kind: "choice",
      step: 3,
      activityType: "OM",
      concept: "F45",
      direction: "receptiva",
      skill: "Le",
      prompt: "Which word starts with the same *sound* as *casa*?",
      options: ["cena", "queso", "hola"],
      answer: 1,
      wrong: { 0: { feedback: "*cena* has the same *letter*, but it sounds «s»: «SEH-nah».", tag: "qu-c" } },
      explanation: "*queso* («KEH-soh») starts with the k sound, like *casa*. Different letters, same sound.",
    },
    {
      id: "U02.L03.a04",
      kind: "choice",
      step: 3,
      activityType: "OM",
      concept: "F45",
      direction: "receptiva",
      skill: "Le",
      prompt: "Which word starts with the same *letter* as *casa* but a different *sound*?",
      options: ["cena", "queso", "kilo"],
      answer: 0,
      explanation: "*cena* starts with c, but it sounds «s».",
    },
    bank("U02.L03.a10", "F45", "Sort by sound, not by letter. *cena* goes in the box with…", ["casa", "sopa", "kilo"], 1, "*ce* sounds like *s*, so *cena* starts with the same sound as *sopa*, even though it shares its letter with *casa*.", { wrong: { 0: { feedback: "Same letter, different sound: *ca* is a k sound, *ce* is an s sound.", tag: "qu-c" }, 2: { feedback: "*kilo* starts with a k sound; *cena* starts with an s sound.", tag: "qu-c" } } }),
    {
      id: "U02.L03.a05",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F45",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the letter that is written but has no sound.",
      cue: "hola",
      answers: ["h"],
      placeholder: "one letter",
      explanation: "The *h*: *hola* is «OH-lah».",
    },
    {
      id: "U02.L03.a06",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F45",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the letter that makes a different sound in each of these words.",
      cue: "casa · cena",
      answers: ["c"],
      placeholder: "one letter",
      explanation: "*c*: «k» in *casa*, «s» in *cena*.",
    },
    {
      id: "U02.L03.a07",
      kind: "type",
      step: 6,
      activityType: "TS",
      concept: "F45",
      direction: "productiva",
      skill: "Es",
      prompt: "*casa*, *queso*, *kilo* all start with the k sound. *Escribe* two of the ways Spanish writes that sound, separated by a comma.",
      answers: ["c, qu", "qu, c", "c, k", "k, c", "qu, k", "k, qu", "c, qu, k", "c, k, qu", "qu, c, k", "qu, k, c", "k, c, qu", "k, qu, c", "c y qu", "qu y c", "c y k", "k y c", "qu y k", "k y qu"],
      placeholder: "spelling, spelling",
      explanation: "*c* (*casa*), *qu* (*queso*) and, in a few borrowed words, *k* (*kilo*).",
    },
    meaning("U02.L03.a08", "queso", CARD.queso, ["cheese", "the cheese"], "*queso* is cheese: «KEH-soh»."),
    {
      id: "U02.L03.a09",
      kind: "wrapup",
      step: 7,
      learned: [
        "A letter is what you write; a sound is what changes the meaning.",
        "One letter can have two sounds (*casa, cena*); one sound can have several spellings (*casa, queso, kilo*); a letter can be silent (*hola*).",
      ],
      comesBack: ["The rest of this unit goes through each sound. Next: consonants you almost know already."],
    },
  ],
};

const L04: Lesson = {
  id: "U02.L04",
  slug: "u02-l04",
  title: "Consonantes que ya casi conoces: m, n, l, s, f, ch, y",
  profile: "SL",
  minutes: "6–8",
  objective: "Read and write syllables and words with m, n, l, s, f, ch and y.",
  version: "1",
  after: ["U02.L01"],
  activities: [
    {
      id: "U02.L04.a01",
      kind: "explain",
      step: 1,
      title: "Familiar consonants, two small differences",
      concepts: ["F05", "F08", "F15", CARD.mama, CARD.mano, CARD.luna, CARD.sol, CARD.chile, CARD.yo],
      blocks: [
        { kind: "text", text: "*m, n, f* sound as in English, and *ch* sounds as in *church*. Two letters need care:" },
        {
          kind: "examples",
          items: [
            { es: "l · luna, sol", en: "always a «clear» l, as in leaf, never the dark l of full: «sohl», not «soul»" },
            { es: "s · casa, mesa", en: "always «s» as in see, never the buzzing z of zoo" },
            { es: "y · yo, ayuda", en: "before a vowel, like the y of yes, sometimes a little stronger" },
            { es: "ch · chile, mucho", en: "as in church: «CHEE-leh», «MOO-choh»" },
          ],
        },
        {
          kind: "text",
          text: "A consonant and a vowel make a *syllable*: *ma, me, mi, mo, mu*. Spanish words are built from these little blocks: *ma-no*, *lu-na*, *chi-le*.",
        },
        { kind: "note", text: "How strong the *y* sounds varies between speakers in Mexico; all of these are normal." },
      ],
    },
    check("U02.L04.a02", "F05", "The *s* in *casa* sounds like…", ["the s in see", "the z in zoo"], 0, "Spanish *s* never buzzes: *casa* is «KAH-sah».", {
      wrong: { 1: { feedback: "English often buzzes an s between vowels. Spanish doesn't: «KAH-sah».", tag: "s-sonora" } },
    }),
    check("U02.L04.a03", "F05", "*sol* (sun) sounds like…", ["«sohl», with the l of leaf", "«soul», with the l of full"], 0, "The Spanish *l* is always clear, even at the end of a word."),
    fromGuide("U02.L04.a04", "MAH-noh", "mano", "F05", "*mano* (hand): ma-no."),
    fromGuide("U02.L04.a05", "LOO-nah", "luna", "F05", "*luna* (moon): lu-na."),
    fromGuide("U02.L04.a06", "FOH-toh", "foto", "F05", "*foto* (photo): fo-to."),
    fromGuide("U02.L04.a07", "CHEE-leh", "chile", "F08", "*chile*: the «ch» sound is written *ch*.", {
      wrong: [{ answer: "chili", feedback: "The last vowel is «eh»: *chile*.", tag: "vocal-e-i" }],
    }),
    fromGuide("U02.L04.a08", "MOO-choh", "mucho", "F08", "*mucho* (a lot): mu-cho."),
    {
      id: "U02.L04.a09",
      kind: "choice",
      step: 6,
      activityType: "CC",
      concept: CARD.muchoGusto,
      direction: "receptiva",
      skill: "Le",
      prompt: "Lupe meets Tomás at the café. What does *Mucho gusto* mean here?",
      scene: {
        kind: "dialogue",
        lines: [
          { who: "Lupe", es: "Hola. Me llamo Lupe." },
          { who: "Tomás", es: "Me llamo Tomás. Mucho gusto." },
          { who: "Lupe", es: "Mucho gusto." },
        ],
      },
      options: ["nice to meet you", "thank you very much", "see you later"],
      answer: 0,
      explanation: "*Mucho gusto* («MOO-choh GOOS-toh») is what you say when you meet someone.",
    },
    meaning("U02.L04.a10", "mano", CARD.mano, ["hand", "the hand", "a hand"], "*mano* is hand."),
    aloud("U02.L04.a12", "F05", "Read them out loud. The *s* is always a clear «s», never «z».", "mamá, mano, luna, sol, casa", ["vowels"], "*ma-MÁ, MA-no, LU-na, SOL, CA-sa*: *casa* with a clear s.", { guide: "mah-MAH · MAH-noh · LOO-nah · sohl · KAH-sah" }),
    {
      id: "U02.L04.a11",
      kind: "wrapup",
      step: 7,
      learned: ["*m, n, f, ch* are close to English; *l* is always clear; *s* never buzzes.", "Consonant + vowel = a syllable: *ma-no*, *lu-na*."],
      comesBack: ["Next lesson: *p, t, k* without a puff of air, and the k sound written *c* or *qu*."],
    },
  ],
};

const L05: Lesson = {
  id: "U02.L05",
  slug: "u02-l05",
  title: "p, t, k sin aire; el sonido de casa con c, qu, k",
  profile: "SL",
  minutes: "7–9",
  objective: "Say p, t, k without a puff of air, and write the k sound with c or qu according to the vowel.",
  version: "1",
  after: ["U01.L05", "U02.L03"],
  activities: [
    {
      id: "U02.L05.a01",
      kind: "explain",
      step: 1,
      title: "No puff of air",
      concepts: ["F06", CARD.papa, CARD.tomate],
      blocks: [
        {
          kind: "text",
          text: "In English, *p, t, k* at the start of a word come with a little puff of air. In Spanish they don't. Hold a tissue in front of your mouth and say *papá*: it shouldn't move.",
        },
        { kind: "text", text: "For *t*, the tip of the tongue touches the back of the top teeth, not the ridge behind them." },
        {
          kind: "examples",
          items: [
            { es: "papá", en: "dad" },
            { es: "taco", en: "taco" },
            { es: "tomate", en: "in Mexico, the green tomato (tomatillo); the red one is *jitomate*" },
          ],
        },
      ],
    },
    check("U02.L05.a02", "F06", "You hold a tissue in front of your mouth and say *papá*. The tissue should…", ["stay still", "move with a puff of air"], 0, "No puff: that's the Spanish *p*."),
    {
      id: "U02.L05.a03",
      kind: "explain",
      step: 1,
      title: "The k sound: c, qu or k",
      concepts: ["F07", CARD.queso, CARD.kilo],
      blocks: [
        { kind: "text", text: "The sound at the start of *casa* is written in three ways. Two follow a rule you can rely on:" },
        {
          kind: "examples",
          items: [
            { es: "ca · co · cu", en: "c before a, o, u: casa, cosa, Cuba" },
            { es: "que · qui", en: "qu before e, i, and the u is silent: queso «KEH-soh», quince «KEEN-seh»" },
            { es: "cl · cr", en: "c before a consonant: clase, crema" },
            { es: "k", en: "only a few borrowed words: kilo, karate" },
          ],
        },
        {
          kind: "note",
          text: "Words with *k* are learned one by one, and some can be written both ways (*kiosco* and *quiosco*). For *c* and *qu*, the vowel tells you.",
        },
      ],
    },
    {
      id: "U02.L05.a04",
      kind: "choice",
      step: 4,
      activityType: "GU",
      concept: "F07",
      direction: "productiva",
      skill: "Es",
      prompt: "Complete the word: *__eso* («KEH-soh», cheese).",
      options: ["c", "qu", "k"],
      answer: 1,
      wrong: {
        0: { feedback: "Before *e*, *c* sounds «s» (*cena*). For the k sound before e, write *qu*.", tag: "qu-c" },
        2: { feedback: "*k* is only in a few borrowed words. Before *e*, the k sound is *qu*.", tag: "qu-c" },
      },
      explanation: "*queso*: before e and i, the k sound is written *qu*.",
    },
    fromGuide("U02.L05.a05", "KEH-mah", "quema", "F07", "Before *e*, the k sound is *qu*: *quema* (it burns).", {
      wrong: [
        { answer: "cema", feedback: "*ce* sounds «seh». Before *e*, the k sound is written *qu*.", tag: "qu-c" },
        { answer: "kema", feedback: "*k* is only for a few borrowed words. Before *e*, write *qu*.", tag: "qu-c" },
        { answer: "qema", feedback: "*q* always goes with a silent *u*: *qu*.", tag: "qu-c" },
      ],
    }),
    fromGuide("U02.L05.a06", "KOO-nah", "cuna", "F07", "Before *u*, the k sound is *c*: *cuna* (crib).", {
      wrong: [{ answer: "quna", feedback: "*qu* is only used before *e* and *i*. Before *u*, write *c*.", tag: "qu-c" }],
    }),
    fromGuide("U02.L05.a07", "KOH-koh", "coco", "F07", "Before *o*, the k sound is *c*: *coco* (coconut).", {
      wrong: [{ answer: "koko", feedback: "*k* is only for a few borrowed words. Before *o*, write *c*.", tag: "qu-c" }],
    }),
    fromGuide("U02.L05.a08", "KYEH-toh", "quieto", "F07", "Before *i*, the k sound is *qu*: *quieto* (still, quiet).", {
      step: 6,
      wrong: [
        { answer: "cieto", feedback: "*ci* sounds «see». Before *i*, the k sound is written *qu*.", tag: "qu-c" },
        { answer: "kieto", feedback: "*k* is only for a few borrowed words. Before *i*, write *qu*.", tag: "qu-c" },
      ],
    }),
    fromGuide("U02.L05.a09", "KEH-soh", "queso", CARD.queso, "*queso*, with *qu*.", {
      step: 6,
      prompt: "At a taco stand, you ask for cheese: «KEH-soh». *Escribe* the word.",
      scene: { kind: "sign", style: "menu", lines: ["Tacos de pastor", "Quesadillas", "Agua de jamaica"], caption: "The board at a taco stand on the corner." },
      wrong: [{ answer: "keso", feedback: "*k* is only for a few borrowed words. Before *e*, write *qu*.", tag: "qu-c" }],
    }),
    meaning("U02.L05.a10", "papá", CARD.papa, ["dad", "father", "daddy", "my dad", "papa"], "*papá* is dad."),
    aloud("U02.L05.a12", "F06", "Hold a tissue in front of your mouth and read these out loud. It should barely move.", "papá, tomate, queso, casa", ["noPuff", "silentU"], "*pa-PÁ, to-MA-te, QUE-so, CA-sa*: no puff on *p, t, k*, and the *u* in *queso* is silent.", { guide: "pah-PAH · toh-MAH-teh · KEH-soh · KAH-sah" }),
    {
      id: "U02.L05.a11",
      kind: "wrapup",
      step: 7,
      learned: ["*p, t, k* have no puff of air.", "The k sound: *c* before a, o, u; *qu* before e, i (the u is silent); *k* in a few borrowed words."],
      comesBack: ["You'll use *c* and *qu* every time you write a new word. Next lesson: *b* and *v*, and the soft *d* and *g*."],
    },
  ],
};

const L06: Lesson = {
  id: "U02.L06",
  slug: "u02-l06",
  title: "b y v suenan igual; d y g suaves",
  profile: "SL",
  minutes: "7–9",
  objective: "Know that b and v sound the same, and recognise the soft b/v, d and g between vowels.",
  version: "1",
  after: ["U02.L03"],
  activities: [
    {
      id: "U02.L06.a01",
      kind: "explain",
      step: 1,
      title: "b and v: one sound",
      concepts: ["F09", CARD.vaso, CARD.beso],
      blocks: [
        {
          kind: "text",
          text: "*B* and *v* are the same sound in Spanish. *tubo* (tube) and *tuvo* (had) sound identical. The English *v*, with the top teeth on the lip, isn't used.",
        },
        {
          kind: "examples",
          items: [
            { es: "vaso · beso", en: "«BAH-soh» glass · «BEH-soh» kiss: the same first sound" },
            { es: "vamos · un vaso", en: "at the start, or after m or n: lips closed" },
            { es: "uva · Cuba", en: "between vowels: the lips almost touch and let air through" },
          ],
        },
        { kind: "note", text: "Because the sound is the same, the spelling (b or v) is learned word by word. The guide writes both as «b»." },
      ],
    },
    check("U02.L06.a02", "F09", "*tubo* (tube) and *tuvo* (had): how do they sound?", ["exactly the same", "different: the v uses the teeth"], 0, "Identical. Only the spelling is different.", {
      wrong: { 1: { feedback: "That's the English *v*. Spanish *v* sounds exactly like *b*.", tag: "v-labiodental" } },
    }),
    {
      id: "U02.L06.a03",
      kind: "explain",
      step: 1,
      title: "Soft d and soft g",
      concepts: ["F10", "F11", CARD.dos, CARD.nada, CARD.gato, CARD.amigo],
      blocks: [
        {
          kind: "text",
          text: "*d* and *g* also have a softer version between vowels. At the start (*dos*, *gato*) they sound much as in English. Between vowels, the tongue barely touches: *nada* sounds a bit like the *th* in *this*, and the *g* of *agua* is very light.",
        },
        {
          kind: "examples",
          items: [
            { es: "dos · nada · todo", en: "two · nothing · all" },
            { es: "gato · agua · amigo", en: "cat · water · friend" },
          ],
        },
        { kind: "note", text: "The soft version is the same letter and doesn't change the meaning. You don't have to produce it yet; just don't let it surprise you." },
      ],
    },
    check("U02.L06.a04", "F10", "In *nada*, the d sounds a little like the th of *this*. How is it written?", ["d", "th", "z"], 0, "It's still the letter *d*: *nada*. The soft sound is just how *d* is said between vowels.", {
      wrong: {
        1: { feedback: "Spanish doesn't write *th*. It's the letter *d*, said softly.", tag: "d-suave" },
        2: { feedback: "It's the letter *d*, said softly between vowels.", tag: "d-suave" },
      },
    }),
    fromGuide("U02.L06.a05", "NAH-doh", "nado", "F10", "*nado* (I swim): the soft sound is still *d*."),
    fromGuide("U02.L06.a06", "TOH-doh", "todo", "F10", "*todo* (all): t, then a soft *d*."),
    fromGuide("U02.L06.a07", "LAH-goh", "lago", "F11", "*lago* (lake): the soft sound is still *g*."),
    fromGuide("U02.L06.a08", "MAH-goh", "mago", "F11", "*mago* (magician): a soft *g* between vowels."),
    fromGuide("U02.L06.a09", "BAH-soh", "vaso", CARD.vaso, "*vaso* is written with *v* (*ve chica*). The sound doesn't tell you: you learn it with the word.", {
      step: 6,
      prompt: "A waiter offers you «oon BAH-soh deh AH-gwah». You saw this word earlier in the lesson. *Escribe* the word for glass.",
      scene: { kind: "dialogue", lines: [{ who: "Mesero", es: "¿Le traigo un vaso de agua?", en: "Shall I bring you a glass of water?" }] },
      wrong: [{ answer: "baso", feedback: "Right sound! But this word is spelled with *v*: *vaso*. b/v spelling is learned word by word.", tag: "b-v" }],
    }),
    meaning("U02.L06.a10", "amigo", CARD.amigo, ["friend", "a friend", "male friend"], "*amigo* is friend."),
    aloud("U02.L06.a12", "F09", "Read them out loud. *b* and *v* are the same sound, and *d* is soft between vowels.", "un vaso, un beso, nada, amigo", ["bv"], "*un BA-so, un BE-so*: the same first sound, lips only. *NA-da, a-MI-go*: soft *d* and *g*.", { guide: "oon BAH-soh · oon BEH-soh · NAH-dah · ah-MEE-goh" }),
    {
      id: "U02.L06.a11",
      kind: "wrapup",
      step: 7,
      learned: ["*b* and *v* are one sound; the spelling comes with each word.", "*d* and *g* are softer between vowels, but they're the same letters."],
      comesBack: ["Next lesson: *r* and *rr*, *pero* and *perro*."],
    },
  ],
};

const L07: Lesson = {
  id: "U02.L07",
  slug: "u02-l07",
  title: "r y rr: pero y perro",
  profile: "SL",
  minutes: "7–9",
  objective: "Know the single and the trilled r, and write r or rr in the right place.",
  version: "1",
  after: ["U01.L05", "U02.L01"],
  activities: [
    {
      id: "U02.L07.a01",
      kind: "explain",
      step: 1,
      title: "One tap or several",
      concepts: ["F12", CARD.perro, CARD.carro, CARD.rosa, CARD.tres, CARD.pero],
      blocks: [
        {
          kind: "text",
          text: "The single *r* is one quick tap of the tongue behind the top teeth, like the *tt* of American English *butter*. The trilled *r* is several taps. The guide writes the trill «rr».",
        },
        {
          kind: "examples",
          items: [
            { es: "pero · perro", en: "«PEH-roh» but · «PEH-rroh» dog" },
            { es: "caro · carro", en: "expensive · car" },
            { es: "tres · comer", en: "three · to eat: single taps" },
          ],
        },
        { kind: "note", text: "In Mexico, *carro* is the everyday word for car; *coche* is understood too." },
      ],
    },
    {
      id: "U02.L07.a02",
      kind: "explain",
      step: 1,
      title: "Where the trill goes",
      concepts: ["F12"],
      blocks: [
        { kind: "text", text: "The trill is written in a predictable way:" },
        {
          kind: "examples",
          items: [
            { es: "rosa · Roma", en: "r at the start of a word: trilled, written with one r" },
            { es: "Enrique · alrededor · Israel", en: "r after n, l, s: trilled, one r" },
            { es: "perro · carro", en: "rr, only between vowels: trilled" },
            { es: "pero · tres · comer", en: "everywhere else: a single tap" },
          ],
        },
        { kind: "note", text: "The trill can take weeks or months to come. Keep going: it won't stop you moving on, and people will understand you." },
      ],
    },
    check("U02.L07.a03", "F12", "Which word has a trilled r?", ["pero", "rosa", "tres"], 1, "*rosa*: an *r* at the start of a word is always trilled.", {
      wrong: { 0: { feedback: "*pero* has one *r* between vowels: a single tap. *perro* would be trilled.", tag: "r-rr" } },
    }),
    fromGuide("U02.L07.a04", "PEH-rroh", "perro", "F12", "A trill between vowels is written *rr*: *perro*.", {
      wrong: [{ answer: "pero", feedback: "*pero* («PEH-roh») has a single tap. The trill between vowels is *rr*.", tag: "r-rr" }],
    }),
    fromGuide("U02.L07.a05", "KAH-rah", "cara", "F12", "A single tap between vowels: one *r*. *cara* (face).", {
      wrong: [{ answer: "carra", feedback: "«rah» with one tap is one *r*. *rr* is the trill.", tag: "r-rr" }],
    }),
    fromGuide("U02.L07.a06", "BAH-rroh", "barro", "F12", "A trill between vowels: *rr*. *barro* (clay, mud).", {
      prompt: "This word is said like this and starts with *b*. *Escribe* it.",
      wrong: [{ answer: "baro", feedback: "One *r* between vowels is a single tap. The trill needs *rr*.", tag: "r-rr" }],
    }),
    fromGuide("U02.L07.a07", "RRAH-nah", "rana", "F12", "At the start of a word, one *r* is already trilled: *rana* (frog).", {
      wrong: [{ answer: "rrana", feedback: "A word never starts with *rr*. One *r* at the start is already trilled.", tag: "r-rr" }],
    }),
    fromGuide("U02.L07.a08", "ehn-RREE-keh", "Enrique", "F12", "After *n*, one *r* is trilled, and the k sound before *e* is *qu*: *Enrique*.", {
      step: 6,
      prompt: "A friend introduces their brother: «ehn-RREE-keh». *Escribe* his name.",
      wrong: [
        { answer: "Enrrique", feedback: "After *n*, one *r* is already trilled: *Enrique*.", tag: "r-rr" },
        { answer: "Enrike", feedback: "Before *e*, the k sound is written *qu*: *Enrique*.", tag: "qu-c" },
      ],
    }),
    {
      id: "U02.L07.a09",
      kind: "type",
      step: 6,
      activityType: "TM",
      concept: CARD.perro,
      direction: "receptiva",
      skill: "Le",
      prompt: "You see this sign on a gate. What should you watch out for? *Escribe* it in English.",
      scene: { kind: "sign", style: "street", lines: ["¡Cuidado con el perro!"], caption: "A hand-painted sign on a gate.", highlight: "perro" },
      answers: ["dog", "the dog", "a dog"],
      wrong: [{ answer: "but", feedback: "*pero* (one r) is but. *perro* (rr) is dog.", tag: "r-rr" }],
      placeholder: "in English",
      explanation: "*¡Cuidado con el perro!* Beware of the dog.",
    },
    aloud("U02.L07.a11", "F12", "Read the pair out loud, then the phrase. One tap for *r*, several for *rr*.", "pero, perro. Un carro rojo.", ["tap", "trill"], "*PE-ro* (one tap), *PE-rro* (trill). *ca-rro RO-jo*: *rr* and an *r* at the start both trill.", { guide: "PEH-roh · PEH-rroh · oon KAH-rroh RROH-hoh" }),
    {
      id: "U02.L07.a10",
      kind: "wrapup",
      step: 7,
      learned: ["Single tap: *pero, cara, tres*. Trill: *perro, rosa, Enrique*.", "Write *rr* only between vowels; at the start or after n, l, s, one *r* is trilled."],
      comesBack: ["Next lesson: *c, s, z*, *g* and *j*, and *gue, gui*."],
    },
  ],
};

const L08: Lesson = {
  id: "U02.L08",
  slug: "u02-l08",
  title: "c, s, z; g, j; gue, gui, güe, güi",
  profile: "SL",
  minutes: "8–10",
  objective: "Read ce, ci, z, s, ge, gi, j, gue, gui correctly, and know which spellings are predictable.",
  version: "1",
  after: ["U02.L03", "U02.L05"],
  activities: [
    {
      id: "U02.L08.a01",
      kind: "explain",
      step: 1,
      title: "1 · s, z and c before e, i",
      concepts: ["F17", CARD.sopa, CARD.zapatos],
      blocks: [
        { kind: "text", text: "In Mexico, *s*, *z* and *c* before *e, i* all sound the same: «s», as in *see*." },
        {
          kind: "examples",
          items: [
            { es: "sopa", en: "«SOH-pah» soup" },
            { es: "zapatos", en: "«sah-PAH-tohs» shoes" },
            { es: "cena · cine", en: "«SEH-nah» dinner · «SEE-neh» cinema" },
          ],
        },
        {
          kind: "note",
          text: "In much of Spain, *z* and *ce, ci* are said with a «th» sound. Both are correct Spanish; you'll learn to recognise the Spanish one later. Which letter to write (s, c or z) is learned word by word.",
        },
      ],
    },
    check("U02.L08.a02", "F17", "In Mexico, *zapatos* starts with…", ["«s», as in see", "«z», as in zoo", "«th», as in think"], 0, "«sah-PAH-tohs»: in Mexico, z sounds «s».", {
      wrong: {
        1: { feedback: "Spanish *z* never buzzes like English z. In Mexico it sounds «s».", tag: "z-inglesa" },
        2: { feedback: "That's the pronunciation of much of Spain. In Mexico, z sounds «s».", tag: "z-espana" },
      },
    }),
    {
      id: "U02.L08.a03",
      kind: "explain",
      step: 1,
      title: "2 · j, and g before e, i",
      concepts: ["F13", CARD.jugo, CARD.gente],
      blocks: [
        {
          kind: "text",
          text: "*j*, and *g* before *e, i*, sound like a strong *h*, made at the back of the mouth. The guide writes it «h». In central Mexico it's often stronger than in other regions.",
        },
        {
          kind: "examples",
          items: [
            { es: "jugo · ajo", en: "«HOO-goh» juice · «AH-hoh» garlic" },
            { es: "gente · Gina", en: "«HEHN-teh» people · «HEE-nah»" },
          ],
        },
        { kind: "note", text: "In Mexico it's *jugo*; *zumo* is the word in Spain. Whether to write j or g before e, i is learned word by word." },
      ],
    },
    bank("U02.L08.a13", "F13", "Sort by the first sound. *gente* goes in the box with…", ["gato", "jugo", "sopa"], 1, "*ge* sounds like Spanish *j* (a soft h), so *gente* goes with *jugo*.", { wrong: { 0: { feedback: "*ga* is a hard g; *ge* sounds like *j*.", tag: "g-j" } } }),
    bank("U02.L08.a14", "F17", "And *zapato* goes in the box with…", ["jugo", "gato", "sopa"], 2, "In Mexico *z* sounds like *s*, so *zapato* goes with *sopa*.", { wrong: { 0: { feedback: "*z* is never an h sound; in Mexico it sounds like *s*.", tag: "g-j" } } }),
    soundIn("U02.L08.a04", "gente", "g", ["h", "j"], "F13", "*g* before *e* sounds like Spanish *j*: «HEHN-teh».", {
      wrong: [{ answer: "g", feedback: "Before *e* and *i*, *g* sounds like a strong «h», as in *jugo*.", tag: "g-j" }],
    }),
    soundIn("U02.L08.a05", "cena", "c", ["s"], "F17", "*c* before *e* sounds «s»: «SEH-nah».", {
      wrong: [{ answer: "k", feedback: "*c* sounds «k» only before a, o, u. Before *e*, it's «s».", tag: "c-s" }],
    }),
    {
      id: "U02.L08.a06",
      kind: "explain",
      step: 1,
      title: "3 · gue, gui, güe, güi",
      concepts: ["F11", CARD.guitarra],
      blocks: [
        {
          kind: "text",
          text: "To keep the *g* of *gato* before *e* or *i*, Spanish adds a silent *u*: *gue, gui*. If the *u* must be heard, it gets two dots (*ü*).",
        },
        {
          kind: "examples",
          items: [
            { es: "ga · go · gu", en: "gato, gota, gusto: g as in go" },
            { es: "gue · gui", en: "guerra «GEH-rrah» war, guitarra «gee-TAH-rrah»: the u is silent" },
            { es: "güe · güi", en: "pingüino «peen-GWEE-noh», bilingüe: the u is heard (rare words)" },
          ],
        },
      ],
    },
    {
      id: "U02.L08.a07",
      kind: "choice",
      step: 3,
      activityType: "OM",
      concept: "F11",
      direction: "receptiva",
      skill: "Le",
      prompt: "In *guitarra*, is the *u* pronounced?",
      options: ["no, it's silent", "yes, «gwee»"],
      answer: 0,
      wrong: { 1: { feedback: "In *gui*, the u is silent. It would need two dots (*güi*) to be heard.", tag: "gu-g" } },
      explanation: "«gee-TAH-rrah»: the *u* just keeps the g hard.",
    },
    fromGuide("U02.L08.a08", "GEE-soh", "guiso", "F11", "Before *i*, the g of *gato* is written *gu*: *guiso* (stew).", {
      wrong: [{ answer: "giso", feedback: "*gi* sounds «hee». To keep the g of *gato* before i, write *gui*.", tag: "gu-g" }],
    }),
    fromGuide("U02.L08.a09", "GOH-tah", "gota", "F11", "Before *o*, plain *g*: *gota* (drop).", {
      wrong: [{ answer: "guota", feedback: "Before a, o, u, plain *g* is enough: *gota*.", tag: "gu-g" }],
    }),
    fromGuide("U02.L08.a10", "GEH-rrah", "guerra", "F11", "*gue* for the g sound before e, and *rr* for the trill between vowels: *guerra* (war).", {
      step: 6,
      wrong: [
        { answer: "gerra", feedback: "*ge* sounds «heh». To keep the g sound before e, write *gue*.", tag: "gu-g" },
        { answer: "guera", feedback: "The trill between vowels is *rr*.", tag: "r-rr" },
      ],
    }),
    meaning("U02.L08.a11", "jugo", CARD.jugo, ["juice", "juices", "the juice"], "*jugo* is juice: «HOO-goh».", {
      step: 6,
      prompt: "You pass this shop. What does it sell? *Escribe* what *jugo* means, in English.",
      scene: { kind: "sign", style: "street", lines: ["Jugos y licuados"], caption: "A painted sign over a juice stand: a *juguería*.", highlight: "Jugos" },
    }),
    {
      id: "U02.L08.a12",
      kind: "wrapup",
      step: 7,
      learned: [
        "In Mexico, *s*, *z* and *ce, ci* all sound «s».",
        "*j* and *ge, gi* sound like a strong «h».",
        "*gue, gui* keep the g of *gato*; the u is silent unless it has two dots.",
      ],
      comesBack: ["Next lesson: the silent *h*, *ll* and *y*, and *ñ*."],
    },
  ],
};

const L09: Lesson = {
  id: "U02.L09",
  slug: "u02-l09",
  title: "h muda, ll y y, ñ, y como vocal, w",
  profile: "SL",
  minutes: "7–9",
  objective: "Read h, ll, y and ñ without mistakes, and know when y is a vowel.",
  version: "1",
  after: ["U02.L04"],
  activities: [
    {
      id: "U02.L09.a01",
      kind: "explain",
      step: 1,
      title: "Silent h; ll and y",
      concepts: ["F14", "F15", CARD.hoy, CARD.calle, CARD.llave],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "hola · hoy · ahora", en: "the h is silent: «OH-lah», «oy», «ah-OH-rah»" },
            { es: "llave · calle", en: "«YAH-beh» key · «KAH-yeh» street" },
            { es: "yo · mayo", en: "«yoh» I · «MAH-yoh» May" },
          ],
        },
        {
          kind: "text",
          text: "The *h* is silent (except inside *ch*, and in a few foreign words like *hámster*). In Mexico, *ll* and *y* sound the same, so *calle* is «KAH-yeh», never «cal-leh». Which one to write is learned word by word.",
        },
      ],
    },
    {
      id: "U02.L09.a02",
      kind: "explain",
      step: 1,
      title: "ñ, y as a vowel, and w",
      concepts: ["F16", "F15", CARD.ano, CARD.manana, CARD.muy, CARD.nino],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "niño · año · mañana", en: "ñ is like ny in canyon, in one syllable: «NEE-nyoh», not «nin-yo»" },
            { es: "y · hoy · muy · rey", en: "alone or at the end of a word, y sounds like the vowel i: «ee», «oy», «mooy»" },
            { es: "wifi · Washington", en: "w is for borrowed words: «w» or «gw»" },
          ],
        },
        { kind: "note", text: "*mañana* means both tomorrow and morning; *la mañana* is the morning." },
      ],
    },
    {
      id: "U02.L09.a03",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F14",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the letter that is written in both words but never heard.",
      cue: "hola · ahora",
      answers: ["h"],
      placeholder: "one letter",
      explanation: "*h*: «OH-lah», «ah-OH-rah».",
    },
    check("U02.L09.a04", "F15", "In Mexico, *calle* sounds like…", ["«KAH-yeh»", "«KAHL-leh»"], 0, "*ll* sounds like *y*: «KAH-yeh».", {
      wrong: { 1: { feedback: "*ll* is one sound, like *y* in *yo*: «KAH-yeh».", tag: "ll-l" } },
    }),
    soundIn("U02.L09.a05", "hoy", "y", ["i", "ee"], "F15", "At the end of a word, *y* sounds like the vowel *i*: «oy».", {
      prompt: "*hoy* means today. Which vowel does the *y* sound like here? *Escribe* the vowel.",
      placeholder: "a vowel",
    }),
    fromGuide("U02.L09.a06", "KAH-nyah", "caña", "F16", "«ny» is *ñ*: *caña* (cane).", {
      wrong: [{ answer: "cana", feedback: "*cana* is a grey hair. «ny» needs *ñ*: *caña*.", tag: "ñ-omitida" }],
    }),
    fromGuide("U02.L09.a07", "MOH-nyoh", "moño", "F16", "«ny» is *ñ*: *moño* (bow, hair bun)."),
    fromGuide("U02.L09.a08", "SWEH-nyoh", "sueño", "F16", "*sueño* (sleepiness, dream): *ñ* for «ny».", {
      step: 6,
      wrong: [{ answer: "sueno", feedback: "«ny» needs *ñ*. *sueno* would mean «I sound».", tag: "ñ-omitida" }],
    }),
    meaning("U02.L09.a09", "hoy", CARD.hoy, ["today"], "*hoy* is today.", {
      step: 6,
      prompt: "Lupe gets this message (*no puedo* means I can't). When can't Beto come? *Escribe* it in English.",
      scene: {
        kind: "dialogue",
        lines: [{ who: "Beto", es: "Hola, Lupe. Hoy no puedo. ¿Mañana?" }],
      },
    }),
    aloud("U02.L09.a11", "F16", "Read them out loud: no *h* sound, and *ñ* as one sound.", "hola, hoy, calle, niño, mañana", ["silentH", "enye"], "*O-la, OY, CA-lle, NI-ño, ma-ÑA-na*.", { guide: "OH-lah · oy · KAH-yeh · NEE-nyoh · mah-NYAH-nah" }),
    {
      id: "U02.L09.a10",
      kind: "wrapup",
      step: 7,
      learned: ["*h* is silent; *ll* and *y* sound the same in Mexico; *ñ* is «ny» in one syllable.", "*y* alone or at the end of a word is the vowel «ee»: *hoy, muy*."],
      comesBack: ["Next lesson: the *x* and the *tl* of Mexico."],
    },
  ],
};

const L10: Lesson = {
  id: "U02.L10",
  slug: "u02-l10",
  title: "La x y el tl de México",
  profile: "SL",
  minutes: "6–8",
  objective: "Read the most common Mexican words with x and tl correctly.",
  version: "1",
  after: ["U02.L08", "U02.L09"],
  activities: [
    {
      id: "U02.L10.a01",
      kind: "explain",
      step: 1,
      title: "x: usually «ks», but not in México",
      concepts: ["F18", CARD.taxi],
      blocks: [
        { kind: "text", text: "*x* usually sounds «ks»: *taxi* «TAHK-see», *examen* «ehk-SAH-mehn»." },
        {
          kind: "text",
          text: "In some Mexican names that come from Nahuatl and other Indigenous languages, or from old spelling, *x* sounds different. There's no single rule: these names are learned one by one.",
        },
        {
          kind: "examples",
          items: [
            { es: "México · Oaxaca", en: "like Spanish j: «MEH-hee-koh», «wah-HAH-kah»" },
            { es: "Xalapa", en: "like j too: «hah-LAH-pah» (also written Jalapa)" },
            { es: "Xochimilco", en: "like s: «soh-chee-MEEL-koh»" },
            { es: "Uxmal", en: "like sh, in some Maya names: «oosh-MAHL»" },
          ],
        },
        { kind: "note", text: "Saying *México* with «ks» is the classic beginner's slip. In Mexico it's always «MEH-hee-koh»." },
      ],
    },
    soundIn("U02.L10.a02", "México", "x", ["h", "j"], "F18", "In *México*, x sounds like Spanish j: «MEH-hee-koh».", {
      wrong: [{ answer: "ks", feedback: "Not in *México*: here x sounds like Spanish j, «h».", tag: "x-mexico" }],
    }),
    soundIn("U02.L10.a03", "taxi", "x", ["ks"], "F18", "In *taxi*, x is the usual «ks»: «TAHK-see».", {
      wrong: [{ answer: "h", feedback: "Only some Mexican names have that sound. *taxi* has the usual «ks».", tag: "x-mexico" }],
    }),
    soundIn("U02.L10.a04", "Xochimilco", "x", ["s"], "F18", "In *Xochimilco*, x sounds «s»: «soh-chee-MEEL-koh».", { step: 6 }),
    {
      id: "U02.L10.a05",
      kind: "explain",
      step: 1,
      title: "tl together",
      concepts: ["F19", CARD.tlapaleria],
      blocks: [
        {
          kind: "text",
          text: "Mexico has many words from Nahuatl with *tl*. The *t* and *l* are said together, in the same syllable, without a vowel between them.",
        },
        {
          kind: "examples",
          items: [
            { es: "Tlaxcala", en: "«tlahs-KAH-lah», a state, not «tah-lahs-KAH-lah»" },
            { es: "Mazatlán", en: "«mah-saht-LAHN», on the Pacific coast" },
            { es: "tlapalería", en: "a small hardware and paint store (Mexican word)" },
          ],
        },
      ],
    },
    check("U02.L10.a06", "F19", "How is *Tlaxcala* said?", ["«tlahs-KAH-lah»", "«tah-lahs-KAH-lah»"], 0, "*tl* together, with no extra vowel.", {
      wrong: { 1: { feedback: "Don't add a vowel between t and l: «tlahs-KAH-lah».", tag: "tl-separada" } },
    }),
    {
      id: "U02.L10.a07",
      kind: "type",
      step: 6,
      activityType: "TS",
      concept: "F18",
      direction: "productiva",
      skill: "Es",
      prompt: "A bus sign lists three destinations. *Escribe* the one whose x sounds like «s».",
      scene: { kind: "sign", style: "street", lines: ["México · Oaxaca · Xochimilco"], caption: "The destinations above the ticket window at a bus station." },
      answers: ["Xochimilco"],
      wrong: [
        { answer: "México", feedback: "In *México*, x sounds like Spanish j.", tag: "x-mexico" },
        { answer: "Oaxaca", feedback: "In *Oaxaca*, x sounds like Spanish j: «wah-HAH-kah».", tag: "x-mexico" },
      ],
      placeholder: "the place",
      explanation: "*Xochimilco*: «soh-chee-MEEL-koh».",
    },
    meaning("U02.L10.a08", "tlapalería", CARD.tlapaleria, ["hardware store", "a hardware store", "hardware shop", "paint store", "hardware and paint store"], "A *tlapalería* is a small hardware and paint store. It's a Mexican word."),
    aloud("U02.L10.a10", "F18", "Read the Mexican names out loud: *x* as «h» in *México*, «ks» in *taxi*, «s» in *Xochimilco*; *tl* together.", "México, taxi, Xochimilco, Tlaxcala", ["stress"], "*MÉ-xi-co* («MEH-hee-koh»), *TA-xi* («TAHK-see»), *Xo-chi-MIL-co* («soh-chee-MEEL-koh»), *Tlax-CA-la* («tlahs-KAH-lah»).", { guide: "MEH-hee-koh · TAHK-see · soh-chee-MEEL-koh · tlahs-KAH-lah" }),
    {
      id: "U02.L10.a09",
      kind: "wrapup",
      step: 7,
      learned: ["*x* is usually «ks» (*taxi*), but sounds like j in *México*, *Oaxaca*, and «s» in *Xochimilco*.", "*tl* is said together: *Tlaxcala*."],
      comesBack: ["Place names come back in Unit 5. Next: a short check of the whole unit, after at least a day."],
    },
  ],
};

const L11: Lesson = {
  id: "U02.L11",
  slug: "u02-l11",
  title: "Comprobación de la Unidad 2",
  profile: "CP",
  minutes: "8–10",
  objective: "Show, without help, that you can link Spanish sounds and spellings in words you haven't seen.",
  version: "1",
  after: ["U02.L10"],
  spacedDays: 1,
  activities: [
    {
      id: "U02.L11.a01",
      kind: "explain",
      step: 1,
      title: "A short check",
      concepts: [],
      blocks: [
        { kind: "text", text: "No new material and no hints. Most of the words are new to you: the point is to use the patterns, not memory." },
        {
          kind: "note",
          text: "This check is one piece of evidence. It doesn't decide anything on its own, and there's no pass or fail: whatever needs more practice comes back in review.",
        },
      ],
    },
    fromGuide("U02.L11.a02", "PEH-kah", "peca", "F07", "Before *a*, the k sound is *c*: *peca* (freckle).", {
      wrong: [{ answer: "pequa", feedback: "*qu* is only before e and i. Before *a*, write *c*.", tag: "qu-c" }],
    }),
    fromGuide("U02.L11.a03", "KEH-dah", "queda", "F07", "Before *e*, the k sound is *qu*: *queda* (it remains).", {
      wrong: [{ answer: "ceda", feedback: "*ce* sounds «seh». For the k sound before e, write *qu*.", tag: "qu-c" }],
    }),
    fromGuide("U02.L11.a04", "MEE-gah", "miga", "F01", "«ee» is *i*, and plain *g* before *a*: *miga* (crumb).", {
      wrong: [{ answer: "mega", feedback: "«ee» is *i*: *miga*.", tag: "vocal-e-i" }],
    }),
    fromGuide("U02.L11.a05", "GEE-sah", "guisa", "F11", "To keep the g sound before *i*, write *gu*: *guisa* (stews, cooks).", {
      wrong: [{ answer: "gisa", feedback: "*gi* sounds «hee». For the g of *gato* before i, write *gui*.", tag: "gu-g" }],
    }),
    fromGuide("U02.L11.a06", "TOH-rreh", "torre", "F12", "A trill between vowels: *rr*. *torre* (tower).", {
      wrong: [{ answer: "tore", feedback: "One *r* between vowels is a single tap. The trill needs *rr*.", tag: "r-rr" }],
    }),
    fromGuide("U02.L11.a07", "RREE-sah", "risa", "F12", "At the start of a word, one *r* is already trilled: *risa* (laughter).", {
      wrong: [{ answer: "rrisa", feedback: "A word never starts with *rr*.", tag: "r-rr" }],
    }),
    fromGuide("U02.L11.a08", "TOH-nyoh", "Toño", "F16", "«ny» is *ñ*: *Toño*, the usual nickname for Antonio.", {
      prompt: "Someone introduces themselves: «TOH-nyoh». *Escribe* the name.",
      wrong: [{ answer: "Tono", feedback: "«ny» needs *ñ*: *Toño*.", tag: "ñ-omitida" }],
    }),
    soundIn("U02.L11.a09", "gira", "g", ["h", "j"], "F13", "*g* before *i* sounds like Spanish j: *gira* «HEE-rah» (tour).", {
      wrong: [{ answer: "g", feedback: "Before *e* and *i*, *g* sounds like a strong «h».", tag: "g-j" }],
    }),
    soundIn("U02.L11.a10", "cifra", "c", ["s"], "F17", "*c* before *i* sounds «s»: *cifra* «SEE-frah» (figure, number).", {
      wrong: [{ answer: "k", feedback: "*c* sounds «k» only before a, o, u.", tag: "c-s" }],
    }),
    soundIn("U02.L11.a11", "hilo", "h", ["none", "silent", "no sound", "nothing", "-", "0"], "F14", "The *h* is silent: *hilo* «EE-loh» (thread).", {
      prompt: "How does the *h* sound in this word? *Escribe* the sound, or *silent*.",
      wrong: [{ answer: "h", feedback: "Spanish *h* is silent: «EE-loh».", tag: "h-pronunciada" }],
    }),
    soundIn("U02.L11.a12", "Oaxaca", "x", ["h", "j"], "F18", "In *Oaxaca*, x sounds like Spanish j: «wah-HAH-kah».", {
      wrong: [{ answer: "ks", feedback: "In *Oaxaca*, x sounds like Spanish j.", tag: "x-mexico" }],
    }),
    {
      id: "U02.L11.a13",
      kind: "type",
      step: 6,
      activityType: "TS",
      concept: "F45",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the two letters that make the same sound at the start of these names, separated by a comma.",
      cue: "Bruno · Valeria",
      answers: ["b, v", "v, b", "b y v", "v y b"],
      placeholder: "letter, letter",
      explanation: "*b* and *v*: two letters, one sound.",
    },
    {
      id: "U02.L11.a14",
      kind: "wrapup",
      step: 7,
      learned: ["You've finished Unit 2: the vowels, the consonant sounds, and which spellings you can work out from the sound."],
      comesBack: [
        "Anything that needs more practice comes back in review on later days.",
        "The listening practice for these sounds arrives with recorded Mexican voices.",
      ],
    },
  ],
};

export const UNIT_02: Unit = {
  id: "U02",
  slug: "u02",
  number: 2,
  level: "pre-a1",
  course: "PA.1 · Letras y sonidos",
  title: "Vocales y sonidos de las consonantes",
  english: "Vowels and the sounds of the consonants",
  purpose:
    "The sound each letter makes in Mexican Spanish, the patterns that decide it (c/qu, g/gu, r/rr), and which spellings you can work out from the sound and which you learn word by word.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10, L11],
};
