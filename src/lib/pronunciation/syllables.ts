// Spanish syllables and stress, by rule (Tarjeta 07; docs/SOBREMESA_CURRICULO_DE_PRONUNCIACION.md §3.6–3.7).
//
// Orthographic syllabification as the RAE/ASALE Ortografía (2010) gives it,
// with one Mexican choice: «tl» stays together (a-tle-ta), as in U02.L10.
// Used to check content (every syllable answer and every accent mark in the
// Taller de sonidos) and to grade "split into syllables" answers.
//
// Known limits, on purpose: prefixes (sub-ra-yar) and an «h» between vowels
// (prohi-bir, ahu-ma-do) are not handled; content that needs them declares
// its syllables and the validator skips the word (see `RULE_EXCEPTIONS`).
// Pure functions, no dependencies: safe in the browser and on the server.

const STRONG = new Set(["a", "e", "o", "á", "é", "ó"]);
const WEAK = new Set(["i", "u", "ü"]);
const ACCENTED_WEAK = new Set(["í", "ú"]);
const ACCENTED = new Set(["á", "é", "í", "ó", "ú"]);
const VOWELS = new Set([...STRONG, ...WEAK, ...ACCENTED_WEAK]);

/** Consonant + l/r pairs that never split (plus Mexican tl). */
const CLUSTERS = new Set(["pl", "bl", "cl", "gl", "fl", "kl", "pr", "br", "tr", "dr", "cr", "gr", "fr", "kr", "tl"]);

interface Unit {
  text: string;
  vowel: boolean;
}

/** Letters grouped into sound units: digraphs and silent-u teams are one consonant. */
function units(word: string): Unit[] {
  const w = word.normalize("NFC").toLocaleLowerCase("es");
  const out: Unit[] = [];
  let i = 0;
  while (i < w.length) {
    const two = w.slice(i, i + 2);
    const next = w[i + 2];
    if (two === "ch" || two === "ll" || two === "rr") {
      out.push({ text: w.slice(i, i + 2), vowel: false });
      i += 2;
      continue;
    }
    // que, qui, gue, gui: the u is silent and belongs to the consonant.
    if ((two === "qu" || two === "gu") && next !== undefined && "eéií".includes(next)) {
      out.push({ text: w.slice(i, i + 2), vowel: false });
      i += 2;
      continue;
    }
    const ch = w[i]!;
    if (ch === "y") {
      // y is a vowel at the end of a word or before a consonant (hoy, rey, muy); otherwise a consonant.
      const after = w[i + 1];
      const isVowel = after === undefined || !VOWELS.has(after);
      out.push({ text: ch, vowel: isVowel && i > 0 });
      i += 1;
      continue;
    }
    out.push({ text: ch, vowel: VOWELS.has(ch) });
    i += 1;
  }
  return out;
}

function isStrong(v: string) {
  return STRONG.has(v);
}

/** Two adjacent vowels stay in one syllable (diphthong) or split (hiatus). */
function joins(a: string, b: string): boolean {
  const weakA = WEAK.has(a) || a === "y";
  const weakB = WEAK.has(b) || b === "y";
  if (isStrong(a) && isStrong(b)) return false; // le-er, ca-os
  if (ACCENTED_WEAK.has(a) || ACCENTED_WEAK.has(b)) return false; // dí-a, ba-úl
  if (weakA && weakB) return a !== b; // ui, iu (cui-dar); ii, uu split (chi-i-ta)
  return true; // ai, ei, ia, ue…
}

/** The word split into syllables, keeping its original letters. Lower case. */
export function syllabify(word: string): string[] {
  const us = units(word);
  if (us.length === 0) return [];
  // Nuclei: runs of vowel units that join.
  type Piece = { kind: "V" | "C"; text: string };
  const pieces: Piece[] = [];
  for (const u of us) {
    const last = pieces[pieces.length - 1];
    if (u.vowel && last?.kind === "V") {
      const prev = last.text[last.text.length - 1]!;
      // A triphthong (weak + strong + weak) joins too: each pair joins.
      if (joins(prev, u.text)) {
        last.text += u.text;
        continue;
      }
    }
    pieces.push({ kind: u.vowel ? "V" : "C", text: u.text });
  }
  // Distribute consonants between nuclei.
  const syllables: string[] = [];
  let onset: string[] = [];
  let current = "";
  const nucleusIdx = pieces.map((p, i) => (p.kind === "V" ? i : -1)).filter((i) => i >= 0);
  if (nucleusIdx.length === 0) return [word.toLocaleLowerCase("es")];
  // Leading consonants belong to the first syllable.
  let i = 0;
  for (; i < nucleusIdx[0]!; i++) onset.push(pieces[i]!.text);
  for (let n = 0; n < nucleusIdx.length; n++) {
    const v = nucleusIdx[n]!;
    current = onset.join("") + pieces[v]!.text;
    const nextV = nucleusIdx[n + 1];
    const between = pieces.slice(v + 1, nextV ?? pieces.length).map((p) => p.text);
    if (nextV === undefined) {
      syllables.push(current + between.join(""));
      break;
    }
    const k = splitPoint(between);
    syllables.push(current + between.slice(0, k).join(""));
    onset = between.slice(k);
  }
  return syllables;
}

