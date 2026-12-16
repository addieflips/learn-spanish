// Unit 4 — Sílabas, acentuación y tildes (Course PA.1, Pre-A1).
// Source: docs/SOBREMESA_CURRICULO_MAESTRO_A1.md §2, Unidad 4 (U04.L01–L10).
//
// Server-only content: imported by src/server/lessons.server.ts and tests,
// never by a page. Activity ids are permanent: add new ids, never rename.
//
// Audio: as in Unit 2, words the curriculum dictates are shown with the
// pronunciation guide (capitals mark the strong syllable) and the learner
// writes the spelling, accent mark included. That is recorded as TS, never as
// DI. Clapping syllables and hearing the strong one are covered in writing:
// dividing written words and marking the strong syllable in capitals.
import { beforeAccents } from "../answers";
import { aloud, bank, check, fromGuide, meaning, split } from "../build";
import type { ChoiceActivity, Lesson, TypeActivity, Unit } from "../types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const UNIT_04_CONTENT_KEY = "sobremesa-lesson-content-u04";

const CARD = {
  lapiz: "basico-escuela-lapiz",
  pan: "comida-pan",
  arbol: "naturaleza-arbol",
  sol: "tiempo-sol",
  tortilla: "basico-comida-tortilla",
  libro: "basico-escuela-libro",
  noche: "basico-tiempo-y-calendario-noche",
  leche: "mercado-leche",
  mango: "mercado-mango",
  ciudad: "basico-lugares-ciudad",
  aire: "basico-naturaleza-y-clima-aire",
  bueno: "descripciones-bueno",
  auto: "v-auto",
  gracias: "saludos-gracias",
  agua: "comida-agua",
  maiz: "basico-comida-maiz",
  pais: "basico-lugares-pais",
  rio: "naturaleza-rio",
  teatro: "v-teatro",
  dia: "tiempo-dia",
  telefono: "basico-la-casa-telefono",
  reloj: "basico-tiempo-y-calendario-reloj",
  sabado: "basico-tiempo-y-calendario-sabado",
  platano: "mercado-platano",
  cafe: "comida-cafe",
  animal: "basico-animales-animal",
  hospital: "ciudad-hospital",
  doctor: "basico-salud-doctor",
  facil: "basico-adjetivos-1-facil",
  azucar: "basico-comida-azucar",
  jamon: "basico-comida-jamon",
  camion: "viaje-camion",
  te: "basico-comida-te",
  mi: "basico-pronombres-mi-2",
  tu: "basico-pronombres-tu",
  paraMi: "medio-opiniones-para-mi",
  si: "palabras-si",
  el: "preguntas-el-ella",
  tuYou: "preguntas-tu",
  teClitic: "basico-pronombres-te",
  donde: "preguntas-donde",
} as const;

export const UNIT_04_CARDS: readonly string[] = Object.values(CARD);

// ---------------------------------------------------------------------------
// Builders

/** Ways of writing a division: ca-sa, ca sa, ca·sa. */
function divisions(division: string): string[] {
  const parts = division.split("-");
  return [parts.join("-"), parts.join(" "), parts.join("·"), parts.join(" - ")];
}

/** Divide a written word into syllables (TS, F20 or F21). */
function divide(id: string, word: string, division: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: "F20",
    direction: "productiva",
    skill: "Es",
    prompt: "*Escribe* the word divided into syllables, with hyphens.",
    cue: word,
    answers: divisions(division),
    placeholder: "sí-la-bas",
    explanation,
    ...extra,
  };
}

const NUMBERS: Record<number, string[]> = {
  1: ["1", "una", "uno", "one"],
  2: ["2", "dos", "two"],
  3: ["3", "tres", "three"],
  4: ["4", "cuatro", "four"],
  5: ["5", "cinco", "five"],
};

/** Count the syllables of a written word (TS, F20). */
function count(id: string, word: string, n: number, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: "F20",
    direction: "productiva",
    skill: "Es",
    prompt: "How many syllables does this word have? *Escribe* the number.",
    cue: word,
    answers: NUMBERS[n],
    placeholder: "a number",
    explanation,
    ...extra,
  };
}

/**
 * The word in syllables with the strong one in capitals: te-LÉ-fo-no. The
 * accent mark is not the objective here, so it may be left off the capital;
 * a capital first letter on a place name is fine too.
 */
function strong(id: string, word: string, marked: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  const plain = marked.normalize("NFD").replace(/[́]/g, "").normalize("NFC");
  const forms = new Set<string>();
  for (const m of [marked, plain]) {
    for (const d of divisions(m)) {
      forms.add(d);
      forms.add(d.charAt(0).toLocaleUpperCase("es") + d.slice(1));
    }
  }
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: "F22",
    direction: "productiva",
    skill: "Es",
    prompt: "*Escribe* the word in syllables, with the strong syllable in CAPITALS.",
    cue: word,
    answers: [...forms],
    caseSensitive: true,
    placeholder: "te-LÉ-fo-no",
    explanation,
    ...extra,
  };
}

const KIND_ANSWERS = {
  aguda: ["aguda", "last", "the last", "last syllable", "the last syllable"],
  llana: ["llana", "grave", "second-to-last", "second to last", "the second-to-last", "penultimate", "second-to-last syllable"],
  esdrújula: ["esdrújula", "esdrujula", "third-to-last", "third to last", "the third-to-last", "antepenultimate", "third-to-last syllable"],
} as const;

/** Aguda, llana or esdrújula (TS, F22). The plain position names are accepted too. */
function kind(id: string, word: string, answer: keyof typeof KIND_ANSWERS, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  const others = (Object.keys(KIND_ANSWERS) as (keyof typeof KIND_ANSWERS)[]).filter((k) => k !== answer);
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: "F22",
    direction: "productiva",
    skill: "Es",
    prompt: "Is it *aguda*, *llana* or *esdrújula*? *Escribe* one (or: last, second-to-last, third-to-last).",
    cue: word,
    answers: [...KIND_ANSWERS[answer]],
    wrong: others.map((k) => ({ answer: k, feedback: explanation, tag: "tonica" })),
    placeholder: "aguda, llana…",
    explanation,
    ...extra,
  };
}

/** Spell a word from its guide, deciding the accent mark (TS, F23 by default). */
function accentFromGuide(id: string, say: string, word: string, explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return fromGuide(id, say, word, "F23", explanation, extra);
}

function pick(id: string, concept: string, prompt: string, options: string[], answer: number, explanation: string, extra: Partial<ChoiceActivity> = {}): ChoiceActivity {
  return { id, kind: "choice", step: 3, activityType: "OM", concept, direction: "receptiva", skill: "Le", prompt, options, answer, explanation, ...extra };
}

/** Write a sentence with its punctuation (TS, F26): capitals and final signs count. */
function punctuate(id: string, prompt: string, cue: string | undefined, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: "F26",
    direction: "productiva",
    skill: "Es",
    prompt,
    ...(cue ? { cue } : {}),
    answers,
    caseSensitive: true,
    keepPunctuation: true,
    placeholder: "with ¿ ? ¡ !",
    explanation,
    ...extra,
  };
}

/** Accepted with and without the accent of qué/cómo (taught in Unit 11, F40). */
const withOrWithoutQue = (...forms: string[]) => [...new Set(forms.flatMap((f) => [f, f.replace(/qué/g, "que").replace(/Qué/g, "Que").replace(/cómo/g, "como").replace(/Cómo/g, "Como")]))];

// ---------------------------------------------------------------------------

