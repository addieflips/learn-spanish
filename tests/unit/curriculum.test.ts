// Lesson content (Unit 1) and grading: the content is consistent with the
// curriculum rules, every answer key passes its own grader, and the grader
// recognises the Unit 1 error patterns.
import { describe, expect, test } from "vitest";
import { LESSONS, UNITS } from "~/lib/curriculum";
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import { grade, isCapitalized } from "~/lib/curriculum/grade";
import { ALPHABET, letterForName, parseSpelling, spellWithNames } from "~/lib/curriculum/letters";
import { isGraded, type GradedActivity } from "~/lib/curriculum/types";
import { ACTIVITY_TYPES } from "~/lib/vocabulary/mastery";

const activities = LESSONS.flatMap(({ lesson }) => lesson.activities.map((a) => ({ lesson, a })));

describe("Unit 1 content", () => {
  test("has the ten lessons of the curriculum, in order", () => {
    expect(UNITS[0].lessons.map((l) => l.id)).toEqual([
      "U01.L01", "U01.L02", "U01.L03", "U01.L04", "U01.L05", "U01.L06", "U01.L07", "U01.L08", "U01.L09", "U01.L10",
    ]);
  });

  test("activity ids are unique and belong to their lesson", () => {
    const ids = activities.map(({ a }) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const { lesson, a } of activities) expect(a.id.startsWith(`${lesson.id}.`)).toBe(true);
  });

  test("every lesson starts by teaching and ends with a wrap-up", () => {
    for (const { lesson } of LESSONS) {
      expect(lesson.activities[0].kind).toBe("explain");
      expect(lesson.activities.at(-1)!.kind).toBe("wrapup");
      expect(lesson.activities.length).toBeLessThanOrEqual(16); // 3–10 minutes (Blueprint §5.1)
    }
  });

  test("every graded activity names a known concept, activity type and direction", () => {
    for (const { a } of activities) {
      if (a.kind === "explain") for (const c of a.concepts) expect(CURRICULUM_CONCEPTS_BY_ID.has(c)).toBe(true);
      if (!isGraded(a)) continue;
      expect(CURRICULUM_CONCEPTS_BY_ID.has(a.concept), a.id).toBe(true);
      const type = ACTIVITY_TYPES[a.activityType];
      expect(type, a.id).toBeDefined();
      expect(type.directions, a.id).toContain(a.direction);
    }
  });

  test("choice activities never count toward mastery; every lesson has independent work that can", () => {
    for (const { a } of activities) {
      if (a.kind === "choice") expect(ACTIVITY_TYPES[a.activityType].counts, a.id).toBe(false);
      if (a.kind === "order") expect(ACTIVITY_TYPES[a.activityType].counts, a.id).toBe(false);
      if (a.kind === "type" && a.model) expect(a.activityType, a.id).toBe("GU");
    }
    for (const { lesson } of LESSONS) {
      const counting = lesson.activities.filter((a) => isGraded(a) && ACTIVITY_TYPES[a.activityType].counts);
      expect(counting.length, lesson.id).toBeGreaterThan(0);
    }
  });

  test("audio-planned activities are not recorded as dictation until audio exists", () => {
    for (const { a } of activities) if (isGraded(a) && a.audioPlanned) expect(a.activityType, a.id).not.toBe("DI");
  });

  test("every answer key passes its own grader", () => {
    for (const { a } of activities) {
      if (!isGraded(a)) continue;
      const g = a as GradedActivity;
      switch (g.kind) {
        case "choice":
          expect(grade(g, { kind: "choice", choice: g.answer }).correct, g.id).toBe(true);
          for (let i = 0; i < g.options.length; i++) if (i !== g.answer) expect(grade(g, { kind: "choice", choice: i }).correct).toBe(false);
          break;
        case "type":
          for (const answer of g.answers) expect(grade(g, { kind: "type", text: answer }).correct, g.id).toBe(true);
          for (const w of g.wrong ?? []) expect(grade(g, { kind: "type", text: w.answer }).correct, g.id).toBe(false);
          break;
        case "order":
          expect(grade(g, { kind: "order", items: g.items }).correct, g.id).toBe(true);
          expect(grade(g, { kind: "order", items: [...g.items].reverse() }).correct).toBe(false);
          break;
        case "spell": {
          const word = g.target ?? "Valeria";
          expect(grade(g, { kind: "spell", word, spelling: spellWithNames(word) }).correct, g.id).toBe(true);
          break;
        }
        case "form":
          expect(grade(g, { kind: "form", values: Object.fromEntries(g.fields.map((f) => [f.id, "Puebla"])) }).correct).toBe(true);
          break;
      }
    }
  });
});

