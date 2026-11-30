// Spanish letter names (Unit 1). The 27 letters of the modern alphabet
// (Ortografía RAE-ASALE 2010) with the names recommended by the norm, plus the
// names commonly heard in Mexico, which are also correct (Tarjeta 05 U01 §G).

export interface LetterName {
  letter: string;
  /** Recommended name first, then other accepted names. */
  names: string[];
  /** Mexican usage worth showing next to the norm. */
  mexican?: string[];
  /** Pronunciation guide in the project's respelling (README). */
  say: string;
}

export const ALPHABET: LetterName[] = [
  { letter: "a", names: ["a"], say: "ah" },
  { letter: "b", names: ["be", "be grande", "be larga", "be alta"], mexican: ["be grande", "be larga"], say: "beh" },
  { letter: "c", names: ["ce"], say: "seh" },
  { letter: "d", names: ["de"], say: "deh" },
  { letter: "e", names: ["e"], say: "eh" },
  { letter: "f", names: ["efe"], say: "EH-feh" },
  { letter: "g", names: ["ge"], say: "heh" },
  { letter: "h", names: ["hache"], say: "AH-cheh" },
  { letter: "i", names: ["i", "i latina"], say: "ee" },
  { letter: "j", names: ["jota"], say: "HOH-tah" },
  { letter: "k", names: ["ka"], say: "kah" },
  { letter: "l", names: ["ele"], say: "EH-leh" },
  { letter: "m", names: ["eme"], say: "EH-meh" },
  { letter: "n", names: ["ene"], say: "EH-neh" },
  { letter: "ñ", names: ["eñe"], say: "EH-nyeh" },
  { letter: "o", names: ["o"], say: "oh" },
  { letter: "p", names: ["pe"], say: "peh" },
  { letter: "q", names: ["cu"], say: "koo" },
  { letter: "r", names: ["erre", "ere"], say: "EH-rreh" },
  { letter: "s", names: ["ese"], say: "EH-seh" },
  { letter: "t", names: ["te"], say: "teh" },
  { letter: "u", names: ["u"], say: "oo" },
  {
    letter: "v",
    names: ["uve", "ve", "ve chica", "ve corta", "ve baja", "ve chiquita"],
    mexican: ["ve chica", "ve corta"],
    say: "OO-beh",
  },
  {
    letter: "w",
    names: ["uve doble", "doble u", "doble ve", "doble uve", "ve doble"],
    mexican: ["doble u", "doble ve"],
    say: "OO-beh DOH-bleh",
  },
  { letter: "x", names: ["equis"], say: "EH-kees" },
  { letter: "y", names: ["ye", "i griega"], mexican: ["i griega"], say: "yeh" },
  { letter: "z", names: ["zeta"], say: "SEH-tah" },
];

/**
 * Names for two letters spelled as one sound. The norm spells digraphs letter
 * by letter (ce, hache), but many speakers say che, elle or doble ele; both are
 * accepted when spelling.
 */
const PAIR_NAMES: Record<string, string> = {
  che: "ch",
  elle: "ll",
  "doble ele": "ll",
  "doble erre": "rr",
};

const NAME_TO_LETTERS = new Map<string, string>();
for (const l of ALPHABET) for (const n of l.names) NAME_TO_LETTERS.set(n, l.letter);
for (const [n, pair] of Object.entries(PAIR_NAMES)) NAME_TO_LETTERS.set(n, pair);
const LONGEST_NAME_WORDS = Math.max(...[...NAME_TO_LETTERS.keys()].map((n) => n.split(" ").length));

/** The letter a name stands for (e.g. «jota» → j, «i griega» → y), or null. */
export function letterForName(name: string): string | null {
  return NAME_TO_LETTERS.get(normalizeName(name)) ?? null;
}

function normalizeName(text: string): string {
  return text
    .toLowerCase()
    .replace(/[áàä]/g, "a")
    .replace(/[éèë]/g, "e")
    .replace(/[íìï]/g, "i")
    .replace(/[óòö]/g, "o")
    .replace(/[úùü]/g, "u")
    .replace(/\s+/g, " ")
    .trim();
}

/** Spelling clarifiers said before a letter name: «con hache», «es con be grande». */
const FILLER = new Set(["con", "es", "se", "escribe", "y"]);

/**
 * Reads a spelling written with letter names («ve chica, a, ele, e») and
 * returns the letters it spells («vale»). Unknown words are returned in
 * `unknown`, so feedback can point at them.
 */
export function parseSpelling(text: string): { letters: string; unknown: string[] } {
  // Commas (or other separators) split letters for sure: «uve, doble u» is v + w,
  // not «uve doble» + u. Inside each piece, the longest name wins.
  let letters = "";
  const unknown: string[] = [];
  for (const piece of text.split(/[,;./·:\n]+|\s[-–—]\s/)) {
    const part = parsePiece(piece);
    letters += part.letters;
    unknown.push(...part.unknown);
  }
  return { letters, unknown };
}

function parsePiece(text: string): { letters: string; unknown: string[] } {
  const words = normalizeName(text.replace(/[-–—]+/g, " ")).split(" ").filter(Boolean);
  let letters = "";
  const unknown: string[] = [];
  let i = 0;
  while (i < words.length) {
    let matched = false;
    for (let size = Math.min(LONGEST_NAME_WORDS, words.length - i); size >= 1; size--) {
      const phrase = words.slice(i, i + size).join(" ");
      const letter = NAME_TO_LETTERS.get(phrase);
      if (letter) {
        letters += letter;
        i += size;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    if (!FILLER.has(words[i])) unknown.push(words[i]);
    i++;
  }
  return { letters, unknown };
}

/**
 * A word reduced to the letters one spells aloud: lower case, accents off
 * (an accent is not a separate letter name), ñ kept, spaces and hyphens gone.
 */
export function spellableLetters(word: string): string {
  return word
    .toLowerCase()
    .normalize("NFD")
    .replace(/ñ/g, "ñ")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-zñ]/g, "");
}

/** A correct spelling of a word with the recommended names, for feedback. */
export function spellWithNames(word: string): string {
  return [...spellableLetters(word)]
    .map((ch) => ALPHABET.find((l) => l.letter === ch)?.names[0] ?? ch)
    .join(", ");
}