const L01: Lesson = {
  id: "U04.L01",
  slug: "u04-l01",
  title: "¿Qué es una sílaba?",
  profile: "SL",
  minutes: "6–8",
  objective: "Count the syllables of a word, and say whether each syllable is open (ends in a vowel) or closed (ends in a consonant).",
  version: "1",
  after: ["U02.L04"],
  activities: [
    {
      id: "U04.L01.a01",
      kind: "explain",
      step: 1,
      title: "One beat, one vowel",
      concepts: ["F20", "F46", CARD.sol, CARD.pan, CARD.arbol, CARD.lapiz],
      blocks: [
        {
          kind: "text",
          text: "A *sílaba* (syllable) is one beat of speech, built around a vowel. Every Spanish syllable has a vowel at its heart, so you can count syllables by counting the vowel beats.",
        },
        {
          kind: "examples",
          items: [
            { es: "sol · pan · tres", en: "1 syllable: sun · bread · three" },
            { es: "ca-sa · ár-bol · lá-piz", en: "2: house · tree · pencil" },
            { es: "to-ma-te · a-mi-go · Mé-xi-co", en: "3" },
            { es: "cho-co-la-te", en: "4" },
          ],
        },
        {
          kind: "text",
          text: "A syllable that ends in a vowel is *abierta* (open): *ca*, *sa*. One that ends in a consonant is *cerrada* (closed): *sol*, *ár* in *ár-bol*. Spanish loves open syllables: most end in a vowel.",
        },
        {
          kind: "note",
          text: "Count beats, not letters. The final *e* is always said: *tomate* has three syllables, *to-ma-te*. *ch*, *ll* and *rr* are one sound, so they don't close a syllable. Two vowels together are sometimes one beat (*bue-no*): that's Lesson 3.",
        },
      ],
    },
    check("U04.L01.a02", "F20", "How many syllables does *tomate* have?", ["2", "3"], 1, "*to-ma-te*: the final *e* is a beat of its own.", {
      wrong: { 0: { feedback: "In Spanish the final *e* is always said: *to-ma-te*, three beats.", tag: "e-final" } },
    }),
    pick("U04.L01.a03", "F46", "*sol* is one syllable. Is it open or closed?", ["open", "closed"], 1, "It ends in a consonant, *l*: closed."),
    split("U04.L01.a13", "F20", "Tap between the letters to split *ventana* (window) into syllables. One beat, one vowel.", "ventana", "*ven-ta-na*: three vowels, three beats."),
    bank("U04.L01.a14", "F46", "*lápiz* has two syllables, *lá* and *piz*. Which one is closed (ends in a consonant)?", ["lá", "piz"], 1, "*piz* ends in *z*, a consonant, so it is closed; *lá* ends in a vowel, so it is open."),
    count("U04.L01.a04", "chocolate", 4, "*cho-co-la-te*: four vowels, four beats."),
    count("U04.L01.a05", "pan", 1, "*pan*: one vowel, one beat."),
    count("U04.L01.a06", "zapato", 3, "*za-pa-to*: three."),
    count("U04.L01.a07", "calle", 2, "*ca-lle*: *ll* is one sound, so two beats.", {
      wrong: [{ answer: "3", feedback: "*ll* is one sound: *ca-lle*, two beats.", tag: "silaba-digrafo" }],
    }),
    {
      id: "U04.L01.a08",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F46",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the closed syllable of this word.",
      cue: "lá-piz",
      answers: ["piz"],
      wrong: [{ answer: "lá", feedback: "*lá* ends in a vowel: open. *piz* ends in *z*: closed.", tag: "abierta-cerrada" }],
      placeholder: "one syllable",
      explanation: "*piz* ends in a consonant, so it's closed; *lá* is open.",
    },
    {
      id: "U04.L01.a09",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F46",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the open syllable of this word.",
      cue: "mo-tor",
      answers: ["mo"],
      placeholder: "one syllable",
      explanation: "*mo* ends in a vowel: open. *tor* is closed.",
    },
    divide("U04.L01.a10", "Miranda", "Mi-ran-da", "*Mi-ran-da*: three beats.", {
      step: 6,
      prompt: "Miranda says her name and hears *¿Mande?*. She repeats it slowly, beat by beat. *Escribe* it the way she says it, with hyphens.",
      answers: [...divisions("Mi-ran-da"), ...divisions("mi-ran-da")],
    }),
    meaning("U04.L01.a11", "árbol", CARD.arbol, ["tree", "a tree", "the tree"], "*árbol* (*ár-bol*) is tree."),
    aloud("U04.L01.a15", "F20", "Read each word out loud, clapping once for each syllable.", "ventana, sol, tomate, lápiz", ["stress"], "*ven-TA-na* (3), *SOL* (1), *to-MA-te* (3), *LÁ-piz* (2): one clap, one vowel."),
    {
      id: "U04.L01.a12",
      kind: "wrapup",
      step: 7,
      learned: ["A syllable is one beat around a vowel: count the beats, not the letters.", "Open syllables end in a vowel (*ca*); closed ones in a consonant (*sol*)."],
      comesBack: ["Next lesson: where to divide a word into syllables."],
    },
  ],
};

const L02: Lesson = {
  id: "U04.L02",
  slug: "u04-l02",
  title: "Dividir palabras en sílabas",
  profile: "SL",
  minutes: "7–9",
  objective: "Divide new words into syllables in writing, with the basic rules.",
  version: "1",
  after: ["U04.L01"],
  activities: [
    {
      id: "U04.L02.a01",
      kind: "explain",
      step: 1,
      title: "Rules 1 and 2: one consonant, two consonants",
      concepts: ["F20", CARD.mango, CARD.tortilla],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "ca-sa · to-ma-te · ca-mi-no", en: "1 · one consonant between two vowels goes with the next vowel" },
            { es: "man-go · al-to · tor-ti-lla", en: "2 · two consonants between vowels split, one on each side" },
          ],
        },
        { kind: "note", text: "English often divides the other way (*lem-on*). In Spanish, a lone consonant always starts the next syllable: *ca-sa*, never *cas-a*." },
      ],
    },
    check("U04.L02.a02", "F20", "Which division is right?", ["cas-a", "ca-sa"], 1, "One consonant between vowels goes with the next vowel: *ca-sa*.", {
      wrong: { 0: { feedback: "A lone consonant starts the next syllable: *ca-sa*.", tag: "silaba-consonante" } },
    }),
    {
      id: "U04.L02.a03",
      kind: "explain",
      step: 1,
      title: "Rules 3 and 4: pairs that stay together",
      concepts: ["F20", CARD.libro, CARD.leche, CARD.noche],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "li-bro · o-tro · pa-dre · ha-bla", en: "3 · a consonant + l or r (pl bl cl gl fl pr br tr dr cr gr fr) stays together and starts the syllable" },
            { es: "hom-bre · en-tre", en: "three consonants: the pair stays together, the first one goes back" },
            { es: "le-che · ca-lle · pe-rro · que-so · gui-ta-rra", en: "4 · ch, ll, rr, qu, gu are one sound: never split" },
          ],
        },
        {
          kind: "note",
          text: "In Mexico, *tl* is said in one syllable: *Tlax-ca-la*, *a-tlas*. In much of Spain it splits (*at-las*). Both divisions are accepted.",
        },
      ],
    },
    check("U04.L02.a04", "F20", "Which division is right?", ["per-ro", "pe-rro"], 1, "*rr* is one sound and never splits: *pe-rro*.", {
      wrong: { 0: { feedback: "*rr* is one sound: it stays together. *pe-rro*.", tag: "silaba-digrafo" } },
    }),
    split("U04.L02.a14", "F20", "Split *camisa* (shirt) into syllables. One consonant between vowels goes with the next vowel.", "camisa", "*ca-mi-sa*: each single consonant starts a new syllable."),
    divide("U04.L02.a05", "camino", "ca-mi-no", "*ca-mi-no*: each consonant starts the next syllable.", {
      wrong: [{ answer: "cam-in-o", feedback: "A lone consonant goes with the next vowel: *ca-mi-no*.", tag: "silaba-consonante" }],
    }),
    divide("U04.L02.a06", "cabra", "ca-bra", "*br* stays together: *ca-bra* (goat).", {
      wrong: [{ answer: "cab-ra", feedback: "*b + r* is a pair that stays together: *ca-bra*.", tag: "silaba-grupo" }],
    }),
    divide("U04.L02.a07", "muchacho", "mu-cha-cho", "*ch* never splits: *mu-cha-cho*.", {
      wrong: [{ answer: "muc-hac-ho", feedback: "*ch* is one sound and stays together: *mu-cha-cho*.", tag: "silaba-digrafo" }],
    }),
    divide("U04.L02.a08", "tobrelo", "to-bre-lo", "*br* stays together: *to-bre-lo*. (It isn't a real word: the rules work on any word.)", {
      step: 6,
      wrong: [{ answer: "tob-re-lo", feedback: "*b + r* stays together: *to-bre-lo*.", tag: "silaba-grupo" }],
    }),
    divide("U04.L02.a09", "calmoche", "cal-mo-che", "*l-m* split; *ch* stays: *cal-mo-che*. (Not a real word.)", { step: 6 }),
    divide("U04.L02.a10", "pirrata", "pi-rra-ta", "*rr* stays together: *pi-rra-ta*. (Not a real word.)", {
      step: 6,
      wrong: [{ answer: "pir-ra-ta", feedback: "*rr* is one sound: *pi-rra-ta*.", tag: "silaba-digrafo" }],
    }),
    divide("U04.L02.a11", "quesadillas", "que-sa-di-llas", "*que-sa-di-llas*: *qu* and *ll* stay together.", {
      step: 6,
      prompt: "The menu board at a *fonda* is narrow. Where can *quesadillas* be split? *Escribe* it divided into syllables.",
      scene: { kind: "sign", style: "menu", lines: ["Chilaquiles", "Quesadillas", "Gorditas"], caption: "The chalkboard menu at a small family restaurant, a *fonda*." },
    }),
    meaning("U04.L02.a12", "leche", CARD.leche, ["milk", "the milk"], "*leche* (*le-che*) is milk."),
    {
      id: "U04.L02.a13",
      kind: "wrapup",
      step: 7,
      learned: ["One consonant goes with the next vowel (*ca-sa*); two split (*man-go*).", "Consonant + l/r stays together (*li-bro*); *ch, ll, rr, qu, gu* never split."],
      comesBack: ["Next lesson: two vowels in one beat, the diphthongs."],
    },
  ],
};

