// The Taller de sonidos: short practice by sound pattern, for patterns a
// lesson has already taught (currículo §4.3; especificación §3).
//
// Server-only: items carry their answers. Item ids are permanent (evidence
// points to them). Every guide follows the say rules; every discrimination
// pair is a Mexican minimal pair; checked in tests/unit/pronunciation-taller.test.ts.
import type { Block } from "~/lib/curriculum/types";
import type { SpeakCriterionId } from "./criteria";
import { stressIndex, syllabify } from "./syllables";
import type { Difficulty, SoundPattern, TallerItem } from "./types";

/** Found by scripts/check-bundle.mjs: this file must never reach the browser. */
export const TALLER_CONTENT_KEY = "sobremesa-taller-content";

/** Bump when items change in a way that matters for evidence (content_version). */
export const TALLER_VERSION = "taller-v1";

// ---------------------------------------------------------------------------
// Item builders

type Extra = { difficulty?: Difficulty; after?: string[]; concept?: string; modelAfter?: string; wrong?: Record<number, { feedback: string; tag?: string }> };

/** Choose (OM: practice, never counts). */
function pick(id: string, concept: string, prompt: string, options: string[], answer: number, explanation: string, extra: Extra = {}): TallerItem {
  const { difficulty = 1, concept: c, ...rest } = extra;
  return { id, kind: "choice", step: 3, activityType: "OM", concept: c ?? concept, direction: "receptiva", skill: "Le", prompt, options, answer, explanation, difficulty, ...rest };
}

/** Tap the strong syllable of a word shown in syllables (OM). */
function tapStress(id: string, word: string, explanation: string, extra: Extra = {}): TallerItem {
  const parts = syllabify(word);
  const { difficulty = 1, ...rest } = extra;
  return {
    id,
    kind: "choice",
    layout: "syllables",
    step: 3,
    activityType: "OM",
    concept: "F22",
    direction: "receptiva",
    skill: "Le",
    prompt: "Tap the strong syllable.",
    options: parts,
    answer: stressIndex(word, parts),
    explanation,
    difficulty,
    modelAfter: word,
    ...rest,
  };
}

/** Split into syllables by tapping (TS: counts), optionally tapping the strong one. */
function split(id: string, word: string, explanation: string, extra: Extra & { stress?: boolean } = {}): TallerItem {
  const { difficulty = 1, stress, concept, ...rest } = extra;
  return {
    id,
    kind: "syllables",
    step: 5,
    activityType: "TS",
    concept: concept ?? (stress ? "F22" : "F20"),
    direction: "productiva",
    skill: "Le",
    prompt: stress ? "Split the word into syllables, then tap the strong one." : "Split the word into syllables.",
    word,
    ...(stress ? { markStress: true } : {}),
    explanation,
    difficulty,
    modelAfter: word,
    ...rest,
  };
}

/** Write the word a guide describes (TS); dictation (DI) once a reviewed clip of the word exists. */
function write(id: string, concept: string, guide: string, word: string, explanation: string, extra: Omit<Extra, "wrong"> & { accepted?: { answer: string; feedback: string; tag?: string }[]; typedWrong?: { answer: string; feedback: string; tag?: string }[] } = {}): TallerItem {
  const { difficulty = 1, accepted, typedWrong, ...rest } = extra;
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept,
    direction: "productiva",
    skill: "Es",
    listen: { text: word, prompt: "*Escucha* the word. *Escribe* it in Spanish.", note: `The word «${word}» said on its own, clearly.` },
    prompt: "This word is said like this. *Escribe* it in Spanish.",
    cue: guide,
    cueKind: "say",
    answers: [word],
    placeholder: "the word",
    explanation,
    difficulty,
    ...(accepted ? { accepted } : {}),
    ...(typedWrong ? { wrong: typedWrong } : {}),
    ...rest,
  };
}

/** Type a short answer (TS: counts). */
function typeIt(id: string, concept: string, prompt: string, cue: string | undefined, answers: string[], explanation: string, extra: Omit<Extra, "wrong"> & { keepPunctuation?: boolean; caseSensitive?: boolean; typedWrong?: { answer: string; feedback: string; tag?: string }[]; placeholder?: string } = {}): TallerItem {
  const { difficulty = 2, typedWrong, ...rest } = extra;
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept,
    direction: "productiva",
    skill: "Es",
    prompt,
    ...(cue ? { cue } : {}),
    answers,
    explanation,
    difficulty,
    ...(typedWrong ? { wrong: typedWrong } : {}),
    ...rest,
  };
}

/** Same or different? Two reviewed clips; never served without them (OM). */
function same(id: string, concept: string, a: string, b: string, explanation: string, extra: Extra = {}): TallerItem {
  const { difficulty = 1, ...rest } = extra;
  return {
    id,
    kind: "discriminate",
    step: 3,
    activityType: "OM",
    concept,
    direction: "receptiva",
    skill: "Au",
    prompt: "Listen to both. Same word, or different?",
    pair: [a, b],
    same: a === b,
    explanation,
    difficulty,
    ...rest,
  };
}

