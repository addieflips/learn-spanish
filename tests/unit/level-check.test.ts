// The A1 level check (U15.L12) reports skill by skill with the 80 % pass mark:
// its parts match the lesson, no counted item is multiple choice (M9), and the
// result rules work for one run and across retakes.
import { describe, expect, test } from "vitest";
import { LESSONS } from "~/lib/curriculum";
import { A1_LEVEL_CHECK, levelCheckFor, LEVEL_CHECKS_BY_LEVEL, levelCheckFromEvents, levelCheckFromRun } from "~/lib/curriculum/level-check";
import { isGraded } from "~/lib/curriculum/types";

const lesson = LESSONS.find((l) => l.lesson.id === "U15.L12")!.lesson;
const graded = lesson.activities.filter(isGraded);
const run = (wrong: string[] = []) =>
  A1_LEVEL_CHECK.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
const byPart = (results: { id: string; achieved: boolean | null }[]) => Object.fromEntries(results.map((r) => [r.id, r.achieved]));

describe("A1 level check content", () => {
  test("every graded activity of U15.L12 counts for exactly one skill", () => {
    const counted = A1_LEVEL_CHECK.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(graded.map((a) => a.id).sort());
  });

  test("no counted item is multiple choice (M9)", () => {
    for (const a of graded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 7 items, writing 2, interaction 4; listening and speaking don't count yet", () => {
    expect(A1_LEVEL_CHECK.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 7],
      ["escritura", 2],
      ["interaccion", 4],
    ]);
    expect(A1_LEVEL_CHECK.pending.map((p) => p.english)).toEqual(["Listening", "Speaking"]);
    expect(levelCheckFor("U15.L12")).toBe(A1_LEVEL_CHECK);
    expect(levelCheckFor("U15.L11")).toBeUndefined();
  });
});

describe("A1 level check result", () => {
  test("all right: every counted skill Logrado", () => {
    expect(byPart(levelCheckFromRun(A1_LEVEL_CHECK, run()))).toEqual({ lectura: true, escritura: true, interaccion: true });
  });

  test("80 %: one reading miss is still Logrado (6 of 7), two is not", () => {
    expect(byPart(levelCheckFromRun(A1_LEVEL_CHECK, run(["U15.L12.a03"]))).lectura).toBe(true);
    expect(byPart(levelCheckFromRun(A1_LEVEL_CHECK, run(["U15.L12.a03", "U15.L12.a07"]))).lectura).toBe(false);
  });

  test("small parts need every item: one miss in writing or interaction is Todavía no, the others unaffected", () => {
    const r = byPart(levelCheckFromRun(A1_LEVEL_CHECK, run(["U15.L12.a10", "U15.L12.a13"])));
    expect(r).toEqual({ lectura: true, escritura: false, interaccion: false });
  });

  test("a part with an unanswered item has no result yet", () => {
    const partial = run().filter((r) => r.activityId !== "U15.L12.a14");
    const r = levelCheckFromRun(A1_LEVEL_CHECK, partial);
    expect(byPart(r).interaccion).toBeNull();
    expect(r.find((p) => p.id === "lectura")).toMatchObject({ correct: 7, total: 7, achieved: true });
  });

  test("across runs the latest settled attempt counts per skill", () => {
    const ev = (wrong: string[]) => run(wrong).map((r) => ({ activity_id: r.activityId, correct: r.correct }));
    // First run: writing missed. Retake: writing right, but interaction stops after its first (wrong) answer.
    const retake = ev([]).filter((e) => e.activity_id <= "U15.L12.a11").map((e) => (e.activity_id === "U15.L12.a11" ? { ...e, correct: false } : e));
    const r = byPart(levelCheckFromEvents(A1_LEVEL_CHECK, [...ev(["U15.L12.a09"]), ...retake]));
    expect(r).toEqual({ lectura: true, escritura: true, interaccion: false });
    // Never taken: no result.
    expect(byPart(levelCheckFromEvents(A1_LEVEL_CHECK, []))).toEqual({ lectura: null, escritura: null, interaccion: null });
  });
});

describe("A2.1 course check content", () => {
  const check = levelCheckFor("U20.L08")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U20.L08")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U20.L08 counts for exactly one skill, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 4, writing 8, interaction 2, reported as A2.1", () => {
    expect(check.level).toBe("A2.1");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 4],
      ["escritura", 8],
      ["interaccion", 2],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U20.L08.a06"])))).toEqual({ lectura: true, escritura: true, interaccion: true });
    expect(byPart(levelCheckFromRun(check, run(["U20.L08.a06", "U20.L08.a07"]))).escritura).toBe(false);
  });
});

