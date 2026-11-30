// Grading lesson answers. Pure functions, run on the server (S6: activities
// that count are corrected on the server, never trusted from the browser).
import type { GradedActivity } from "./types";
import { parseSpelling, spellWithNames, spellableLetters } from "./letters";

/** What the browser sends for each kind of activity. */
export type ActivityResponse =
  | { kind: "choice"; choice: number }
  | { kind: "type"; text: string }
  | { kind: "order"; items: string[] }
  | { kind: "spell"; spelling: string; word?: string }
  | { kind: "form"; values: Record<string, string> };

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

/** Whitespace tidied; quotes and final full stops are not part of the answer. */
function tidy(text: string): string {
  return text
    .normalize("NFC")
    .replace(/[“”«»"]/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/[.!]+$/, "")
    .trim();
}

function same(a: string, b: string, caseSensitive: boolean): boolean {
  return caseSensitive ? tidy(a) === tidy(b) : tidy(a).toLocaleLowerCase("es") === tidy(b).toLocaleLowerCase("es");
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
      if (typeof r.text !== "string" || r.text.length > MAX_TEXT) throw new ResponseError("Bad answer");
      const caseSensitive = !!activity.caseSensitive;
      const correct = activity.answers.some((a) => same(r.text, a, caseSensitive));
      if (correct) return { correct, expected: activity.answers[0], feedback: null, errorTag: null };
      const known = activity.wrong?.find((w) => same(r.text, w.answer, caseSensitive));
      if (known) return { correct, expected: activity.answers[0], feedback: known.feedback, errorTag: known.tag ?? null };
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
  }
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
