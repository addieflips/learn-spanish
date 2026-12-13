// Lesson content and grading: the content is consistent with the curriculum
// rules, every answer key passes its own grader, and the grader recognises the
// Unit 1 error patterns.
import { describe, expect, test } from "vitest";
import { LESSONS, UNITS } from "~/lib/curriculum";
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import { grade, isCapitalized } from "~/lib/curriculum/grade";
import { notCopy } from "~/lib/curriculum/units/a1";
import { noCopyFrom } from "~/lib/curriculum/units/b2";
import { ALPHABET, letterForName, parseSpelling, spellWithNames } from "~/lib/curriculum/letters";
import { isGraded, type GradedActivity } from "~/lib/curriculum/types";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { ACTIVITY_TYPES } from "~/lib/vocabulary/mastery";

const activities = LESSONS.flatMap(({ lesson }) => lesson.activities.map((a) => ({ lesson, a })));

/** A curriculum concept (F02…) or a vocabulary card. */
const knownConcept = (id: string) => CURRICULUM_CONCEPTS_BY_ID.has(id) || vocabularyCatalogue().meaningsById.has(id);

const lessonIds = (unit: string, count: number) => Array.from({ length: count }, (_, i) => `${unit}.L${String(i + 1).padStart(2, "0")}`);

describe("lesson content", () => {
  test("units are in curriculum order, each with its lessons in order", () => {
    expect(UNITS.map((u) => u.id)).toEqual(["U01", "U02", "U03", "U04", "U05", "U06", "U07", "U08", "U09", "U10", "U11", "U12", "U13", "U14", "U15", "U16", "U17", "U18", "U19", "U20", "U21", "U22", "U23", "U24", "U25", "U26", "U27", "U28", "U29", "U30", "U31", "U32", "U33", "U34", "U35", "U36", "U37", "U38", "U39", "U40", "U41", "U42", "U43", "U44", "U45", "U46", "U47", "U48", "U49", "U50", "U51", "U52", "U53", "U54", "U55", "U56", "U57", "U58", "U59", "U60", "U61", "U62", "U63", "U64", "U65", "U66", "U67", "U68", "U69", "U70", "U71", "U72", "U73", "U74", "U75", "U76", "U77", "U78", "U79", "U80", "U81", "U82", "U83", "U84", "U85", "U86", "U87", "U88", "U89"]);
    expect(UNITS[0].lessons.map((l) => l.id)).toEqual(lessonIds("U01", 10));
    expect(UNITS[1].lessons.map((l) => l.id)).toEqual(lessonIds("U02", 11));
    // U03.L01–L05 and L08 are listening lessons: they wait for recorded audio.
    expect(UNITS[2].lessons.map((l) => l.id)).toEqual(["U03.L06", "U03.L07"]);
    expect(UNITS[2].note).toMatch(/recorded Mexican voices/);
    expect(UNITS[3].lessons.map((l) => l.id)).toEqual(lessonIds("U04", 10));
    // U05.L10 (Tarjeta 07: reading a word never seen) is taught before the course check, L09.
    expect(UNITS[4].lessons.map((l) => l.id)).toEqual([...lessonIds("U05", 8), "U05.L10", "U05.L09"]);
    expect(UNITS[5].lessons.map((l) => l.id)).toEqual(lessonIds("U06", 12));
    expect(UNITS[6].lessons.map((l) => l.id)).toEqual(lessonIds("U07", 11));
    expect(UNITS[7].lessons.map((l) => l.id)).toEqual(lessonIds("U08", 10));
    expect(UNITS[8].lessons.map((l) => l.id)).toEqual(lessonIds("U09", 8));
    expect(UNITS[9].lessons.map((l) => l.id)).toEqual(lessonIds("U10", 14));
    expect(UNITS[10].lessons.map((l) => l.id)).toEqual(lessonIds("U11", 13));
    expect(UNITS[11].lessons.map((l) => l.id)).toEqual(lessonIds("U12", 13));
    expect(UNITS[12].lessons.map((l) => l.id)).toEqual(lessonIds("U13", 14));
    expect(UNITS[13].lessons.map((l) => l.id)).toEqual(lessonIds("U14", 14));
    expect(UNITS[14].lessons.map((l) => l.id)).toEqual(lessonIds("U15", 12));
    expect(UNITS[15].lessons.map((l) => l.id)).toEqual(lessonIds("U16", 9));
    expect(UNITS[16].lessons.map((l) => l.id)).toEqual(lessonIds("U17", 8));
    expect(UNITS[17].lessons.map((l) => l.id)).toEqual(lessonIds("U18", 7));
    expect(UNITS[18].lessons.map((l) => l.id)).toEqual(lessonIds("U19", 8));
    expect(UNITS[19].lessons.map((l) => l.id)).toEqual(lessonIds("U20", 8));
    expect(UNITS[20].lessons.map((l) => l.id)).toEqual(lessonIds("U21", 8));
    expect(UNITS[21].lessons.map((l) => l.id)).toEqual(lessonIds("U22", 7));
    expect(UNITS[22].lessons.map((l) => l.id)).toEqual(lessonIds("U23", 9));
    expect(UNITS[23].lessons.map((l) => l.id)).toEqual(lessonIds("U24", 7));
    expect(UNITS[24].lessons.map((l) => l.id)).toEqual(lessonIds("U25", 6));
    expect(UNITS[25].lessons.map((l) => l.id)).toEqual(lessonIds("U26", 6));
    expect(UNITS[26].lessons.map((l) => l.id)).toEqual(lessonIds("U27", 7));
    expect(UNITS[27].lessons.map((l) => l.id)).toEqual(lessonIds("U28", 8));
    expect(UNITS[28].lessons.map((l) => l.id)).toEqual(lessonIds("U29", 8));
    expect(UNITS[29].lessons.map((l) => l.id)).toEqual(lessonIds("U30", 6));
    expect(UNITS[30].lessons.map((l) => l.id)).toEqual(lessonIds("U31", 4));
    expect(UNITS[31].lessons.map((l) => l.id)).toEqual(lessonIds("U32", 7));
    expect(UNITS[32].lessons.map((l) => l.id)).toEqual(lessonIds("U33", 5));
    expect(UNITS[33].lessons.map((l) => l.id)).toEqual(lessonIds("U34", 6));
    expect(UNITS[34].lessons.map((l) => l.id)).toEqual(lessonIds("U35", 6));
    expect(UNITS[35].lessons.map((l) => l.id)).toEqual(lessonIds("U36", 4));
    expect(UNITS[36].lessons.map((l) => l.id)).toEqual(lessonIds("U37", 7));
    expect(UNITS[37].lessons.map((l) => l.id)).toEqual(lessonIds("U38", 6));
    expect(UNITS[38].lessons.map((l) => l.id)).toEqual(lessonIds("U39", 7));
    expect(UNITS[39].lessons.map((l) => l.id)).toEqual(lessonIds("U40", 7));
    expect(UNITS[40].lessons.map((l) => l.id)).toEqual(lessonIds("U41", 5));
    expect(UNITS[41].lessons.map((l) => l.id)).toEqual(lessonIds("U42", 6));
    expect(UNITS[42].lessons.map((l) => l.id)).toEqual(lessonIds("U43", 5));
    expect(UNITS[43].lessons.map((l) => l.id)).toEqual(lessonIds("U44", 5));
    expect(UNITS[44].lessons.map((l) => l.id)).toEqual(lessonIds("U45", 5));
    expect(UNITS[45].lessons.map((l) => l.id)).toEqual(lessonIds("U46", 5));
    expect(UNITS[46].lessons.map((l) => l.id)).toEqual(lessonIds("U47", 4));
    expect(UNITS[47].lessons.map((l) => l.id)).toEqual(lessonIds("U48", 4));
    expect(UNITS[48].lessons.map((l) => l.id)).toEqual(lessonIds("U49", 5));
    expect(UNITS[49].lessons.map((l) => l.id)).toEqual(lessonIds("U50", 4));
    expect(UNITS[50].lessons.map((l) => l.id)).toEqual(lessonIds("U51", 5));
    expect(UNITS[51].lessons.map((l) => l.id)).toEqual(lessonIds("U52", 5));
    expect(UNITS[52].lessons.map((l) => l.id)).toEqual(lessonIds("U53", 5));
    expect(UNITS[53].lessons.map((l) => l.id)).toEqual(lessonIds("U54", 5));
    expect(UNITS[54].lessons.map((l) => l.id)).toEqual(lessonIds("U55", 4));
    expect(UNITS[55].lessons.map((l) => l.id)).toEqual(lessonIds("U56", 4));
    expect(UNITS[56].lessons.map((l) => l.id)).toEqual(lessonIds("U57", 5));
    expect(UNITS[57].lessons.map((l) => l.id)).toEqual(lessonIds("U58", 4));
    expect(UNITS[58].lessons.map((l) => l.id)).toEqual(lessonIds("U59", 5));
    expect(UNITS[59].lessons.map((l) => l.id)).toEqual(lessonIds("U60", 5));
    expect(UNITS[60].lessons.map((l) => l.id)).toEqual(lessonIds("U61", 6));
    expect(UNITS[61].lessons.map((l) => l.id)).toEqual(lessonIds("U62", 8));
    expect(UNITS[62].lessons.map((l) => l.id)).toEqual(lessonIds("U63", 5));
    expect(UNITS[63].lessons.map((l) => l.id)).toEqual(lessonIds("U64", 4));
    expect(UNITS[64].lessons.map((l) => l.id)).toEqual(lessonIds("U65", 5));
    expect(UNITS[65].lessons.map((l) => l.id)).toEqual(lessonIds("U66", 5));
    expect(UNITS[66].lessons.map((l) => l.id)).toEqual(lessonIds("U67", 4));
    expect(UNITS[67].lessons.map((l) => l.id)).toEqual(lessonIds("U68", 4));
    expect(UNITS[68].lessons.map((l) => l.id)).toEqual(lessonIds("U69", 4));
    expect(UNITS[69].lessons.map((l) => l.id)).toEqual(lessonIds("U70", 7));
    expect(UNITS[70].lessons.map((l) => l.id)).toEqual(lessonIds("U71", 4));
    expect(UNITS[71].lessons.map((l) => l.id)).toEqual(lessonIds("U72", 5));
    expect(UNITS[72].lessons.map((l) => l.id)).toEqual(lessonIds("U73", 4));
    expect(UNITS[73].lessons.map((l) => l.id)).toEqual(lessonIds("U74", 4));
    expect(UNITS[74].lessons.map((l) => l.id)).toEqual(lessonIds("U75", 6));
    expect(UNITS[75].lessons.map((l) => l.id)).toEqual(lessonIds("U76", 4));
    expect(UNITS[76].lessons.map((l) => l.id)).toEqual(lessonIds("U77", 4));
    expect(UNITS[77].lessons.map((l) => l.id)).toEqual(lessonIds("U78", 4));
    expect(UNITS[78].lessons.map((l) => l.id)).toEqual(lessonIds("U79", 4));
    expect(UNITS[79].lessons.map((l) => l.id)).toEqual(lessonIds("U80", 4));
    expect(UNITS[80].lessons.map((l) => l.id)).toEqual(lessonIds("U81", 4));
    expect(UNITS[81].lessons.map((l) => l.id)).toEqual(lessonIds("U82", 4));
    expect(UNITS[82].lessons.map((l) => l.id)).toEqual(lessonIds("U83", 4));
    expect(UNITS[83].lessons.map((l) => l.id)).toEqual(lessonIds("U84", 3));
    expect(UNITS[84].lessons.map((l) => l.id)).toEqual(lessonIds("U85", 4));
    expect(UNITS[85].lessons.map((l) => l.id)).toEqual(lessonIds("U86", 6));
    expect(UNITS[86].lessons.map((l) => l.id)).toEqual(lessonIds("U87", 4));
    expect(UNITS[87].lessons.map((l) => l.id)).toEqual(lessonIds("U88", 5));
    expect(UNITS[88].lessons.map((l) => l.id)).toEqual(lessonIds("U89", 4));
  });

  test("lesson ids, slugs and unit membership agree", () => {
    for (const { lesson, unit } of LESSONS) {
      expect(lesson.id.startsWith(`${unit.id}.`), lesson.id).toBe(true);
      expect(lesson.slug).toBe(lesson.id.toLowerCase().replace(".", "-"));
    }
  });

  test("pronunciation guides use the project's respelling (no English v, th, z or j)", () => {
    for (const { a } of activities) {
      if (!isGraded(a) || a.cueKind !== "say") continue;
      expect(a.cue, a.id).toMatch(/^[A-Za-z ·-]+$/);
      expect(a.cue!.toLowerCase(), a.id).not.toMatch(/v|th|z|j/);
    }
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
      if (a.kind === "explain") for (const c of a.concepts) expect(knownConcept(c), `${a.id} ${c}`).toBe(true);
      if (!isGraded(a)) continue;
      expect(knownConcept(a.concept), a.id).toBe(true);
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

  test("the written version of a listening activity is never recorded as dictation", () => {
    for (const { a } of activities) if (isGraded(a) && a.listen) expect(a.activityType, a.id).not.toBe("DI");
  });

  test("every pattern is a valid regular expression (flags iu)", () => {
    for (const { a } of activities) {
      const pattern = (a as { pattern?: string }).pattern;
      if (pattern) expect(() => new RegExp(pattern, "iu"), a.id).not.toThrow();
    }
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

describe("grading in Units 2–4", () => {
  const find = (id: string) => LESSONS.flatMap(({ lesson }) => lesson.activities).find((a) => a.id === id) as GradedActivity;

  test("a pronunciation guide answer: accents and ñ matter, case doesn't", () => {
    expect(grade(find("U02.L09.a06"), { kind: "type", text: "cana" })).toMatchObject({ correct: false, errorTag: "ñ-omitida" });
    expect(grade(find("U02.L11.a08"), { kind: "type", text: "toño" }).correct).toBe(true);
    expect(grade(find("U04.L07.a04"), { kind: "type", text: "limon" })).toMatchObject({ correct: false, errorTag: "tilde-aguda" });
  });

  test("the strong syllable in capitals, with or without the accent mark on it", () => {
    const tel = find("U04.L05.a04");
    expect(grade(tel, { kind: "type", text: "te-LÉ-fo-no" }).correct).toBe(true);
    expect(grade(tel, { kind: "type", text: "te-LE-fo-no" }).correct).toBe(true);
    expect(grade(tel, { kind: "type", text: "te lé fo no" }).correct).toBe(false);
    expect(grade(tel, { kind: "type", text: "TE-le-fo-no" }).correct).toBe(false);
  });

  test("punctuation lessons keep the final sign and catch a missing ¿ or ¡", () => {
    const agua = find("U04.L09.a04");
    expect(grade(agua, { kind: "type", text: "¿Es agua?" }).correct).toBe(true);
    expect(grade(agua, { kind: "type", text: "Es agua?" })).toMatchObject({ correct: false, errorTag: "signo-apertura" });
    expect(grade(agua, { kind: "type", text: "¿Es agua?." })).toMatchObject({ correct: false, errorTag: "signo-punto" });
    expect(grade(agua, { kind: "type", text: "¿es agua?" }).correct).toBe(false);
    const noches = find("U04.L09.a05");
    expect(grade(noches, { kind: "type", text: "¡Buenas noches" })).toMatchObject({ correct: false, errorTag: "signo-cierre" });
  });

  test("an answer with the learner's own name is checked by its pattern", () => {
    const msg = find("U05.L05.a09");
    expect(grade(msg, { kind: "type", text: "¡Hola! Me llamo Begoña. ¿Cómo te llamas?" }).correct).toBe(true);
    expect(grade(msg, { kind: "type", text: "¡Hola! Me llamo Ana, ¿cómo te llamas?" }).correct).toBe(true);
    expect(grade(msg, { kind: "type", text: "Hola! Me llamo Ana. ¿Cómo te llamas?" })).toMatchObject({ correct: false, errorTag: "signo-apertura" });
    expect(grade(msg, { kind: "type", text: "¡Hola! Me llamo Ana. ¿Como te llamas?" }).correct).toBe(false);
  });

  test("before Unit 4, ¿ and accent marks are not required in set phrases", () => {
    const slower = find("U03.L06.a07");
    for (const text of ["Más despacio, por favor", "mas despacio por favor", "¿Más despacio, por favor?"]) {
      expect(grade(slower, { kind: "type", text }).correct, text).toBe(true);
    }
  });

  test("Unit 6: a slip with el/la is tagged but the word still counts (C05-M1)", () => {
    const mesa = find("U06.L08.a11");
    expect(grade(mesa, { kind: "type", text: "la mesa" })).toMatchObject({ correct: true, errorTag: null, feedback: null });
    expect(grade(mesa, { kind: "type", text: "mesa" })).toMatchObject({ correct: true, errorTag: "articulo" });
    expect(grade(mesa, { kind: "type", text: "el mesa" })).toMatchObject({ correct: true, errorTag: "articulo" });
    expect(grade(mesa, { kind: "type", text: "una mesa" })).toMatchObject({ correct: true, errorTag: null });
    expect(grade(mesa, { kind: "type", text: "la silla" }).correct).toBe(false);
  });

  test("Unit 6: regional variants are accepted with a note, never marked wrong", () => {
    expect(grade(find("U06.L07.a08"), { kind: "type", text: "la banana" })).toMatchObject({ correct: true, errorTag: "variante" });
    expect(grade(find("U06.L07.a05"), { kind: "type", text: "el tomate" })).toMatchObject({ correct: true, errorTag: "variante" });
    expect(grade(find("U06.L05.a08"), { kind: "type", text: "marrón" })).toMatchObject({ correct: true, errorTag: "variante" });
    expect(grade(find("U06.L11.a06"), { kind: "type", text: "beber" })).toMatchObject({ correct: true, errorTag: "variante" });
  });

  test("Unit 6: a missing accent mark in written recall is pointed out, not marked wrong (M5)", () => {
    const pajaro = find("U06.L09.a11");
    expect(grade(pajaro, { kind: "type", text: "el pajaro" })).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(grade(pajaro, { kind: "type", text: "pajaro" }).correct).toBe(true);
    expect(grade(find("U06.L10.a06"), { kind: "type", text: "miercoles" })).toMatchObject({ correct: true, errorTag: "tilde" });
  });

  test("Unit 6: days take a small letter", () => {
    const hoy = find("U06.L10.a10");
    expect(grade(hoy, { kind: "type", text: "Hoy es martes." }).correct).toBe(true);
    expect(grade(hoy, { kind: "type", text: "Hoy es Martes" })).toMatchObject({ correct: false, errorTag: "dia-mayuscula" });
    expect(grade(find("U06.L10.a09"), { kind: "type", text: "Domingo" })).toMatchObject({ correct: false, errorTag: "dia-mayuscula" });
  });

  test("Unit 6: tú and usted, and requests need por favor", () => {
    const receptionist = find("U06.L02.a08");
    expect(grade(receptionist, { kind: "type", text: "¿Cómo te llamas?" })).toMatchObject({ correct: false, errorTag: "tu-usted" });
    const back = find("U06.L02.a10");
    expect(grade(back, { kind: "type", text: "Bien, gracias. ¿Y usted?" }).correct).toBe(true);
    expect(grade(back, { kind: "type", text: "muy bien gracias, ¿y usted?" }).correct).toBe(true);
    expect(grade(back, { kind: "type", text: "Bien, gracias. ¿Y tú?" })).toMatchObject({ correct: false, errorTag: "tu-usted" });
    const water = find("U06.L01.a08");
    expect(grade(water, { kind: "type", text: "Un agua, por favor" }).correct).toBe(true);
    expect(grade(water, { kind: "type", text: "Por favor, agua" }).correct).toBe(true);
    expect(grade(water, { kind: "type", text: "Agua" })).toMatchObject({ correct: false, errorTag: "cortesia-por-favor" });
    const kilo = find("U06.L07.a12");
    expect(grade(kilo, { kind: "type", text: "Un kilo de jitomates, por favor" }).correct).toBe(true);
    const office = find("U06.L01.a11");
    expect(grade(office, { kind: "type", text: "Disculpe, ¿dónde está el baño?" }).correct).toBe(true);
    expect(grade(office, { kind: "type", text: "perdón, donde esta el baño?" }).correct).toBe(true);
  });

  test("Unit 7: a word's job counts as the term or as a description (U07-o5)", () => {
    const cafe = find("U07.L10.a03");
    for (const text of ["adjective", "an adjective", "adjetivo", "it describes the dog", "describes"]) {
      expect(grade(cafe, { kind: "type", text }).correct, text).toBe(true);
    }
    expect(grade(cafe, { kind: "type", text: "noun" })).toMatchObject({ correct: false, errorTag: "categoria" });
    expect(grade(cafe, { kind: "type", text: "it's not a description" }).correct).toBe(false);
    const caminan = find("U07.L10.a07");
    expect(grade(caminan, { kind: "type", text: "verb" }).correct).toBe(true);
    expect(grade(caminan, { kind: "type", text: "adverb" }).correct).toBe(false);
    const abuela = find("U07.L11.a04");
    expect(grade(abuela, { kind: "type", text: "it names a person" }).correct).toBe(true);
    expect(grade(abuela, { kind: "type", text: "pronoun" }).correct).toBe(false);
  });

  test("Unit 7: él needs its mark, because the mark is the point", () => {
    const el = find("U07.L06.a06");
    expect(grade(el, { kind: "type", text: "Él" }).correct).toBe(true);
    expect(grade(el, { kind: "type", text: "El" })).toMatchObject({ correct: false, errorTag: "el-él" });
  });

  test("Unit 8: the article is now the objective, so a wrong one is wrong", () => {
    const dia = find("U08.L04.a06");
    expect(grade(dia, { kind: "type", text: "el día" }).correct).toBe(true);
    expect(grade(dia, { kind: "type", text: "el dia" })).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(grade(dia, { kind: "type", text: "la día" })).toMatchObject({ correct: false, errorTag: "excepcion-dia-mano" });
    expect(grade(find("U08.L04.a08"), { kind: "type", text: "la mapa" })).toMatchObject({ correct: false, errorTag: "articulo-concordancia" });
    expect(grade(dia, { kind: "type", text: "día" })).toMatchObject({ correct: false, errorTag: "articulo-omitido" });
    expect(grade(find("U08.L04.a11"), { kind: "type", text: "la agua" })).toMatchObject({ correct: false, errorTag: "el-agua" });
  });

  test("Unit 8: plurals, with the mark on limones pointed out, not marked wrong", () => {
    const limon = find("U08.L06.a05");
    expect(grade(limon, { kind: "type", text: "los limones" }).correct).toBe(true);
    expect(grade(limon, { kind: "type", text: "limones" }).correct).toBe(true);
    expect(grade(limon, { kind: "type", text: "los limónes" })).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(grade(limon, { kind: "type", text: "los limóns" })).toMatchObject({ correct: false, errorTag: "plural-consonante" });
    expect(grade(find("U08.L06.a07"), { kind: "type", text: "los pezes" })).toMatchObject({ correct: false, errorTag: "plural-z" });
    expect(grade(find("U08.L05.a10"), { kind: "type", text: "el papa" })).toMatchObject({ correct: false, errorTag: "tilde-papa" });
  });
  test("Unit 9: adjectives agree, sit after the noun, and regional words stay right", () => {
    const apples = find("U09.L02.a07");
    expect(grade(apples, { kind: "type", text: "las manzanas rojas" }).correct).toBe(true);
    expect(grade(apples, { kind: "type", text: "las manzanas rojos" })).toMatchObject({ correct: false, errorTag: "concordancia-genero" });
    expect(grade(apples, { kind: "type", text: "las manzanas roja" })).toMatchObject({ correct: false, errorTag: "concordancia-numero" });
    expect(grade(find("U09.L01.a07"), { kind: "type", text: "la verde mochila" })).toMatchObject({ correct: false, errorTag: "posicion-adj" });
    expect(grade(find("U09.L01.a06"), { kind: "type", text: "marrón" })).toMatchObject({ correct: true, errorTag: "variante" });
    expect(grade(find("U09.L03.a05"), { kind: "type", text: "unos niños felizes" })).toMatchObject({ correct: false, errorTag: "plural-z" });
    expect(grade(find("U09.L05.a08"), { kind: "type", text: "un buen café" }).correct).toBe(true);
    expect(grade(find("U09.L05.a12"), { kind: "type", text: "el tío alto" }).correct).toBe(true);
    expect(grade(find("U09.L05.a12"), { kind: "type", text: "el señor grande" })).toMatchObject({ correct: false, errorTag: "grande-alto" });
    expect(grade(find("U09.L06.a09"), { kind: "type", text: "Mi cuarto es pequeño, pero bonito." }).correct).toBe(true);
  });
  test("Unit 10: tú/usted, marks that matter, and forms by analogy", () => {
    const tu = find("U10.L01.a10");
    expect(grade(tu, { kind: "type", text: "tú" }).correct).toBe(true);
    expect(grade(tu, { kind: "type", text: "tu" })).toMatchObject({ correct: false, errorTag: "tilde-tu" });
    const teacher = find("U10.L01.a11");
    expect(grade(teacher, { kind: "type", text: "¿Cómo está usted?" }).correct).toBe(true);
    expect(grade(teacher, { kind: "type", text: "Cómo está usted?" })).toMatchObject({ correct: true, errorTag: "signos" });
    expect(grade(teacher, { kind: "type", text: "¿Cómo estás, usted?" })).toMatchObject({ correct: false, errorTag: "tu-usted" });
    expect(grade(find("U10.L09.a07"), { kind: "type", text: "esta" })).toMatchObject({ correct: false, errorTag: "tilde-esta" });
    expect(grade(find("U10.L07.a03"), { kind: "choice", choice: 1 })).toMatchObject({ correct: false, errorTag: "terminacion-grupo" });
    expect(grade(find("U10.L14.a07"), { kind: "type", text: "subimos" }).correct).toBe(true);
  });

  test("Unit 10: ser/estar, professions, al, and Mexican home", () => {
    expect(grade(find("U10.L08.a08"), { kind: "type", text: "Rosa es una doctora." })).toMatchObject({ correct: false, errorTag: "articulo-profesion" });
    const nat = find("U10.L08.a10");
    expect(grade(nat, { kind: "type", text: "Es mexicana." }).correct).toBe(true);
    expect(grade(nat, { kind: "type", text: "Es Mexicana." })).toMatchObject({ correct: false, errorTag: "nacionalidad-mayuscula" });
    expect(grade(find("U10.L10.a11"), { kind: "type", text: "es" })).toMatchObject({ correct: false, errorTag: "ser-estar" });
    expect(grade(find("U10.L12.a08"), { kind: "type", text: "Luis va a el banco." })).toMatchObject({ correct: false, errorTag: "al-contraccion" });
    expect(grade(find("U10.L12.a10"), { kind: "type", text: "Vamos a la casa." })).toMatchObject({ correct: true, errorTag: "variante" });
    const sat = find("U10.L12.a13");
    expect(grade(sat, { kind: "type", text: "El sábado voy al parque." }).correct).toBe(true);
    expect(grade(sat, { kind: "type", text: "El sábado voy a el parque." })).toMatchObject({ correct: false, errorTag: "al-contraccion" });
    const friend = find("U10.L09.a14");
    expect(grade(friend, { kind: "type", text: "Estoy en casa. Estoy cansada. ¿Y tú?" }).correct).toBe(true);
    expect(grade(find("U10.L13.a15"), { kind: "type", text: "Quiero un café y dos tacos, por favor." }).correct).toBe(true);
    expect(grade(find("U10.L13.a11"), { kind: "type", text: "Quiero un jugo." })).toMatchObject({ correct: false, errorTag: "por-favor" });
  });
  test("Unit 11: question words keep their mark, and por qué asks", () => {
    const where = find("U11.L05.a08");
    expect(grade(where, { kind: "type", text: "¿Dónde vives?" }).correct).toBe(true);
    expect(grade(where, { kind: "type", text: "Dónde vives?" })).toMatchObject({ correct: true, errorTag: "signos" });
    expect(grade(where, { kind: "type", text: "¿Donde vives?" })).toMatchObject({ correct: false, errorTag: "tilde-interrogativo" });
    expect(grade(where, { kind: "type", text: "Donde vives" })).toMatchObject({ correct: false, errorTag: "tilde-interrogativo" });
    expect(grade(where, { kind: "type", text: "¿Dónde tú vives?" })).toMatchObject({ correct: false, errorTag: "orden-pregunta" });
    expect(grade(find("U11.L05.a10"), { kind: "type", text: "¿Porque estudias?" })).toMatchObject({ correct: false, errorTag: "por-que-porque" });
    const own = find("U11.L05.a13");
    expect(grade(own, { kind: "type", text: "¿Cuántos hermanos tienes?" }).correct).toBe(true);
    expect(grade(own, { kind: "type", text: "¿Cuantos hermanos tienes?" }).correct).toBe(false);
  });

  test("Unit 11: no, hay or está, del, and possessives", () => {
    expect(grade(find("U11.L03.a07"), { kind: "type", text: "No mi hermano tiene carro." })).toMatchObject({ correct: false, errorTag: "no-posicion" });
    expect(grade(find("U11.L03.a09"), { kind: "type", text: "No, hablo francés." })).toMatchObject({ correct: false, errorTag: "no-respuesta" });
    expect(grade(find("U11.L09.a06"), { kind: "type", text: "Hay el baño allá." })).toMatchObject({ correct: false, errorTag: "hay-esta" });
    const hay = find("U11.L07.a11");
    expect(grade(hay, { kind: "type", text: "¿Hay wifi?" }).correct).toBe(true);
    expect(grade(hay, { kind: "type", text: "¿Hay el baño?" }).correct).toBe(false);
    expect(grade(find("U11.L08.a08"), { kind: "type", text: "La farmacia está al lado de el banco." })).toMatchObject({ correct: false, errorTag: "de-el" });
    expect(grade(find("U11.L08.a06"), { kind: "type", text: "El gato está abajo de la silla." })).toMatchObject({ correct: true, errorTag: "variante" });
    expect(grade(find("U11.L10.a06"), { kind: "type", text: "Tengo veintiuno años." })).toMatchObject({ correct: false, errorTag: "veintiun" });
    expect(grade(find("U11.L11.a08"), { kind: "type", text: "Nuestro casa es chica." })).toMatchObject({ correct: false, errorTag: "posesivo-concordancia" });
    expect(grade(find("U11.L12.a09"), { kind: "type", text: "Mi hermana habla español y inglés." })).toMatchObject({ correct: true, errorTag: "y-e" });
    expect(grade(find("U11.L06.a09"), { kind: "type", text: "setenta y siete" })).toMatchObject({ correct: false, errorTag: "sesenta-setenta" });
  });
  test("Unit 12: own sentences, time, gustar and plans", () => {
    const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
    // Time: the Mexican «para» form and «menos cuarto» are both right.
    expect(g("U12.L03.a08", "Es un cuarto para las tres.").correct).toBe(true);
    expect(g("U12.L03.a08", "Son las tres menos cuarto.").correct).toBe(true);
    expect(g("U12.L03.a08", "Son las tres y cuarto.")).toMatchObject({ correct: false, errorTag: "hora-para" });
    expect(g("U12.L03.a07", "Son la una y media.")).toMatchObject({ correct: false, errorTag: "hora-es-son" });
    expect(g("U12.L03.a13", "Trabajo a las nueve de la mañana.").correct).toBe(true);
    expect(g("U12.L03.a13", "Trabajo en las nueve.")).toMatchObject({ correct: false, errorTag: "hora-a" });
    // Describing people: ser for what someone is like, tener for features.
    expect(g("U12.L02.a13", "Mi tía es baja y tiene el pelo largo.").correct).toBe(true);
    expect(g("U12.L02.a13", "Mi hermano es pelo corto.")).toMatchObject({ correct: false, errorTag: "ser-tener" });
    expect(g("U12.L02.a14", "Es muy divertida, pero un poco seria.").correct).toBe(true);
    expect(g("U12.L02.a10", "Usa gafas.")).toMatchObject({ correct: true, errorTag: "variante" });
    // Gustar: the thing liked decides gusta or gustan.
    expect(g("U12.L06.a12", "Me gustan los perros.").correct).toBe(true);
    expect(g("U12.L06.a12", "Me gusta nadar.").correct).toBe(true);
    expect(g("U12.L06.a12", "Me gusta los tacos.")).toMatchObject({ correct: false, errorTag: "gustar-concordancia" });
    expect(g("U12.L06.a12", "Me gusta las películas.").correct).toBe(false);
    expect(g("U12.L06.a13", "Me no gusta el tráfico.")).toMatchObject({ correct: false, errorTag: "no-posicion" });
    expect(g("U12.L07.a07", "A mí también.")).toMatchObject({ correct: false, errorTag: "tambien-tampoco" });
    expect(g("U12.L07.a06", "A mi también.")).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(g("U12.L07.a12", "A mí también, porque es divertido.").correct).toBe(true);
    expect(g("U12.L07.a12", "A mí tampoco, porque es aburrido.").correct).toBe(false);
    // Needs, obligations and plans: the second verb stays in its dictionary form.
    expect(g("U12.L05.a12", "El lunes tengo que llamar a mi jefe.").correct).toBe(true);
    expect(g("U12.L05.a12", "El jueves tengo ir al banco.")).toMatchObject({ correct: false, errorTag: "tener-que-sin-que" });
    expect(g("U12.L05.a13", "Necesito a comprar fruta.")).toMatchObject({ correct: false, errorTag: "necesitar-a" });
    expect(g("U12.L08.a12", "Hoy en la noche voy a cocinar.").correct).toBe(true);
    expect(g("U12.L08.a12", "Hoy en la noche voy cenar.")).toMatchObject({ correct: false, errorTag: "ir-a-sin-a" });
    expect(g("U12.L08.a12", "Hoy en la noche voy a ceno.")).toMatchObject({ correct: false, errorTag: "infinitivo" });
    expect(g("U12.L09.a11", "Quiero ir pero no puedo, tengo que trabajar.").correct).toBe(true);
    // Own questions keep the question word's mark.
    expect(g("U12.L10.a10", "¿Dónde trabajas?").correct).toBe(true);
    expect(g("U12.L10.a10", "¿Donde trabajas?").correct).toBe(false);
    expect(g("U12.L10.a10", "¿Te gusta el café?").correct).toBe(false);
    // Transformations change every part.
    expect(g("U12.L11.a11", "A ella no le gusta los mercados.")).toMatchObject({ correct: false, errorTag: "gustar-concordancia" });
    expect(g("U12.L11.a15", "El sábado mi esposo y yo vamos a hacer una comida en mi casa.")).toMatchObject({ correct: true, errorTag: "posesivo-persona" });
  });

  test("Unit 12: the first text is the learner's own", () => {
    const text = find("U12.L12.a10");
    expect(text.kind === "type" && text.long).toBe(true);
    const mine =
      "¡Hola! Me llamo Dana y soy de Oregón. Tengo veintiocho años. Vivo en Oaxaca con mi novio en un depa pequeño. Trabajo en un café. Me gusta mucho cocinar, pero no me gusta lavar los platos. Los domingos camino en el parque. ¡Saludos!";
    expect(grade(text, { kind: "type", text: mine }).correct).toBe(true);
    // Line breaks between sentences are fine.
    expect(grade(text, { kind: "type", text: mine.replace(/\. /g, ".\n") }).correct).toBe(true);
    const sam =
      "¡Hola! Me llamo Sam y soy de Canadá. Tengo treinta y dos años. Vivo en un depa chico en Querétaro con mi esposa y nuestro gato. Trabajo en una escuela. En la tarde estudio español porque me gusta mucho. Los sábados voy al mercado. ¡Saludos!";
    expect(grade(text, { kind: "type", text: sam })).toMatchObject({ correct: false, errorTag: "copia-modelo" });
    expect(grade(text, { kind: "type", text: "¡Hola! Me llamo Dana. ¡Saludos!" }).correct).toBe(false);
    expect(grade(find("U12.L12.a07"), { kind: "type", text: "Trabajo en una escuela." })).toMatchObject({ correct: false, errorTag: "copia-modelo" });
    expect(grade(find("U12.L12.a07"), { kind: "type", text: "Trabajo en una tienda de ropa." }).correct).toBe(true);
    // Longer than a one-line answer, but not unbounded.
    expect(() => grade(text, { kind: "type", text: "a ".repeat(1600) })).toThrow();
    expect(() => grade(find("U12.L12.a07"), { kind: "type", text: "a".repeat(300) })).toThrow();
    const reply = find("U12.L13.a15");
    const message =
      "¡Hola, Lupe! Soy Dana, del número 10. Trabajo en un café de ocho a cuatro. En la tarde estudio español. El sábado voy a ir al mercado con mi novio. ¿Tienes hijos? ¿Dónde hay una buena panadería?";
    expect(grade(reply, { kind: "type", text: message }).correct).toBe(true);
    expect(grade(reply, { kind: "type", text: message.replace("¿Dónde", "¿Donde") }).correct).toBe(false);
  });
  test("Unit 13: open answers in English or Spanish, data written exactly", () => {
    const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
    // Meaning, in either language; accent marks optional in open answers.
    expect(g("U13.L01.a04", "From Puebla").correct).toBe(true);
    expect(g("U13.L01.a04", "de Puebla").correct).toBe(true);
    expect(g("U13.L01.a04", "Ciudad de México")).toMatchObject({ correct: false, errorTag: "respuesta-copiada" });
    expect(g("U13.L01.a05", "en la Ciudad de Mexico").correct).toBe(true);
    expect(g("U13.L06.a04", "Carlos's normal workday").correct).toBe(true);
    expect(g("U13.L06.a04", "He takes the bus.")).toMatchObject({ correct: false, errorTag: "idea-principal" });
    expect(g("U13.L06.a14", "between 6 and 9 in the evening").correct).toBe(true);
    expect(g("U13.L06.a14", "at 10 in the morning").correct).toBe(false);
    // The final plan, not the first one.
    expect(g("U13.L12.a05", "Van al cine el domingo").correct).toBe(true);
    expect(g("U13.L12.a05", "cine el sábado")).toMatchObject({ correct: false, errorTag: "plan-final" });
    expect(g("U13.L12.a07", "4:30 at the metro entrance").correct).toBe(true);
    expect(g("U13.L11.a13", "A, because B says no pets and I have a cat").correct).toBe(true);
    expect(g("U13.L11.a13", "B, because I have a cat").correct).toBe(false);
    expect(g("U13.L10.a07", "right")).toMatchObject({ correct: false, errorTag: "derecho-derecha" });
    expect(g("U13.L13.a09", "a las 3 de la tarde").correct).toBe(true);
    expect(g("U13.L13.a09", "at 8").correct).toBe(false);
    // Data: figures, dates and emails exactly.
    expect(g("U13.L03.a07", "55 42 18 70 03").correct).toBe(true);
    expect(g("U13.L03.a07", "5542187003").correct).toBe(true);
    expect(g("U13.L03.a07", "55 42 18 60 03")).toMatchObject({ correct: false, errorTag: "numero-sesenta-setenta" });
    expect(g("U13.L03.a08", "lupe_hernández@correo.mx")).toMatchObject({ correct: false, errorTag: "correo-tilde" });
    expect(g("U13.L04.a05", "el 16 de septiembre").correct).toBe(true);
    expect(g("U13.L04.a05", "el 16 de Septiembre")).toMatchObject({ correct: false, errorTag: "mes-mayuscula" });
    expect(g("U13.L04.a09", "el 4 de marzo")).toMatchObject({ correct: false, errorTag: "fecha-orden-mes-dia" });
    expect(g("U13.L04.a15", "Mi cumpleaños es el 30 de julio.").correct).toBe(true);
    expect(g("U13.L05.a11", "11:15")).toMatchObject({ correct: false, errorTag: "hora-para" });
    // Prices to 1,000 and the fonda words.
    expect(g("U13.L08.a06", "ciento veinte").correct).toBe(true);
    expect(g("U13.L08.a06", "cien veinte")).toMatchObject({ correct: false, errorTag: "cien-ciento" });
    expect(g("U13.L08.a09", "sietecientos")).toMatchObject({ correct: false, errorTag: "centena-irregular" });
    expect(g("U13.L08.a15", "$34").correct).toBe(true);
    expect(g("U13.L08.a15", "134").correct).toBe(false);
    expect(g("U13.L07.a05", "el mesero").correct).toBe(true);
    expect(g("U13.L07.a05", "camarero")).toMatchObject({ correct: true, errorTag: "variante" });
    expect(g("U13.L14.a03", "177")).toMatchObject({ correct: false, errorTag: "numero-sesenta-setenta" });
    expect(g("U13.L14.a04", "Soto")).toMatchObject({ correct: false, errorTag: "apellido-orden" });
    expect(g("U13.L14.a14", "el 8 de marzo").correct).toBe(true);
  });

  test("Unit 13: transcripts stand in for audio, honestly", () => {
    const u13 = LESSONS.filter(({ lesson }) => lesson.id.startsWith("U13."));
    expect(u13).toHaveLength(14);
    for (const { lesson } of u13) {
      for (const a of lesson.activities) {
        // Nothing is marked as listening evidence before a reviewed clip.
        if (a.kind === "type") expect(a.activityType).not.toBe("DI");
      }
    }
    const check = u13.find(({ lesson }) => lesson.id === "U13.L14")!.lesson;
    expect(check.spacedDays).toBe(1);
    expect(check.activities.length).toBeLessThanOrEqual(16);
  });
  test("Unit 14: own sentences count for the target element", () => {
    const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
    // tú or usted, kept in one question.
    expect(g("U14.L01.a06", "¿A qué te dedicas?").correct).toBe(true);
    expect(g("U14.L01.a06", "¿Dónde trabaja?")).toMatchObject({ correct: false });
    expect(g("U14.L01.a07", "¿De dónde es usted?").correct).toBe(true);
    expect(g("U14.L01.a07", "¿De dónde eres?").correct).toBe(false);
    expect(g("U14.L01.a09", "Tengo 45 años.").correct).toBe(true);
    expect(g("U14.L01.a09", "Soy treinta años.")).toMatchObject({ correct: false, errorTag: "ser-tener" });
    // Possessives agree with the people.
    expect(g("U14.L02.a09", "Este es mi hermano Leo. Tiene treinta años.").correct).toBe(true);
    expect(g("U14.L02.a09", "Mis hermana se llama Ana.")).toMatchObject({ correct: false, errorTag: "posesivo-numero" });
    expect(g("U14.L02.a10", "Mis abuelos viven en Oaxaca.").correct).toBe(true);
    // Descriptions: agreement and the features that tell people apart.
    expect(g("U14.L03.a09", "Mi prima es alta, usa lentes y tiene el pelo corto y chino.").correct).toBe(true);
    expect(g("U14.L03.a09", "Es alta y usa lentes.")).toMatchObject({ correct: false, errorTag: "rasgo-distintivo" });
    expect(g("U14.L03.a11", "Mi mamá es baja y muy platicadora. Tiene el pelo negro y usa lentes.").correct).toBe(true);
    expect(g("U14.L03.a11", "Mi mamá es baja. Tiene el pelo negra.").correct).toBe(false);
    // Hay and está.
    expect(g("U14.L04.a10", "En la cocina hay una estufa.").correct).toBe(true);
    expect(g("U14.L04.a10", "Hay el sillón en la sala.")).toMatchObject({ correct: false, errorTag: "hay-esta" });
    expect(g("U14.L04.a11", "El clóset está en la recámara grande.").correct).toBe(true);
    expect(g("U14.L04.a11", "Está una estufa en la cocina.")).toMatchObject({ correct: false, errorTag: "hay-esta" });
    const message =
      "¡Hola, Leo! Mi casa es grande. Hay tres recámaras, dos baños y una cocina. Tu recámara está arriba, al lado del baño. En la sala hay un sillón y en el patio hay una mesa. El súper está cerca. ¡Te espero el sábado!";
    expect(g("U14.L04.a12", message).correct).toBe(true);
    expect(g("U14.L04.a12", message.replace("En la sala hay un sillón y en el patio hay una mesa.", "En la sala tengo un sillón.")).correct).toBe(false);
    // Questions with tú, answers with yo.
    expect(g("U14.L05.a06", "¿A qué hora te levantas?").correct).toBe(true);
    expect(g("U14.L05.a06", "¿Qué hora comes?")).toMatchObject({ correct: false, errorTag: "hora-a" });
    expect(g("U14.L05.a08", "¿Dónde tú trabajas?")).toMatchObject({ correct: true, errorTag: "orden-pregunta" });
    expect(g("U14.L05.a11", "Hago la comida y veo películas.").correct).toBe(true);
    expect(g("U14.L05.a11", "Descansas y lees.")).toMatchObject({ correct: false, errorTag: "pregunta-persona" });
    // Polite orders.
    expect(g("U14.L06.a09", "¿Me da una sopa de fideo y un agua de horchata?").correct).toBe(true);
    expect(g("U14.L06.a09", "¿Puedo tener una sopa de fideo y un agua de horchata?")).toMatchObject({ correct: false, errorTag: "pedir-calco" });
    expect(g("U14.L07.a09", "Quisiera una comida corrida con calabacitas y un agua de horchata.").correct).toBe(true);
    expect(g("U14.L07.a09", "Una comida corrida con tinga y un agua de jamaica, por favor.")).toMatchObject({ correct: false, errorTag: "restriccion" });
    // Demonstratives.
    expect(g("U14.L08.a09", "Un kilo de esos jitomates, por favor.").correct).toBe(true);
    expect(g("U14.L08.a09", "¿Me da un kilo de esas jitomates, por favor?")).toMatchObject({ correct: false, errorTag: "demostrativo-concordancia" });
    // Asking the way, inviting, saying no.
    expect(g("U14.L09.a06", "Perdón, señora, ¿sabe dónde está la parada del camión?").correct).toBe(true);
    expect(g("U14.L09.a06", "Disculpa, ¿me puedes decir dónde está la parada?")).toMatchObject({ correct: false, errorTag: "tu-usted" });
    expect(g("U14.L10.a08", "No puedo, tengo que estudiar. ¿Otro día?").correct).toBe(true);
    expect(g("U14.L10.a08", "No.")).toMatchObject({ correct: false, errorTag: "rechazo-seco" });
    expect(g("U14.L10.a08", "No puedo porque tengo trabajar. ¿El sábado?")).toMatchObject({ correct: false, errorTag: "tener-que-sin-que" });
    // Weather, clothes, what hurts.
    expect(g("U14.L11.a08", "Estoy frío.")).toMatchObject({ correct: false, errorTag: "tener-frio" });
    expect(g("U14.L11.a11", "Llueve mucho y el señor tiene frío.").correct).toBe(true);
    expect(g("U14.L11.a13", "Para Toluca necesito una chamarra negro, un suéter, unas playeras, unos tenis y un paraguas porque hace frío.")).toMatchObject({ correct: false });
    expect(g("U14.L12.a10", "Me duele los pies.")).toMatchObject({ correct: false, errorTag: "doler-concordancia" });
    expect(g("U14.L12.a08", "Me duele mi garganta.")).toMatchObject({ correct: true, errorTag: "articulo-cuerpo" });
    expect(g("U14.L12.a07", "Tengo gripe.")).toMatchObject({ correct: true, errorTag: "variante" });
  });

  test("Unit 14: texts about yourself need connectors, yo verbs, gustar and a plan", () => {
    const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
    const profile =
      "Hola, soy Dana y soy de Oregón, pero vivo en Oaxaca. Trabajo en un café en el centro. Normalmente me levanto temprano y primero camino con mi perro. Después desayuno con mi novio. Me encantan los mercados y también me gusta cocinar mole. Los domingos leo en el parque. Quiero aprender a bailar salsa porque voy a una boda en marzo. ¿Platicamos?";
    expect(g("U14.L13.a08", profile).correct).toBe(true);
    expect(g("U14.L13.a08", profile.replace("Me encantan los mercados", "Me encanta los mercados")).correct).toBe(false);
    expect(g("U14.L13.a08", profile.replace("Quiero aprender a bailar salsa porque voy a una boda en marzo.", "Me gusta la salsa.")).correct).toBe(false);
    expect(g("U14.L13.a08", "Hola, soy Dana. Vivo en Oaxaca. ¿Platicamos?").correct).toBe(false);
    expect(g("U14.L14.a14", profile).correct).toBe(true);
    expect(g("U14.L14.a02", "Buenos días, señora. Me llamo Dana. ¿De dónde es usted?").correct).toBe(true);
    expect(g("U14.L14.a02", "Buenos días. Me llamo Dana. ¿De dónde eres?").correct).toBe(false);
    expect(g("U14.L14.a09", "¿Me da cuatro conchas, por favor?")).toMatchObject({ correct: false, errorTag: "presupuesto" });
  });

  test("Unit 15: greetings, courtesy pairs, register and vague time words", () => {
    const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
    // Answer and ask back, in the right register.
    expect(g("U15.L01.a04", "Muy bien, gracias. ¿Y usted?").correct).toBe(true);
    expect(g("U15.L01.a04", "Bien, gracias, ¿y tú?")).toMatchObject({ correct: false, errorTag: "tu-usted" });
    expect(g("U15.L01.a04", "Bien, gracias.")).toMatchObject({ correct: false, errorTag: "pregunta-de-vuelta" });
    expect(g("U15.L01.a05", "Aquí nomás, ¿y tú?").correct).toBe(true);
    expect(g("U15.L01.a06", "she's getting by").correct).toBe(true);
    expect(g("U15.L01.a06", "very well").correct).toBe(false);
    expect(g("U15.L01.a09", "Buenos días, doña Carmen. Muy bien, ¿y usted? Voy a la tiendita por tortillas.").correct).toBe(true);
    expect(g("U15.L01.a09", "Buenas noches, doña Carmen. Bien, gracias, ¿y usted? Voy a la tiendita.")).toMatchObject({ correct: false, errorTag: "saludo-hora" });
    expect(g("U15.L01.a10", "¿Por qué? ¿Dormiste mal?").correct).toBe(true);
    // Courtesy pairs and moments.
    expect(g("U15.L02.a04", "Disculpe")).toMatchObject({ correct: true, errorTag: "formula-cortesia" });
    expect(g("U15.L02.a06", "De nada.")).toMatchObject({ correct: false, errorTag: "formula-cortesia" });
    expect(g("U15.L02.a08", "Cuídese mucho, señora.").correct).toBe(true);
    expect(g("U15.L02.a08", "Que te vaya bien.")).toMatchObject({ correct: false, errorTag: "tu-usted" });
    expect(g("U15.L02.a11", "Con permiso, ¡buen provecho!").correct).toBe(true);
    expect(g("U15.L02.a11", "Con permiso.")).toMatchObject({ correct: false, errorTag: "formula-cortesia" });
    // Calling people.
    expect(g("U15.L03.a05", "Buenos días, señora Lupe.")).toMatchObject({ correct: true, errorTag: "vocativo" });
    expect(g("U15.L03.a06", "Buenas tardes, doña García.")).toMatchObject({ correct: false, errorTag: "vocativo" });
    expect(g("U15.L03.a08", "Disculpe, señor, ¿sabe dónde hay una farmacia?").correct).toBe(true);
    expect(g("U15.L03.a08", "Joven, ¿dónde está el metro?")).toMatchObject({ correct: false, errorTag: "vocativo" });
    // Tú, usted, ustedes; Spain's vosotros accepted with a note.
    expect(g("U15.L04.a06", "¿Queréis algo de tomar?")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U15.L04.a09", "¿Ustedes buscan un hotel en Oaxaca?").correct).toBe(true);
    expect(g("U15.L04.a09", "¿Usted quiere viajar?")).toMatchObject({ correct: false, errorTag: "registro-mezclado" });
    expect(g("U15.L04.a10", "¡Sale! ¿Y tú vives cerca de la agencia?").correct).toBe(true);
    expect(g("U15.L04.a10", "Gracias. ¿Y usted dónde vive?")).toMatchObject({ correct: false, errorTag: "tu-usted" });
    // Neutral or colloquial.
    expect(g("U15.L05.a03", "money").correct).toBe(true);
    expect(g("U15.L05.a03", "wool").correct).toBe(false);
    expect(g("U15.L05.a05", "father").correct).toBe(false);
    expect(g("U15.L05.a07", "la piscina")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U15.L05.a11", "Buenas tardes. Me interesa mucho. ¿Incluye el agua y la luz?").correct).toBe(true);
    expect(g("U15.L05.a11", "¡Qué padre! ¿Cuándo puedo ver el depa?")).toMatchObject({ correct: false, errorTag: "registro-coloquial" });
    expect(g("U15.L06.a05", "OK, deal").correct).toBe(true);
    expect(g("U15.L06.a05", "he leaves").correct).toBe(false);
    expect(g("U15.L06.a10", "Buenos días, licenciado.").correct).toBe(true);
    expect(g("U15.L06.a10", "¿Qué onda, jefe?")).toMatchObject({ correct: false, errorTag: "registro-coloquial" });
    expect(g("U15.L06.a12", "De acuerdo, nos vemos.").correct).toBe(true);
    // Ahorita, al rato, luego.
    expect(g("U15.L07.a05", "later, he doesn't know when").correct).toBe(true);
    expect(g("U15.L07.a07", "¿En cuánto llegas?").correct).toBe(true);
    expect(g("U15.L07.a07", "Ok, te espero.")).toMatchObject({ correct: false, errorTag: "ahorita-literal" });
    expect(g("U15.L07.a09", "No, gracias, joven.").correct).toBe(true);
    expect(g("U15.L07.a11", "later").correct).toBe(false);
  });

  test("Unit 15: customs, variation, the day in the city and the A1 check", () => {
    const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
    expect(g("U15.L08.a07", "fotos, flores y pan").correct).toBe(true);
    expect(g("U15.L08.a07", "photos and flowers").correct).toBe(false);
    expect(g("U15.L08.a10", "En mi familia cenamos a las siete. En mi país no hay tianguis.").correct).toBe(true);
    expect(g("U15.L09.a06", "coche")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U15.L09.a11", "¡Claro! ¿A qué hora salen ustedes?").correct).toBe(true);
    expect(g("U15.L09.a11", "¡Sí! ¿Vosotros a qué hora vais?")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    const reply =
      "¡Hola, Beto! ¿Qué tal? Gracias por la invitación. El domingo sí puedo ir al partido, pero llego como a las cuatro y media porque trabajo en la mañana. Normalmente los fines de semana camino en el parque y leo mucho. Me gustan los tacos de pastor y también me gusta mucho el futbol. Después del partido vamos a comer tacos, ¿no? Yo invito los refrescos. ¡Nos vemos el domingo!";
    expect(g("U15.L10.a09", reply).correct).toBe(true);
    expect(g("U15.L10.a09", reply.replace("Me gustan los tacos", "Me gusta los tacos")).correct).toBe(false);
    expect(g("U15.L10.a09", reply.replace("¡Hola, Beto! ¿Qué tal? ", "Buenos días, Beto. ¿Cómo está usted? ")).correct).toBe(false);
    expect(g("U15.L10.a09", "Hola Beto. No puedo ir. Nos vemos.")).toMatchObject({ correct: false, errorTag: "texto-corto" });
    expect(g("U15.L11.a02", "Buenas, ¿me da un licuado de plátano, por favor?").correct).toBe(true);
    expect(g("U15.L11.a02", "Dame un jugo de naranja.")).toMatchObject({ correct: false, errorTag: "tu-usted" });
    expect(g("U15.L11.a05", "Los chiles rellenos, por favor.").correct).toBe(true);
    expect(g("U15.L11.a11", "¿Como a qué hora, Pau?").correct).toBe(true);
    expect(g("U15.L11.a13", "165").correct).toBe(true);
    expect(g("U15.L12.a07", "Marisol").correct).toBe(true);
    expect(g("U15.L12.a07", "Iván").correct).toBe(false);
    expect(g("U15.L12.a09", "21 de octubre de 1985").correct).toBe(true);
    expect(g("U15.L12.a09", "21 de Octubre de 1985").correct).toBe(false);
    const host =
      "Buenas tardes, señora Ruiz. Me llamo Kim y soy de Corea. Soy estudiante y trabajo en un café. En la mañana corro y en la noche estudio español. Me gusta mucho la comida mexicana, pero no como chile picante. ¿A qué hora comen ustedes? ¿Tienen wifi en la casa? Muchas gracias.";
    expect(g("U15.L12.a10", host).correct).toBe(true);
    expect(g("U15.L12.a10", host.replace("¿Tienen wifi", "¿Tienes wifi")).correct).toBe(false);
    expect(g("U15.L12.a12", "Soy Kim Lee, mi teléfono es 55 9876 5432.").correct).toBe(true);
    expect(g("U15.L12.a13", "No puedo, tengo que estudiar. ¿Y si vamos el domingo?").correct).toBe(true);
  });
});

describe("grading in Unit 16", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("reflexive verbs: the pronoun, its person and its place", () => {
    expect(g("U16.L01.a05", "levanto")).toMatchObject({ correct: false, errorTag: "reflexivo-sin-pronombre" });
    expect(g("U16.L01.a06", "me ducho")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U16.L01.a06", "me bano")).toMatchObject({ correct: false, errorTag: "letra-enie" });
    expect(g("U16.L01.a07", "me lavo mis dientes")).toMatchObject({ correct: true, errorTag: "posesivo-con-ropa" });
    expect(g("U16.L01.a14", "Me despierto a las 6. Me levanto, me baño, me visto y me voy al trabajo.").correct).toBe(true);
    expect(g("U16.L01.a14", "Despierto a las 6. Levanto, me baño, me visto y me voy.").correct).toBe(false);
    expect(g("U16.L02.a07", "se levantamos")).toMatchObject({ correct: false, errorTag: "reflexivo-concordancia" });
    expect(g("U16.L02.a12", "Me levanto a las seis y mis hijos se levantan a las siete.").correct).toBe(true);
    expect(g("U16.L02.a12", "Me levanto a las seis y nosotros se levantamos a las siete.").correct).toBe(false);
    expect(g("U16.L03.a05", "Voy me a bañar")).toMatchObject({ correct: false, errorTag: "pronombre-en-medio" });
    expect(g("U16.L03.a05", "Me voy a bañarme")).toMatchObject({ correct: false, errorTag: "pronombre-duplicado" });
    expect(g("U16.L03.a10", "Mañana me voy a levantar tarde y voy a bañarme con calma.").correct).toBe(true);
    expect(g("U16.L03.a10", "Mañana voy me a levantar tarde y me voy a bañarme.").correct).toBe(false);
    expect(g("U16.L04.a09", "Me pongo mi chamarra")).toMatchObject({ correct: true, errorTag: "posesivo-con-ropa" });
    expect(g("U16.L04.a13", "Hace mucho frío. Tienes que ponerte una chamarra y una bufanda.").correct).toBe(true);
  });

  test("frequency, -mente, comprehension and the Journal text", () => {
    expect(g("U16.L05.a07", "No desayuno nunca").correct).toBe(true);
    expect(g("U16.L05.a07", "Nunca no desayuno")).toMatchObject({ correct: false, errorTag: "nunca-no-antepuesto" });
    expect(g("U16.L05.a10", "No tomo café nunca.").correct).toBe(true);
    expect(g("U16.L05.a10", "Nunca no tomo café.").correct).toBe(false);
    expect(g("U16.L05.a11", "Casi nunca cocino. Voy al cine dos veces al mes.").correct).toBe(true);
    expect(g("U16.L06.a03", "tranquilomente")).toMatchObject({ correct: false, errorTag: "mente-desde-masculino" });
    expect(g("U16.L06.a04", "facilmente")).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(g("U16.L06.a09", "Mi papá maneja muy despacio.").correct).toBe(true);
    expect(g("U16.L07.a04", "at 4 in the afternoon").correct).toBe(true);
    expect(g("U16.L07.a04", "4 in the morning").correct).toBe(false);
    expect(g("U16.L08.a03", "¿A qué hora te bañas?").correct).toBe(true);
    expect(g("U16.L08.a03", "¿A qué hora se baña?")).toMatchObject({ correct: false, errorTag: "tu-usted" });
    const day =
      "Entre semana me levanto a las seis y media. Me baño, me visto y siempre desayuno con mis hijos. Me voy a la oficina a las ocho. A veces como con mis compañeros y casi nunca regreso tarde. En la noche cocino, leo un rato y me acuesto a las once. Lo que más me gusta es el desayuno con mis hijos.";
    expect(g("U16.L08.a08", day).correct).toBe(true);
    expect(g("U16.L08.a08", day.replace(/siempre |A veces |casi nunca /g, "")).correct).toBe(false);
    expect(g("U16.L09.a12", "La abuela se despierta a las seis todos los días. Lleva a los nietos a la escuela de lunes a viernes. Va al mercado dos veces a la semana. Se acuesta a las nueve.").correct).toBe(true);
  });
});

describe("grading in Unit 17", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("irregular yo forms and the three boots", () => {
    expect(g("U17.L01.a04", "salo")).toMatchObject({ correct: false, errorTag: "yo-irregular-regularizado" });
    expect(g("U17.L01.a09", "pongas")).toMatchObject({ correct: false, errorTag: "go-en-otras-personas" });
    expect(g("U17.L01.a11", "Salgo de la oficina a las seis.").correct).toBe(true);
    expect(g("U17.L01.a11", "Salgo la casa a las ocho.")).toMatchObject({ correct: false, errorTag: "salir-de" });
    expect(g("U17.L01.a13", "Siempre traigo mi comida y salgo a las cinco.").correct).toBe(true);
    expect(g("U17.L01.a13", "Siempre trao mi comida y salgo a las cinco.").correct).toBe(false);
    expect(g("U17.L02.a07", "quieremos")).toMatchObject({ correct: false, errorTag: "bota-nosotros" });
    expect(g("U17.L02.a11", "Mis papás y yo queremos comprar una casa.").correct).toBe(true);
    expect(g("U17.L02.a11", "Mis papás y yo quieremos comprar una casa.").correct).toBe(false);
    expect(g("U17.L03.a04", "podes")).toMatchObject({ correct: false, errorTag: "sin-cambio-de-raiz" });
    expect(g("U17.L03.a12", "Sí puedo, pero vuelvo temprano.").correct).toBe(true);
    expect(g("U17.L04.a12", "Yo pido sopa y ellos piden enchiladas.").correct).toBe(true);
    expect(g("U17.L05.a04", "cueme")).toMatchObject({ correct: false, errorTag: "cambio-de-mas" });
    expect(g("U17.L05.a13", "Los martes hago ejercicio, quiero estar bien y duermo ocho horas.").correct).toBe(true);
  });

  test("plans: understanding a polite no, and giving one", () => {
    expect(g("U17.L06.a06", "On Sunday, early").correct).toBe(true);
    expect(g("U17.L06.a06", "Saturday").correct).toBe(false);
    expect(g("U17.L06.a08", "the best")).toMatchObject({ correct: false, errorTag: "falso-amigo" });
    expect(g("U17.L07.a03", "Es que el sábado tengo clase.").correct).toBe(true);
    expect(g("U17.L07.a03", "No.")).toMatchObject({ correct: false, errorTag: "rechazo-sin-razon" });
    expect(g("U17.L07.a04", "¿Y si mejor el domingo a las cinco?").correct).toBe(true);
    expect(g("U17.L08.a13", "Gracias, pero es que trabajo el sábado. ¿Y si mejor el domingo?").correct).toBe(true);
    expect(g("U17.L08.a13", "No puedo.")).toMatchObject({ correct: false, errorTag: "rechazo-sin-razon" });
  });
});

describe("grading in Unit 18", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("the progressive: forms, irregular gerunds and when not to use it", () => {
    expect(g("U18.L01.a05", "hablendo")).toMatchObject({ correct: false, errorTag: "iendo-en-ar" });
    expect(g("U18.L01.a11", "Dos señores están platicando y unos niños están jugando.").correct).toBe(true);
    expect(g("U18.L01.a11", "Dos señores platicando y unos niños jugando.").correct).toBe(false);
    expect(g("U18.L01.a12", "Estoy leyendo y mis hijos están durmiendo.").correct).toBe(true);
    expect(g("U18.L01.a12", "Estoy leiendo y mis hijos están dormiendo.").correct).toBe(false);
    expect(g("U18.L02.a05", "dormiendo")).toMatchObject({ correct: false, errorTag: "gerundio-irregular" });
    expect(g("U18.L02.a09", "Estoy bañandome")).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(g("U18.L02.a10", "Mañana voy a salir para Monterrey").correct).toBe(true);
    expect(g("U18.L02.a10", "Mañana estoy saliendo para Monterrey")).toMatchObject({ correct: false, errorTag: "progresivo-futuro" });
    expect(g("U18.L02.a13", "Estoy contestando correos. Sí, mañana salgo temprano.").correct).toBe(true);
    expect(g("U18.L02.a13", "Estoy contestando correos. Sí, mañana estoy saliendo temprano.").correct).toBe(false);
    expect(g("U18.L07.a07", "Estoy trabajando en un hospital")).toMatchObject({ correct: true, errorTag: "progresivo-habito" });
  });

  test("the phone, ahorita and messages", () => {
    expect(g("U18.L03.a04", "Buenas tardes, ¿se encuentra el señor Ruiz, por favor?").correct).toBe(true);
    expect(g("U18.L03.a05", "Soy Sam")).toMatchObject({ correct: true, errorTag: "registro-telefono" });
    expect(g("U18.L03.a07", "Te hablo más tarde").correct).toBe(true);
    expect(g("U18.L03.a10", "Buenas tardes, ¿está la doctora Méndez?").correct).toBe(true);
    expect(g("U18.L03.a10", "Hola, ¿estás la doctora Méndez?").correct).toBe(false);
    expect(g("U18.L04.a05", "a moment ago").correct).toBe(true);
    expect(g("U18.L04.a05", "later").correct).toBe(false);
    expect(g("U18.L04.a09", "¿Como a qué hora? Salgo a las cinco.").correct).toBe(true);
    expect(g("U18.L05.a05", "55 31 20 44 78").correct).toBe(true);
    expect(g("U18.L05.a05", "5531204478").correct).toBe(true);
    expect(g("U18.L06.a05", "Es para cambiar la cita. ¿Le puede decir que me hable?").correct).toBe(true);
    expect(g("U18.L06.a05", "Sí. Mi número es el 55 2431 0987.")).toMatchObject({ correct: false, errorTag: "recado-incompleto" });
  });
});

describe("grading in Unit 19", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("más/menos … que, and más de with numbers", () => {
    expect(g("U19.L01.a07", "que").correct).toBe(true);
    expect(g("U19.L01.a07", "de")).toMatchObject({ correct: false, errorTag: "comparativo-de-que" });
    expect(g("U19.L01.a08", "que")).toMatchObject({ correct: false, errorTag: "comparativo-de-que" });
    expect(g("U19.L01.a09", "El metro es más rápido que el camión").correct).toBe(true);
    expect(g("U19.L01.a09", "El metro es mas rapido que el camion").correct).toBe(true);
    expect(g("U19.L01.a09", "El metro es más rápido de el camión")).toMatchObject({ correct: false, errorTag: "comparativo-de-que" });
    expect(g("U19.L01.a10", "Las tortas son más barato que las pizzas")).toMatchObject({ correct: false, errorTag: "comparativo-concordancia" });
    expect(g("U19.L01.a11", "Mi barrio es más tranquilo que el centro y hay menos ruido que en mi trabajo.").correct).toBe(true);
    expect(g("U19.L01.a11", "Mi ciudad es más grande de Toluca.")).toMatchObject({ correct: false, errorTag: "comparativo-de-que" });
  });

  test("tan … como and tanto … como", () => {
    expect(g("U19.L02.a04", "tan")).toMatchObject({ correct: false, errorTag: "tanto-tan" });
    expect(g("U19.L02.a05", "tanto")).toMatchObject({ correct: false, errorTag: "comparativo-concordancia" });
    expect(g("U19.L02.a07", "Mi hijo es tan alto como yo").correct).toBe(true);
    expect(g("U19.L02.a07", "Mi hijo es tan alto que yo")).toMatchObject({ correct: false, errorTag: "tan-que" });
    expect(g("U19.L02.a07", "Mi hijo es tanto alto como yo")).toMatchObject({ correct: false, errorTag: "tanto-tan" });
  });

  test("mejor, peor, mayor, menor", () => {
    expect(g("U19.L03.a07", "Mi hermana menor vive en Querétaro").correct).toBe(true);
    expect(g("U19.L03.a07", "Mi hermana más menor vive en Querétaro")).toMatchObject({ correct: false, errorTag: "mas-mejor" });
    expect(g("U19.L03.a08", "Me siento peor hoy").correct).toBe(true);
    expect(g("U19.L03.a09", "Canta mejor que mí")).toMatchObject({ correct: false, errorTag: "que-mi" });
    expect(g("U19.L03.a09", "Canta más bien que yo")).toMatchObject({ correct: false, errorTag: "mas-mejor" });
    expect(g("U19.L08.a10", "más mayor")).toMatchObject({ correct: false, errorTag: "mas-mejor" });
  });

  test("the superlative and -ísimo", () => {
    expect(g("U19.L04.a06", "riquísimo").correct).toBe(true);
    expect(g("U19.L04.a06", "ricísimo")).toMatchObject({ correct: false, errorTag: "ortografia-isimo" });
    expect(g("U19.L04.a07", "largísimo")).toMatchObject({ correct: false, errorTag: "ortografia-isimo" });
    expect(g("U19.L04.a09", "Mi abuela es la persona más paciente en la familia")).toMatchObject({ correct: false, errorTag: "superlativo-en" });
    expect(g("U19.L04.a10", "Mi tío es el más alto en la familia.")).toMatchObject({ correct: false, errorTag: "superlativo-en" });
  });

  test("qué or cuál", () => {
    expect(g("U19.L05.a05", "¿Cuál es tu dirección?").correct).toBe(true);
    expect(g("U19.L05.a05", "¿Qué es tu dirección?")).toMatchObject({ correct: false, errorTag: "que-cual" });
    expect(g("U19.L05.a06", "¿Cuál es un tlacoyo?")).toMatchObject({ correct: false, errorTag: "que-cual" });
    expect(g("U19.L05.a09", "¿Cuál son tus apellidos?")).toMatchObject({ correct: false, errorTag: "cual-plural" });
    expect(g("U19.L07.a03", "¿Qué me recomiendas?")).toMatchObject({ correct: false, errorTag: "que-cual" });
    expect(g("U19.L07.a07", "Me llevo el Brisa 3.")).toMatchObject({ correct: false, errorTag: "respuesta-incompleta" });
    expect(g("U19.L07.a07", "Me llevo el Nube 5 porque tiene mejor cámara.").correct).toBe(true);
  });
});

describe("grading in Unit 20", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("relationships and the embarazada false friend", () => {
    expect(g("U20.L01.a05", "her coworker and her neighbour").correct).toBe(true);
    expect(g("U20.L01.a05", "her coworker").correct).toBe(false);
    expect(g("U20.L01.a07", "cunado")).toMatchObject({ correct: true, errorTag: "letra-enie" });
    expect(g("U20.L01.a10", "Ana es mi compañero de trabajo y también mi vecino")).toMatchObject({ correct: false, errorTag: "concordancia-adj" });
    expect(g("U20.L01.a11", "Me da pena").correct).toBe(true);
    expect(g("U20.L01.a11", "Estoy embarazada")).toMatchObject({ correct: false, errorTag: "falso-amigo" });
    expect(g("U20.L01.a12", "Lucía es mi mejor amiga. Pedro es mi cuñado. Doña Rosa es mi vecina y Raúl es mi jefe.").correct).toBe(true);
    expect(g("U20.L01.a12", "Lucía es simpática.").correct).toBe(false);
  });

  test("long possessives agree with the thing", () => {
    expect(g("U20.L02.a05", "tuyo")).toMatchObject({ correct: false, errorTag: "posesivo-concordancia" });
    expect(g("U20.L02.a06", "la tuya").correct).toBe(true);
    expect(g("U20.L02.a06", "tuya")).toMatchObject({ correct: false, errorTag: "posesivo-articulo" });
    expect(g("U20.L02.a08", "¿Es tuya la gorra azul?").correct).toBe(true);
    expect(g("U20.L02.a08", "¿La gorra azul es tuyo?")).toMatchObject({ correct: false, errorTag: "posesivo-concordancia" });
    expect(g("U20.L02.a09", "Es suya")).toMatchObject({ correct: true, errorTag: "suyo-ambiguo" });
    expect(g("U20.L02.a10", "Mi bici es vieja y la tuya es nueva. Mis zapatos son más caros que los tuyos.").correct).toBe(true);
  });

  test("saber or conocer", () => {
    expect(g("U20.L03.a07", "conozo")).toMatchObject({ correct: false, errorTag: "yo-irregular-regularizado" });
    expect(g("U20.L03.a08", "se")).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(g("U20.L03.a09", "¿Conoces cocinar?")).toMatchObject({ correct: false, errorTag: "saber-conocer" });
    expect(g("U20.L03.a10", "No sé a tu novio")).toMatchObject({ correct: false, errorTag: "saber-conocer" });
    expect(g("U20.L03.a12", "Sé nadar y sé bailar. Conozco Mérida y conozco a la hermana de mi jefe.").correct).toBe(true);
    expect(g("U20.L03.a12", "Conozco nadar y conozco Mérida.").correct).toBe(false);
    expect(g("U20.L03.a13", "Sí, conozco a uno muy bueno, pero no sé la dirección.").correct).toBe(true);
  });

  test("the personal a", () => {
    expect(g("U20.L04.a05", "al").correct).toBe(true);
    expect(g("U20.L04.a05", "a el")).toMatchObject({ correct: false, errorTag: "a-el" });
    expect(g("U20.L04.a06", "a un")).toMatchObject({ correct: false, errorTag: "a-personal-con-cosa" });
    expect(g("U20.L04.a08", "Echo de menos a mi mamá")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U20.L04.a08", "Extraño mi mamá")).toMatchObject({ correct: false, errorTag: "a-personal-omitida" });
    expect(g("U20.L04.a10", "Le hablo a mi jefe todas las mañanas").correct).toBe(true);
    expect(g("U20.L04.a11", "El domingo visito a mi abuela y llamo a mis primos. Luego veo la tele.").correct).toBe(true);
    expect(g("U20.L04.a11", "El domingo visito mi abuela y llamo a mis primos.").correct).toBe(false);
  });

  test("ser for events", () => {
    expect(g("U20.L05.a05", "La boda es el sábado a las 7").correct).toBe(true);
    expect(g("U20.L05.a05", "La boda está el sábado a las siete")).toMatchObject({ correct: false, errorTag: "ser-estar-evento" });
    expect(g("U20.L05.a07", "Es el domingo a las 12 en la Parroquia de San José.").correct).toBe(true);
    expect(g("U20.L05.a07", "El bautizo está el domingo en la Parroquia de San José")).toMatchObject({ correct: false, errorTag: "ser-estar-evento" });
    expect(g("U20.L05.a10", "La posada es en el Salón Los Arcos. El salón está cerca del metro.").correct).toBe(true);
    expect(g("U20.L05.a10", "La posada está en el Salón Los Arcos. El salón está cerca del metro.").correct).toBe(false);
  });

  test("the invitation and the answer", () => {
    expect(g("U20.L06.a03", "at six").correct).toBe(true);
    expect(g("U20.L06.a03", "at eight").correct).toBe(false);
    expect(g("U20.L06.a07", "because she has to dance the waltz").correct).toBe(true);
    expect(g("U20.L07.a06", "No.")).toMatchObject({ correct: false, errorTag: "rechazo-sin-razon" });
    expect(g("U20.L07.a06", "Es que tengo otro compromiso, pero llego a la fiesta.").correct).toBe(true);
    expect(g("U20.L07.a07", "¿Dónde está la fiesta? ¿Llevo algo?")).toMatchObject({ correct: false, errorTag: "ser-estar-evento" });
    expect(g("U20.L07.a07", "¿A qué hora es la recepción? ¿Llevamos algo?").correct).toBe(true);
  });

  test("the A2.1 course check", () => {
    expect(g("U20.L08.a03", "her mother").correct).toBe(true);
    expect(g("U20.L08.a03", "her mother-in-law").correct).toBe(false);
    expect(g("U20.L08.a05", "Roble, because it has a pool and closes at 10").correct).toBe(true);
    expect(g("U20.L08.a07", "dormen")).toMatchObject({ correct: false, errorTag: "sin-cambio-de-raiz" });
    expect(g("U20.L08.a10", "más grande")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(
      g(
        "U20.L08.a13",
        "Todos los días me despierto a las siete y me ducho. Mi hija se viste sola. En la tarde visito a mi abuela, que vive cerca. Ella es más paciente que yo. Los jueves juego fútbol y en la noche duermo muy bien. Los domingos me quedo en casa.",
      ).correct,
    ).toBe(true);
    expect(g("U20.L08.a13", "Me levanto a las siete. Trabajo mucho. Mi casa es grande.").correct).toBe(false);
    expect(g("U20.L08.a14", "No puedo.")).toMatchObject({ correct: false, errorTag: "rechazo-sin-razon" });
    expect(g("U20.L08.a15", "¡Va! Llego como a las seis. ¿Llevo algo?").correct).toBe(true);
  });
});

describe("grading in Unit 21", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("time words", () => {
    expect(g("U21.L01.a04", "pasado")).toMatchObject({ correct: false, errorTag: "pasado-concordancia" });
    expect(g("U21.L01.a05", "ayer en la noche").correct).toBe(true);
    expect(g("U21.L01.a05", "ayer noche")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U21.L01.a08", "antier").correct).toBe(true);
    expect(g("U21.L01.a08", "ayer").correct).toBe(false);
    expect(g("U21.L01.a10", "Mi viaje a Oaxaca fue el año pasado y la fiesta de Toño fue ayer.").correct).toBe(true);
  });

  test("the regular preterite", () => {
    expect(g("U21.L02.a04", "cenastes")).toMatchObject({ correct: true, errorTag: "hablastes" });
    expect(g("U21.L02.a05", "llamo")).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(g("U21.L02.a07", "levanté")).toMatchObject({ correct: false, errorTag: "reflexivo-sin-pronombre" });
    expect(g("U21.L02.a09", "Ayer trabajo hasta las siete")).toMatchObject({ correct: false, errorTag: "presente-por-pasado" });
    expect(g("U21.L02.a11", "Ayer desayune en casa, trabaje mucho y en la noche cené con Ana.").correct).toBe(true);
    expect(g("U21.L02.a11", "Ayer me levanto temprano y trabajo mucho.").correct).toBe(false);
    expect(g("U21.L03.a04", "comó")).toMatchObject({ correct: false, errorTag: "preterito-ar-en-er" });
    expect(g("U21.L03.a06", "salgué")).toMatchObject({ correct: false, errorTag: "salgue" });
    expect(g("U21.L03.a07", "vió")).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(g("U21.L03.a09", "Conocí mi novia en la universidad")).toMatchObject({ correct: false, errorTag: "a-personal-omitida" });
    expect(g("U21.L03.a12", "Conocí a un chavo de Monterrey.").correct).toBe(true);
  });

  test("in Lesson 4 and the check, the accent mark counts", () => {
    expect(g("U21.L04.a05", "Ayer Juan compró el pan").correct).toBe(true);
    expect(g("U21.L04.a05", "Ayer Juan compro el pan")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U21.L04.a07", "Tome el metro")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U21.L04.a09", "El hablo con la maestra")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U21.L04.a10", "estudió")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U21.L04.a11", "trabajo")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U21.L04.a12", "Mi hermano llegó ayer y habló con mi papá. Sin tilde es otra persona y otro tiempo.").correct).toBe(true);
    expect(g("U21.L04.a12", "Mi hermano llego ayer y hablo con mi papá. Está bien así.")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U21.L08.a09", "¿Ya comiste?").correct).toBe(true);
    expect(g("U21.L08.a10", "Mi hijo llego anoche")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
  });

  test("ya and todavía no", () => {
    expect(g("U21.L05.a04", "¿Has comido?")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U21.L05.a04", "¿Ya comes?")).toMatchObject({ correct: false, errorTag: "presente-por-pasado" });
    expect(g("U21.L05.a05", "Todavía no, voy a comer más tarde").correct).toBe(true);
    expect(g("U21.L05.a05", "Ya no, voy a comer al rato")).toMatchObject({ correct: false, errorTag: "ya-todavia" });
    expect(g("U21.L05.a08", "Ya vendí el sofá y ya pagué la renta. Todavía no limpié el baño.").correct).toBe(true);
    expect(g("U21.L05.a10", "Ya llegué. Todavía no hablé con él.").correct).toBe(true);
  });

  test("the story and the chat", () => {
    expect(g("U21.L06.a04", "she lost her phone").correct).toBe(true);
    expect(g("U21.L06.a07", "he gave it back to me").correct).toBe(true);
    expect(g("U21.L07.a04", "El sábado limpié la casa y comí con mi hermana.").correct).toBe(true);
    expect(g("U21.L07.a04", "El sábado limpio la casa y como con mi hermana.")).toMatchObject({ correct: false, errorTag: "presente-por-pasado" });
    expect(g("U21.L07.a06", "¡Qué padre! ¿Y luego?").correct).toBe(true);
    expect(g("U21.L07.a06", "Ok.")).toMatchObject({ correct: false, errorTag: "respuesta-incompleta" });
    expect(g("U21.L08.a02", "his alarm didn't ring and the bus didn't come").correct).toBe(true);
  });
});

describe("grading in Unit 22", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("fui and fue", () => {
    expect(g("U22.L01.a06", "fuí")).toMatchObject({ correct: true, errorTag: "tilde-irregular" });
    expect(g("U22.L01.a07", "El sábado fuimos a Teotihuacán").correct).toBe(true);
    expect(g("U22.L01.a07", "El sábado pasado fuimos en Teotihuacán")).toMatchObject({ correct: false, errorTag: "ir-a" });
    expect(g("U22.L01.a10", "Ayer fui al mercado y fue muy divertido.").correct).toBe(true);
    expect(g("U22.L01.a11", "Me va bien.")).toMatchObject({ correct: false, errorTag: "presente-por-pasado" });
    expect(g("U22.L01.a11", "¡Me fue súper bien!").correct).toBe(true);
  });

  test("irregular stems, j stems, di and vi", () => {
    expect(g("U22.L02.a05", "podí")).toMatchObject({ correct: false, errorTag: "irregular-regularizado" });
    expect(g("U22.L02.a07", "hizó")).toMatchObject({ correct: false, errorTag: "tilde-irregular" });
    expect(g("U22.L02.a07", "hico")).toMatchObject({ correct: false, errorTag: "ortografia-hizo" });
    expect(g("U22.L02.a12", "Tuve que limpiar la casa, estuve muy cansado y no pude salir.").correct).toBe(true);
    expect(g("U22.L02.a13", "No pude ir a tu cumple porque tuve que cuidar a mi hija.").correct).toBe(true);
    expect(g("U22.L03.a04", "dijieron")).toMatchObject({ correct: false, errorTag: "jieron" });
    expect(g("U22.L03.a06", "dí")).toMatchObject({ correct: true, errorTag: "di-vi-tilde" });
    expect(g("U22.L03.a11", "Traje pan dulce, mi suegra dijo algo bonito y vimos fotos.").correct).toBe(true);
    expect(g("U22.L03.a11", "Mis suegros trajieron refrescos y dijieron hola.")).toMatchObject({ correct: false, errorTag: "jieron" });
  });

  test("the interleaved round: accent marks count in the dictations", () => {
    expect(g("U22.L04.a05", "tuvé")).toMatchObject({ correct: false, errorTag: "tilde-irregular" });
    expect(g("U22.L04.a10", "Fuimos al mercado, compramos fruta y hicimos la comida").correct).toBe(true);
    expect(g("U22.L04.a11", "Trabajo y luego tuvo que salir")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U22.L04.a13", "Vinó y trajó tamales")).toMatchObject({ correct: false, errorTag: "tilde-irregular" });
    expect(g("U22.L04.a14", "En Navidad fuimos a Puebla, vimos a mi abuela, comimos mucho, hicimos tamales y tuvimos una fiesta.").correct).toBe(true);
    expect(g("U22.L04.a14", "En Navidad comimos y bailamos mucho.").correct).toBe(false);
  });

  test("the wedding, the story and the check", () => {
    expect(g("U22.L05.a04", "his uncle Ramón, it was very long").correct).toBe(true);
    expect(g("U22.L05.a07", "because the family was together").correct).toBe(true);
    expect(g("U22.L06.a05", "Comemos mole y bailamos.")).toMatchObject({ correct: false, errorTag: "presente-por-pasado" });
    expect(g("U22.L06.a05", "Primero comimos mole y luego hicimos una fiesta.").correct).toBe(true);
    expect(g("U22.L07.a07", "trajieron")).toMatchObject({ correct: false, errorTag: "jieron" });
    expect(g("U22.L07.a11", "Llegamos tarde y ella cocino")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
  });
});

describe("grading in Unit 23", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("travel words", () => {
    expect(g("U23.L01.a02", "Guanajuato, at 5:30, platform 12").correct).toBe(true);
    expect(g("U23.L01.a03", "one way").correct).toBe(false);
    expect(g("U23.L01.a05", "un ticket redondo")).toMatchObject({ correct: true, errorTag: "falso-amigo" });
    expect(g("U23.L01.a07", "una reserva")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U23.L01.a09", "Quedamos en un hostal")).toMatchObject({ correct: false, errorTag: "reflexivo-sin-pronombre" });
    expect(g("U23.L01.a11", "¿A qué hora sale el autobús a Puebla? Quiero un boleto redondo.").correct).toBe(true);
  });

  test("spelling changes, -y- and the -ir stem change", () => {
    expect(g("U23.L02.a04", "buscé")).toMatchObject({ correct: false, errorTag: "ortografico-yo" });
    expect(g("U23.L02.a08", "almuercé")).toMatchObject({ correct: false, errorTag: "cambio-de-mas" });
    expect(g("U23.L02.a10", "Llegue a las seis")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U23.L02.a10", "Llegé a las seis")).toMatchObject({ correct: false, errorTag: "ortografico-yo" });
    expect(g("U23.L02.a13", "Llegué a Monterrey, busqué un taxi y comí cabrito.").correct).toBe(true);
    expect(g("U23.L02.a13", "Llegé a la ciudad, buscé un hotel y pagé.")).toMatchObject({ correct: false, errorTag: "ortografico-yo" });
    expect(g("U23.L03.a03", "leieron")).toMatchObject({ correct: false, errorTag: "y-entre-vocales" });
    expect(g("U23.L03.a09", "Oí que el autobús salió tarde, así que esperé y compré un café.").correct).toBe(true);
    expect(g("U23.L04.a06", "dormió")).toMatchObject({ correct: false, errorTag: "raiz-ir-preterito" });
    expect(g("U23.L04.a08", "nos divirtimos")).toMatchObject({ correct: false, errorTag: "cambio-de-mas" });
    expect(g("U23.L04.a09", "piensó")).toMatchObject({ correct: false, errorTag: "cambio-de-mas" });
    expect(g("U23.L04.a11", "Papá pidió cecina, durmió mal y se sintió cansado.").correct).toBe(true);
    expect(g("U23.L04.a11", "Mi papá pedió cecina y dormió mal.")).toMatchObject({ correct: false, errorTag: "raiz-ir-preterito" });
  });

  test("the weather in the past and hace", () => {
    expect(g("U23.L05.a05", "Lluvió toda la tarde")).toMatchObject({ correct: false, errorTag: "lluvio" });
    expect(g("U23.L05.a08", "El viernes hizo calor, el sábado llovió y el domingo estuvo nublado.").correct).toBe(true);
    expect(g("U23.L05.a08", "El viernes fue calor y el sábado lluvió.")).toMatchObject({ correct: false, errorTag: "clima-fue" });
    expect(g("U23.L06.a04", "Hace tres años fui a Cancún").correct).toBe(true);
    expect(g("U23.L06.a05", "Estudio español por seis meses")).toMatchObject({ correct: false, errorTag: "hace-for" });
    expect(g("U23.L06.a05", "Llevo seis meses estudiando español")).toMatchObject({ correct: true, errorTag: "llevar-gerundio" });
    expect(g("U23.L06.a08", "Me casé hace ocho años y tuve a mi hija hace cinco. Vivo en Puebla desde hace tres años.").correct).toBe(true);
    expect(g("U23.L06.a08", "Vivo en Guadalajara por tres años.")).toMatchObject({ correct: false, errorTag: "hace-for" });
    expect(g("U23.L06.a09", "Empecé hace dos años y vivo aquí desde 2020.").correct).toBe(true);
  });

  test("the blog, the sobremesa and the check", () => {
    expect(g("U23.L07.a04", "they got lost").correct).toBe(true);
    expect(g("U23.L07.a08", "we got lost").correct).toBe(true);
    expect(g("U23.L08.a03", "Fui a Guanajuato por dos meses.")).toMatchObject({ correct: false, errorTag: "hace-for" });
    expect(g("U23.L08.a05", "Fue frío y mi amigo se sentió mal.")).toMatchObject({ correct: false, errorTag: "clima-fue" });
    expect(g("U23.L08.a06", "¿Usted ya fue a Guanajuato?").correct).toBe(true);
    expect(g("U23.L08.a07", "Le recomiendo el Pípila.")).toMatchObject({ correct: false, errorTag: "tu-usted" });
    expect(g("U23.L09.a09", "El niño durmio en el carro")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U23.L09.a11", "Vivo en Querétaro por cuatro años")).toMatchObject({ correct: false, errorTag: "hace-for" });
  });
});

describe("grading in Unit 24", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("imperfect endings and the irregulars", () => {
    expect(g("U24.L02.a04", "jugabas").correct).toBe(true);
    expect(g("U24.L02.a04", "jugías")).toMatchObject({ correct: false, errorTag: "imperfecto-terminacion" });
    expect(g("U24.L02.a05", "vivaban")).toMatchObject({ correct: false, errorTag: "imperfecto-terminacion" });
    expect(g("U24.L03.a04", "seía")).toMatchObject({ correct: false, errorTag: "era-iba" });
    expect(g("U24.L03.a06", "vías")).toMatchObject({ correct: false, errorTag: "era-iba" });
    expect(g("U24.L02.a09", "De niño viví en Puebla")).toMatchObject({ correct: false, errorTag: "preterito-por-habito" });
    expect(g("U24.L02.a09", "Cuando era niña vivía en Puebla").correct).toBe(true);
  });

  test("había, habían and description", () => {
    expect(g("U24.L03.a07", "Hubo una tiendita en mi colonia")).toMatchObject({ correct: false, errorTag: "preterito-por-descripcion" });
    expect(g("U24.L03.a07", "Había una tiendita en mi barrio")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U24.L03.a08", "Habían muchos árboles")).toMatchObject({ correct: true, errorTag: "habian" });
  });

  test("antes and ahora", () => {
    expect(g("U24.L04.a06", "Antes era más tímida que ahora").correct).toBe(true);
    expect(g("U24.L04.a09", "Antes vivía en Ottawa; ahora vivo en Toronto. Antes era más callado que ahora. Antes jugaba más que ahora. Ya no como carne. Antes trabajaba de noche.").correct).toBe(true);
    expect(g("U24.L04.a09", "Antes vivo en Ottawa; ahora vivo en Toronto. Antes era más callado que ahora. Antes jugaba más que ahora. Ya no como carne.").correct).toBe(false);
    expect(g("U24.L04.a09", "Antes jugía mucho y comía poco. Ahora soy más serio que antes. Ya no juego.").correct).toBe(false);
  });

  test("the check: habits, description and strict accents", () => {
    expect(g("U24.L07.a07", "jugíamos")).toMatchObject({ correct: false, errorTag: "imperfecto-terminacion" });
    expect(g("U24.L07.a08", "fue")).toMatchObject({ correct: false, errorTag: "preterito-por-descripcion" });
    expect(g("U24.L07.a09", "fuimos")).toMatchObject({ correct: false, errorTag: "preterito-por-habito" });
    expect(g("U24.L07.a10", "vivo")).toMatchObject({ correct: false, errorTag: "antes-presente" });
    expect(g("U24.L07.a11", "Todos los domingos comíamos en casa de mi abuela").correct).toBe(true);
    expect(g("U24.L07.a11", "Comiamos en casa de mi abuela todos los domingos")).toMatchObject({ correct: false, errorTag: "imperfecto-tilde" });
    expect(g("U24.L07.a12", "Mi papa trabajaba en un banco")).toMatchObject({ correct: false });
  });
});

describe("grading in Unit 25", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("years and big numbers", () => {
    expect(g("U25.L01.a05", "mil novecientos ochenta y cinco").correct).toBe(true);
    expect(g("U25.L01.a05", "diecinueve ochenta y cinco")).toMatchObject({ correct: false, errorTag: "anio-calco" });
    expect(g("U25.L01.a05", "un mil novecientos ochenta y cinco")).toMatchObject({ correct: false, errorTag: "un-mil" });
    expect(g("U25.L01.a06", "dos miles veintiséis")).toMatchObject({ correct: false, errorTag: "miles-plural" });
    expect(g("U25.L01.a08", "un millón pesos")).toMatchObject({ correct: false, errorTag: "millon-de" });
    expect(g("U25.L01.a11", "Mi tía se casó a un canadiense")).toMatchObject({ correct: false, errorTag: "casarse-con" });
    expect(g("U25.L01.a12", "Frida Kahlo nacio en 1907")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U25.L01.a13", "Mi tío Beto nació en 1965. En 1990 se casó con mi tía. Mi prima nació en 1993. Mi tío se jubiló en 2020 y se fue a vivir a Cancún.").correct).toBe(true);
    expect(g("U25.L01.a13", "Mi tío Beto es alto. Mi tía es simpática. Mi prima vive en Cancún. Me gusta mucho mi familia.").correct).toBe(false);
  });

  test("phase verbs keep their preposition", () => {
    expect(g("U25.L02.a05", "Acabo llegar")).toMatchObject({ correct: false, errorTag: "perifrasis-preposicion" });
    expect(g("U25.L02.a05", "Acabé de llegar")).toMatchObject({ correct: false, errorTag: "acabar-de-tiempo" });
    expect(g("U25.L02.a05", "Ya llegué")).toMatchObject({ correct: true, errorTag: "otra-forma" });
    expect(g("U25.L02.a06", "Empezó a pintó a los dieciocho años")).toMatchObject({ correct: false, errorTag: "segundo-verbo-conjugado" });
    expect(g("U25.L02.a07", "Hace 2 años dejé de fumar").correct).toBe(true);
    expect(g("U25.L02.a10", "Empecé a nadar en enero. Acabo de comer. Volví a llamar a mi tía. Dejé de comer carne.").correct).toBe(true);
    expect(g("U25.L02.a10", "Empecé nadar en enero. Acabo de comer. Volví a llamar a mi tía. Dejé de comer carne.").correct).toBe(false);
    expect(g("U25.L02.a10", "Empecé a nadar en enero. Acabo de comer. Dejé de comer carne.").correct).toBe(false);
  });

  test("connectors and cuando", () => {
    expect(g("U25.L03.a05", "el próximo día")).toMatchObject({ correct: false, errorTag: "calco" });
    expect(g("U25.L03.a07", "Me bañé cuando llegué a casa").correct).toBe(true);
    expect(g("U25.L03.a08", "Después comer, dimos una vuelta")).toMatchObject({ correct: false, errorTag: "despues-de" });
    expect(g("U25.L03.a09", "Primero llegué a Guadalajara en 2019. Al principio no conocía a nadie. Después busqué departamento. Por fin encontré uno. Al final me sentí en casa.").correct).toBe(true);
    expect(g("U25.L03.a09", "Llegué a Guadalajara en 2019. No conocía a nadie. Busqué departamento. Encontré uno en la colonia Americana. Conocí a mis vecinos. Me sentí en casa.").correct).toBe(false);
  });

  test("Frida Kahlo and a life", () => {
    expect(g("U25.L04.a05", "her bus crashed").correct).toBe(true);
    expect(g("U25.L04.a07", "a bus").correct).toBe(true);
    expect(g("U25.L04.a10", "Frida murio en 1954")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U25.L05.a05", "Fue muy alegre.")).toMatchObject({ correct: false, errorTag: "preterito-por-descripcion" });
    expect(g("U25.L05.a07", "Hace veinte años.").correct).toBe(true);
  });

  test("the A2.2 course check", () => {
    expect(g("U25.L06.a03", "she stopped cooking every day and teaches young cooks").correct).toBe(true);
    expect(g("U25.L06.a06", "Busque el hotel y pague en efectivo")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U25.L06.a09", "dormió")).toMatchObject({ correct: false, errorTag: "raiz-ir-preterito" });
    expect(g("U25.L06.a10", "llegé")).toMatchObject({ correct: false, errorTag: "ortografico-yo" });
    expect(g("U25.L06.a11", "cantó")).toMatchObject({ correct: false, errorTag: "preterito-por-habito" });
    expect(g("U25.L06.a14", "Viví en Calgary y jugué hockey.")).toMatchObject({ correct: false, errorTag: "preterito-por-habito" });
  });
});

describe("grading in Unit 26", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("lo, la, los, las before the verb", () => {
    expect(g("U26.L01.a04", "Sí, lo compré").correct).toBe(true);
    expect(g("U26.L01.a04", "Sí, compré lo")).toMatchObject({ correct: false, errorTag: "od-despues-del-verbo" });
    expect(g("U26.L01.a04", "Sí, lo compré el pan")).toMatchObject({ correct: false, errorTag: "od-redundante" });
    expect(g("U26.L01.a05", "No, no lo tengo")).toMatchObject({ correct: false, errorTag: "od-genero" });
    expect(g("U26.L01.a06", "Lo compro en el mercado")).toMatchObject({ correct: false, errorTag: "od-numero" });
    expect(g("U26.L01.a09", "Sí, le veo los domingos")).toMatchObject({ correct: true, errorTag: "leismo" });
    expect(g("U26.L01.a10", "Sí, me llamo mañana")).toMatchObject({ correct: false, errorTag: "od-persona" });
    expect(g("U26.L01.a11", "La leche la compro en la tiendita. El pan lo compro en el súper. Los jitomates los compro en el mercado. Las tortillas las compro en la esquina.").correct).toBe(true);
    expect(g("U26.L01.a11", "Compro la leche en la tiendita. Compro el pan en el súper. Compro los jitomates en el mercado. Compro las tortillas en la esquina.").correct).toBe(false);
    expect(g("U26.L01.a12", "Sí, compré las tortillas, pero no encontré el aguacate.")).toMatchObject({ correct: false, errorTag: "od-repeticion" });
    expect(g("U26.L01.a12", "Las compré en la tortillería, pero el aguacate no lo encontré.").correct).toBe(true);
  });

  test("with two verbs: before the first or attached, never in the middle", () => {
    expect(g("U26.L02.a04", "Voy a comprarlo").correct).toBe(true);
    expect(g("U26.L02.a04", "Voy lo a comprar")).toMatchObject({ correct: false, errorTag: "od-en-medio" });
    expect(g("U26.L02.a06", "Estoy buscandola")).toMatchObject({ correct: true, errorTag: "tilde" });
    expect(g("U26.L02.a08", "La voy a pagarla el lunes")).toMatchObject({ correct: false, errorTag: "od-redundante" });
    expect(g("U26.L02.a10", "Los voy a visitar en Navidad. Voy a comprarlos en el tianguis. Mi tía lo va a hacer.").correct).toBe(true);
    expect(g("U26.L02.a10", "Voy los a visitar en Navidad. Voy a comprarlos en el tianguis. Mi tía lo va a hacer. Mi mamá los va a envolver.").correct).toBe(false);
    expect(g("U26.L02.a11", "Estoy buscándolas en la cocina.").correct).toBe(true);
  });

  test("returns and sizes", () => {
    expect(g("U26.L03.a07", "Estos pantalones son chicos")).toMatchObject({ correct: false, errorTag: "quedar-ser" });
    expect(g("U26.L03.a08", "¿Lo tiene en otro color?")).toMatchObject({ correct: false, errorTag: "od-genero" });
    expect(g("U26.L03.a09", "Los quiero regresar").correct).toBe(true);
    expect(g("U26.L05.a04", "Sí, aquí tengo el ticket.")).toMatchObject({ correct: false, errorTag: "od-repeticion" });
    expect(g("U26.L05.a06", "Talla mediana.")).toMatchObject({ correct: false, errorTag: "talla-numero" });
    expect(g("U26.L05.a03", "Hola, ¿puedes ayudarme? Compré estos tenis y tienen un defecto.").correct).toBe(false);
  });

  test("the check", () => {
    expect(g("U26.L06.a07", "Dejé los en la mesa")).toMatchObject({ correct: false, errorTag: "od-despues-del-verbo" });
    expect(g("U26.L06.a09", "Sí, voy a invitarlas").correct).toBe(true);
    expect(g("U26.L06.a10", "No, estoy lo buscando")).toMatchObject({ correct: false, errorTag: "od-en-medio" });
    expect(g("U26.L06.a13", "Hola. La semana pasada compré unos audífonos en su tienda en línea, pero no sirven. Quiero devolverlos. Los tengo en su caja. ¿Cómo los regreso? Gracias.").correct).toBe(true);
  });
});

describe("grading in Unit 27", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("le for to whom, lo for what", () => {
    expect(g("U27.L01.a05", "Le compré flores").correct).toBe(true);
    expect(g("U27.L01.a05", "La compré flores")).toMatchObject({ correct: false, errorTag: "oi-la-por-le" });
    expect(g("U27.L01.a05", "Lo compré flores")).toMatchObject({ correct: false, errorTag: "oi-lo-por-le" });
    expect(g("U27.L01.a07", "¿Me prestas tu bolígrafo?")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U27.L01.a08", "Voy a comprarle un pastel").correct).toBe(true);
    expect(g("U27.L01.a10", "A mi mamá le regalo flores. A mis sobrinos les compro dulces. A mi vecino le presto mi bici.").correct).toBe(true);
    expect(g("U27.L01.a10", "A mi mamá lo regalo unas flores. A mis sobrinos les compro dulces. A mi vecino le presto mi bici.").correct).toBe(false);
    expect(g("U27.L01.a12", "Claro, lo aviso.")).toMatchObject({ correct: false, errorTag: "oi-lo-por-le" });
  });

  test("le … a + person, as in Mexico", () => {
    expect(g("U27.L02.a04", "Pregunté a la maestra")).toMatchObject({ correct: true, errorTag: "le-redundante-omitido" });
    expect(g("U27.L02.a04", "La pregunté a la maestra")).toMatchObject({ correct: false, errorTag: "oi-la-por-le" });
    expect(g("U27.L02.a05", "Le mandé fotos a mis primos")).toMatchObject({ correct: true, errorTag: "le-plural" });
    expect(g("U27.L02.a07", "¡A mí nadie avisó!")).toMatchObject({ correct: false, errorTag: "a-mi-sin-me" });
    expect(g("U27.L02.a09", "Sí, ya le dije a Paty y ahorita les escribo a los demás.").correct).toBe(true);
  });

  test("verbs like gustar agree with the thing", () => {
    expect(g("U27.L03.a05", "Faltamos pan")).toMatchObject({ correct: false, errorTag: "como-gustar-sujeto" });
    expect(g("U27.L03.a06", "Me falta diez pesos")).toMatchObject({ correct: false, errorTag: "como-gustar-concordancia" });
    expect(g("U27.L03.a07", "Está interesada en la historia")).toMatchObject({ correct: true, errorTag: "otra-forma" });
    expect(g("U27.L03.a11", "La blusa me queda bien y los zapatos me quedan chicos.").correct).toBe(true);
    expect(g("U27.L03.a11", "La blusa me queda bien y los zapatos me queda chicos.").correct).toBe(false);
  });

  test("para mí, conmigo, contigo", () => {
    expect(g("U27.L04.a04", "Esto es para tí")).toMatchObject({ correct: false, errorTag: "ti-tilde" });
    expect(g("U27.L04.a05", "¿Quieres venir con mí?")).toMatchObject({ correct: false, errorTag: "conmigo" });
    expect(g("U27.L04.a08", "Mi hermana compró esto para mi")).toMatchObject({ correct: false, errorTag: "mi-tilde" });
    expect(g("U27.L04.a10", "¡Claro que voy contigo! Gracias.").correct).toBe(true);
    expect(g("U27.L04.a10", "¡Sí, voy con ti!")).toMatchObject({ correct: false, errorTag: "conmigo" });
  });

  test("the present, the card and the check", () => {
    expect(g("U27.L06.a04", "No, a mamá no le interesan los perfumes.").correct).toBe(true);
    expect(g("U27.L06.a04", "No, a mamá no le gustan los perfumes.").correct).toBe(false);
    expect(g("U27.L07.a07", "lo")).toMatchObject({ correct: false, errorTag: "oi-lo-por-le" });
    expect(g("U27.L07.a08", "le")).toMatchObject({ correct: false, errorTag: "od-le-cosa" });
    expect(g("U27.L07.a09", "le")).toMatchObject({ correct: true, errorTag: "le-plural" });
    expect(g("U27.L07.a13", "mi")).toMatchObject({ correct: false, errorTag: "mi-tilde" });
  });
});

describe("grading in Unit 28", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("tú commands, regular and irregular", () => {
    expect(g("U28.L01.a05", "Abres la ventana")).toMatchObject({ correct: false, errorTag: "mandato-forma-tu" });
    expect(g("U28.L01.a05", "Abrir la ventana")).toMatchObject({ correct: false, errorTag: "mandato-infinitivo" });
    expect(g("U28.L01.a06", "Pede la cuenta")).toMatchObject({ correct: false, errorTag: "mandato-raiz" });
    expect(g("U28.L01.a09", "Enciende el ventilador")).toMatchObject({ correct: true, errorTag: "variante-regional" });
    expect(g("U28.L01.a11", "Riega las plantas. Compra pan. Saca la basura. Cierra la puerta con llave.").correct).toBe(true);
    expect(g("U28.L02.a03", "Vení acá")).toMatchObject({ correct: true, errorTag: "voseo" });
    expect(g("U28.L02.a05", "Dí la verdad")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U28.L02.a09", "Se paciente")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U28.L02.a10", "Has la tarea")).toMatchObject({ correct: false, errorTag: "haz-has" });
  });

  test("usted and ustedes", () => {
    expect(g("U28.L03.a04", "Toma asiento")).toMatchObject({ correct: false, errorTag: "mandato-usted" });
    expect(g("U28.L03.a06", "De vuelta a la izquierda").correct).toBe(true);
    expect(g("U28.L03.a07", "Llege quince minutos antes")).toMatchObject({ correct: false, errorTag: "ortografico-mandato" });
    expect(g("U28.L03.a09", "Salen por la puerta 2")).toMatchObject({ correct: false, errorTag: "mandato-usted" });
    expect(g("U28.L03.a10", "Tome el camión en la esquina. Baje en el mercado. Cruce la calle y siga derecho una cuadra.").correct).toBe(true);
    expect(g("U28.L03.a10", "Toma el camión en la esquina. Baja en el mercado. Cruza la calle y sigue derecho.").correct).toBe(false);
  });

  test("pronouns at the end, and the accent mark counts", () => {
    expect(g("U28.L04.a03", "Llámame mañana").correct).toBe(true);
    expect(g("U28.L04.a03", "Llamame mañana")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U28.L04.a03", "Me llama mañana")).toMatchObject({ correct: false, errorTag: "pronombre-antes-mandato" });
    expect(g("U28.L04.a04", "Sientese, por favor")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U28.L04.a08", "Pónlo en la mesa")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U28.L04.a09", "Traelo")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U28.L04.a10", "Sácalo en la mañana. Dale agua fresca. Llévalo al parque el domingo.").correct).toBe(true);
    expect(g("U28.L04.a10", "Sacalo en la mañana. Dale agua fresca. Llevalo al parque.").correct).toBe(false);
  });

  test("friendly requests and the check", () => {
    expect(g("U28.L05.a04", "Tráeme otro café.")).toMatchObject({ correct: false, errorTag: "mandato-seco" });
    expect(g("U28.L05.a04", "Joven, ¿me trae otro café, por favor?").correct).toBe(true);
    expect(g("U28.L05.a06", "Con permiso.").correct).toBe(true);
    expect(g("U28.L07.a03", "Primero corta la cebolla. Luego fríela con el arroz. Después ponle agua.").correct).toBe(true);
    expect(g("U28.L08.a08", "Apurate")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U28.L08.a13", "Ponen azúcar al gusto")).toMatchObject({ correct: false, errorTag: "mandato-usted" });
    expect(g("U28.L08.a14", "Pásame un agua, porfa. Siéntese aquí, señora. ¿Me trae hielo, por favor?").correct).toBe(true);
  });
});

describe("grading in Unit 29", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("services and false friends", () => {
    expect(g("U29.L01.a07", "hacer línea")).toMatchObject({ correct: false, errorTag: "hacer-linea" });
    expect(g("U29.L01.a07", "hacer cola").correct).toBe(true);
    expect(g("U29.L01.a10", "Voy a atender una junta")).toMatchObject({ correct: false, errorTag: "falso-amigo" });
  });

  test("para and por", () => {
    expect(g("U29.L02.a03", "Necesito mi INE por abrir la cuenta")).toMatchObject({ correct: false, errorTag: "por-para-finalidad" });
    expect(g("U29.L02.a05", "Lo necesito por el viernes")).toMatchObject({ correct: false, errorTag: "por-para-finalidad" });
    expect(g("U29.L02.a08", "Trabajo para pagar la renta. Leo para aprender. Corro para estar sano.").correct).toBe(true);
    expect(g("U29.L02.a08", "Trabajo por pagar la renta. Leo para aprender. Corro para estar sano.").correct).toBe(false);
    expect(g("U29.L02.a09", "Disculpe, ¿para qué sirve esta medicina?").correct).toBe(true);
    expect(g("U29.L03.a05", "para")).toMatchObject({ correct: false, errorTag: "por-para-precio" });
  });

  test("negatives and obligation", () => {
    expect(g("U29.L04.a05", "No, no tengo ningunas citas")).toMatchObject({ correct: false, errorTag: "ningunos" });
    expect(g("U29.L04.a06", "No, no tengo ninguno problema")).toMatchObject({ correct: false, errorTag: "ningun-apocope" });
    expect(g("U29.L04.a07", "Yo también no")).toMatchObject({ correct: false, errorTag: "tampoco" });
    expect(g("U29.L05.a04", "Hay hacer fila")).toMatchObject({ correct: false, errorTag: "hay-que" });
    expect(g("U29.L05.a04", "Hay que yo hago fila")).toMatchObject({ correct: false, errorTag: "hay-que-persona" });
    expect(g("U29.L05.a07", "Debes de descansar")).toMatchObject({ correct: true, errorTag: "debo-de" });
  });

  test("making an appointment and the check", () => {
    expect(g("U29.L07.a05", "Mejor el jueves a las once. ¿Qué tengo que llevar?").correct).toBe(true);
    expect(g("U29.L07.a05", "Mejor el jueves. ¿Qué hay yo llevo?").correct).toBe(false);
    expect(g("U29.L07.a06", "Necesito cambiar mi cita por un viaje. ¿Tiene algo el lunes?").correct).toBe(true);
    expect(g("U29.L08.a03", "At ten")).toMatchObject({ correct: true });
    expect(g("U29.L08.a09", "para")).toMatchObject({ correct: false, errorTag: "por-para-causa" });
    expect(g("U29.L08.a13", "ninguno")).toMatchObject({ correct: false, errorTag: "ningun-apocope" });
    expect(g("U29.L08.a14", "Hola, gracias por avisar. ¿Puedo ir para el martes por la mañana? Tengo libre todo el día. ¿Necesito llevar algo?").correct).toBe(true);
    expect(g("U29.L08.a14", "Hola, gracias por el aviso. ¿Puedo ir para el martes? No tengo algo ese día en la tarde. ¿Hay que llevar algo?").correct).toBe(false);
  });
});

describe("grading in Unit 30", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("ads, notices and chats are read for meaning", () => {
    expect(g("U30.L01.a05", "A bike, 2,500 pesos").correct).toBe(true);
    expect(g("U30.L01.a10", "Number 1").correct).toBe(true);
    expect(g("U30.L01.a10", "Number 2").correct).toBe(false);
    expect(g("U30.L01.a11", "Number 2, because they have a dog").correct).toBe(true);
    expect(g("U30.L02.a09", "You can't move it until 6 pm").correct).toBe(true);
    expect(g("U30.L02.a09", "Nothing").correct).toBe(false);
    expect(g("U30.L03.a07", "Pau, because she works until 4").correct).toBe(true);
  });

  test("chat forms in full, and the register for a boss", () => {
    expect(g("U30.L03.a10", "¿Porque no vienes?")).toMatchObject({ correct: false, errorTag: "porque-por-que" });
    expect(g("U30.L03.a12", "Buenos días. Llego en diez minutos. ¿Les puede avisar a todos, por favor?").correct).toBe(true);
    expect(g("U30.L03.a12", "ntp, llego en 10 min, xfa avisa a todos")).toMatchObject({ correct: false, errorTag: "registro-chat" });
    expect(g("U30.L03.a12", "No te preocupes, llego en diez minutos. Avisa a todos.").correct).toBe(false);
  });

  test("notes: news, commands and pronouns", () => {
    expect(g("U30.L04.a03", "Llámala antes de las ocho, porfa").correct).toBe(true);
    expect(g("U30.L04.a03", "Dice que la llamas antes de las 8")).toMatchObject({ correct: false, errorTag: "dice-que-peticion" });
    expect(g("U30.L04.a05", "Llegó un paquete para ti, lo dejé en tu cuarto").correct).toBe(true);
    expect(g("U30.L04.a05", "Llegó un paquete para ti; le dejé en tu cuarto")).toMatchObject({ correct: false, errorTag: "od-le-cosa" });
    expect(g("U30.L04.a06", "Dani: Vino el plomero. Regresa mañana a las 10. Ábrele la puerta y dale el dinero de la mesa, porfa. Sam").correct).toBe(true);
    expect(g("U30.L04.a06", "Dani: el plomero viene mañana a las 10. Gracias. Sam").correct).toBe(false);
    expect(g("U30.L04.a08", "Señora Lupita: por favor, lave los platos, barra la cocina y saque la basura. Muchas gracias. Ana").correct).toBe(true);
    expect(g("U30.L04.a08", "Señora Lupita: lava la ropa, riega las plantas y compra tortillas, por favor. Gracias. Ana")).toMatchObject({ correct: false, errorTag: "mandato-usted" });
  });

  test("email form and punctuation", () => {
    expect(g("U30.L05.a04", "Mi hermana, vive en Puebla.")).toMatchObject({ correct: false, errorTag: "coma-sujeto-verbo" });
    expect(g("U30.L05.a04", "Mi hermana vive en Puebla.").correct).toBe(true);
    expect(g("U30.L05.a06", "Te extraño mucho. Abrazos").correct).toBe(true);
    const email =
      "Hola, Marta: ¿Qué tal? El mes pasado empecé un trabajo nuevo y conocí a gente muy buena. El sábado fuimos a la playa: hacía sol y el agua estaba perfecta. Luego cenamos pescado y después bailamos un rato. En enero voy a visitar a mis papás. ¿Cómo está tu familia? ¿Cuándo vienes a verme? Un abrazo, Kim";
    expect(g("U30.L05.a07", email).correct).toBe(true);
    expect(g("U30.L05.a07", email.replace(/\?/g, ".")).correct).toBe(false);
  });

  test("the A2.3 course check", () => {
    expect(g("U30.L06.a03", "Close the windows and take the pets out").correct).toBe(true);
    expect(g("U30.L06.a03", "Close the windows").correct).toBe(false);
    expect(g("U30.L06.a05", "It arrived late; Monday delivery or your money back").correct).toBe(true);
    expect(g("U30.L06.a07", "le")).toMatchObject({ correct: false, errorTag: "od-le-cosa" });
    expect(g("U30.L06.a11", "Traelo mañana, por favor")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U30.L06.a12", "Llénelo y fírmelo").correct).toBe(true);
    expect(g("U30.L06.a14", "Hola, llamo por mi pedido. ¿Me lo pueden entregar para el viernes?").correct).toBe(true);
    expect(g("U30.L06.a14", "Hola, llamo por mi pedido. ¿Me lo pueden entregar por el viernes?").correct).toBe(false);
    expect(g("U30.L06.a15", "Avenida Juárez 120, colonia Centro. Estoy en la mañana.").correct).toBe(true);
  });
});

describe("grading in Unit 31", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("a week in five pieces", () => {
    expect(g("U31.L01.a02", "Work from home and go in at 3").correct).toBe(true);
    expect(g("U31.L01.a05", "She has to work at home and there's no electricity").correct).toBe(true);
    expect(g("U31.L01.a09", "Monday at 8, her X-rays").correct).toBe(true);
    expect(g("U31.L01.a09", "Monday at 8").correct).toBe(false);
    expect(g("U31.L01.a12", "Tiene que ir al dentista y después a la oficina.").correct).toBe(true);
    expect(g("U31.L01.a12", "Va a trabajar.").correct).toBe(false);
  });

  test("the email to Hana asks for every A2 piece", () => {
    const email =
      "Hola, Hana: ¡Qué gusto! El mes pasado me fui a Oaxaca con mi hermano. Primero visitamos el centro y luego comimos tlayudas. El hotel era viejo pero bonito, y la comida es mejor que aquí. Compré un mezcal para mi papá. En enero voy a empezar un trabajo nuevo. ¿Cómo estás? ¿Cuándo vienes a México? Un abrazo, Kim";
    expect(g("U31.L02.a02", email).correct).toBe(true);
    expect(g("U31.L02.a02", email.replace("mejor que aquí", "muy buena")).correct).toBe(false);
    expect(g("U31.L02.a02", email.replace("me fui", "fui")).correct).toBe(false);
  });

  test("three scenes and a note", () => {
    expect(g("U31.L03.a02", "Hola, compré un microondas y no funciona.").correct).toBe(true);
    expect(g("U31.L03.a03", "De parte de Kim. ¿Me puede llamar mañana, por favor?").correct).toBe(true);
    expect(g("U31.L03.a04", "No encuentro el ticket, pero pagué con tarjeta.").correct).toBe(true);
    expect(g("U31.L03.a04", "Aquí está el ticket.").correct).toBe(false);
    expect(g("U31.L03.a08", "Pau: el sábado a las 10 viene el técnico. Ábrele la puerta y dale el comprobante, porfa. Gracias. Kim").correct).toBe(true);
  });

  test("the A2 level check", () => {
    expect(g("U31.L04.a02", "Tuesday and Thursday, 650 a month").correct).toBe(true);
    expect(g("U31.L04.a05", "A small cart to carry boxes").correct).toBe(true);
    expect(g("U31.L04.a06", "Five neighbours started it; now there are 200 stalls").correct).toBe(true);
    const reply = "Hola, Ernesto: bienvenidos al edificio. Soy Ana, del 3C. Vivo aquí desde hace dos años. En mayo cambiaron el elevador y fue un caos. Si necesitas algo, avísame: tengo un diablito. ¿Sofi ya tiene escuela? Saludos, Ana";
    expect(g("U31.L04.a07", reply).correct).toBe(true);
    expect(g("U31.L04.a07", reply.replace("¿Sofi ya tiene escuela?", "")).correct).toBe(false);
    expect(g("U31.L04.a08", "Llegue tarde y no hable con nadie")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U31.L04.a10", "Pase y sientese, por favor")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U31.L04.a11", "vivió")).toMatchObject({ correct: false, errorTag: "preterito-por-habito" });
    expect(g("U31.L04.a12", "ponió")).toMatchObject({ correct: false, errorTag: "irregular-regularizado" });
    expect(g("U31.L04.a13", "más grande")).toMatchObject({ correct: true, errorTag: "mas-grande-edad" });
    expect(g("U31.L04.a14", "Hola, tengo cita el lunes pero no puedo. ¿Me la cambia para el jueves? ¿Qué tengo que llevar?").correct).toBe(true);
    expect(g("U31.L04.a15", "Yo llevo la comida, pero no puedo manejar porque no tengo carro.").correct).toBe(true);
    expect(g("U31.L04.a15", "Sí, claro, yo llevo todo.").correct).toBe(false);
  });
});

describe("grading in Unit 32", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("comprehension in Spanish or English, with inference", () => {
    expect(g("U32.L01.a03", "The power went out").correct).toBe(true);
    expect(g("U32.L01.a03", "se fue la luz").correct).toBe(true);
    expect(g("U32.L01.a06", "No, they were about to eat").correct).toBe(true);
    expect(g("U32.L01.a06", "Sí, cenaron").correct).toBe(false);
    expect(g("U32.L01.a07", "Porque la señora fue muy amable").correct).toBe(true);
    expect(g("U32.L07.a04", "Her mom, she hugged her").correct).toBe(true);
    expect(g("U32.L07.a04", "Her mom").correct).toBe(false);
  });

  test("scene or action: the tense by its job", () => {
    expect(g("U32.L02.a05", "llovía").correct).toBe(true);
    expect(g("U32.L02.a05", "estaba lloviendo").correct).toBe(true);
    expect(g("U32.L02.a05", "llovió")).toMatchObject({ correct: false, errorTag: "preterito-por-imperfecto" });
    expect(g("U32.L02.a06", "toco")).toMatchObject({ correct: false, errorTag: "preterito-tilde" });
    expect(g("U32.L02.a06", "tocaba")).toMatchObject({ correct: false, errorTag: "imperfecto-por-preterito" });
    expect(g("U32.L03.a07", "vi")).toMatchObject({ correct: false, errorTag: "preterito-por-imperfecto" });
    expect(g("U32.L03.a12", "Era domingo y hacía sol, entonces fuimos al parque").correct).toBe(true);
    expect(g("U32.L03.a12", "Fue domingo e hizo sol, así que fuimos al parque")).toMatchObject({ correct: false, errorTag: "preterito-por-imperfecto" });
    expect(g("U32.L02.a11", "Había globos y los niños jugaban en el pasto.").correct).toBe(true);
    expect(g("U32.L02.a11", "Hubo globos y los niños jugaron.").correct).toBe(false);
    expect(g("U32.L02.a13", "Era lunes y llovía mucho. Yo estaba en la oficina y tenía hambre. De repente llegó mi jefe.").correct).toBe(true);
  });

  test("estaba + gerund, interrupted in the preterite", () => {
    expect(g("U32.L04.a04", "me estaba bañando").correct).toBe(true);
    expect(g("U32.L04.a04", "estaba bañandome")).toMatchObject({ correct: true, errorTag: "gerundio-tilde" });
    expect(g("U32.L04.a04", "me estuve bañando")).toMatchObject({ correct: false, errorTag: "estuve-gerundio" });
    expect(g("U32.L04.a06", "estaba dormiendo")).toMatchObject({ correct: false, errorTag: "gerundio-irregular" });
    expect(g("U32.L04.a09", "empezaba")).toMatchObject({ correct: false, errorTag: "interrupcion-imperfecto" });
    expect(g("U32.L04.a10", "Mi vecino estaba cenando y sus hijos estaban jugando.").correct).toBe(true);
    expect(g("U32.L04.a10", "Mi vecino estaba dormiendo y su hija estaba leyendo.").correct).toBe(false);
    expect(g("U32.L04.a12", "Perdón, estaba trabajando y no oí el teléfono.").correct).toBe(true);
    expect(g("U32.L04.a12", "Perdón, no oí el teléfono.").correct).toBe(false);
  });

  test("markers, and de repente with the preterite", () => {
    expect(g("U32.L05.a07", "al final").correct).toBe(true);
    expect(g("U32.L05.a10", "Primero fui al mercado. Después compré fruta y de repente empezó a llover. Al final me fui a casa.").correct).toBe(true);
    expect(g("U32.L05.a10", "Primero fui al mercado. Después compré fruta y de repente llovía. Al final me fui a casa.").correct).toBe(false);
    expect(g("U32.L05.a11", "De repente se cayó el pastel al piso.").correct).toBe(true);
    expect(g("U32.L05.a11", "El pastel se cayó al piso.").correct).toBe(false);
    expect(g("U32.L06.a07", "¡Qué susto! ¿Y qué hiciste?").correct).toBe(true);
    expect(g("U32.L06.a07", "Yo fui a Puebla también.").correct).toBe(false);
  });

  test("the trip story: target elements, and a long text", () => {
    const story =
      "El año pasado fui a Mérida con dos amigos. Era agosto y hacía muchísimo calor. La ciudad era tranquila y había casas de colores en todas las calles. Cada mañana desayunábamos huevos motuleños en un mercado y en la tarde caminábamos por el centro con un helado en la mano.\n\nResulta que el último día estábamos nadando en un cenote cuando de repente se apagaron las luces de la cueva. Nadie veía nada y mi amigo gritó. Entonces un guía prendió una lámpara y nos ayudó a salir. Al final nos reímos mucho y esa noche comimos cochinita pibil en un restaurante del centro. Nunca voy a olvidar ese viaje, porque fue el más divertido de mi vida y aprendí a no tener miedo.";
    expect(story.length).toBeGreaterThan(600);
    expect(g("U32.L06.a03", story).correct).toBe(true);
    expect(g("U32.L06.a03", story.replace("estábamos nadando", "nadamos")).correct).toBe(false);
    expect(g("U32.L06.a03", "Fui a Mérida. Hacía calor. Fue muy bonito.").correct).toBe(false);
  });
});

describe("grading in Unit 33", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("soler: present and imperfect, never the preterite", () => {
    expect(g("U33.L01.a02", "Suelo comer a las tres").correct).toBe(true);
    expect(g("U33.L01.a02", "Suelo de comer a las tres")).toMatchObject({ correct: false, errorTag: "soler-de" });
    expect(g("U33.L01.a04", "sole")).toMatchObject({ correct: false, errorTag: "soler-raiz" });
    expect(g("U33.L01.a06", "Entre semana suelo cenar como a las ocho").correct).toBe(true);
    expect(g("U33.L01.a07", "Solía visitar a mis abuelos").correct).toBe(true);
    expect(g("U33.L01.a07", "Solí jugar fútbol con mis primos")).toMatchObject({ correct: false, errorTag: "soler-preterito" });
    expect(g("U33.L01.a07", "Solí visitar a mis abuelos").correct).toBe(false);
    expect(g("U33.L01.a09", "Antes solía correr y solía levantarme temprano. Ahora suelo trabajar mucho y suelo dormir poco.").correct).toBe(true);
    expect(g("U33.L01.a09", "Antes solía correr y solía levantarme temprano. Ahora trabajo mucho.").correct).toBe(false);
  });

  test("ya no, todavía, seguir + gerund", () => {
    expect(g("U33.L02.a05", "Sigo vivir con mis papás")).toMatchObject({ correct: false, errorTag: "seguir-infinitivo" });
    expect(g("U33.L02.a06", "sigue a trabajar")).toMatchObject({ correct: false, errorTag: "seguir-infinitivo" });
    expect(g("U33.L02.a07", "Ya no fuma").correct).toBe(true);
    expect(g("U33.L02.a07", "Hana todavía fuma")).toMatchObject({ correct: false, errorTag: "ya-no-todavia" });
    expect(g("U33.L02.a08", "Sigue jugando tenis").correct).toBe(true);
    expect(g("U33.L02.a10", "Ya no como carne. Todavía vivo en Monterrey. Sigo trabajando en la tienda. Dejé de ver la tele.").correct).toBe(true);
    expect(g("U33.L02.a10", "Ya no como carne. Todavía vivo en Monterrey. Sigo trabajar en la tienda. Dejé de ver la tele.").correct).toBe(false);
    expect(g("U33.L02.a11", "Sí, sigo trabajando en el banco").correct).toBe(true);
    expect(g("U33.L02.a11", "Sí, trabajo en el banco").correct).toBe(false);
  });

  test("the chronicle, the reunion and the check", () => {
    expect(g("U33.L03.a03", "An apartment building").correct).toBe(true);
    expect(g("U33.L03.a03", "cafés").correct).toBe(false);
    expect(g("U33.L03.a08", "Both: she likes the life but misses her neighbours").correct).toBe(true);
    expect(g("U33.L04.a05", "No, en realidad yo vivía en Mérida").correct).toBe(true);
    expect(g("U33.L04.a07", "Solíamos jugar videojuegos").correct).toBe(true);
    expect(g("U33.L05.a02", "With wood before, now with an electric oven").correct).toBe(true);
    expect(g("U33.L05.a07", "De niño solí comer en casa de mi abuela")).toMatchObject({ correct: false, errorTag: "soler-preterito" });
    expect(g("U33.L05.a14", "fui")).toMatchObject({ correct: false, errorTag: "habito-preterito" });
    const life =
      "Hace diez años vivía en Oaxaca con mis papás. Solía despertarme a las siete y caminaba a la escuela con mi hermano. En la tarde solíamos jugar en la calle hasta muy tarde y mi mamá nos llamaba para cenar. Los domingos íbamos al mercado con mi abuela y comíamos tamales.\n\nAhora vivo en la Ciudad de México y trabajo en una oficina. Ya no camino a ningún lado porque todo está lejos, y la ciudad es mucho más ruidosa que mi pueblo. Todavía hablo con mi hermano todos los días y sigo comiendo tlayudas cuando puedo. Me gusta mi vida ahora, pero creo que antes era más tranquila y a veces extraño mucho a mi familia y a mis amigos de allá.";
    expect(g("U33.L04.a03", life).correct).toBe(true);
    expect(g("U33.L04.a03", life.replace("Solía despertarme", "Me despertaba").replace("solíamos jugar", "jugábamos")).correct).toBe(false);
  });
});

describe("grading in Unit 34", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("form: haber + participle", () => {
    expect(g("U34.L01.a04", "tengo trabajado")).toMatchObject({ correct: false, errorTag: "tener-por-haber" });
    expect(g("U34.L01.a05", "a comido")).toMatchObject({ correct: true, errorTag: "ha-a" });
    expect(g("U34.L01.a05", "ha comida")).toMatchObject({ correct: false, errorTag: "participio-concordancia" });
    expect(g("U34.L01.a10", "He estudiado, he cocinado, hemos paseado y he dormido mucho.").correct).toBe(true);
    expect(g("U34.L01.a10", "He estudiado y he cocinado.").correct).toBe(false);
    expect(g("U34.L01.a11", "Ya he comprado los refrescos, pero todavía no he hecho el pastel.").correct).toBe(true);
    expect(g("U34.L02.a06", "ha abrido")).toMatchObject({ correct: false, errorTag: "participio-regularizado" });
    expect(g("U34.L02.a10", "hemos echo")).toMatchObject({ correct: false, errorTag: "echo-hecho" });
    expect(g("U34.L02.a13", "Perdón, Toño ha roto un plato y yo no he lavado nada.").correct).toBe(true);
    expect(g("U34.L02.a13", "Perdón, Toño ha rompido un plato y yo no he lavado nada.").correct).toBe(false);
  });

  test("use: experience, open period, a time, and today in Mexico", () => {
    expect(g("U34.L03.a03", "He ido a Chiapas en 2019")).toMatchObject({ correct: false, errorTag: "perfecto-con-fecha" });
    expect(g("U34.L03.a04", "probaste")).toMatchObject({ correct: true, errorTag: "preterito-experiencia" });
    expect(g("U34.L03.a05", "he probado")).toMatchObject({ correct: false, errorTag: "perfecto-con-fecha" });
    expect(g("U34.L03.a11", "has comido")).toMatchObject({ correct: true, errorTag: "perfecto-hoy" });
    expect(g("U34.L03.a12", "He estado en Japón, nunca he visto la nieve y he leído mucho. Llegué a México en 2021 y me casé hace dos años.").correct).toBe(true);
    expect(g("U34.L03.a12", "He estado en Japón en 2015, nunca he visto la nieve y he leído mucho. Llegué a México en 2021.").correct).toBe(false);
    expect(g("U34.L04.a05", "She went to the supermarket and had lunch with her mother").correct).toBe(true);
    expect(g("U34.L04.a09", "Hoy me he levantado tardísimo y no he hecho nada")).toMatchObject({ correct: false, errorTag: "perfecto-hoy" });
  });

  test("the game and the check", () => {
    expect(g("U34.L05.a03", "Yo nunca he manejado un camión.").correct).toBe(true);
    expect(g("U34.L05.a05", "¿Alguna vez has visto una ballena?").correct).toBe(true);
    expect(g("U34.L05.a05", "Yo he visto una ballena.").correct).toBe(false);
    expect(g("U34.L05.a06", "¡Yo sí! Fui a Teotihuacán en 2018 y había mucha gente.").correct).toBe(true);
    expect(g("U34.L05.a07", "¿A poco? No te creo.").correct).toBe(true);
    expect(g("U34.L06.a07", "he lo leído")).toMatchObject({ correct: false, errorTag: "pronombre-entre-haber" });
    expect(g("U34.L06.a12", "Sign language; she has helped two schools for deaf children").correct).toBe(true);
    const profile =
      "Me llamo Ana y tengo 41 años. He trabajado en tres países y he aprendido cuatro idiomas. Nunca he vivido en una ciudad pequeña. En 2019 llegué a Mérida con mi esposo y el año pasado abrimos una cafetería pequeña cerca del centro. Me encanta cocinar y conocer gente nueva todos los días.";
    expect(g("U34.L06.a14", profile).correct).toBe(true);
    expect(g("U34.L06.a14", profile.replace("llegué", "he llegado")).correct).toBe(false);
  });
});

describe("grading in Unit 35", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("the accidental se agrees with the thing", () => {
    expect(g("U35.L01.a02", "Se me perdió las llaves")).toMatchObject({ correct: false, errorTag: "se-accidental-concordancia" });
    expect(g("U35.L01.a05", "A Iván se le cayó el café al piso").correct).toBe(true);
    expect(g("U35.L01.a05", "Iván se cayó el café")).toMatchObject({ correct: false, errorTag: "se-accidental-pronombre" });
    expect(g("U35.L01.a08", "Se le olvidó la junta")).toMatchObject({ correct: false, errorTag: "se-accidental-pronombre" });
    expect(g("U35.L01.a10", "Se me olvidó la tarea. Se me cayeron los platos. Se me perdió el pasaporte.").correct).toBe(true);
    expect(g("U35.L01.a10", "Se me olvidó la tarea. Se me cayó los platos. Se me perdió el pasaporte.").correct).toBe(false);
    expect(g("U35.L01.a11", "Perdón, se me hizo tarde y se me fue el metro.").correct).toBe(true);
    expect(g("U35.L06.a08", "Ana se le perdió el celular")).toMatchObject({ correct: false, errorTag: "se-accidental-pronombre" });
    expect(g("U35.L06.a09", "Se te fue el camión").correct).toBe(true);
  });

  test("reactions fit the news and the person", () => {
    expect(g("U35.L02.a06", "¡Qué padre! Felicidades").correct).toBe(true);
    expect(g("U35.L02.a06", "¡Qué pena!").correct).toBe(false);
    expect(g("U35.L02.a07", "Lo siento mucho, licenciada.").correct).toBe(true);
    expect(g("U35.L02.a07", "¡No manches! Lo siento")).toMatchObject({ correct: false, errorTag: "reaccion-registro" });
    expect(g("U35.L02.a07", "Neta, lo siento").correct).toBe(false);
    expect(g("U35.L02.a10", "¡Felicidades, tía! ¡Qué pena, tío Beto! ¡No inventes, Leo!").correct).toBe(true);
    expect(g("U35.L02.a10", "¡Felicidades! ¡Qué padre! ¡Genial!").correct).toBe(false);
    expect(g("U35.L05.a05", "¡No me diga! ¿Y les gustaron los tamales?").correct).toBe(true);
    expect(g("U35.L05.a05", "¡No manches! ¿Y qué hicieron?")).toMatchObject({ correct: false, errorTag: "reaccion-registro" });
    expect(g("U35.L05.a05", "¡No me digas! ¿Y qué hiciste?").correct).toBe(false);
  });

  test("anecdotes, in English or Spanish", () => {
    expect(g("U35.L03.a03", "pues").correct).toBe(true);
    expect(g("U35.L03.a05", "He forgot the wedding and turned up in sneakers").correct).toBe(true);
    expect(g("U35.L03.a09", "He missed the last bus").correct).toBe(true);
    expect(g("U35.L06.a03", "Her phone battery died").correct).toBe(true);
  });

  test("dialogue with the dash: lowercase after the narrator", () => {
    expect(g("U35.L04.a04", "—¿Qué hago? —me preguntó Iván").correct).toBe(true);
    expect(g("U35.L04.a04", "-¿Qué hago? -me preguntó Iván").correct).toBe(true);
    expect(g("U35.L04.a04", "—¿Qué hago? —Me preguntó Iván")).toMatchObject({ correct: false, errorTag: "raya-dialogo" });
    expect(g("U35.L04.a05", "—Ve así —le contesté.").correct).toBe(true);
    expect(g("U35.L04.a07", "—¡Estás empapado! —gritó Lucía.\n—Sí, se me olvidó el paraguas —dijo Toño.").correct).toBe(true);
    expect(g("U35.L04.a07", "Lucía le preguntó qué le pasó y Toño dijo que se le olvidó el paraguas.").correct).toBe(false);
    const story =
      "¿Te conté lo que me pasó en mi primer día de trabajo? Te va a dar risa. Era lunes y yo estaba muy nerviosa. Llegué temprano a la oficina y saludé a todos con una sonrisa. A las diez tenía una presentación importante con el director. Abrí la computadora y de repente me di cuenta de que se me olvidó la memoria con la presentación en mi casa.\n—¿Todo bien? —me preguntó el director.\n—Sí, sí, un momento —le contesté.\nEntonces le hablé a mi roomie y ella me mandó el archivo por correo. Al final la presentación salió muy bien, el director me felicitó y nadie supo nada de mi problema. Desde entonces siempre guardo todo en la nube.";
    expect(g("U35.L05.a07", story).correct).toBe(true);
    expect(g("U35.L05.a07", story.replace("\n—¿Todo bien? —me preguntó el director.\n—Sí, sí, un momento —le contesté.", " El director me preguntó si todo estaba bien.")).correct).toBe(false);
  });
});

describe("grading in Unit 36", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("the pluperfect is understood, never asked for", () => {
    expect(g("U36.L01.a05", "A lady had bought fifty for a party").correct).toBe(true);
    expect(g("U36.L01.a06", "No, it was still closed").correct).toBe(true);
    expect(g("U36.L01.a06", "Yes it was open").correct).toBe(false);
    expect(g("U36.L01.a09", "Toño, before she got home").correct).toBe(true);
    expect(g("U36.L02.a06", "The neighbours had asked the alcaldía to check it").correct).toBe(true);
    expect(g("U36.L02.a09", "To ask readers for photos").correct).toBe(true);
    expect(g("U36.L02.a10", "Tormenta tira árbol sobre coches").correct).toBe(true);
    // No productive pluperfect anywhere in B1 (CU2).
    for (const { a } of activities.filter(({ a }) => a.id.startsWith("U36."))) {
      const model = (a as { answers?: string[]; activityType?: string }).answers?.[0] ?? "";
      if (["OP", "EC", "JO", "TS"].includes((a as { activityType?: string }).activityType ?? "")) {
        expect(model, a.id).not.toMatch(/hab[ií]a(n|mos|s)? [a-záéíóúñ]+(ado|ido|to|cho)\b/);
      }
    }
  });

  test("summaries in one's own words", () => {
    const own =
      "¿Supiste que el domingo hubo una feria de plantas en la Alameda? Fue un montón de gente y los nopales se terminaron temprano. Según el periódico, a todos les gustó, pero no había suficientes baños. La alcaldía quiere hacerla cada mes, así que podemos ir juntos la próxima vez.";
    expect(g("U36.L03.a03", own).correct).toBe(true);
    expect(g("U36.L03.a03", own.replace("Fue un montón de gente", "Llegaron más de dos mil personas. Había vendedores de Xochimilco con flores")).correct).toBe(false);
    expect(g("U36.L03.a04", "Fíjate que con la tormenta se cayó un árbol enorme en mi calle.").correct).toBe(true);
    expect(g("U36.L03.a06", "No dice, pero seguro el seguro paga.").correct).toBe(true);
    expect(g("U36.L03.a06", "Cuesta mucho.").correct).toBe(false);
  });

  test("the course check", () => {
    expect(g("U36.L04.a03", "The street had turned into a river").correct).toBe(true);
    expect(g("U36.L04.a08", "Because people had already gone home").correct).toBe(true);
    expect(g("U36.L04.a10", "Vi")).toMatchObject({ correct: false, errorTag: "interrupcion-imperfecto" });
    expect(g("U36.L04.a11", "olvidó")).toMatchObject({ correct: false, errorTag: "se-accidental-concordancia" });
    expect(g("U36.L04.a12", "estuviste")).toMatchObject({ correct: true, errorTag: "preterito-experiencia" });
    const story =
      "Era viernes en la mañana y hacía un sol precioso. Hana y Lucía estaban en la central de autobuses con sus maletas y estaban muy emocionadas. Primero todo salió bien: subieron al camión y platicaron mucho. Mientras viajaban, Hana buscó su cartera en la bolsa, pero no la encontró. ¡Se le olvidó en el café de la central!\n—¿Qué voy a hacer sin dinero? —preguntó Hana.\n—Tranquila, yo te invito todo —le contestó Lucía.\nCuando llegaron a Veracruz, llovía muchísimo y el hotel estaba cerrado. De repente una señora muy amable salió de su casa y les ofreció un cuarto. Al final cenaron juntas, probaron un pescado delicioso y se rieron toda la noche. Al día siguiente Hana encontró su cartera: ¡la tenía Lucía en su maleta!";
    expect(g("U36.L04.a14", story).correct).toBe(true);
    expect(g("U36.L04.a14", story.replace("¡Se le olvidó en el café de la central!", "")).correct).toBe(false);
  });
});

describe("grading in Unit 37", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("regular future forms: the accent mark counts", () => {
    expect(g("U37.L01.a05", "comerás").correct).toBe(true);
    expect(g("U37.L01.a05", "comeras")).toMatchObject({ correct: false, errorTag: "futuro-tilde" });
    expect(g("U37.L01.a06", "vivirémos")).toMatchObject({ correct: false, errorTag: "futuro-tilde" });
    expect(g("U37.L01.a08", "llamé")).toMatchObject({ correct: false, errorTag: "futuro-sin-infinitivo" });
    expect(g("U37.L01.a09", "El año que viene cerrarán el mercado viejo, abrirán una biblioteca, lloverá poco y llegarán más turistas.").correct).toBe(true);
    expect(g("U37.L01.a09", "El año que viene van a cerrar el mercado y va a llover poco.").correct).toBe(false);
  });

  test("irregular stems, and habrá with plural things", () => {
    expect(g("U37.L02.a04", "teneremos")).toMatchObject({ correct: false, errorTag: "futuro-regularizado" });
    expect(g("U37.L02.a05", "podré").correct).toBe(true);
    expect(g("U37.L02.a07", "habrá").correct).toBe(true);
    expect(g("U37.L02.a07", "habrán")).toMatchObject({ correct: true, errorTag: "haber-plural" });
    expect(g("U37.L02.a11", "Para mi fiesta haré pozole, vendrán mis amigos de la oficina, pondré luces en el patio y habrá karaoke.").correct).toBe(true);
    expect(g("U37.L02.a11", "Para mi fiesta haceré pozole, vendrán mis amigos, pondré luces y habrá karaoke.").correct).toBe(false);
  });

  test("ir a for plans, the future for news and promises; neither is wrong", () => {
    expect(g("U37.L03.a05", "vas a hacer").correct).toBe(true);
    expect(g("U37.L03.a05", "harás")).toMatchObject({ correct: true, errorTag: "ir-a-futuro" });
    expect(g("U37.L03.a06", "Veo")).toMatchObject({ correct: true, errorTag: "presente-plan" });
    expect(g("U37.L03.a07", "va a abrir")).toMatchObject({ correct: true, errorTag: "ir-a-futuro" });
    expect(g("U37.L03.a09", "El sábado voy a jugar futbol y en la noche vamos a ver una película en casa de Toño.").correct).toBe(true);
    expect(g("U37.L03.a10", "Vecinos: el martes no habrá gas en la mañana. Los técnicos cambiarán el tanque del edificio.").correct).toBe(true);
  });

  test("the future of probability is about now", () => {
    expect(g("U37.L04.a06", "Tenerá")).toMatchObject({ correct: false, errorTag: "futuro-regularizado" });
    expect(g("U37.L04.a09", "A lo mejor se fundió un fusible.").correct).toBe(true);
    expect(g("U37.L04.a09", "No sé.").correct).toBe(false);
    expect(g("U37.L04.a10", "Estará en el metro sin señal. Tal vez se quedó dormido. Seguramente olvidó la cena.").correct).toBe(true);
    expect(g("U37.L04.a10", "A lo mejor está en el metro. Tal vez se durmió. Seguramente olvidó la cena.").correct).toBe(false);
    expect(g("U37.L07.a14", "va a estar")).toMatchObject({ correct: false, errorTag: "probabilidad-literal" });
  });

  test("reading predictions, and writing ten years ahead", () => {
    expect(g("U37.L05.a02", "Thursday").correct).toBe(true);
    expect(g("U37.L05.a03", "24 grados").correct).toBe(true);
    expect(g("U37.L05.a07", "No, it's a joke").correct).toBe(true);
    expect(g("U37.L07.a10", "It's free but you have to sign up online").correct).toBe(true);
    const text =
      "El próximo año voy a cambiar de trabajo porque quiero aprender cosas nuevas. También voy a tomar clases de cocina los sábados con mi hermano.\n\nEn diez años viviré en una casa pequeña en Oaxaca, con un jardín lleno de plantas y un árbol de limones. Trabajaré como maestra de inglés en una escuela pública y en las tardes daré clases particulares. Mis hijos irán a la escuela en bicicleta y los fines de semana visitaremos a mis papás en Puebla. A lo mejor tendré un gato o dos, porque me encantan los animales. Seguramente seré más tranquila y cocinaré mejor que ahora. Me prometo una cosa: nunca dejaré de aprender, y cada verano conoceré un pueblo nuevo del país.";
    expect(g("U37.L06.a03", text).correct).toBe(true);
    expect(g("U37.L06.a03", text.replace("A lo mejor tendré", "Tendré").replace("Seguramente seré", "Seré")).correct).toBe(false);
    expect(g("U37.L07.a15", "¡Hola, Lucía! Este fin voy a ir a Puebla con mi familia. Vamos a visitar a mi abuela y vamos a comer mole en el mercado. El domingo regreso temprano. Te prometo que te llevaré unos camotes y te llamaré en la noche.").correct).toBe(true);
  });
});

describe("grading in Unit 38", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("conditional forms: accent mark, stem, and not the imperfect", () => {
    expect(g("U38.L01.a05", "haría").correct).toBe(true);
    expect(g("U38.L01.a05", "haria")).toMatchObject({ correct: false, errorTag: "condicional-tilde" });
    expect(g("U38.L01.a05", "hacería")).toMatchObject({ correct: false, errorTag: "condicional-regularizado" });
    expect(g("U38.L01.a06", "podíamos")).toMatchObject({ correct: false, errorTag: "condicional-imperfecto" });
    expect(g("U38.L01.a10", "Me levantaría tarde, iría al mercado, cocinaría pozole, leería en el parque y saldría a bailar.").correct).toBe(true);
    expect(g("U38.L01.a10", "Me levantaría tarde, iría al mercado, cocinaría pozole, leería en el parque y saliría a bailar.").correct).toBe(false);
    // An imperfect that looks like a conditional doesn't count.
    expect(g("U38.L01.a11", "Con un año sabático yo quería viajar, prefería descansar y sugería cosas a mis amigos todo el tiempo.").correct).toBe(false);
  });

  test("soft advice and favours by person", () => {
    expect(g("U38.L02.a04", "hablo")).toMatchObject({ correct: false, errorTag: "yo-que-tu-presente" });
    expect(g("U38.L02.a05", "Deberías de")).toMatchObject({ correct: true, errorTag: "deberia-de" });
    expect(g("U38.L02.a06", "Debes salir más temprano. ¿Y si duermes en la casa de tu novia, que vive cerca?").correct).toBe(true);
    expect(g("U38.L02.a06", "Tienes que salir más temprano. Debes comprar un despertador.").correct).toBe(false);
    expect(g("U38.L02.a06", "Tienes que salir temprano. Yo que tú, compro un despertador.").correct).toBe(false);
    expect(g("U38.L02.a10", "Buenas tardes, doña Chayo. ¿Me podría recibir un paquete mañana? Llega en la mañana.").correct).toBe(true);
    expect(g("U38.L02.a10", "Oye, doña Chayo, ¿me puedes recibir un paquete?").correct).toBe(false);
    expect(g("U38.L02.a12", "Deberías hacer ejercicio en la mañana. Yo que tú, no vería series en la noche. ¿Y si tomas un té de manzanilla?").correct).toBe(true);
  });

  test("si + present, never the future", () => {
    expect(g("U38.L03.a03", "saldrás")).toMatchObject({ correct: false, errorTag: "si-futuro" });
    expect(g("U38.L03.a04", "llovería")).toMatchObject({ correct: false, errorTag: "si-futuro" });
    expect(g("U38.L03.a05", "voy a mandar").correct).toBe(true);
    expect(g("U38.L03.a08", "Si llueve el sábado, vamos a jugar dominó en casa.").correct).toBe(true);
    expect(g("U38.L03.a08", "Si lloverá el sábado, vamos a jugar dominó en casa.").correct).toBe(false);
    expect(g("U38.L03.a10", "Si alguien se pierde, llama al guía. Si hace frío, todos llevan chamarra. Si no hay lugar en el hotel, dormimos en casa de mi tía.").correct).toBe(true);
    expect(g("U38.L03.a10", "Si alguien se pierde, llama al guía. Si hará frío, todos llevan chamarra. Si no hay lugar, dormimos en casa de mi tía.").correct).toBe(false);
  });

  test("the advice column", () => {
    expect(g("U38.L04.a02", "She can't afford the dress").correct).toBe(true);
    expect(g("U38.L04.a03", "She sold her bike and stopped going out").correct).toBe(true);
    expect(g("U38.L04.a03", "Ask for a loan").correct).toBe(false);
    expect(g("U38.L04.a06", "Pedir un préstamo, porque tendría más deudas").correct).toBe(true);
    expect(g("U38.L04.a08", "Kind, she starts with something nice").correct).toBe(true);
    expect(g("U38.L04.a08", "She is harsh").correct).toBe(false);
  });

  test("helping Toño decide, and the column", () => {
    expect(g("U38.L05.a03", "¿Cuándo empiezas? ¿Qué dice tu mamá?").correct).toBe(true);
    expect(g("U38.L05.a03", "Acéptalo.").correct).toBe(false);
    expect(g("U38.L05.a04", "Deberías pensarlo bien. Si tu novia está de acuerdo, puedes ir un año.").correct).toBe(true);
    expect(g("U38.L05.a04", "Deberías pensarlo bien. Si tu novia estará de acuerdo, puedes ir.").correct).toBe(false);
    expect(g("U38.L05.a06", "Yo me quedaria aqui con mi familia.").correct).toBe(true);
    const column =
      "Querida amiga: gracias por escribirme, tu carta me tocó el corazón. Primero, no te sientas mal: muchas personas tienen problemas de dinero, y eso no dice nada malo de ti. Yo que tú, le diría la verdad a Paty en un lugar tranquilo, tal vez en un café. Si le hablas con cariño, ella va a entender, porque es tu mejor amiga. Deberías también pensar qué sí puedes hacer: ayudar con la decoración, hacer las invitaciones o cantar en la fiesta. ¿Y si buscan juntas un vestido más barato en un tianguis o en una tienda de segunda mano? A veces se encuentran cosas preciosas. Lo más importante es que vas a estar con ella en un día muy especial. Un abrazo.";
    expect(g("U38.L05.a07", column).correct).toBe(true);
    expect(g("U38.L05.a07", column.replace("Si le hablas con cariño", "Cuando le hables con cariño").replace("¿Y si buscan juntas", "Podrían buscar juntas")).correct).toBe(false);
  });

  test("the unit check", () => {
    expect(g("U38.L06.a02", "podía")).toMatchObject({ correct: false, errorTag: "condicional-imperfecto" });
    expect(g("U38.L06.a07", "querrías").correct).toBe(true);
    expect(g("U38.L06.a09", "A schedule: an hour of games after homework").correct).toBe(true);
    expect(g("U38.L06.a12", "tendrías")).toMatchObject({ correct: false, errorTag: "si-futuro" });
    expect(g("U38.L06.a13", "Buenas tardes. Yo que usted, no me preocuparía tanto, es normal a esa edad. Podría poner reglas claras con él y explicarle por qué. Si cumple las reglas, puede jugar el fin de semana. ¿Y si le compra un libro de su juego favorito? A mi hija le encantó.").correct).toBe(true);
    expect(g("U38.L06.a14", "Buenos días, señor Fermín. ¿Me podría prestar su escalera un momento?").correct).toBe(true);
    expect(g("U38.L06.a14", "Oye, ¿me prestas tu escalera?").correct).toBe(false);
  });
});

describe("grading in Unit 39", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("opinions with the indicative; Mexican forms accepted", () => {
    expect(g("U39.L01.a04", "de que")).toMatchObject({ correct: true, errorTag: "dequeismo" });
    expect(g("U39.L01.a07", "Creo que sea buena idea")).toMatchObject({ correct: false, errorTag: "opinion-subjuntivo" });
    expect(g("U39.L01.a08", "Creo que el metro es caro. Me parece que los tacos de canasta son los mejores. Según yo, el lunes es el peor día.").correct).toBe(true);
    expect(g("U39.L01.a08", "Creo que el metro es caro. Creo que los tacos son buenos. Pienso que el lunes es feo.").correct).toBe(false);
    expect(g("U39.L01.a09", "Creo que sea buena idea y me parece que los niños lo necesitan.").correct).toBe(false);
  });

  test("cause and consequence, with como first", () => {
    expect(g("U39.L02.a02", "Porque")).toMatchObject({ correct: true, errorTag: "porque-inicio" });
    expect(g("U39.L02.a03", "porque")).toMatchObject({ correct: false, errorTag: "causa-consecuencia" });
    expect(g("U39.L02.a05", "Como llovía mucho, no salimos de la casa.").correct).toBe(true);
    expect(g("U39.L02.a05", "No salimos como llovía mucho.")).toMatchObject({ correct: false, errorTag: "como-causal-final" });
    expect(g("U39.L02.a08", "Creo que caminar es muy sano porque mueves el cuerpo, así que camino diario. Para mí, el pan dulce es lo mejor.").correct).toBe(true);
    expect(g("U39.L02.a08", "Creo que caminar es muy sano y mueves el cuerpo todos los días. Para mí, el pan dulce es lo mejor.").correct).toBe(false);
  });

  test("contrast: pero / sino, sin embargo, aunque + a fact", () => {
    expect(g("U39.L03.a04", "Aunque es caro, lo compro.").correct).toBe(true);
    expect(g("U39.L03.a04", "Aunque sea caro, lo compro.")).toMatchObject({ correct: true, errorTag: "aunque-subjuntivo" });
    expect(g("U39.L03.a10", "pero")).toMatchObject({ correct: false, errorTag: "pero-sino" });
    expect(g("U39.L03.a07", "En el centro hay muchos museos; en cambio, no hay dónde estacionarse.").correct).toBe(true);
    expect(g("U39.L03.a07", "En el centro hay muchos museos, pero no hay dónde estacionarse.").correct).toBe(false);
  });

  test("agreeing in part, never dry", () => {
    expect(g("U39.L04.a05", "Tienes razón en que es cómodo, pero yo lo veo de otra forma porque me siento muy solo en casa.").correct).toBe(true);
    expect(g("U39.L04.a05", "No estoy de acuerdo.").correct).toBe(false);
    expect(g("U39.L04.a05", "Sí, pero estoy acuerdo en parte porque es cómodo.").correct).toBe(false);
    expect(g("U39.L04.a08", "Tienes razón, Lucía, falta luz. Pero lo de los perros, no sé, yo creo que solo hay que poner botes de basura.").correct).toBe(true);
  });

  test("the forum", () => {
    expect(g("U39.L05.a02", "She's for it: her kids have no garden").correct).toBe(true);
    expect(g("U39.L05.a03", "Against, he loses customers").correct).toBe(true);
    expect(g("U39.L05.a04", "Pollution went down 15%").correct).toBe(true);
    expect(g("U39.L05.a05", "Partly: she likes it but she needs to drive out").correct).toBe(true);
    expect(g("U39.L05.a05", "She is totally against").correct).toBe(false);
    expect(g("U39.L05.a07", "To summarise and send the comments to the city").correct).toBe(true);
  });

  test("a structured opinion and the meeting", () => {
    const text =
      "En mi opinión, tener mascotas en los departamentos es una buena idea si los dueños son responsables. Primero, porque los perros y los gatos acompañan mucho, sobre todo a las personas que viven solas o a los abuelitos. Además, cuidar a un animal te enseña a ser más paciente y más ordenado con tus horarios. Es cierto que algunos perros ladran mucho y molestan a los vecinos; sin embargo, eso pasa cuando nadie los saca a caminar o cuando pasan todo el día solos. También es verdad que los departamentos son pequeños, aunque un gato o un perro chico puede vivir muy feliz en poco espacio. Por eso creo que el edificio no debería prohibir las mascotas, sino poner reglas claras para todos: sacar a los perros dos veces al día, limpiar siempre lo que ensucian en el pasillo y respetar las horas de descanso de los demás vecinos.";
    expect(g("U39.L06.a03", text).correct).toBe(true);
    expect(g("U39.L06.a03", text.replace("Es cierto que algunos", "Algunos").replace("; sin embargo, eso pasa", ". Eso pasa").replace(", aunque un gato", ". Un gato").replace("También es verdad que", "")).correct).toBe(false);
    expect(g("U39.L06.a05", "Es cierto, doña Chayo, es caro. Pero la pintura protege las paredes.").correct).toBe(true);
    expect(g("U39.L06.a05", "Tienes razón, doña Chayo, pero la pintura protege las paredes.").correct).toBe(false);
  });

  test("the unit check", () => {
    expect(g("U39.L07.a04", "No, because he has a little girl and the school may call").correct).toBe(true);
    expect(g("U39.L07.a07", "pero")).toMatchObject({ correct: false, errorTag: "pero-sino" });
    expect(g("U39.L07.a10", "Estoy acuerdo contigo")).toMatchObject({ correct: false, errorTag: "estar-acuerdo" });
    expect(g("U39.L07.a11", "Puede ser, pero yo creo que es mejor pedirlo con respeto, ya que muchos papás tienen que contestar.").correct).toBe(true);
    const opinion =
      "Para mí, la idea del postre es muy buena y otros restaurantes deberían copiarla. Primero, porque la comida es un momento para platicar con la familia. Además, la gente sigue libre de usar su celular si quiere. Es cierto que algunas personas necesitan estar pendientes de su trabajo; sin embargo, pueden dejar el celular en la mesa sin tocarlo. En conclusión, invitar a la gente es mucho mejor que prohibir cosas, y la verdad es que un postre gratis convence a cualquiera, hasta a mi tío, que nunca suelta su celular.";
    expect(g("U39.L07.a13", opinion).correct).toBe(true);
    expect(g("U39.L07.a13", opinion.replace("En conclusión, invitar", "Invitar")).correct).toBe(false);
  });
});

describe("grading in Unit 40", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("que never disappears, and agrees", () => {
    expect(g("U40.L01.a04", "el pan compré")).toMatchObject({ correct: false, errorTag: "que-omitido" });
    expect(g("U40.L01.a06", "vende")).toMatchObject({ correct: false, errorTag: "relativo-concordancia" });
    expect(g("U40.L01.a08", "Hay una panadería que abre a las seis. Tengo un vecino que toca la guitarra. Hay una tienda que vende de todo y un mercado que tiene flores.").correct).toBe(true);
    expect(g("U40.L01.a08", "Hay una panadería. Tengo un vecino músico. Hay una tienda y un mercado con flores.").correct).toBe(false);
    expect(g("U40.L01.a09", "Mi edificio es el que tiene un árbol enfrente, al lado de una farmacia que está abierta siempre. Toca el timbre que dice Pérez.").correct).toBe(true);
  });

  test("donde, con quien, lo que", () => {
    expect(g("U40.L02.a04", "Que")).toMatchObject({ correct: false, errorTag: "lo-que" });
    expect(g("U40.L02.a05", "dónde")).toMatchObject({ correct: false, errorTag: "donde-tilde" });
    expect(g("U40.L02.a06", "qué").correct).toBe(true);
    expect(g("U40.L02.a07", "que")).toMatchObject({ correct: false, errorTag: "relativo-preposicion" });
    expect(g("U40.L02.a10", "Crecí en un rancho donde había muchas vacas. Mi primo, con quien jugaba todo el día, ahora vive en Canadá. Lo que extraño es el silencio de las noches.").correct).toBe(true);
    expect(g("U40.L02.a10", "Crecí en un rancho con muchas vacas. Mi primo jugaba conmigo todo el día y ahora vive en Canadá. Lo que extraño es el silencio.").correct).toBe(false);
  });

  test("defining without the word", () => {
    expect(g("U40.L03.a04", "Es una cosa que abres cuando llueve.").correct).toBe(true);
    expect(g("U40.L03.a04", "Es una sombrilla para la lluvia.").correct).toBe(false);
    expect(g("U40.L03.a07", "Es una persona que arregla las fugas de agua.").correct).toBe(true);
    expect(g("U40.L03.a08", "Disculpe, necesito una herramienta que sirve para quitar tornillos, la que tiene punta plana.").correct).toBe(true);
    expect(g("U40.L03.a08", "Disculpe, necesito un desarmador que sirve para quitar tornillos.").correct).toBe(false);
  });

  test("quedar, pasar, llevar + time", () => {
    expect(g("U40.L04.a05", "vivir")).toMatchObject({ correct: false, errorTag: "llevar-tiempo" });
    expect(g("U40.L04.a05", "de vivir")).toMatchObject({ correct: true, errorTag: "llevar-de" });
    expect(g("U40.L04.a06", "Tengo dos horas esperando el camión").correct).toBe(true);
    expect(g("U40.L04.a06", "Estoy esperando el camión por dos horas")).toMatchObject({ correct: false, errorTag: "llevar-tiempo" });
    expect(g("U40.L04.a10", "Tengo cuatro años viviendo en Puebla. Llevo un año y medio aprendiendo español. Llevo tres meses en mi trabajo nuevo.").correct).toBe(true);
    expect(g("U40.L04.a10", "Vivo en Puebla desde hace cuatro años. Aprendo español. Trabajo aquí.").correct).toBe(false);
    expect(g("U40.L04.a11", "¡Hola, Mónica! Hay una farmacia que queda en la esquina de Fresno. Yo tengo diez años aquí. ¿Te late un café el domingo?").correct).toBe(true);
  });

  test("reviews", () => {
    expect(g("U40.L05.a04", "The noodle soup").correct).toBe(true);
    expect(g("U40.L05.a05", "He waited too long").correct).toBe(true);
    expect(g("U40.L05.a06", "For families, not for a date").correct).toBe(true);
    expect(g("U40.L05.a07", "To say thank you and explain the changes").correct).toBe(true);
  });

  test("recommending a place, and the check", () => {
    const review =
      "Te recomiendo el mercado de Coyoacán, que queda a tres cuadras del metro. Es un lugar donde puedes desayunar, comprar fruta y hasta mandar arreglar unos zapatos. Lo que más me gusta son las tostadas de un puesto que está al fondo, junto a las flores. La señora que las prepara lleva treinta años en el mismo lugar y siempre te regala una probadita de salsa. Es perfecto para ir con amigos o con la familia, porque hay de todo y los precios son buenos. Además, el ambiente es muy alegre, así que siempre salgo de buen humor. Eso sí, yo que tú, iría entre semana, ya que los domingos hay muchísima gente y es difícil encontrar lugar para sentarse.";
    expect(g("U40.L06.a03", review).correct).toBe(true);
    expect(g("U40.L06.a03", review.replace("que queda a tres cuadras del metro", "cerca del metro")).correct).toBe(false);
    expect(g("U40.L06.a05", "Hay un café vegano que queda junto al metro Coyoacán, con pasteles riquísimos.").correct).toBe(true);
    expect(g("U40.L06.a06", "Es un menú del día con sopa, arroz y guisado, a un precio fijo.").correct).toBe(true);
    expect(g("U40.L07.a02", "The courtyard with the mountain view").correct).toBe(true);
    expect(g("U40.L07.a05", "Five years, and the wifi only works at reception").correct).toBe(true);
    expect(g("U40.L07.a08", "que")).toMatchObject({ correct: false, errorTag: "relativo-lugar" });
    expect(g("U40.L07.a14", "¡Qué bueno que ya estás aquí! Te recomiendo una taquería que queda en la esquina de tu calle, donde hacen unos tacos de suadero buenísimos. Vale la pena porque son baratos y la salsa es casera. Yo que tú, iría el viernes en la noche, que es cuando hay más ambiente.").correct).toBe(true);
  });
});

describe("grading in Unit 41", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("work words, Mexican usage and register", () => {
    expect(g("U41.L01.a02", "Night shift, and a year-end bonus").correct).toBe(true);
    expect(g("U41.L01.a04", "Social service at a school, and she wants to graduate").correct).toBe(true);
    expect(g("U41.L01.a05", "por")).toMatchObject({ correct: false, errorTag: "trabajar-por" });
    expect(g("U41.L01.a06", "Soy una contadora")).toMatchObject({ correct: true, errorTag: "articulo-profesion" });
    expect(g("U41.L01.a08", "Soy maestro de inglés en una secundaria. Trabajo en el turno matutino, de siete a una. Estudié la licenciatura en Letras y ahora estoy estudiando una maestría.").correct).toBe(true);
    expect(g("U41.L01.a08", "Me gusta mucho el café y los perros. Vivo en una casa grande con mi familia y mis tres gatos.").correct).toBe(false);
  });

  test("false friends", () => {
    expect(g("U41.L02.a03", "Actualmente no me gusta mi trabajo")).toMatchObject({ correct: false, errorTag: "falso-amigo" });
    expect(g("U41.L02.a03", "La verdad, no me gusta mi trabajo").correct).toBe(true);
    expect(g("U41.L02.a04", "Realicé que necesitaba un cambio")).toMatchObject({ correct: false, errorTag: "falso-amigo" });
    expect(g("U41.L02.a05", "Voy a la librería")).toMatchObject({ correct: false, errorTag: "falso-amigo" });
    expect(g("U41.L02.a09", "Apliqué a un trabajo en un banco")).toMatchObject({ correct: true, errorTag: "aplicar-a" });
    expect(g("U41.L02.a11", "Actualmente trabajo desde casa. En realidad, extraño la oficina. El mes pasado me di cuenta de que necesito ver gente.").correct).toBe(true);
    expect(g("U41.L02.a11", "Actualmente trabajo desde casa. En realidad, extraño la oficina. Realicé que necesito ver gente.").correct).toBe(false);
  });

  test("the offer and the CV", () => {
    expect(g("U41.L03.a03", "One year of experience and cash handling").correct).toBe(true);
    expect(g("U41.L03.a03", "Tips and training").correct).toBe(false);
    expect(g("U41.L03.a06", "Handling the cash register").correct).toBe(true);
    expect(g("U41.L03.a07", "Yes, she has experience and a barista course").correct).toBe(true);
  });

  test("the interview with usted", () => {
    expect(g("U41.L04.a03", "Mucho gusto. He trabajado cuatro años como mesera y me encanta atender a la gente.").correct).toBe(true);
    expect(g("U41.L04.a03", "Mucho gusto. He trabajado cuatro años como mesera, ¿y tú?").correct).toBe(false);
    expect(g("U41.L04.a05", "Todavía no, pero en mi trabajo anterior contaba el dinero de las propinas.").correct).toBe(true);
    expect(g("U41.L04.a05", "Sí, claro.").correct).toBe(false);
    expect(g("U41.L04.a06", "Me gustaría ser gerente. Tendré mi título y hablaré inglés.").correct).toBe(true);
    expect(g("U41.L04.a07", "Me gustaría saber cuál es el horario de los sábados.").correct).toBe(false);
    expect(g("U41.L04.a07", "Me gustaría saber, ¿cuál es el horario de los sábados?").correct).toBe(true);
    expect(g("U41.L04.a07", "¿Tú sabes cuánto pagan?").correct).toBe(false);
  });

  test("the B1.2 course check", () => {
    expect(g("U41.L05.a03", "He would lose customers and have to hire someone").correct).toBe(true);
    expect(g("U41.L05.a04", "No, he says it could work for an office").correct).toBe(true);
    expect(g("U41.L05.a08", "1800 pesos with the ingredients").correct).toBe(true);
    expect(g("U41.L05.a10", "haceré")).toMatchObject({ correct: false, errorTag: "futuro-regularizado" });
    expect(g("U41.L05.a12", "tendrás")).toMatchObject({ correct: false, errorTag: "si-futuro" });
    const advice =
      "¡Felicidades por la maestría, Toño! Entiendo que es difícil decidir. Para mí, estudiar es una inversión, pero el dinero también importa. Yo que tú, hablaría con tus papás para ver si te pueden ayudar un tiempo. Si la maestría tiene buenas becas, deberías aceptarla, porque después vas a encontrar mejores trabajos. Otra opción: ¿y si le preguntas a la empresa si puedes empezar después de la maestría? Lo importante es que no te quedes con la duda toda la vida. ¡Ánimo, amigo!";
    expect(g("U41.L05.a14", advice).correct).toBe(true);
    expect(g("U41.L05.a14", advice.replace("Si la maestría tiene buenas becas, deberías", "Deberías")).correct).toBe(false);
    const opinion =
      "Creo que la semana laboral de cuatro días podría funcionar en México, aunque no en todos los trabajos. Primero, porque mucha gente pasa dos o tres horas al día en el transporte y llega cansadísima a la oficina. Con un día más para descansar, la gente trabajaría con más energía y cometería menos errores. Además, tendríamos más tiempo para la familia, el ejercicio o para estudiar algo nuevo. Es cierto que las tiendas pequeñas y los hospitales necesitan abrir todos los días; sin embargo, podrían organizar los turnos para que cada persona descanse tres días diferentes. Lo que me preocupa es que algunas empresas quieran pagar menos. En conclusión, me parece una buena idea si se respeta el sueldo y se prueba primero en algunas empresas.";
    expect(g("U41.L05.a15", opinion).correct).toBe(true);
    expect(g("U41.L05.a15", opinion.replace("Es cierto que las tiendas", "Las tiendas").replace("; sin embargo, podrían", ". Podrían").replace(", aunque no en todos", " en todos").replace("me parece una buena idea si se respeta", "me parece una buena idea con")).correct).toBe(false);
  });
});

describe("grading in Unit 42", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("subjunctive forms from yo, and the six irregulars", () => {
    expect(g("U42.L01.a02", "tena")).toMatchObject({ correct: false, errorTag: "subjuntivo-desde-infinitivo" });
    expect(g("U42.L01.a04", "hablas")).toMatchObject({ correct: false, errorTag: "subjuntivo-indicativo" });
    expect(g("U42.L01.a08", "busce")).toMatchObject({ correct: false, errorTag: "subjuntivo-ortografia" });
    expect(g("U42.L02.a03", "estes")).toMatchObject({ correct: false, errorTag: "subjuntivo-tilde" });
    expect(g("U42.L02.a05", "hay")).toMatchObject({ correct: false, errorTag: "ojala-indicativo" });
    expect(g("U42.L02.a07", "de")).toMatchObject({ correct: false, errorTag: "subjuntivo-tilde" });
    expect(g("U42.L02.a11", "¡Que te vaya bonito! Ojalá que no haya tráfico, que el clima sea bueno y que estés feliz.").correct).toBe(true);
    expect(g("U42.L02.a11", "¡Que te vaya bonito! Ojalá que no hay tráfico, que el clima sea bueno y que estés feliz.").correct).toBe(false);
  });

  test("wishes: ojalá always takes the subjunctive", () => {
    expect(g("U42.L03.a03", "hará")).toMatchObject({ correct: false, errorTag: "ojala-indicativo" });
    expect(g("U42.L03.a05", "nos vemos")).toMatchObject({ correct: false, errorTag: "ojala-indicativo" });
    expect(g("U42.L03.a06", "¡Pobre! Que descanses mucho.").correct).toBe(true);
    expect(g("U42.L03.a06", "¡Pobre! Ojalá que estás mejor mañana.").correct).toBe(false);
    expect(g("U42.L03.a07", "Tranquila, todo va a salir bien.").correct).toBe(false);
    expect(g("U42.L03.a09", "Toño, ¡que te mejores! Hana, ojalá que encuentres algo cerca del metro. Lucía, ¡que te diviertas en Mérida!").correct).toBe(true);
    expect(g("U42.L03.a09", "Toño, ¡que te mejores! Hana, suerte. Lucía, ¡que te diviertas!").correct).toBe(false);
  });

  test("same subject or another: infinitive or que + subjunctive", () => {
    expect(g("U42.L04.a05", "Quiero tú venir")).toMatchObject({ correct: false, errorTag: "quiero-tu-infinitivo" });
    expect(g("U42.L04.a05", "Quiero que vienes")).toMatchObject({ correct: false, errorTag: "subjuntivo-indicativo" });
    expect(g("U42.L04.a08", "que estudie")).toMatchObject({ correct: false, errorTag: "mismo-sujeto-subjuntivo" });
    expect(g("U42.L04.a11", "Quiero que mi novio cocine más. Mi mamá quiere que vaya a verla cada domingo. Yo quiero viajar a Perú.").correct).toBe(true);
    expect(g("U42.L04.a11", "Quiero que mi novio cocine más. Mi mamá quiere que voy a verla cada domingo. Yo quiero viajar a Perú.").correct).toBe(false);
    expect(g("U42.L04.a11", "Quiero tú cocinar más. Mi mamá quiere que vaya a verla. Yo quiero viajar.").correct).toBe(false);
    expect(g("U42.L04.a12", "¡Hola! Te pido que laves los trastes y que recojas tus zapatos de la sala, porfa.").correct).toBe(true);
  });

  test("good wishes, with usted for the boss", () => {
    const wishesText =
      "Este año tengo muchos deseos. Ojalá que mi papá se recupere pronto de su operación y que pueda volver a caminar sin dolor. Espero que mi hermano termine la carrera, porque ya le falta muy poco. Quiero que mi familia y yo pasemos más tiempo juntos, aunque sea los domingos. Para mí, ojalá que encuentre un trabajo más cerca de mi casa y que tenga tiempo para leer. Y ojalá que este año haya más paz, menos prisa en las calles y más tardes tranquilas con un café y un buen libro en la mano.";
    expect(g("U42.L05.a04", wishesText).correct).toBe(true);
    expect(g("U42.L05.a04", wishesText.replace("Quiero que mi familia y yo pasemos", "Mi familia y yo vamos a pasar").replace("Espero que mi hermano termine", "Mi hermano va a terminar")).correct).toBe(false);
    expect(g("U42.L05.a05", "Querida licenciada, le deseo que descanse mucho. ¡Que disfrute a sus nietos!").correct).toBe(true);
    expect(g("U42.L05.a05", "Querida licenciada, ¡que disfrutes a tus nietos!").correct).toBe(false);
  });

  test("the unit check", () => {
    expect(g("U42.L06.a06", "empieze")).toMatchObject({ correct: false, errorTag: "subjuntivo-ortografia" });
    expect(g("U42.L06.a08", "que descanse")).toMatchObject({ correct: false, errorTag: "mismo-sujeto-subjuntivo" });
    expect(g("U42.L06.a10", "Quiero tú saber la verdad")).toMatchObject({ correct: false, errorTag: "quiero-tu-infinitivo" });
    expect(g("U42.L06.a13", "Mis niños queridos: espero que sean buenas personas y que ayuden siempre a sus papás en la casa. Ojalá que viajen mucho, que conozcan el mundo y que nunca se olviden de su abuela.").correct).toBe(true);
    expect(g("U42.L06.a14", "Ojala que no llueva el sabado")).toMatchObject({ correct: false, errorTag: "subjuntivo-tilde" });
  });
});

describe("grading in Unit 43", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("separates influence from information and catches the indicative", () => {
    expect(g("U43.L01.a02", "descanses").correct).toBe(true);
    expect(g("U43.L01.a05", "llevas")).toMatchObject({ correct: false, errorTag: "influencia-indicativo" });
    expect(g("U43.L01.a08", "Te recomiendo que pruebes el pozole.").correct).toBe(true);
    expect(g("U43.L01.a08", "Recomiendo tú probar el pozole")).toMatchObject({ correct: false, errorTag: "recomiendo-tu-infinitivo" });
    expect(g("U43.L01.a08", "Te recomiendo que pruebas el pozole")).toMatchObject({ correct: false, errorTag: "influencia-indicativo" });
    expect(g("U43.L01.a09", "esté")).toMatchObject({ correct: false, errorTag: "decir-informa-pide" });
    expect(g("U43.L01.a10", "espero")).toMatchObject({ correct: false, errorTag: "decir-informa-pide" });
    expect(g("U43.L01.a11", "Te recomiendo que descanses mucho y te sugiero que no vayas al gimnasio esta semana.").correct).toBe(true);
    expect(g("U43.L01.a11", "Te recomiendo que descansas mucho y te sugiero que no vayas al gimnasio esta semana.").correct).toBe(false);
    expect(g("U43.L01.a11", "Te recomiendo descansar mucho y no ir al gimnasio.").correct).toBe(false);
    expect(g("U43.L01.a12", "¡Qué bien! Te recomiendo que traigas tenis cómodos. Te sugiero que visites el mercado. Te pido que me mandes un mensaje cuando llegues.").correct).toBe(true);
    expect(g("U43.L01.a12", "¡Qué bien! Te recomiendo que vas al mercado. Te sugiero que visites el mercado. Te pido que me mandes un mensaje.").correct).toBe(false);
  });

  test("checks value judgements, with the infinitive for everyone", () => {
    expect(g("U43.L02.a04", "sales")).toMatchObject({ correct: false, errorTag: "valoracion-indicativo" });
    expect(g("U43.L02.a05", "de llevar")).toMatchObject({ correct: false, errorTag: "valoracion-de" });
    expect(g("U43.L02.a07", "llegues").correct).toBe(true);
    expect(g("U43.L02.a09", "Es normal que tengas miedo. Es importante que duermas bien el domingo. Más vale que no llegues tarde.").correct).toBe(true);
    expect(g("U43.L02.a09", "Es normal que tienes miedo. Es importante que duermas bien el domingo. Más vale que no llegues tarde.").correct).toBe(false);
    expect(g("U43.L02.a10", "Es importante sacar la basura los martes y es necesario cerrar la puerta con llave. Ana, es mejor que no uses mi taza. Beto, más vale que limpies el baño hoy.").correct).toBe(true);
    expect(g("U43.L02.a10", "Ana, es mejor que no uses mi taza. Beto, más vale que limpies el baño hoy.").correct).toBe(false);
  });

  test("reads the heat leaflet and writes to doña Chayo with usted", () => {
    expect(g("U43.L03.a03", "From 12 to 4").correct).toBe(true);
    expect(g("U43.L03.a06", "Leave a kid in the car").correct).toBe(true);
    expect(g("U43.L03.a08", "Doña Chayo, le recomiendo que use ropa ligera. Es mejor que no salga al mediodía. Y le pido que me llame si necesita algo.").correct).toBe(true);
    expect(g("U43.L03.a08", "Doña Chayo, te recomiendo que uses ropa ligera. Es mejor que no salgas al mediodía. Y te pido que me llames si necesitas algo.").correct).toBe(false);
  });

  test("checks the welcome text and the chat with Daniel", () => {
    const welcome =
      "¡Bienvenido a Oaxaca, Marco! Vas a ver que la ciudad es preciosa y la gente es muy amable. Primero, es importante que compres una tarjeta para el camión, porque así es más barato moverse por todos lados. Te recomiendo que vayas al mercado 20 de Noviembre a comer tlayudas y que pruebes el chocolate de agua. Si buscas casa, yo que tú, no viviría lejos del centro, porque los camiones pasan poco en la noche. También te sugiero que camines por el barrio de Jalatlaco los domingos, que es muy tranquilo. Y más vale que traigas bloqueador, porque el sol pega fuerte aunque no haga calor. En julio es mejor que reserves todo con tiempo, porque llega muchísima gente para la Guelaguetza. Ojalá que te sientas en casa muy pronto y que conozcas a muchos amigos. ¡Aquí estoy para lo que necesites!";
    expect(g("U43.L04.a03", welcome).correct).toBe(true);
    expect(g("U43.L04.a03", welcome.replace("yo que tú, no viviría", "no es buena idea vivir")).correct).toBe(false);
    expect(g("U43.L04.a04", "¡Hola, Daniel! ¿De qué ciudad eres? ¿Tienes familia aquí?").correct).toBe(true);
    expect(g("U43.L04.a05", "Ah, entonces te recomiendo que uses cortinas oscuras. Y es mejor que pasees a Chicharrón en la mañana.").correct).toBe(true);
    expect(g("U43.L04.a06", "Ni idea, pero te sugiero que le preguntes al señor de la tienda.").correct).toBe(true);
    expect(g("U43.L04.a06", "Te sugiero que le preguntes al señor de la tienda.").correct).toBe(false);
  });

  test("checks the Unit 43 check", () => {
    expect(g("U43.L05.a04", "the drains and the roofs").correct).toBe(true);
    expect(g("U43.L05.a06", "haces")).toMatchObject({ correct: false, errorTag: "influencia-indicativo" });
    expect(g("U43.L05.a09", "tenga")).toMatchObject({ correct: false, errorTag: "decir-informa-pide" });
    expect(g("U43.L05.a08", "llegar").correct).toBe(true);
    const emma =
      "¡Hola, Emma! Qué bueno que vienes. Te recomiendo que busques un cuarto cerca de la universidad, así no pierdes tiempo en el tráfico. Es importante que practiques español con tus compañeros todos los días, aunque te dé pena. Yo que tú, me inscribiría a clases de baile. ¡Ojalá que la pases increíble!";
    expect(g("U43.L05.a11", emma).correct).toBe(true);
    expect(g("U43.L05.a11", emma.replace("Es importante que practiques", "Es importante practicar").replace("aunque te dé pena", "aunque es difícil")).correct).toBe(false);
  });
});

describe("grading in Unit 44", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("names feelings with estar, verbs like gustar and reflexives", () => {
    expect(g("U44.L01.a03", "orgulloso")).toMatchObject({ correct: false, errorTag: "concordancia-genero" });
    expect(g("U44.L01.a04", "Toño es preocupado")).toMatchObject({ correct: false, errorTag: "ser-emocion" });
    expect(g("U44.L01.a05", "Estoy embarazada")).toMatchObject({ correct: false, errorTag: "falso-amigo" });
    expect(g("U44.L01.a05", "Me da vergüenza").correct).toBe(true);
    expect(g("U44.L01.a06", "Siento aliviada")).toMatchObject({ correct: false, errorTag: "sentirse-reflexivo" });
    expect(g("U44.L01.a10", "He's fed up").correct).toBe(true);
    expect(g("U44.L01.a12", "embarrassed").correct).toBe(true);
    expect(g("U44.L01.a13", "Estoy muy feliz por ella. Me enojo mucho conmigo. Me pone nerviosa hablar frente a tanta gente.").correct).toBe(true);
    expect(g("U44.L01.a13", "Soy muy feliz por ella. Me enojo mucho conmigo. Me pone nerviosa hablar.").correct).toBe(false);
    expect(g("U44.L01.a13", "Estoy muy feliz por ella. Estoy enojada. Estoy nerviosa.").correct).toBe(false);
    expect(g("U44.L01.a13", "Soy preocupada por ella. Me enojo mucho conmigo. Me pone nerviosa hablar.").correct).toBe(false);
    const week = "Esta semana me sentí bastante bien, aunque el lunes estaba muy cansado porque dormí poco. Me preocupa un poco mi examen del viernes, pero estudié mucho y me siento preparado. El miércoles vi a mis primos y me alegré mucho, porque hace meses que no los veía. Me da coraje que mi vecino ponga música tan fuerte en la noche.";
    expect(g("U44.L01.a14", week).correct).toBe(true);
    expect(g("U44.L01.a14", "Esta semana me sentí bien. Me preocupa mi examen.").correct).toBe(false);
  });

  test("uses the subjunctive for what others do and the infinitive for yourself", () => {
    expect(g("U44.L02.a04", "trabaja")).toMatchObject({ correct: false, errorTag: "emocion-indicativo" });
    expect(g("U44.L02.a07", "recoga")).toMatchObject({ correct: false, errorTag: "subjuntivo-ortografia" });
    expect(g("U44.L02.a08", "que yo esté")).toMatchObject({ correct: false, errorTag: "emocion-mismo-sujeto" });
    expect(g("U44.L02.a09", "que").correct).toBe(true);
    expect(g("U44.L02.a11", "duermes")).toMatchObject({ correct: false, errorTag: "influencia-indicativo" });
    const city = "Me encanta que la ciudad tenga tantos murales. Me gusta que los vecinos se conozcan. Me alegra que haya ferias cada mes. Me molesta que los coches no respeten a los peatones. Me preocupa que no llueva.";
    expect(g("U44.L02.a12", city).correct).toBe(true);
    expect(g("U44.L02.a12", city.replace("Me molesta que los coches no respeten a los peatones. Me preocupa que no llueva.", "Me encanta que la gente sea amable.")).correct).toBe(false);
    expect(g("U44.L02.a12", city.replace("Me alegra que haya", "Me alegra que hay")).correct).toBe(false);
    expect(g("U44.L02.a13", "Oye, me molesta que pongas la música tan alto en la noche y me enoja que no laves tu ropa. ¿Podrías cambiar eso, porfa?").correct).toBe(true);
    expect(g("U44.L02.a13", "Me molesta que pones la música tan alto y me enoja que no laves tu ropa. Porfa.").correct).toBe(false);
  });

  test("reads the family chat and reacts to it", () => {
    expect(g("U44.L03.a03", "That they operate on him so fast").correct).toBe(true);
    expect(g("U44.L03.a06", "She worked the night shift").correct).toBe(true);
    expect(g("U44.L03.a09", "Fer, me emociona mucho, ¡felicidades! Me alegra que vayas a ser mamá. Tío, me preocupa que te duela tanto. Abuelo, ojalá que mandes más fotos.").correct).toBe(true);
    expect(g("U44.L03.a09", "Felicidades, Fer. Tío, ojalá que te vaya bien. Abuelo, ojalá que mandes más fotos y que comas pastel.").correct).toBe(false);
  });

  test("reacts with empathy in the call and the message", () => {
    expect(g("U44.L04.a02", "este")).toMatchObject({ correct: false, errorTag: "subjuntivo-tilde" });
    expect(g("U44.L04.a03", "dieron").correct).toBe(true);
    expect(g("U44.L04.a05", "¡Qué bueno que te dieron el trabajo! Felicidades.").correct).toBe(true);
    expect(g("U44.L04.a05", "Qué pena, Toño.").correct).toBe(false);
    expect(g("U44.L04.a06", "Ay, siento mucho que tu mamá esté tan triste. ¿Y tú cómo estás?").correct).toBe(true);
    expect(g("U44.L04.a06", "Ay, siento mucho que tu mamá está tan triste. ¿Y tú cómo estás?").correct).toBe(false);
    expect(g("U44.L04.a06", "Ay, siento mucho que tu mamá esté tan triste.").correct).toBe(false);
    expect(g("U44.L04.a07", "Es mejor que hables con ella antes de decidir.").correct).toBe(true);
    const msg = "Caro, qué semana tan horrible. Siento muchísimo que te hayan corrido, no te lo merecías. Y me da mucha pena que tu depa se inundara con la tormenta. Me alegra que tus papás vivan cerca y que puedas quedarte con ellos unos días. Cuenta conmigo para lo que necesites: puedo ayudarte a buscar trabajo o a limpiar el depa el fin de semana. Te quiero mucho, amiga.";
    expect(g("U44.L04.a08", msg).correct).toBe(true);
    expect(g("U44.L04.a08", msg.replace("Cuenta conmigo para lo que necesites: puedo ayudarte", "Seguro que pronto vas a estar bien: vas")).correct).toBe(false);
  });

  test("checks the Unit 44 check", () => {
    expect(g("U44.L05.a02", "She felt lonely because she misses her family").correct).toBe(true);
    expect(g("U44.L05.a06", "sabe")).toMatchObject({ correct: false, errorTag: "emocion-indicativo" });
    expect(g("U44.L05.a07", "que yo cocine")).toMatchObject({ correct: false, errorTag: "emocion-mismo-sujeto" });
    expect(g("U44.L05.a10", "Soy harta del ruido")).toMatchObject({ correct: false, errorTag: "ser-emocion" });
    expect(g("U44.L05.a11", "¡Felicidades, Sofi! Me encanta que sigas estudiando. Raúl, siento mucho que tu hijo se haya lastimado, ojalá que se mejore pronto.").correct).toBe(true);
    expect(g("U44.L05.a11", "¡Felicidades, Sofi! Me encanta que sigas estudiando.").correct).toBe(false);
    const life = "En este momento me alegra muchísimo que mis hijos estén sanos y que les vaya bien en la escuela. Me encanta que mi esposo cocine los fines de semana. Lo que me preocupa es el trabajo: me preocupa que la empresa cierre la oficina de mi ciudad y que tengamos que mudarnos lejos de mi familia. Pero intento no pensar mucho en eso y disfrutar el día a día.";
    expect(g("U44.L05.a12", life).correct).toBe(true);
    expect(g("U44.L05.a12", life.replace("me preocupa que la empresa cierre", "me preocupa que la empresa va a cerrar")).correct).toBe(false);
  });
});

describe("grading in Unit 45", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("forms negative commands for tú, usted and ustedes", () => {
    expect(g("U45.L01.a02", "habla")).toMatchObject({ correct: false, errorTag: "negativo-con-afirmativo" });
    expect(g("U45.L01.a04", "haces")).toMatchObject({ correct: false, errorTag: "negativo-indicativo" });
    expect(g("U45.L01.a07", "tocen")).toMatchObject({ correct: false, errorTag: "subjuntivo-ortografia" });
    expect(g("U45.L01.a09", "No tirar").correct).toBe(true);
    expect(g("U45.L01.a09", "No tiran")).toMatchObject({ correct: false, errorTag: "negativo-indicativo" });
    expect(g("U45.L01.a12", "No te preocupes, todo esta bien").correct).toBe(false);
    expect(g("U45.L01.a14", "No lleves mucho dinero. No te pierdas en el centro. No tomes agua de la llave. No corras en el metro. No compres boletos en la calle.").correct).toBe(true);
    expect(g("U45.L01.a14", "No lleves mucho dinero. No te pierdas en el centro. No tomes agua de la llave. No vas sola. No compras boletos en la calle.").correct).toBe(false);
  });

  test("puts two pronouns together with se", () => {
    expect(g("U45.L02.a05", "le las")).toMatchObject({ correct: false, errorTag: "le-lo" });
    expect(g("U45.L02.a05", "se lo")).toMatchObject({ correct: false, errorTag: "doble-concordancia" });
    expect(g("U45.L02.a06", "le lo devolví")).toMatchObject({ correct: false, errorTag: "le-lo" });
    expect(g("U45.L02.a07", "lo te presto")).toMatchObject({ correct: false, errorTag: "orden-pronombres" });
    expect(g("U45.L02.a08", "se las expliqué").correct).toBe(true);
    expect(g("U45.L02.a12", "Yo se las compro en la tortillería. El pastel se lo lleva mi mamá.").correct).toBe(true);
    expect(g("U45.L02.a12", "Yo le las compro en la tortillería. El pastel se lo lleva mi mamá.").correct).toBe(false);
  });

  test("places pronouns in commands with the accent mark", () => {
    expect(g("U45.L03.a02", "No dáselo")).toMatchObject({ correct: false, errorTag: "pronombre-pegado-negativo" });
    expect(g("U45.L03.a03", "Explicamelo")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U45.L03.a03", "Me lo explicas")).toMatchObject({ correct: false, errorTag: "pronombre-antes-afirmativo" });
    expect(g("U45.L03.a07", "dalelas")).toMatchObject({ correct: false });
    expect(g("U45.L03.a09", "tráigamela").correct).toBe(true);
    expect(g("U45.L03.a10", "Pónla")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U45.L03.a11", "No me lo digas").correct).toBe(true);
    expect(g("U45.L03.a12", "Pruebatela, te va a quedar bien")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U45.L03.a13", "Al primo no se lo prestes. Y a tu tía, dáselo si tienes.").correct).toBe(true);
    expect(g("U45.L03.a13", "Al primo no se lo prestes. Y a tu tía, daselo si tienes.").correct).toBe(false);
    expect(g("U45.L03.a13", "Al primo no prestárselo. Y a tu tía, dáselo si tienes.").correct).toBe(false);
  });

  test("explains house rules and helps a guest", () => {
    const rules =
      "¡Hola, Ana y Luis! Bienvenidos a mi casa. Las llaves están debajo de la maceta de la entrada: tómenlas y, cuando se vayan, déjenlas en el mismo lugar. Si necesitan toallas, pídanselas a mi vecina Rosa, que vive en el número 5 y es muy amable. Por favor, no fumen dentro de la casa y no pongan música fuerte en la noche, porque el vecino tiene un bebé. No le den de comer al gato, aunque les pida. Es importante que cierren bien la puerta de la azotea, porque a veces entra la lluvia. Si el agua sale fría, revisen el boiler del patio y préndanlo con el botón rojo. Les dejé café y pan dulce en la cocina; si no encuentran algo, pregúntenmelo por mensaje. Ojalá que descansen mucho y que la pasen muy bien.";
    expect(g("U45.L04.a03", rules).correct).toBe(true);
    expect(g("U45.L04.a03", rules.replace("pídanselas a mi vecina", "pídanle las toallas a mi vecina").replace("déjenlas en el mismo lugar", "pónganlas ahí")).correct).toBe(false);
    expect(g("U45.L04.a03", rules.replace("Por favor, no fumen", "Por favor, no fumes")).correct).toBe(false);
    expect(g("U45.L04.a04", "Buenas noches. Don Beto las tiene: él se las da en la entrada.").correct).toBe(true);
    expect(g("U45.L04.a04", "Hola, don Beto te las da en la entrada.").correct).toBe(false);
    expect(g("U45.L04.a05", "Tranquilo, señor. No toque nada eléctrico y abra las ventanas, por favor.").correct).toBe(true);
    expect(g("U45.L04.a05", "Tranquilo. No toques nada y abre las ventanas.").correct).toBe(false);
  });

  test("checks the Unit 45 check", () => {
    expect(g("U45.L05.a02", "corren")).toMatchObject({ correct: false, errorTag: "negativo-indicativo" });
    expect(g("U45.L05.a05", "sal")).toMatchObject({ correct: false, errorTag: "negativo-con-afirmativo" });
    expect(g("U45.L05.a06", "le la di")).toMatchObject({ correct: false, errorTag: "le-lo" });
    expect(g("U45.L05.a09", "comprasela")).toMatchObject({ correct: false, errorTag: "tilde-mandato" });
    expect(g("U45.L05.a10", "explíquemelo").correct).toBe(true);
    const sitter =
      "Hola, Paty. Gracias por venir. Los niños pueden jugar en el patio, pero no los dejes solos ni un minuto. No les des refresco: hay agua de jamaica en el refri, sírvesela en sus vasos azules. Si Toñito tiene tos, dale su jarabe, está en el baño. A las ocho acuéstalos y léeles un cuento. Si pasa algo, llámame o mándame un mensaje. Regreso a las diez, más o menos.";
    expect(g("U45.L05.a12", sitter).correct).toBe(true);
    expect(g("U45.L05.a12", sitter.replace("sírvesela", "sirvesela")).correct).toBe(false);
    expect(g("U45.L05.a13", "No se lo cuentes a nadie").correct).toBe(true);
  });
});

describe("grading in Unit 46", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("reads the consultation and writes the doctor's instructions", () => {
    expect(g("U46.L01.a03", "A cough and a fever at night").correct).toBe(true);
    expect(g("U46.L01.a03", "He is tired").correct).toBe(false);
    expect(g("U46.L01.a06", "To rule out pneumonia").correct).toBe(true);
    expect(g("U46.L01.a09", "Tome el jarabe tres veces al día. No vaya a la oficina el lunes. Beba mucha agua y descanse.").correct).toBe(true);
    expect(g("U46.L01.a09", "Toma el jarabe tres veces al día. No vayas a la oficina. Bebe agua y descansa.").correct).toBe(false);
  });

  test("passes on information, requests and questions", () => {
    expect(g("U46.L02.a02", "estoy")).toMatchObject({ correct: false, errorTag: "estilo-indirecto-persona" });
    expect(g("U46.L02.a03", "llamas")).toMatchObject({ correct: false, errorTag: "decir-informa-pide" });
    expect(g("U46.L02.a04", "que si").correct).toBe(true);
    expect(g("U46.L02.a04", "que")).toMatchObject({ correct: false, errorTag: "pregunta-si" });
    expect(g("U46.L02.a08", "traigan")).toMatchObject({ correct: false, errorTag: "estilo-indirecto-persona" });
    expect(g("U46.L02.a10", "vaya")).toMatchObject({ correct: false, errorTag: "decir-informa-pide" });
    expect(g("U46.L02.a11", "Mau, la abuela dice que vengas a comer el domingo porque va a hacer mole. Y pregunta si ya tienes trabajo.").correct).toBe(true);
    expect(g("U46.L02.a11", "Mau, la abuela dice que vienes a comer el domingo. Y pregunta si ya tienes trabajo.").correct).toBe(false);
    expect(g("U46.L02.a11", "Mau, la abuela dice que vengas a comer el domingo. ¿Ya tienes trabajo?").correct).toBe(false);
  });

  test("reads the passport page and passes it on", () => {
    expect(g("U46.L03.a03", "Make an appointment and pay first").correct).toBe(true);
    expect(g("U46.L03.a06", "No, they take it at the office").correct).toBe(true);
    expect(g("U46.L03.a08", "Vero, dice la página que lleves el acta de Sofi con una copia, y que paguen antes en el banco.").correct).toBe(true);
    expect(g("U46.L03.a08", "Vero, dice la página que tienes que llevar el acta de Sofi con una copia.").correct).toBe(false);
  });

  test("explains a problem politely at the counter", () => {
    expect(g("U46.L04.a03", "Buenos días, señor. Fíjese que no traigo la copia del acta de mi hija.").correct).toBe(true);
    expect(g("U46.L04.a03", "Hola, fíjate que no traigo la copia.").correct).toBe(false);
    expect(g("U46.L04.a04", "Entiendo. ¿Sería posible sacar la copia aquí?").correct).toBe(true);
    expect(g("U46.L04.a04", "Necesito que me atienda ya.").correct).toBe(false);
    expect(g("U46.L04.a05", "Muy bien. ¿Me dice que traiga la copia y una foto nueva antes de las once? ¿Me podría guardar el lugar?").correct).toBe(true);
    expect(g("U46.L04.a05", "Muy bien. ¿Me dice que traigo la copia antes de las once? ¿Me podría guardar el lugar?").correct).toBe(false);
    const story = "Hoy fui a la oficina con Vero y su hija. Cuando llegamos, había mucha gente y hacía mucho calor. En la ventanilla nos dijeron que faltaba la copia del acta, así que fuimos a una papelería que estaba enfrente. Luego el señor nos dijo que la foto no servía. Al final todo salió bien, aunque tardamos casi tres horas, y Sofi ya tiene su pasaporte. Después fuimos a comer.";
    expect(g("U46.L04.a06", story).correct).toBe(true);
    expect(g("U46.L04.a06", "Hoy fui a la oficina y todo salió bien.").correct).toBe(false);
  });

  test("checks the B1.3 course check", () => {
    expect(g("U46.L05.a03", "Every six hours").correct).toBe(true);
    expect(g("U46.L05.a05", "Because you need a prescription").correct).toBe(true);
    expect(g("U46.L05.a08", "They lend it at reception").correct).toBe(true);
    expect(g("U46.L05.a09", "hay")).toMatchObject({ correct: false, errorTag: "ojala-indicativo" });
    expect(g("U46.L05.a11", "vienen")).toMatchObject({ correct: false, errorTag: "emocion-indicativo" });
    expect(g("U46.L05.a12", "llegue")).toMatchObject({ correct: false, errorTag: "decir-informa-pide" });
    expect(g("U46.L05.a13", "¡Qué padre, Beto! Me alegra que por fin te cases. Ana, qué pena, ojalá que aparezca tu bici. Toño, felicidades.").correct).toBe(true);
    expect(g("U46.L05.a13", "¡Qué padre, Beto! Ana, qué pena. Toño, felicidades.").correct).toBe(false);
    expect(g("U46.L05.a14", "Doña Chayo, dicen que usted debe dos meses de agua y que lleve el recibo de octubre antes del viernes.").correct).toBe(true);
    expect(g("U46.L05.a14", "Doña Chayo, dicen que usted debe dos meses de agua y que lleva el recibo antes del viernes.").correct).toBe(false);
    const msg =
      "¡Hola, Hana! Me da mucho gusto que vengas a Guadalajara. Ojalá que tengas un buen vuelo. Te recomiendo que traigas un paraguas, porque en julio llueve casi todas las tardes. Es mejor que uses el tren ligero para moverte por el centro. No salgas sola muy tarde en la noche y no dejes tu bolsa en la silla del restaurante. Si necesitas algo, no te preocupes: llámame a cualquier hora. Espero que te encante la ciudad y que pruebes las tortas ahogadas, que son lo mejor de aquí.";
    expect(g("U46.L05.a15", msg).correct).toBe(true);
    expect(g("U46.L05.a15", msg.replace("No salgas sola muy tarde en la noche y no dejes tu bolsa", "Ten cuidado en la noche y cuida tu bolsa")).correct).toBe(false);
  });
});

describe("grading in Unit 47", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("reads the month in Guadalajara and recommends", () => {
    expect(g("U47.L01.a02", "Because of the jacaranda trees").correct).toBe(true);
    expect(g("U47.L01.a04", "Because the dogs get out").correct).toBe(true);
    expect(g("U47.L01.a06", "Public transport doesn't reach every neighborhood").correct).toBe(true);
    expect(g("U47.L01.a09", "She's afraid Andrés won't want to move").correct).toBe(true);
    expect(g("U47.L01.a12", "Te recomiendo que conozcas Tlaquepaque. Es importante que lleves bloqueador. Ojalá que te diviertas.").correct).toBe(true);
    expect(g("U47.L01.a12", "Te recomiendo conocer Tlaquepaque. Lleva bloqueador.").correct).toBe(false);
  });

  test("checks the long email by its elements", () => {
    const email =
      "Querido Beto: ¿Cómo estás? Te escribo para contarte lo que me pasó la semana pasada. Era viernes, llovía muchísimo y yo estaba en la oficina terminando un reporte. De repente llegó mi jefe y me dijo que la empresa va a cerrar nuestra oficina en marzo. Me ofrecieron dos opciones: mudarme a Monterrey o aceptar una liquidación. Nunca he vivido sola en otra ciudad, así que estoy muy confundida. Creo que mudarme sería bueno para mi carrera, porque en Monterrey hay más oportunidades en mi área. Sin embargo, aquí tengo a mi familia, a mis amigos y a mi perro, y no sé si estoy lista para empezar de cero. Mi mamá dice que es una aventura, pero a mí me da miedo que me sienta muy sola. Tú te cambiaste de ciudad hace dos años, ¿verdad? ¿Qué harías tú en mi lugar? ¿Cómo fue tu primer mes? Cualquier consejo me sirve mucho. Espero que todo vaya bien en tu nuevo trabajo y que pronto nos veamos para tomar un café. Un abrazo grande, Mariana";
    expect(g("U47.L02.a03", email).correct).toBe(true);
    expect(g("U47.L02.a03", email.replace("¿Qué harías tú en mi lugar? ", "")).correct).toBe(false);
    expect(g("U47.L02.a03", email.replace("Nunca he vivido sola", "Nunca viví sola")).correct).toBe(false);
    expect(g("U47.L02.a03", "Querido Beto: Te escribo para contarte algo. Creo que es bueno porque sí. ¿Qué harías tú? Espero que estés bien.").correct).toBe(false);
  });

  test("checks the conversation with Toño, turn by turn", () => {
    expect(g("U47.L03.a02", "¡Qué calor! ¿Y vas a regresar allá?").correct).toBe(true);
    expect(g("U47.L03.a02", "Qué calor.").correct).toBe(false);
    expect(g("U47.L03.a03", "Me parece buena idea, ya que aquí tienes amigos.").correct).toBe(true);
    expect(g("U47.L03.a03", "Buena idea.").correct).toBe(false);
    expect(g("U47.L03.a04", "Qué pena, Toño. Es mejor que estés con ella esos días.").correct).toBe(true);
    expect(g("U47.L03.a04", "Qué pena, Toño. Es mejor que estás con ella.").correct).toBe(false);
    expect(g("U47.L03.a05", "Perdone, yo pedí el verde. ¿Me lo podría cambiar?").correct).toBe(true);
    expect(g("U47.L03.a05", "Oye, yo pedí el verde. ¿Me lo cambias?").correct).toBe(false);
    expect(g("U47.L03.a06", "¡Que te vaya muy bien, Toño!").correct).toBe(true);
  });

  test("checks the B1 level check", () => {
    expect(g("U47.L04.a03", "Rent and traffic in the city; here she has her parents").correct).toBe(true);
    expect(g("U47.L04.a07", "Balanced: it shows the good and the bad").correct).toBe(true);
    expect(g("U47.L04.a07", "It is about a village").correct).toBe(false);
    const reply =
      "¡Hola, Vero! Qué gusto saber de ti. Sí, cuando terminé la universidad me fui a vivir a Mérida por un trabajo. Los primeros meses eran difíciles: hacía un calor horrible, no tenía amigos y hablaba con mi mamá todas las noches. Pero un día una compañera me invitó a su casa y conocí a su familia, y todo cambió. Creo que deberías aceptar, porque es una oportunidad que no llega dos veces. Sin embargo, es normal que te dé tristeza dejar a tu familia. Yo que tú, pediría trabajar desde casa algunos días al mes para poder visitarlos. También te recomiendo que busques un grupo de algo que te guste, como correr o bailar, para conocer gente. Yo estoy bien: me cambié de departamento y ahora tengo un balcón con plantas. Ojalá que tomes la decisión que te haga más feliz y que me cuentes todo pronto. Un abrazo grande.";
    expect(g("U47.L04.a08", reply).correct).toBe(true);
    expect(g("U47.L04.a08", reply.replace("Ojalá que tomes la decisión que te haga más feliz y que me cuentes todo pronto.", "Suerte con tu decisión.").replace("es normal que te dé tristeza", "es normal sentir tristeza")).correct).toBe(false);
    expect(g("U47.L04.a09", "Buenas tardes. Fíjese que no sale agua caliente. ¿Me podría ayudar?").correct).toBe(true);
    expect(g("U47.L04.a09", "Hola, no hay agua caliente, ¿me puedes ayudar?").correct).toBe(false);
    expect(g("U47.L04.a10", "Entiendo, ¿y podría venir el sábado?").correct).toBe(true);
    expect(g("U47.L04.a11", "Me duele mucho la cabeza desde ayer.").correct).toBe(true);
    expect(g("U47.L04.a11", "Me duele la cabeza.").correct).toBe(false);
    expect(g("U47.L04.a12", "Pienso que es caro, pero el edificio lo necesita.").correct).toBe(false);
    expect(g("U47.L04.a12", "Pienso que está bien, porque el edificio lo necesita.").correct).toBe(true);
    expect(g("U47.L04.a13", "Sugiero que pidamos tres presupuestos antes de decidir.").correct).toBe(true);
    expect(g("U47.L04.a13", "Sugiero que pedimos tres presupuestos.").correct).toBe(false);
  });
});

describe("grading in Unit 48", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("para + infinitive for the same person, para que + subjunctive for another", () => {
    expect(g("U48.L01.a04", "entiendes")).toMatchObject({ correct: false, errorTag: "para-que-indicativo" });
    expect(g("U48.L01.a07", "para que te ayude")).toMatchObject({ correct: false, errorTag: "para-que-mismo-sujeto" });
    expect(g("U48.L01.a08", "para comer")).toMatchObject({ correct: false, errorTag: "para-infinitivo-otro-sujeto" });
    expect(g("U48.L01.a08", "para que comamos").correct).toBe(true);
    expect(g("U48.L01.a11", "Te dejo el dinero para que puedas comprar pan").correct).toBe(true);
    expect(g("U48.L01.a12", "Trabajo mucho para que mi familia viva bien. Cocino los domingos para que mis hijos coman sano. Leo en la noche para descansar.").correct).toBe(true);
    expect(g("U48.L01.a12", "Trabajo mucho para que mi familia vive bien. Cocino para que mis hijos coman sano. Leo para descansar.").correct).toBe(false);
    expect(g("U48.L01.a12", "Trabajo para que yo tenga dinero. Cocino para que mis hijos coman. Leo para descansar.").correct).toBe(false);
    expect(g("U48.L01.a13", "Dejé la comida en el refri para que la calientes. Abrí la ventana para que entre aire. Dejé tu paquete en la mesa para que no lo olvides.").correct).toBe(true);
  });

  test("reads Lucía's proposal", () => {
    expect(g("U48.L02.a03", "There are too many cars on Sundays and kids can't play").correct).toBe(true);
    expect(g("U48.L02.a04", "Close the street to cars on Sundays").correct).toBe(true);
    expect(g("U48.L02.a06", "Losing parking; she says use the market's lot").correct).toBe(true);
    expect(g("U48.L02.a06", "They are worried about noise").correct).toBe(false);
    expect(g("U48.L02.a09", "Ella quiere una calle sin coches para que la gente camine tranquila y los niños jueguen.").correct).toBe(true);
    expect(g("U48.L02.a09", "Ella quiere una calle sin coches para la gente.").correct).toBe(false);
  });

  test("checks the learner's proposal by its points", () => {
    const text =
      "En la escuela de mis hijos no hay sombra en el patio y los niños pasan mucho calor en el recreo. Por eso propongo que pongamos una lona grande en el centro del patio. La idea es que los niños jueguen sin asolearse tanto y que las maestras puedan dar clases afuera cuando hace buen tiempo. También podríamos plantar dos árboles para que haya sombra natural en unos años y para que los pájaros regresen. Sé que una lona cuesta dinero y que la escuela no tiene mucho presupuesto. Sin embargo, podemos organizar una kermés para juntar el dinero, así que no tendríamos que pedir cuotas a las familias. Además, una lona dura muchos años porque es de material resistente. Creo que vale la pena intentarlo este año antes de que llegue el calor de abril y mayo.";
    expect(g("U48.L03.a03", text).correct).toBe(true);
    expect(g("U48.L03.a03", text.replace("para que haya sombra natural en unos años y para que los pájaros regresen", "y así hay sombra")).correct).toBe(false);
    expect(g("U48.L03.a03", "Propongo que pongamos una lona para que los niños jueguen y para que haya sombra.").correct).toBe(false);
  });

  test("checks the Unit 48 check", () => {
    expect(g("U48.L04.a03", "que lleguemos")).toMatchObject({ correct: false, errorTag: "para-que-mismo-sujeto" });
    expect(g("U48.L04.a05", "sale")).toMatchObject({ correct: false, errorTag: "para-que-indicativo" });
    expect(g("U48.L04.a07", "Te presto mi chamarra para que no tengas frío").correct).toBe(true);
    expect(g("U48.L04.a10", "Cambiaron el horario para que salgamos antes y para que la oficina ahorre luz.").correct).toBe(true);
    expect(g("U48.L04.a10", "Cambiaron el horario porque sí.").correct).toBe(false);
  });
});

describe("grading in Unit 49", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("what hasn't happened yet takes the subjunctive, never the future", () => {
    expect(g("U49.L01.a03", "llegarás")).toMatchObject({ correct: false, errorTag: "cuando-futuro" });
    expect(g("U49.L01.a03", "llegas")).toMatchObject({ correct: false, errorTag: "cuando-presente-futuro" });
    expect(g("U49.L01.a05", "deja")).toMatchObject({ correct: false, errorTag: "hasta-que-indicativo" });
    expect(g("U49.L01.a09", "Cuando termine, te voy a llamar").correct).toBe(true);
    expect(g("U49.L01.a10", "Cuando salga de la oficina el viernes, voy a ver a mi hermana. En cuanto cobre, compro unos tenis. No voy a dormir hasta que termine la tarea.").correct).toBe(true);
    expect(g("U49.L01.a10", "Cuando saldré de la oficina, voy a ver a mi hermana. En cuanto cobre, compro unos tenis. No duermo hasta que termine la tarea.").correct).toBe(false);
    expect(g("U49.L01.a10", "Cuando salgo de la oficina, veo a mi hermana. En cuanto cobre, compro tenis. No duermo hasta que termine.").correct).toBe(false);
  });

  test("habit, past or still to come", () => {
    expect(g("U49.L02.a05", "llueva")).toMatchObject({ correct: false, errorTag: "cuando-subjuntivo-habito" });
    expect(g("U49.L02.a08", "estás")).toMatchObject({ correct: false, errorTag: "cuando-presente-futuro" });
    expect(g("U49.L02.a09", "era").correct).toBe(true);
    expect(g("U49.L02.a12", "Cuando llego a casa, siempre preparo la cena. Pero cuando empiecen las vacaciones, voy a viajar a la playa y cuando regrese voy a pintar mi cuarto.").correct).toBe(true);
    expect(g("U49.L02.a12", "Cuando empiecen las vacaciones, voy a viajar y cuando regrese voy a pintar.").correct).toBe(false);
  });

  test("antes de que and sin que", () => {
    expect(g("U49.L03.a02", "hay")).toMatchObject({ correct: false, errorTag: "antes-de-que-indicativo" });
    expect(g("U49.L03.a06", "antes de que comas")).toMatchObject({ correct: false, errorTag: "antes-de-que-mismo-sujeto" });
    expect(g("U49.L03.a07", "antes de que llegue").correct).toBe(true);
    expect(g("U49.L03.a10", "Llámame antes de irte").correct).toBe(true);
    expect(g("U49.L03.a11", "Dale de comer al gato antes de que se enoje. Cierra las ventanas antes de que llueva. Apaga la luz antes de salir.").correct).toBe(true);
    expect(g("U49.L03.a11", "Dale de comer al gato antes de que se enoja. Cierra las ventanas antes de que llueva. Apaga la luz antes de salir.").correct).toBe(false);
  });

  test("plans Hana's move", () => {
    expect(g("U49.L04.a02", "Empacamos el jueves y en cuanto lleguen las cajas seguimos con la sala.").correct).toBe(true);
    expect(g("U49.L04.a02", "Empacamos el jueves en la noche.").correct).toBe(false);
    expect(g("U49.L04.a03", "Dejamos las cosas el sábado en casa de Toño y cuando tengas las llaves el domingo, las llevamos.").correct).toBe(true);
    expect(g("U49.L04.a05", "El viernes, cuando termines de trabajar, empacamos. El sábado, en cuanto llegue el flete, cargamos. El domingo, cuando Hana tenga las llaves, movemos todo.").correct).toBe(true);
    expect(g("U49.L04.a05", "El viernes empacamos. El sábado cargamos. El domingo movemos todo.").correct).toBe(false);
  });

  test("checks the Unit 49 check", () => {
    expect(g("U49.L05.a02", "termine")).toMatchObject({ correct: false, errorTag: "cuando-subjuntivo-habito" });
    expect(g("U49.L05.a03", "terminará")).toMatchObject({ correct: false, errorTag: "cuando-futuro" });
    expect(g("U49.L05.a06", "se despierte").correct).toBe(true);
    expect(g("U49.L05.a10", "Iván: cuando llegue la licenciada, dale los papeles. En cuanto terminen los voluntarios, cierra. Antes de que te vayas, revisa el correo.").correct).toBe(true);
    expect(g("U49.L05.a10", "Iván: cuando llegará la licenciada, dale los papeles. En cuanto terminen, cierra. Antes de que te vayas, revisa.").correct).toBe(false);
  });
});

describe("grading in Unit 50", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("aunque: a fact, a possibility, never the future", () => {
    expect(g("U50.L01.a04", "pagan")).toMatchObject({ correct: false, errorTag: "aunque-indicativo-posible" });
    expect(g("U50.L01.a04", "pagarán")).toMatchObject({ correct: false, errorTag: "aunque-futuro" });
    expect(g("U50.L01.a05", "esté")).toMatchObject({ correct: false, errorTag: "aunque-subjuntivo-hecho" });
    expect(g("U50.L01.a06", "es")).toMatchObject({ correct: true, errorTag: "aunque-modo" });
    expect(g("U50.L01.a09", "Aunque no me creas, es verdad").correct).toBe(true);
    expect(g("U50.L01.a09", "Aunque no me crees, es verdad")).toMatchObject({ correct: false, errorTag: "aunque-indicativo-posible" });
    expect(g("U50.L01.a10", "Aunque esté lloviendo, voy a correr. Aunque mi jefe me llame, no voy a contestar. Aunque tengo poco dinero, voy a invitar a mi mamá.").correct).toBe(true);
    expect(g("U50.L01.a10", "Aunque lloverá, voy a correr. Aunque mi jefe me llame, no contesto. Aunque tengo poco dinero, invito a mi mamá.").correct).toBe(false);
    expect(g("U50.L01.a10", "Aunque llueva, voy a correr. Voy a invitar a mi mamá.").correct).toBe(false);
  });

  test("a pesar de, si bien, aun así", () => {
    expect(g("U50.L02.a03", "Aunque")).toMatchObject({ correct: false, errorTag: "aunque-sustantivo" });
    expect(g("U50.L02.a04", "de")).toMatchObject({ correct: false, errorTag: "a-pesar-de-sin-que" });
    expect(g("U50.L02.a05", "A pesar de estar cansada, fue a la fiesta").correct).toBe(true);
    expect(g("U50.L02.a05", "A pesar de que estaba cansada, fue a la fiesta")).toMatchObject({ correct: true, errorTag: "a-pesar-de-infinitivo" });
    expect(g("U50.L02.a07", "Aun así").correct).toBe(true);
    expect(g("U50.L02.a07", "Aún así")).toMatchObject({ correct: false, errorTag: "aun-asi-tilde" });
    expect(g("U50.L02.a07", "De todos modos")).toMatchObject({ correct: true, errorTag: "concesivo-registro" });
    expect(g("U50.L02.a08", "Si bien trabajar en casa es cómodo, muchas personas extrañan a sus compañeros. A pesar de esto, la mayoría prefiere no viajar. Aun así, las empresas deberían ofrecer opciones.").correct).toBe(true);
    expect(g("U50.L02.a08", "Trabajar en casa es cómodo. Pero muchas personas extrañan a sus compañeros.").correct).toBe(false);
  });

  test("concedes and argues back with Toño", () => {
    expect(g("U50.L03.a02", "Es cierto que el camión es lento, pero un coche cuesta mucho dinero al mes.").correct).toBe(true);
    expect(g("U50.L03.a02", "Un coche cuesta mucho dinero al mes.").correct).toBe(false);
    expect(g("U50.L03.a03", "Tienes razón, la ciclovía no llega. Aunque no llegue, puedes tomar el metro con la bici.").correct).toBe(true);
    expect(g("U50.L03.a03", "Tienes razón, pero aunque no llegará, puedes tomar el metro.").correct).toBe(false);
    expect(g("U50.L03.a04", "Entiendo que el tráfico te cansa. Aun así, piénsalo bien antes de gastar tanto.").correct).toBe(true);
  });

  test("checks the Unit 50 check", () => {
    expect(g("U50.L04.a02", "hace")).toMatchObject({ correct: false, errorTag: "aunque-indicativo-posible" });
    expect(g("U50.L04.a03", "tenga")).toMatchObject({ correct: false, errorTag: "aunque-subjuntivo-hecho" });
    expect(g("U50.L04.a04", "pidas").correct).toBe(true);
    expect(g("U50.L04.a05", "de que")).toMatchObject({ correct: false, errorTag: "a-pesar-de-sin-que" });
    expect(g("U50.L04.a06", "de que").correct).toBe(true);
    expect(g("U50.L04.a08", "Señor Fermín, es verdad que los clientes salen tarde. Sin embargo, el ruido es un problema. Aunque las tiendas abran hasta las nueve, la música debería apagarse antes.").correct).toBe(true);
    expect(g("U50.L04.a08", "Las tiendas deberían cerrar a las nueve y ya.").correct).toBe(false);
  });
});

describe("grading in Unit 51", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("unknown takes the subjunctive, known the indicative", () => {
    expect(g("U51.L01.a04", "está")).toMatchObject({ correct: false, errorTag: "relativo-desconocido-indicativo" });
    expect(g("U51.L01.a05", "hable")).toMatchObject({ correct: false, errorTag: "relativo-conocido-subjuntivo" });
    expect(g("U51.L01.a07", "prestaste").correct).toBe(true);
    expect(g("U51.L01.a10", "venden")).toMatchObject({ correct: false, errorTag: "relativo-desconocido-indicativo" });
    expect(g("U51.L01.a11", "Necesito un roomie que no fume").correct).toBe(true);
    expect(g("U51.L01.a11", "Necesito un roomie que no fuma")).toMatchObject({ correct: false, errorTag: "relativo-desconocido-indicativo" });
    expect(g("U51.L01.a12", "Quiero un depa que tenga jardín. Busco un trabajo donde me paguen bien. Necesito una roomie que cocine rico.").correct).toBe(true);
    expect(g("U51.L01.a12", "Quiero un depa que tiene jardín. Busco un trabajo donde me paguen bien. Necesito una roomie que cocine rico.").correct).toBe(false);
    expect(g("U51.L01.a12", "Quiero un depa grande. Busco un trabajo bueno.").correct).toBe(false);
    expect(g("U51.L01.a13", "¿Alguien conoce a un mecánico que sea honesto, que trabaje los sábados y que no cobre mucho?").correct).toBe(true);
    expect(g("U51.L01.a13", "¿Alguien conoce a un mecánico que es honesto, que trabaje los sábados y que no cobre mucho?").correct).toBe(false);
  });

  test("no hay nadie que", () => {
    expect(g("U51.L02.a03", "cocina")).toMatchObject({ correct: false, errorTag: "negado-indicativo" });
    expect(g("U51.L02.a07", "abra")).toMatchObject({ correct: false, errorTag: "relativo-conocido-subjuntivo" });
    expect(g("U51.L02.a08", "puede")).toMatchObject({ correct: false, errorTag: "relativo-desconocido-indicativo" });
    expect(g("U51.L02.a11", "No hay nadie que baile como mi mamá. No hay nada que me guste más que Guadalajara. No conozco a nadie que ría como mi hermana. No hay ningún mercado que venda fruta tan rica.").correct).toBe(true);
    expect(g("U51.L02.a11", "No hay nadie que baila como mi mamá. No hay nada que me guste más. No conozco a nadie que ría así. No hay ningún mercado que venda fruta tan rica.").correct).toBe(false);
    expect(g("U51.L02.a11", "No hay nadie que baile como mi mamá. Mi ciudad es bonita.").correct).toBe(false);
    expect(g("U51.L02.a12", "Ay, amiga. No hay nada que un buen café no arregle. Te invito uno.").correct).toBe(true);
    expect(g("U51.L02.a12", "No hay nada que arregla esto.").correct).toBe(false);
  });

  test("reads the ads", () => {
    expect(g("U51.L03.a04", "6500 pesos, with water, power and internet").correct).toBe(true);
    expect(g("U51.L03.a05", "Alguien que fuma o tiene un perro").correct).toBe(true);
    expect(g("U51.L03.a07", "No, porque piden disponibilidad los fines de semana").correct).toBe(true);
    expect(g("U51.L03.a08", "El de los voluntarios").correct).toBe(true);
    expect(g("U51.L03.a09", "No sirve porque buscan a alguien que no tenga perro.").correct).toBe(true);
    expect(g("U51.L03.a09", "No sirve porque buscan a alguien que no tiene perro.").correct).toBe(false);
  });

  test("writes an ad and a reply with usted", () => {
    const ad = "Se busca persona para pasear a dos perros en la colonia Del Valle. Buscamos a alguien que tenga experiencia con perros grandes, que pueda salir temprano en las mañanas y que viva cerca. Los perros se llaman Chispa y Toro, son tranquilos y muy cariñosos. Ofrecemos un pago semanal justo y damos las correas y las bolsas. El paseo es de una hora, de lunes a viernes. Si le interesa, mande un mensaje a Laura y con gusto le damos más informes.";
    expect(g("U51.L04.a03", ad).correct).toBe(true);
    expect(g("U51.L04.a03", ad.replace("que tenga experiencia", "que tiene experiencia")).correct).toBe(false);
    expect(g("U51.L04.a03", "Se busca persona que tenga perro, que viva cerca y que pueda salir. Ofrecemos pago.").correct).toBe(false);
    const reply = "Buenos días. Le escribo por el anuncio de voluntarios de Manos al Barrio. Me llamo Teresa y soy maestra jubilada. Durante veinte años trabajé en una primaria que estaba en Iztapalapa, donde enseñé a leer a muchos niños. También ayudé en una biblioteca que organizaba talleres los sábados. Tengo los sábados libres y me encanta la lectura, así que me gustaría participar. Soy puntual y muy paciente con los niños. Le agradezco mucho su atención y quedo a sus órdenes. Atentamente, Teresa Gómez.";
    expect(g("U51.L04.a04", reply).correct).toBe(true);
    expect(g("U51.L04.a04", reply.replace("Le agradezco mucho su atención", "Te agradezco mucho tu atención")).correct).toBe(false);
  });

  test("checks the Unit 51 check", () => {
    expect(g("U51.L05.a02", "Experience with adults and afternoons").correct).toBe(true);
    expect(g("U51.L05.a06", "dé")).toMatchObject({ correct: false, errorTag: "relativo-conocido-subjuntivo" });
    expect(g("U51.L05.a07", "llega")).toMatchObject({ correct: false, errorTag: "negado-indicativo" });
    expect(g("U51.L05.a08", "enseñen").correct).toBe(true);
    expect(g("U51.L05.a11", "es")).toMatchObject({ correct: false, errorTag: "relativo-desconocido-indicativo" });
    expect(g("U51.L05.a13", "Necesitamos una persona que organice bien los horarios, que hable con los maestros cada semana y que resuelva problemas rápido.").correct).toBe(true);
    expect(g("U51.L05.a13", "Necesitamos una persona que organiza bien los horarios, que hable con los maestros cada semana y que resuelva problemas rápido.").correct).toBe(false);
  });
});

describe("grading in Unit 52", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("deny or doubt: subjunctive; affirm: indicative", () => {
    expect(g("U52.L01.a04", "No creo que es buena idea")).toMatchObject({ correct: false, errorTag: "no-creo-indicativo" });
    expect(g("U52.L01.a05", "llegarán")).toMatchObject({ correct: false, errorTag: "no-creo-indicativo" });
    expect(g("U52.L01.a06", "tengas")).toMatchObject({ correct: false, errorTag: "creo-subjuntivo" });
    expect(g("U52.L01.a11", "Estoy segura de que viene").correct).toBe(true);
    expect(g("U52.L01.a11", "Estoy seguro que viene")).toMatchObject({ correct: true, errorTag: "seguro-sin-de" });
    expect(g("U52.L01.a12", "Dudo que la cena engorde tanto. No creo que el agua cure la gripa. No es verdad que los gatos vean fantasmas. Creo que es pura superstición.").correct).toBe(true);
    expect(g("U52.L01.a12", "Dudo que comer de noche es tan malo. No creo que el agua cure nada. No es verdad que los gatos vean fantasmas.").correct).toBe(false);
    expect(g("U52.L01.a12", "Dudo que la cena engorde tanto. No creo que el agua cure nada. No es verdad que los gatos vean fantasmas. Creo que sea superstición.").correct).toBe(false);
    expect(g("U52.L01.a13", "No creo que nos suban la renta así. Creo que la señora exagera.").correct).toBe(true);
    expect(g("U52.L01.a13", "No creo que nos suben la renta así.").correct).toBe(false);
  });

  test("a lo mejor, quizás, tal vez", () => {
    expect(g("U52.L02.a04", "esté")).toMatchObject({ correct: false, errorTag: "a-lo-mejor-subjuntivo" });
    expect(g("U52.L02.a05", "es").correct).toBe(true);
    expect(g("U52.L02.a05", "sea").correct).toBe(true);
    expect(g("U52.L02.a08", "Quizás tienes razón").correct).toBe(true);
    expect(g("U52.L02.a08", "A lo mejor tengas razón")).toMatchObject({ correct: false, errorTag: "a-lo-mejor-subjuntivo" });
    expect(g("U52.L02.a09", "A lo mejor están celebrando un cumpleaños. Quizás no puedan dormir. Probablemente se les olvidó apagar la luz.").correct).toBe(true);
    expect(g("U52.L02.a09", "A lo mejor estén celebrando. Quizás no puedan dormir. Probablemente olvidaron la luz.").correct).toBe(false);
    expect(g("U52.L02.a09", "Hay una fiesta.").correct).toBe(false);
    expect(g("U52.L02.a10", "Estará en el tráfico. A lo mejor se le acabó la pila al celular.").correct).toBe(true);
  });

  test("the rumour about the bakery", () => {
    expect(g("U52.L03.a04", "It closed and there is a sign").correct).toBe(true);
    expect(g("U52.L03.a06", "Fermín, piensa que don Beto está enfermo").correct).toBe(true);
    expect(g("U52.L03.a08", "La panadería cerró. No sabemos si van a poner una tienda.").correct).toBe(true);
    expect(g("U52.L03.a08", "Van a poner una tienda de conveniencia.").correct).toBe(false);
  });

  test("the family chat: tú with the cousin, usted with the aunt", () => {
    expect(g("U52.L04.a03", "Primo, dudo que sea verdad. A lo mejor es una broma de alguien.").correct).toBe(true);
    expect(g("U52.L04.a03", "Primo, dudo que sea verdad. A lo mejor usted se equivoca.").correct).toBe(false);
    expect(g("U52.L04.a04", "Tía, no creo que sea cierto. En la página oficial no dicen nada.").correct).toBe(true);
    expect(g("U52.L04.a04", "Tía, no creo que sea cierto. ¿Tú lo viste en la página oficial?").correct).toBe(false);
    expect(g("U52.L04.a04", "Tía, no creo que es cierto. En la página oficial no dicen nada.").correct).toBe(false);
    expect(g("U52.L04.a05", "Mejor esperemos a que lo digan en el noticiero.").correct).toBe(true);
  });

  test("checks the Unit 52 check", () => {
    expect(g("U52.L05.a03", "Because they painted it and bought new chairs").correct).toBe(true);
    expect(g("U52.L05.a05", "vamos")).toMatchObject({ correct: false, errorTag: "no-creo-indicativo" });
    expect(g("U52.L05.a07", "muevan")).toMatchObject({ correct: false, errorTag: "a-lo-mejor-subjuntivo" });
    expect(g("U52.L05.a09", "inventó").correct).toBe(true);
    expect(g("U52.L05.a13", "Creo que lo de las ciclovías es verdad. Dudo que el chocolate quite el estrés tan rápido. Quizás el perro sepa subirse al camión, pero no manejarlo.").correct).toBe(true);
    expect(g("U52.L05.a13", "Creo que la noticia sea verdad. Dudo que el chocolate quite el estrés. Quizás el perro sepa subirse.").correct).toBe(false);
  });
});

describe("grading in Unit 53", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("markers by function", () => {
    expect(g("U53.L01.a06", "Por lo tanto")).toMatchObject({ correct: false, errorTag: "marcador-funcion" });
    expect(g("U53.L01.a08", "Además")).toMatchObject({ correct: false, errorTag: "marcador-funcion" });
    expect(g("U53.L01.a09", "En resumen").correct).toBe(true);
    expect(g("U53.L01.a10", "Hoy en día los jóvenes llevan el celular a todas partes. Por un lado, les sirve para estudiar, por ejemplo con diccionarios. Por otro lado, se distraen con las redes. Por lo tanto, la escuela debería poner reglas claras.").correct).toBe(true);
    expect(g("U53.L01.a10", "En conclusión, el celular es útil. Por un lado sirve, por otro lado distrae, por ejemplo con redes, y además cuesta mucho dinero a las familias.").correct).toBe(false);
    expect(g("U53.L01.a10", "El celular es útil para estudiar en la escuela, pero también distrae mucho a los alumnos en clase todos los días.").correct).toBe(false);
  });

  test("follows the debate", () => {
    expect(g("U53.L02.a04", "She wants to ban it; he wants them to keep it in the backpack").correct).toBe(true);
    expect(g("U53.L02.a05", "No ponen atención y hay acoso en redes").correct).toBe(true);
    expect(g("U53.L02.a07", "No phones in class").correct).toBe(true);
    expect(g("U53.L02.a08", "Perdón que lo interrumpa; como le decía").correct).toBe(true);
    expect(g("U53.L02.a09", "Me convenció la maestra porque los alumnos de verdad no ponen atención en clase.").correct).toBe(true);
  });

  test("turns, in the right register", () => {
    expect(g("U53.L03.a04", "Déjame")).toMatchObject({ correct: false, errorTag: "turno-registro" });
    expect(g("U53.L03.a06", "Disculpe, ingeniero, pero ese estudio ya es muy viejo.").correct).toBe(true);
    expect(g("U53.L03.a06", "Perdón que te interrumpa, pero ese estudio ya es muy viejo.").correct).toBe(false);
    expect(g("U53.L03.a07", "Permítame terminar. Volviendo a lo de los negocios, venden más los domingos.").correct).toBe(true);
    expect(g("U53.L03.a07", "Déjame terminar, los negocios venden más los domingos.").correct).toBe(false);
    expect(g("U53.L03.a08", "Ana, ¿tú qué piensas?").correct).toBe(true);
    expect(g("U53.L03.a09", "Para terminar, yo sí creo que la calle peatonal ayuda a todos.").correct).toBe(true);
  });

  test("the debate scenario", () => {
    expect(g("U53.L04.a03", "Yo estoy en contra del trabajo desde casa. En primer lugar, la gente se siente sola. Además, los equipos se comunican peor, por ejemplo en los proyectos largos.").correct).toBe(true);
    expect(g("U53.L04.a03", "Yo estoy en contra del trabajo desde casa porque la gente se siente sola y se comunica peor con los demás.").correct).toBe(false);
    expect(g("U53.L04.a04", "Es cierto que mucha gente piensa eso. Sin embargo, dudo que esa encuesta sea reciente.").correct).toBe(true);
    expect(g("U53.L04.a04", "Es cierto que mucha gente piensa eso. Sin embargo, dudo que esa encuesta es reciente.").correct).toBe(false);
    expect(g("U53.L04.a04", "Tienes razón, pero no creo que la encuesta sea reciente.").correct).toBe(false);
    expect(g("U53.L04.a05", "Como le decía, el problema es la comunicación del equipo.").correct).toBe(true);
    expect(g("U53.L04.a06", "En conclusión, creo que un modelo mixto es lo mejor.").correct).toBe(true);
  });

  test("checks the B2.1 course check", () => {
    expect(g("U53.L05.a02", "She is in favour of a six-month trial").correct).toBe(true);
    expect(g("U53.L05.a04", "Que no funciona en todos los sectores, como hospitales").correct).toBe(true);
    expect(g("U53.L05.a05", "Para decidir con datos").correct).toBe(true);
    expect(g("U53.L05.a07", "llegarás")).toMatchObject({ correct: false, errorTag: "cuando-futuro" });
    expect(g("U53.L05.a11", "tengan")).toMatchObject({ correct: false, errorTag: "a-lo-mejor-subjuntivo" });
    const text =
      "Hoy en día muchas empresas hablan del trabajo desde casa. En mi opinión, el mejor modelo es mixto: dos días en casa y tres en la oficina. En primer lugar, trabajar desde casa ahorra mucho tiempo. Por ejemplo, en una ciudad grande una persona puede pasar tres horas al día en el transporte, y ese tiempo lo podría usar para descansar o estar con su familia. Además, las empresas ahorran en luz, agua y renta de oficinas. Por otro lado, es cierto que algunas personas se sienten solas en casa y que los equipos se comunican peor. Aunque existan muchas herramientas para hacer juntas en línea, una conversación en persona resuelve problemas más rápido. Por eso propongo que los equipos se reúnan en la oficina los mismos días, para que puedan planear juntos y conocerse mejor. No creo que este modelo sea perfecto para todos los trabajos: un médico o una cocinera no pueden trabajar desde su casa. Sin embargo, para muchos empleos de oficina es una opción realista. Cuando las empresas prueben el modelo mixto con reglas claras, van a ver que sus empleados están más contentos y que el trabajo no se detiene. En conclusión, no se trata de elegir entre la casa y la oficina, sino de combinar lo mejor de las dos.";
    expect(text.split(/\s+/).length).toBeGreaterThanOrEqual(200);
    expect(g("U53.L05.a15", text).correct).toBe(true);
    expect(g("U53.L05.a15", text.replace("No creo que este modelo sea perfecto", "No creo que este modelo es perfecto")).correct).toBe(false);
    expect(g("U53.L05.a15", text.replace(" En conclusión, no se trata", " Bueno, no se trata").replace("Por eso propongo", "Propongo")).correct).toBe(false);
    expect(g("U53.L05.a15", "Hoy en día el trabajo desde casa es común. En primer lugar ahorra tiempo. Además es cómodo. Aunque existan problemas, para que todos estén bien, no creo que sea malo. En conclusión, es bueno.").correct).toBe(false);
  });

  test("long answers go up to 3,000 characters", () => {
    expect(() => g("U53.L05.a15", "a ".repeat(1400))).not.toThrow();
    expect(() => g("U53.L05.a15", "a".repeat(3001))).toThrow();
  });
});

describe("grading in Unit 54", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("forms from the ellos preterite, accent marks count on nosotros", () => {
    expect(g("U54.L01.a04", "tenera")).toMatchObject({ correct: false, errorTag: "imp-subj-raiz" });
    expect(g("U54.L01.a04", "tuviese")).toMatchObject({ correct: true, errorTag: "imp-subj-se-produccion" });
    expect(g("U54.L01.a05", "fuéramos").correct).toBe(true);
    expect(g("U54.L01.a05", "fueramos")).toMatchObject({ correct: false, errorTag: "imp-subj-tilde" });
    expect(g("U54.L01.a08", "dijiera")).toMatchObject({ correct: false, errorTag: "imp-subj-raiz" });
    expect(g("U54.L01.a09", "hicieramos")).toMatchObject({ correct: false, errorTag: "imp-subj-tilde" });
    expect(g("U54.L01.a11", "estuvieses")).toMatchObject({ correct: true, errorTag: "imp-subj-se-produccion" });
    expect(g("U54.L01.a15", "Ojalá tuviéramos más tiempo").correct).toBe(true);
  });

  test("real and unreal si", () => {
    expect(g("U54.L02.a04", "ganarías")).toMatchObject({ correct: false, errorTag: "si-condicional" });
    expect(g("U54.L02.a05", "llueva")).toMatchObject({ correct: false, errorTag: "si-presente-subjuntivo" });
    expect(g("U54.L02.a06", "voy")).toMatchObject({ correct: false, errorTag: "si-irreal-presente" });
    expect(g("U54.L02.a07", "quedamos").correct).toBe(true);
    expect(g("U54.L02.a12", "Si me ganara la lotería, viajaría por el mundo. Viviría en Guanajuato. Si no tuviera que trabajar, aprendería a pintar.").correct).toBe(true);
    expect(g("U54.L02.a12", "Si me ganaría la lotería, viajaría por el mundo. Viviría en Guanajuato. Aprendería a pintar.").correct).toBe(false);
    expect(g("U54.L02.a12", "Si me gane la lotería, viajaría. Viviría en Guanajuato. Aprendería a pintar.").correct).toBe(false);
    expect(g("U54.L02.a13", "Yo que tú, esperaría un poco y compararía precios.").correct).toBe(true);
    expect(g("U54.L02.a13", "Si yo sería tú, esperaría un poco.").correct).toBe(false);
  });

  test("ojalá and como si", () => {
    expect(g("U54.L03.a04", "podría")).toMatchObject({ correct: false, errorTag: "ojala-condicional" });
    expect(g("U54.L03.a05", "lloviera").correct).toBe(true);
    expect(g("U54.L03.a06", "es")).toMatchObject({ correct: false, errorTag: "como-si-presente" });
    expect(g("U54.L03.a12", "Ojalá fuera viernes. Ojalá mi jefe me diera el día. Ojalá que no hiciera tanto frío.").correct).toBe(true);
    expect(g("U54.L03.a12", "Ojalá fuera viernes. Ojalá mi jefe me daría el día. Ojalá que no hiciera frío.").correct).toBe(false);
    expect(g("U54.L03.a13", "Ojalá pudiera, prima, pero tengo que trabajar. ¡Felicidades!").correct).toBe(true);
    expect(g("U54.L03.a13", "Ojalá pueda ir.").correct).toBe(false);
  });

  test("Si yo fuera alcalde, and the radio interview", () => {
    const text =
      "Si yo fuera alcalde de Monterrey, haría muchos cambios en la ciudad. En primer lugar, si tuviera un buen presupuesto, invertiría en el transporte público para que la gente dejara el coche en casa. Compraría camiones modernos y haría más rutas. En segundo lugar, si pudiera cambiar una ley, prohibiría tirar basura en los parques y pondría más botes en todas las colonias. Así la ciudad estaría más limpia. En tercer lugar, si los jóvenes tuvieran más espacios, habría menos problemas en las calles, por eso abriría centros deportivos y talleres gratis. Aunque sería difícil conseguir el dinero, buscaría apoyo de empresas y del gobierno del estado. También escucharía a los vecinos cada mes, porque ellos conocen mejor que nadie los problemas de su colonia. Creo que con estos cambios Monterrey sería una ciudad más amable, más limpia y más segura para todos, y la gente estaría orgullosa de vivir en ella.";
    expect(text.split(/\s+/).length).toBeGreaterThanOrEqual(150);
    expect(g("U54.L04.a03", text).correct).toBe(true);
    expect(g("U54.L04.a03", text.replace("si pudiera cambiar", "si podría cambiar")).correct).toBe(false);
    expect(g("U54.L04.a05", "Si no hubiera dinero, pediría ayuda a las empresas.").correct).toBe(true);
    expect(g("U54.L04.a05", "Pediría ayuda a las empresas.").correct).toBe(false);
    expect(g("U54.L04.a06", "Hablaría con ellos y les preguntaría qué necesitan.").correct).toBe(true);
  });

  test("checks the Unit 54 check", () => {
    expect(g("U54.L05.a03", "fueramos")).toMatchObject({ correct: false, errorTag: "imp-subj-tilde" });
    expect(g("U54.L05.a05", "pasa")).toMatchObject({ correct: false, errorTag: "como-si-presente" });
    expect(g("U54.L05.a07", "tendríamos")).toMatchObject({ correct: false, errorTag: "si-condicional" });
    expect(g("U54.L05.a08", "sales").correct).toBe(true);
    expect(g("U54.L05.a13", "Para nada. Yo que tú, primero visitaría Mérida unas semanas. Ojalá tuviera tu valor.").correct).toBe(true);
    expect(g("U54.L05.a13", "Yo que tú, primero visitaría Mérida. Ojalá tengas suerte.").correct).toBe(false);
  });
});

describe("grading in Unit 55", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("a past main verb takes the imperfect subjunctive", () => {
    expect(g("U55.L01.a02", "Quería que vinieras").correct).toBe(true);
    expect(g("U55.L01.a02", "Quería que vengas")).toMatchObject({ correct: true, errorTag: "correlacion-presente" });
    expect(g("U55.L01.a03", "Me alegró que estés aquí")).toMatchObject({ correct: false, errorTag: "correlacion-presente" });
    expect(g("U55.L01.a05", "sea")).toMatchObject({ correct: false, errorTag: "correlacion-presente" });
    expect(g("U55.L01.a08", "dormieran")).toMatchObject({ correct: false, errorTag: "imp-subj-raiz" });
    expect(g("U55.L01.a11", "avisaban")).toMatchObject({ correct: false, errorTag: "emocion-indicativo" });
    expect(g("U55.L01.a12", "Mi papá quería que jugara futbol. Mi maestra esperaba que leyera más. Mi abuela quería que aprendiera a bordar.").correct).toBe(true);
    expect(g("U55.L01.a12", "Mi papá quería que juegue futbol. Mi maestra esperaba que leyera más. Mi abuela quería que aprendiera a bordar.").correct).toBe(false);
    expect(g("U55.L01.a13", "Me sorprendió que mi hermano viniera desde Tijuana. Me alegró que todos estuvieran juntos.").correct).toBe(true);
    expect(g("U55.L01.a13", "Me sorprendió que mi hermano viniera. Me alegró que todos están juntos.").correct).toBe(false);
  });

  test("reports requests in the past", () => {
    expect(g("U55.L02.a04", "llegaba")).toMatchObject({ correct: false, errorTag: "influencia-pasado-indicativo" });
    expect(g("U55.L02.a07", "trajéramos").correct).toBe(true);
    expect(g("U55.L02.a08", "esperaba")).toMatchObject({ correct: false, errorTag: "decir-informa-pide" });
    expect(g("U55.L02.a09", "Mi mamá no nos dejaba que viéramos tele entre semana. Mi papá nos pedía que hiciéramos la tarea primero. Mi abuelo no permitía que dijéramos groserías.").correct).toBe(true);
    expect(g("U55.L02.a09", "Mi mamá no nos dejaba que veíamos tele. Mi papá nos pedía que hiciéramos la tarea. Mi abuelo no permitía que dijéramos groserías.").correct).toBe(false);
    expect(g("U55.L02.a10", "La jefa nos pidió que llegáramos temprano mañana y quería que alguien preparara la presentación.").correct).toBe(true);
  });

  test("Hana's text and your own", () => {
    expect(g("U55.L03.a02", "estudiara").correct).toBe(true);
    const story =
      "Cuando era niña, mi familia vivía en un rancho cerca de Zacatecas. Mi papá quería que me quedara a trabajar con él en el campo, y mi mamá esperaba que me casara joven, como ella. Mis abuelos me pedían que no me fuera lejos. A mí me gustaba mucho leer y soñaba con ser maestra. Me dolía que no entendieran lo que yo quería, pero también los quería mucho y no quería decepcionarlos. A los diecisiete años gané una beca y me fui a estudiar a la ciudad. Al principio mi papá no me habló durante meses. Mi mamá me escribía cartas y me pedía que regresara en vacaciones. Terminé la carrera y conseguí trabajo en una primaria. Hoy mi papá presume con sus amigos que su hija es maestra, y cada diciembre vuelvo al rancho a pasar las fiestas con todos ellos. Ya nadie me pide que me quede, pero siempre me guardan un lugar en la mesa.";
    expect(story.split(/\s+/).length).toBeGreaterThanOrEqual(150);
    expect(g("U55.L03.a03", story).correct).toBe(true);
    expect(g("U55.L03.a03", story.replace("me pedía que regresara", "me pedía que regrese")).correct).toBe(false);
    expect(g("U55.L03.a04", "Mi mamá quería que fuera enfermera.").correct).toBe(true);
    expect(g("U55.L03.a05", "Sí, me molestaba que compararan mis calificaciones con las de mi hermana.").correct).toBe(true);
  });

  test("checks the Unit 55 check", () => {
    expect(g("U55.L04.a02", "aprenda")).toMatchObject({ correct: false, errorTag: "correlacion-presente" });
    expect(g("U55.L04.a04", "venieran")).toMatchObject({ correct: false, errorTag: "imp-subj-raiz" });
    expect(g("U55.L04.a07", "hacíamos")).toMatchObject({ correct: false, errorTag: "influencia-pasado-indicativo" });
    expect(g("U55.L04.a09", "llegara").correct).toBe(true);
    expect(g("U55.L04.a12", "Mi maestro de música quería que practicara todos los días. Me pedía que llegara temprano. Le molestaba que olvidara la guitarra.").correct).toBe(true);
  });
});

describe("grading in Unit 56", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("the past perfect: before another past, first times, earlier causes", () => {
    expect(g("U56.L01.a04", "cerraron")).toMatchObject({ correct: false, errorTag: "pluscuam-por-preterito" });
    expect(g("U56.L01.a07", "había ponido")).toMatchObject({ correct: false, errorTag: "participio-regularizado" });
    expect(g("U56.L01.a09", "habíamos hecho").correct).toBe(true);
    expect(g("U56.L01.a13", "Nunca había subido a un avión hasta que fui a Cancún. Nunca había bailado salsa hasta la boda de mi prima. Nunca había visto nieve hasta que viajé a Chihuahua.").correct).toBe(true);
    expect(g("U56.L01.a13", "Nunca había subido a un avión. Nunca había ponido una tienda. Nunca había visto nieve.").correct).toBe(false);
    expect(g("U56.L01.a13", "Subí a un avión en Cancún. Bailé salsa. Vi nieve.").correct).toBe(false);
    expect(g("U56.L01.a14", "Es que el camión se había descompuesto y tuve que caminar.").correct).toBe(true);
  });

  test("the mystery in the vecindad", () => {
    expect(g("U56.L02.a03", "Beto sold the bread to a café").correct).toBe(true);
    expect(g("U56.L02.a04", "Un recibo").correct).toBe(true);
    expect(g("U56.L02.a05", "The café owner had seen him at 5:40").correct).toBe(true);
    expect(g("U56.L02.a06", "Porque solo él tenía la llave").correct).toBe(true);
    expect(g("U56.L02.a08", "Beto había llegado muy temprano y se había llevado el pan en la camioneta.").correct).toBe(true);
  });

  test("the learner's story with the four pasts", () => {
    const story =
      "Para el cumpleaños de mi mamá, mis hermanos y yo habíamos planeado una fiesta sorpresa. Durante dos semanas habíamos hablado en secreto con todos los tíos y habíamos pedido un pastel enorme. El sábado todo estaba listo: la casa tenía globos y la comida olía delicioso. A las seis apagamos las luces y esperamos en silencio. De repente se abrió la puerta, pero no era mi mamá: era el señor del gas, que se había equivocado de casa. Todos gritamos «¡Sorpresa!» y el pobre señor casi se desmaya. Entonces sonó mi celular. Mi mamá había visto los coches de mis tíos en la calle y ya sabía todo. Al final llegó riéndose, abrazó a todos y le invitamos un taco al señor del gas. Desde entonces es la historia favorita de la familia y la contamos en cada cumpleaños. Mi mamá dice que nunca se había reído tanto en una fiesta, aunque la sorpresa no salió como habíamos pensado.";
    expect(story.split(/\s+/).length).toBeGreaterThanOrEqual(150);
    expect(g("U56.L03.a03", story).correct).toBe(true);
    expect(g("U56.L03.a03", story.replace("Mi mamá había visto", "Mi mamá había vido")).correct).toBe(false);
  });

  test("checks the Unit 56 check", () => {
    expect(g("U56.L04.a02", "Someone had broken the lock").correct).toBe(true);
    expect(g("U56.L04.a04", "Because they had sold two").correct).toBe(true);
    expect(g("U56.L04.a06", "había rompido")).toMatchObject({ correct: false, errorTag: "participio-regularizado" });
    expect(g("U56.L04.a07", "cenamos")).toMatchObject({ correct: false, errorTag: "preterito-por-imperfecto" });
    expect(g("U56.L04.a12", "Cuando llegué, ya se habían ido").correct).toBe(true);
    expect(g("U56.L04.a13", "El lunes perdí el vuelo porque no había revisado la hora. Tuve que comprar otro boleto.").correct).toBe(true);
    expect(g("U56.L04.a13", "El lunes perdí el vuelo. Tuve que comprar otro boleto.").correct).toBe(false);
  });
});

describe("grading in Unit 57", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("si hubiera… habría (or hubiera), never si habría", () => {
    expect(g("U57.L01.a02", "Si hubiera tenido tiempo, habría ido").correct).toBe(true);
    expect(g("U57.L01.a02", "Si hubiera tenido tiempo, hubiera ido")).toMatchObject({ correct: true, errorTag: "hubiera-hubiera" });
    expect(g("U57.L01.a02", "Si habría tenido tiempo, habría ido")).toMatchObject({ correct: false, errorTag: "si-habria" });
    expect(g("U57.L01.a04", "supiera")).toMatchObject({ correct: false, errorTag: "hipotesis-pasado-simple" });
    expect(g("U57.L01.a06", "hubiera esperado")).toMatchObject({ correct: true, errorTag: "hubiera-hubiera" });
    expect(g("U57.L01.a10", "Si hubiera puesto la alarma, me habría despertado a tiempo. Habría tomado un taxi. Si hubiera revisado el correo, habría sabido que la junta era a las nueve.").correct).toBe(true);
    expect(g("U57.L01.a10", "Si habría puesto la alarma, me habría despertado. Habría tomado un taxi. Habría revisado el correo.").correct).toBe(false);
    expect(g("U57.L01.a10", "Me levanté tarde. Tomé un taxi. Llegué tarde.").correct).toBe(false);
    expect(g("U57.L01.a11", "Si hubieras venido, hubieras visto a todos los primos bailando.").correct).toBe(true);
    expect(g("U57.L01.a11", "Si vinieras, verías a todos.").correct).toBe(false);
  });

  test("mixed hypotheses", () => {
    expect(g("U57.L02.a04", "habría vivido")).toMatchObject({ correct: false, errorTag: "hipotesis-mixta-tiempo" });
    expect(g("U57.L02.a06", "hubieran dado")).toMatchObject({ correct: true, errorTag: "hubiera-hubiera" });
    expect(g("U57.L02.a08", "Si me hubiera casado joven, ahora tendría hijos grandes. Si viviera más cerca, habría ido a la boda de mi prima.").correct).toBe(true);
    expect(g("U57.L02.a08", "Si me hubiera casado joven, habría tenido hijos. Si viviera más cerca, iría a ver a mi prima.").correct).toBe(false);
    expect(g("U57.L02.a09", "Pues ahora sería maestra y viviría en Puebla.").correct).toBe(true);
  });

  test("the interview with the chef", () => {
    expect(g("U57.L03.a04", "She quit accounting and studied cooking").correct).toBe(true);
    expect(g("U57.L03.a05", "Tendría un trabajo estable pero no sería feliz").correct).toBe(true);
    expect(g("U57.L03.a06", "The big loan").correct).toBe(true);
    expect(g("U57.L03.a08", "¿Qué haría si tuviera que cerrar el restaurante?").correct).toBe(true);
    expect(g("U57.L03.a08", "¿Le gusta cocinar?").correct).toBe(false);
  });

  test("the reflection", () => {
    const text =
      "Cuando terminé la prepa, mis papás querían que estudiara derecho, pero yo elegí enfermería. Hasta entonces nunca había trabajado en un hospital, y el primer año fue muy duro. Muchas veces pensé en dejarlo. Si hubiera estudiado derecho, habría ganado más dinero desde el principio y habría tenido horarios más tranquilos. También habría pasado más tiempo con mis amigos de la prepa. Sin embargo, si no hubiera elegido enfermería, ahora no trabajaría en el área de pediatría, que es lo que más me gusta. Cada día ayudo a niños y a sus familias en momentos difíciles. Si hubiera escuchado solo a mis papás, me habría perdido todo eso. Lo único que cambiaría es que habría aprendido inglés antes, porque lo necesito mucho para leer artículos. Aprendí que una decisión no tiene que ser perfecta: tiene que ser tuya. Hoy mis papás están orgullosos de mí y me piden consejos de salud.";
    expect(text.split(/\s+/).length).toBeGreaterThanOrEqual(150);
    expect(g("U57.L04.a03", text).correct).toBe(true);
    expect(g("U57.L04.a03", text.replace("si no hubiera elegido enfermería, ahora no trabajaría", "si no hubiera elegido enfermería, no habría trabajado")).correct).toBe(false);
  });

  test("checks the Unit 57 check", () => {
    expect(g("U57.L05.a03", "She would have seen Palenque").correct).toBe(true);
    expect(g("U57.L05.a05", "estudiaras")).toMatchObject({ correct: false, errorTag: "hipotesis-pasado-simple" });
    expect(g("U57.L05.a07", "habría vivido")).toMatchObject({ correct: false, errorTag: "hipotesis-mixta-tiempo" });
    expect(g("U57.L05.a10", "hubiera perdido")).toMatchObject({ correct: true, errorTag: "hubiera-hubiera" });
    expect(g("U57.L05.a13", "Si hubieras sabido lo del proyecto, habrías ido. Yo que tú, iría a Chiapas en vacaciones.").correct).toBe(true);
    expect(g("U57.L05.a13", "Qué mala suerte, amiga.").correct).toBe(false);
  });
});

describe("grading in Unit 58", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("guesses about the past: habrá salido, se habría ido", () => {
    expect(g("U58.L01.a04", "habrá quedado").correct).toBe(true);
    expect(g("U58.L01.a04", "quedará")).toMatchObject({ correct: false, errorTag: "probabilidad-literal" });
    expect(g("U58.L01.a04", "habrá quedar")).toMatchObject({ correct: false, errorTag: "probabilidad-sin-participio" });
    expect(g("U58.L01.a06", "habría ir")).toMatchObject({ correct: false, errorTag: "probabilidad-sin-participio" });
    expect(g("U58.L01.a09", "tendrá").correct).toBe(true);
    expect(g("U58.L01.a09", "habrá tenido").correct).toBe(true);
    expect(g("U58.L01.a10", "dejaré")).toMatchObject({ correct: false, errorTag: "probabilidad-literal" });
    expect(g("U58.L01.a12", "El perro ladra porque habrá oído algo, o tendrá hambre. Mi hermano no contestó: se habría dormido temprano, o a lo mejor no tenía señal.").correct).toBe(true);
    expect(g("U58.L01.a12", "El perro ladra porque tiene hambre. Mi hermano no contestó porque estaba dormido.").correct).toBe(false);
    // *habrá mucho* and *habría comida* are not participles
    expect(g("U58.L01.a12", "Habrá mucho ruido, o habría comida. Tal vez estaba cansado, o quizás salió.").correct).toBe(false);
    expect(g("U58.L01.a13", "Habrán cerrado temprano, o habrán salido a comer. Alguien habrá tirado agua, o a lo mejor se rompió el tubo. El camión se habría quedado sin gasolina, o habría un accidente.").correct).toBe(true);
    expect(g("U58.L01.a13", "Habrán cerrado. Alguien habrá tirado agua. El camión no pasó.").correct).toBe(false);
    expect(g("U58.L01.a14", "Se habrá enfermado, o a lo mejor tuvo trabajo. Tal vez se le olvidó.").correct).toBe(true);
    expect(g("U58.L01.a14", "No sé, no me dijo nada.").correct).toBe(false);
    expect(g("U58.L01.a14", "Se habrá ponido malo, o tal vez tuvo trabajo, o quizás se le olvidó.").correct).toBe(false);
  });

  test("espero que hayas llegado bien", () => {
    expect(g("U58.L02.a04", "hayas llegado").correct).toBe(true);
    expect(g("U58.L02.a04", "llegues")).toMatchObject({ correct: false, errorTag: "perfecto-subj-tiempo" });
    expect(g("U58.L02.a06", "haya hacido")).toMatchObject({ correct: false, errorTag: "haya-participio-irregular" });
    expect(g("U58.L02.a07", "guste")).toMatchObject({ correct: false, errorTag: "perfecto-subj-tiempo" });
    expect(g("U58.L02.a07", "gustó")).toMatchObject({ correct: true });
    expect(g("U58.L02.a09", "termines").correct).toBe(true);
    expect(g("U58.L02.a11", "hayas ponido")).toMatchObject({ correct: false, errorTag: "haya-participio-irregular" });
    expect(g("U58.L02.a12", "Qué bueno que hayas ganado el torneo. Espero que te hayan gustado las flores. Me alegra que tu mamá haya salido del hospital.").correct).toBe(true);
    expect(g("U58.L02.a12", "Espero que ganes el torneo. Ojalá te gusten las flores. Me alegra que tu mamá salga pronto.").correct).toBe(false);
    expect(g("U58.L02.a13", "¡Felicidades, Caro! Ojalá que hayas contestado todo bien. Te invito unos tacos para celebrar.").correct).toBe(true);
    expect(g("U58.L02.a13", "¡Felicidades, Caro! Ojalá que te vaya bien. Te invito unos tacos para celebrar.").correct).toBe(false);
  });

  test("the scenario «Toño no llega»", () => {
    expect(g("U58.L03.a03", "Se habrá perdido, o habrá salido tarde de su casa.").correct).toBe(true);
    expect(g("U58.L03.a03", "No sé, a lo mejor está en el tráfico.").correct).toBe(false);
    expect(g("U58.L03.a04", "Toño, ¿todo bien? Ojalá no hayas tenido un accidente.").correct).toBe(true);
    expect(g("U58.L03.a04", "Toño, ¿dónde estás? Te estamos esperando.").correct).toBe(false);
    expect(g("U58.L03.a05", "Uf, qué alivio. Qué bueno que no te haya pasado nada grave.").correct).toBe(true);
    expect(g("U58.L03.a06", "Si me hubieras escrito antes, te habríamos esperado para comer.").correct).toBe(true);
    expect(g("U58.L03.a06", "Si me habrías escrito, te esperábamos.").correct).toBe(false);
    expect(g("U58.L03.a07", "Toño tuvo un contratiempo: se le ponchó una llanta y no tenía pila.").correct).toBe(true);
  });

  test("the B2.2 course check", () => {
    expect(g("U58.L04.a02", "He had left everything to open a ceramics workshop").correct).toBe(true);
    expect(g("U58.L04.a03", "Que tuviera un trabajo seguro").correct).toBe(true);
    expect(g("U58.L04.a04", "Seguiría en el banco").correct).toBe(true);
    expect(g("U58.L04.a06", "tendría")).toMatchObject({ correct: false, errorTag: "si-condicional" });
    expect(g("U58.L04.a07", "tome")).toMatchObject({ correct: false, errorTag: "correlacion-presente" });
    expect(g("U58.L04.a08", "salió")).toMatchObject({ correct: false, errorTag: "pluscuam-por-preterito" });
    expect(g("U58.L04.a09", "habrías avisado")).toMatchObject({ correct: false, errorTag: "si-habria" });
    expect(g("U58.L04.a10", "habría vivido")).toMatchObject({ correct: false, errorTag: "hipotesis-mixta-tiempo" });
    expect(g("U58.L04.a11", "quedará")).toMatchObject({ correct: false, errorTag: "probabilidad-literal" });
    expect(g("U58.L04.a12", "lleguen")).toMatchObject({ correct: false, errorTag: "perfecto-subj-tiempo" });
    expect(g("U58.L04.a14", "renunciase")).toMatchObject({ correct: true, errorTag: "imp-subj-se-produccion" });
  });

  test("the decision text: target elements and length", () => {
    const text =
      "Hace siete años dejé mi trabajo en una oficina de Guadalajara para estudiar gastronomía. Antes de eso nunca había cocinado para más de cuatro personas, y nunca había pensado que la cocina podía ser un trabajo serio. Mi familia quería que siguiera en la oficina, porque era un trabajo estable. Mi hermano, en cambio, me pidió que lo pensara bien pero que no tuviera miedo. A mis papás les molestó que dejara un sueldo seguro, y durante unos meses casi no hablamos del tema. La escuela fue difícil: las clases empezaban a las seis de la mañana, trabajaba en un restaurante en las noches y dormía muy poco. Habrá sido por el cansancio que me corté la mano dos veces el primer mes. Pero poco a poco aprendí, conocí a cocineros increíbles y descubrí que me encantaba el ritmo de la cocina. Si me hubiera quedado en la oficina, habría ganado más dinero, pero no habría descubierto lo que de verdad me gusta. Si no hubiera estudiado gastronomía, ahora no tendría mi pequeña fonda en el centro. Si tuviera que decidir otra vez, haría lo mismo, aunque empezaría a ahorrar antes. Mis papás ya comen en la fonda cada domingo y mi mamá siempre pide el mole. Aprendí que el miedo no desaparece, pero que se puede caminar con él. También aprendí que una decisión no tiene que ser perfecta para ser buena, y que a veces hay que equivocarse un poco para encontrar el camino propio.";
    expect(g("U58.L04.a15", text).correct).toBe(true);
    // too short
    expect(g("U58.L04.a15", text.split(" ").slice(0, 120).join(" ") + ".").correct).toBe(false);
    // only one past perfect
    expect(g("U58.L04.a15", text.replace("y nunca había pensado", "y nunca pensé")).correct).toBe(false);
    // no guess about the past
    expect(g("U58.L04.a15", text.replace("Habrá sido por el cansancio que", "Por el cansancio")).correct).toBe(false);
    // only one past subjunctive after a trigger
    expect(g("U58.L04.a15", text.replace("Mi familia quería que siguiera en la oficina", "Mi familia no estaba contenta").replace("me pidió que lo pensara bien pero que no tuviera miedo", "me apoyó").replace("A mis papás les molestó que dejara", "Mis papás no entendieron por qué dejé")).correct).toBe(false);
    // never si habría
    expect(g("U58.L04.a15", text.replace("Si me hubiera quedado en la oficina", "Si me habría quedado en la oficina")).correct).toBe(false);
  });
});

describe("grading in Unit 59", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("statements told later: tense, person and reference", () => {
    expect(g("U59.L01.a04", "estaba cansada").correct).toBe(true);
    expect(g("U59.L01.a04", "está cansada")).toMatchObject({ correct: false, errorTag: "indirecto-sin-cambio" });
    expect(g("U59.L01.a05", "llegó tarde").correct).toBe(true);
    expect(g("U59.L01.a06", "vendría mañana")).toMatchObject({ correct: false, errorTag: "indirecto-referencia" });
    expect(g("U59.L01.a07", "va a dar el lunes libre")).toMatchObject({ correct: true, errorTag: "indirecto-sin-cambio" });
    expect(g("U59.L01.a08", "mi coche estaba en el taller")).toMatchObject({ correct: false, errorTag: "indirecto-persona" });
    expect(g("U59.L01.a10", "abre a las diez").correct).toBe(true);
    expect(g("U59.L01.a11", "aquí hacía mucho calor")).toMatchObject({ correct: false, errorTag: "indirecto-referencia" });
    expect(g("U59.L01.a12", "Mi mamá me dijo que iba a venir el sábado. Mi amigo me contó que se había comprado un coche. La maestra nos explicó que el examen sería difícil.").correct).toBe(true);
    expect(g("U59.L01.a12", "Mi mamá dice que viene el sábado. Mi amigo dice que tiene coche. La maestra dice que el examen es difícil.").correct).toBe(false);
    expect(g("U59.L01.a13", "Oye, Lucía, me llamó Iván. Me dijo que no podía venir porque tenía que ir al aeropuerto con su hermana. También me contó que ya le había avisado a Toño.").correct).toBe(true);
    expect(g("U59.L01.a13", "Oye, Lucía, Iván no viene a la comida el domingo, tiene que ir al aeropuerto.").correct).toBe(false);
  });

  test("questions and requests told later", () => {
    expect(g("U59.L02.a04", "si iba a la fiesta").correct).toBe(true);
    expect(g("U59.L02.a04", "que si iba a la fiesta")).toMatchObject({ correct: true, errorTag: "pregunta-indirecta-que" });
    expect(g("U59.L02.a05", "donde vivía")).toMatchObject({ correct: false, errorTag: "pregunta-indirecta-tilde" });
    expect(g("U59.L02.a06", "iba temprano")).toMatchObject({ correct: false, errorTag: "peticion-indicativo" });
    expect(g("U59.L02.a06", "vaya temprano")).toMatchObject({ correct: false, errorTag: "correlacion-presente" });
    expect(g("U59.L02.a08", "no hacíamos ruido")).toMatchObject({ correct: false, errorTag: "peticion-indicativo" });
    expect(g("U59.L02.a10", "le hablara").correct).toBe(true);
    expect(g("U59.L02.a11", "si ya comiste")).toMatchObject({ correct: false, errorTag: "indirecto-persona" });
    expect(g("U59.L02.a14", "Mi jefe me preguntó si podía quedarme el sábado. Me explicó que había mucho trabajo y me pidió que llegara a las ocho.").correct).toBe(true);
    // without the accent mark on the question word
    expect(g("U59.L02.a14", "Mi jefe me preguntó cuando podía quedarme. Me explicó que había mucho trabajo y me pidió que llegara a las ocho.").correct).toBe(false);
    expect(g("U59.L02.a14", "Mi jefe me preguntó si podía quedarme. Me explicó que había mucho trabajo.").correct).toBe(false);
    expect(g("U59.L02.a15", "Le preguntaron dónde había estudiado y si hablaba inglés. También le pidieron que mandara referencias.").correct).toBe(true);
    expect(g("U59.L02.a15", "Le preguntaron si hablaba inglés. Le pidieron que mandara referencias.").correct).toBe(false);
    expect(g("U59.L02.a15", "Le dijeron que era buen candidato y si quería café. Le pidieron que mandara referencias.").correct).toBe(false);
  });

  test("idioms", () => {
    expect(g("U59.L03.a04", "puso").correct).toBe(true);
    expect(g("U59.L03.a08", "sacaba").correct).toBe(true);
    expect(g("U59.L03.a10", "No quiso admitir su error.").correct).toBe(true);
    expect(g("U59.L03.a10", "Le dolía el brazo.").correct).toBe(false);
    expect(g("U59.L03.a11", "Me sorprendió mucho.").correct).toBe(true);
    expect(g("U59.L03.a12", "Lo dije sin querer.").correct).toBe(true);
    expect(g("U59.L03.a13", "El lunes mi hermano me dio el avión. El miércoles me enteré de que mi prima se casa.").correct).toBe(true);
    expect(g("U59.L03.a13", "Esta semana trabajé mucho y estoy cansada.").correct).toBe(false);
  });

  test("the scenario «¿Supiste lo de la junta?»", () => {
    expect(g("U59.L04.a04", "Doña Chayo se quejó de que había mucho ruido y contó que el hijo del señor Fermín había hecho una fiesta.").correct).toBe(true);
    expect(g("U59.L04.a04", "Doña Chayo dijo que había mucho ruido y dijo que iba a hablar con el administrador.").correct).toBe(false);
    expect(g("U59.L04.a05", "Le dijo que había sido el cumpleaños de su hijo.").correct).toBe(true);
    expect(g("U59.L04.a06", "No, aseguró que iba a hablar con el administrador.").correct).toBe(true);
    expect(g("U59.L04.a06", "No, dijo que va a hablar con el administrador.").correct).toBe(false);
    expect(g("U59.L04.a07", "Doña Chayo preguntó por qué no les había avisado y Lucía pidió que todos bajaran la música después de las once.").correct).toBe(true);
    expect(g("U59.L04.a07", "Doña Chayo preguntó por que no les habían avisado y Lucía pidió que todos bajaran la música.").correct).toBe(false);
    expect(g("U59.L04.a08", "Para mí, doña Chayo no tiene pelos en la lengua, pero tiene razón.").correct).toBe(true);
    expect(g("U59.L04.a08", "Para mí, los dos tienen razón.").correct).toBe(false);
  });

  test("the Unit 59 check", () => {
    expect(g("U59.L05.a03", "mandaría el reporte mañana")).toMatchObject({ correct: false, errorTag: "indirecto-referencia" });
    expect(g("U59.L05.a06", "revisábamos el contrato")).toMatchObject({ correct: false, errorTag: "peticion-indicativo" });
    expect(g("U59.L05.a07", "que si podía cubrirlo el viernes")).toMatchObject({ correct: true, errorTag: "pregunta-indirecta-que" });
    const summary =
      "Te cuento que ayer me habló el casero. Nos avisó que el lunes no íbamos a tener agua de nueve a dos, porque iban a arreglar la tubería. Me preguntó si podíamos llenar el tinaco el domingo, así que hay que acordarnos. También me comentó que en enero la renta iba a subir un poco. Al final me preguntó si ya habíamos depositado la renta de este mes y me pidió que le mandara el comprobante por mensaje. Yo ya lo hice.";
    expect(g("U59.L05.a12", summary).correct).toBe(true);
    expect(g("U59.L05.a12", summary.replace(" y me pidió que le mandara el comprobante por mensaje", "")).correct).toBe(false);
    expect(g("U59.L05.a12", "Me habló el casero. Me dijo que iban a cortar el agua. Me preguntó si había pagado y me pidió que le mandara el comprobante.").correct).toBe(false);
    expect(g("U59.L05.a14", "avión").correct).toBe(true);
  });
});

describe("grading in Unit 60", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("se vende, se venden: the verb agrees with the thing", () => {
    expect(g("U60.L01.a04", "necesitan").correct).toBe(true);
    expect(g("U60.L01.a04", "necesita")).toMatchObject({ correct: false, errorTag: "se-concordancia" });
    expect(g("U60.L01.a11", "requiere")).toMatchObject({ correct: false, errorTag: "se-concordancia" });
    expect(g("U60.L01.a13", "Se pica la cebolla y se fríe en aceite. Luego se agregan los jitomates y se cocina todo veinte minutos. Al final se sirve con arroz.").correct).toBe(true);
    // a recipe that cooks for "dos horas" is not a disagreement
    expect(g("U60.L01.a13", "Se lavan los frijoles. Se cocinan dos horas con epazote. Se agrega sal y se sirven calientes.").correct).toBe(true);
    expect(g("U60.L01.a13", "Se lava los chiles. Se pela los jitomates. Se pica la cebolla y se fríe.").correct).toBe(false);
    expect(g("U60.L01.a13", "Lavo los chiles y pico la cebolla. Luego frío todo.").correct).toBe(false);
    expect(g("U60.L01.a14", "Tortillería Doña Mago: Se venden tortillas de maíz. Se hacen pedidos para fiestas. Se aceptan tarjetas.").correct).toBe(true);
    expect(g("U60.L01.a14", "Tortillería Doña Mago: Se vende tortillas. Se hace pedidos. Se acepta tarjetas.").correct).toBe(false);
  });

  test("se dice que, se espera que", () => {
    expect(g("U60.L02.a02", "Se dicen que va a subir el pasaje")).toMatchObject({ correct: false, errorTag: "se-impersonal-plural" });
    expect(g("U60.L02.a04", "llueve")).toMatchObject({ correct: false, errorTag: "se-espera-indicativo" });
    expect(g("U60.L02.a05", "dicen")).toMatchObject({ correct: false, errorTag: "se-impersonal-plural" });
    expect(g("U60.L02.a09", "bajen").correct).toBe(true);
    expect(g("U60.L02.a10", "En Oaxaca se come mucho mole. Se dice que el mejor café está en la sierra. Se baila en las calles en julio. No se puede manejar rápido en el centro. Se espera que construyan un museo.").correct).toBe(true);
    expect(g("U60.L02.a10", "En Oaxaca se come mucho mole. Se dicen que el mejor café está en la sierra. Se baila en julio. No se puede manejar rápido. Se espera que construyan un museo.").correct).toBe(false);
    expect(g("U60.L02.a10", "En Oaxaca se come mucho mole. Se dice que el café es bueno. Se baila en julio. No se puede manejar rápido. Se espera que hay un museo nuevo.").correct).toBe(false);
    expect(g("U60.L02.a11", "Se puede usar el celular, pero no se puede vender nada en los vagones.").correct).toBe(true);
    expect(g("U60.L02.a11", "Puedes usar el celular, pero no puedes vender nada.").correct).toBe(false);
  });

  test("the passive with ser: recognise and rewrite", () => {
    expect(g("U60.L03.a05", "La policía detuvo a dos personas.").correct).toBe(true);
    expect(g("U60.L03.a05", "Se detuvo a dos personas.").correct).toBe(true);
    expect(g("U60.L03.a05", "Dos personas fueron detenidas.").correct).toBe(false);
    expect(g("U60.L03.a06", "El puente se inauguró en 2019.").correct).toBe(true);
    expect(g("U60.L03.a09", "Van a publicar los resultados el lunes.").correct).toBe(true);
    expect(g("U60.L03.a10", "An engineer, Arreola, built it as a hotel for train travelers").correct).toBe(true);
    expect(g("U60.L03.a12", "El ayuntamiento en 2015").correct).toBe(true);
  });

  test("reading the condo rules", () => {
    expect(g("U60.L04.a05", "Sí puede, porque el viernes el silencio empieza a las 24:00").correct).toBe(true);
    expect(g("U60.L04.a06", "No, solo de lunes a sábado").correct).toBe(true);
    expect(g("U60.L04.a07", "Tiene que reservar una semana antes").correct).toBe(true);
    expect(g("U60.L04.a09", "Primero un aviso y luego una multa").correct).toBe(true);
    expect(g("U60.L04.a10", "En la oficina se debe apagar la luz al salir. Se prohíbe comer en las juntas. Se recomienda tomar descansos.").correct).toBe(true);
    expect(g("U60.L04.a10", "En la oficina se debe apagar la luz. Se recomienda tomar descansos. Se come a las dos.").correct).toBe(false);
  });

  test("the Unit 60 check", () => {
    expect(g("U60.L05.a02", "No, solo tres").correct).toBe(true);
    expect(g("U60.L05.a03", "20 pesos").correct).toBe(true);
    expect(g("U60.L05.a06", "mejora")).toMatchObject({ correct: false, errorTag: "se-espera-indicativo" });
    expect(g("U60.L05.a08", "permite")).toMatchObject({ correct: false, errorTag: "se-concordancia" });
    expect(g("U60.L05.a13", "Repararon tres puentes después del huracán.").correct).toBe(true);
    expect(g("U60.L05.a13", "Tres puentes fueron reparados.").correct).toBe(false);
    expect(g("U60.L05.a14", "Para pagar la luz se entra a la página. Se escribe el número de servicio y se revisa el monto. Luego se paga con tarjeta y se descarga el comprobante.").correct).toBe(true);
    expect(g("U60.L05.a14", "Para pagar la luz entras a la página y pagas con tarjeta.").correct).toBe(false);
  });
});

describe("grading in Unit 61", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("formal email formulas and register", () => {
    expect(g("U61.L01.a05", "¿Sería posible que me enviaran información del curso?").correct).toBe(true);
    expect(g("U61.L01.a05", "¿Me puedes enviar información sobre el curso?")).toMatchObject({ correct: false, errorTag: "registro-mezclado" });
    expect(g("U61.L01.a06", "Le agradecería que resolviera el problema con mi factura.").correct).toBe(true);
    expect(g("U61.L01.a06", "Le agradecería que arreglara el problema.").correct).toBe(false);
    expect(g("U61.L01.a07", "Le informo que el pago ya está hecho.").correct).toBe(true);
    expect(g("U61.L01.a08", "Estimado licenciado Gómez: Le escribo para confirmar la junta. Quedo atento a su respuesta. Estimados señores: Les escribo para solicitar mi factura. Saludos cordiales. Estimada maestra López: Le escribo porque mi hija no irá el viernes. Atentamente.").correct).toBe(true);
    expect(g("U61.L01.a08", "Estimado licenciado Gómez, le escribo para confirmar la junta. Quedo atento a su respuesta. Estimados señores: Les escribo para solicitar mi factura. Saludos cordiales. Estimada maestra López: Le escribo porque mi hija no irá. Atentamente.").correct).toBe(false);
    const email =
      "Asunto: Curso de cocina oaxaqueña. Estimado coordinador: Le escribo para solicitar información sobre el curso de cocina oaxaqueña que ofrecen en enero. Me gustaría saber en qué horario son las clases, cuánto cuesta la inscripción y si los ingredientes están incluidos. También le agradecería que me indicara si es necesario tener experiencia previa, porque solo cocino en casa. Si es posible, quisiera inscribirme esta semana, porque en febrero empiezo un trabajo nuevo y tendré menos tiempo libre. Quedo atento a su respuesta. Saludos cordiales, Kim Lee.";
    expect(g("U61.L01.a09", email).correct).toBe(true);
    expect(g("U61.L01.a09", email.replace("le agradecería que me indicara", "¿me puedes decir"))).toMatchObject({ correct: false });
    expect(g("U61.L01.a09", email.replace("Estimado coordinador:", "Estimado coordinador,")).correct).toBe(false);
  });

  test("accent marks, capitals and punctuation count", () => {
    expect(g("U61.L02.a02", "Le escribo para pedir información sobre el envío del lunes.").correct).toBe(true);
    expect(g("U61.L02.a02", "Le escribo para pedir información sobre el envío del Lunes")).toMatchObject({ correct: false, errorTag: "mayuscula-mes" });
    expect(g("U61.L02.a03", "Estimada licenciada Ortega: Le escribo para solicitar información sobre el curso de marzo.").correct).toBe(true);
    expect(g("U61.L02.a03", "Estimada licenciada Ortega, le escribo para solicitar información sobre el curso de marzo.")).toMatchObject({ correct: false, errorTag: "saludo-coma" });
    expect(g("U61.L02.a04", "El gerente de la tienda, me informó que el envío llegaría el lunes")).toMatchObject({ correct: false, errorTag: "coma-sujeto-verbo" });
    expect(g("U61.L02.a05", "No sé qué pasó con mi pedido. Sin embargo, ya hablé con él.").correct).toBe(true);
    expect(g("U61.L02.a05", "No sé que pasó con mi pedido; sin embargo, ya hablé con él")).toMatchObject({ correct: false, errorTag: "diacritica" });
    expect(g("U61.L02.a06", "Le escribo para solicitar más información sobre el envío").correct).toBe(true);
    expect(g("U61.L02.a06", "Le escribo para solicitar mas informacion sobre el envio")).toMatchObject({ correct: false, errorTag: "tilde-formal" });
  });

  test("two complaint letters", () => {
    expect(g("U61.L03.a04", "A replacement or a refund within ten working days").correct).toBe(true);
    expect(g("U61.L03.a05", "Que hagan algo, pero no dice qué").correct).toBe(true);
    expect(g("U61.L03.a06", "Porque da datos y pide algo concreto con un plazo").correct).toBe(true);
    expect(g("U61.L03.a08", "Ir a la Profeco").correct).toBe(true);
    expect(g("U61.L03.a09", "Les solicito que me cambien el sofá antes del 30 de octubre.").correct).toBe(true);
    expect(g("U61.L03.a09", "¡¡Les solicito que me cambien el sofá antes del viernes!!").correct).toBe(false);
    expect(g("U61.L03.a09", "Les solicito que me cambien el sofá.").correct).toBe(false);
  });

  test("the scenario «Atención a clientes» and the complaint email", () => {
    expect(g("U61.L04.a03", "Buenas tardes, mi vuelo fue el 225 desde Cancún.").correct).toBe(true);
    expect(g("U61.L04.a03", "Hola, perdieron mi maleta.").correct).toBe(false);
    expect(g("U61.L04.a04", "Aterricé a las seis y esperé dos horas, pero la maleta no llegó.").correct).toBe(true);
    expect(g("U61.L04.a05", "Necesito que me den una respuesta hoy para que pueda organizarme.").correct).toBe(true);
    expect(g("U61.L04.a05", "¿Puedes darme una respuesta hoy para que pueda organizarme?").correct).toBe(false);
    expect(g("U61.L04.a05", "Necesito una respuesta. Ustedes son unos incompetentes.").correct).toBe(false);
    expect(g("U61.L04.a06", "Entonces, ¿me podría pasar con su gerente?").correct).toBe(true);
    expect(g("U61.L04.a07", "De acuerdo, muchas gracias por su ayuda.").correct).toBe(true);
    const email =
      "Asunto: Equipaje perdido, vuelo 512. Estimados señores: Les escribo para presentar una queja por mi maleta, que no llegó a Tijuana el 2 de diciembre. Viajé en el vuelo 512 desde Guadalajara y, al llegar, esperé más de una hora en la banda. Después hice el reporte TIJ-208 en el mostrador, donde me aseguraron que me llamarían al día siguiente. Sin embargo, han pasado tres días y no he recibido ninguna llamada. En la maleta llevaba mi traje para una boda y tuve que rentar otro. Adjunto el comprobante del reporte y el recibo de la renta. Les solicito que localicen mi equipaje y lo envíen a mi domicilio a más tardar el viernes. Además, les agradecería que me reembolsaran el costo de la renta del traje, para que este problema no me cueste dinero. Si no recibo respuesta, acudiré a la Profeco. Agradezco de antemano su atención y quedo atento a su respuesta. Atentamente, Iván Torres.";
    expect(g("U61.L04.a08", email).correct).toBe(true);
    expect(g("U61.L04.a08", email.replace(", para que este problema no me cueste dinero", "")).correct).toBe(false);
    expect(g("U61.L04.a08", email.replace("a más tardar el viernes", "pronto")).correct).toBe(false);
    expect(g("U61.L04.a08", email.replace("Atentamente", "¡¡Exijo una respuesta!! Atentamente")).correct).toBe(false);
  });

  test("the scenario «El vale»", () => {
    expect(g("U61.L05.a03", "Comprendo, pero yo no quiero otro mueble.").correct).toBe(true);
    expect(g("U61.L05.a03", "No quiero un vale.").correct).toBe(false);
    expect(g("U61.L05.a04", "Le propongo que me den un sofá nuevo, siempre y cuando sea del mismo modelo.").correct).toBe(true);
    expect(g("U61.L05.a04", "Quiero mi dinero.").correct).toBe(false);
    expect(g("U61.L05.a05", "De acuerdo, puedo esperar hasta el lunes.").correct).toBe(true);
    expect(g("U61.L05.a06", "Muy bien. Quedamos en que el lunes me traen el sofá nuevo con el descuento.").correct).toBe(true);
    expect(g("U61.L05.a06", "Muy bien, gracias.").correct).toBe(false);
  });

  test("the Unit 61 check", () => {
    expect(g("U61.L06.a02", "A free month of spinning").correct).toBe(true);
    expect(g("U61.L06.a03", "No me devuelven el dinero").correct).toBe(true);
    expect(g("U61.L06.a04", "Estimados señores: Les escribo por el cargo duplicado del viernes.").correct).toBe(true);
    expect(g("U61.L06.a04", "Estimados señores: Les escribo por el cargo duplicado del Viernes")).toMatchObject({ correct: false, errorTag: "mayuscula-mes" });
    expect(g("U61.L06.a05", "La administración me informo que el reembolso tardaría tres días")).toMatchObject({ correct: false, errorTag: "tilde-formal" });
    const reply =
      "Asunto: Cargo doble de noviembre, reporte 7781. Estimada señora Gutiérrez: Le escribo en respuesta a su correo sobre el cargo doble de 650 pesos que apareció en mi tarjeta en noviembre. Le agradezco que hayan revisado mi cuenta y reconocido el error. Sin embargo, no puedo aceptar un mes gratis de spinning como compensación, porque el dinero ya salió de mi cuenta y yo no uso esas clases. Le propongo que me reembolsen los 650 pesos en un plazo de cinco días hábiles a la misma tarjeta. Si el sistema no permite el reembolso, estaría dispuesta a aceptar que se descuente de mis dos próximas mensualidades, siempre y cuando me lo confirmen por escrito. Le pido también que revisen el sistema para que este error no se repita en diciembre, ya que es la segunda vez que tengo un problema con los cobros automáticos y me gustaría seguir siendo socia del gimnasio sin preocuparme cada mes por mi estado de cuenta. Quedo atenta a su respuesta. Saludos cordiales, Ana Ruiz.";
    expect(g("U61.L06.a06", reply).correct).toBe(true);
    // amounts with a dollar sign are fine in a learner's text
    expect(g("U61.L06.a06", reply.replace("650 pesos", "$650")).correct).toBe(true);
    expect(g("U61.L06.a06", reply.replace("Le propongo que me reembolsen", "Quiero que me reembolsen").replace("estaría dispuesta a aceptar", "acepto")).correct).toBe(false);
  });
});


describe("grading in Unit 62", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("lo que, lo cual", () => {
    expect(g("U62.L01.a03", "Llovió toda la noche, lo cual provocó inundaciones").correct).toBe(true);
    expect(g("U62.L01.a03", "Llovió toda la noche, lo que provocó inundaciones").correct).toBe(true);
    expect(g("U62.L01.a03", "Llovió toda la noche, que provocó inundaciones")).toMatchObject({ correct: false, errorTag: "lo-cual-que" });
    expect(g("U62.L01.a04", "Cerraron el mercado, el cual afecta a los vecinos")).toMatchObject({ correct: false, errorTag: "cual-sin-lo" });
    expect(g("U62.L01.a11", "El martes perdí el camión, lo cual me puso de malas. El jueves vino mi hermana, lo que me alegró. El sábado llovió, lo cual arruinó la carne asada.").correct).toBe(true);
    expect(g("U62.L01.a11", "El martes perdí el camión, que me puso de malas. El jueves vino mi hermana. El sábado llovió.").correct).toBe(false);
    expect(g("U62.L01.a12", "Van a subir las tarifas, lo que me parece injusto para quien no tiene coche.").correct).toBe(true);
  });

  test("cuyo and relatives with a preposition", () => {
    expect(g("U62.L02.a03", "cuyo")).toMatchObject({ correct: false, errorTag: "cuyo-concordancia" });
    expect(g("U62.L02.a04", "que")).toMatchObject({ correct: false, errorTag: "relativo-sin-preposicion" });
    expect(g("U62.L02.a04", "donde").correct).toBe(true);
    expect(g("U62.L02.a05", "con el que").correct).toBe(true);
    expect(g("U62.L02.a10", "cuyos")).toMatchObject({ correct: false, errorTag: "cuyo-concordancia" });
    expect(g("U62.L02.a13", "Una cocina es un cuarto en el que preparas comida. Un primo es alguien con quien creces. Una pluma es una cosa con la que escribes. Un pintor es un artista cuyas obras ves en museos. Una playa es un lugar al que vas de vacaciones.").correct).toBe(true);
    expect(g("U62.L02.a13", "Una cocina es un cuarto donde cocinas. Un primo es alguien que conoces. Una pluma sirve para escribir.").correct).toBe(false);
    expect(g("U62.L02.a14", "El lugar más importante para mí es el mercado de mi colonia, en el que trabajó mi abuelo toda su vida. Ahí conocí a doña Lupe, con quien aprendí a cocinar, y a muchos vecinos cuyos nombres todavía recuerdo. Cada vez que regreso, siento que vuelvo a casa y que el tiempo no pasó.").correct).toBe(true);
  });

  test("verbs with their preposition", () => {
    expect(g("U62.L03.a03", "en")).toMatchObject({ correct: false, errorTag: "preposicion-ingles" });
    expect(g("U62.L03.a06", "de")).toMatchObject({ correct: false, errorTag: "preposicion-ingles" });
    expect(g("U62.L03.a07", "a")).toMatchObject({ correct: false, errorTag: "preposicion-ingles" });
    expect(g("U62.L03.a14", "Confío en mi hermana. Me acuerdo de mi primer día de escuela. Mi mamá se casó con un chef. Me atreví a cantar en público. Todo depende del dinero.").correct).toBe(true);
    // no "a" group
    expect(g("U62.L03.a14", "Confío en mi hermana. Me acuerdo de mi escuela. Mi mamá se casó con un chef. Pienso en mi abuela. Todo depende del dinero.").correct).toBe(false);
    expect(g("U62.L03.a14", "Confío en mi hermana. Todo depende en el dinero. Mi mamá se casó con un chef. Me atreví a cantar. Me quejo de todo.").correct).toBe(false);
    expect(g("U62.L03.a15", "Depende del sueldo y de si puedo contar con tiempo para mi familia.").correct).toBe(true);
    expect(g("U62.L03.a15", "Del sueldo, sobre todo.").correct).toBe(false);
  });

  test("aspect periphrases", () => {
    expect(g("U62.L04.a03", "estudio")).toMatchObject({ correct: false, errorTag: "llevar-sin-gerundio" });
    expect(g("U62.L04.a04", "llover")).toMatchObject({ correct: false, errorTag: "seguir-infinitivo" });
    expect(g("U62.L04.a09", "contestar").correct).toBe(true);
    expect(g("U62.L04.a11", "En Puebla las rentas siguen subiendo. Van construyendo edificios por todos lados. El aire va mejorando. La gente sigue usando mucho el coche. Los mercados siguen vendiendo barato.").correct).toBe(true);
    expect(g("U62.L04.a11", "En Puebla las rentas suben. Construyen edificios. El aire mejora. La gente usa el coche. Los mercados venden barato.").correct).toBe(false);
    expect(g("U62.L04.a12", "Llevo un año estudiando, sigo aprendiendo verbos y voy entendiendo más las series.").correct).toBe(true);
    expect(g("U62.L04.a12", "Llevo un año estudiando, sigo aprender verbos y voy entendiendo más.").correct).toBe(false);
  });

  test("the news programme and the column", () => {
    expect(g("U62.L05.a03", "A bike lane, starting next month").correct).toBe(true);
    expect(g("U62.L05.a06", "Según los comerciantes, porque el maíz y el gas cuestan más").correct).toBe(true);
    expect(g("U62.L05.a07", "Lo restauraron y la entrada es gratis").correct).toBe(true);
    expect(g("U62.L05.a10", "Según don Arturo, sus ventas dependen de los clientes que llegan en coche.").correct).toBe(true);
    expect(g("U62.L05.a10", "Los ciclistas quieren la ciclovía.").correct).toBe(false);
    expect(g("U62.L06.a06", "Irónico, porque dice que el tráfico sí funciona").correct).toBe(true);
    expect(g("U62.L06.a07", "No estoy de acuerdo, porque los negocios necesitan estacionamiento.").correct).toBe(true);
  });

  test("the comment on a news story: elements, length and no copying", () => {
    const text =
      "Según el noticiero «Hoy en la ciudad», la alcaldía va a construir una ciclovía en la avenida Juárez a partir del próximo mes. La reportera explicó que los comerciantes temen quedarse sin lugares para estacionar, mientras que varios ciclistas aseguran que circular por esa calle hoy es un riesgo. En mi opinión, la ciclovía es una buena idea. En primer lugar, cada vez más vecinos usan la bici para ir al trabajo, y el número de accidentes sigue creciendo, lo cual es inaceptable. Además, una ciudad en la que la gente puede moverse sin coche es una ciudad más sana y más barata para las familias. Es cierto que los dueños de las tiendas tienen miedo, y sus preocupaciones merecen respuesta: la alcaldía podría ofrecer zonas de carga y algunos cajones en las calles de al lado. Sin embargo, no creo que una ferretería dependa solo de los coches; muchas personas compran cosas pequeñas caminando. También pienso en los niños que van a la escuela en bici con sus papás. Por lo tanto, mi conclusión es clara: hay que construirla, pero escuchando a todos los vecinos y revisando los resultados después de unos meses. Si funciona, otras colonias van a pedir lo mismo.";
    expect(g("U62.L07.a04", text).correct).toBe(true);
    // a copied run of six words from the programme
    expect(g("U62.L07.a04", text.replace("varios ciclistas aseguran que circular por esa calle hoy es un riesgo", "un grupo de ciclistas señaló que la avenida es peligrosa")).correct).toBe(false);
    // no periphrasis
    expect(g("U62.L07.a04", text.replace("sigue creciendo", "crece").replace("van a pedir", "pedirán").replace("va a construir", "construirá")).correct).toBe(false);
    // too short
    expect(g("U62.L07.a04", text.split(" ").slice(0, 150).join(" ") + ".").correct).toBe(false);
  });

  test("the Unit 62 check", () => {
    expect(g("U62.L08.a02", "The bathrooms aren't finished").correct).toBe(true);
    expect(g("U62.L08.a06", "que")).toMatchObject({ correct: false, errorTag: "relativo-sin-preposicion" });
    expect(g("U62.L08.a11", "avanzar")).toMatchObject({ correct: false, errorTag: "seguir-infinitivo" });
    const summary =
      "El lunes volvieron a la escuela los estudiantes de Santa María. Según la directora Laura Méndez, en tres planteles no han acabado de arreglar los sanitarios, y eso tiene preocupados a los papás. La alcaldía dice que en quince días todo quedará listo. Por ahora, esos niños recibirán clases en el mercado. Los padres, que se quejan desde agosto, exigen saber cuándo terminarán.";
    expect(g("U62.L08.a15", summary).correct).toBe(true);
    expect(g("U62.L08.a15", summary.replace("en tres planteles no han acabado de arreglar los sanitarios", "tres escuelas siguen sin terminar las obras de los baños")).correct).toBe(false);
    expect(g("U62.L08.a15", summary.replace("Según la directora Laura Méndez, en", "En").replace("La alcaldía dice que", "Parece que")).correct).toBe(false);
  });
});

describe("grading in Unit 63", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("vosotros is understood and answered with ustedes", () => {
    expect(g("U63.L01.a02", "¿Ustedes vienen?").correct).toBe(true);
    expect(g("U63.L01.a04", "Los espero").correct).toBe(true);
    expect(g("U63.L01.a05", "¡Vengan!").correct).toBe(true);
    const rafa = "¡Hola, primos! ¿Cómo están? ¿Ya compraron los boletos? Los espero en el aeropuerto el viernes. Traigan ropa abrigadora, que aquí hace frío. ¡Tengo muchas ganas de verlos!";
    expect(g("U63.L01.a06", rafa).correct).toBe(true);
    expect(g("U63.L01.a06", rafa.replace("Los espero", "Os espero")).correct).toBe(false);
    expect(g("U63.L01.a09", "¡Qué padre, Rafa! Llegamos el viernes a las nueve. ¿Ustedes pueden ir por nosotros? Les llevamos dulces de Puebla.").correct).toBe(true);
    // CB2-11: a vosotros form in the learner's own reply is never marked wrong.
    expect(g("U63.L01.a09", "¡Qué padre, Rafa! Llegamos el viernes. ¿Vosotros podéis ir por nosotros? Les llevamos dulces.").correct).toBe(true);
    expect(g("U63.L01.a09", "¡Hola, Rafa! Llegamos el dieciséis a las nueve. ¿Ustedes van a estar en casa?").correct).toBe(true);
  });

  test("vos is understood and answered with tú", () => {
    expect(g("U63.L02.a02", "Tú tienes razón").correct).toBe(true);
    expect(g("U63.L02.a03", "¿De dónde eres?").correct).toBe(true);
    const vale = "¿Tú sabes a qué hora es la reunión del jueves? Yo tengo que salir temprano. Avísame cuando llegues a la oficina, así vemos el informe juntas. Va, ¡gracias!";
    expect(g("U63.L02.a06", vale).correct).toBe(true);
    expect(g("U63.L02.a06", vale.replace("¿Tú sabes", "¿Vos sabés")).correct).toBe(false);
    expect(g("U63.L02.a09", "¡Claro, Vale! Es a las doce. Te escribo cuando llegue y lo revisamos juntas.").correct).toBe(true);
    expect(g("U63.L02.a09", "¡Claro, Vale! Es a las doce. ¿Vos querés que lo revisemos?").correct).toBe(true);
  });

  test("accents and words from other countries, answered in Mexican Spanish", () => {
    expect(g("U63.L03.a09", "Porque en el norte de España la z se pronuncia como th. Es su acento, no un error.").correct).toBe(true);
    expect(g("U63.L03.a09", "Porque habla raro.").correct).toBe(false);
    expect(g("U63.L04.a02", "el celular").correct).toBe(true);
    expect(g("U63.L04.a06", "la alberca").correct).toBe(true);
    expect(g("U63.L04.a07", "el camión").correct).toBe(true);
    expect(g("U63.L04.a08", "Tomé el camión, pero dejé el celular en la casa. ¡Qué chido que tengan alberca!").correct).toBe(true);
    expect(g("U63.L04.a08", "Tomé el camión, pero dejé el celular en la casa. ¡Qué chido que tengáis alberca!").correct).toBe(false);
    expect(g("U63.L04.a09", "Tomé el camión y luego manejé el coche de mi hermana hasta la alberca. ¡Qué padre!").correct).toBe(true);
    expect(g("U63.L04.a12", "Mira, Rafa: aquí no se dice zumo sino jugo, al autobús le decimos camión y el billete es el boleto.").correct).toBe(true);
    expect(g("U63.L04.a12", "Mira, Rafa: aquí se dice jugo.").correct).toBe(false);
  });

  test("B2.3 course check", () => {
    expect(g("U63.L05.a02", "El 15 de marzo, y la primera semana es gratis.").correct).toBe(true);
    expect(g("U63.L05.a05", "Que exijan que terminen los elevadores antes de abrir la línea.").correct).toBe(true);
    expect(g("U63.L05.a05", "Que el tren es muy bonito.").correct).toBe(false);
    expect(g("U63.L05.a06", "abrirían la estación al día siguiente").correct).toBe(true);
    expect(g("U63.L05.a06", "abrirían la estación mañana")).toMatchObject({ correct: false, errorTag: "indirecto-referencia" });
    expect(g("U63.L05.a07", "nos recargábamos en las puertas")).toMatchObject({ correct: false, errorTag: "peticion-indicativo" });
    expect(g("U63.L05.a09", "abre")).toMatchObject({ correct: false, errorTag: "se-espera-indicativo" });
    expect(g("U63.L05.a12", "en")).toMatchObject({ correct: false, errorTag: "preposicion-ingles" });
    expect(g("U63.L05.a13", "crecer")).toMatchObject({ correct: false, errorTag: "seguir-infinitivo" });
    expect(g("U63.L05.a14", "cuando abrían la línea 4")).toMatchObject({ correct: false, errorTag: "pregunta-indirecta-tilde" });
    const email =
      "Asunto: Horario nocturno de la Línea 4. Estimado ingeniero Vela: Le escribo como usuario frecuente del Tren Ligero y vecino de la central de autobuses. Me da mucho gusto que la Línea 4 abra el 15 de marzo, lo cual va a ayudar a miles de personas que hoy pasan más de una hora en el tráfico de la avenida Juárez. Sin embargo, la nota de prensa no menciona el horario de servicio, y muchos de mis vecinos trabajan en turnos de noche en fábricas y hospitales. Si el último tren sale a las diez, como en otras líneas, ellos van a seguir dependiendo de taxis caros o de camiones que pasan muy poco. Por eso, le agradecería que la empresa considerara un horario extendido hasta la medianoche, por lo menos de lunes a viernes. También sería posible hacer una prueba durante los primeros dos meses para medir la demanda real. Le pido que nos informe de su decisión en un plazo de quince días hábiles, para que los vecinos podamos organizarnos con tiempo. Agradezco de antemano su atención y quedo atento a su respuesta. Atentamente, Daniel Ortiz.";
    expect(g("U63.L05.a15", email).correct).toBe(true);
    expect(g("U63.L05.a15", email.replace("Estimado ingeniero Vela:", "Estimado ingeniero Vela,")).correct).toBe(false);
    expect(g("U63.L05.a15", email.replace("le agradecería que la empresa considerara", "¿puedes considerar")).correct).toBe(false);
    expect(g("U63.L05.a15", email.replace("en un plazo de quince días hábiles", "pronto")).correct).toBe(false);
    expect(g("U63.L05.a15", email.replace("Por eso,", "¡¡Es una vergüenza!! Por eso,")).correct).toBe(false);
    expect(g("U63.L05.a15", "Estimado ingeniero Vela: Le escribo para pedir un horario más largo. Le agradecería una respuesta en un plazo de diez días. Atentamente, Daniel.").correct).toBe(false);
  });
});

describe("grading in Unit 64", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const myText = "Hoy en día se habla mucho de las rentas por noche en el centro. En mi opinión, el ayuntamiento debe regularlas, pero no creo que sea buena idea prohibirlas. En primer lugar, cuando una casa se renta solo a turistas, el barrio pierde vecinos, y con ellos cierran los negocios de siempre, como la tortillería o la papelería de la esquina. Muchas familias tienen que mudarse lejos, donde pasan horas en el camión para llegar al trabajo. Además, las rentas suben para todos, porque los dueños comparan cualquier precio con lo que ganarían con los turistas. Es cierto que el turismo trae empleo y que muchas casas viejas se han arreglado gracias a él. Doña Carmen, por ejemplo, contrató a gente del barrio y compra en los negocios de aquí. Por eso, me parece importante distinguir entre una familia que renta un cuarto y una empresa que compra edificios completos. Por otro lado, propongo un registro obligatorio para que paguen impuestos todos los que rentan y para que cumplan las reglas de seguridad. El dinero de esos impuestos debería usarse para arreglar vivienda en el centro, siempre y cuando se rente a familias a un precio justo. Si se aplicaran estas medidas, los turistas seguirían llegando y los vecinos podrían quedarse. Sin embargo, nada de esto va a funcionar hasta que participen los vecinos en las decisiones, porque son ellos quienes conocen el barrio. Además, cualquier regla debería revisarse cada año, ya que el turismo cambia muy rápido y lo que hoy funciona mañana puede quedarse corto. En conclusión, el centro necesita visitantes, pero sobre todo necesita gente que viva en él todo el año.";
  const homeText = "Hoy en día muchas empresas se preguntan si deben pedir que sus empleados vuelvan a la oficina todos los días. En mi opinión, no es necesario, si bien el equipo debe verse en persona con frecuencia. Lo digo por experiencia, porque desde hace dos años trabajo en casa tres días a la semana y el resto en la oficina. En primer lugar, trabajar desde casa ahorra tiempo y dinero. Una persona que vive lejos puede perder dos horas al día en el tráfico, y ese tiempo lo podría usar para descansar o para estar con su familia. Además, muchas tareas se hacen mejor en silencio, sin interrupciones. Es cierto que en la oficina se aprende mucho de los compañeros, sobre todo al principio, y también es verdad que algunas personas se sienten solas en casa. Por eso, propongo un modelo mixto: dos o tres días en la oficina y el resto en casa, para que se conozcan los equipos sin que se pierdan las ventajas del trabajo a distancia. Por otro lado, la empresa debería ayudar a quien trabaja desde casa con una buena silla o con el internet, ya que no todos tienen un espacio cómodo. También es importante que haya reglas claras sobre los horarios, para que nadie tenga que contestar mensajes a medianoche. No creo que mejore nada obligar a todos a volver cada día; al contrario, es posible que los mejores empleados busquen otro trabajo. Si me pidieran ir todos los días, yo lo pensaría dos veces antes de quedarme. En conclusión, la oficina no debería ser una obligación diaria, sino un lugar de encuentro que tenga sentido para el trabajo de cada equipo.";
  const complaint = "Asunto: Vuelo 512 cancelado, reservación SAZ-2087. Estimados señores: Les escribo en relación con la cancelación de mi vuelo 512 de Guadalajara a Tijuana del viernes 20. Recibí su correo con la oferta de un vale por $1,500, pero me temo que no me resuelve el problema. Viajo a la boda de mi hermana el sábado 21 y ya pagué dos noches de hotel en Tijuana que no puedo cancelar. Entiendo que las cancelaciones por motivos operativos a veces son inevitables. Sin embargo, les propongo lo siguiente: que me cambien sin costo a otro vuelo que llegue antes del sábado al mediodía, siempre y cuando sea con su aerolínea o con una aerolínea asociada, y que me reembolsen la primera noche de hotel. Si no fuera posible, les agradecería que me devolvieran el importe completo del boleto. Les pido una respuesta en un plazo de dos días hábiles, ya que la boda es muy pronto. Quedo atento a su respuesta. Atentamente, Daniel Ortiz.";

  test("two positions on the same issue", () => {
    expect(g("U64.L01.a03", "Un registro, un límite de 90 noches y un impuesto.").correct).toBe(true);
    expect(g("U64.L01.a03", "Un registro y un impuesto.").correct).toBe(false);
    expect(g("U64.L01.a05", "Las dos quieren un registro obligatorio.").correct).toBe(true);
    expect(g("U64.L01.a06", "Carmen").correct).toBe(true);
    expect(g("U64.L01.a07", "Carmen").correct).toBe(false);
    expect(g("U64.L01.a09", "La columnista pide que se limiten las rentas por noche para proteger a los vecinos. Doña Carmen, en cambio, solo acepta un registro porque el límite cerraría su hostal.").correct).toBe(true);
    expect(g("U64.L01.a09", "La columnista pide que se limiten las rentas por noche para proteger a los vecinos y tiene toda la razón en lo que dice.").correct).toBe(false);
  });

  test("the argumentative text follows rubric A", () => {
    const mine = myText.replace("Doña Carmen, por ejemplo, contrató", "Una vecina mía, por ejemplo, contrató");
    expect(g("U64.L02.a06", mine).correct).toBe(true);
    // Without the concession, or with the conditional after si, or too short, it doesn't count.
    expect(g("U64.L02.a06", mine.replace("Es cierto que el turismo", "El turismo")).correct).toBe(false);
    expect(g("U64.L02.a06", mine.replace("Si se aplicaran", "Si se aplicarían")).correct).toBe(false);
    expect(g("U64.L02.a06", mine.replace("para que paguen impuestos", "para que pagan impuestos")).correct).toBe(false);
    expect(g("U64.L02.a06", mine.split(". ").slice(0, 8).join(". ")).correct).toBe(false);
    // Six words in a row copied from the column don't count.
    expect(g("U64.L02.a06", mine.replace("En conclusión,", "Las familias que rentan tienen que irse a colonias lejanas. En conclusión,")).correct).toBe(false);
  });

  test("negotiation turns", () => {
    expect(g("U64.L03.a03", "Buenas tardes. Quisiera rentar su salón el sábado 14 para setenta personas, de cinco a once. ¿Qué precio tiene?").correct).toBe(true);
    expect(g("U64.L03.a03", "Hola, ¿tienes el salón libre el sábado para setenta personas? ¿Cuánto cuesta?").correct).toBe(false);
    expect(g("U64.L03.a04", "Me temo que es mucho para nosotros. Le ofrezco nueve mil si incluye las sillas y las mesas.").correct).toBe(true);
    expect(g("U64.L03.a04", "Doce mil está bien.").correct).toBe(false);
    expect(g("U64.L03.a05", "De acuerdo con los diez mil. ¿Podríamos pagar la mitad ahora y la mitad el día del evento?").correct).toBe(true);
    expect(g("U64.L03.a05", "No, no le doy nada hoy.").correct).toBe(false);
    expect(g("U64.L03.a06", "Lo entiendo. Si le pago el depósito hoy, ¿podría guardarme la fecha al mismo precio?").correct).toBe(true);
    expect(g("U64.L03.a07", "Perfecto, entonces quedamos en que es el sábado por diez mil. ¿Me manda la confirmación por correo?").correct).toBe(true);
    expect(g("U64.L03.a07", "Gracias, adiós.").correct).toBe(false);
  });

  test("B2 level check: reading, writing and interaction", () => {
    expect(g("U64.L04.a02", "No está en contra; propone adaptar la ciudad.").correct).toBe(true);
    expect(g("U64.L04.a05", "No, solo en el área de picnic y con reservación.").correct).toBe(true);
    expect(g("U64.L04.a05", "Sí, puede.").correct).toBe(false);
    expect(g("U64.L04.a06", "Necesita permiso con cinco días hábiles de anticipación.").correct).toBe(true);
    expect(g("U64.L04.a07", "te conectas")).toMatchObject({ correct: false, errorTag: "para-que-indicativo" });
    expect(g("U64.L04.a08", "viviría")).toMatchObject({ correct: false, errorTag: "si-condicional" });
    expect(g("U64.L04.a09", "llegará")).toMatchObject({ correct: false, errorTag: "cuando-futuro" });
    expect(g("U64.L04.a10", "salió")).toMatchObject({ correct: false, errorTag: "pluscuam-por-preterito" });
    const home = homeText.replace("ahorra tiempo y dinero", "nos ahorra tiempo y bastante dinero");
    expect(g("U64.L04.a11", home).correct).toBe(true);
    expect(g("U64.L04.a11", home.replace("No creo que mejore", "No creo que mejora")).correct).toBe(false);
    const email = complaint.replace("Daniel Ortiz", "Kim Lee").replace("dos días hábiles", "tres días hábiles");
    expect(g("U64.L04.a12", email).correct).toBe(true);
    expect(g("U64.L04.a12", email.replace("Estimados señores:", "Estimados señores,")).correct).toBe(false);
    expect(g("U64.L04.a12", email.replace("les agradecería que me devolvieran", "¿me puedes devolver")).correct).toBe(false);
    expect(g("U64.L04.a12", email.replace("Les pido una respuesta en un plazo de tres días hábiles, ya que", "¡¡Respondan ya!! Porque")).correct).toBe(false);
    expect(g("U64.L04.a13", "Gracias, pero el domingo no me sirve. ¿Podría ponerme en un vuelo el sábado, siempre que llegue antes de las doce?").correct).toBe(true);
    expect(g("U64.L04.a13", "Oye, eso no me sirve, ¿puedes cambiarme al sábado si hay lugar?").correct).toBe(false);
    expect(g("U64.L04.a14", "De acuerdo, acepto el sábado. ¿El reembolso del hotel a quién se lo pido?").correct).toBe(true);
    expect(g("U64.L04.a15", "Muy bien. Entonces quedamos en que viajo el sábado temprano. ¿Me lo confirma por correo?").correct).toBe(true);
  });
});

describe("grading in Unit 65", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("near-synonyms: intention, strength and register", () => {
    expect(g("U65.L01.a04", "contemplar").correct).toBe(true);
    expect(g("U65.L01.a04", "mirar")).toMatchObject({ correct: false, errorTag: "matiz-intensidad" });
    expect(g("U65.L01.a06", "insinua").correct).toBe(true);
    expect(g("U65.L01.a06", "afirma")).toMatchObject({ correct: false, errorTag: "matiz-intensidad" });
    expect(g("U65.L01.a08", "ruego")).toMatchObject({ correct: false, errorTag: "matiz-intensidad" });
    expect(g("U65.L01.a11", "Viste").correct).toBe(true);
    expect(g("U65.L01.a11", "Contemplaste")).toMatchObject({ correct: false, errorTag: "matiz-registro" });
    expect(g("U65.L01.a12", "Sostener es defender una opinión con firmeza; insinuar es sugerir algo sin decirlo directamente.").correct).toBe(true);
    expect(g("U65.L01.a12", "Sostener e insinuar son dos verbos que se usan mucho en los periódicos.").correct).toBe(false);
    expect(g("U65.L01.a13", "En mi calle observé que la panadería cierra temprano. Me fijé en que los perros esperan al panadero. Por las tardes contemplo los árboles del parque.").correct).toBe(true);
    // Plain ver or decir, or only one precise verb, doesn't count.
    expect(g("U65.L01.a13", "En mi calle observé que la panadería cierra temprano. Vi que los perros esperan al panadero. Por las tardes observo los árboles del parque.").correct).toBe(false);
    expect(g("U65.L01.a13", "En mi calle observé que la panadería cierra temprano. Los perros esperan al panadero todos los días. Por las tardes observo los árboles del parque.").correct).toBe(false);
  });

  test("collocations, and the English calques", () => {
    expect(g("U65.L02.a05", "tomó").correct).toBe(true);
    expect(g("U65.L02.a05", "hizo")).toMatchObject({ correct: false, errorTag: "colocacion-calco" });
    expect(g("U65.L02.a06", "tomó")).toMatchObject({ correct: false, errorTag: "colocacion-verbo" });
    expect(g("U65.L02.a11", "serio")).toMatchObject({ correct: false, errorTag: "colocacion-calco" });
    expect(g("U65.L02.a12", "Cometí un error en el informe.").correct).toBe(true);
    expect(g("U65.L02.a12", "Hice un error en el informe.")).toMatchObject({ correct: false, errorTag: "colocacion-calco" });
    const story =
      "Hace tres años tomé la decisión de estudiar enfermería. Mi familia puso en duda mi plan porque ya trabajaba en un banco. Al final llevé a cabo el cambio y mi vida dio un giro completo: ahora trabajo en un hospital.";
    expect(g("U65.L02.a14", story).correct).toBe(true);
    expect(g("U65.L02.a14", story.replace("tomé la decisión", "hice la decisión")).correct).toBe(false);
    expect(g("U65.L02.a14", "Hace tres años tomé la decisión de estudiar enfermería. Mi familia no estaba de acuerdo porque ya trabajaba en un banco. Al final cambié de trabajo y ahora estoy en un hospital y me gusta.").correct).toBe(false);
  });

  test("connotation: same facts, different judgement", () => {
    expect(g("U65.L03.a05", "Le gusta mucho, lo recomienda.").correct).toBe(true);
    expect(g("U65.L03.a05", "No le gusta.").correct).toBe(false);
    expect(g("U65.L03.a06", "No le gusta, lo critica.").correct).toBe(true);
    expect(g("U65.L03.a07", "Cuesta 90 pesos.").correct).toBe(true);
    expect(g("U65.L03.a08", "La primera dice firme y la segunda terca.").correct).toBe(true);
    expect(g("U65.L03.a08", "La primera dice firme.").correct).toBe(false);
    expect(g("U65.L03.a09", "La primera, porque no exagera.").correct).toBe(true);
    expect(g("U65.L03.a12", "Es un lugar tradicional y acogedor. El menú del día cuesta noventa pesos y es económico.").correct).toBe(true);
    expect(g("U65.L03.a12", "Es un lugar tradicional y acogedor. El menú del día es barato pero rico.").correct).toBe(false);
  });

  test("rewriting with precise words keeps the facts", () => {
    expect(g("U65.L04.a02", "Pusimos en marcha un plan para resolver el problema.").correct).toBe(true);
    expect(g("U65.L04.a02", "Hicimos un plan para resolver el problema.").correct).toBe(false);
    expect(g("U65.L04.a04", "Ella señaló que el informe tenía errores.").correct).toBe(true);
    expect(g("U65.L04.a04", "Ella dijo que el informe tenía errores.").correct).toBe(false);
    expect(g("U65.L04.a05", "Surgió un problema grave con el proveedor.").correct).toBe(true);
    expect(g("U65.L04.a05", "Tuvimos un problema grande con el proveedor.").correct).toBe(false);
    const email =
      "Licenciada Ortega: le escribo para informarle sobre el proyecto de la ciclovía. El viernes 15 surgió un problema serio con el proveedor de las señales, que cometió un error al calcular el tamaño, así que necesitamos tomar una decisión pronto. Le propongo poner en marcha un plan nuevo y llevar a cabo la instalación en dos etapas, primero en la avenida y después en las calles laterales. En la junta, los vecinos se quejaron del retraso, por lo que conviene explicarles el calendario con claridad. Además, debemos revisar el presupuesto, ya que las señales nuevas cuestan 20 000 pesos más. Se lo comento para que esté al tanto antes de la reunión del lunes. Saludos cordiales, Iván.";
    expect(g("U65.L04.a06", email).correct).toBe(true);
    expect(g("U65.L04.a06", email.replace("20 000 pesos", "más dinero")).correct).toBe(false);
    expect(g("U65.L04.a06", email.replace("tomar una decisión", "hacer una decisión")).correct).toBe(false);
    expect(g("U65.L04.a06", email.replace("Se lo comento para que esté", "Te lo comento para que estés")).correct).toBe(false);
  });

  test("Unit 65 check", () => {
    expect(g("U65.L05.a02", "observó").correct).toBe(true);
    expect(g("U65.L05.a02", "vio")).toMatchObject({ correct: false, errorTag: "matiz-intensidad" });
    expect(g("U65.L05.a04", "reclamaron").correct).toBe(true);
    expect(g("U65.L05.a10", "Sí, dice que fue un éxito rotundo.").correct).toBe(true);
    expect(g("U65.L05.a11", "Los críticos dicen anticuada y ella dice clásica.").correct).toBe(true);
    const notice =
      "Estimados vecinos: el comité puso en marcha un plan contra la falta de agua. Les pedimos asistir a una junta el sábado 9 a las 10 en el salón, donde vamos a tomar una decisión sobre la cisterna nueva. Quien quiera plantear una propuesta será bienvenido.";
    expect(g("U65.L05.a12", notice).correct).toBe(true);
    expect(g("U65.L05.a12", notice.replace("en el salón", "en el parque")).correct).toBe(false);
    expect(g("U65.L05.a12", notice.replace("plantear una propuesta", "decir una cosa")).correct).toBe(false);
  });
});

describe("grading in Unit 66", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("aunque: a fact you tell, or something that doesn't count", () => {
    expect(g("U66.L01.a04", "hace").correct).toBe(true);
    expect(g("U66.L01.a04", "haga")).toMatchObject({ correct: false, errorTag: "aunque-modo-sentido" });
    expect(g("U66.L01.a05", "lloverá")).toMatchObject({ correct: false, errorTag: "aunque-futuro" });
    expect(g("U66.L01.a07", "fuese").correct).toBe(true);
    expect(g("U66.L01.a08", "insistes")).toMatchObject({ correct: false, errorTag: "por-mas-que-indicativo" });
    expect(g("U66.L01.a12", "Con es, el precio es un dato que conozco. Con sea, no sé el precio o no me importa.").correct).toBe(true);
    expect(g("U66.L01.a12", "With es, it's a fact I know and tell you. With sea, I don't know it or it doesn't matter.").correct).toBe(true);
    expect(g("U66.L01.a12", "Las dos oraciones son iguales, solo cambia el verbo.").correct).toBe(false);
    const reply = "Aunque los boletos sean caros, vale la pena. Aunque llueva, el auditorio tiene techo. Por más que estés cansado, te vas a relajar.";
    expect(g("U66.L01.a13", reply).correct).toBe(true);
    expect(g("U66.L01.a13", reply.replace("Aunque llueva", "Aunque lloverá")).correct).toBe(false);
    expect(g("U66.L01.a13", "Aunque los boletos son caros, vale la pena. Aunque llueve, el auditorio tiene techo. Por más que estás cansado, te vas a relajar.").correct).toBe(false);
  });

  test("reporting or asking, sensing or regretting", () => {
    expect(g("U66.L02.a04", "vengas").correct).toBe(true);
    expect(g("U66.L02.a04", "vienes")).toMatchObject({ correct: false, errorTag: "decir-pedir-indicativo" });
    expect(g("U66.L02.a05", "viene").correct).toBe(true);
    expect(g("U66.L02.a06", "revisábamos")).toMatchObject({ correct: false, errorTag: "decir-pedir-indicativo" });
    expect(g("U66.L02.a08", "puedes")).toMatchObject({ correct: false, errorTag: "sentir-modo" });
    expect(g("U66.L02.a09", "esté")).toMatchObject({ correct: false, errorTag: "sentir-modo" });
    expect(g("U66.L02.a12", "Mi jefe dice que la junta es a las diez. Mi jefe dice que llegue temprano.").correct).toBe(true);
    expect(g("U66.L02.a12", "Siento que algo no está bien. Siento mucho que estés triste.").correct).toBe(true);
    expect(g("U66.L02.a12", "Mi jefe dice que hay café en la oficina. Mi jefe dice que es tarde.").correct).toBe(false);
    const hana =
      "Hana, la doctora dijo que el nuevo sistema empieza el lunes y que la farmacia va a cerrar a las ocho. Además pidió que llegáramos quince minutos antes y que actualizáramos los datos antes del viernes.";
    expect(g("U66.L02.a13", hana).correct).toBe(true);
    expect(g("U66.L02.a13", hana.replace("que llegáramos", "que llegamos").replace("que actualizáramos", "que actualizamos")).correct).toBe(false);
    expect(g("U66.L02.a13", hana.replace(" antes del viernes", "")).correct).toBe(false);
    expect(g("U66.L02.a13", hana.replace("y que actualizáramos los datos", "y dijo que hay que actualizar los datos")).correct).toBe(false);
  });

  test("no es que… sino que, el hecho de que", () => {
    expect(g("U66.L03.a02", "quiero")).toMatchObject({ correct: false, errorTag: "no-es-que-indicativo" });
    // El hecho de que + indicative is accepted with a note (CC1-16).
    expect(g("U66.L03.a04", "hay")).toMatchObject({ correct: true });
    expect(g("U66.L03.a04", "hay").feedback).toMatch(/Accepted/);
    expect(g("U66.L03.a06", "están")).toMatchObject({ correct: false, errorTag: "no-significa-que-indicativo" });
    expect(g("U66.L03.a08", "pero")).toMatchObject({ correct: false, errorTag: "sino-pero" });
    const three =
      "No es que esté enojada contigo, sino que perdí mi celular. No es que no me caiga bien la gente, sino que tenía que cuidar a mi hijo. No es que yo me haya aburrido, sino que me lastimé la rodilla.";
    expect(g("U66.L03.a10", three).correct).toBe(true);
    expect(g("U66.L03.a10", three.replace("No es que esté enojada", "No es que estoy enojada")).correct).toBe(false);
    expect(g("U66.L03.a10", three.replace("sino que tenía", "pero tenía")).correct).toBe(false);
    const party =
      "¡Hola, Memo! Perdón por no llegar a tu fiesta. No es que no quisiera ir, sino que se me descompuso el coche en la carretera y no había señal. ¿Nos vemos el viernes y me cuentas?";
    expect(g("U66.L03.a11", party).correct).toBe(true);
    expect(g("U66.L03.a11", party.replace("Perdón por no llegar a tu fiesta. ", "")).correct).toBe(false);
  });

  test("reading the mood in a column", () => {
    expect(g("U66.L04.a04", "Que la tarea sea corta y clara.").correct).toBe(true);
    expect(g("U66.L04.a05", "Que los niños necesitan practicar.").correct).toBe(true);
    expect(g("U66.L04.a06", "Que las tareas sean inútiles; el problema es que no se explican.").correct).toBe(true);
    expect(g("U66.L04.a06", "Que las tareas sean inútiles.").correct).toBe(false);
    expect(g("U66.L04.a08", "Que no duren más de media hora y que abran la biblioteca.").correct).toBe(true);
    expect(g("U66.L04.a08", "Que no duren más de media hora.").correct).toBe(false);
    expect(g("U66.L04.a09", "No es que la autora quiera eliminar las tareas, sino que pide que sean cortas y claras. Quiere que los niños puedan hacerlas solos.").correct).toBe(true);
    expect(g("U66.L04.a09", "No es que la autora quiere eliminar las tareas, sino que pide que sean cortas y claras. Quiere que los niños puedan hacerlas solos.").correct).toBe(false);
  });

  test("Unit 66 check", () => {
    expect(g("U66.L05.a02", "habrá")).toMatchObject({ correct: false, errorTag: "aunque-futuro" });
    expect(g("U66.L05.a03", "cierra").correct).toBe(true);
    expect(g("U66.L05.a06", "hayas enterado").correct).toBe(true);
    expect(g("U66.L05.a10", "trajeran").correct).toBe(true);
    expect(g("U66.L05.a10", "traían")).toMatchObject({ correct: false, errorTag: "decir-pedir-indicativo" });
    expect(g("U66.L05.a11", "tenía").correct).toBe(true);
    expect(g("U66.L05.a12", "Que estén en contra del progreso; el problema es que nadie les preguntó.").correct).toBe(true);
    expect(g("U66.L05.a13", "Que el estacionamiento es necesario, y pide una junta.").correct).toBe(true);
    const reply = "Tía, no es que no me importe la familia, sino que me toca guardia en el hospital. Aunque me duela, no puedo faltar. ¿Paso el lunes a verlos?";
    expect(g("U66.L05.a14", reply).correct).toBe(true);
    expect(g("U66.L05.a14", reply.replace("Aunque me duela, no", "No")).correct).toBe(false);
    expect(g("U66.L05.a14", reply.replace("no me importe la familia", "no quiero ir")).correct).toBe(false);
  });
});

describe("grading in Unit 67", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("tense agreement from a past reference point", () => {
    expect(g("U67.L01.a04", "vendría").correct).toBe(true);
    expect(g("U67.L01.a04", "vendrá")).toMatchObject({ correct: false, errorTag: "correlacion-futuro" });
    // Temía que llegue is accepted with a note (CC1-16).
    expect(g("U67.L01.a05", "llegue")).toMatchObject({ correct: true, errorTag: "correlacion-presente-subj" });
    expect(g("U67.L01.a06", "se fue")).toMatchObject({ correct: false, errorTag: "pluscuamperfecto-omitido" });
    expect(g("U67.L01.a07", "hubiera guardado").correct).toBe(true);
    expect(g("U67.L01.a09", "será")).toMatchObject({ correct: false, errorTag: "correlacion-futuro" });
    const past =
      "Ayer llegué a la oficina y vi que Hana ya se había ido. En su escritorio había una nota: decía que volvería a las diez y que no me preocupara. Yo temía que la junta empezara sin ella.";
    expect(g("U67.L01.a12", past).correct).toBe(true);
    expect(g("U67.L01.a12", past.replace("se había ido", "se fue")).correct).toBe(false);
    expect(g("U67.L01.a12", past.replace("decía que volvería", "dijo que volverá")).correct).toBe(false);
    const waited =
      "Hace un año esperaba que me dieran el trabajo en la editorial. Ya había pasado tres entrevistas y la jefa me había dicho que me llamaría el lunes. Ese lunes no sonó el teléfono en todo el día. El martes me escribió un correo: me explicó que habían elegido a otra persona con más experiencia. Me dolió mucho, pero pensé que iba a encontrar algo mejor, y así fue: a los dos meses empecé en una revista.";
    expect(g("U67.L01.a13", waited).correct).toBe(true);
    expect(g("U67.L01.a13", waited.replace("me había dicho que me llamaría", "me dijo que me llamará")).correct).toBe(false);
    expect(g("U67.L01.a13", waited.replace("esperaba que me dieran", "quería")).correct).toBe(false);
  });

  test("telling a story with reporting verbs", () => {
    expect(g("U67.L02.a04", "Que el primer año sería difícil y que leyera tres libros.").correct).toBe(true);
    expect(g("U67.L02.a05", "Si podía cambiar el tema; le contestó que lo pensaría.").correct).toBe(true);
    expect(g("U67.L02.a07", "Por su abuela, que trabajó en una fábrica.").correct).toBe(true);
    expect(g("U67.L02.a08", "me desvelaba")).toMatchObject({ correct: false, errorTag: "cita-modo" });
    const story =
      "Lucía se quejó con don Ernesto de que el boiler no prendía desde el martes. Él le aseguró que el plomero iría al día siguiente. Ella le preguntó a qué hora llegaría, y él le contestó que como a las diez y le pidió que le dejara la llave a la vecina. Lucía le recordó que era la tercera vez ese mes, y él reconoció que tenía razón y prometió comprar uno nuevo.";
    expect(g("U67.L02.a10", story).correct).toBe(true);
    expect(g("U67.L02.a10", story.replace("le pidió que le dejara", "le dijo que dejara").replace("Él le aseguró", "Él le dijo").replace("le contestó", "le dijo")).correct).toBe(false);
    expect(g("U67.L02.a10", story.replace("iría al día siguiente", "irá mañana").replace("Él le aseguró que", "Él le aseguró que")).correct).toBe(false);
    expect(g("U67.L02.a10", story.replace(" a la vecina", "")).correct).toBe(false);
  });

  test("the long story follows rubric E, up to 6,000 characters", () => {
    const para =
      "Aquel verano yo vivía con mis abuelos en un pueblo de Michoacán. Mis papás se habían ido a trabajar a Tijuana y yo me había quedado para terminar la secundaria. Mi abuelo tenía una huerta de aguacates y todas las mañanas me despertaba antes de que saliera el sol. Un día llegó una carta de mi mamá. En ella me explicó que ya habían encontrado un departamento y que en diciembre iríamos todos juntos a vivir allá. Mi abuela me pidió que no le dijera nada a mi abuelo todavía, porque temía que se pusiera triste. Yo le prometí que guardaría el secreto, aunque me costó mucho trabajo. ";
    const story = (para.repeat(5) + "Hoy, veinte años después, sigo pensando en aquella huerta.").trim();
    expect(story.length).toBeGreaterThan(2500);
    expect(g("U67.L03.a03", story).correct).toBe(true);
    expect(g("U67.L03.a03", para.trim()).correct).toBe(false);
    expect(() => g("U67.L03.a03", "a ".repeat(2900))).not.toThrow();
    expect(() => g("U67.L03.a03", "a".repeat(6001))).toThrow();
    // Other long answers keep the 3,000 limit.
    expect(() => g("U67.L02.a11", "a".repeat(3001))).toThrow();
  });

  test("Unit 67 check", () => {
    const past =
      "Anoche se fue la luz en toda la colonia. Mi vecina tocó la puerta: dijo que el transformador había explotado y que la luz no regresaría hasta el día siguiente. Le pedí que me prestara una vela. Temía que la comida del refri se echara a perder.";
    expect(g("U67.L04.a02", past).correct).toBe(true);
    expect(g("U67.L04.a02", past.replace("no regresaría", "no regresará")).correct).toBe(false);
    expect(g("U67.L04.a03", "salió")).toMatchObject({ correct: false, errorTag: "pluscuamperfecto-omitido" });
    expect(g("U67.L04.a04", "llamará")).toMatchObject({ correct: false, errorTag: "correlacion-futuro" });
    expect(g("U67.L04.a05", "crezca")).toMatchObject({ correct: true, errorTag: "correlacion-presente-subj" });
    expect(g("U67.L04.a12", "llegábamos")).toMatchObject({ correct: false, errorTag: "cita-modo" });
    const interview =
      "La licenciada le preguntó a Daniel por qué había dejado su trabajo. Él le explicó que la empresa había cerrado la oficina de Guadalajara. Ella le advirtió que tendría que viajar dos semanas al mes. Daniel le aseguró que no había problema, porque ya conocía a clientes en Monterrey. Ella prometió que lo llamarían el viernes.";
    expect(g("U67.L04.a13", interview).correct).toBe(true);
    expect(g("U67.L04.a13", interview.replace("lo llamarían", "lo llamarán")).correct).toBe(false);
    expect(g("U67.L04.a13", interview.replace(" el viernes", "")).correct).toBe(false);
  });
});

describe("grading in Unit 68", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("reformulators by function", () => {
    expect(g("U68.L01.a05", "mejor dicho").correct).toBe(true);
    expect(g("U68.L01.a05", "es decir")).toMatchObject({ correct: false, errorTag: "reformulador-funcion" });
    // O sea in a formal text is pointed out, never marked wrong.
    expect(g("U68.L01.a07", "o sea")).toMatchObject({ correct: true, errorTag: "o-sea-muletilla" });
    expect(g("U68.L01.a09", "Van a cortar el agua a ratos, o sea, algunos días no va a haber agua.").correct).toBe(true);
    expect(g("U68.L01.a09", "Van a cortar el agua toda la semana.").correct).toBe(false);
    expect(g("U68.L01.a10", "Movieron la junta, es decir, todavía no sabemos cuándo va a ser.").correct).toBe(true);
    expect(g("U68.L01.a11", "Tienes que llevar tu INE, o sea, una identificación que no esté vencida.").correct).toBe(true);
    const rule =
      "Doña Chayo, el artículo dice que no podemos usar el patio para nuestras fiestas sin permiso, es decir, hay que pedírselo al administrador. En pocas palabras, sí se puede, pero avisando antes.";
    expect(g("U68.L01.a12", rule).correct).toBe(true);
    expect(g("U68.L01.a12", rule.replace(" En pocas palabras, sí se puede, pero avisando antes.", "")).correct).toBe(false);
  });

  test("nominal style, and back", () => {
    expect(g("U68.L02.a02", "el aumento").correct).toBe(true);
    expect(g("U68.L02.a02", "el aumentación")).toMatchObject({ correct: false, errorTag: "nominal-sufijo" });
    expect(g("U68.L02.a05", "la decidición")).toMatchObject({ correct: false, errorTag: "nominal-sufijo" });
    expect(g("U68.L02.a08", "El aumento de los precios redujo el consumo.").correct).toBe(true);
    expect(g("U68.L02.a08", "Como subieron los precios, el consumo bajó.").correct).toBe(false);
    expect(g("U68.L02.a09", "Con la llegada del nuevo director, todo cambió.").correct).toBe(true);
    expect(g("U68.L02.a09", "Cuando llegó el nuevo director, todo cambió.").correct).toBe(false);
    expect(g("U68.L02.a10", "El gobierno anunció la apertura de una nueva línea del tren.").correct).toBe(true);
    expect(g("U68.L02.a11", "Cerraron la escuela porque no hay agua y las familias están preocupadas.").correct).toBe(true);
    expect(g("U68.L02.a11", "El cierre de la escuela por la falta de agua preocupa a las familias.").correct).toBe(false);
    expect(g("U68.L02.a12", "Subió el precio de la tortilla en Jalisco.").correct).toBe(true);
    expect(g("U68.L02.a13", "Cierre del mercado por remodelación. Llegada de un nuevo médico al centro de salud. Aumento de las rentas en la calle Morelos.").correct).toBe(true);
    expect(g("U68.L02.a13", "Cerraron el mercado. Llegó un médico nuevo. Subieron las rentas.").correct).toBe(false);
  });

  test("a summary without copying or opinion", () => {
    expect(g("U68.L03.a03", "Creció la afluencia un 40 % y las ventas un 18 %.").correct).toBe(true);
    expect(g("U68.L03.a03", "Creció la afluencia un 40 %.").correct).toBe(false);
    expect(g("U68.L03.a04", "El aumento de las rentas, porque amenaza a los negocios pequeños.").correct).toBe(true);
    const summary =
      "Según la urbanista Ana Lucía Pérez, la peatonalización de la calle Juárez benefició al comercio, aunque tuvo costos. Un estudio universitario encontró que, dos años después, la afluencia de personas subió 40 % y las ventas, 18 %. Es decir, quien camina compra en más negocios y vuelve. También bajó el ruido y abrieron cafés y librerías. Sin embargo, los negocios que vivían de los coches perdieron clientes, el reparto se volvió más difícil y el aumento de las rentas pone en riesgo a los comercios pequeños. Por eso, Pérez sostiene que una calle sin coches necesita un plan de movilidad con transporte público y medidas contra el alza de las rentas. Además, pide que se consulte a vecinos y comerciantes antes de cerrar otras calles.";
    expect(g("U68.L03.a05", summary).correct).toBe(true);
    expect(g("U68.L03.a05", summary.replace("Además, pide", "Yo creo que tiene razón. Además, pide")).correct).toBe(false);
    expect(g("U68.L03.a05", summary.replace("Es decir, quien camina compra en más negocios y vuelve.", "Quien camina se detiene en el puesto de elotes y vuelve.")).correct).toBe(false);
    expect(g("U68.L03.a05", summary.replace("Es decir, quien", "Quien")).correct).toBe(false);
  });

  test("Unit 68 check", () => {
    expect(g("U68.L04.a03", "la abrición")).toMatchObject({ correct: false, errorTag: "nominal-sufijo" });
    expect(g("U68.L04.a04", "el mejoramiento").correct).toBe(true);
    expect(g("U68.L04.a08", "es decir")).toMatchObject({ correct: false, errorTag: "reformulador-funcion" });
    expect(g("U68.L04.a11", "Dan verduras y quitan el calor.").correct).toBe(true);
    expect(g("U68.L04.a12", "Revisión de techos y descuentos en el agua.").correct).toBe(true);
    const summary =
      "Según la asociación de la colonia Moderna, doce edificios transformaron sus techos en huertos que hoy comparten ochenta familias. El proyecto nació por iniciativa de unas vecinas jubiladas. Cada huerto da unos veinte kilos de verdura mensuales y además baja la temperatura de los pisos de arriba. Es decir, ayuda a comer mejor y a vivir más fresco. Sin embargo, el costo del agua y el peso de la tierra preocupan, así que la asociación pide la revisión de los techos y un descuento en el recibo del agua.";
    expect(g("U68.L04.a13", summary).correct).toBe(true);
    expect(g("U68.L04.a13", summary.replace("Es decir, ayuda", "Me parece que ayuda")).correct).toBe(false);
  });
});

describe("grading in Unit 69", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("cleft sentences, with que accepted (CC1-16)", () => {
    expect(g("U69.L01.a02", "Fue Lucía quien propuso el cambio.").correct).toBe(true);
    expect(g("U69.L01.a02", "Fue Lucía que propuso el cambio.")).toMatchObject({ correct: true, errorTag: "hendida-relativo" });
    expect(g("U69.L01.a02", "Fue Lucía quien propone el cambio.")).toMatchObject({ correct: false, errorTag: "hendida-tiempo" });
    expect(g("U69.L01.a03", "Lo que necesitamos tiempo")).toMatchObject({ correct: false, errorTag: "lo-que-sin-ser" });
    expect(g("U69.L01.a04", "Fue en Puebla que nos conocimos.")).toMatchObject({ correct: true, errorTag: "hendida-relativo" });
    expect(g("U69.L01.a06", "No, fue Toño quien la rompió.").correct).toBe(true);
    expect(g("U69.L01.a06", "Toño la rompió.").correct).toBe(false);
    expect(g("U69.L01.a07", "No, lo que me molesta no es el ruido, sino la hora.").correct).toBe(true);
    expect(g("U69.L01.a08", "No, fue en un camión donde nos conocimos.").correct).toBe(true);
    expect(g("U69.L01.a09", "No, fue por el horario por lo que me fui.").correct).toBe(true);
    expect(g("U69.L01.a10", "Lo que más me gusta de mi ciudad son los mercados. Lo que más me cansa es el tráfico. Lo que más disfruto es cocinar los domingos.").correct).toBe(true);
    expect(g("U69.L01.a10", "Me gustan los mercados de mi ciudad. Me cansa mucho el tráfico de las mañanas. Disfruto cocinar los domingos.").correct).toBe(false);
    const reply = "Rafa, tranquilo: fue el viernes cuando se cayó el sistema, y fui yo quien mandó el reporte tarde. Hana lo terminó a tiempo. Ya le escribí al cliente.";
    expect(g("U69.L01.a11", reply).correct).toBe(true);
    expect(g("U69.L01.a11", "Rafa, yo mandé el reporte tarde porque se cayó el sistema el viernes. Hana lo terminó a tiempo.").correct).toBe(false);
  });

  test("word order and focus", () => {
    expect(g("U69.L02.a03", "Las llaves las dejé en la mesa.").correct).toBe(true);
    expect(g("U69.L02.a03", "Las llaves dejé en la mesa")).toMatchObject({ correct: false, errorTag: "anteposicion-sin-pronombre" });
    expect(g("U69.L02.a04", "Esta decisión la tomamos todos.").correct).toBe(true);
    expect(g("U69.L02.a05", "A mi hermano no le dije nada.").correct).toBe(true);
    expect(g("U69.L02.a06", "No, me lo dijo la directora.").correct).toBe(true);
    expect(g("U69.L02.a06", "No, la directora me lo dijo")).toMatchObject({ errorTag: "orden-ingles" });
    expect(g("U69.L02.a07", "¡Ya llegó el técnico!").correct).toBe(true);
    expect(g("U69.L02.a08", "A mí no me parece justa.").correct).toBe(true);
    expect(g("U69.L02.a09", "Fueron los vecinos quienes pidieron el cambio. El horario de la alberca lo cambió la administración y ahora abre a las seis.").correct).toBe(true);
    expect(g("U69.L02.a09", "Los vecinos pidieron el cambio y la administración cambió el horario. Ahora abre a las seis.").correct).toBe(false);
    const notice = "Vecinos: lo que necesitamos es que guarden agua en sus tinacos, porque el jueves no habrá servicio de 8 a 2 por una reparación en la calle. Gracias por su paciencia.";
    expect(g("U69.L02.a10", notice).correct).toBe(true);
    expect(g("U69.L02.a10", "Vecinos: el jueves no habrá servicio de agua de 8 a 2 por una reparación en la calle. Guarden agua en sus tinacos, gracias.").correct).toBe(false);
  });

  test("the speech: the message, not the thanks", () => {
    expect(g("U69.L03.a03", "Que la biblioteca es de la comunidad y que la gente venga a leer.").correct).toBe(true);
    expect(g("U69.L03.a03", "Agradece al patronato.").correct).toBe(false);
    expect(g("U69.L03.a04", "Al patronato por los fondos y a las maestras por catalogar.").correct).toBe(true);
    expect(g("U69.L03.a06", "Que vengan con sus hijos.").correct).toBe(true);
    const message = "Lo que la alcaldesa quiere es que los vecinos usen la nueva biblioteca. Según ella, el lugar le pertenece al barrio y solo tiene sentido si la gente viene a leer.";
    expect(g("U69.L03.a07", message).correct).toBe(true);
    expect(g("U69.L03.a07", "La alcaldesa quiere que los vecinos usen la nueva biblioteca. El lugar le pertenece al barrio y necesita lectores.").correct).toBe(false);
    expect(g("U69.L03.a07", "Lo que importa es que esta puerta nunca se quede cerrada, dice la alcaldesa sobre la biblioteca.").correct).toBe(false);
  });

  test("C1.1 course check", () => {
    expect(g("U69.L04.a02", "Está en contra: cada equipo debería decidir.").correct).toBe(true);
    expect(g("U69.L04.a04", "No dice que la oficina sea mala; critica que se use para controlar.").correct).toBe(true);
    expect(g("U69.L04.a04", "Que la oficina es mala.").correct).toBe(false);
    expect(g("U69.L04.a07", "hizo")).toMatchObject({ correct: false, errorTag: "colocacion-calco" });
    expect(g("U69.L04.a07", "cometió").correct).toBe(true);
    expect(g("U69.L04.a10", "es")).toMatchObject({ correct: false, errorTag: "aunque-modo-sentido" });
    expect(g("U69.L04.a11", "llegáramos").correct).toBe(true);
    expect(g("U69.L04.a12", "gusta")).toMatchObject({ correct: false, errorTag: "no-es-que-indicativo" });
    expect(g("U69.L04.a13", "necesitamos es").correct).toBe(true);
    expect(g("U69.L04.a14", "Sí, esa columna la leí ayer.").correct).toBe(true);
    expect(g("U69.L04.a14", "Esa columna leí ayer")).toMatchObject({ correct: false, errorTag: "anteposicion-sin-pronombre" });
  });

  test("C1.1 course check: the response essay", () => {
    const essay =
      "Estimada señora Montes: Leí su texto sobre el regreso obligatorio y estoy de acuerdo con usted en lo principal, aunque quiero matizar una parte. Soy enfermera y no tengo la opción de quedarme en casa, así que mi punto de vista es distinto. Lo que me preocupa es que la discusión solo piense en quienes trabajan frente a una pantalla. Muchas personas cruzamos la ciudad cada día sin que nadie nos pague el pasaje. Por eso me pareció justa su idea de que la empresa cubra el transporte. Sin embargo, no es que la presencia física sobre, sino que debe tener un propósito claro. En mi hospital, fue durante una crisis cuando entendimos el valor de estar juntos: las decisiones se tomaron en minutos y nadie se quedó sin información. Es decir, la cercanía sirve cuando hay algo urgente que resolver. Aunque sea más cómodo trabajar desde casa, hay tareas que piden otra cosa. A mi juicio, las empresas deberían tomar medidas concretas: revisar cada trimestre qué funciona y escuchar a los empleados antes de cambiar las reglas. La participación de los equipos en esa revisión evitaría muchos conflictos. También habría que llevar a cabo una evaluación honesta del costo de los traslados, porque la reducción del cansancio mejora el trabajo de todos. Si un jefe comete el error de medir el compromiso por las horas sentadas, pierde la confianza de su gente. Con mi propia experiencia lo he visto: los compañeros que se sienten vigilados se van en cuanto pueden. Por otro lado, quienes se sienten escuchados se quedan años y enseñan a los nuevos con gusto. En pocas palabras, el lugar importa menos que el trato. Una empresa que respeta el tiempo de sus empleados obtiene más de ellos que una que los obliga a estar presentes sin razón. Le agradezco su columna, que abrió una conversación necesaria en nuestra ciudad. Atentamente, Lucía Herrera, lectora de Zapopan.";
    expect(g("U69.L04.a15", essay).correct).toBe(true);
    // No position.
    expect(g("U69.L04.a15", essay.replace("estoy de acuerdo con usted en lo principal", "le escribo sobre lo principal").replace("A mi juicio, las", "Las")).correct).toBe(false);
    // No cleft sentence.
    expect(g("U69.L04.a15", essay.replace("Lo que me preocupa es que la discusión solo piense", "Me preocupa que la discusión solo piense").replace("fue durante una crisis cuando entendimos", "durante una crisis entendimos")).correct).toBe(false);
    // No reformulator.
    expect(g("U69.L04.a15", essay.replace("Es decir, la cercanía", "Así, la cercanía").replace("En pocas palabras, el lugar", "Al final, el lugar")).correct).toBe(false);
    // A copied run of six words from the column.
    expect(g("U69.L04.a15", essay.replace("Le agradezco su columna", "Una empresa que confía en su gente no necesita verla sentada. Le agradezco su columna")).correct).toBe(false);
    // Too short.
    expect(g("U69.L04.a15", essay.slice(0, 900)).correct).toBe(false);
  });
});

describe("grading in Unit 70", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("reading what isn't said", () => {
    expect(g("U70.L01.a06", "Quiere que Lucía lo cubra en la recepción el viernes.").correct).toBe(true);
    expect(g("U70.L01.a06", "He wants her to cover for him on Friday.").correct).toBe(true);
    expect(g("U70.L01.a07", "No, porque dice que tiene un compromiso y luego que es el cumpleaños de su mamá.").correct).toBe(true);
    expect(g("U70.L01.a07", "Sí, dice que ahí vemos.").correct).toBe(false);
    expect(g("U70.L01.a08", "Es irónica: llegaron tarde y no les cree lo del tráfico.").correct).toBe(true);
    expect(g("U70.L01.a08", "Que llegaron muy temprano.").correct).toBe(false);
    const direct = "Iván quiere decir: Lucía, cúbreme el viernes en la recepción. Lucía quiere decir: no puedo. La licenciada Ortega quiere decir: llegaron tarde y no les creo.";
    expect(g("U70.L01.a10", direct).correct).toBe(true);
    expect(g("U70.L01.a10", "Iván quiere ayuda. Lucía es amable con él. La licenciada Ortega está contenta con todos hoy.").correct).toBe(false);
  });

  test("softening, to suit the person", () => {
    expect(g("U70.L02.a03", "¿Me podrías prestar tu coche el sábado?").correct).toBe(true);
    expect(g("U70.L02.a04", "El hotel está media cara")).toMatchObject({ correct: false, errorTag: "medio-concordancia" });
    expect(g("U70.L02.a06", "Oye, ¿me pasas el archivo cuando puedas?").correct).toBe(true);
    expect(g("U70.L02.a06", "Mándame el archivo")).toMatchObject({ correct: false, errorTag: "imperativo-desnudo" });
    expect(g("U70.L02.a06", "¿Podría usted mandarme el archivo?").correct).toBe(false);
    expect(g("U70.L02.a07", "Licenciada, ¿sería posible cambiar la fecha de la junta?").correct).toBe(true);
    expect(g("U70.L02.a07", "¿Podrías cambiar la fecha de la junta?").correct).toBe(false);
    expect(g("U70.L02.a09", "Ay, qué pena, fíjate que ese día tengo la boda de mi primo. ¡Para la próxima!").correct).toBe(true);
    expect(g("U70.L02.a09", "No quiero ir, qué flojera.").correct).toBe(false);
    expect(g("U70.L02.a10", "¿Cómo ves si pagas la factura tantito?")).toMatchObject({ correct: false, errorTag: "atenuacion-registro" });
    expect(g("U70.L02.a10", "Le agradecería mucho que nos ayudara con el pago de la factura esta semana.").correct).toBe(true);
    expect(g("U70.L02.a11", "Está muy rica, nada más como que está medio salada, ¿no?").correct).toBe(true);
    expect(g("U70.L02.a11", "Fíjate que a lo mejor como que medio quería ver si tantito la sopa está un poquito salada")).toMatchObject({ correct: false, errorTag: "atenuacion-exceso" });
    const boss = "Licenciada, no sé si me equivoco, pero a lo mejor el plazo del proyecto está muy corto para hacerlo bien. ¿Sería posible tener una semana más?";
    expect(g("U70.L02.a12", boss).correct).toBe(true);
    expect(g("U70.L02.a12", "Licenciada, el plazo del proyecto es demasiado corto y no vamos a poder terminarlo bien así.").correct).toBe(false);
    expect(g("U70.L02.a12", boss.replace("¿Sería posible", "¿Podrías darnos")).correct).toBe(false);
    const chayo = "Buenas noches, doña Chayo, perdón que la moleste. Fíjese que mañana entro muy temprano y la música se escucha mucho. ¿Le podría bajar tantito, por favor?";
    expect(g("U70.L02.a13", chayo).correct).toBe(true);
    expect(g("U70.L02.a13", chayo.replace("¿Le podría bajar", "¿Le puedes bajar")).correct).toBe(false);
  });

  test("a no, here and in Spain", () => {
    expect(g("U70.L03.a05", "No, dice a ver si llego y ahí vemos, que es un no amable.").correct).toBe(true);
    expect(g("U70.L03.a06", "Porque contestó muy seco y directo, sin decir qué pena.").correct).toBe(true);
    expect(g("U70.L03.a07", "No, así se habla en España; además le mandó un mensaje buena onda.").correct).toBe(true);
    expect(g("U70.L03.a07", "Sí, está muy enojado.").correct).toBe(false);
    const refuse = "Licenciada, muchísimas gracias por invitarme. Fíjese que ese día tengo la boda de una prima en Querétaro y no voy a poder llegar. Pero en la próxima cuente conmigo.";
    expect(g("U70.L03.a08", refuse).correct).toBe(true);
    expect(g("U70.L03.a08", "Licenciada, gracias, pero no quiero ir a la cena del viernes. Mejor otro año, a ver qué pasa.").correct).toBe(false);
    expect(g("U70.L03.a08", refuse.replace("cuente conmigo", "cuenta conmigo").replace("Fíjese", "Fíjate")).correct).toBe(true);
  });

  test("three registers", () => {
    const formal = "Estimada directora: En este momento no me es posible revisar el reporte porque tengo varias entregas. Si le parece bien, se lo enviaré el lunes. Gracias por su comprensión.";
    expect(g("U70.L04.a05", formal).correct).toBe(true);
    expect(g("U70.L04.a05", "Directora, ahorita no puedo checar el reporte, ¿se lo mando el lunes?")).toMatchObject({ correct: false, errorTag: "registro-coloquial-formal" });
    const friend = "Oye, Caro, perdón, pero el jueves no voy a poder llegar a la reunión de las cinco porque a mi papá lo operan y quiero estar con él. ¿Te late si la movemos al lunes a las diez? Te aviso cualquier cosa, gracias por la paciencia.";
    expect(g("U70.L04.a06", friend).correct).toBe(true);
    expect(g("U70.L04.a06", friend.replace("¿Te late si", "¿Le parece si")).correct).toBe(true);
    expect(g("U70.L04.a06", friend.replace("¿Te late si", "Le pido que")).correct).toBe(false);
    expect(g("U70.L04.a06", friend.replace(" a las diez", "")).correct).toBe(false);
    const colleague = "Hola, Beto: Quería comentarte que el jueves no voy a poder estar en la reunión de las cinco, porque tengo una emergencia con mi familia. No sé si se podría pasar al lunes a las diez. Si no te queda, dime y buscamos otra hora. Gracias.";
    expect(g("U70.L04.a07", colleague).correct).toBe(true);
    expect(g("U70.L04.a07", "Hola, Beto: El jueves no voy a estar en la reunión de las cinco porque tengo una emergencia con mi familia. La pasamos al lunes a las diez. Si no te queda, dime y buscamos otra hora para vernos todos juntos.").correct).toBe(false);
    const authority = "Estimada licenciada Torres: Me dirijo a usted para informarle que, debido a una emergencia familiar, no podré asistir a la reunión del jueves a las cinco. Quisiera saber si sería posible cambiarla al lunes a las diez. Le agradezco de antemano su comprensión.";
    expect(g("U70.L04.a08", authority).correct).toBe(true);
    expect(g("U70.L04.a08", authority.replace("Le agradezco de antemano su comprensión.", "Ahorita le confirmo, gracias por su comprensión.")).correct).toBe(false);
    expect(g("U70.L04.a08", authority.replace("Quisiera saber si sería posible", "¿Puedes")).correct).toBe(false);
  });

  test("three situations, turn by turn", () => {
    expect(g("U70.L05.a03", "Fíjese que sí me estorban un poquito porque salgo temprano con la carriola. ¿Las podría poner junto a la escalera?").correct).toBe(true);
    expect(g("U70.L05.a03", "Sí me molesta, quítelas")).toMatchObject({ correct: false, errorTag: "imperativo-desnudo" });
    expect(g("U70.L05.a04", "Le entiendo, pero ¿podríamos moverlas a la entrada aunque sea hoy? Yo le ayudo.").correct).toBe(true);
    expect(g("U70.L05.a06", "Me gusta mucho el diseño. Nada más, a lo mejor la letra está medio chiquita para la sala.").correct).toBe(true);
    expect(g("U70.L05.a06", "La letra está muy chica y tiene muchas diapositivas.").correct).toBe(false);
    expect(g("U70.L05.a07", "Sí, quedó padrísima")).toMatchObject({ correct: false, errorTag: "critica-omitida" });
    expect(g("U70.L05.a07", "Quedó muy bien, de verdad; como que nada más le falta hacer la letra más grande.").correct).toBe(true);
    expect(g("U70.L05.a09", "Licenciada, qué pena, fíjese que el sábado tengo un compromiso familiar desde hace meses.").correct).toBe(true);
    expect(g("U70.L05.a09", "No puedo el sábado.").correct).toBe(false);
    expect(g("U70.L05.a10", "Lo entiendo, licenciada. ¿Qué le parece si me quedo dos horas más el viernes?").correct).toBe(true);
    expect(g("U70.L05.a10", "Lo entiendo. ¿Qué te parece si me quedo el viernes?").correct).toBe(false);
  });

  test("the ironic column", () => {
    expect(g("U70.L06.a05", "Que el bache lleva dos años y nadie lo arregla.").correct).toBe(true);
    expect(g("U70.L06.a05", "Que le gusta el bache.").correct).toBe(false);
    expect(g("U70.L06.a06", "A Obra Pública.").correct).toBe(true);
    expect(g("U70.L06.a08", "Que ellos no viven con baches en sus calles.").correct).toBe(true);
    const complaint = "Les escribo porque el bache de la calle Fresno tiene ya dos años. En marzo vinieron a medirlo y prometieron asfalto nuevo en dos semanas, pero nunca volvieron. Ya nos ha roto varias llantas. Les pedimos que lo reparen cuanto antes.";
    expect(g("U70.L06.a09", complaint).correct).toBe(true);
    expect(g("U70.L06.a09", complaint.replace("Les pedimos que lo reparen cuanto antes.", "Qué maravilla, de verdad, es un regalo para todos los vecinos.")).correct).toBe(false);
    expect(g("U70.L06.a09", complaint.replace("En marzo vinieron", "Nos prometieron que en dos semanas pondrían asfalto nuevo. En marzo vinieron")).correct).toBe(false);
  });

  test("Unit 70 check", () => {
    expect(g("U70.L07.a02", "Que no le gusta el color: es una crítica.").correct).toBe(true);
    expect(g("U70.L07.a03", "Quiere que le arregle la compu, y Memo le dice que probablemente no.").correct).toBe(true);
    expect(g("U70.L07.a05", "Es irónico: está molesto porque dejan la basura en la puerta.").correct).toBe(true);
    expect(g("U70.L07.a06", "Contesta el teléfono")).toMatchObject({ correct: false, errorTag: "imperativo-desnudo" });
    expect(g("U70.L07.a08", "¿Cómo ves si me mandas los documentos tantito?")).toMatchObject({ correct: false, errorTag: "atenuacion-registro" });
    expect(g("U70.L07.a10", "Maestra, quería comentarle que a lo mejor la tarea está medio pesada. ¿Habría forma de dejar menos?").correct).toBe(true);
    const friend = "Oye, Toño, fíjate que este mes se me juntaron muchos gastos y no voy a poder pagarte los dos mil hasta el quince. Perdón, de verdad. Si te urge, te puedo dar una parte el lunes. Gracias por la paciencia, carnal.";
    expect(g("U70.L07.a12", friend).correct).toBe(true);
    expect(g("U70.L07.a12", friend.replace(" hasta el quince", "")).correct).toBe(false);
    const landlord = "Buenas tardes, señor Gómez. Le escribo para comentarle que este mes tuve un gasto médico y no me será posible pagar la renta completa hasta el día quince. Le agradecería mucho su comprensión. Si le parece bien, podría darle la mitad esta semana.";
    expect(g("U70.L07.a13", landlord).correct).toBe(true);
    expect(g("U70.L07.a13", landlord.replace("Le agradecería mucho su comprensión.", "Ahorita le paso la mitad, porfa.")).correct).toBe(false);
  });
});

describe("grading in Unit 71", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("explaining a pun: the word that does double duty", () => {
    expect(g("U71.L01.a05", "Porque problemas son los ejercicios y también las preocupaciones.").correct).toBe(true);
    expect(g("U71.L01.a05", "Porque el libro está triste.").correct).toBe(false);
    expect(g("U71.L01.a06", "Zumba es el ruido de la abeja y también una clase de baile.").correct).toBe(true);
    expect(g("U71.L01.a07", "El ocho parece un cero con cinturón.").correct).toBe(true);
    expect(g("U71.L01.a08", "Es tan distraído que está en otra casa, no es su mamá.").correct).toBe(true);
    const own = "En inglés decimos: Why was six afraid of seven? Because seven ate nine. Es gracioso porque eight suena igual que ate. En español no funciona, porque ocho y comió no suenan parecido.";
    expect(g("U71.L01.a09", own).correct).toBe(true);
    expect(g("U71.L01.a09", "Me gustan mucho los chistes de mi país, son muy buenos y siempre me río con mi familia.").correct).toBe(false);
  });

  test("the albur: recognised, never produced (CU5)", () => {
    expect(g("U71.L02.a06", "Es un juego de palabras con doble sentido sexual, una competencia.").correct).toBe(true);
    expect(g("U71.L02.a06", "Es una comida típica.").correct).toBe(false);
    expect(g("U71.L02.a07", "En el trabajo o con gente que no conoces.").correct).toBe(true);
    expect(g("U71.L02.a08", "Me río y cambio de tema.").correct).toBe(true);
    expect(g("U71.L02.a08", "Le contesto con otro albur.").correct).toBe(false);
    expect(g("U71.L02.a09", "Jaja, no, yo ahí no me meto. Oigan, ¿quién quiere café?").correct).toBe(true);
    expect(g("U71.L02.a09", "Jaja, ¿y tú qué traes en el pinche plato?").correct).toBe(false);
    expect(g("U71.L02.a09", "Jaja, ¿quieres más chile, compañero?").correct).toBe(false);
  });

  test("humour in a scene and in posts", () => {
    expect(g("U71.L03.a05", "Que todas las opciones son beige y nadie quiere dar dinero.").correct).toBe(true);
    expect(g("U71.L03.a06", "La impuntualidad: empiezan una hora tarde.").correct).toBe(true);
    expect(g("U71.L03.a07", "Que quién sabe cuándo; a lo mejor nunca.").correct).toBe(true);
    expect(g("U71.L03.a07", "Que les avisa en este momento.").correct).toBe(false);
    expect(g("U71.L03.a08", "Que el bache lleva años sin que lo arreglen.").correct).toBe(true);
    const post = "Se solicita: elevador para el edificio 3. El nuestro decidió jubilarse en enero y ahora subimos cinco pisos diario. Ya tenemos piernas de futbolista profesional.";
    expect(g("U71.L03.a09", post).correct).toBe(true);
    expect(g("U71.L03.a09", post.replace("Ya tenemos", "Qué pinche flojera, ya tenemos")).correct).toBe(false);
  });

  test("Unit 71 check", () => {
    expect(g("U71.L04.a02", "Cambiarse es cambiar de color y también de ropa.").correct).toBe(true);
    expect(g("U71.L04.a03", "Luz es un nombre y la electricidad, y seguir la corriente es darle la razón.").correct).toBe(true);
    expect(g("U71.L04.a04", "La uva morada parece que no puede respirar.").correct).toBe(true);
    expect(g("U71.L04.a05", "Del tío Beto, que siempre llega tarde.").correct).toBe(true);
    expect(g("U71.L04.a07", "Porque va a llegar tan tarde que solo quedará el postre.").correct).toBe(true);
    expect(g("U71.L04.a08", "Me río un poco y digo: jaja, soy nuevo, yo ahí no me meto.").correct).toBe(true);
    expect(g("U71.L04.a08", "Le contesto: ¿y tú qué, pendejo?").correct).toBe(false);
  });
});

describe("grading in Unit 72", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("sayings: fixed blocks, close variants noted, literal translations caught", () => {
    expect(g("U72.L01.a08", "que nunca").correct).toBe(true);
    expect(g("U72.L01.a08", "que jamás")).toMatchObject({ correct: true, errorTag: "refran-alterado" });
    expect(g("U72.L01.a08", "que temprano")).toMatchObject({ correct: false, errorTag: "refran-literal" });
    expect(g("U72.L01.a11", "no se le mira la boca")).toMatchObject({ correct: false, errorTag: "refran-literal" });
    expect(g("U72.L01.a12", "que ciento volando")).toMatchObject({ correct: true, errorTag: "refran-alterado" });
    expect(g("U72.L01.a14", "Que es fácil prometer algo pero difícil cumplirlo. Por ejemplo, mi hermano dice que va a estudiar y nunca abre un libro.").correct).toBe(true);
    expect(g("U72.L01.a14", "Que hay mucha distancia entre un dicho y un hecho")).toMatchObject({ correct: false, errorTag: "refran-literal" });
    const life = "El mes pasado mi jefe me regaló una bici vieja. Tenía la cadena oxidada, pero no dije nada y la arreglé yo. Ahora voy al trabajo en ella todos los días. A caballo regalado no se le ve el colmillo.";
    expect(g("U72.L01.a15", life).correct).toBe(true);
    expect(g("U72.L01.a15", life.replace(" A caballo regalado no se le ve el colmillo.", " Fue una buena decisión.")).correct).toBe(false);
  });

  test("idioms: fixed, Mexican ones marked, English images caught", () => {
    expect(g("U72.L02.a05", "un pedazo de pastel")).toMatchObject({ correct: false, errorTag: "refran-literal" });
    expect(g("U72.L02.a07", "el diez")).toMatchObject({ correct: false, errorTag: "expresion-alterada" });
    expect(g("U72.L02.a07", "el veinte").correct).toBe(true);
    expect(g("U72.L02.a11", "Metí la pata: le conté a Ana lo de su fiesta sorpresa.").correct).toBe(true);
    expect(g("U72.L02.a12", "¿Me echas la mano con la mudanza el sábado?").correct).toBe(true);
    expect(g("U72.L02.a14", "Se puso roja como un tomate cuando le cantaron.").correct).toBe(true);
    const day = "Hoy fue un desastre. En la junta metí la pata con un cliente, luego el técnico me dio atole con el dedo con la impresora, y la comida en el centro me costó un ojo de la cara. Estoy hasta el gorro.";
    expect(g("U72.L02.a15", day).correct).toBe(true);
    expect(g("U72.L02.a15", "Hoy fue un desastre. En la junta me equivoqué con un cliente, luego el técnico no me ayudó con la impresora, y la comida en el centro fue muy cara. Estoy muy cansada.").correct).toBe(false);
  });

  test("sayings in context", () => {
    expect(g("U72.L03.a05", "Duda; piensa que es fácil decirlo pero difícil hacerlo.").correct).toBe(true);
    expect(g("U72.L03.a06", "Que es mejor el trabajo seguro: más vale pájaro en mano.").correct).toBe(true);
    expect(g("U72.L03.a07", "Andrea, con cría fama y échate a dormir.").correct).toBe(true);
    expect(g("U72.L03.a09", "La abuela lo apoya; el tío cree que va a fracasar y regresará al banco.").correct).toBe(true);
    const plain = "La abuela y el tío tienen dudas porque Diego dejó un trabajo seguro en el banco. En cambio, su prima Andrea lo apoya y al final la abuela acepta su decisión.";
    expect(g("U72.L03.a10", plain).correct).toBe(true);
    expect(g("U72.L03.a10", plain.replace("tienen dudas porque", "dicen que del dicho al hecho hay mucho trecho porque")).correct).toBe(false);
  });

  test("the right moment and register", () => {
    expect(g("U72.L04.a05", "¡Más vale tarde que nunca! Felicidades.").correct).toBe(true);
    expect(g("U72.L04.a06", "¡Ánimo! No hay mal que por bien no venga.").correct).toBe(true);
    expect(g("U72.L04.a06", "Qué mala onda, lo siento mucho.").correct).toBe(false);
    const advice =
      "Ay, Sofi, te quiero mucho, pero ya sabes lo que dicen: camarón que se duerme se lo lleva la corriente. Tu presentación es el lunes y todavía no tienes ni las diapositivas. Te propongo algo: hoy en la noche haces el esquema, mañana las diapositivas y el domingo ensayas dos veces en voz alta. Si quieres, el domingo te echo la mano y te escucho. Vas a ver que sí llegas, pero hoy mismo empiezas, nada de mañana. Y la próxima vez, empieza una semana antes, ¿va?";
    expect(g("U72.L04.a09", advice).correct).toBe(true);
    expect(g("U72.L04.a09", advice.replace("te echo la mano", "te ayudo")).correct).toBe(false);
    expect(g("U72.L04.a09", advice.replace("Vas a ver que sí llegas", "Al mal tiempo, buena cara, del dicho al hecho hay mucho trecho, vas a ver que sí llegas")).correct).toBe(false);
  });

  test("Unit 72 check", () => {
    expect(g("U72.L05.a02", "que por bien no venga").correct).toBe(true);
    expect(g("U72.L05.a06", "el diez")).toMatchObject({ correct: false, errorTag: "expresion-alterada" });
    expect(g("U72.L05.a10", "Que si haces demasiadas cosas a la vez, no haces ninguna bien.").correct).toBe(true);
    expect(g("U72.L05.a11", "Que cuando las cosas van mal, hay que tener una actitud positiva.").correct).toBe(true);
    expect(g("U72.L05.a11", "Que cuando hace mal tiempo hay que poner buena cara")).toMatchObject({ correct: false, errorTag: "refran-literal" });
    expect(g("U72.L05.a12", "Hana, yo me iría. Camarón que se duerme se lo lleva la corriente, y si no te gusta, regresas.").correct).toBe(true);
    expect(g("U72.L05.a12", "Hana, yo me iría sin pensarlo, y si no te gusta, regresas.").correct).toBe(false);
  });
});

describe("grading in Unit 73", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("the register ladder", () => {
    expect(g("U73.L01.a05", "¿Sería tan amable de pasarme la sal?").correct).toBe(true);
    expect(g("U73.L01.a05", "¿Sería tan amable de pasarme la sal, porfa?")).toMatchObject({ correct: false, errorTag: "registro-mezclado" });
    expect(g("U73.L01.a05", "¿Podrías pasarme la sal?").correct).toBe(false);
    expect(g("U73.L01.a06", "Buenas tardes, ¿cómo está?").correct).toBe(true);
    expect(g("U73.L01.a06", "Buenas tardes, ¿cómo estás?").correct).toBe(false);
    expect(g("U73.L01.a07", "Con permiso, licenciado, que tenga buen día.").correct).toBe(true);
    expect(g("U73.L01.a07", "Bye, güey")).toMatchObject({ correct: false, errorTag: "registro-salto" });
    expect(g("U73.L01.a08", "¿Me cierras la ventana?").correct).toBe(true);
    expect(g("U73.L01.a08", "¿Podría usted cerrar la ventana?").correct).toBe(false);
    expect(g("U73.L01.a09", "Perdón por llegar tarde, se me hizo tarde con el tráfico.").correct).toBe(true);
    expect(g("U73.L01.a10", "Le agradecería que me enviara el reporte.").correct).toBe(true);
    expect(g("U73.L01.a11", "En este momento la licenciada no se encuentra.").correct).toBe(true);
    expect(g("U73.L01.a11", "Ahorita no está la licenciada, en este momento.").correct).toBe(false);
    expect(g("U73.L01.a13", "¿Qué onda? El sábado hago unos tacos en mi casa como a las dos, ¿te late?").correct).toBe(true);
    expect(g("U73.L01.a14", "Hola, Beto, el sábado a las dos hago una comida en mi casa. ¿Te gustaría venir?").correct).toBe(true);
    expect(g("U73.L01.a14", "¿Qué onda, güey? El sábado a las dos hago una comida en mi casa, ¿vienes?").correct).toBe(false);
    expect(g("U73.L01.a15", "Buenos días, licenciado. El sábado a las dos hago una comida en mi casa y me daría mucho gusto que nos acompañara.").correct).toBe(true);
    expect(g("U73.L01.a15", "¿Qué onda, licenciado? El sábado a las dos hago carne asada, ¿te late venir?")).toMatchObject({ correct: false, errorTag: "registro-salto" });
  });

  test("the same news to the boss and to a colleague", () => {
    const email =
      "Estimada licenciada Ortega: Le escribo para informarle que el informe trimestral de Grupo Ceiba no podrá entregarse el miércoles. El cliente nos hizo llegar sus cifras con una semana de retraso y necesitamos revisarlas bien antes de enviarlo. Si no hay inconveniente, lo tendré listo el viernes a mediodía. Mientras tanto, seguiré avanzando con el análisis de las ventas del trimestre para no retrasar más la entrega. Le agradecería que pudiera informar al cliente sobre el nuevo plazo. Quedo atenta a sus comentarios. Atentamente, Lucía Herrera.";
    expect(g("U73.L02.a04", email).correct).toBe(true);
    expect(g("U73.L02.a04", email.replace("Estimada licenciada Ortega:", "Estimada licenciada Ortega,")).correct).toBe(false);
    expect(g("U73.L02.a04", email.replace("Le agradecería que pudiera informar", "¿Puedes informar").replace("sobre el nuevo plazo.", "sobre el nuevo plazo?")).correct).toBe(false);
    expect(g("U73.L02.a04", email.replace("el viernes a mediodía", "pronto")).correct).toBe(false);
    const msg = "Oye, Iván, el informe de Ceiba ya no sale el miércoles: el cliente mandó tarde las cifras, así que va para el viernes. ¿Me pasas las gráficas el jueves? Gracias.";
    expect(g("U73.L02.a05", msg).correct).toBe(true);
    expect(g("U73.L02.a05", "Estimado Iván: Le escribo para informarle que el informe de Ceiba estará el viernes. Le agradecería que me enviara las gráficas el jueves. Atentamente, Lucía.")).toMatchObject({ correct: false, errorTag: "registro-frio" });
    expect(g("U73.L02.a05", msg.replace(" el jueves", "")).correct).toBe(false);
  });

  test("lunch with your partner's family", () => {
    expect(g("U73.L03.a05", "Soy enfermero en un hospital del centro. ¿Y usted a qué se dedica?").correct).toBe(true);
    expect(g("U73.L03.a05", "Trabajo en una empresa de software. ¿Y tú a qué te dedicas?")).toMatchObject({ correct: false, errorTag: "tuteo-prematuro" });
    expect(g("U73.L03.a06", "¡Está riquísimo, señora! Un poquito más, por favor, gracias.").correct).toBe(true);
    expect(g("U73.L03.a06", "No, gracias")).toMatchObject({ correct: false, errorTag: "rechazo-seco" });
    expect(g("U73.L03.a07", "¡Hola, Fer! Igualmente, ¿tú qué estudias?").correct).toBe(true);
    expect(g("U73.L03.a07", "Mucho gusto. ¿Usted qué estudia?").correct).toBe(false);
    expect(g("U73.L03.a08", "Sí, me encanta el futbol, Arturo. ¿Tú le vas al Atlas?").correct).toBe(true);
    // Keeping usted after the offer is pointed out in the feedback, never marked wrong (CC1-16).
    expect(g("U73.L03.a08", "Sí, me gusta mucho el futbol, don Arturo. ¿Y usted?").correct).toBe(true);
    expect(g("U73.L03.a09", "Ay, don Ramón, ahí la llevamos, no me quejo. ¿Y usted cómo va con el taller?").correct).toBe(true);
    expect(g("U73.L03.a09", "Gano treinta mil pesos al mes")).toMatchObject({ correct: false, errorTag: "pregunta-indiscreta" });
    expect(g("U73.L03.a09", "Pues como 25 000 al mes, no me quejo").correct).toBe(false);
    expect(g("U73.L03.a10", "Muchas gracias por recibirme, señora. Todo estuvo delicioso.").correct).toBe(true);
    expect(g("U73.L03.a10", "Gracias por todo, Elena, ¡estuvo bien rico! Nos vemos, bye.").correct).toBe(false);
  });

  test("Unit 73 check", () => {
    expect(g("U73.L04.a02", "Buenos días, directora. ¿Tendría un momento?").correct).toBe(true);
    expect(g("U73.L04.a02", "Qué onda, directora, ¿tiene un minuto?")).toMatchObject({ correct: false, errorTag: "registro-salto" });
    expect(g("U73.L04.a03", "Disculpe, ¿podría ayudarme con esta forma?").correct).toBe(true);
    expect(g("U73.L04.a05", "Ahorita reviso lo de la factura y le informo")).toMatchObject({ correct: false, errorTag: "registro-mezclado" });
    expect(g("U73.L04.a05", "En breve reviso lo de la factura y le informo.").correct).toBe(true);
    expect(g("U73.L04.a08", "Mucho gusto, señor. Soy compañero de Iván en la oficina. ¡Felicidades por la boda!").correct).toBe(true);
    expect(g("U73.L04.a09", "Va, Jorge. Sí, ya lo probé, está buenísimo. ¿Tú lo escogiste?").correct).toBe(true);
    const partner = "Amor, el jueves no voy a poder llegar a la junta de las seis en la escuela, tengo cierre en la oficina. ¿Puedes ir tú? Luego me cuentas qué dijo la maestra.";
    expect(g("U73.L04.a10", partner).correct).toBe(true);
    const director = "Estimado profesor Salinas: Le escribo para informarle que el jueves no podré asistir a la junta de las seis por un compromiso de trabajo que no puedo mover. Le agradecería que me indicara si podríamos reunirnos otro día de la próxima semana. Atentamente, Paula Méndez.";
    expect(g("U73.L04.a11", director).correct).toBe(true);
    expect(g("U73.L04.a11", director.replace("Le agradecería que me indicara si podríamos reunirnos", "¿Me dices si nos podemos ver")).correct).toBe(false);
  });
});

describe("C1 model answers", () => {
  // A model that fails its own rule means a learner who writes something like it is
  // marked wrong. notCopy(model) is taken out first: copying the model never counts.
  // These pass a list of texts to notCopy, or guard only part of the model with
  // noCopyFrom, so the split cannot remove the guard.
  const MULTI_NOT_COPY = new Set(["U65.L04.a06", "U65.L05.a12", "U67.L03.a03", "U76.L03.a03", "U78.L03.a05"]);
  const tidy = (t: string, keep = false) => {
    const x = t.normalize("NFC").replace(/[“”«»"]/g, "").replace(/…/g, "...").replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").trim();
    return keep ? x : x.replace(/[.!]+$/, "").trim();
  };
  test("every free-writing model in Units 65 on passes its own pattern", () => {
    const failing: string[] = [];
    for (const { lesson } of LESSONS) {
      if (Number(lesson.id.slice(1, 3)) < 65) continue;
      for (const a of lesson.activities as GradedActivity[]) {
        if (a.kind !== "type" || !a.pattern || MULTI_NOT_COPY.has(a.id)) continue;
        // A long model is also kept out with noCopyFrom (no six words in a row).
        const pattern = a.pattern.split(notCopy(a.answers[0])).join("").split(noCopyFrom(a.answers[0])).join("");
        if (!new RegExp(pattern, a.caseSensitive ? "u" : "iu").test(tidy(a.answers[0], a.keepPunctuation))) failing.push(a.id);
      }
    }
    expect(failing).toEqual([]);
  });
  test("'se oye' is the verb, not tú", () => {
    const chayo = LESSONS.flatMap(({ lesson }) => lesson.activities).find((a) => a.id === "U70.L02.a13") as GradedActivity;
    const ok = grade(chayo, { kind: "type", text: "Disculpe, doña Chayo, fíjese que la música se oye medio fuerte. ¿No le importaría bajarle tantito?" });
    expect(ok.correct).toBe(true);
    const tu = grade(chayo, { kind: "type", text: "Oye, doña Chayo, fíjate que la música se oye medio fuerte. ¿No te importaría bajarle tantito?" });
    expect(tu.correct).toBe(false);
  });
  test("an ellipsis character counts like three dots", () => {
    const a = LESSONS.flatMap(({ lesson }) => lesson.activities).find((x) => x.id === "U70.L07.a09") as GradedActivity;
    expect(grade(a, { kind: "type", text: "Mmm, no sé si me convence… a lo mejor otro día, ¿no?" }).correct).toBe(true);
  });
});

describe("grading in Unit 74", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("euphemisms", () => {
    expect(g("U74.L01.a05", "Lamento mucho que su esposo haya fallecido el martes.").correct).toBe(true);
    expect(g("U74.L01.a05", "Su esposo se murió el martes.")).toMatchObject({ correct: false, errorTag: "eufemismo-ausente" });
    expect(g("U74.L01.a06", "Mi abuela no anda muy bien de salud.").correct).toBe(true);
    expect(g("U74.L01.a07", "Fíjate que este mes no me alcanza.").correct).toBe(true);
    expect(g("U74.L01.a07", "No tengo dinero este mes.")).toMatchObject({ correct: false, errorTag: "eufemismo-ausente" });
    expect(g("U74.L01.a08", "Ese señor mayor necesita un lugar para estacionarse.").correct).toBe(true);
    expect(g("U74.L01.a08", "Ese señor viejo y mayor necesita un lugar.").correct).toBe(false);
    expect(g("U74.L01.a09", "La empresa hizo un recorte de personal.").correct).toBe(true);
    expect(g("U74.L01.a09", "La empresa despidió a cincuenta personas en un recorte.").correct).toBe(false);
    expect(g("U74.L01.a10", "Me quedé sin trabajo.").correct).toBe(true);
    expect(g("U74.L01.a11", "Mi tío subió un poco de peso.").correct).toBe(true);
    expect(g("U74.L01.a11", "Mi tío está muy gordo.").correct).toBe(false);
    expect(g("U74.L01.a12", "Están pasando por un mal momento económico.").correct).toBe(true);
    const beto = "Beto, supe lo del recorte en tu empresa. Lo siento mucho, de verdad. Eres muy bueno en lo que haces y seguro sale algo pronto. Si quieres, te paso el contacto de un amigo que está contratando. Aquí estoy para lo que necesites.";
    expect(g("U74.L01.a13", beto).correct).toBe(true);
    expect(g("U74.L01.a13", beto.replace("supe lo del recorte en tu empresa", "supe que te corrieron")).correct).toBe(false);
    expect(g("U74.L01.a13", beto.replace(/te paso/, "le paso").replace("Aquí estoy para lo que necesites", "Cuente conmigo para lo que necesite")).correct).toBe(false);
  });

  test("condolences and bad news", () => {
    expect(g("U74.L02.a08", "descanse").correct).toBe(true);
    expect(g("U74.L02.a08", "descansa")).toMatchObject({ correct: false, errorTag: "deseo-indicativo" });
    const hana = "Hana, cuánto lo siento. Sé que querías mucho a tu abuela. Te mando un abrazo muy fuerte y aquí estoy si quieres hablar.";
    expect(g("U74.L02.a09", hana).correct).toBe(true);
    expect(g("U74.L02.a09", "Hana, lo siento mucho. No llores, tienes que ser fuerte por tu familia. Cuenta conmigo para lo que necesites.")).toMatchObject({ correct: false, errorTag: "pesame-consejo" });
    expect(g("U74.L02.a09", "Hana, lo siento mucho. Ya está en un lugar mejor, descansando. Un abrazo, aquí estoy para lo que necesites.")).toMatchObject({ correct: false, errorTag: "pesame-creencia" });
    expect(g("U74.L02.a09", "Hana, lo siento mucho. Ya está en un lugar mejor. Un abrazo y cuenta conmigo, de verdad.").correct).toBe(false);
    expect(g("U74.L02.a09", "Hana, lo siento mucho por lo de su abuela. Cuente conmigo para lo que necesite.").correct).toBe(false);
    const ortega = "Licenciada Ortega: Lamento mucho el fallecimiento de su papá. La acompaño en su dolor a usted y a su familia. Si necesita algo en la oficina estos días, cuente conmigo.";
    expect(g("U74.L02.a10", ortega).correct).toBe(true);
    expect(g("U74.L02.a10", "Licenciada, lo siento mucho por lo de tu papá. Cuenta conmigo para lo que necesites.")).toMatchObject({ correct: false, errorTag: "registro-mezclado" });
    const client = "Buenas tardes, señora Ibarra. Lamentablemente tengo que informarle que su comedor no llegará el viernes: la fábrica tuvo un problema y la entrega se retrasa tres semanas. Le ofrecemos un descuento del diez por ciento o la devolución de su dinero, como usted prefiera.";
    expect(g("U74.L02.a11", client).correct).toBe(true);
    expect(g("U74.L02.a11", client.replace("su comedor no llegará el viernes: la fábrica tuvo un problema y la entrega se retrasa tres semanas", "hubo un problema en la fábrica")).correct).toBe(false);
    expect(g("U74.L02.a11", client.replace("Le ofrecemos un descuento del diez por ciento o la devolución de su dinero, como usted prefiera.", "Gracias por su paciencia, señora, de verdad nos apena mucho todo esto.")).correct).toBe(false);
  });

  test("a hard conversation", () => {
    expect(g("U74.L03.a05", "Ay, don Chema, el voto es secreto. Oiga, ¿y cómo le fue en el viaje?").correct).toBe(true);
    expect(g("U74.L03.a05", "Pues yo voy a votar por la candidata de mi partido, porque los otros son un desastre.")).toMatchObject({ correct: false, errorTag: "postura-politica" });
    expect(g("U74.L03.a05", "Es un tema complicado, pero yo voto por el que va ganando, ¿y usted?").correct).toBe(false);
    expect(g("U74.L03.a05", "Es un tema complicado, cada quien tiene su opinión. ¿Y tú?").correct).toBe(false);
    expect(g("U74.L03.a06", "Con todo respeto, don Chema, prefiero no hablar de eso. Hoy es día de festejar.").correct).toBe(true);
    expect(g("U74.L03.a07", "Ay, Lupita, qué pena. ¿Y cómo sigue tu mamá? ¿Ya está en su casa?").correct).toBe(true);
    expect(g("U74.L03.a07", "Ay, Lupita, lo siento. Tienes que llevarla con otro doctor, ¿no crees?")).toMatchObject({ correct: false, errorTag: "pesame-consejo" });
    expect(g("U74.L03.a07", "Lo siento mucho, Lupita.").correct).toBe(false);
    expect(g("U74.L03.a08", "Toño, ahorita no, pero mañana te marco y lo platicamos, ¿va?").correct).toBe(true);
    expect(g("U74.L03.a08", "No, Toño, siempre me pides y nunca me pagas.")).toMatchObject({ correct: false, errorTag: "rechazo-seco" });
    expect(g("U74.L03.a08", "Claro, Toño, mañana te los deposito y luego lo platicamos.").correct).toBe(true);
  });

  test("C1.2 course check", () => {
    expect(g("U74.L04.a02", "She's telling them off indirectly because they left early last Friday.").correct).toBe(true);
    expect(g("U74.L04.a03", "Es irónico: no le gusta nada.").correct).toBe(true);
    expect(g("U74.L04.a04", "Se lo lleva la corriente: que se ponga las pilas.").correct).toBe(true);
    expect(g("U74.L04.a04", "Que se ponga las pilas.").correct).toBe(false);
    expect(g("U74.L04.a05", "Probablemente no, es un no amable.").correct).toBe(true);
    expect(g("U74.L04.a05", "Sí, mañana.").correct).toBe(false);
    expect(g("U74.L04.a06", "Ácido suena como ha sido, ha sido un placer.").correct).toBe(true);
    expect(g("U74.L04.a07", "Oye, ¿me podrías mandar el reporte hoy? Es que lo necesito.").correct).toBe(true);
    expect(g("U74.L04.a07", "Mándame el reporte hoy.").correct).toBe(false);
    expect(g("U74.L04.a08", "Disculpe, ¿podría mandar a alguien a revisar la regadera?").correct).toBe(true);
    expect(g("U74.L04.a08", "Arregle la regadera, por favor.")).toMatchObject({ correct: false, errorTag: "imperativo-desnudo" });
    expect(g("U74.L04.a09", "Qué pena, Caro, el sábado no voy a poder ir a tu fiesta.").correct).toBe(true);
    expect(g("U74.L04.a10", "Licenciada, me parece que la propuesta es buena, pero no sé si nos dé tiempo.").correct).toBe(true);
    expect(g("U74.L04.a10", "Licenciada, creo que su plan no va a funcionar.").correct).toBe(false);
    expect(g("U74.L04.a11", "Lamento que su vecino haya fallecido anoche. Era una persona mayor que vivía sola.").correct).toBe(true);
    expect(g("U74.L04.a11", "Su vecino se murió anoche. Era un viejo que vivía solo.")).toMatchObject({ correct: false, errorTag: "eufemismo-ausente" });
    expect(g("U74.L04.a12", "En mi empresa hubo un recorte de personal y ahorita no me alcanza.").correct).toBe(true);
    expect(g("U74.L04.a13", "Iván, lo siento muchísimo por lo de tu abuelo. Te mando un abrazo y cuenta conmigo.").correct).toBe(true);
    expect(g("U74.L04.a13", "Iván, lo siento mucho. No llores, él ya no sufre. Cuenta conmigo para lo que necesites.")).toMatchObject({ correct: false, errorTag: "pesame-consejo" });
    const cousin = "Beto, fíjate que esta vez no te voy a poder prestar. Este mes ando corto de dinero y no me alcanza ni para la renta. Lo siento, de verdad. Si quieres, te ayudo a buscar otra opción.";
    expect(g("U74.L04.a14", cousin).correct).toBe(true);
    expect(g("U74.L04.a14", cousin.replace("Lo siento, de verdad.", "Además, nunca me pagas.")).correct).toBe(false);
    const boss = "Licenciada Ortega: Le agradezco mucho la invitación al viaje. Lamentablemente, este mes estoy un poco corto de dinero y no me será posible cooperar con los mil quinientos pesos. Espero poder acompañarlos en la comida de diciembre. Saludos cordiales.";
    expect(g("U74.L04.a15", boss).correct).toBe(true);
    expect(g("U74.L04.a15", boss.replace("Le agradezco", "Te agradezco")).correct).toBe(false);
  });
});

describe("grading in Unit 75", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const model = (id: string) => find(id).answers[0];

  test("the anatomy of an essay", () => {
    expect(g("U75.L01.a05", "Que en la ciudad hay que pensar primero en los peatones.").correct).toBe(true);
    expect(g("U75.L01.a07", "That closing streets hurts shops; she answers that on Hidalgo street they got more customers.").correct).toBe(true);
    expect(g("U75.L01.a09", "No, al contrario: los negocios tienen más clientes.").correct).toBe(true);
    expect(g("U75.L01.a09", "Sí, perjudica a los negocios.").correct).toBe(false);
    expect(g("U75.L01.a10", "La autora defiende que en la ciudad la prioridad deben ser los peatones, antes que los coches.").correct).toBe(true);
    expect(g("U75.L01.a10", "Este ensayo sostiene que la ciudad debe pertenecer, antes que a nadie, al peatón.").correct).toBe(false);
  });

  test("markers for each part", () => {
    expect(g("U75.L02.a07", "No obstante").correct).toBe(true);
    expect(g("U75.L02.a07", "Asimismo")).toMatchObject({ correct: false, errorTag: "marcador-funcion" });
    expect(g("U75.L02.a08", "Asimismo").correct).toBe(true);
    expect(g("U75.L02.a08", "Sin embargo")).toMatchObject({ correct: false, errorTag: "marcador-funcion" });
    expect(g("U75.L02.a11", "Hay quien sostiene que sin tarea los alumnos no repasan. Ahora bien, el repaso se puede hacer en clase.").correct).toBe(true);
    expect(g("U75.L02.a11", "Se podría objetar que la tarea en casa ayuda a crear hábitos de estudio y responsabilidad en los alumnos.")).toMatchObject({ correct: false, errorTag: "refutacion-ausente" });
    expect(g("U75.L02.a11", "Hay quien sostiene que sin tarea los alumnos no repasan. Sin embargo el repaso se puede hacer en clase.").correct).toBe(false);
    expect(g("U75.L02.a12", "Se podría objetar que el pasaje gratis cuesta demasiado. No obstante, el tráfico cuesta todavía más.").correct).toBe(true);
    const outline = "Tesis: considero que el turismo debe regularse en los barrios. Primero, sube las rentas. Además, cambia los negocios de toda la vida por cafés caros. Por ejemplo, en la colonia Americana cerraron tres tienditas. Objeción: hay quien sostiene que trae empleo. Respuesta: sin embargo, son empleos mal pagados.";
    expect(g("U75.L02.a13", outline).correct).toBe(true);
    expect(g("U75.L02.a13", outline.replace("Respuesta: sin embargo, son empleos mal pagados.", "")).correct).toBe(false);
  });

  test("an essay: the rubric points that can be checked", () => {
    const essay = model("U75.L03.a02");
    // The draft model is new to the Unit 75 check, so it shows what passes there.
    expect(g("U75.L06.a06", essay).correct).toBe(true);
    expect(g("U75.L06.a06", essay.replace("Es cierto que el uso", "El uso").replace("Hay quien sostiene que los jóvenes ya no saben", "Los jóvenes ya no saben")).correct).toBe(false);
    expect(g("U75.L06.a06", essay.replace("Sin embargo, el problema", "Sin embargo el problema")).correct).toBe(false);
    expect(g("U75.L06.a06", essay.replace("En definitiva, las redes", "Las redes")).correct).toBe(false);
    expect(g("U75.L06.a06", essay.replace("Aunque esta preocupación sea exagerada", "Esta preocupación es exagerada")).correct).toBe(false);
    expect(g("U75.L06.a06", essay.split(" ").slice(0, 420).join(" ")).correct).toBe(false);
    // A near copy of the model (six words in a row) doesn't count.
    expect(g("U75.L03.a02", essay.replace("Hace apenas quince años", "Hace unos quince años")).correct).toBe(false);
  });

  test("punctuation counts", () => {
    expect(g("U75.L04.a05", "La propuesta de la doctora Salgado, que dirige el proyecto desde 2019, es ambiciosa; no obstante, es viable. Tres factores lo explican: el precio, la distancia y la seguridad.").correct).toBe(true);
    expect(g("U75.L04.a05", "La propuesta de la doctora Salgado, que dirige el proyecto desde 2019, es ambiciosa. No obstante, es viable. Tres factores lo explican: el precio, la distancia y la seguridad.").correct).toBe(true);
    expect(g("U75.L04.a05", "La propuesta de la doctora Salgado, que dirige el proyecto desde 2019, es ambiciosa, no obstante, es viable. Tres factores lo explican: el precio, la distancia y la seguridad.")).toMatchObject({ correct: false, errorTag: "punto-y-coma-ausente" });
    expect(g("U75.L04.a05", "La propuesta de la doctora Salgado, que dirige el proyecto desde 2019, es ambiciosa; no obstante, es viable. Tres factores lo explican el precio, la distancia y la seguridad.").correct).toBe(false);
    expect(g("U75.L04.a06", "Los vecinos de la colonia piden más banquetas. Sin embargo, el presupuesto es limitado. La alcaldía dice que el proyecto llamado “Calles para todos” empezará en marzo.").correct).toBe(true);
    expect(g("U75.L04.a06", "Los vecinos de la colonia, piden más banquetas; sin embargo, el presupuesto es limitado. La alcaldía dice que el proyecto, llamado «Calles para todos», empezará en marzo.")).toMatchObject({ correct: false, errorTag: "coma-sujeto-verbo" });
    expect(g("U75.L04.a06", "Los vecinos de la colonia piden más banquetas; sin embargo, el presupuesto es limitado. La alcaldía dice que el proyecto, llamado «Calles para todos» empezará en marzo.").correct).toBe(false);
    expect(g("U75.L04.a07", "Los estudiantes de la preparatoria organizaron una colecta.").correct).toBe(true);
    expect(g("U75.L04.a07", "Los estudiantes de la preparatoria, organizaron una colecta.")).toMatchObject({ correct: false, errorTag: "coma-sujeto-verbo" });
    expect(g("U75.L04.a08", "Sin embargo el proyecto sigue adelante.")).toMatchObject({ correct: false, errorTag: "marcador-sin-coma" });
    expect(g("U75.L04.a09", "La medida es cara. No obstante, es necesaria.").correct).toBe(true);
    expect(g("U75.L04.a12", "Nadie sabe cuando empieza la obra.")).toMatchObject({ correct: false, errorTag: "tilde-interrogativo" });
    const mine = "Hace unos años trabajar desde casa era raro; hoy, en cambio, es normal en muchas oficinas. Sin embargo, no todos pueden hacerlo: un cocinero o una enfermera tienen que estar ahí.";
    expect(g("U75.L04.a13", mine).correct).toBe(true);
    expect(g("U75.L04.a13", mine.replace("Sin embargo, no", "Sin embargo no")).correct).toBe(false);
    expect(g("U75.L04.a13", mine.replace(";", ",").replace(":", ",")).correct).toBe(false);
  });

  test("revision and the Unit 75 check", () => {
    expect(g("U75.L05.a05", "Los turistas que llegan a la colonia Americana gastan mucho dinero en los cafés.").correct).toBe(true);
    expect(g("U75.L05.a06", "En suma, el turismo trae dinero, pero si los vecinos no pueden pagar la renta, el barrio perderá lo que lo hacía especial.").correct).toBe(true);
    expect(g("U75.L05.a06", "En conclusión, el turismo es un tema muy importante hoy en día para el barrio.").correct).toBe(false);
    expect(g("U75.L06.a02", "El director, que llegó en enero, propuso un cambio. Sin embargo, los padres pidieron más información. Su pregunta era sencilla: ¿quién cuidará a los niños de 7 a 8?").correct).toBe(true);
    expect(g("U75.L06.a02", "El director, que llegó en enero, propuso un cambio, sin embargo, los padres pidieron más información. Su pregunta era sencilla: ¿quién cuidará a los niños de siete a ocho?")).toMatchObject({ correct: false, errorTag: "punto-y-coma-ausente" });
    expect(g("U75.L06.a03", "Entrar a las ocho, porque los adolescentes necesitan dormir más.").correct).toBe(true);
    expect(g("U75.L06.a04", "Parents who work; the school can open at seven for breakfast.").correct).toBe(true);
    expect(g("U75.L06.a05", "Con en definitiva: una hora más de sueño cambia el aprendizaje.").correct).toBe(true);
  });
});

describe("grading in Unit 76", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("the structure of a talk", () => {
    expect(g("U76.L01.a05", "Tres: la pregunta, los resultados y las ideas para seguir.").correct).toBe(true);
    expect(g("U76.L01.a06", "That people stop walking because of bad sidewalks, not distance.").correct).toBe(true);
    const opening = "Buenas tardes. Hoy les voy a hablar de mi trabajo en una clínica veterinaria. Voy a dividir mi exposición en tres partes: en primer lugar, qué hacemos; después, un día normal; y al final, lo más difícil.";
    expect(g("U76.L01.a08", opening).correct).toBe(true);
    expect(g("U76.L01.a08", opening.replace("Voy a dividir mi exposición en tres partes: en primer lugar, qué hacemos; después, un día normal; y al final, lo más difícil.", "Es un trabajo que me gusta mucho y que tiene muchas cosas interesantes que contar.")).correct).toBe(false);
    expect(g("U76.L01.a08", "Buenas tardes a todos. Hoy les voy a hablar de cómo organizamos el trabajo desde casa en mi equipo, que es un tema que me interesa mucho y que creo que les va a gustar bastante.")).toMatchObject({ correct: false, errorTag: "partes-sin-anunciar" });
  });

  test("prosody marked in writing", () => {
    expect(g("U76.L02.a04", "El primer HALLAZGO / me sorprendió. // Casi nadie mencionó la distancia. // Lo que importaba / era la calidad de las banquetas.").correct).toBe(true);
    expect(g("U76.L02.a04", "El primer hallazgo me sorprendió. Casi nadie mencionó la distancia. Lo que importaba era la calidad de las banquetas.")).toMatchObject({ correct: false, errorTag: "lectura-de-corrido" });
    expect(g("U76.L02.a04", "El primer hallazgo / me sorprendió. // Casi nadie mencionó la distancia. // Lo que importaba / era la calidad de las banquetas.").correct).toBe(false);
    expect(g("U76.L02.a04", "EL PRIMER HALLAZGO / ME SORPRENDIÓ. // CASI NADIE mencionó la distancia. // Lo que importaba era la calidad de las banquetas.").correct).toBe(false);
    expect(g("U76.L02.a06", "Buenos días. // Hoy les voy a hablar / de mi trabajo en el HOSPITAL. // Son tres partes.").correct).toBe(true);
    expect(g("U76.L02.a06", "Buenos días. Hoy les voy a hablar de mi trabajo en el HOSPITAL. Son tres partes.").correct).toBe(false);
  });

  test("answers to the audience", () => {
    expect(g("U76.L03.a04", "Si entiendo bien, me pregunta si sirve en un equipo pequeño. Sí, porque con pocas personas es más fácil ponerse de acuerdo.").correct).toBe(true);
    expect(g("U76.L03.a04", "Sí, funciona igual en cualquier empresa, grande o chica, sin problema.").correct).toBe(false);
    expect(g("U76.L03.a05", "No lo sé con exactitud; lo consulto y le escribo mañana.").correct).toBe(true);
    expect(g("U76.L03.a05", "Ahorró como dos millones de pesos en un año, más o menos.")).toMatchObject({ correct: false, errorTag: "dato-inventado" });
    expect(g("U76.L03.a05", "Es una muy buena pregunta. Más o menos un treinta por ciento, pero no tengo el dato exacto aquí.")).toMatchObject({ correct: false, errorTag: "dato-inventado" });
    expect(g("U76.L03.a05", "No tengo el dato aquí, pero fue como el 20 %.").correct).toBe(false);
    expect(g("U76.L03.a06", "Es cierto que es una duda común. Sin embargo, nuestros resultados no bajaron en todo el año.").correct).toBe(true);
    expect(g("U76.L03.a06", "No, eso no es cierto. La gente trabaja igual o más desde casa.")).toMatchObject({ correct: false, errorTag: "respuesta-seca" });
  });

  test("Unit 76 check", () => {
    expect(g("U76.L04.a02", "Hoy les voy a").correct).toBe(true);
    expect(g("U76.L04.a03", "Para terminar")).toMatchObject({ correct: false, errorTag: "transicion-cierre" });
    expect(g("U76.L04.a04", "lleven").correct).toBe(true);
    const outline = "Buenas noches, vecinos. Hoy les quiero presentar el proyecto de composta del edificio. Mi exposición tiene dos partes: primero, qué es la composta; después, cómo vamos a organizarnos. Pasemos ahora a lo práctico: cada piso tendrá un bote. Lo más importante es esto: no cuesta nada. Muchas gracias por su atención.";
    expect(g("U76.L04.a06", outline).correct).toBe(true);
    expect(g("U76.L04.a06", outline.replace(" Muchas gracias por su atención.", "")).correct).toBe(false);
    expect(g("U76.L04.a07", "Todavía no sabemos, la administración está cotizando; en cuanto lo sepa, se lo hago llegar.").correct).toBe(true);
    expect(g("U76.L04.a07", "Van a ser como cincuenta pesos más al mes, más o menos.")).toMatchObject({ correct: false, errorTag: "dato-inventado" });
    expect(g("U76.L04.a08", "Tiene razón, el estacionamiento está lleno. Los botes van en el patio de atrás.").correct).toBe(true);
  });
});

describe("grading in Unit 77", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("reading the story", () => {
    expect(g("U77.L01.a05", "Because Julián asked her to, and she still hopes he will come back.").correct).toBe(true);
    expect(g("U77.L01.a07", "Creo que es la esposa de Julián y su hijo, porque el niño tiene el mismo remolino.").correct).toBe(true);
    expect(g("U77.L01.a07", "Una vecina nueva.").correct).toBe(false);
    expect(g("U77.L01.a08", "Que Julián murió o no va a volver.").correct).toBe(true);
    const really = "Más que de una llave, el cuento habla de la soledad de quien se queda. Doña Amparo convierte la espera en una rutina para no perder la esperanza. Al final entendemos que esa espera fue su manera de querer.";
    expect(g("U77.L01.a10", really).correct).toBe(true);
    expect(g("U77.L01.a10", "Más que de una llave, el cuento habla de la soledad de quien se queda y de cómo doña Amparo convierte la espera en una rutina para no perder la esperanza.").correct).toBe(false);
    expect(g("U77.L01.a10", "Hay que cumplir siempre las promesas.")).toMatchObject({ correct: false, errorTag: "moraleja" });
    expect(g("U77.L01.a10", "Es la historia de una señora. Doña Amparo barría el patio de la vecindad todos los días. Al final llega una muchacha y ella espera.").correct).toBe(false);
  });

  test("narrators and tones", () => {
    expect(g("U77.L02.a08", "Es irónica: dice que el mercado se va a remodelar como cada año desde 1994.").correct).toBe(true);
    expect(g("U77.L02.a08", "Es un mercado muy bonito.").correct).toBe(false);
    const neutral = "Doña Licha está detrás de sus jitomates, que ordena en pirámides. Los turistas compran algo, prueban un chapulín y luego se van.";
    expect(g("U77.L02.a10", neutral).correct).toBe(true);
    expect(g("U77.L02.a10", neutral.replace("prueban un chapulín", "prueban un chapulín con cara de valentía")).correct).toBe(false);
    expect(g("U77.L02.a10", "Doña Licha ya está sentada detrás de sus jitomates, que acomoda en pirámides con una precisión de arquitecta que nadie le ha pedido. Compran un recuerdo, prueban un chapulín con cara de valentía y se van convencidos de haber conocido México.")).toMatchObject({ correct: false, errorTag: "tono-ironico" });
  });

  test("Unit 77 check", () => {
    expect(g("U77.L04.a02", "Porque don Efrén la espera.").correct).toBe(true);
    expect(g("U77.L04.a02", "Porque corre muy rápido.").correct).toBe(false);
    expect(g("U77.L04.a07", "First person, the nurse; the tone is tired but tender, like the bus as «una cocina encendida».").correct).toBe(true);
    const value = "Lo más logrado del cuento es la voz de la narradora, porque nunca dice lo que siente y aun así lo entendemos todo. También me parece muy acertado el detalle del radio: un gesto pequeño cierra la historia sin palabras. Me parece menos convincente que la enfermera no sospeche nada en tres años.";
    expect(g("U77.L04.a08", value).correct).toBe(true);
    expect(g("U77.L04.a08", value.replace("porque nunca dice", "y nunca dice")).correct).toBe(false);
    expect(g("U77.L04.a08", value + " Antes de llegar a la colonia ya estaba dormida, y soñé que alguien manejaba con cuidado.").correct).toBe(false);
  });
});

describe("grading in Unit 78", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("absolute constructions and the perfect infinitive", () => {
    expect(g("U78.L01.a07", "Concluidas las encuestas, se analizaron los datos.").correct).toBe(true);
    expect(g("U78.L01.a07", "Terminado las encuestas, se analizaron los datos.")).toMatchObject({ correct: false, errorTag: "absoluta-concordancia" });
    expect(g("U78.L01.a08", "Después de haber revisado la bibliografía, se planteó la hipótesis.").correct).toBe(true);
    expect(g("U78.L01.a08", "Tras haber revisó la bibliografía, planteamos la hipótesis.")).toMatchObject({ correct: false, errorTag: "infinitivo-compuesto-forma" });
    expect(g("U78.L01.a12", "Una vez analizados los datos, se observó que la gente camina poco.").correct).toBe(true);
    expect(g("U78.L01.a12", "Checamos los datos y vimos que la gente casi no camina.")).toMatchObject({ correct: false, errorTag: "academico-coloquial" });
    expect(g("U78.L01.a12", "Se revisaron los datos y vimos que la gente casi no camina.").correct).toBe(false);
    const project = "Este trabajo analiza la participación de los vecinos en las juntas de la colonia. Tras haber revisado las actas del último año, se observa que solo asisten unas veinte personas. Cabe señalar que casi todas son mayores de sesenta años.";
    expect(g("U78.L01.a13", project).correct).toBe(true);
    expect(g("U78.L01.a13", project.replace("Tras haber revisado las actas del último año, se", "Revisamos las actas del último año y se")).correct).toBe(false);
  });

  test("academic vocabulary and the field", () => {
    expect(g("U78.L02.a04", "aborda").correct).toBe(true);
    expect(g("U78.L02.a04", "dirige")).toMatchObject({ correct: false, errorTag: "colocacion-calco" });
    expect(g("U78.L02.a06", "en la medida en que").correct).toBe(true);
    const field = "En la escuela primaria donde trabajo, uno de los problemas más serios es el rezago en lectura. A partir de las evaluaciones del último ciclo, se observa que casi la mitad de los alumnos de tercer grado no comprende un texto breve. En cuanto a las causas, conviene destacar la falta de libros en casa y el poco tiempo de lectura en el aula. Este problema debe abordarse pronto, en la medida en que afecta todo el aprendizaje posterior de los niños.";
    expect(g("U78.L02.a14", field).correct).toBe(true);
    expect(g("U78.L02.a14", field.replace("En la escuela primaria", "Neta, en la escuela primaria")).correct).toBe(false);
  });

  test("a report, and the C1.3 course check", () => {
    const library = find("U78.L04.a12").answers[0];
    const extra = " Discusión. Estos resultados coinciden con los de otras bibliotecas públicas del estado, donde el cambio de horario ha sido la medida más eficaz. Sin embargo, conviene recordar que la difusión requiere un presupuesto propio, que hoy no existe. Por ello, cualquier propuesta deberá acompañarse de un plan de financiamiento realista, con metas claras y con indicadores que permitan medir el número de visitantes cada mes, así como su edad y el motivo de su visita. Sin estos datos, será difícil saber si las medidas propuestas dan resultado y si conviene mantenerlas en el siguiente año.";
    expect(g("U78.L03.a05", library + extra).correct).toBe(true);
    expect(g("U78.L03.a05", library).correct).toBe(false); // under 400 words
    expect(g("U78.L03.a05", (library + extra).replace(/se recomienda/g, "convendría").replace(/se sugiere/g, "convendría").replace("Recomendaciones.", "Ideas.")).correct).toBe(false);
    expect(g("U78.L04.a02", "Por la carga de tareas.").correct).toBe(true);
    expect(g("U78.L04.a06", "Third person; her thoughts in free indirect style.").correct).toBe(true);
    expect(g("U78.L04.a06", "Marina, en primera persona.").correct).toBe(false);
    expect(g("U78.L04.a07", "El estudio realizado en tres secundarias muestra una caída en la lectura. Sin embargo, los autores no la atribuyen al desinterés. Tres factores la explican: la carga de tareas, el celular y la falta de tiempo.").correct).toBe(true);
    expect(g("U78.L04.a07", "El estudio, realizado en tres secundarias, muestra una caída en la lectura; sin embargo los autores no la atribuyen al desinterés. Tres factores la explican: la carga de tareas, el celular y la falta de tiempo.")).toMatchObject({ correct: false, errorTag: "marcador-sin-coma" });
    expect(g("U78.L04.a10", "Se constató que los jóvenes leen bastante en el teléfono.").correct).toBe(true);
    expect(g("U78.L04.a10", "Vimos que los chavos leen un buen de cosas en el cel.")).toMatchObject({ correct: false, errorTag: "academico-coloquial" });
    expect(g("U78.L04.a11", "El aumento del horario de las bibliotecas escolares mejoró la lectura de los alumnos.").correct).toBe(true);
    expect(g("U78.L04.a12", library.replace("Una vez analizados los datos, puede", "Después de ver los datos, puede")).correct).toBe(false);
    expect(g("U78.L04.a12", library.replace("Según la encuesta, el", "El")).correct).toBe(false); // no source cited
  });
});

describe("grading in Unit 79", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });

  test("integration practice", () => {
    expect(g("U79.L01.a05", "Memo says no, politely, with excuses.").correct).toBe(true);
    const summary = "El autor se burla de la costumbre de convocar juntas para todo: un empleado promedio pierde muchas horas semanales en reuniones inútiles. Acepta que algunos asuntos difíciles requieren hablar en persona, aunque sugiere resolver casi todo por correo y dejar las reuniones para los momentos en que de verdad hacen falta.";
    expect(g("U79.L01.a07", summary).correct).toBe(true);
    expect(g("U79.L01.a07", summary + " Dentro de la junta todos asienten, toman notas que nunca volverán a leer.").correct).toBe(false);
  });

  test("a conversation whose register changes", () => {
    expect(g("U79.L03.a02", "Buenas noches, licenciada Ortega. Muchas gracias por invitarnos; le deseamos lo mejor.").correct).toBe(true);
    expect(g("U79.L03.a02", "¡Hola, Carmen! ¿Cómo estás? Te ves muy bien.").correct).toBe(false);
    expect(g("U79.L03.a03", "Claro, Carmen, gracias. Te vamos a extrañar.").correct).toBe(true);
    expect(g("U79.L03.a03", "Muchas gracias, licenciada. Usted siempre ha sido muy amable con nosotros.")).toMatchObject({ correct: false, errorTag: "tu-usted" });
    expect(g("U79.L03.a04", "Jaja, no, Beto, ni me veas. Mejor brindemos.").correct).toBe(true);
    expect(g("U79.L03.a06", "Ay, Carmen, qué difícil. Ojalá tu mamá se mejore pronto.").correct).toBe(true);
    expect(g("U79.L03.a06", "Ay, qué pena. Deberías llevarla con un especialista aquí en la ciudad.")).toMatchObject({ correct: false, errorTag: "pesame-consejo" });
    expect(g("U79.L03.a07", "Levanto mi copa por Carmen, una jefa que siempre nos escuchó. Que te vaya muy bien en Mérida y recuerda que aquí tienes tu casa. ¡Salud!").correct).toBe(true);
    expect(g("U79.L03.a07", "Levanto mi copa por Carmen, una jefa que siempre nos escuchó y nos tuvo paciencia. ¡Salud!").correct).toBe(false);
  });

  test("C1 level check", () => {
    expect(g("U79.L04.a02", "Que la pregunta es quién puede elegir el teletrabajo, porque no todos pueden.").correct).toBe(true);
    expect(g("U79.L04.a02", "Who can choose to work from home.").correct).toBe(false); // Spanish only in the level check
    expect(g("U79.L04.a07", "tomó").correct).toBe(true);
    expect(g("U79.L04.a07", "hizo")).toMatchObject({ correct: false, errorTag: "colocacion-calco" });
    expect(g("U79.L04.a08", "llueve")).toMatchObject({ correct: false, errorTag: "aunque-modo-sentido" });
    expect(g("U79.L04.a10", "Es")).toMatchObject({ correct: false, errorTag: "hendida-tiempo" });
    expect(g("U79.L04.a12", "Me apena mucho, licenciado, pero el sábado no voy a poder. Si le parece, puedo quedarme el viernes hasta tarde.").correct).toBe(true);
    expect(g("U79.L04.a12", "No puedo, el sábado es mi día libre.")).toMatchObject({ correct: false, errorTag: "rechazo-seco" });
    expect(g("U79.L04.a12", "Me apena mucho, pero el sábado no voy a poder. Si quieres, me quedo el viernes hasta tarde.").correct).toBe(false);
    expect(g("U79.L04.a13", "Ay, Fer, qué coraje: no alcancé boletos, se agotaron en diez minutos. ¿Y si vemos si abren otra fecha?").correct).toBe(true);
    expect(g("U79.L04.a13", "No, ya se agotaron.")).toMatchObject({ correct: false, errorTag: "rechazo-seco" });
  });
});

describe("grading in Unit 80", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });

  test("reading a lease: who, what must or may be done, what happens if not", () => {
    expect(c("U80.L01.a03", 1)).toMatchObject({ correct: false, errorTag: "juridico-poder-deber" });
    expect(g("U80.L01.a04", "Sí pueden, si es un perro pequeño o mediano, pero pagan los daños.").correct).toBe(true);
    expect(g("U80.L01.a04", "No pueden tener perro.").correct).toBe(false);
    expect(g("U80.L01.a05", "Les cobran una penalización del 10 %.").correct).toBe(true);
    expect(g("U80.L01.a05", "Nada.").correct).toBe(false);
    expect(g("U80.L01.a06", "En los 30 días después de irse, menos los daños.").correct).toBe(true);
    expect(g("U80.L01.a07", "No, durante el contrato de doce meses no puede subir.").correct).toBe(true);
    expect(g("U80.L01.a07", "Sí, cuando quiera.").correct).toBe(false);
    expect(g("U80.L01.a08", "La arrendadora, si le avisan por escrito en tres días.").correct).toBe(true);
    expect(g("U80.L01.a08", "Toño y Mariana.").correct).toBe(false);
    // Answers in English don't count at C2 (CC2-4).
    expect(g("U80.L01.a08", "The landlady pays if they give written notice within three days.").correct).toBe(false);
    expect(g("U80.L01.a09", "arrendatarios").correct).toBe(true);
    expect(g("U80.L01.a09", "arrendadores")).toMatchObject({ correct: false, errorTag: "juridico-partes" });
    expect(g("U80.L01.a10", "rescindir").correct).toBe(true);
    expect(g("U80.L01.a12", "De conformidad con").correct).toBe(true);
    expect(g("U80.L01.a13", "quedan obligados").correct).toBe(true);
    const msg = "Ya lo leí. Hay que pagar la renta antes del día 5, porque si no nos cobran un 10 % más. Y podemos tener un perro mediano, pero si rompe algo lo pagamos nosotros.";
    expect(g("U80.L01.a14", msg).correct).toBe(true);
    // Legal formulas, usted, or only one clause don't count.
    expect(g("U80.L01.a14", msg.replace("Hay que pagar", "De conformidad con la cláusula segunda, quedamos obligados a pagar")).correct).toBe(false);
    expect(g("U80.L01.a14", "Ya lo leí todo con calma. Hay que pagar la renta antes del día 5 de cada mes, porque si no nos cobran un 10 % más cada vez.").correct).toBe(false);
  });

  test("youth and social-media Spanish, for recognition", () => {
    expect(g("U80.L02.a04", "El sábado a las 8.").correct).toBe(true);
    expect(g("U80.L02.a05", "Porque su mamá no lo deja salir hasta que entregue el proyecto.").correct).toBe(true);
    expect(g("U80.L02.a06", "Porque le da vergüenza.").correct).toBe(true);
    expect(g("U80.L02.a06", "Porque ve un oso.").correct).toBe(false);
    expect(g("U80.L02.a07", "Los de suadero le encantan; los del lugar nuevo son caros y sin sabor.").correct).toBe(true);
    expect(g("U80.L02.a08", "Por favor, no lleguen tarde.").correct).toBe(true);
    expect(g("U80.L02.a08", "Porfa no lleguen tarde.").correct).toBe(false);
    expect(g("U80.L02.a09", "No te preocupes, te ayudo el viernes.").correct).toBe(true);
    expect(g("U80.L02.a10", "¿Nos vemos en mi departamento el fin de semana?").correct).toBe(true);
    expect(g("U80.L02.a11", "Excelente").correct).toBe(true);
    expect(g("U80.L02.a12", "Doña Chayo, quiere decir que está difícil, porque su mamá no le da permiso de salir.").correct).toBe(true);
    expect(g("U80.L02.a12", "Que su jefa del trabajo es muy estricta.").correct).toBe(false);
  });

  test("plain language keeps every obligation, deadline and consequence", () => {
    expect(c("U80.L03.a02", 1)).toMatchObject({ correct: false, errorTag: "claro-sigue-nominal" });
    expect(c("U80.L03.a03", 1)).toMatchObject({ correct: false, errorTag: "claro-cambia-sentido" });
    expect(g("U80.L03.a04", "Tienes que pagar la renta en los primeros cinco días de cada mes.").correct).toBe(true);
    expect(g("U80.L03.a04", "Paga la renta entre el día 1 y el 5 de cada mes.").correct).toBe(true);
    expect(g("U80.L03.a04", "Tienes que pagar la renta cada mes.")).toMatchObject({ correct: false, errorTag: "claro-omite-obligacion" });
    expect(g("U80.L03.a04", "El arrendatario queda obligado a efectuar el pago de la renta en los primeros cinco días de cada mes.").correct).toBe(false);
    expect(g("U80.L03.a05", "Si pagas tarde, pagas un 10 % más.").correct).toBe(true);
    expect(g("U80.L03.a05", "Si no pagas a tiempo, te cobran diez por ciento extra.").correct).toBe(true);
    expect(g("U80.L03.a05", "Si pagas tarde, pagas una multa.")).toMatchObject({ correct: false, errorTag: "claro-omite-obligacion" });
    expect(g("U80.L03.a06", "No puedes rentarle el departamento a otra persona sin permiso por escrito de la dueña.").correct).toBe(true);
    expect(g("U80.L03.a06", "No puedes rentarle el departamento a otra persona.")).toMatchObject({ correct: false, errorTag: "claro-omite-obligacion" });
    expect(g("U80.L03.a07", "Pueden tener una mascota pequeña o mediana.").correct).toBe(true);
    expect(g("U80.L03.a07", "Deben tener una mascota pequeña o mediana.")).toMatchObject({ correct: false, errorTag: "claro-cambia-sentido" });
    const plain =
      "Hola, vecinos. El martes 9 de marzo van a arreglar el techo del edificio y a limpiar la cisterna, así que no va a haber agua de las 8 de la mañana a las 6 de la tarde. Les sugerimos llenar cubetas y garrafones desde el lunes. Del 9 al 11 de marzo nadie podrá subir a la azotea ni tender ropa. Por favor, quiten de allá arriba sus macetas, bicicletas o cualquier otra cosa antes del lunes 8 a las 8 de la noche; si algo se queda, lo bajarán a la bodega y la administración no responde por eso. No se preocupen por el dinero: todo se paga con el fondo de reserva y nadie tiene que pagar nada extra. Para preguntas, la oficina de la administración abre de lunes a viernes de 10 a 2. Muchas gracias por su comprensión y su paciencia durante estos días de obra en el edificio. Cualquier duda, con gusto la resolvemos en la oficina.";
    expect(g("U80.L03.a08", plain).correct).toBe(true);
    // A missing fact, a legal formula or a copied run doesn't count.
    expect(g("U80.L03.a08", plain.replace("lo bajarán a la bodega", "lo tirarán")).correct).toBe(false);
    expect(g("U80.L03.a08", plain.replace("así que no va a haber agua", "se llevará a cabo la suspensión del suministro de agua")).correct).toBe(false);
    expect(g("U80.L03.a08", plain.replace("Les sugerimos llenar cubetas y garrafones desde el lunes.", "Se recomienda a los residentes almacenar agua con la debida anticipación.")).correct).toBe(false);
  });

  test("Unit 80 check", () => {
    expect(g("U80.L04.a02", "No, tiene que ir con un adulto.").correct).toBe(true);
    expect(g("U80.L04.a02", "Sí, puede entrar sola.").correct).toBe(false);
    expect(g("U80.L04.a03", "Pierdes tu lugar en el horario, pero puedes inscribirte otra vez el siguiente periodo.").correct).toBe(true);
    expect(g("U80.L04.a03", "Pierdes tu lugar.").correct).toBe(false);
    expect(g("U80.L04.a04", "No, se suspende y no se repone.").correct).toBe(true);
    expect(g("U80.L04.a05", "Se le quemó todo y le da vergüenza.").correct).toBe(true);
    expect(g("U80.L04.a06", "Es difícil conseguir chile pasilla en Monterrey.").correct).toBe(true);
    const poster =
      "Reglas de la alberca. Muestra tu credencial al entrar. Ponte gorra y un traje de baño sintético; con ropa de algodón no puedes nadar. Antes de meterte al agua, báñate. Si tienes menos de 12 años, ven con un adulto que se quede contigo toda la clase. No metas comida, bebidas ni cosas de vidrio. Con 3 faltas sin justificar en un mes pierdes tu horario, aunque luego puedes volver a inscribirte. Si hay tormenta, la clase se acaba y no se repone.";
    expect(g("U80.L04.a07", poster).correct).toBe(true);
    expect(g("U80.L04.a07", poster.replace("Muestra tu credencial al entrar. ", "")).correct).toBe(false);
    expect(g("U80.L04.a07", poster.replace("Antes de meterte al agua, báñate.", "Previo al ingreso, los usuarios quedan obligados a ducharse.")).correct).toBe(false);
  });
});

describe("grading in Unit 81", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });

  test("the future subjunctive is read as current Spanish", () => {
    expect(g("U81.L01.a04", "infrinja").correct).toBe(true);
    expect(g("U81.L01.a05", "paga").correct).toBe(true);
    expect(g("U81.L01.a05", "pague")).toMatchObject({ correct: false, errorTag: "si-subjuntivo" });
    expect(g("U81.L01.a06", "fuera")).toMatchObject({ correct: false, errorTag: "futuro-subj-produccion" });
    expect(g("U81.L01.a07", "haya").correct).toBe(true);
    expect(g("U81.L01.a10", "Todo socio que falte a tres asambleas, o que no pague su cuota, será dado de baja, salvo que justifique su ausencia.").correct).toBe(true);
    expect(g("U81.L01.a10", "Todo socio que faltara a tres asambleas, o que no cubriera su cuota, será dado de baja, salvo que justificara su ausencia.")).toMatchObject({ correct: false, errorTag: "futuro-subj-produccion" });
    expect(g("U81.L01.a11", "Que cuando visitas otro país tienes que adaptarte a sus costumbres.").correct).toBe(true);
    expect(g("U81.L01.a11", "Que hay que viajar mucho.").correct).toBe(false);
  });

  test("literary tenses: the pretérito anterior and -ra as a pluperfect", () => {
    expect(c("U81.L02.a03", 1)).toMatchObject({ correct: false, errorTag: "ra-pluscuamperfecto-lectura" });
    expect(g("U81.L02.a06", "En cuanto firmó, se arrepintió.").correct).toBe(true);
    expect(g("U81.L02.a07", "Apenas se habían ido los invitados, empezó a llover.").correct).toBe(true);
    expect(g("U81.L02.a08", "El edificio, que había albergado el cine de la colonia, hoy es un estacionamiento.").correct).toBe(true);
    expect(g("U81.L02.a08", "El edificio, que albergue el cine de la colonia, hoy es un estacionamiento.")).toMatchObject({ correct: false, errorTag: "ra-pluscuamperfecto-lectura" });
    expect(g("U81.L02.a09", "La casa donde nació el poeta es hoy un museo.").correct).toBe(true);
    expect(g("U81.L02.a09", "La casa donde naciera el poeta es hoy un museo.").correct).toBe(false);
    expect(g("U81.L02.a10", "Quien había sido presidente del club murió ayer.").correct).toBe(true);
    expect(g("U81.L02.a11", "Era el cine de los domingos de toda la colonia; hoy es un estacionamiento.").correct).toBe(true);
    expect(g("U81.L02.a12", "Se quedó sentada, nadie quería salir.").correct).toBe(true);
    expect(g("U81.L02.a13", "Porque suena más literario y elegante en un periódico.").correct).toBe(true);
  });

  test("-ra and -se: both correct, except in politeness and as a pluperfect", () => {
    expect(c("U81.L03.a03", 1)).toMatchObject({ correct: false, errorTag: "se-cortesia" });
    expect(g("U81.L03.a04", "esperase").correct).toBe(true);
    expect(g("U81.L03.a06", "fuésemos").correct).toBe(true);
    expect(g("U81.L03.a06", "fuesemos").correct).toBe(true);
    expect(g("U81.L03.a09", "llamaras").correct).toBe(true);
    expect(c("U81.L03.a11", 1)).toMatchObject({ correct: false, errorTag: "se-pluscuamperfecto" });
    expect(g("U81.L03.a12", "Porque es una forma de cortesía, como un condicional, y eso solo lo hace -ra.").correct).toBe(true);
    expect(g("U81.L03.a13", "Mi abuela quería que yo estudiase medicina. Me pedía que leyese todas las noches y que no saliera con mis amigos. Si hubiera sabido lo que iba a pasar, no habría insistido tanto.").correct).toBe(true);
    expect(g("U81.L03.a13", "Mi abuela quería que yo estudiara medicina. Me pedía que leyese todas las noches y que no saliera con mis amigos. Si hubiera sabido lo que iba a pasar, no habría insistido tanto.").correct).toBe(false);
  });

  test("Unit 81 check", () => {
    expect(g("U81.L04.a02", "desee").correct).toBe(true);
    expect(g("U81.L04.a03", "devuelva").correct).toBe(true);
    expect(g("U81.L04.a04", "falta").correct).toBe(true);
    expect(g("U81.L04.a04", "falte")).toMatchObject({ correct: false, errorTag: "si-subjuntivo" });
    expect(g("U81.L04.a05", "Sea cual sea su condición").correct).toBe(true);
    expect(g("U81.L04.a06", "Que nunca iba a regresar, justo al cerrar la puerta.").correct).toBe(true);
    expect(g("U81.L04.a07", "Que había sido de sus abuelos.").correct).toBe(true);
    expect(g("U81.L04.a08", "Que alguien la llamara.").correct).toBe(true);
    expect(g("U81.L04.a09", "estuviera").correct).toBe(true);
    expect(g("U81.L04.a10", "trajese").correct).toBe(true);
  });
});

describe("grading in Unit 82", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });

  test("figures read literally are tagged, and explanations need the figurative sense", () => {
    expect(c("U82.L01.a04", 1)).toMatchObject({ correct: false, errorTag: "figura-literal" });
    expect(c("U82.L01.a08", 1)).toMatchObject({ correct: false, errorTag: "figura-literal" });
    expect(g("U82.L01.a11", "Que sus manos están duras por tantos años de trabajo.").correct).toBe(true);
    expect(g("U82.L01.a11", "Que usa guantes.").correct).toBe(false);
    expect(g("U82.L01.a14", "La gente de la ciudad, que no sabe quién trabajó toda la noche.").correct).toBe(true);
    expect(g("U82.L01.a14", "El cronista desayuna.").correct).toBe(false);
  });

  test("the street needs two declared metaphors and a metonymy", () => {
    const street = "Mi calle es una cinta gris que nunca se calla (metáfora). Desde temprano la esquina pide tortas y café (metonimia), y en la tarde los coches son hormigas impacientes que no avanzan (metáfora). En la noche todo se calma y se oyen los perros.";
    expect(g("U82.L01.a15", street).correct).toBe(true);
    expect(g("U82.L01.a15", street.replace(" (metonimia)", "")).correct).toBe(false);
  });

  test("chiasmus and the wedding lines", () => {
    expect(g("U82.L02.a12", "vivir").correct).toBe(true);
    expect(g("U82.L02.a14", "piensa").correct).toBe(true);
    expect(g("U82.L02.a15", "Que se busquen en las buenas y se busquen todavía más en las malas (paralelismo). Hoy no termina nada, hoy empieza todo.").correct).toBe(true);
    // A declared antithesis with no opposites in it does not count.
    expect(g("U82.L02.a15", "Que se quieran mucho, que se quieran bonito y que se rían juntos (antítesis).").correct).toBe(false);
  });

  test("the flat paragraph rewritten needs a repeated structure and opposites", () => {
    expect(g("U82.L03.a05", "Por tres meses el café tuvo ruido en vez de música, polvo en vez de aroma. Hoy vuelve la música y vuelve el aroma: lo cerrado ahora está abierto.").correct).toBe(true);
    expect(g("U82.L03.a05", "El café estuvo cerrado tres meses por la remodelación. Hubo mucho polvo y mucho ruido. Ahora ya está terminado y los clientes pueden volver.").correct).toBe(false);
  });

  test("the toast: three figures, the visible ones real, opening and closing tied", () => {
    const toast = find("U82.L03.a06") as { answers: string[] };
    const model = toast.answers[0];
    const mine = model.replace("Hace tres meses, estas mesas estaban", "Hace apenas tres meses, estas mesas viejas estaban").replace("Levantemos el café", "Levantemos la taza");
    expect(g("U82.L03.a06", mine).correct).toBe(true);
    // Closing that no longer returns to the opening image.
    const noTie = mine.replace(/Hace tres meses, estas mesas tenían polvo;[\s\S]*$/, "Gracias a todos por venir esta tarde y por su cariño de siempre, que es lo que importa: ¡salud!");
    expect(g("U82.L03.a06", noTie).correct).toBe(false);
    // A declared rhetorical question with no question in it.
    const fakeQuestion = mine.replace("¿Quién de ustedes no ha pasado", "Muchos de ustedes han pasado").replace("con un poco de miedo? (pregunta", "con un poco de miedo. (pregunta").replace("¿y si no vuelve a abrir?", "y si no vuelve a abrir.");
    expect(g("U82.L03.a06", fakeQuestion).correct).toBe(false);
  });

  test("the check: anaphora and a question, and a closing with two figures", () => {
    expect(g("U82.L04.a05", "Que se pierde muchísimo.").correct).toBe(true);
    expect(g("U82.L04.a07", "En el mercado saben tu nombre, en el mercado te regalan fruta, en el mercado te apartan lo mejor. ¿Y en el supermercado? Nadie te mira.").correct).toBe(true);
    expect(g("U82.L04.a07", "En el mercado saben tu nombre y te regalan fruta. En el supermercado nadie te mira.").correct).toBe(false);
    const closing = (find("U82.L04.a08") as { answers: string[] }).answers[0].replace("Hace un año", "Hace apenas un año");
    expect(g("U82.L04.a08", closing).correct).toBe(true);
    // A declared anaphora with no repeated opening.
    expect(g("U82.L04.a08", closing.replace("Vengan a comprar, vengan a platicar, vengan a enseñarles", "Compren, platiquen, enséñenles").replace(/ni las marchantas[^(]*\(enumeración\)/, "las marchantas, los diableros y los vecinos firmaron cartas al municipio y pintaron letreros")).correct).toBe(false);
  });
});
describe("grading in Unit 83", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });
  const model = (id: string) => (find(id) as { answers: string[] }).answers[0];

  test("three readers: every version keeps every fact and its own form of address", () => {
    expect(c("U83.L01.a04", 1)).toMatchObject({ correct: false, errorTag: "estilo-igual" });
    const official = model("U83.L01.a07").replace("Sin otro particular", "Sin más por el momento");
    expect(g("U83.L01.a07", official).correct).toBe(true);
    // A version that loses the Sunday hours.
    expect(g("U83.L01.a07", official.replace(" y por primera vez dará servicio los domingos, de 10:00 a 14:00 horas", "")).correct).toBe(false);
    // tú slipping into the official letter.
    expect(g("U83.L01.a07", official.replace("le envío un cordial saludo", "te mando un saludo")).correct).toBe(false);
    const poster = model("U83.L01.a09").replace("¡Hola, lector o lectora!", "¡Hola, lectores!");
    expect(g("U83.L01.a09", poster).correct).toBe(true);
    expect(g("U83.L01.a09", poster.replace("Ven con tu familia", "Venga usted con su familia")).correct).toBe(false);
  });

  test("the two versions each carry both dates", () => {
    const two = model("U83.L01.a05").replace("¡Regresamos más bonitos que nunca!", "¡Volvemos pronto!");
    expect(g("U83.L01.a05", two).correct).toBe(true);
    expect(g("U83.L01.a05", two.replace("Del 1 de marzo al 31 de mayo el mercado cierra", "Pronto el mercado cierra")).correct).toBe(false);
  });

  test("a chronicle shows scenes, a dialogue and declared figures, and is saved in the Journal", () => {
    expect(c("U83.L02.a07", 1)).toMatchObject({ correct: false, errorTag: "cronica-sin-escena" });
    expect(c("U83.L02.a08", 1)).toMatchObject({ correct: false, errorTag: "cronica-opinion" });
    const chronicle = find("U83.L02.a11");
    expect(chronicle).toMatchObject({ activityType: "JO", maxChars: 8000 });
    const mine = model("U83.L02.a11").replace("A las siete de la mañana", "A las siete y media de la mañana");
    expect(g("U83.L02.a11", mine).correct).toBe(true);
    // No dialogue left.
    const silent = mine.replace(/ —[^—]*—[^—]*—[^.]*\./g, ".").replace(/Le pregunto[^.]*\./, "").replace(/me explica que/, "cree que").replace(/me dice/g, "piensa");
    expect(g("U83.L02.a11", silent).correct).toBe(false);
    expect(g("U83.L02.a10", "En este texto voy a hablar de mi ciudad, que es muy bonita y tiene muchas cosas interesantes. ".repeat(6)).correct).toBe(false);
  });

  test("a revision needs three changes with their reasons", () => {
    const revised = model("U83.L03.a07").replace("abre a las siete", "abre a las seis y media");
    expect(g("U83.L03.a07", revised).correct).toBe(true);
    expect(g("U83.L03.a07", revised.replace(/Cambios:.*$/, "Cambios: quité palabras y cambié otras.")).correct).toBe(false);
    expect(find("U83.L03.a08")).toMatchObject({ activityType: "JO" });
  });

  test("the check: the fair for two readers, a scene and a revision", () => {
    const post = model("U83.L04.a03").replace("¡Nos vemos en la plaza!", "¡Ahí nos vemos!");
    expect(g("U83.L04.a03", post).correct).toBe(true);
    expect(g("U83.L04.a03", post.replace("La entrada es libre.", "")).correct).toBe(false);
    const scene = model("U83.L04.a04").replace("A las diez en punto", "A las diez y cinco");
    expect(g("U83.L04.a04", scene).correct).toBe(true);
    const revised = model("U83.L04.a05").replace("tres días", "tres días seguidos");
    expect(g("U83.L04.a05", revised).correct).toBe(true);
    expect(g("U83.L04.a05", revised.replace("llenó la plaza tres días seguidos", "estuvo muy padre y muy padre")).correct).toBe(false);
  });
});
describe("grading in Unit 84", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });
  const model = (id: string) => (find(id) as { answers: string[] }).answers[0];

  test("translating by sense: calques are caught", () => {
    expect(g("U84.L01.a07", "Le informamos que su póliza de gastos médicos vence el 31 de marzo.").correct).toBe(true);
    expect(g("U84.L01.a07", "Por favor sea aconsejado que su póliza expira el 31 de marzo.").correct).toBe(false);
    expect(g("U84.L01.a08", "Para renovar su cobertura, debe tramitarla en línea antes de esa fecha.").correct).toBe(true);
    expect(g("U84.L01.a08", "Para renovar su cobertura, debe aplicar en línea antes de esa fecha.").correct).toBe(false);
    expect(g("U84.L01.a10", "Eventualmente, la prima podría aumentar.")).toMatchObject({ correct: false, errorTag: "calco-traduccion" });
    expect(g("U84.L01.a10", "A la larga, el costo del seguro puede subir.").correct).toBe(true);
    expect(g("U84.L01.a11", "Entendemos que esto puede ser una molestia.").correct).toBe(true);
  });

  test("the message to señora Ortega keeps the four facts, in usted, without calques", () => {
    const msg = model("U84.L01.a14").replace("Un abrazo, Hana", "Saludos, Hana");
    expect(g("U84.L01.a14", msg).correct).toBe(true);
    expect(g("U84.L01.a14", msg.replace(/500/g, "cierta cantidad de")).correct).toBe(false);
    expect(g("U84.L01.a14", msg.replace("con el tiempo el costo", "eventualmente el costo")).correct).toBe(false);
    expect(g("U84.L01.a14", msg.replace("Si quiere seguir", "Si quieres seguir").replace("tiene que renovarla", "tienes que renovarla")).correct).toBe(false);
  });

  test("interpreting in the first person; ahorita is not always right now", () => {
    expect(c("U84.L02.a02", 1)).toMatchObject({ correct: false, errorTag: "interpretacion-tercera-persona" });
    expect(c("U84.L02.a03", 1)).toMatchObject({ correct: false, errorTag: "ahorita-literal" });
    expect(g("U84.L02.a07", "¿Tres semanas cada plato? Es muy lento. Los necesito para el 1 de mayo.").correct).toBe(true);
    expect(g("U84.L02.a07", "Dice que tres semanas por plato es demasiado lento y que los necesita para el 1 de mayo.")).toMatchObject({ correct: false, errorTag: "interpretacion-tercera-persona" });
    expect(g("U84.L02.a10", "I can give you each plate for 350 pesos if you pay half upfront.").correct).toBe(true);
    expect(g("U84.L02.a10", "He says that each plate is 350 pesos if you pay half upfront.").correct).toBe(false);
    expect(g("U84.L02.a13", "Don't worry: in Mexico «ahorita» doesn't always mean right now, it often means in a little while. The contract will be in your email tonight.").correct).toBe(true);
  });

  test("the C2.1 course check", () => {
    expect(g("U84.L03.a04", "sea quien sea").correct).toBe(true);
    expect(g("U84.L03.a05", "había vivido").correct).toBe(true);
    expect(g("U84.L03.a05", "viva")).toMatchObject({ correct: false, errorTag: "ra-pluscuamperfecto-lectura" });
    expect(g("U84.L03.a06", "fuera").correct).toBe(true);
    const tom = model("U84.L03.a09").replace("Welcome, Tom!", "Hi Tom, welcome!");
    expect(g("U84.L03.a09", tom).correct).toBe(true);
    expect(g("U84.L03.a09", tom.replace(/Third[^.]*\./, "")).correct).toBe(false);
    const poster = model("U84.L03.a10").replace("Reglas del condominio.", "Reglas de Jacarandas.");
    expect(g("U84.L03.a10", poster).correct).toBe(true);
    expect(g("U84.L03.a10", poster.replace("No hagas ruido fuerte", "Queda prohibido generar ruido")).correct).toBe(false);
    const two = model("U84.L03.a11").replace("yo llevo los tamales", "yo llevo el café");
    expect(g("U84.L03.a11", two).correct).toBe(true);
    expect(g("U84.L03.a11", two.replace("El sábado 12 de abril lavamos", "El sábado lavamos")).correct).toBe(false);
  });
});



describe("grading in Unit 85", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });
  const model = (id: string) => (find(id) as { answers: string[] }).answers[0];

  test("accents: place and a reason, never a ranking", () => {
    expect(g("U85.L01.a08", "Del norte, de Sonora: la ch suena como sh.").correct).toBe(true);
    expect(g("U85.L01.a08", "Del centro, de la capital.").correct).toBe(false);
    expect(g("U85.L01.a09", "De Veracruz: se come la s final.").correct).toBe(true);
    expect(g("U85.L01.a10", "De Yucatán, porque dice pam en vez de pan.").correct).toBe(true);
    expect(c("U85.L01.a06", 1)).toMatchObject({ correct: false, errorTag: "variedad-jerarquia" });
  });

  test("regional words: understood, and Mexican hasta", () => {
    expect(g("U85.L02.a04", "me dio un aventón").correct).toBe(true);
    expect(g("U85.L02.a04", "me dio un regalo").correct).toBe(false);
    expect(g("U85.L02.a08", "de inmediato").correct).toBe(true);
    expect(g("U85.L02.a09", "Abre a las diez.").correct).toBe(true);
    expect(g("U85.L02.a09", "Antes de las diez, porque a las diez cierra.")).toMatchObject({ correct: false, errorTag: "hasta-sentido" });
    const cousin = model("U85.L02.a13");
    expect(g("U85.L02.a13", cousin.replace(/camioneta/, "troca")).correct).toBe(false);
  });

  test("Indigenous languages are languages", () => {
    expect(g("U85.L03.a07", "Porque tiene su propia gramática y literatura, y la ley lo reconoce como lengua nacional desde 2003.").correct).toBe(true);
    expect(g("U85.L03.a07", "Porque es más antiguo.").correct).toBe(false);
    expect(c("U85.L03.a04", 1)).toMatchObject({ correct: false, errorTag: "lengua-dialecto" });
    const dialect = model("U85.L03.a11");
    expect(g("U85.L03.a11", `${dialect} Los que dicen dialecto hablan mal.`).correct).toBe(false);
  });

  test("the unit check", () => {
    expect(g("U85.L04.a05", "en una troca").correct).toBe(false);
    expect(g("U85.L04.a06", "cocinado bajo tierra").correct).toBe(true);
    expect(g("U85.L04.a07", "Antes de las once, porque a las once cierra.")).toMatchObject({ correct: false, errorTag: "hasta-sentido" });
    expect(g("U85.L04.a09", "En España dicen pajita y no popote, y tomate en vez de jitomate.").correct).toBe(true);
    expect(g("U85.L04.a09", "En España dicen popote.").correct).toBe(false);
  });
});

describe("grading in Unit 86", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });

  test("another variety is never corrected as an error", () => {
    expect(c("U86.L01.a02", 1)).toMatchObject({ correct: false, errorTag: "variedad-error" });
    expect(c("U86.L01.a11", 1)).toMatchObject({ correct: false, errorTag: "variedad-error" });
    expect(c("U86.L02.a02", 1)).toMatchObject({ correct: false, errorTag: "variedad-error" });
    expect(c("U86.L03.a03", 1)).toMatchObject({ correct: false, errorTag: "variedad-error" });
    expect(c("U86.L04.a06", 1)).toMatchObject({ correct: false, errorTag: "registro" });
  });

  test("said in Mexican Spanish: Mexican words in, the other variety's out", () => {
    expect(g("U86.L01.a12", "Se me olvidó el cel en el coche").correct).toBe(true);
    expect(g("U86.L01.a12", "Se me olvidó el móvil en el carro").correct).toBe(false);
    expect(g("U86.L01.a14", "¡Va! Nos vemos en mi depa y nos tomamos un jugo, ¡qué chido!").correct).toBe(true);
    expect(g("U86.L01.a14", "¡Vale! Nos vemos en mi depa y nos tomamos un jugo, ¡qué chido!").correct).toBe(false);
    expect(g("U86.L02.a10", "Vino con su jeva en el camión.").correct).toBe(false);
    expect(g("U86.L03.a10", "Ven, mira: vos sabes que tienes que venir").correct).toBe(false);
    expect(g("U86.L03.a11", "Oye, conseguí trabajo y me compré una pluma nueva.").correct).toBe(true);
    // Mexican «mira» and «trae» are not the voseo «mirá» and «traé».
    expect(g("U86.L03.a13", "Oye, ¿vienes el domingo a la alberca? Toma el camión de la avenida y bájate en la esquina. Trae tu pluma, que vamos a anotar los nombres del torneo. Avísame si puedes, porfa.").correct).toBe(true);
    expect(g("U86.L03.a13", "Che, ¿vienes el domingo a la alberca? Toma el camión de la avenida y bájate en la esquina. Trae tu pluma, que vamos a anotar los nombres del torneo. Avísame si puedes, porfa.").correct).toBe(false);
    expect(g("U86.L05.a13", "Devuélveme la llamada cuando llegue la cuenta.").correct).toBe(true);
    expect(g("U86.L05.a13", "Llámame para atrás cuando llegue la cuenta.").correct).toBe(false);
    expect(g("U86.L06.a08", "Les aparto lugar.").correct).toBe(true);
  });

  test("open answers: tact, tú, and the content", () => {
    expect(g("U86.L01.a15", "Nuria, no pasa nada. En tu país coger es un verbo de todos los días, pero aquí en México tiene un sentido vulgar y por eso se rieron. Mejor di tomar el camión y todos te van a entender.").correct).toBe(true);
    expect(g("U86.L01.a15", "Nuria, no pasa nada. En España coger es normal, pero aquí es vulgar. Mejor diga tomar el camión, usted me entiende, así todos le van a entender bien.").correct).toBe(false);
    expect(g("U86.L02.a08", "Que salió hace poco y ya casi llega.").correct).toBe(true);
    expect(g("U86.L02.a08", "Que va a salir más tarde.").correct).toBe(false);
    expect(g("U86.L04.a13", "¡Sale, Héctor! A las dos te espero afuera del hotel y nos vamos a comer pupusas. ¿Vos querés que invite?").correct).toBe(false);
    expect(g("U86.L06.a02", "De España, porque usa vosotros: venís y os.").correct).toBe(true);
    expect(g("U86.L06.a07", "De Estados Unidos: dice parqueé la troca y mezcla inglés.").correct).toBe(true);
    expect(g("U86.L06.a11", "Claro que sí, Florencia, te presto una pluma. Y me encantaría ir a cenar con ustedes esta noche.").correct).toBe(true);
    expect(g("U86.L06.a11", "Claro que sí, Florencia, te presto una pluma. ¿Vos sabés a qué hora es la cena?").correct).toBe(false);
    expect(g("U86.L06.a12", "Hola, Lucía, gracias por guardarnos sitio. Mañana llego a la sesión de las 10 sin falta.").correct).toBe(false);
  });
});

describe("grading in Unit 87", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });
  const model = (id: string) => (find(id) as { answers: string[] }).answers[0];

  test("analysis, not opinion", () => {
    expect(c("U87.L01.a05", 1)).toMatchObject({ correct: false, errorTag: "actitud-postura" });
    expect(g("U87.L01.a07", "Creo que exagera y que no tiene razón.")).toMatchObject({ correct: false, errorTag: "actitud-postura" });
    expect(g("U87.L01.a07", "Que existe una forma correcta de hablar y que la lengua es un patrimonio.").correct).toBe(true);
    expect(g("U87.L01.a07", "Que existe una forma correcta, pero creo que exagera.").correct).toBe(false);
    expect(g("U87.L01.a11", "Haiga: es antigua, pero quedó estigmatizada por quién la usaba.").correct).toBe(true);
    const haiga = model("U87.L01.a12").replace("Más tarde", "Con los siglos");
    expect(g("U87.L01.a12", haiga).correct).toBe(true);
    expect(g("U87.L01.a12", `${haiga} En mi opinión, deberíamos aceptarla.`).correct).toBe(false);
    expect(g("U87.L01.a12", haiga.replace("con menos estudios", "ignorantes")).correct).toBe(false);
  });

  test("loanwords and calques", () => {
    expect(c("U87.L02.a07", 1)).toMatchObject({ correct: false, errorTag: "prestamo-calco" });
    const grandma = model("U87.L02.a14").replace("¿sale?", "¿va?");
    expect(g("U87.L02.a14", grandma).correct).toBe(true);
    expect(g("U87.L02.a14", grandma.replace("a la plaza", "al mall")).correct).toBe(false);
    expect(g("U87.L02.a14", grandma.replace(/ Lo que se pierde[^.]*\./, "")).correct).toBe(false);
  });

  test("the reflective essay (rubric E)", () => {
    const essay = model("U87.L03.a05").replace("Me lo pregunté por primera vez", "Me lo pregunté una vez");
    expect(g("U87.L03.a05", essay).correct).toBe(true);
    // One source only: Ríos and Quique removed.
    expect(g("U87.L03.a05", essay.replace("Paula Ríos le responde", "Otra columnista le responde").replace("con Quique Garza", "de Mil voces").replace("Quique dice", "Él dice")).correct).toBe(false);
    // A closed thesis instead of an open ending.
    expect(g("U87.L03.a05", essay.replace(/¿Será que[^?]*\?$/, "Queda demostrado que la identidad es el idioma en el que una se atreve a equivocarse.")).correct).toBe(false);
    // No nuance.
    expect(g("U87.L03.a05", essay.replace("Ahora bien, Paula", "Paula").replace("No obstante, la", "La").replace(", sin que eso signifique que", ", y no quiero")).correct).toBe(false);
    expect(g("U87.L03.a03", "¿Soy otra persona cuando hablo japonés?").correct).toBe(true);
    expect(g("U87.L03.a03", "Todos deben aprender dos lenguas.").correct).toBe(false);
  });

  test("the unit check", () => {
    expect(g("U87.L04.a05", "Mensajear es una palabra formada en español con -ear; textear es un préstamo del inglés.").correct).toBe(true);
    expect(g("U87.L04.a05", "Los dos son calcos.").correct).toBe(false);
    const para = model("U87.L04.a07").replace("Cuando leí el hilo", "Al leer el hilo");
    expect(g("U87.L04.a07", para).correct).toBe(true);
    expect(g("U87.L04.a07", para.replace(/Brandon, por su parte,[^.]*\./, "").replace("Rogelio ve", "Un comentarista ve")).correct).toBe(false);
  });
});

describe("grading in Unit 88", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });
  const model = (id: string) => (find(id) as { answers: string[] }).answers[0];
  // The rubric's own rules, without the guard against copying the model (as in "C1 model answers").
  const rule = (id: string, text: string) => {
    const m = model(id);
    const pattern = find(id).pattern!.split(notCopy(m)).join("").split(noCopyFrom(m)).join("");
    const tidy = text.normalize("NFC").replace(/[“”«»"]/g, "").replace(/…/g, "...").replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").trim().replace(/[.!]+$/, "").trim();
    return new RegExp(pattern, "iu").test(tidy);
  };

  test("referents, not the literal reading", () => {
    expect(c("U88.L01.a06", 1)).toMatchObject({ correct: false, errorTag: "referente-literal" });
    expect(g("U88.L01.a10", "Que doña Chayo fue a la Basílica.")).toMatchObject({ correct: false, errorTag: "referente-literal" });
    expect(g("U88.L01.a10", "Que perdió su lugar porque se levantó.").correct).toBe(true);
    expect(g("U88.L01.a11", "Celebró la Independencia.")).toMatchObject({ correct: false, errorTag: "referente-literal" });
    expect(g("U88.L01.a11", "Se quejó muy fuerte.").correct).toBe(true);
    expect(g("U88.L01.a13", model("U88.L01.a13").replace("Es una broma", "Es un chiste")).correct).toBe(true);
    expect(c("U88.L02.a02", 1)).toMatchObject({ correct: false });
  });

  test("satire read as satire", () => {
    expect(c("U88.L03.a02", 1)).toMatchObject({ correct: false, errorTag: "ironia-literal" });
    expect(g("U88.L03.a06", "Da consejos para que los funcionarios contesten mejor.")).toMatchObject({ correct: false, errorTag: "ironia-literal" });
    expect(g("U88.L03.a06", "Critica a los funcionarios que hablan sin decir nada.").correct).toBe(true);
    const advice = model("U88.L03.a11").replace("lejana, redonda", "muy lejana y redonda");
    expect(g("U88.L03.a11", advice).correct).toBe(true);
    expect(g("U88.L03.a11", advice.replace("prometa", "promete").replace("no se preocupe", "no te preocupes")).correct).toBe(false);
    expect(g("U88.L03.a11", `${advice} Como hace Sheinbaum.`).correct).toBe(false);
  });

  test("the cultural commentary (rubric H)", () => {
    const mural = model("U88.L04.a04").replace("A primera vista", "Al primer vistazo");
    expect(rule("U88.L04.a04", mural)).toBe(true);
    expect(g("U88.L04.a04", mural).correct).toBe(false); // six words in a row from the model
    // No context: the year and the painter removed.
    expect(rule("U88.L04.a04", mural.replace(/desde 1987[^.]*\. Lo pintó Rosa Tejeda[^.]*\. Hay que situarlo en esa época/, "desde hace mucho. Hay que mirarlo con calma").replace("Los muralistas de la primera mitad del siglo XX", "Otros muralistas").replace("la pintora", "quien lo hizo").replace("posó para la pintora", "posó para el mural").replace("Tejeda pintó manos", "Hay manos").replace("Tejeda, en cambio, pintó", "Aquí, en cambio, aparecen"))).toBe(false);
    // One observation only.
    expect(rule("U88.L04.a04", mural.replace("Lo que llama la atención, en primer lugar, es", "Se ve").replace("En segundo lugar, la", "La").replace("Por otra parte, el", "El"))).toBe(false);
    expect(g("U88.L04.a03", "Es una canción de 1955 que compuso un músico de Veracruz para una película de la Época de Oro. Hay que situarla en los años en que la radio llevaba la música jarocha a todo el país y las orquestas tocaban en los salones de baile.").correct).toBe(true);
    expect(g("U88.L04.a03", "Es una canción muy bonita que me gusta mucho y que oigo cuando voy en el camión con mis amigos de la escuela, porque tiene un ritmo alegre que nos pone de buen humor a todos los que vamos dentro.").correct).toBe(false);
  });

  test("the C2.2 course check", () => {
    expect(g("U88.L05.a02", "De Monterrey: dice troca y raite.").correct).toBe(true);
    expect(g("U88.L05.a05", "Porque Quique traicionó a México.")).toMatchObject({ correct: false, errorTag: "referente-literal" });
    expect(g("U88.L05.a07", "Que los ciudadanos deben ser más pacientes.")).toMatchObject({ correct: false, errorTag: "ironia-literal" });
    const reflection = model("U88.L05.a10").replace("Al principio pensé", "Primero pensé");
    expect(g("U88.L05.a10", reflection).correct).toBe(true);
    expect(g("U88.L05.a10", reflection.replace(/\?$/, "").replace(/ Quizá por eso[^.]*\.?$/, " Por eso la sobremesa dura tanto.")).correct).toBe(false);
    const short = model("U88.L05.a11").replace("La historia es sencilla", "El argumento es sencillo");
    expect(rule("U88.L05.a11", short)).toBe(true);
    expect(rule("U88.L05.a11", short.replace(/¿Dónde se juntan[^?]*\?/, "Los vecinos ya no se juntan."))).toBe(false); // no figure of its own
  });
});

describe("grading in Unit 89", () => {
  const find = (id: string) => activities.find(({ a }) => a.id === id)!.a as GradedActivity;
  const g = (id: string, text: string) => grade(find(id), { kind: "type", text });
  const c = (id: string, choice: number) => grade(find(id), { kind: "choice", choice });
  const model = (id: string) => (find(id) as { answers: string[] }).answers[0];
  // The rubric's own rules, without the guard against copying the model (as in "C1 model answers").
  const rule = (id: string, text: string) => {
    const m = model(id);
    const pattern = find(id).pattern!.split(notCopy(m)).join("").split(noCopyFrom(m)).join("");
    const tidy = text.normalize("NFC").replace(/[“”«»"]/g, "").replace(/…/g, "...").replace(/\s+/g, " ").replace(/\s*,\s*/g, ", ").trim().replace(/[.!]+$/, "").trim();
    return new RegExp(pattern, "iu").test(tidy);
  };

  test("research questions and notes", () => {
    expect(c("U89.L01.a02", 1)).toMatchObject({ correct: false, errorTag: "pregunta-amplia" });
    expect(c("U89.L01.a04", 1)).toMatchObject({ correct: false, errorTag: "nota-copia" });
    const notes = model("U89.L01.a10").replace("sin herir", "sin lastimar a nadie");
    expect(g("U89.L01.a10", notes).correct).toBe(true);
    // Four sources are not five notes; a sentence copied from the article is nota-copia.
    expect(g("U89.L01.a10", notes.replace(/6\. Barrios.*$/, "").replace("5. Barrios", "5. Él")).correct).toBe(false);
    expect(g("U89.L01.a10", `${notes} Ochoa: la terminación -ito no siempre achica: también suaviza.`).correct).toBe(false);
    expect(g("U89.L01.a11", model("U89.L01.a11").replace("con calma", "despacio")).correct).toBe(true);
    expect(g("U89.L01.a11", model("U89.L01.a11").replace(/¿[^?]*\?/, "el tema de ahorita.")).correct).toBe(false);
  });

  test("interview: open questions and reported speech", () => {
    expect(c("U89.L02.a02", 1)).toMatchObject({ correct: false, errorTag: "pregunta-cerrada" });
    const questions = model("U89.L02.a05").replace("todavía no la entiende", "no la entiende");
    expect(g("U89.L02.a05", questions).correct).toBe(true);
    expect(g("U89.L02.a05", questions.replace("¿Quién se la enseñó? ", "")).correct).toBe(false);
    expect(g("U89.L02.a07", "era").correct).toBe(true);
    expect(g("U89.L02.a07", "es").correct).toBe(true);
    expect(g("U89.L02.a07", "fuera")).toMatchObject({ correct: false, errorTag: "cita-modo" });
    expect(g("U89.L02.a08", "preguntara").correct).toBe(true);
    expect(g("U89.L02.a08", "pregunte")).toMatchObject({ correct: false, errorTag: "correlacion-presente-subj" });
    expect(g("U89.L02.a08", "preguntaba")).toMatchObject({ correct: false, errorTag: "cita-modo" });
    expect(g("U89.L02.a09", "fueramos").correct).toBe(true);
    expect(g("U89.L02.a09", "seamos")).toMatchObject({ correct: false, errorTag: "correlacion-presente-subj" });
    expect(g("U89.L02.a10", "explica")).toMatchObject({ correct: false, errorTag: "correlacion-tiempos" });
    const report = model("U89.L02.a11").replace("tiene su ciencia", "tiene mucha ciencia");
    expect(g("U89.L02.a11", report).correct).toBe(true);
    // Always «dijo que»: cita-repetida.
    const flat = report.replace("me contó", "me dijo").replace("me explicó", "me dijo").replace("aseguró", "dijo").replace("aclaró", "dijo");
    expect(g("U89.L02.a11", flat).correct).toBe(false);
  });

  test("the final project: sources, the interview, two figures", () => {
    expect(c("U89.L03.a02", 1)).toMatchObject({ correct: false, errorTag: "cita-sin-fuente" });
    expect(c("U89.L03.a03", 1)).toMatchObject({ correct: false, errorTag: "retorica-exceso" });
    const project = model("U89.L03.a04");
    expect(rule("U89.L03.a04", project)).toBe(true);
    expect(g("U89.L03.a04", project.replace("Esperé veinte minutos", "Esperé casi veinte minutos")).correct).toBe(false); // derived from the model
    // Without sources named in a citing frame, or without the interview reported.
    expect(rule("U89.L03.a04", project.replace(/Según Marta Ochoa/g, "Para una autora").replace(/Como cuenta Barrios/g, "En otra columna"))).toBe(false);
    expect(rule("U89.L03.a04", project.replace("Me contó que", "Ella").replace("me explicó que", "y").replace("aclaró que", "dijo:"))).toBe(false);
    // Only one figure left (the antithesis «Antes…; hoy…»): no question, no declared figure.
    const oneFigure = project.replace(/¿[^?]*\?/g, "Esa fue mi duda.").replace(" (metáfora)", "");
    expect(rule("U89.L03.a04", oneFigure)).toBe(false);
    // A question brings it back to two.
    expect(rule("U89.L03.a04", oneFigure.replace("descifrar.", "descifrar. ¿Quién me lo iba a decir?"))).toBe(true);
    expect(rule("U89.L03.a04", project.split(" ").slice(0, 600).join(" "))).toBe(false);
    const revision = model("U89.L03.a05").replace("sonaba forzada", "sonaba falsa");
    expect(g("U89.L03.a05", revision).correct).toBe(true);
    expect(g("U89.L03.a05", "Cambié el título. Quité tres adjetivos. Añadí un nombre. Moví una cita al final del texto, y eso fue todo lo que hice en la revisión de mi proyecto final, que ya estaba bastante bien desde el principio.").correct).toBe(false);
  });

  test("the C2 level check", () => {
    expect(g("U89.L04.a03", "acredite").correct).toBe(true);
    expect(g("U89.L04.a03", "acreditará")).toMatchObject({ correct: false, errorTag: "futuro-subj-lectura" });
    expect(g("U89.L04.a04", "construya")).toMatchObject({ correct: false, errorTag: "ra-pluscuamperfecto-lectura" });
    expect(g("U89.L04.a06", "Explica cómo organizar la inauguración de una banqueta.")).toMatchObject({ correct: false, errorTag: "ironia-literal" });
    expect(g("U89.L04.a06", "A los políticos que inauguran obras para la foto.").correct).toBe(true);
    const essay = model("U89.L04.a09");
    expect(rule("U89.L04.a09", essay)).toBe(true);
    expect(rule("U89.L04.a09", essay.replace("Ahora bien, eso", "Eso"))).toBe(false);
    expect(rule("U89.L04.a09", essay.replace("Antes buscaba una sola respuesta; ahora prefiero", "Prefiero"))).toBe(false);
    expect(g("U89.L04.a10", model("U89.L04.a10").replace("welcome to the market", "welcome")).correct).toBe(true);
    expect(g("U89.L04.a10", model("U89.L04.a10").replace(/If you pay late.*$/, "Keep your receipts.")).correct).toBe(false);
    const plain = model("U89.L04.a11").replace("en cualquier momento", "cuando sea");
    expect(g("U89.L04.a11", plain).correct).toBe(true);
    expect(g("U89.L04.a11", plain.replace("Si debes más de tres meses", "Si el adeudo excediere de tres meses")).correct).toBe(false);
    const pilar = model("U89.L04.a12").replace("nomás guarda", "solo guarda");
    expect(g("U89.L04.a12", pilar).correct).toBe(true);
    expect(g("U89.L04.a12", pilar.replace("Hola, Pilar", "Hola, maja. Vosotros")).correct).toBe(false);
    expect(g("U89.L04.a13", model("U89.L04.a13").replace("y ya", "nada más")).correct).toBe(true);
    expect(g("U89.L04.a13", model("U89.L04.a13").replace("y ya", "nada más").replace("Tranquilo", "Che, tranquilo")).correct).toBe(false);
    expect(g("U89.L04.a14", model("U89.L04.a14").replace("otro lugar", "un lugar")).correct).toBe(true);
    expect(g("U89.L04.a14", model("U89.L04.a14").replace("otro lugar", "un lugar").replace("naranjas", "chinas")).correct).toBe(false);
  });
});