describe("A2.2 course check content", () => {
  const check = levelCheckFor("U25.L06")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U25.L06")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U25.L06 counts for exactly one skill, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 4, writing 8, interaction 2, reported as A2.2", () => {
    expect(check.level).toBe("A2.2");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 4],
      ["escritura", 8],
      ["interaccion", 2],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U25.L06.a06"])))).toEqual({ lectura: true, escritura: true, interaccion: true });
    expect(byPart(levelCheckFromRun(check, run(["U25.L06.a14"]))).interaccion).toBe(false);
  });
});

describe("A2.3 course check content", () => {
  const check = levelCheckFor("U30.L06")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U30.L06")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U30.L06 counts for exactly one skill, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 5, writing 7, interaction 2, reported as A2.3", () => {
    expect(check.level).toBe("A2.3");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 5],
      ["escritura", 7],
      ["interaccion", 2],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U30.L06.a07"])))).toEqual({ lectura: true, escritura: true, interaccion: true });
    expect(byPart(levelCheckFromRun(check, run(["U30.L06.a14"]))).interaccion).toBe(false);
  });
});

describe("A2 level check content", () => {
  const check = levelCheckFor("U31.L04")!;
  const checkLesson = LESSONS.find((l) => l.lesson.id === "U31.L04")!.lesson;
  const graded = checkLesson.activities.filter(isGraded);

  test("every graded activity of U31.L04 counts for exactly one skill, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(graded.map((a) => a.id).sort());
    for (const a of graded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 5, writing 7, interaction 2, reported as A2, listening and speaking pending", () => {
    expect(check.level).toBe("A2");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 5],
      ["escritura", 7],
      ["interaccion", 2],
    ]);
    expect(check.pending.map((p) => p.english)).toEqual(["Listening", "Speaking"]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U31.L04.a02"])))).toEqual({ lectura: true, escritura: true, interaccion: true });
    expect(byPart(levelCheckFromRun(check, run(["U31.L04.a02", "U31.L04.a03"]))).lectura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U31.L04.a08", "U31.L04.a09"]))).escritura).toBe(false);
  });

  test("Progreso shows the highest level check first", () => {
    expect(LEVEL_CHECKS_BY_LEVEL.map((c) => c.level)).toEqual(["C2", "C1", "B2", "B1", "A2", "A1"]);
  });
});

describe("B1.1 course check content", () => {
  const check = levelCheckFor("U36.L04")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U36.L04")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U36.L04 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("comprehension 7, writing 7, reported as B1.1, one miss per part still Logrado", () => {
    expect(check.level).toBe("B1.1");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 7],
      ["escritura", 7],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U36.L04.a05", "U36.L04.a14"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U36.L04.a14", "U36.L04.a15"]))).escritura).toBe(false);
  });
});

describe("B1.2 course check content", () => {
  const check = levelCheckFor("U41.L05")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U41.L05")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U41.L05 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("comprehension 8, writing 6, reported as B1.2, one miss per part still Logrado", () => {
    expect(check.level).toBe("B1.2");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 8],
      ["escritura", 6],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U41.L05.a04", "U41.L05.a15"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U41.L05.a14", "U41.L05.a15"]))).escritura).toBe(false);
  });
});

describe("B1.3 course check content", () => {
  const check = levelCheckFor("U46.L05")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U46.L05")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U46.L05 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("comprehension 7, writing 7, reported as B1.3, one miss per part still Logrado", () => {
    expect(check.level).toBe("B1.3");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 7],
      ["escritura", 7],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U46.L05.a05", "U46.L05.a15"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U46.L05.a09", "U46.L05.a15"]))).escritura).toBe(false);
  });
});

describe("B1 level check content", () => {
  const check = levelCheckFor("U47.L04")!;
  const checkLesson = LESSONS.find((l) => l.lesson.id === "U47.L04")!.lesson;
  const graded = checkLesson.activities.filter(isGraded);

  test("every graded activity of U47.L04 counts for exactly one skill, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(graded.map((a) => a.id).sort());
    for (const a of graded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 6, writing 1, interaction 5, reported as B1, listening and speaking pending", () => {
    expect(check.level).toBe("B1");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 6],
      ["escritura", 1],
      ["interaccion", 5],
    ]);
    expect(check.pending.map((p) => p.english)).toEqual(["Listening", "Speaking"]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U47.L04.a02", "U47.L04.a09"])))).toEqual({ lectura: true, escritura: true, interaccion: true });
    expect(byPart(levelCheckFromRun(check, run(["U47.L04.a02", "U47.L04.a03"]))).lectura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U47.L04.a08"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U47.L04.a10", "U47.L04.a11"]))).interaccion).toBe(false);
  });
});

