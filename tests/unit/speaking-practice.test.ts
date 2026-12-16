// Speaking practice in lessons (template review fix 3): read-aloud (LV) and
// say-it (DV) steps. Practice only until the voice check is validated (M6).
import { describe, expect, test } from "vitest";
import { LESSONS } from "~/lib/curriculum";
import { SPEAK_CRITERIA } from "~/lib/pronunciation/criteria";
import { countsForMastery, type EvidenceEvent } from "~/lib/vocabulary/mastery";
import type { SpeakActivity } from "~/lib/curriculum/types";

const speaks = LESSONS.flatMap(({ lesson }) =>
  lesson.activities.filter((a): a is SpeakActivity => a.kind === "speak").map((a) => ({ lesson, a })),
);

describe("speaking practice in lessons", () => {
  test("A1 and A2 lessons give the learner something to say out loud", () => {
    const lessons = new Set(speaks.map((s) => s.lesson.id));
    expect(lessons.size).toBeGreaterThanOrEqual(30);
    for (const id of ["U02.L01", "U02.L07", "U03.L06", "U05.L08", "U06.L02", "U11.L04", "U14.L06", "U25.L01"]) expect(lessons).toContain(id);
  });

  test("every step is LV (read aloud) or DV (from memory), with 1–3 known criteria", () => {
    for (const { a } of speaks) {
      expect(["LV", "DV"]).toContain(a.activityType);
      expect(a.direction).toBe("productiva");
      expect(a.criteria.length).toBeGreaterThanOrEqual(1);
      expect(a.criteria.length).toBeLessThanOrEqual(3);
      for (const c of a.criteria) expect(SPEAK_CRITERIA[c]).toBeDefined();
      expect(a.text.trim()).not.toBe("");
    }
  });

  test("say-it steps hide the model until the learner has spoken", () => {
    const dv = speaks.filter(({ a }) => a.activityType === "DV");
    expect(dv.length).toBeGreaterThan(5);
    for (const { a } of dv) expect(a.recall).toBe(true);
  });

  test("a speaking step comes before the wrap-up and never counts toward mastery yet (M6)", () => {
    for (const { lesson, a } of speaks) {
      expect(lesson.activities.at(-1)?.kind).toBe("wrapup");
      expect(lesson.activities.indexOf(a)).toBeLessThan(lesson.activities.length - 1);
      const event = { activityType: a.activityType, direction: "productiva", independent: true, result: "correcto", createdAt: new Date() } as unknown as EvidenceEvent;
      expect(countsForMastery(event, undefined)).toBe(false);
      expect(countsForMastery(event, undefined, { voiceValidated: true })).toBe(true);
    }
  });
});
