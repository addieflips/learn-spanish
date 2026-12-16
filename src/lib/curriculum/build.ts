// Builders for common activity shapes, shared by the unit files. Content
// only: no answers are computed here, and nothing reaches the browser.
import type { SpeakCriterionId } from "~/lib/pronunciation/criteria";
import type { ChoiceActivity, OrderActivity, SpeakActivity, SyllablesActivity, TypeActivity } from "./types";

/**
 * Reading version of a dictation: the learner sees the pronunciation guide
 * and writes the Spanish spelling (TS, productive). `frame` shows part of the
 * spelling when only one sound is the objective.
 */
/**
 * The written version shows the pronunciation guide; the listening version
 * (served once a reviewed clip exists) plays the word and is recorded as DI.
 */
export function fromGuide(
  id: string,
  say: string,
  word: string,
  concept: string,
  explanation: string,
  extra: Partial<TypeActivity> = {},
): TypeActivity {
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
    cue: say,
    cueKind: "say",
    answers: [word],
    placeholder: "the word",
    explanation,
    ...extra,
  };
}

/** Read a written word and write the sound a letter makes in it (TM, receptive). */
export function soundIn(
  id: string,
  word: string,
  letters: string,
  answers: string[],
  concept: string,
  explanation: string,
  extra: Partial<TypeActivity> = {},
): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TM",
    concept,
    direction: "receptiva",
    skill: "Le",
    prompt: `How does *${letters}* sound in this word? *Escribe* the sound the way the guide writes it.`,
    cue: word,
    answers,
    placeholder: "the sound",
    explanation,
    ...extra,
  };
}

/** Write what a word means, in English (TM, receptive) — evidence for the word's card. */
export function meaning(id: string, word: string, card: string, answers: string[], explanation: string, extra: Partial<TypeActivity> = {}): TypeActivity {
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TM",
    concept: card,
    direction: "receptiva",
    skill: "Le",
    prompt: "*Escribe* what this word means, in English.",
    cue: word,
    answers,
    placeholder: "in English",
    explanation,
    ...extra,
  };
}