describe("B2.1 course check content", () => {
  const check = levelCheckFor("U53.L05")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U53.L05")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U53.L05 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("comprehension 4, writing 10, reported as B2.1; 8 of 10 in writing is still Logrado", () => {
    expect(check.level).toBe("B2.1");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 4],
      ["escritura", 10],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U53.L05.a06", "U53.L05.a15"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U53.L05.a06", "U53.L05.a07", "U53.L05.a15"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U53.L05.a02"]))).lectura).toBe(false);
  });
});

describe("B2.2 course check content", () => {
  const check = levelCheckFor("U58.L04")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U58.L04")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U58.L04 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("comprehension 4, writing 10, reported as B2.2; 8 of 10 in writing is still Logrado", () => {
    expect(check.level).toBe("B2.2");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 4],
      ["escritura", 10],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U58.L04.a06", "U58.L04.a15"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U58.L04.a06", "U58.L04.a07", "U58.L04.a15"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U58.L04.a02"]))).lectura).toBe(false);
  });
});

describe("B2.3 course check content", () => {
  const check = levelCheckFor("U63.L05")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U63.L05")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U63.L05 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("comprehension 4, writing 10, reported as B2.3; 8 of 10 in writing is still Logrado", () => {
    expect(check.level).toBe("B2.3");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 4],
      ["escritura", 10],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U63.L05.a06", "U63.L05.a15"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U63.L05.a06", "U63.L05.a07", "U63.L05.a15"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U63.L05.a02"]))).lectura).toBe(false);
  });
});

describe("B2 level check content", () => {
  const check = levelCheckFor("U64.L04")!;
  const checkLesson = LESSONS.find((l) => l.lesson.id === "U64.L04")!.lesson;
  const graded = checkLesson.activities.filter(isGraded);

  test("every graded activity of U64.L04 counts for exactly one skill, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(graded.map((a) => a.id).sort());
    for (const a of graded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 5, writing 5, interaction 4, reported as B2, listening and speaking pending", () => {
    expect(check.level).toBe("B2");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 5],
      ["escritura", 5],
      ["interaccion", 4],
    ]);
    expect(check.pending.map((p) => p.english)).toEqual(["Listening", "Speaking"]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U64.L04.a02", "U64.L04.a07"])))).toEqual({ lectura: true, escritura: true, interaccion: true });
    expect(byPart(levelCheckFromRun(check, run(["U64.L04.a02", "U64.L04.a03"]))).lectura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U64.L04.a07", "U64.L04.a11"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U64.L04.a13"]))).interaccion).toBe(false);
  });
});

describe("C1.1 course check content", () => {
  const check = levelCheckFor("U69.L04")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U69.L04")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U69.L04 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 5, writing 9, reported as C1.1; 8 of 9 in writing is still Logrado, 7 of 9 is not", () => {
    expect(check.level).toBe("C1.1");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 5],
      ["escritura", 9],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U69.L04.a02", "U69.L04.a15"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U69.L04.a07", "U69.L04.a15"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U69.L04.a02", "U69.L04.a03"]))).lectura).toBe(false);
  });
});

describe("C1.2 course check content", () => {
  const check = levelCheckFor("U74.L04")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U74.L04")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U74.L04 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 5, writing 9, reported as C1.2; 8 of 9 in writing is still Logrado, 7 of 9 is not", () => {
    expect(check.level).toBe("C1.2");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 5],
      ["escritura", 9],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U74.L04.a02", "U74.L04.a15"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U74.L04.a07", "U74.L04.a15"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U74.L04.a02", "U74.L04.a03"]))).lectura).toBe(false);
  });
});

describe("C1.3 course check content", () => {
  const check = levelCheckFor("U78.L04")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U78.L04")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U78.L04 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 5, writing 6, reported as C1.3; 5 of 6 in writing is still Logrado, 4 of 6 is not", () => {
    expect(check.level).toBe("C1.3");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 5],
      ["escritura", 6],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U78.L04.a02", "U78.L04.a12"])))).toEqual({ lectura: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U78.L04.a07", "U78.L04.a12"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U78.L04.a02", "U78.L04.a03"]))).lectura).toBe(false);
  });
});

