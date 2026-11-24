// Checking typed answers. Lenient about what doesn't matter for meaning
// (case, punctuation, extra spaces), honest about accents: a missing accent
// is accepted but pointed out, because in Spanish it can change the word.

export type CheckResult =
  | { ok: true; accentsOnly: boolean; matched: string }
  | { ok: false; closest: string };

function basic(text: string) {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[¿?¡!.,;:"“”«»()…]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripAccents(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-̂̄-ͯ]/g, "") // keep ñ (n + U+0303 tilde)
    .normalize("NFC");
}

/** Score for an answer that is right except for accents: credit, but not full credit. */
export const ACCENT_ONLY_SCORE = 0.75;

export function checkTyped(input: string, accepted: string[], { strictAccents = false } = {}): CheckResult {
  const given = basic(input);
  for (const answer of accepted) {
    if (basic(answer) === given) return { ok: true, accentsOnly: false, matched: answer };
  }
  if (!strictAccents) {
    for (const answer of accepted) {
      if (stripAccents(basic(answer)) === stripAccents(given)) return { ok: true, accentsOnly: true, matched: answer };
    }
  }
  return { ok: false, closest: accepted[0] ?? "" };
}

/** True when two sentences differ only in accents (so the accent is the point). */
export function differOnlyInAccents(a: string, b: string) {
  return basic(a) !== basic(b) && stripAccents(basic(a)) === stripAccents(basic(b));
}

/** Same comparison for spoken input, where accents and punctuation never come through. */
export function sameWords(heard: string, target: string) {
  const a = stripAccents(basic(heard));
  const b = stripAccents(basic(target));
  if (a === b) return 1;
  const aw = a.split(" ");
  const bw = b.split(" ");
  const hits = bw.filter((w) => aw.includes(w)).length;
  return hits / Math.max(bw.length, 1);
}

/** Deterministic shuffle so server and browser render the same order. */
export function seededShuffle<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909);
    const j = Math.abs(h) % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  // Never hand back the answer already in order when it could be shuffled.
  if (out.length > 1 && out.every((v, i) => v === items[i])) out.push(out.shift()!);
  return out;
}
