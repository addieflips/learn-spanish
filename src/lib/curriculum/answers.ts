// Helpers for writing answer keys. Pure functions, used by unit content.

const stripMarks = (text: string) =>
  text
    .normalize("NFD")
    // Accent marks and diaeresis, but not the tilde of ñ (a different letter).
    .replace(/([aeiouAEIOU])[́̈]/g, "$1")
    .normalize("NFC");

/**
 * Accepted spellings of a phrase before accent marks and ¿ ¡ are taught
 * (Unit 4): with and without them, and with or without commas. The first
 * form stays first, so it is the one shown as the expected answer.
 */
export function beforeAccents(...phrases: string[]): string[] {
  const out: string[] = [];
  const add = (s: string) => {
    const t = s.replace(/\s+/g, " ").trim();
    if (t && !out.includes(t)) out.push(t);
  };
  for (const phrase of phrases) {
    const forms = [phrase, phrase.replace(/[¿¡]/g, ""), phrase.replace(/[¿¡?!]/g, "")];
    for (const f of forms) {
      add(f);
      add(f.replace(/,/g, ""));
      add(stripMarks(f));
      add(stripMarks(f).replace(/,/g, ""));
    }
  }
  return out;
}
