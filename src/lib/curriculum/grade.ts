// Grading lesson answers. Pure functions, run on the server (S6: activities
// that count are corrected on the server, never trusted from the browser).
import type { GradedActivity } from "./types";
import { parseSpelling, spellWithNames, spellableLetters } from "./letters";
import { SPEAK_CRITERIA } from "~/lib/pronunciation/criteria";
import { stressIndex, syllabify } from "~/lib/pronunciation/syllables";

/** The syllables of a syllables activity: declared, or by rule. */
export function syllablesOf(activity: { word: string; answer?: string[] }): string[] {
  return activity.answer ?? syllabify(activity.word);
}

/** The strong syllable shown in capitals: mol-ca-JE-te. */
export function withStress(parts: string[], stressed: number): string {
  return parts.map((p, i) => (i === stressed ? p.toLocaleUpperCase("es") : p)).join("-");
}

/** What the browser sends for each kind of activity. */
export type ActivityResponse =
  | { kind: "choice"; choice: number }
  | { kind: "type"; text: string }
  | { kind: "order"; items: string[] }
  | { kind: "spell"; spelling: string; word?: string }
  | { kind: "form"; values: Record<string, string> }
  | { kind: "syllables"; parts: string[]; stress?: number }
  | { kind: "discriminate"; same: boolean }
  | { kind: "speak"; met: string[]; recorded: boolean };

export interface Grade {
  correct: boolean;
  /** The right answer, to show after a miss (or a confirmation after a success). */
  expected: string;
  /** A reason at the learner's level, when there is one. */
  feedback: string | null;
  errorTag: string | null;
}

export class ResponseError extends Error {}

const MAX_TEXT = 200;
/** Short and long texts (TypeActivity.long): up to 3,000 characters for B2 argumentative texts (CB2-7). */
const MAX_LONG_TEXT = 3000;
/** The most any activity may raise it to (TypeActivity.maxChars): C1 stories and essays (CC1-7), the C2 chronicle (CC2-7). */
export const MAX_EXTENDED_TEXT = 8000;

/** The character limit of a type activity's answer. */
export function textLimit(activity: { long?: boolean; maxChars?: number }): number {
  if (!activity.long) return MAX_TEXT;
  return Math.min(activity.maxChars ?? MAX_LONG_TEXT, MAX_EXTENDED_TEXT);
}

/**
 * Whitespace tidied; quotes are not part of the answer, and neither are final
 * full stops and exclamation marks, unless punctuation is the objective.
 */