/** How many of the consonants between two vowels stay with the first syllable. */
function splitPoint(cons: string[]): number {
  const n = cons.length;
  if (n <= 1) return 0;
  const lastTwo = cons.slice(-2).join("");
  const pairs = n >= 2 && CLUSTERS.has(lastTwo);
  if (n === 2) return pairs ? 0 : 1;
  if (n === 3) return pairs ? 1 : 2;
  return n - 2; // ins-tr? (4: cons-truir → 2|2)
}

/** Index (0-based) of the stressed syllable, by the written accent or the default rule. */
export function stressIndex(word: string, syllables = syllabify(word)): number {
  const marked = syllables.findIndex((s) => [...s].some((c) => ACCENTED.has(c)));
  if (marked >= 0) return marked;
  if (syllables.length === 1) return 0;
  const w = word.normalize("NFC").toLocaleLowerCase("es");
  const last = w[w.length - 1]!;
  const endsVowelNS = "aeiou".includes(last) || last === "n" || last === "s";
  return endsVowelNS ? syllables.length - 2 : syllables.length - 1;
}

export type StressClass = "aguda" | "llana" | "esdrujula" | "sobresdrujula";

/** Where the stress falls, counted from the end. */
export function stressClass(syllableCount: number, stressed: number): StressClass {
  const fromEnd = syllableCount - 1 - stressed;
  return fromEnd === 0 ? "aguda" : fromEnd === 1 ? "llana" : fromEnd === 2 ? "esdrujula" : "sobresdrujula";
}

/** Monosyllables that take a mark to tell them apart (tilde diacrítica). */
export const DIACRITIC_MONOSYLLABLES = new Set(["él", "tú", "mí", "sí", "té", "dé", "sé", "más", "qué", "quién", "cuál", "cuán", "cómo", "dónde", "cuándo", "cuánto"]);
/** Interrogatives and exclamatives that take a mark (also when not one syllable). */
const INTERROGATIVES = new Set(["qué", "quién", "quiénes", "cuál", "cuáles", "cómo", "dónde", "adónde", "cuándo", "cuánto", "cuánta", "cuántos", "cuántas"]);

/**
 * Whether the word's accent mark (or its absence) follows the general rules,
 * given where the stress really is. Returns a reason when it doesn't.
 */
export function checkAccentMark(word: string, stressedSyllable?: number): { ok: true } | { ok: false; reason: string } {
  const w = word.normalize("NFC").toLocaleLowerCase("es");
  const syl = syllabify(w);
  const markedAt = syl.findIndex((s) => [...s].some((c) => ACCENTED.has(c)));
  const hasMark = markedAt >= 0;
  if (hasMark && (DIACRITIC_MONOSYLLABLES.has(w) || INTERROGATIVES.has(w))) return { ok: true };
  if (hasMark && syl.length === 1) return { ok: false, reason: "one-syllable words take no mark unless it tells two words apart" };
  // Hiatus with a stressed i/u: always marked.
  const hiatusMark = syl.some((s) => /[íú]/.test(s)) && /[íú]h?[aeoáéó]|[aeoáéó]h?[íú]/.test(w);
  if (hiatusMark) return { ok: true };
  const stressed = stressedSyllable ?? (hasMark ? markedAt : undefined);
  if (stressed === undefined) return { ok: true }; // no mark and no data: nothing to check
  const bare = w.normalize("NFD").replace(/[́]/g, "").normalize("NFC");
  const byRule = stressIndex(bare, syllabify(bare));
  const needsMark = stressed !== byRule;
  if (needsMark && !hasMark) return { ok: false, reason: `stress on syllable ${stressed + 1} needs a mark` };
  if (!needsMark && hasMark) return { ok: false, reason: "the rule already puts the stress there: no mark" };
  if (hasMark && markedAt !== stressed) return { ok: false, reason: "the mark is not on the stressed syllable" };
  return { ok: true };
}

/**
 * Words the rules above split wrongly (prefixes, «h» between vowels). Content
 * that uses them must declare its syllables; the checks skip these words.
 */
export const RULE_EXCEPTIONS = new Set(["subrayar", "subrogar", "prohibir", "ahumado", "rehusar", "transatlántico"]);
