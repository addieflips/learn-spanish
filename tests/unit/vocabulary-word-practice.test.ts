// Review for saved words (Tarjeta 06, 3 Dec 2026): a written recall built from
// the catalogue, so a saved word comes back with no deck.
import { describe, expect, test } from "vitest";
import { grade } from "~/lib/curriculum/grade";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { ACTIVITY_TYPES } from "~/lib/vocabulary/mastery";
import { canPractise, isSavedRef, savedRef, wordActivity } from "~/lib/vocabulary/word-practice";

const cat = vocabularyCatalogue();
const sense = (es: string) => cat.meanings.find((m) => m.es === es && !cat.aliases.has(m.id))!;
const answer = (id: string, text: string) => grade(wordActivity(cat, id)!, { kind: "type", text });

describe("saved word activities", () => {
  test("in one of the word's own sentences when it appears there, and recorded as productive recall that counts", () => {
    const a = wordActivity(cat, sense("señor").id)!;
    expect(a).toMatchObject({ kind: "type", activityType: "TS", direction: "productiva", id: savedRef(sense("señor").id) });
    expect(a.cue).toContain("___");
    expect(a.prompt).toMatch(/^Complete in Spanish: “.+”$/);
    expect(ACTIVITY_TYPES.TS.counts).toBe(true);
    expect(isSavedRef(a.id)).toBe(true);
    expect(answer(sense("señor").id, "señor").correct).toBe(true);
    expect(answer(sense("señor").id, "senor").correct).toBe(false); // the ñ matters, as in lessons
  });

  test("only the form the sentence needs", () => {
    const m = sense("mexicano / mexicana");
    const a = wordActivity(cat, m.id)!;
    expect(a.answers).toHaveLength(1);
    expect(a.cue!.replace("___", a.answers[0])).toBe(cat.examples.find((e) => e.meaningId === m.id && e.es.includes(a.answers[0]))!.es);
  });

  test("from its meaning when no sentence has it as written, with other words for the same thing accepted", () => {
    const m = sense("tener hambre");
    const a = wordActivity(cat, m.id)!;
    expect(a.cue).toBeUndefined();
    expect(a.prompt).toBe(`How do you say “${m.en}” in Spanish?`);
    expect(answer(m.id, "tener hambre").correct).toBe(true);
    // A word that also means this counts, with a note naming the saved word.
    const withSynonym = cat.meanings.map((x) => wordActivity(cat, x.id)).find((x) => x && !x.cue && x.accepted?.length)!;
    const other = withSynonym.accepted![0];
    const graded = grade(withSynonym, { kind: "type", text: other.answer });
    expect(graded.correct).toBe(true);
    expect(graded.feedback).toMatch(/^That's right too\. The word you saved is «.+»\.$/);
  });

  test("patterns with «…» and unknown senses can't be practised", () => {
    const pattern = cat.meanings.find((m) => /…|\.\.\./.test(m.es))!;
    expect(canPractise(cat, pattern.id)).toBe(false);
    expect(wordActivity(cat, pattern.id)).toBeNull();
    expect(wordActivity(cat, "no-such-sense")).toBeNull();
  });

  test("almost every published sense can come back, most of them in a sentence", () => {
    const senses = cat.meanings.filter((m) => !cat.aliases.has(m.id));
    const built = senses.map((m) => wordActivity(cat, m.id)).filter((a) => a !== null);
    expect(built.length / senses.length).toBeGreaterThan(0.95);
    expect(built.filter((a) => a!.cue).length / built.length).toBeGreaterThan(0.6);
    for (const a of built) expect(a!.answers.every((x) => x.trim().length > 0), a!.id).toBe(true);
  });
});