function tidy(text: string, keepPunctuation = false): string {
  const t = text
    .normalize("NFC")
    .replace(/[“”«»"]/g, "")
    // Phones and Macs often turn "..." into one "…" character; read them the same.
    .replace(/…/g, "...")
    .replace(/\s+/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .trim();
  return keepPunctuation ? t : t.replace(/[.!]+$/, "").trim();
}

function same(a: string, b: string, caseSensitive: boolean, keepPunctuation = false): boolean {
  const [x, y] = [tidy(a, keepPunctuation), tidy(b, keepPunctuation)];
  return caseSensitive ? x === y : x.toLocaleLowerCase("es") === y.toLocaleLowerCase("es");
}

export function grade(activity: GradedActivity, response: ActivityResponse): Grade {
  if (response.kind !== activity.kind) throw new ResponseError("Response does not match the activity");
  switch (activity.kind) {
    case "choice": {
      const r = response as Extract<ActivityResponse, { kind: "choice" }>;
      if (!Number.isInteger(r.choice) || r.choice < 0 || r.choice >= activity.options.length) {
        throw new ResponseError("Unknown option");
      }
      const correct = r.choice === activity.answer;
      const wrong = correct ? undefined : activity.wrong?.[r.choice];
      return {
        correct,
        expected: activity.options[activity.answer],
        feedback: wrong?.feedback ?? null,
        errorTag: wrong?.tag ?? null,
      };
    }
    case "type": {
      const r = response as Extract<ActivityResponse, { kind: "type" }>;
      if (typeof r.text !== "string" || r.text.length > textLimit(activity)) throw new ResponseError("Bad answer");
      const caseSensitive = !!activity.caseSensitive;
      const keep = !!activity.keepPunctuation;
      const correct =
        activity.answers.some((a) => same(r.text, a, caseSensitive, keep)) ||
        (!!activity.pattern && new RegExp(activity.pattern, caseSensitive ? "u" : "iu").test(tidy(r.text, keep)));
      if (correct) return { correct, expected: activity.answers[0], feedback: null, errorTag: null };
      const noted = activity.accepted?.find((w) => same(r.text, w.answer, caseSensitive, keep));
      if (noted) return { correct: true, expected: activity.answers[0], feedback: noted.feedback, errorTag: noted.tag ?? null };
      const known = activity.wrong?.find((w) => same(r.text, w.answer, caseSensitive, keep));
      if (known) return { correct, expected: activity.answers[0], feedback: known.feedback, errorTag: known.tag ?? null };
      if (keep) {
        const slip = punctuationSlip(r.text, activity.answers[0]);
        if (slip) return { correct, expected: activity.answers[0], ...slip };
      }
      return { correct, expected: activity.answers[0], ...commonSlip(r.text, activity.answers[0], caseSensitive) };
    }
    case "order": {
      const r = response as Extract<ActivityResponse, { kind: "order" }>;
      if (!Array.isArray(r.items) || r.items.length !== activity.items.length) throw new ResponseError("Bad order");
      const sorted = [...r.items].sort();
      const expectedSorted = [...activity.items].sort();
      if (sorted.some((item, i) => item !== expectedSorted[i])) throw new ResponseError("Unknown items");
      const correct = r.items.every((item, i) => item === activity.items[i]);
      return { correct, expected: activity.items.join(", "), feedback: null, errorTag: null };
    }
    case "spell": {
      const r = response as Extract<ActivityResponse, { kind: "spell" }>;
      if (typeof r.spelling !== "string" || r.spelling.length > MAX_TEXT) throw new ResponseError("Bad spelling");
      const word = activity.target ?? r.word;
      if (typeof word !== "string" || !spellableLetters(word) || word.length > 60) {
        throw new ResponseError("Missing word to spell");
      }
      const target = spellableLetters(word);
      const { letters, unknown } = parseSpelling(r.spelling);
      // A digraph spelled as one (che, elle) is fine: compare the letters.
      const correct = letters === target && unknown.length === 0;
      let feedback: string | null = null;
      let errorTag: string | null = null;
      if (!correct) {
        if (unknown.length) {
          const english = unknown.filter((w) => ENGLISH_LETTER_NAMES.has(w));
          if (english.length) {
            feedback = `«${english[0]}» is an English letter name. In Spanish, say the Spanish names.`;
            errorTag = "nombre-letra-ingles";
          } else {
            feedback = `«${unknown[0]}» isn't a Spanish letter name.`;
          }
        } else if (target.includes("ñ") && letters === target.replace(/ñ/g, "n")) {
          feedback = "The ñ is its own letter, called eñe. Spelling it as ene changes the word.";
          errorTag = "ñ-omitida";
        } else {
          feedback = `That spells «${letters || "nothing yet"}», not «${target}».`;
        }
      }
      return { correct, expected: spellWithNames(word), feedback, errorTag };
    }
    case "form": {
      const r = response as Extract<ActivityResponse, { kind: "form" }>;
      if (!r.values || typeof r.values !== "object") throw new ResponseError("Bad form");
      const values = activity.fields.map((f) => {
        const v = r.values[f.id];
        if (typeof v !== "string" || v.length > 80) throw new ResponseError("Bad form");
        return tidy(v);
      });
      if (values.some((v) => !v)) throw new ResponseError("Empty field");
      const bad = values.find((v) => !isCapitalized(v));
      const correct = !bad;
      return {
        correct,
        expected: values.map(capitalize).join(" · "),
        feedback: bad
          ? `«${bad}» is a name, so each word starts with a capital letter, and only the first letter of ch or ll is a capital: ${capitalize(bad)}.`
          : null,
        errorTag: bad ? "mayuscula-nombre" : null,
      };
    }
    case "syllables": {
      const r = response as Extract<ActivityResponse, { kind: "syllables" }>;
      if (!Array.isArray(r.parts) || r.parts.length === 0 || r.parts.length > 12 || !r.parts.every((p) => typeof p === "string" && p.length > 0)) {
        throw new ResponseError("Bad syllables");
      }
      const lower = (t: string) => t.normalize("NFC").toLocaleLowerCase("es");
      if (lower(r.parts.join("")) !== lower(activity.word)) throw new ResponseError("Those aren't the word's letters");
      const expectedParts = syllablesOf(activity);
      const stressed = stressIndex(activity.word, expectedParts);
      const splitRight = r.parts.length === expectedParts.length && r.parts.every((p, i) => lower(p) === lower(expectedParts[i]!));
      if (activity.markStress && (r.stress === undefined || !Number.isInteger(r.stress) || r.stress < 0 || r.stress >= r.parts.length)) {
        throw new ResponseError("Tap the strong syllable");
      }
      const stressRight = !activity.markStress || (splitRight && r.stress === stressed);
      const expected = activity.markStress ? withStress(expectedParts, stressed) : expectedParts.join("-");
      if (!splitRight) {
        return { correct: false, expected, feedback: splitFeedback(lower(activity.word), expectedParts.map(lower), r.parts.map(lower)), errorTag: "silabeo" };
      }
      if (!stressRight) {
        return { correct: false, expected, feedback: "The split is right. The strong syllable: an accent mark shows it; with no mark, a word ending in a vowel, *n* or *s* is strong on the second-to-last syllable, any other on the last.", errorTag: "tonica" };
      }
      return { correct: true, expected, feedback: null, errorTag: null };
    }
    case "discriminate": {
      const r = response as Extract<ActivityResponse, { kind: "discriminate" }>;
      if (typeof r.same !== "boolean") throw new ResponseError("Bad answer");
      const correct = r.same === activity.same;
      return {
        correct,
        expected: activity.same ? "The same word" : `Different: ${activity.pair[0]} · ${activity.pair[1]}`,
        feedback: null,
        errorTag: correct ? null : "discriminacion",
      };
    }
    case "speak": {
      const r = response as Extract<ActivityResponse, { kind: "speak" }>;
      if (!Array.isArray(r.met) || r.met.length > activity.criteria.length || typeof r.recorded !== "boolean") throw new ResponseError("Bad answer");
      if (!r.met.every((m) => (activity.criteria as string[]).includes(m))) throw new ResponseError("Unknown criterion");
      const missing = activity.criteria.filter((c) => !r.met.includes(c));
      const first = missing[0] ? SPEAK_CRITERIA[missing[0]] : null;
      return {
        correct: missing.length === 0,
        expected: activity.text,
        feedback: first ? `Something to try next time: ${first.tip}` : null,
        errorTag: first?.errorTag ?? null,
      };
    }
  }
}

/** Says which rule a wrong split broke, at the learner's level. */
function splitFeedback(word: string, expected: string[], given: string[]): string {
  const teams = ["ch", "ll", "rr", "qu", "gu"];
  const cut = (parts: string[]) => {
    const out = new Set<number>();
    let n = 0;
    for (const p of parts.slice(0, -1)) out.add((n += p.length));
    return out;
  };
  const g = cut(given);
  for (const at of g) {
    if (teams.includes(word.slice(at - 1, at + 1))) return `*${word.slice(at - 1, at + 1)}* is one sound: it never splits.`;
  }
  const e = cut(expected);
  for (const at of e) {
    if (!g.has(at)) return "Every syllable has a vowel. One consonant between vowels goes with the next vowel; two usually split, one each way; *pl, br, tr*… stay together.";
  }
  return "Too many cuts: every syllable needs a vowel, and some vowels go together (*ai, ue, io*…).";
}

/** Small words inside names that stay lower case (de la Cruz, del Río). */
const NAME_PARTICLES = new Set(["de", "del", "la", "las", "los", "y"]);

/** Each word of a name starts with one capital; a digraph keeps its second letter small. */
export function isCapitalized(name: string): boolean {
  const words = name.split(/[\s-]+/).filter(Boolean);
  if (!words.length) return false;
  return words.every((w, i) => {
    if (i > 0 && NAME_PARTICLES.has(w)) return true;
    const first = w[0];
    if (first !== first.toLocaleUpperCase("es") || first === first.toLocaleLowerCase("es")) return false;
    // «CHihuahua», «LLano»: only the first letter of a digraph is a capital.
    if (/^(CH|LL)/.test(w) && w.length > 2 && w !== w.toLocaleUpperCase("es")) return false;
    return true;
  });
}

function capitalize(name: string): string {
  return name
    .split(" ")
    .map((w, i) => (i > 0 && NAME_PARTICLES.has(w.toLocaleLowerCase("es")) ? w.toLocaleLowerCase("es") : w.charAt(0).toLocaleUpperCase("es") + w.slice(1).toLocaleLowerCase("es")))
    .join(" ");
}

const ENGLISH_LETTER_NAMES = new Set(["bee", "see", "dee", "ee", "ef", "gee", "aitch", "eye", "jay", "kay", "el", "em", "en", "pee", "queue", "ar", "es", "tee", "you", "vee", "double", "ex", "why", "zed", "zee"]);

/** Recognises the Unit 1 error patterns (Tarjeta 05 U01.L10: tagged for reinforcement). */
function commonSlip(given: string, expected: string, caseSensitive: boolean): { feedback: string | null; errorTag: string | null } {
  const g = tidy(given);
  const e = tidy(expected);
  if (!g) return { feedback: null, errorTag: null };
  if (e.includes("ñ") || e.includes("Ñ")) {
    const withoutTilde = e.replace(/ñ/g, "n").replace(/Ñ/g, "N");
    if (same(g, withoutTilde, caseSensitive)) {
      return { feedback: "Almost: it needs ñ, not n. They are different letters, and swapping them changes the word.", errorTag: "ñ-omitida" };
    }
  }
  if (caseSensitive && g.toLocaleLowerCase("es") === e.toLocaleLowerCase("es")) {
    return { feedback: "The letters are right; check which ones are capitals.", errorTag: "mayuscula" };
  }
  const bare = (s: string) => s.normalize("NFD").replace(/[́̈]/g, "").normalize("NFC");
  if (bare(g).toLocaleLowerCase("es") === bare(e).toLocaleLowerCase("es")) {
    return { feedback: "The letters are right, but the accent mark is part of the spelling here: it stays, even on capitals.", errorTag: "tilde" };
  }
  return { feedback: null, errorTag: null };
}

/** Unit 4 punctuation slips: a missing opening sign, or a full stop after ? or !. */
function punctuationSlip(given: string, expected: string): { feedback: string; errorTag: string } | null {
  const g = tidy(given, true);
  const e = tidy(expected, true);
  if (/[?!]\.$/.test(g)) return { feedback: "No full stop after *?* or *!*: the sign already ends the sentence.", errorTag: "signo-punto" };
  if ((e.includes("¿") && !g.includes("¿")) || (e.includes("¡") && !g.includes("¡"))) {
    return { feedback: "Spanish opens questions with *¿* and exclamations with *¡*, where the question or exclamation starts.", errorTag: "signo-apertura" };
  }
  if ((e.includes("?") && !g.includes("?")) || (e.includes("!") && !g.includes("!"))) {
    return { feedback: "The closing sign is needed too: *¿…?*, *¡…!*.", errorTag: "signo-cierre" };
  }
  return null;
}
