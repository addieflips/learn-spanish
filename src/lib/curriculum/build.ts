// Builders for common activity shapes, shared by the unit files. Content
// only: no answers are computed here, and nothing reaches the browser.
import type { ChoiceActivity, TypeActivity } from "./types";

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