const L03: Lesson = {
  id: "U04.L03",
  slug: "u04-l03",
  title: "Vocales que se juntan: diptongos",
  profile: "SL",
  minutes: "7–9",
  objective: "Recognise when two vowels together make one syllable, and count and divide those words correctly.",
  version: "1",
  after: ["U04.L02"],
  activities: [
    {
      id: "U04.L03.a01",
      kind: "explain",
      step: 1,
      title: "Open and closed vowels",
      concepts: ["F21", CARD.bueno, CARD.aire, CARD.ciudad, CARD.auto, CARD.agua],
      blocks: [
        {
          kind: "text",
          text: "Spanish vowels come in two groups: open *a, e, o* and closed *i, u*. A closed vowel next to an open one, or two different closed vowels, are normally said in one beat. That's a *diptongo* (a vowel blend).",
        },
        {
          kind: "examples",
          items: [
            { es: "bue-no · ai-re · a-gua", en: "good · air · water" },
            { es: "ciu-dad · cui-da-do", en: "city · careful: two closed vowels" },
            { es: "hoy · muy · Mon-te-rrey", en: "a final y works like i" },
          ],
        },
        {
          kind: "note",
          text: "The full list, to look up rather than memorise: ai ei oi au eu ou ia ie io ua ue uo iu ui.",
        },
      ],
    },
    check("U04.L03.a02", "F21", "How many syllables does *bueno* have?", ["2: bue-no", "3: bu-e-no"], 0, "*ue* is a diphthong: one beat.", {
      wrong: { 1: { feedback: "*u* (closed) + *e* (open) is one beat: *bue-no*.", tag: "diptongo-hiato" } },
    }),
    {
      id: "U04.L03.a03",
      kind: "explain",
      step: 1,
      title: "The silent u doesn't count",
      concepts: ["F21", CARD.gracias],
      blocks: [
        {
          kind: "text",
          text: "In *que, qui, gue, gui* the *u* is silent, so it isn't a vowel at all: *quie-ro* has the diphthong *ie*; *gui-ta-rra* has none.",
        },
        {
          kind: "examples",
          items: [
            { es: "quie-ro · gra-cias · Lau-ra", en: "one beat each: ie, ia, au" },
            { es: "Pue-bla · Gua-da-la-ja-ra · Chi-hua-hua", en: "cities: ue, ua, ua" },
          ],
        },
        { kind: "note", text: "In writing, *Luis* is one syllable, even though some people say it in two. *Paraguay* and *Uruguay* end in three vowels in one beat (a triphthong): just notice it." },
      ],
    },
    bank("U04.L03.a14", "F21", "Clap it out: which word has two vowels in one beat (a diphthong)?", ["fe-o", "bue-no", "ca-er"], 1, "In *bue-no*, *u* is a closed vowel, so *ue* is said in one beat. *e-o* and *a-e* are two open vowels: two beats.", { wrong: { 0: { feedback: "*e* and *o* are both open vowels, so they split: *fe-o*.", tag: "diptongo-hiato" }, 2: { feedback: "*a* and *e* are both open vowels, so they split: *ca-er*.", tag: "diptongo-hiato" } } }),
    count("U04.L03.a04", "guitarra", 3, "*gui-ta-rra*: the *u* is silent, so *gui* is one simple syllable.", {
      concept: "F21",
      wrong: [{ answer: "4", feedback: "The *u* in *gui* is silent, not a vowel: *gui-ta-rra*.", tag: "diptongo-u-muda" }],
    }),
    divide("U04.L03.a05", "nuevo", "nue-vo", "*ue* is one beat: *nue-vo* (new).", {
      concept: "F21",
      wrong: [{ answer: "nu-e-vo", feedback: "*u + e* is a diphthong: *nue-vo*.", tag: "diptongo-hiato" }],
    }),
    divide("U04.L03.a06", "siete", "sie-te", "*ie* is one beat: *sie-te* (seven).", {
      concept: "F21",
      wrong: [{ answer: "si-e-te", feedback: "*i + e* is a diphthong: *sie-te*.", tag: "diptongo-hiato" }],
    }),
    divide("U04.L03.a07", "baile", "bai-le", "*ai* is one beat: *bai-le* (dance).", { concept: "F21" }),
    divide("U04.L03.a08", "antiguo", "an-ti-guo", "*n-t* split, and *uo* is one beat: *an-ti-guo* (old).", { concept: "F21", step: 6 }),
    fromGuide("U04.L03.a09", "KWAH-troh", "cuatro", "F21", "«kwah» is *cua*: c before a, and the diphthong *ua*. *cuatro* (four).", {
      wrong: [{ answer: "quatro", feedback: "*qu* is only before e and i. «kwah» is *cua*.", tag: "qu-c" }],
    }),
    fromGuide("U04.L03.a10", "PWEHR-tah", "puerta", "F21", "«pwehr» is *puer*: *puerta* (door).", {
      wrong: [{ answer: "pwerta", feedback: "Spanish writes the «w» glide with *u*: *puerta*.", tag: "diptongo-escritura" }],
    }),
    fromGuide("U04.L03.a11", "KLOW-dyah", "Claudia", "F21", "«klow» is *Clau*, «dyah» is *dia*: *Clau-dia*, two beats.", {
      step: 6,
      prompt: "A teacher calls the register. *Escribe* the student's name.",
    }),
    meaning("U04.L03.a12", "ciudad", CARD.ciudad, ["city", "the city", "a city", "town"], "*ciudad* (*ciu-dad*) is city."),
    {
      id: "U04.L03.a13",
      kind: "wrapup",
      step: 7,
      learned: ["A closed vowel (*i, u*) next to an open one (*a, e, o*) makes one beat: *bue-no*, *ciu-dad*.", "The silent *u* of *que, gui* doesn't count."],
      comesBack: ["Next lesson: vowels side by side that split, and the accent that shows it."],
    },
  ],
};