describe("C1 level check content", () => {
  const check = levelCheckFor("U79.L04")!;
  const checkLesson = LESSONS.find((l) => l.lesson.id === "U79.L04")!.lesson;
  const graded = checkLesson.activities.filter(isGraded);

  test("every graded activity of U79.L04 counts for exactly one skill, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(graded.map((a) => a.id).sort());
    for (const a of graded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 5, writing 5, interaction 2, reported as C1 and listed after C2; listening and speaking pending", () => {
    expect(check.level).toBe("C1");
    expect(LEVEL_CHECKS_BY_LEVEL[1]).toBe(check);
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 5],
      ["escritura", 5],
      ["interaccion", 2],
    ]);
    expect(check.pending.map((p) => p.english)).toEqual(["Listening", "Speaking"]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U79.L04.a02", "U79.L04.a07"])))).toEqual({ lectura: true, escritura: true, interaccion: true });
    expect(byPart(levelCheckFromRun(check, run(["U79.L04.a02", "U79.L04.a03"]))).lectura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U79.L04.a07", "U79.L04.a11"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U79.L04.a13"]))).interaccion).toBe(false);
  });
});

describe("C2.1 course check content", () => {
  const check = levelCheckFor("U84.L03")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U84.L03")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U84.L03 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading and language 7, mediation and writing 3, reported as C2.1", () => {
    expect(check.level).toBe("C2.1");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 7],
      ["mediacion", 3],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U84.L03.a02"])))).toEqual({ lectura: true, mediacion: true });
    expect(byPart(levelCheckFromRun(check, run(["U84.L03.a02", "U84.L03.a05"]))).lectura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U84.L03.a10"]))).mediacion).toBe(false);
  });
});

describe("C2.2 course check content", () => {
  const check = levelCheckFor("U88.L05")!;
  const courseLesson = LESSONS.find((l) => l.lesson.id === "U88.L05")!.lesson;
  const courseGraded = courseLesson.activities.filter(isGraded);

  test("every graded activity of U88.L05 counts for exactly one part, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(courseGraded.map((a) => a.id).sort());
    for (const a of courseGraded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("comprehension 8, writing 2, reported as C2.2; one miss in 8 is still Logrado, any miss in writing is not", () => {
    expect(check.level).toBe("C2.2");
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["comprension", 8],
      ["escritura", 2],
    ]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U88.L05.a02"])))).toEqual({ comprension: true, escritura: true });
    expect(byPart(levelCheckFromRun(check, run(["U88.L05.a02", "U88.L05.a07"]))).comprension).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U88.L05.a11"]))).escritura).toBe(false);
  });
});

describe("C2 level check content", () => {
  const check = levelCheckFor("U89.L04")!;
  const checkLesson = LESSONS.find((l) => l.lesson.id === "U89.L04")!.lesson;
  const graded = checkLesson.activities.filter(isGraded);

  test("every graded activity of U89.L04 counts for exactly one skill, none multiple choice", () => {
    const counted = check.parts.flatMap((p) => p.items);
    expect(new Set(counted).size).toBe(counted.length);
    expect([...counted].sort()).toEqual(graded.map((a) => a.id).sort());
    for (const a of graded) expect(a.kind, a.id).not.toBe("choice");
  });

  test("reading 7, writing 1, mediation 2, interaction 3, reported as C2 and listed first; listening and speaking pending", () => {
    expect(check.level).toBe("C2");
    expect(LEVEL_CHECKS_BY_LEVEL[0]).toBe(check);
    expect(check.parts.map((p) => [p.id, p.items.length])).toEqual([
      ["lectura", 7],
      ["escritura", 1],
      ["mediacion", 2],
      ["interaccion", 3],
    ]);
    expect(check.pending.map((p) => p.english)).toEqual(["Listening", "Speaking"]);
    const run = (wrong: string[]) => check.parts.flatMap((p) => p.items).map((activityId) => ({ activityId, correct: !wrong.includes(activityId) }));
    expect(byPart(levelCheckFromRun(check, run(["U89.L04.a02"])))).toEqual({ lectura: true, escritura: true, mediacion: true, interaccion: true });
    expect(byPart(levelCheckFromRun(check, run(["U89.L04.a02", "U89.L04.a05"]))).lectura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U89.L04.a09"]))).escritura).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U89.L04.a10"]))).mediacion).toBe(false);
    expect(byPart(levelCheckFromRun(check, run(["U89.L04.a13"]))).interaccion).toBe(false);
  });
});