/** Say it out loud; optional private recording; self-check (LV: practice, M6). */
function say(id: string, concept: string, text: string, guide: string, criteria: SpeakCriterionId[], explanation: string, extra: Extra = {}): TallerItem {
  const { difficulty = 1, ...rest } = extra;
  return {
    id,
    kind: "speak",
    step: 4,
    activityType: "LV",
    concept,
    direction: "productiva",
    skill: "Or",
    prompt: "Read it out loud. Record yourself if you like: it stays on your device.",
    text,
    guide,
    criteria,
    explanation,
    difficulty,
    modelAfter: text,
    ...rest,
  };
}

const text = (t: string): Block => ({ kind: "text", text: t });
const examples = (...items: { es: string; en?: string }[]): Block => ({ kind: "examples", items });

// ---------------------------------------------------------------------------
// Patterns, in curriculum order

export const SOUND_PATTERNS: SoundPattern[] = [
  {
    id: "vocales",
    title: "Five steady vowels",
    cardUnit: "T7-U2",
    concept: "F01",
    introducedBy: "U02.L02",
    level: "Pre-A1",
    explanation: [
      text("Spanish has five vowel sounds, and each keeps its sound, strong syllable or not. Hold your mouth still: *e* and *o* don't glide into «y» or «w» the way English *say* and *go* do."),
      examples({ es: "mesa · misa · masa", en: "table · mass · dough" }, { es: "peso · piso · paso", en: "weight · floor · step" }),
    ],
    alternative: [
      text("Try it with a mirror. Say *e*: lips relaxed, and your jaw doesn't move while you hold it. Now say English *day*: your jaw closes at the end. That closing is the glide to leave out."),
      examples({ es: "me · te · se · de", en: "short and steady" }, { es: "no · lo · yo · dos", en: "rounded lips, no «w» at the end" }),
    ],
    errorTags: ["vocal-ingles", "vocal-e-i", "vocal-a-e", "vocal-diptongada", "e-final"],
    commonErrors: ["EP-01", "EP-02"],
    items: [
      pick("taller.vocales.01", "F01", "How is the *e* of *mesa* said?", ["Steady, from start to end", "Gliding into «y», like English *day*"], 0, "Spanish *e* is steady: «MEH-sah». A glide would sound foreign, though people still understand.", {
        wrong: { 1: { feedback: "That glide is English. Hold the *e* still: «MEH-sah».", tag: "vocal-diptongada" } },
      }),
      write("taller.vocales.02", "F01", "PEE-soh", "piso", "«ee» is *i*: *piso* (floor). *peso* would be «PEH-soh».", { typedWrong: [{ answer: "peso", feedback: "«ee» is *i*. *peso* is «PEH-soh».", tag: "vocal-e-i" }] }),
      write("taller.vocales.03", "F01", "MAH-sah", "masa", "«ah» is *a*: *masa* (dough, as in *masa* for tortillas).", { typedWrong: [{ answer: "mesa", feedback: "«ah» is *a*; *mesa* is «MEH-sah».", tag: "vocal-a-e" }] }),
      same("taller.vocales.04", "F01", "peso", "piso", "Different: *peso* has *e*, *piso* has *i*."),
      same("taller.vocales.05", "F01", "mesa", "mesa", "The same word, said twice."),
      pick("taller.vocales.06", "F01", "In *chocolate*, how many vowels do you say clearly?", ["Four: cho-co-la-te", "Two: only the strong ones"], 0, "Every vowel keeps its sound: «choh-koh-LAH-teh». No «uh».", {
        difficulty: 2,
        wrong: { 1: { feedback: "That's how English squeezes weak syllables. In Spanish all four stay clear.", tag: "vocal-ingles" } },
      }),
      say("taller.vocales.07", "F01", "mesa, misa, masa", "MEH-sah, MEE-sah, MAH-sah", ["vowels"], "One vowel changes, the word changes: keep each one steady."),
    ],
  },
  {
    id: "b-v",
    title: "b and v: one sound",
    cardUnit: "T7-U3",
    concept: "F09",
    introducedBy: "U02.L06",
    level: "Pre-A1",
    explanation: [
      text("*b* and *v* are the same sound. At the start, or after *m* or *n*, the lips close: *vamos, un vaso*. Between vowels, the lips almost touch and let air through: *uva, Cuba*. Never the English *v* with the teeth on the lip."),
      examples({ es: "vaso · beso", en: "the same first sound" }, { es: "tubo · tuvo", en: "tube · had: they sound identical" }),
    ],
    alternative: [
      text("Put a finger on your top teeth. Say *vaso*: your teeth should not touch your lip at all. Only your two lips work, like starting a *b*."),
    ],
    errorTags: ["v-labiodental", "b-v"],
    commonErrors: ["EP-03"],
    items: [
      pick("taller.b-v.01", "F09", "*tubo* (tube) and *tuvo* (had): how do they sound?", ["Exactly the same", "Different: the *v* uses the teeth"], 0, "Identical. Only the spelling differs, so it's learned word by word.", {
        wrong: { 1: { feedback: "That's the English *v*. In Spanish, *v* sounds just like *b*.", tag: "v-labiodental" } },
      }),
      pick("taller.b-v.02", "F09", "How is *uva* said?", ["«OO-bah», lips almost touching", "With the top teeth on the lower lip"], 0, "Between vowels the lips almost touch: *uva* «OO-bah».", {
        wrong: { 1: { feedback: "No teeth: *v* is said with the lips, like *b*.", tag: "v-labiodental" } },
      }),
      pick("taller.b-v.03", "F38", "They sound the same, so the meaning decides: *un ___ de agua* (a glass of water)", ["vaso", "baso"], 0, "*vaso* is written with *v*. Spellings with *b* or *v* are learned word by word.", { difficulty: 2 }),
      say("taller.b-v.04", "F09", "un vaso, un beso, una uva", "oon BAH-soh, oon BEH-soh, OO-nah OO-bah", ["bv"], "*vaso* and *beso* start the same. In *uva*, the lips almost touch."),
    ],
  },
  {
    id: "seseo",
    title: "s, z and c before e, i",
    cardUnit: "T7-U3",
    concept: "F17",
    introducedBy: "U02.L08",
    level: "Pre-A1",
    explanation: [
      text("In Mexico (and most of Latin America), *s*, *z* and *c* before *e* or *i* all sound like *s*. Central and northern Spain say a *th*-like sound for *z* and *ce, ci*: a different variety, not a mistake."),
      examples({ es: "sopa · zapato · cielo · cocina", en: "all with the same s sound in Mexico" }, { es: "casa · caza", en: "house · hunting: the same sound in Mexico" }),
    ],
    alternative: [text("If you hear «th» in a recording, it's from Spain. In Mexico, read every *z* and every *ce, ci* as *s*. The spelling is learned word by word.")],
    errorTags: ["seseo", "z-inglesa", "s-z", "c-s", "z-espana"],
    commonErrors: [],
    items: [
      pick("taller.seseo.01", "F17", "In Mexico, *zapato* starts with…", ["The *s* sound", "A buzzing *z*, like English *zoo*"], 0, "*z* sounds like *s* in Mexico: «sah-PAH-toh».", { wrong: { 1: { feedback: "Spanish *z* doesn't buzz. In Mexico it's *s*.", tag: "z-inglesa" } } }),
      pick("taller.seseo.02", "F17", "In Mexico, which pair sounds the same?", ["*casa* · *caza*", "*pero* · *perro*"], 0, "*casa* and *caza* sound the same in Mexico; the meaning decides the spelling. *pero* and *perro* are different words by ear.", { difficulty: 2 }),
      pick("taller.seseo.03", "F38", "Same sound, so the meaning decides: *Vivo en una ___ azul.* (I live in a blue house.)", ["casa", "caza"], 0, "*casa* is house; *caza* is hunting.", { difficulty: 2 }),
      pick("taller.seseo.04", "F17", "A speaker from Madrid says *cielo* with a *th* sound. That is…", ["Correct Spanish from Spain", "A mistake"], 0, "Both are correct: «SYEH-loh» in Mexico, a *th*-like sound in much of Spain.", { difficulty: 2 }),
    ],
  },
  {
    id: "h",
    title: "Silent h",
    cardUnit: "T7-U3",
    concept: "F14",
    introducedBy: "U02.L09",
    level: "Pre-A1",
    explanation: [
      text("*h* has no sound in Spanish words. Start straight on the vowel: *hola* sounds like *ola*. *hie-* and *hue-* start with a «y» and a «w» sound: *hielo*, *huevo*."),
      examples({ es: "hola · ahora · hoy · hermano", en: "no h sound" }),
    ],
    alternative: [text("Hold your hand in front of your mouth and say *hola*: you shouldn't feel a puff before the *o*.")],
    errorTags: ["h-pronunciada"],
    commonErrors: ["EP-04"],
    items: [
      pick("taller.h.01", "F14", "How is *hola* said?", ["«OH-lah»", "«HOH-lah», with an English h"], 0, "The *h* is silent: «OH-lah».", { wrong: { 1: { feedback: "No *h* sound in Spanish words: «OH-lah».", tag: "h-pronunciada" } } }),
      pick("taller.h.02", "F14", "*hielo* (ice) starts with…", ["A «y» sound: «YEH-loh»", "An English *h*: «hee-EH-loh»"], 0, "*hie-* starts like «y»: «YEH-loh».", { difficulty: 2 }),
      pick("taller.h.03", "F38", "Same sound: *Hay una ___ grande en el mar.* (There's a big wave in the sea.)", ["ola", "hola"], 0, "*ola* is a wave; *hola* is hello. Same sound.", { difficulty: 2 }),
      say("taller.h.04", "F14", "hola, ahora, hoy, hermano", "OH-lah, ah-OH-rah, OY, ehr-MAH-noh", ["silentH"], "Start straight on the vowel each time."),
    ],
  },
  {
    id: "r-rr",
    title: "r and rr",
    cardUnit: "T7-U3",
    concept: "F12",
    introducedBy: "U02.L07",
    level: "Pre-A1",
    explanation: [
      text("A single *r* between vowels is one quick tap of the tongue behind the top teeth, like the *tt* in American *butter*. *rr*, and *r* at the start of a word or after *n, l, s*, is a trill: several taps."),
      examples({ es: "pero · perro", en: "but · dog" }, { es: "caro · carro", en: "expensive · car" }, { es: "rosa · Enrique", en: "trill at the start, and after n" }),
    ],
    alternative: [
      text("Say *butter* fast in an American way: that middle sound is the Spanish tap. For the trill, say *tr-tr-tr* quickly and let the tongue keep going. An approximation is understood: it comes with time."),
    ],
    errorTags: ["r-rr", "r-inglesa"],
    commonErrors: ["EP-05"],
    items: [
      same("taller.r-rr.01", "F12", "pero", "perro", "Different: *pero* has one tap, *perro* a trill."),
      same("taller.r-rr.02", "F12", "caro", "caro", "The same word, *caro*, twice."),
      write("taller.r-rr.03", "F12", "PEH-rroh", "perro", "«rr» in the guide is a trill: *perro* (dog).", { typedWrong: [{ answer: "pero", feedback: "«rr» is a trill, written *rr* between vowels: *perro*.", tag: "r-rr" }] }),
      write("taller.r-rr.04", "F12", "KAH-roh", "caro", "One tap: *caro* (expensive).", { typedWrong: [{ answer: "carro", feedback: "One «r» is a single tap: *caro*.", tag: "r-rr" }] }),
      pick("taller.r-rr.05", "F12", "*rosa* starts with…", ["A trill", "One tap"], 0, "An *r* at the start of a word is always a trill, even with one letter.", { difficulty: 2 }),
      pick("taller.r-rr.06", "F12", "In *Enrique*, the *r* after *n* is…", ["A trill", "One tap"], 0, "After *n, l* or *s*, a single *r* is a trill: *En-RRI-que*.", { difficulty: 3 }),
      say("taller.r-rr.07", "F12", "El perro come, pero no corre.", "ehl PEH-rroh KOH-meh, PEH-roh noh KOH-rreh", ["tap", "trill"], "*pero*: one tap. *perro, corre*: a trill."),
    ],
  },
  {
    id: "n-enye",
    title: "n and ñ",
    cardUnit: "T7-U3",
    concept: "F16",
    introducedBy: "U02.L09",
    level: "Pre-A1",
    explanation: [
      text("*ñ* is its own sound: the middle of the tongue presses on the roof of the mouth, like the *ny* in *canyon*, said as one sound. Swapping *ñ* and *n* changes words."),
      examples({ es: "pena · peña", en: "sorrow · rock" }, { es: "mono · moño", en: "monkey · hair bow" }),
    ],
    alternative: [text("Say *n* with the tip of your tongue. Now keep the tip down behind your lower teeth and press the middle of your tongue up: that's *ñ*.")],
    errorTags: ["n-ñ", "ñ-omitida", "letra-enie"],
    commonErrors: ["EP-06"],
    items: [
      same("taller.n-enye.01", "F16", "pena", "peña", "Different: *pena* has *n*, *peña* has *ñ*."),
      write("taller.n-enye.02", "F16", "MOH-nyoh", "moño", "«ny» is *ñ*: *moño* (hair bow).", { typedWrong: [{ answer: "mono", feedback: "«ny» is *ñ*: *moño*. *mono* is a monkey.", tag: "n-ñ" }] }),
      write("taller.n-enye.03", "F16", "NEE-nyoh", "niño", "*niño*: *n* at the start, *ñ* in the middle.", { typedWrong: [{ answer: "nino", feedback: "Keep the *ñ*: *niño*.", tag: "ñ-omitida" }] }),
      say("taller.n-enye.04", "F16", "niño, año, mañana", "NEE-nyoh, AH-nyoh, mah-NYAH-nah", ["enye"], "Each *ñ* is one sound, with the middle of the tongue."),
    ],
  },
  {
    id: "que-gue",
    title: "que, qui, gue, gui, güe, güi",
    cardUnit: "T7-U5",
    concept: "F11",
    introducedBy: "U02.L08",
    level: "Pre-A1",
    explanation: [
      text("In *que, qui, gue, gui* the *u* is silent: it only keeps the *c* or *g* hard. Two dots (*ü*) mean the *u* is said: *pingüino, vergüenza*."),
      examples({ es: "queso · aquí", en: "«KEH-soh» · «ah-KEE»" }, { es: "guitarra · guerra", en: "«gee-TAH-rrah» · «GEH-rrah»" }, { es: "pingüino", en: "«peen-GWEE-noh»" }),
    ],
    alternative: [text("Think of *u* in *que, qui, gue, gui* as a fence: it stops *c* and *g* from turning soft before *e, i*. The fence is silent. *ü* is a fence you say out loud.")],
    errorTags: ["u-muda", "lectura-inglesa", "gu-g", "qu-c", "ortografia-gu", "diptongo-u-muda"],
    commonErrors: ["EP-08", "EP-14"],
    items: [
      pick("taller.que-gue.01", "F07", "How is *queso* said?", ["«KEH-soh»", "«KWEH-soh»"], 0, "In *que* the *u* is silent: «KEH-soh».", { concept: "F07", wrong: { 1: { feedback: "The *u* of *que* isn't said: «KEH-soh».", tag: "u-muda" } } }),
      pick("taller.que-gue.02", "F11", "In *guitarra*, is the *u* said?", ["No: «gee-TAH-rrah»", "Yes: «gwee-TAH-rrah»"], 0, "*gui* without dots: silent *u*.", { wrong: { 1: { feedback: "Without dots, the *u* in *gui* is silent.", tag: "u-muda" } } }),
      pick("taller.que-gue.03", "F11", "In *pingüino*, is the *u* said?", ["Yes: «peen-GWEE-noh»", "No: «peen-GEE-noh»"], 0, "The dots (*ü*) mean the *u* is said.", { difficulty: 2 }),
      write("taller.que-gue.04", "F11", "GEH-rrah", "guerra", "Hard *g* before *e* needs *gu*: *guerra* (war). *gera* would read «HEH-rah».", {
        difficulty: 2,
        typedWrong: [{ answer: "gerra", feedback: "*ge* sounds «heh». For a hard *g* before *e*, write *gue*: *guerra*.", tag: "u-muda" }],
      }),
      write("taller.que-gue.05", "F11", "peen-GWEE-noh", "pingüino", "«gwee» is *güi*: the dots make the *u* sound.", { difficulty: 3, typedWrong: [{ answer: "pinguino", feedback: "Without dots the *u* would be silent. Write *ü*: *pingüino*.", tag: "u-muda" }] }),
      say("taller.que-gue.06", "F11", "queso, guitarra, pingüino", "KEH-soh, gee-TAH-rrah, peen-GWEE-noh", ["silentU"], "Silent *u* in *que, gui*; said in *güi*."),
    ],
  },
  {
    id: "silabas",
    title: "Splitting words into syllables",
    cardUnit: "T7-U6",
    concept: "F20",
    introducedBy: "U04.L02",
    level: "Pre-A1",
    explanation: [
      text("Every syllable has a vowel. One consonant between vowels goes with the next vowel (*ca-sa*). Two usually split (*can-to*), except *pl, bl, cl, gl, fl, pr, br, tr, dr, cr, gr, fr* and Mexican *tl*, which stay together (*li-bro, a-tle-ta*). *ch, ll, rr* never split."),
      examples({ es: "ca-sa · can-to · li-bro · pe-rro · ca-lle", en: "the five rules at work" }),
    ],
    alternative: [text("Find the vowels first and mark them. Then share out the consonants between them: one goes right; two split, one each way, unless they're a pair like *br* or a team like *ch*.")],
    errorTags: ["silabeo", "silaba-digrafo", "silaba-grupo", "silaba-consonante", "digrafo-separado"],
    commonErrors: ["EP-14"],
    items: [
      split("taller.silabas.01", "chocolate", "*cho-co-la-te*: *ch* is one sound, so it stays together.", { concept: "F20" }),
      split("taller.silabas.02", "calle", "*ca-lle*: *ll* never splits."),
      split("taller.silabas.03", "libro", "*li-bro*: *br* is a pair that stays together."),
      split("taller.silabas.04", "perro", "*pe-rro*: *rr* never splits."),
      split("taller.silabas.05", "instante", "*ins-tan-te*: three consonants, *nst*: *ns* stay, *t* goes on.", { difficulty: 2 }),
      split("taller.silabas.06", "refrigerador", "*re-fri-ge-ra-dor*: *fr* stays together; the rest is one consonant at a time.", { difficulty: 3 }),
      split("taller.silabas.07", "atleta", "*a-tle-ta*: in Mexico, *tl* stays together (from Nahuatl).", { difficulty: 2 }),
    ],
  },
  {
    id: "diptongos",
    title: "Vowels together or apart",
    cardUnit: "T7-U6",
    concept: "F21",
    introducedBy: "U04.L04",
    level: "Pre-A1",
    explanation: [
      text("*a, e, o* are open vowels; *i, u* are closed. Open + closed, or two different closed vowels, make one syllable (a diphthong): *ai-re, cui-dar*. Two open vowels split: *le-er*. A closed vowel with a mark splits too: *dí-a, pa-ís*. Three together (*Uruguay, buey*) can be one syllable: a triphthong."),
      examples({ es: "ai-re · cui-dar · le-er · dí-a · U-ru-guay", en: "together, together, apart, apart, three in one" }),
    ],
    alternative: [text("Ask two questions. Are both vowels from *a, e, o*? Then they split. Does the *i* or *u* have a mark? Then they split. Otherwise they stay together.")],
    errorTags: ["diptongo", "hiato", "diptongo-hiato"],
    commonErrors: ["EP-11"],
    items: [
      split("taller.diptongos.01", "aire", "*ai-re*: open + closed, one syllable.", { concept: "F21" }),
      split("taller.diptongos.02", "leer", "*le-er*: two open vowels split.", { concept: "F21" }),
      split("taller.diptongos.03", "día", "*dí-a*: the mark on *í* splits the vowels.", { concept: "F21" }),
      split("taller.diptongos.04", "ciudad", "*ciu-dad*: *iu*, two closed vowels, stay together.", { concept: "F21", difficulty: 2 }),
      split("taller.diptongos.05", "mareo", "*ma-re-o*: *e* and *o* are both open: they split.", { concept: "F21", difficulty: 2 }),
      pick("taller.diptongos.06", "F21", "How many syllables in *buey* (ox)?", ["One", "Two", "Three"], 0, "*buey*: *uei* is a triphthong, one syllable.", { difficulty: 3 }),
      split("taller.diptongos.07", "Uruguay", "*U-ru-guay*: *uay* is one syllable (a triphthong).", { concept: "F21", difficulty: 3 }),
    ],
  },
  {
    id: "tonica",
    title: "The strong syllable",
    cardUnit: "T7-U7",
    concept: "F22",
    introducedBy: "U04.L06",
    level: "Pre-A1",
    explanation: [
      text("If there's an accent mark, the strong syllable is there. If not: a word ending in a vowel, *n* or *s* is strong on the second-to-last syllable; any other ending, on the last. Many words that look like English put the strength elsewhere: *a-ni-MAL, hos-pi-TAL*."),
      examples({ es: "to-MA-te · e-XA-men · re-LOJ · a-ni-MAL", en: "vowel, n → second-to-last · j, l → last" }),
    ],
    alternative: [text("Look at the last letter. Vowel, *n* or *s*? Count back two syllables. Anything else? The last syllable. A mark overrides both.")],
    errorTags: ["tonica", "tonica-oido"],
    commonErrors: ["EP-09"],
    items: [
      tapStress("taller.tonica.01", "tomate", "Ends in a vowel, no mark: *to-MA-te*."),
      tapStress("taller.tonica.02", "animal", "Ends in *l*, no mark: the last syllable, *a-ni-MAL*. Not like English *AN-imal*."),
      tapStress("taller.tonica.03", "examen", "Ends in *n*, no mark: second-to-last, *e-XA-men*.", { difficulty: 2 }),
      tapStress("taller.tonica.04", "hospital", "Ends in *l*: *hos-pi-TAL*.", { difficulty: 2 }),
      split("taller.tonica.05", "reloj", "*re-LOJ*: ends in *j*, so the last syllable.", { stress: true, difficulty: 2 }),
      split("taller.tonica.06", "ciudad", "*ciu-DAD*: ends in *d*, so the last syllable.", { stress: true, difficulty: 2 }),
      say("taller.tonica.07", "F22", "animal, hospital, chocolate", "ah-nee-MAHL, ohs-pee-TAHL, choh-koh-LAH-teh", ["stress", "vowels"], "*a-ni-MAL, hos-pi-TAL, cho-co-LA-te*."),
    ],
  },
  {
    id: "tildes",
    title: "When to write the accent mark",
    cardUnit: "T7-U7",
    concept: "F23",
    introducedBy: "U04.L07",
    level: "Pre-A1",
    explanation: [
      text("The mark goes where the rule would guess wrong. Strong on the last syllable and ending in a vowel, *n* or *s*: mark (*café, canción*). Strong on the second-to-last and NOT ending in a vowel, *n* or *s*: mark (*árbol, lápiz*). Strong three from the end: always (*México*)."),
      examples({ es: "café · canción · árbol · lápiz · México", en: "each one needs its mark" }, { es: "mesa · examen · reloj", en: "the rule already gets these right: no mark" }),
    ],
    alternative: [text("First find where the strength really is (the guide shows it in capitals). Then ask: would the rule put it there without help? If yes, no mark. If no, the mark goes on the strong vowel.")],
    errorTags: ["tilde", "tilde-falta", "tilde-sobra", "tilde-aguda", "tilde-llana", "tilde-esdrujula", "tilde-omitida", "tilde-hiato"],
    commonErrors: ["EP-10"],
    items: [
      typeIt("taller.tildes.01", "F23", "Said «AHR-bohl». *Escribe* it, with a mark only if it needs one.", "arbol", ["árbol"], "Strong on *ar*, ends in *l*: the rule would say *ar-BOL*, so it needs a mark: *árbol*.", { typedWrong: [{ answer: "arbol", feedback: "Ends in *l*, so the rule would put the strength on *bol*. It's on *ar*: mark it. *árbol*.", tag: "tilde-falta" }] }),
      typeIt("taller.tildes.02", "F23", "Said «kahn-SYOHN». *Escribe* it, with a mark only if it needs one.", "cancion", ["canción"], "Strong on the last syllable and ends in *n*: mark it. *canción*.", { typedWrong: [{ answer: "cancion", feedback: "The rule would put the strength on *can*. It's on *ción*: mark it.", tag: "tilde-falta" }] }),
      typeIt("taller.tildes.03", "F23", "Said «ehk-SAH-mehn». *Escribe* it, with a mark only if it needs one.", "examen", ["examen"], "Ends in *n* and the strength is second-to-last: the rule already gets it. No mark.", { typedWrong: [{ answer: "exámen", feedback: "The rule already puts the strength on *xa*. No mark: *examen*.", tag: "tilde-sobra" }] }),
      typeIt("taller.tildes.04", "F23", "Said «LAH-pees». *Escribe* it, with a mark only if it needs one.", "lapiz", ["lápiz"], "Ends in *z*: the rule would say *la-PIZ*. Mark it: *lápiz*.", { typedWrong: [{ answer: "lapiz", feedback: "Ends in *z*, so the rule would choose *piz*. It's *la*: *lápiz*.", tag: "tilde-falta" }] }),
      typeIt("taller.tildes.05", "F23", "Said «kah-FEH». *Escribe* it, with a mark only if it needs one.", "cafe", ["café"], "Strong on the last syllable and ends in a vowel: *café*.", { difficulty: 1, typedWrong: [{ answer: "cafe", feedback: "Without a mark it would read *CA-fe*. *café*.", tag: "tilde-falta" }] }),
      pick("taller.tildes.06", "F23", "Why does *México* have a mark?", ["Strong three syllables from the end: always marked", "Every country name has one", "Because of the *x*"], 0, "Esdrújulas (strong three from the end) always take a mark.", { difficulty: 2 }),
    ],
  },
  {
    id: "diacriticas",
    title: "Marks that tell words apart",
    cardUnit: "T7-U7",
    concept: "F24",
    introducedBy: "U04.L08",
    level: "Pre-A1",
    explanation: [
      text("Some short words take a mark only to tell them apart from a twin: *tú* (you) / *tu* (your), *él* (he) / *el* (the), *sí* (yes) / *si* (if). Question words take one too: *¿qué?, ¿cómo?*. And the strong syllable can change the word: *papa* (potato) / *papá* (dad)."),
      examples({ es: "¿Es tu café? — ¿Y tú?", en: "Is it your coffee? — And you?" }, { es: "Si llueve, no voy. — ¿Vienes? —Sí.", en: "If it rains… — Are you coming? —Yes." }),
    ],
    alternative: [text("Ask what the word means in the sentence. *you, he, yes*: mark. *your, the, if*: no mark. Asking a question: mark.")],
    errorTags: ["tilde-diacritica", "diacritica", "tilde-tu", "tilde-el", "tilde-interrogativo", "tilde-papa", "papa-papa"],
    commonErrors: ["EP-10"],
    items: [
      pick("taller.diacriticas.01", "F24", "*¿Es ___ café?* (Is it your coffee?)", ["tu", "tú"], 0, "*tu* without a mark is «your».", { wrong: { 1: { feedback: "*tú* is «you». «Your» is *tu*.", tag: "tilde-diacritica" } } }),
      pick("taller.diacriticas.02", "F24", "*Yo bien, ¿y ___?* (And you?)", ["tú", "tu"], 0, "*tú* with a mark is «you».", { wrong: { 1: { feedback: "«You» is *tú*, with a mark.", tag: "tilde-diacritica" } } }),
      typeIt("taller.diacriticas.03", "F24", "*Escribe* the missing word: «He reads a lot.» ___ lee mucho.", undefined, ["Él", "él"], "*Él* (he) takes a mark; *el* (the) doesn't.", { difficulty: 2, typedWrong: [{ answer: "El", feedback: "«He» is *Él*, with a mark. *El* is «the».", tag: "tilde-diacritica" }] }),
      typeIt("taller.diacriticas.04", "F40", "*Escribe* the question word: «¿___ te llamas?» (What's your name?)", undefined, ["Cómo", "cómo"], "Question words take a mark: *¿Cómo te llamas?*", { difficulty: 2, typedWrong: [{ answer: "Como", feedback: "In a question, *cómo* takes a mark.", tag: "tilde-falta" }] }),
      pick("taller.diacriticas.05", "F22", "*Mi ___ cocina muy bien.* (My dad cooks very well.)", ["papá", "papa"], 0, "*papá* (dad) is strong on the last syllable; *papa* is a potato.", { concept: "F22", wrong: { 1: { feedback: "*papa* is a potato. «Dad» is *papá*.", tag: "tonica" } } }),
      typeIt("taller.diacriticas.06", "F23", "*Escribe* the verb: «Yesterday the class finished late.» Ayer la clase ___ tarde.", undefined, ["terminó"], "*terminó* (it finished) is strong on the last syllable: mark. *termino* is «I finish»; *término* is «term».", {
        difficulty: 3,
        after: ["U21.L02"],
        typedWrong: [
          { answer: "termino", feedback: "*termino* is «I finish», strong on *mi*. «It finished» is *terminó*.", tag: "tilde-falta" },
          { answer: "término", feedback: "*término* is a noun («term»). «It finished» is *terminó*.", tag: "tonica" },
        ],
      }),
    ],
  },
  {
    id: "lee-primero",
    title: "Read new words on your own",
    cardUnit: "T7-U9",
    concept: "F22",
    introducedBy: "U05.L10",
    level: "Pre-A1",
    explanation: [
      text("Words you haven't seen yet. Look for letter teams, split into syllables, place the strength by the rule, say it. Only then, if there's a recording, listen and fix one thing."),
    ],
    alternative: [text("Go slower: first just find the vowels. Then split. Then the last letter tells you where the strength goes, unless a mark says otherwise.")],
    errorTags: ["silabeo", "tonica", "lectura-inglesa"],
    commonErrors: ["EP-09", "EP-14"],
    items: [
      split("taller.lee-primero.01", "huipil", "*hui-PIL*: *ui* stays together; ends in *l*, so the last syllable. (An embroidered blouse from southern Mexico.)", { stress: true }),
      split("taller.lee-primero.02", "zócalo", "*ZÓ-ca-lo*: the mark is three from the end. (The main square of a Mexican town.)", { stress: true }),
      split("taller.lee-primero.03", "molcajete", "*mol-ca-JE-te*: *lc* splits; ends in a vowel, so second-to-last. (A stone mortar for salsa.)", { stress: true, difficulty: 2 }),
      split("taller.lee-primero.04", "huarache", "*hua-RA-che*: *ua* stays together, *ch* too. (A leather sandal.)", { stress: true, difficulty: 2 }),
      split("taller.lee-primero.05", "cacahuate", "*ca-ca-HUA-te*: the *h* is silent; *ua* is one syllable. (Mexican for peanut.)", { stress: true, difficulty: 2 }),
      split("taller.lee-primero.06", "ferretería", "*fe-rre-te-RÍ-a*: *rr* stays together; the mark on *í* splits it from *a*. (A hardware store.)", { stress: true, difficulty: 3 }),
      split("taller.lee-primero.07", "murciélago", "*mur-CIÉ-la-go*: *ie* stays together; the mark is three from the end. (A bat.)", { stress: true, difficulty: 3 }),
      say("taller.lee-primero.08", "F22", "molcajete", "mohl-kah-HEH-teh", ["stress", "vowels"], "*mol-ca-JE-te*: four clear vowels, strength on *je*."),
    ],
  },
  {
    id: "entonacion",
    title: "Question or statement?",
    cardUnit: "T7-U10",
    concept: "F28",
    introducedBy: "U05.L08",
    level: "Pre-A1",
    explanation: [
      text("A yes/no question can use exactly the same words as a statement. The melody makes the difference: *Es café.* usually goes down at the end; *¿Es café?* usually goes up. Questions with a question word (*¿Cómo te llamas?*) usually go down at the end."),
    ],
    alternative: [text("Say *Es café* as news to a friend: your voice settles down. Now say it surprised, checking: your voice lifts at the end. That lift is the question.")],
    errorTags: ["entonacion", "signo-apertura"],
    commonErrors: ["EP-12"],
    items: [
      pick("taller.entonacion.01", "F28", "*¿Es café?* (a yes/no question): at the end, the voice usually…", ["Goes up", "Goes down"], 0, "Yes/no questions usually rise at the end.", { wrong: { 1: { feedback: "Going down sounds like a statement: *Es café.*", tag: "entonacion" } } }),
      pick("taller.entonacion.02", "F28", "*¿Cómo te llamas?* (with a question word): at the end, the voice usually…", ["Goes down", "Goes up"], 0, "With a question word, the melody usually falls: the word already makes it a question. Rising isn't wrong; it can sound surprised.", { difficulty: 2 }),
      typeIt("taller.entonacion.03", "F26", "Write it as a question, with Spanish question marks: *Hay agua*", undefined, ["¿Hay agua?"], "Spanish questions have a mark at both ends: *¿Hay agua?*", {
        keepPunctuation: true,
        caseSensitive: true,
        typedWrong: [{ answer: "Hay agua?", feedback: "Add the opening *¿*: *¿Hay agua?*", tag: "signo-apertura" }],
      }),
      say("taller.entonacion.04", "F28", "Es café. ¿Es café?", "ehs kah-FEH, ehs kah-FEH", ["melody"], "Down at the end for the statement, up for the question."),
    ],
  },
];

export const SOUND_PATTERNS_BY_ID = new Map(SOUND_PATTERNS.map((p) => [p.id, p]));

/** Every item by id, with its pattern. */
export const TALLER_ITEMS = new Map(SOUND_PATTERNS.flatMap((p) => p.items.map((item) => [item.id, { item, pattern: p }] as const)));