const L04: Lesson = {
  id: "U04.L04",
  slug: "u04-l04",
  title: "Vocales que se separan: hiatos",
  profile: "SL",
  minutes: "7–9",
  objective: "Recognise when two vowels side by side belong to different syllables, including a strong i or u, which takes an accent mark.",
  version: "1",
  after: ["U04.L03"],
  activities: [
    {
      id: "U04.L04.a01",
      kind: "explain",
      step: 1,
      title: "Two vowels, two beats",
      concepts: ["F21", CARD.dia, CARD.pais, CARD.rio, CARD.maiz, CARD.teatro],
      blocks: [
        { kind: "text", text: "Sometimes two vowels side by side belong to different syllables. That's a *hiato* (vowels that split). It happens in two cases:" },
        {
          kind: "examples",
          items: [
            { es: "ma-re-o · te-a-tro · po-e-ta · le-er", en: "1 · two open vowels, or the same vowel twice" },
            { es: "dí-a · pa-ís · rí-o · ma-íz · Ra-úl", en: "2 · a strong i or u next to a, e, o: it always has an accent mark" },
          ],
        },
        {
          kind: "text",
          text: "In case 2 the accent mark is how you *see* that the *i* or *u* stands alone. Compare *Ma-rio* (2 syllables) with *ma-re-o* (3), and *seis* (1) with *pa-ís* (2).",
        },
        { kind: "note", text: "In fast speech some open-vowel pairs can sound almost joined (*teatro*). Counting and spelling still follow the rule. *León*, the city in Guanajuato, is *Le-ón*." },
      ],
    },
    check("U04.L04.a02", "F21", "How many syllables: *Mario* and *mareo*?", ["Ma-rio 2, ma-re-o 3", "both 3", "both 2"], 0, "*io* is a diphthong (one beat); *e-o* are two open vowels (two beats).", {
      wrong: {
        1: { feedback: "*i* (closed) + *o* (open), with no accent mark, is one beat: *Ma-rio*.", tag: "diptongo-hiato" },
        2: { feedback: "*e* and *o* are both open: they split. *ma-re-o*.", tag: "diptongo-hiato" },
      },
    }),
    check("U04.L04.a03", "F23", "Why does *día* have an accent mark?", ["the i is strong and stands alone next to a", "every word with i has one"], 0, "A strong *i* or *u* next to *a, e, o* always takes the mark: *dí-a*.", {
      wrong: { 1: { feedback: "*cien*, *bien*, *diez* have no mark. It's the strong *i* standing alone that needs it.", tag: "tilde-hiato" } },
    }),
    pick("U04.L04.a04", "F21", "*país*: do the vowels go together or separate?", ["together: one beat", "separate: pa-ís"], 1, "The accent mark on *í* tells you it stands alone: *pa-ís*.", {
      wrong: { 0: { feedback: "The mark on *í* means the *i* is its own beat: *pa-ís*.", tag: "diptongo-hiato" } },
    }),
    bank("U04.L04.a15", "F21", "*poeta* (poet): which split is right?", ["poe-ta", "po-e-ta", "p-oe-ta"], 1, "*o* and *e* are both open vowels, so they go in different syllables: *po-e-ta*.", { wrong: { 0: { feedback: "Two open vowels never share a beat: *o* and *e* split.", tag: "diptongo-hiato" } } }),
    divide("U04.L04.a05", "León", "Le-ón", "Two open vowels split: *Le-ón*.", {
      concept: "F21",
      answers: [...divisions("Le-ón"), ...divisions("le-ón")],
      wrong: [{ answer: "León", feedback: "*e* and *o* are both open: they split. *Le-ón*.", tag: "diptongo-hiato" }],
    }),
    divide("U04.L04.a06", "poeta", "po-e-ta", "Two open vowels split: *po-e-ta* (poet).", {
      concept: "F21",
      wrong: [{ answer: "poe-ta", feedback: "*o* and *e* are both open: they split. *po-e-ta*.", tag: "diptongo-hiato" }],
    }),
    divide("U04.L04.a07", "canoa", "ca-no-a", "Two open vowels split: *ca-no-a* (canoe).", { concept: "F21" }),
    divide("U04.L04.a08", "baúl", "ba-úl", "The strong *ú* stands alone: *ba-úl* (trunk).", {
      concept: "F21",
      step: 6,
      wrong: [{ answer: "baúl", feedback: "The mark on *ú* shows it's its own beat: *ba-úl*.", tag: "diptongo-hiato" }],
    }),
    accentFromGuide("U04.L04.a09", "TEE-oh", "tío", "The strong *i* next to *o* stands alone, so it takes the mark: *tío* (uncle).", {
      wrong: [{ answer: "tio", feedback: "«TEE-oh»: the strong *i* next to *o* always takes the mark: *tío*.", tag: "tilde-hiato" }],
    }),
    accentFromGuide("U04.L04.a10", "FREE-oh", "frío", "*frío* (cold): the strong *i* takes the mark.", {
      wrong: [{ answer: "frio", feedback: "The strong *i* next to *o* takes the mark: *frío*.", tag: "tilde-hiato" }],
    }),
    accentFromGuide("U04.L04.a11", "leh-EHR", "leer", "*leer* (to read): two *e*s, two beats, no mark needed.", {
      wrong: [{ answer: "léer", feedback: "Only a strong *i* or *u* in a hiatus needs a mark. *leer* has none.", tag: "tilde-monosilabo" }],
    }),
    accentFromGuide("U04.L04.a12", "mah-REE-ah", "María", "*Ma-rí-a*: the strong *i* next to *a* takes the mark.", {
      step: 6,
      prompt: "Someone phones a *fonda* to book a table. *Escribe* the name for the booking.",
      wrong: [{ answer: "Maria", feedback: "The strong *i* next to *a* takes the mark: *María*.", tag: "tilde-hiato" }],
    }),
    meaning("U04.L04.a13", "país", CARD.pais, ["country", "a country", "the country", "nation"], "*país* (*pa-ís*) is country."),
    {
      id: "U04.L04.a14",
      kind: "wrapup",
      step: 7,
      learned: ["Two open vowels split: *te-a-tro*.", "A strong *i* or *u* next to *a, e, o* splits and always takes a mark: *dí-a*, *pa-ís*."],
      comesBack: ["The hiatus mark comes back in Lesson 7. Next: the strong syllable, counted from the end."],
    },
  ],
};