describe("letter names", () => {
  test("27 letters, each with a name", () => {
    expect(ALPHABET).toHaveLength(27);
    expect(ALPHABET.map((l) => l.letter).join("")).toBe("abcdefghijklmnñopqrstuvwxyz");
  });

  test("norm and Mexican names both work", () => {
    expect(letterForName("uve")).toBe("v");
    expect(letterForName("ve chica")).toBe("v");
    expect(letterForName("i griega")).toBe("y");
    expect(letterForName("ye")).toBe("y");
    expect(letterForName("doble u")).toBe("w");
    expect(letterForName("be grande")).toBe("b");
    expect(letterForName("Eñe")).toBe("ñ");
  });

  test("spellings are read with commas, clarifiers and digraph names", () => {
    expect(parseSpelling("Ve chica, a, ele, e, ere, i, a")).toEqual({ letters: "valeria", unknown: [] });
    expect(parseSpelling("uve, doble u")).toEqual({ letters: "vw", unknown: [] });
    expect(parseSpelling("jota, a, con ve chica, i, e, erre").letters).toBe("javier");
    expect(parseSpelling("ce hache a ve e zeta").letters).toBe("chavez");
    expect(parseSpelling("che, a, ve, e, zeta").letters).toBe("chavez");
    expect(parseSpelling("jay, a, vee").unknown).toEqual(["jay", "vee"]);
  });
});

describe("grading", () => {
  const spellJavier = LESSONS.flatMap(({ lesson }) => lesson.activities).find((a) => a.id === "U01.L09.a09") as GradedActivity;
  const spellOwn = LESSONS.flatMap(({ lesson }) => lesson.activities).find((a) => a.id === "U01.L09.a08") as GradedActivity;
  const pena = LESSONS.flatMap(({ lesson }) => lesson.activities).find((a) => a.id === "U01.L06.a04") as GradedActivity;
  const chihuahua = LESSONS.flatMap(({ lesson }) => lesson.activities).find((a) => a.id === "U01.L06.a07") as GradedActivity;

  test("spelling accepts the Mexican names and catches English ones", () => {
    expect(grade(spellJavier, { kind: "spell", spelling: "jota, a, ve chica, i, e, ere" }).correct).toBe(true);
    expect(grade(spellJavier, { kind: "spell", spelling: "jota, a, be grande, i, e, erre" }).correct).toBe(false);
    const english = grade(spellJavier, { kind: "spell", spelling: "jay, a, vee, i, e, ar" });
    expect(english).toMatchObject({ correct: false, errorTag: "nombre-letra-ingles" });
  });

  test("spelling your own name must match the name you wrote", () => {
    expect(grade(spellOwn, { kind: "spell", word: "Begoña", spelling: "be, e, ge, o, eñe, a" }).correct).toBe(true);
    expect(grade(spellOwn, { kind: "spell", word: "Begoña", spelling: "be, e, ge, o, ene, a" })).toMatchObject({ correct: false, errorTag: "ñ-omitida" });
    expect(grade(spellOwn, { kind: "spell", word: "José", spelling: "jota, o, ese, e" }).correct).toBe(true);
    expect(() => grade(spellOwn, { kind: "spell", spelling: "a" })).toThrow();
  });

  test("ñ and capitals matter where they are the objective", () => {
    expect(grade(pena, { kind: "type", text: "PENA" })).toMatchObject({ correct: false, errorTag: "ñ-omitida" });
    expect(grade(pena, { kind: "type", text: "peña" })).toMatchObject({ correct: false, errorTag: "mayuscula" });
    expect(grade(pena, { kind: "type", text: " PEÑA " }).correct).toBe(true);
    expect(grade(chihuahua, { kind: "type", text: "CHihuahua" })).toMatchObject({ correct: false, errorTag: "digrafo-mayuscula" });
  });

  test("a name starts with a capital; small linking words may stay small", () => {
    expect(isCapitalized("Ana")).toBe(true);
    expect(isCapitalized("ana")).toBe(false);
    expect(isCapitalized("Ciudad de México")).toBe(true);
    expect(isCapitalized("CHihuahua")).toBe(false);
    expect(isCapitalized("CHIHUAHUA")).toBe(true);
    expect(isCapitalized("Llano")).toBe(true);
  });

  test("answers that don't fit the activity are refused", () => {
    expect(() => grade(pena, { kind: "choice", choice: 0 })).toThrow();
    expect(() => grade(spellJavier, { kind: "spell", spelling: "x".repeat(300) })).toThrow();
  });
});