export function check(
  id: string,
  concept: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
  extra: Partial<ChoiceActivity> = {},
): ChoiceActivity {
  return {
    id,
    kind: "choice",
    step: 2,
    activityType: "CC",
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

// ---------------------------------------------------------------------------
// Written recall, from Unit 6 on: words with their article, and slips the
// curriculum tags without taking the word's evidence away.

type Noted = NonNullable<TypeActivity["accepted"]>;

const stripTilde = (text: string) => text.normalize("NFD").replace(/([aeiouAEIOU])\u0301/g, "$1").normalize("NFC");

/**
 * The same answers without their accent marks, accepted with a note (M5: in
 * written recall a missing mark is pointed out, not marked wrong; dictation
 * of studied words is where marks count).
 */
export function withoutMarks(answers: string[], already: Noted = []): Noted {
  const out: Noted = [];
  const seen = new Set([...answers, ...already.map((a) => a.answer)]);
  for (const a of [...answers, ...already.map((x) => x.answer)]) {
    const bare = stripTilde(a);
    if (seen.has(bare)) continue;
    seen.add(bare);
    out.push({ answer: bare, feedback: `Right. Mind the accent mark: *${a}*.`, tag: "tilde" });
  }
  return out;
}

const OTHER_ARTICLE: Record<string, string> = { el: "la", la: "el", los: "las", las: "los" };
const INDEFINITE: Record<string, string> = { el: "un", la: "una", los: "unos", las: "unas" };

/**
 * Write a noun in Spanish with its el/la, from its English meaning (TS,
 * productive). Before Unit 8 the article is noticed, not graded (C05-M1):
 * a missing or swapped article is tagged «articulo» and still counts for the
 * word. The listening version plays the word with its article.
 */
export function noun(
  id: string,
  english: string,
  es: string,
  card: string,
  explanation: string,
  extra: Partial<TypeActivity> = {},
): TypeActivity {
  const [article, ...rest] = es.split(" ");
  const bare = rest.join(" ");
  const other = OTHER_ARTICLE[article];
  const learn = `Learn it with its article: *${es}*.`;
  const noted: Noted = [
    ...(extra.accepted ?? []),
    { answer: bare, feedback: `Right word. ${learn}`, tag: "articulo" },
    ...(other ? [{ answer: `${other} ${bare}`, feedback: `Right word, other article: it's *${es}*. Unit 8 explains *el* and *la*.`, tag: "articulo" }] : []),
    ...(INDEFINITE[article] ? [{ answer: `${INDEFINITE[article]} ${bare}`, feedback: `Right. In word lists, ${learn.charAt(0).toLowerCase()}${learn.slice(1)}` }] : []),
  ];
  const answers = [es, ...(extra.answers ?? []).filter((a) => a !== es)];
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept: card,
    direction: "productiva",
    skill: "Es",
    listen: { text: es, prompt: "*Escucha*. *Escribe* the word with its *el* or *la*.", note: `«${es}», clearly, as a word on its own.` },
    prompt: `${english} — *escribe* it in Spanish, with its *el* or *la*.`,
    placeholder: "el… / la…",
    explanation,
    ...extra,
    answers,
    accepted: [...noted, ...withoutMarks(answers, noted)],
  };
}

/**
 * Write a word or phrase in Spanish for a situation or a meaning (TS,
 * productive). A missing accent mark is accepted with a note.
 */
export function say(
  id: string,
  prompt: string,
  answers: string[],
  concept: string,
  explanation: string,
  extra: Partial<TypeActivity> = {},
): TypeActivity {
  const noted = extra.accepted ?? [];
  const all = extra.answers ?? answers;
  const wrongs = new Set((extra.wrong ?? []).map((w) => w.answer.toLocaleLowerCase("es")));
  return {
    id,
    kind: "type",
    step: 5,
    activityType: "TS",
    concept,
    direction: "productiva",
    skill: "Es",
    prompt,
    placeholder: "en español",
    explanation,
    ...extra,
    answers: all,
    // A form listed as wrong (*tu* for the pronoun *tú*) keeps its feedback.
    accepted: [...noted, ...withoutMarks(all, noted).filter((a) => !wrongs.has(a.answer.toLocaleLowerCase("es")))],
  };
}

/** Recognise and choose (OM, practice: never counts). */
export function pick(
  id: string,
  concept: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
  extra: Partial<ChoiceActivity> = {},
): ChoiceActivity {
  return { ...check(id, concept, prompt, options, answer, explanation, extra), step: 3, activityType: "OM", ...extra };
}

// ---------------------------------------------------------------------------
// Guided practice (GU, step 4; Blueprint §5.3, Tarjeta 03 §4): the learner
// builds the answer with support (a word bank, tiles, syllables to tap) before
// recalling it alone in step 5. Practice only: GU never counts toward mastery.

/** Choose the missing piece from a small word bank. */
export function bank(
  id: string,
  concept: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
  extra: Partial<ChoiceActivity> = {},
): ChoiceActivity {
  return { ...check(id, concept, prompt, options, answer, explanation), step: 4, activityType: "GU", direction: "productiva", skill: "Es", ...extra };
}

/** Put word or syllable tiles in order (the page shuffles them). */
export function tiles(id: string, concept: string, prompt: string, items: string[], explanation: string, extra: Partial<OrderActivity> = {}): OrderActivity {
  return { id, kind: "order", step: 4, activityType: "GU", concept, direction: "productiva", skill: "Es", prompt, items, explanation, ...extra };
}

/** Tap between the letters to split a word into syllables (graded by rule). */
export function split(id: string, concept: string, prompt: string, word: string, explanation: string, extra: Partial<SyllablesActivity> = {}): SyllablesActivity {
  return { id, kind: "syllables", step: 4, activityType: "GU", concept, direction: "productiva", skill: "Le", prompt, word, explanation, ...extra };
}

/**
 * Read it out loud (LV): the Spanish text is on screen, with an optional
 * private recording and a self-check. Practice only until the voice check is
 * validated (M6): spoken evidence never counts toward mastery yet.
 */
export function aloud(
  id: string,
  concept: string,
  prompt: string,
  text: string,
  criteria: SpeakCriterionId[],
  explanation: string,
  extra: Partial<SpeakActivity> = {},
): SpeakActivity {
  return { id, kind: "speak", step: 6, activityType: "LV", concept, direction: "productiva", skill: "Or", prompt, text, criteria, explanation, modelAfter: text, ...extra };
}

/**
 * Say it from memory (DV): the prompt gives the situation in English; the
 * Spanish model appears only after the learner has said it. Practice only (M6).
 */
export function sayIt(
  id: string,
  concept: string,
  prompt: string,
  text: string,
  criteria: SpeakCriterionId[],
  explanation: string,
  extra: Partial<SpeakActivity> = {},
): SpeakActivity {
  return { ...aloud(id, concept, prompt, text, criteria, explanation, extra), step: 5, activityType: "DV", recall: true, ...extra };
}