const L05: Lesson = {
  id: "U04.L05",
  slug: "u04-l05",
  title: "Sílaba tónica y sílabas átonas",
  profile: "SL",
  minutes: "6–8",
  objective: "Find the strong syllable of a word and say where it is, counting from the end.",
  version: "1",
  after: ["U04.L04"],
  activities: [
    {
      id: "U04.L05.a01",
      kind: "explain",
      step: 1,
      title: "The strong syllable",
      concepts: ["F22", CARD.reloj, CARD.platano, CARD.sabado, CARD.telefono],
      blocks: [
        {
          kind: "text",
          text: "Every word of two or more syllables has one strong syllable, the *sílaba tónica*; the others are *átonas*. It's there with or without an accent mark: *casa* has one (*CA*), it just isn't marked.",
        },
        {
          kind: "text",
          text: "To find it, always count from the *end*. It's the last syllable, the second-to-last, or the third-to-last. Most Spanish words stress the second-to-last.",
        },
        {
          kind: "examples",
          items: [
            { es: "ca-FÉ · re-LOJ · ciu-DAD · Can-CÚN", en: "last" },
            { es: "CA-sa · ÁR-bol · LÁ-piz · PUE-bla", en: "second-to-last" },
            { es: "MÉ-xi-co · te-LÉ-fo-no · SÁ-ba-do · PLÁ-ta-no", en: "third-to-last" },
          ],
        },
        { kind: "note", text: "A diphthong is one syllable when you count: *ciu-DAD* is two syllables, stressed on the last." },
      ],
    },
    check("U04.L05.a02", "F22", "Does *casa* have a strong syllable?", ["yes: CA", "no, it has no accent mark"], 0, "Every word of two or more syllables has one; most aren't marked.", {
      wrong: { 1: { feedback: "The mark is only written sometimes. *casa* is *CA-sa*.", tag: "tonica" } },
    }),
    pick("U04.L05.a03", "F22", "*ciudad* is said «syoo-DAHD». Where is the strong syllable, counting from the end?", ["last", "second-to-last"], 0, "*ciu-DAD*: the diphthong counts as one syllable.", {
      wrong: { 1: { feedback: "*ciu* is one syllable: *ciu-DAD*, two syllables, stressed on the last.", tag: "tonica" } },
    }),
    bank("U04.L05.a13", "F22", "Say *plátano* (banana) slowly: *pla-ta-no*. Which syllable is strong?", ["ta", "no", "plá"], 2, "*PLÁ-ta-no*: the first syllable is strong, third from the end, and the mark shows it."),
    strong("U04.L05.a04", "teléfono", "te-LÉ-fo-no", "*te-LÉ-fo-no*: the mark shows the strong syllable."),
    strong("U04.L05.a05", "sábado", "SÁ-ba-do", "*SÁ-ba-do* (Saturday)."),
    strong("U04.L05.a06", "reloj", "re-LOJ", "*re-LOJ* (clock, watch): «reh-LOH»."),
    strong("U04.L05.a07", "Puebla", "PUE-bla", "*PUE-bla*: two syllables, *ue* is one beat."),
    {
      id: "U04.L05.a08",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F22",
      direction: "productiva",
      skill: "Es",
      prompt: "Counting from the end, where is the strong syllable? *Escribe* last, second-to-last or third-to-last.",
      cue: "Querétaro",
      answers: ["third-to-last", "third to last", "antepenultimate", "esdrújula"],
      wrong: [{ answer: "second-to-last", feedback: "Count from the end: ro (1), ta (2), *RÉ* (3). *Que-RÉ-ta-ro*.", tag: "tonica" }],
      placeholder: "last, second-to-last…",
      explanation: "*Que-RÉ-ta-ro*: the third-to-last.",
    },
    strong("U04.L05.a09", "Mérida", "MÉ-ri-da", "*MÉ-ri-da*.", {
      step: 6,
      prompt: "At the bus station you want a ticket to this city. So nobody says *¿Mande?*, *escribe* it in syllables with the strong one in CAPITALS.",
      scene: { kind: "sign", style: "street", lines: ["Mérida · Cancún · Querétaro"], caption: "The departures board at a bus terminal." },
    }),
    strong("U04.L05.a10", "Cancún", "Can-CÚN", "*Can-CÚN*.", { step: 6, prompt: "And this one: in syllables, with the strong one in CAPITALS." }),
    meaning("U04.L05.a11", "reloj", CARD.reloj, ["clock", "watch", "a clock", "a watch", "the clock", "clock, watch", "watch, clock"], "*reloj* is clock or watch."),
    aloud("U04.L05.a14", "F22", "Read them out loud, a little longer on the strong syllable.", "casa, ciudad, plátano", ["stress"], "*CA-sa* (second from the end), *ciu-DAD* (last), *PLÁ-ta-no* (third from the end)."),
    {
      id: "U04.L05.a12",
      kind: "wrapup",
      step: 7,
      learned: ["Every word has a strong syllable, marked or not.", "Count from the end: last, second-to-last or third-to-last."],
      comesBack: ["Next lesson: how the spelling tells you where the strong syllable is."],
    },
  ],
};

const L06: Lesson = {
  id: "U04.L06",
  slug: "u04-l06",
  title: "Leer el acento en la escritura",
  profile: "SL",
  minutes: "7–9",
  objective: "Classify words as aguda, llana or esdrújula, and predict the strong syllable of new words from their spelling alone.",
  version: "1",
  after: ["U04.L05"],
  activities: [
    {
      id: "U04.L06.a01",
      kind: "explain",
      step: 1,
      title: "Three names",
      concepts: ["F22"],
      blocks: [
        {
          kind: "examples",
          items: [
            { es: "aguda", en: "strong on the last syllable: ca-FÉ, re-LOJ" },
            { es: "llana (or grave)", en: "on the second-to-last: CA-sa, ÁR-bol. Most words" },
            { es: "esdrújula", en: "on the third-to-last: MÉ-xi-co, te-LÉ-fo-no" },
          ],
        },
        { kind: "note", text: "If the names don't stick, «last, second-to-last, third-to-last» works just as well. Words of one syllable aren't classified." },
      ],
    },
    {
      id: "U04.L06.a02",
      kind: "explain",
      step: 1,
      title: "The spelling tells you",
      concepts: ["F22", "F23", CARD.hospital, CARD.animal, CARD.doctor],
      blocks: [
        { kind: "text", text: "Spanish spelling tells you where the strong syllable is, in two steps:" },
        {
          kind: "examples",
          items: [
            { es: "1 · Mé-ri-da · Can-cún", en: "Is there an accent mark? Then that's the strong syllable." },
            { es: "2 · To-LU-ca · e-XA-men · LU-nes", en: "No mark, ends in a vowel, n or s: llana" },
            { es: "2 · Ve-ra-CRUZ · a-ni-MAL · co-MER", en: "No mark, ends in another consonant: aguda" },
          ],
        },
        {
          kind: "note",
          text: "A final *y* counts as a consonant here: *Mon-te-RREY*. Watch the cognates: *hospital*, *animal* and *doctor* look English, but they're *hos-pi-TAL*, *a-ni-MAL*, *doc-TOR*.",
        },
      ],
    },
    check("U04.L06.a03", "F22", "*Durango* has no accent mark and ends in a vowel. So it's…", ["Du-RAN-go (llana)", "DU-ran-go", "Du-ran-GO (aguda)"], 0, "No mark + vowel at the end → second-to-last: *Du-RAN-go*.", {
      wrong: {
        1: { feedback: "No mark and a final vowel means second-to-last: *Du-RAN-go*.", tag: "tonica" },
        2: { feedback: "A final vowel with no mark means second-to-last, not last.", tag: "tonica" },
      },
    }),
    bank("U04.L06.a14", "F22", "Follow the two steps for *Morelos*. Step 1: no accent mark. Step 2: it ends in *s*. So…", ["aguda: mo-re-LOS", "llana: mo-RE-los"], 1, "No mark and it ends in *n*, *s* or a vowel: second-to-last is strong. *mo-RE-los*.", { wrong: { 0: { feedback: "Only words ending in a consonant other than *n* or *s* are strong at the end without a mark.", tag: "tilde-llana" } } }),
    kind("U04.L06.a04", "Toluca", "llana", "No mark, ends in a vowel: *To-LU-ca*, llana."),
    kind("U04.L06.a05", "Veracruz", "aguda", "No mark, ends in *z*: *Ve-ra-CRUZ*, aguda."),
    kind("U04.L06.a06", "plátano", "esdrújula", "The mark is on the third-to-last: *PLÁ-ta-no*, esdrújula."),
    kind("U04.L06.a07", "hospital", "aguda", "No mark, ends in *l*: *hos-pi-TAL*, aguda (not like English HOS-pital)."),
    strong("U04.L06.a08", "tamores", "ta-MO-res", "No mark, ends in *s*: second-to-last, *ta-MO-res*. (Not a real word: the rule works on anything.)", { step: 6 }),
    strong("U04.L06.a09", "polmid", "pol-MID", "No mark, ends in *d*: last, *pol-MID*. (Not a real word.)", { step: 6 }),
    strong("U04.L06.a10", "Zacatecas", "Za-ca-TE-cas", "No mark, ends in *s*: second-to-last, *Za-ca-TE-cas*.", {
      step: 6,
      prompt: "A destination you haven't heard yet. Before the announcer says it, *escribe* it in syllables with the strong one in CAPITALS.",
    }),
    strong("U04.L06.a11", "Tepic", "Te-PIC", "No mark, ends in *c*: last, *Te-PIC*.", { step: 6, prompt: "And this one, in syllables with the strong one in CAPITALS." }),
    strong("U04.L06.a12", "Hermosillo", "Her-mo-SI-llo", "No mark, ends in a vowel: second-to-last, *Her-mo-SI-llo*. (*ll* stays together.)", { step: 6, prompt: "One more from the board, in syllables with the strong one in CAPITALS." }),
    aloud("U04.L06.a15", "F22", "Use the two steps, then read these place names out loud with the strong syllable in place.", "Durango, Morelos, Querétaro, Mazatlán", ["stress"], "*Du-RAN-go* and *Mo-RE-los* (llana: no mark, vowel or *s*), *Que-RÉ-ta-ro* (esdrújula), *Ma-zat-LÁN* (the mark)."),
    {
      id: "U04.L06.a13",
      kind: "wrapup",
      step: 7,
      learned: ["*aguda* = last, *llana* = second-to-last, *esdrújula* = third-to-last.", "Mark? That's it. No mark: vowel, n, s → llana; other consonant → aguda."],
      comesBack: ["Next lesson: turn the rule around to know when to *write* the accent mark."],
    },
  ],
};

const L07: Lesson = {
  id: "U04.L07",
  slug: "u04-l07",
  title: "Cuándo se escribe la tilde",
  profile: "SL",
  minutes: "8–10",
  objective: "Write the accent mark on new words with the general rules and the hiatus rule.",
  version: "1",
  after: ["U04.L04", "U04.L06"],
  activities: [
    {
      id: "U04.L07.a01",
      kind: "explain",
      step: 1,
      title: "The mark goes where the rule would guess wrong",
      concepts: ["F23", CARD.camion, CARD.jamon, CARD.facil, CARD.azucar],
      blocks: [
        { kind: "text", text: "The written accent, the *tilde*, appears exactly where last lesson's rule would guess wrong:" },
        {
          kind: "examples",
          items: [
            { es: "ca-fé · Can-cún · ca-mión", en: "agudas ending in a vowel, n or s: mark" },
            { es: "ár-bol · lá-piz · fá-cil · Ló-pez", en: "llanas ending in another consonant: mark" },
            { es: "Mé-xi-co · sá-ba-do", en: "esdrújulas: always a mark" },
            { es: "dí-a · pa-ís · Ra-úl", en: "the hiatus rule: always a mark" },
          ],
        },
        {
          kind: "text",
          text: "Words of one syllable normally have none: *fue, dio, vio, mes, pan, bien*. If the strong syllable has two vowels, the mark goes on the open one: *a-diós*, *tam-bién*, *can-ción*. It stays on capitals.",
        },
        { kind: "note", text: "In Mexico a *camión* is a bus. *casa*, *examen*, *comer*, *reloj* follow the rule, so no mark." },
      ],
    },
    check("U04.L07.a02", "F23", "Does *casa* need an accent mark?", ["no: CA-sa is what the rule guesses", "yes: every strong syllable has one"], 0, "The rule already gives *CA-sa*, so no mark.", {
      wrong: { 1: { feedback: "Only words that break the default rule get a mark. *CA-sa* follows it.", tag: "tilde-llana" } },
    }),
    {
      id: "U04.L07.a03",
      kind: "choice",
      step: 4,
      activityType: "GU",
      concept: "F23",
      direction: "productiva",
      skill: "Es",
      prompt: "«kah-MYOHN» (bus): which spelling?",
      options: ["camion", "camión", "cámion"],
      answer: 1,
      wrong: {
        0: { feedback: "Strong on the last syllable and ends in *n*: it needs a mark.", tag: "tilde-aguda" },
        2: { feedback: "The mark goes on the strong syllable, *-mión*, on the open vowel *o*.", tag: "tilde-aguda" },
      },
      explanation: "*ca-MIÓN*: aguda ending in *n*, so a mark on the *o*.",
    },
    accentFromGuide("U04.L07.a04", "lee-MOHN", "limón", "Aguda ending in *n*: *limón*.", {
      wrong: [{ answer: "limon", feedback: "Strong on the last syllable and ends in *n*: it needs a mark.", tag: "tilde-aguda" }],
    }),
    accentFromGuide("U04.L07.a05", "OO-teel", "útil", "Llana ending in *l*: *útil* (useful).", {
      wrong: [{ answer: "util", feedback: "Strong on the second-to-last and ends in *l*: it needs a mark.", tag: "tilde-llana" }],
    }),
    accentFromGuide("U04.L07.a06", "NOO-meh-roh", "número", "Esdrújula: always a mark. *número*.", {
      wrong: [{ answer: "numero", feedback: "Strong on the third-to-last: always a mark.", tag: "tilde-esdrujula" }],
    }),
    accentFromGuide("U04.L07.a07", "DEH-doh", "dedo", "Llana ending in a vowel: the rule already gives it, no mark. *dedo* (finger).", {
      wrong: [{ answer: "dédo", feedback: "*DE-do* is what the rule guesses: no mark.", tag: "tilde-llana" }],
    }),
    accentFromGuide("U04.L07.a08", "koh-MEHR", "comer", "Aguda ending in *r*: the rule gives it, no mark. *comer* (to eat).", {
      wrong: [{ answer: "comér", feedback: "Ends in *r* and strong on the last: that's the default, no mark.", tag: "tilde-aguda" }],
    }),
    accentFromGuide("U04.L07.a09", "PAH-hah-roh", "pájaro", "Esdrújula: always a mark. Before *a*, the «h» sound can only be *j*: *pájaro* (bird).", {
      step: 6,
      wrong: [{ answer: "pajaro", feedback: "Strong on the third-to-last: always a mark.", tag: "tilde-esdrujula" }],
    }),
    accentFromGuide("U04.L07.a10", "meh-NOO", "menú", "Aguda ending in a vowel: *menú*.", {
      step: 6,
      wrong: [{ answer: "menu", feedback: "Strong on the last syllable and ends in a vowel: it needs a mark.", tag: "tilde-aguda" }],
    }),
    {
      id: "U04.L07.a11",
      kind: "type",
      step: 6,
      activityType: "TS",
      concept: "F23",
      direction: "productiva",
      skill: "Es",
      prompt: "A shopping list was written without accent marks. *Escribe* it again with the marks it needs, keeping the commas.",
      cue: "azucar, jamon, cafe, pan, tortillas",
      answers: ["azúcar, jamón, café, pan, tortillas"],
      wrong: [{ answer: "azúcar, jamón, café, pán, tortillas", feedback: "*pan* has one syllable: no mark.", tag: "tilde-monosilabo" }],
      placeholder: "the list",
      explanation: "*a-ZÚ-car* (llana in *r*), *ja-MÓN* and *ca-FÉ* (agudas in *n* and a vowel); *pan* and *tor-TI-llas* follow the rule.",
    },
    accentFromGuide("U04.L07.a12", "LOH-pehs", "López", "*LÓ-pez*: llana ending in *z*, so a mark. The *z* doesn't come from the sound: you saw it in this lesson.", {
      step: 6,
      prompt: "You fill in a sign-up form. The surname is one from this lesson. *Escribe* it.",
      wrong: [{ answer: "Lopez", feedback: "Llana ending in *z*: it needs a mark. *López*.", tag: "tilde-llana" }],
    }),
    meaning("U04.L07.a13", "camión", CARD.camion, ["bus", "a bus", "the bus", "truck", "bus, truck"], "In Mexico, *camión* is above all a bus (it can also mean a truck)."),
    {
      id: "U04.L07.a14",
      kind: "wrapup",
      step: 7,
      learned: ["Agudas in a vowel, n, s; llanas in another consonant; all esdrújulas; and every strong *i* or *u* in a hiatus get a mark.", "One-syllable words normally don't."],
      comesBack: ["Every new word you write uses this. Next lesson: the short words that take a mark to tell them apart (*tú* and *tu*)."],
    },
  ],
};

/** A short reply in a café chat (EC, F24). */
const CAFE_REPLY = (() => {
  const base = ["Para mí, té", "Para mí, café", "Té, por favor", "Café, por favor", "Un té, por favor", "Un café, por favor", "Para mí, un té", "Para mí, un café"];
  const out: string[] = [];
  for (const b of base) for (const tail of ["", ". ¿Y tú?", ", ¿y tú?", ". Y tú?", " ¿Y tú?"]) out.push(b + tail);
  return out;
})();

const L08: Lesson = {
  id: "U04.L08",
  slug: "u04-l08",
  title: "La tilde que distingue palabras",
  profile: "SL",
  minutes: "6–8",
  objective: "Tell apart tú/tu, él/el, sí/si, mí/mi and té/te in writing.",
  version: "1",
  after: ["U04.L07"],
  activities: [
    {
      id: "U04.L08.a01",
      kind: "explain",
      step: 1,
      title: "Same sound, different word",
      concepts: ["F24", CARD.tuYou, CARD.tu, CARD.el, CARD.si, CARD.mi, CARD.paraMi, CARD.te],
      blocks: [
        {
          kind: "text",
          text: "One-syllable words normally have no mark. A few pairs are the exception: two different words, spelled and said the same, so the mark tells them apart.",
        },
        {
          kind: "examples",
          items: [
            { es: "tú · tu", en: "you · your: ¿Y tú? · tu nombre" },
            { es: "él · el", en: "he · the: Él es Luis. · el té" },
            { es: "sí · si", en: "yes · if" },
            { es: "mí · mi", en: "me (after para, a) · my: para mí · mi casa" },
            { es: "té · te", en: "tea · as in ¿Cómo te llamas?" },
          ],
        },
        {
          kind: "note",
          text: "This isn't like *papa / papá*: there the mark moves the strong syllable. Here the sound is the same and only the word changes. *ti* never has a mark: *para ti*.",
        },
      ],
    },
    check("U04.L08.a02", "F24", "Why does *¿Y tú?* have a mark, but *tu nombre* doesn't?", ["tú is «you», tu is «your»", "questions always take marks"], 0, "*tú* = you; *tu* = your. The mark tells the two words apart.", {
      wrong: { 1: { feedback: "It's about the word: *tú* (you) has a mark, *tu* (your) doesn't.", tag: "diacritica" } },
    }),
    pick("U04.L08.a03", "F24", "*Para ___, café.* (for me)", ["mi", "mí"], 1, "After *para*, «me» is *mí*: *para mí*.", {
      wrong: { 0: { feedback: "*mi* is «my». After *para*, it's *mí*.", tag: "diacritica" } },
    }),
    pick("U04.L08.a04", "F24", "*Un ___, por favor.* (a tea)", ["te", "té"], 1, "Tea is *té*.", {
      wrong: { 0: { feedback: "*te* is the little word in *¿Cómo te llamas?*. Tea is *té*.", tag: "diacritica" } },
    }),
    {
      id: "U04.L08.a05",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F24",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the missing word (you).",
      cue: "Me llamo Ana. ¿Y ___?",
      answers: ["tú"],
      wrong: [{ answer: "tu", feedback: "«you» is *tú*, with a mark. *tu* is «your».", tag: "diacritica" }],
      placeholder: "one word",
      explanation: "*¿Y tú?*: «you» takes the mark.",
    },
    {
      id: "U04.L08.a06",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F24",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the missing word (my).",
      cue: "Es ___ casa.",
      answers: ["mi"],
      wrong: [{ answer: "mí", feedback: "«my» is *mi*, no mark. *mí* is «me» after *para*.", tag: "diacritica" }],
      placeholder: "one word",
      explanation: "*mi casa*: «my» has no mark.",
    },
    {
      id: "U04.L08.a07",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F24",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the missing word (the).",
      cue: "___ té está frío.",
      answers: ["El"],
      caseSensitive: true,
      wrong: [
        { answer: "Él", feedback: "«the» is *el*, no mark. *él* is «he».", tag: "diacritica" },
        { answer: "el", feedback: "Right word; it starts the sentence, so a capital: *El*.", tag: "mayuscula" },
      ],
      placeholder: "one word",
      explanation: "*El té*: «the» has no mark (and a capital at the start).",
    },
    {
      id: "U04.L08.a08",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F24",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the missing word (your).",
      cue: "¿Cómo se escribe ___ nombre?",
      answers: ["tu"],
      wrong: [{ answer: "tú", feedback: "«your» is *tu*, no mark. *tú* is «you».", tag: "diacritica" }],
      placeholder: "one word",
      explanation: "*tu nombre*: «your» has no mark.",
    },
    {
      id: "U04.L08.a09",
      kind: "type",
      step: 6,
      activityType: "EC",
      concept: "F24",
      direction: "productiva",
      skill: "In",
      prompt: "Your friend asks in the café chat. *Escribe* your answer: say what you'd like (for you), and ask them back if you like.",
      scene: { kind: "dialogue", lines: [{ who: "Sofía", es: "¿Té o café?" }] },
      answers: CAFE_REPLY,
      wrong: [
        { answer: "Para mi, té", feedback: "After *para*, «me» is *mí*, with a mark.", tag: "diacritica" },
        { answer: "Para mí, te", feedback: "Tea is *té*, with a mark.", tag: "diacritica" },
      ],
      placeholder: "your reply",
      explanation: "For example: *Para mí, té. ¿Y tú?*",
    },
    meaning("U04.L08.a10", "té", CARD.te, ["tea", "a tea", "the tea"], "*té* is tea; *te* without a mark is a different word."),
    {
      id: "U04.L08.a11",
      kind: "wrapup",
      step: 7,
      learned: ["*tú* you / *tu* your; *él* he / *el* the; *sí* yes / *si* if; *mí* me / *mi* my; *té* tea / *te*."],
      comesBack: ["*tú, él, mí* come back as pronouns in Units 7 and 10. Next lesson: *¿…?* and *¡…!*"],
    },
  ],
};

const L09: Lesson = {
  id: "U04.L09",
  slug: "u04-l09",
  title: "¿Preguntas? ¡Exclamaciones!",
  profile: "SL",
  minutes: "6–8",
  objective: "Write questions and exclamations with opening and closing signs in the right place, and capitals where they belong.",
  version: "1",
  after: ["U04.L08"],
  activities: [
    {
      id: "U04.L09.a01",
      kind: "explain",
      step: 1,
      title: "Signs at both ends",
      concepts: ["F26", CARD.donde],
      blocks: [
        {
          kind: "text",
          text: "Spanish marks questions and exclamations at both ends: *¿…?* and *¡…!*. The opening sign goes where the question or exclamation starts, which isn't always the start of the sentence. It warns the reader early, so they use the right melody.",
        },
        {
          kind: "examples",
          items: [
            { es: "¿Mande? · ¡Hola! · ¡Buenos días!", en: "the whole sentence" },
            { es: "Hola, ¿qué tal?", en: "the question starts after the comma, with no capital" },
            { es: "Lupita, ¿dónde está el gato?", en: "Lupita, where's the cat?" },
          ],
        },
        {
          kind: "text",
          text: "A sentence starts with a capital, also after *¿* or *¡*: *¿Cómo te llamas?* After a comma, no capital. And no full stop after *?* or *!*.",
        },
        {
          kind: "note",
          text: "Notice that *qué, cómo, dónde* have a mark in questions: you'll learn why in Unit 11. In casual chats many people skip *¿* and *¡*. You'll see that, but write them: the norm asks for them.",
        },
      ],
    },
    check("U04.L09.a02", "F26", "Where does *¿* go?", ["Hola, ¿qué tal?", "¿Hola, qué tal?"], 0, "Where the question starts: after *Hola,*.", {
      wrong: { 1: { feedback: "*Hola* isn't part of the question. The sign goes where the question starts: *Hola, ¿qué tal?*", tag: "signo-apertura" } },
    }),
    check("U04.L09.a03", "F26", "Which is right?", ["¿Qué tal?.", "¿Qué tal?", "¿qué tal?"], 1, "*¿Qué tal?*: a capital after *¿* at the start, and no full stop after *?*.", {
      wrong: {
        0: { feedback: "No full stop after *?*: the sign ends the sentence.", tag: "signo-punto" },
        2: { feedback: "At the start of a sentence, a capital after *¿*.", tag: "mayuscula" },
      },
    }),
    bank("U04.L09.a12", "F26", "A friend's chat is missing its signs: *Dónde estás*. Which is right?", ["Dónde estás?", "¿Dónde estás?", "¿Dónde estás¿"], 1, "Spanish opens a question with *¿* and closes it with *?*.", { wrong: { 0: { feedback: "The opening *¿* is missing.", tag: "signo-apertura" }, 2: { feedback: "The question closes with *?*, not another *¿*.", tag: "signo-punto" } } }),
    punctuate("U04.L09.a04", "Write it as a question, with its signs.", "es agua", ["¿Es agua?"], "*¿Es agua?*: signs at both ends and a capital at the start."),
    punctuate("U04.L09.a05", "Write it as an exclamation, with its signs.", "buenas noches", ["¡Buenas noches!"], "*¡Buenas noches!*"),
    punctuate("U04.L09.a06", "Write it as a statement: capital and full stop.", "es jugo", ["Es jugo."], "*Es jugo.*: a statement ends with a full stop."),
    punctuate("U04.L09.a07", "Write it with its signs: a greeting, then a question.", "hola que tal", withOrWithoutQue("Hola, ¿qué tal?", "¡Hola! ¿Qué tal?"), "*Hola, ¿qué tal?* (or *¡Hola! ¿Qué tal?*)."),
    punctuate("U04.L09.a08", "Someone calls your name across the café. *Escribe* what you say, with its signs.", undefined, ["¿Mande?", "¿Sí?"], "*¿Mande?*", { step: 6 }),
    punctuate("U04.L09.a09", "You walk into a small shop at 9 in the morning. *Escribe* your greeting, with a capital and signs or a full stop.", undefined, ["¡Buenos días!", "Buenos días.", "Buenos días", "¡Hola, buenos días!", "Hola, buenos días.", "¡Buen día!", "Buen día."], "*¡Buenos días!* or *Buenos días.*", {
      step: 6,
    }),
    {
      ...punctuate(
        "U04.L09.a10",
        "A classmate writes to you. *Escribe* a reply: greet them and ask how it's going, with every sign and capital.",
        undefined,
        withOrWithoutQue("¡Hola! ¿Qué tal?", "Hola, ¿qué tal?", "¡Hola, Diego! ¿Qué tal?", "Hola, Diego, ¿qué tal?", "Hola, Diego. ¿Qué tal?", "Hola. ¿Qué tal?"),
        "For example: *¡Hola! ¿Qué tal?* or *Hola, ¿qué tal?*",
      ),
      step: 6,
      activityType: "EC",
      skill: "In",
      scene: { kind: "dialogue", lines: [{ who: "Diego", es: "¡Hola! 👋" }] },
    },
    {
      id: "U04.L09.a11",
      kind: "wrapup",
      step: 7,
      learned: ["*¿…?* and *¡…!* at both ends, opening where the question or exclamation starts.", "A capital after *¿* or *¡* at the start of a sentence; no full stop after *?* or *!*."],
      comesBack: ["You'll type these in Unit 5. Next: a short check of the whole unit, after at least a day."],
    },
  ],
};

const L10: Lesson = {
  id: "U04.L10",
  slug: "u04-l10",
  title: "Comprobación de la Unidad 4",
  profile: "CP",
  minutes: "8–10",
  objective: "Show, without help, what you can do with syllables, stress, accent marks and question signs, on words you haven't seen.",
  version: "1",
  after: ["U04.L09"],
  spacedDays: 1,
  activities: [
    {
      id: "U04.L10.a01",
      kind: "explain",
      step: 1,
      title: "A short check",
      concepts: [],
      blocks: [
        { kind: "text", text: "No new material and no hints. Most words are new, and some aren't real words: the point is to use the rules." },
        { kind: "note", text: "This check is one piece of evidence. There's no pass or fail: whatever needs more practice comes back in review." },
      ],
    },
    divide("U04.L10.a02", "montaña", "mon-ta-ña", "*mon-ta-ña*: *n-t* split, and *ñ* starts its syllable.", { wrong: [{ answer: "mont-a-ña", feedback: "One consonant goes with the next vowel.", tag: "silaba-consonante" }] }),
    divide("U04.L10.a03", "bluroz", "blu-roz", "*bl* stays together: *blu-roz*. (Not a real word.)", { wrong: [{ answer: "b-lu-roz", feedback: "*b + l* stays together.", tag: "silaba-grupo" }] }),
    divide("U04.L10.a04", "piaca", "pia-ca", "*ia* with no mark is a diphthong: *pia-ca*. (Not a real word.)", {
      concept: "F21",
      wrong: [{ answer: "pi-a-ca", feedback: "*i + a* with no mark is one beat: *pia-ca*.", tag: "diptongo-hiato" }],
    }),
    divide("U04.L10.a05", "oír", "o-ír", "The strong *í* stands alone: *o-ír* (to hear).", {
      concept: "F21",
      wrong: [{ answer: "oír", feedback: "The mark on *í* shows a hiatus: *o-ír*.", tag: "diptongo-hiato" }],
    }),
    strong("U04.L10.a06", "tamesto", "ta-MES-to", "No mark, ends in a vowel: second-to-last. (Not a real word.)"),
    strong("U04.L10.a07", "cuidar", "cui-DAR", "No mark, ends in *r*: last. *ui* is one beat."),
    accentFromGuide("U04.L10.a08", "rrah-TOHN", "ratón", "Aguda in *n*: *ratón* (mouse).", { wrong: [{ answer: "raton", feedback: "Strong on the last syllable, ends in *n*: it needs a mark.", tag: "tilde-aguda" }] }),
    accentFromGuide("U04.L10.a09", "TEE-mee-doh", "tímido", "Esdrújula: always a mark. *tímido* (shy).", { wrong: [{ answer: "timido", feedback: "Third-to-last: always a mark.", tag: "tilde-esdrujula" }] }),
    accentFromGuide("U04.L10.a10", "TOO-nehl", "túnel", "Llana in *l*: *túnel* (tunnel).", { wrong: [{ answer: "tunel", feedback: "Second-to-last, ends in *l*: it needs a mark.", tag: "tilde-llana" }] }),
    accentFromGuide("U04.L10.a11", "peh-LOH-tah", "pelota", "Llana in a vowel: the rule gives it, no mark. *pelota* (ball).", { wrong: [{ answer: "pelóta", feedback: "*pe-LO-ta* is what the rule guesses: no mark.", tag: "tilde-llana" }] }),
    {
      id: "U04.L10.a12",
      kind: "type",
      step: 5,
      activityType: "TS",
      concept: "F24",
      direction: "productiva",
      skill: "Es",
      prompt: "*Escribe* the missing word (me).",
      cue: "¿Y para ___? Un café.",
      answers: ["mí"],
      wrong: [{ answer: "mi", feedback: "After *para*, «me» is *mí*, with a mark.", tag: "diacritica" }],
      placeholder: "one word",
      explanation: "*para mí*.",
    },
    punctuate(
      "U04.L10.a13",
      "The receptionist at a guesthouse leaves Raúl a note: good morning, Raúl, then the question tea or coffee. *Escribe* it with every capital, accent mark and sign.",
      undefined,
      ["¡Buenos días, Raúl! ¿Té o café?", "Buenos días, Raúl. ¿Té o café?", "Buenos días, Raúl, ¿té o café?"],
      "*¡Buenos días, Raúl! ¿Té o café?*",
      { step: 6, wrong: [{ answer: "¡Buenos días, Raul! ¿Té o café?", feedback: "*Ra-úl*: the strong *ú* in a hiatus takes a mark.", tag: "tilde-hiato" }] },
    ),
    {
      id: "U04.L10.a14",
      kind: "wrapup",
      step: 7,
      learned: ["You've finished Unit 4: syllables, diphthongs and hiatus, the strong syllable, accent marks, and *¿ ?* *¡ !*."],
      comesBack: ["Anything that needs more practice comes back in review on later days.", "Unit 5 puts it all together: reading and writing simple words."],
    },
  ],
};

export const UNIT_04: Unit = {
  id: "U04",
  slug: "u04",
  number: 4,
  level: "pre-a1",
  course: "PA.1 · Letras y sonidos",
  title: "Sílabas, acentuación y tildes",
  english: "Syllables, stress and accent marks",
  purpose:
    "How words split into syllables, where the strong syllable falls, when to write the accent mark, the short words it tells apart, and how to write questions and exclamations.",
  lessons: [L01, L02, L03, L04, L05, L06, L07, L08, L09, L10],
};
