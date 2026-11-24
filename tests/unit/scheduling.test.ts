import { describe, expect, test } from "vitest";
import {
  MASTERED_BOX,
  MASTERY_MIN_RECALL_DAYS,
  RECOGNITION_MAX_BOX,
  isMastered,
  nextBox,
  scheduleReview,
  stageFor,
  type Rating,
  type ReviewInput,
  type StudyMode,
} from "~/lib/scheduling";

const base: ReviewInput = { box: null, isDue: true, recallDays: 0, isNewRecallDay: true, rating: "good", mode: "flip" };

/** Answer a card on `days` separate days, each time when it is due. */
function studyOverDays(days: number, rating: Rating, mode: StudyMode) {
  let box: number | null = null;
  let recallDays = 0;
  for (let i = 0; i < days; i += 1) {
    const out = scheduleReview({ box, isDue: true, recallDays, isNewRecallDay: true, rating, mode });
    box = out.box;
    recallDays = out.recallDays;
  }
  return { box: box ?? 0, recallDays };
}

describe("nextBox", () => {
  test("a miss always goes back to box 0", () => {
    for (let box = 0; box <= MASTERED_BOX; box += 1) expect(nextBox(box, "again")).toBe(0);
  });
  test("easy skips a box but never jumps into the top box", () => {
    expect(nextBox(0, "easy")).toBe(2);
    expect(nextBox(3, "easy")).toBe(MASTERED_BOX - 1);
    expect(nextBox(MASTERED_BOX - 1, "easy")).toBe(MASTERED_BOX);
  });
});

describe("scheduleReview", () => {
  test("a new card answered correctly from memory moves up and counts one recall day", () => {
    expect(scheduleReview(base)).toEqual({ box: 1, counted: true, recallDays: 1, restMinutes: 1440 });
  });

  test("answering a card again before it is due is practice: nothing moves", () => {
    const out = scheduleReview({ ...base, box: 2, isDue: false, recallDays: 1, rating: "easy" });
    expect(out).toEqual({ box: 2, counted: false, recallDays: 1, restMinutes: null });
  });

  test("a miss counts even during practice, and the card comes back in 10 minutes", () => {
    const out = scheduleReview({ ...base, box: 4, isDue: false, recallDays: 2, rating: "again" });
    expect(out).toMatchObject({ box: 0, counted: true, restMinutes: 10 });
  });

  test("multiple choice never adds recall days and never lifts a card past Asentado", () => {
    const out = studyOverDays(20, "easy", "choice");
    expect(out.box).toBe(RECOGNITION_MAX_BOX);
    expect(out.recallDays).toBe(0);
    expect(isMastered(out.box, out.recallDays)).toBe(false);
  });

  test("multiple choice does not pull down a card that recall already lifted", () => {
    const out = scheduleReview({ ...base, box: 4, recallDays: 2, mode: "choice" });
    expect(out).toMatchObject({ box: 4, counted: true, recallDays: 2 });
  });

  test("the top box needs recall on enough different days", () => {
    // Box 4 with too few recall days: held at box 4.
    const held = scheduleReview({ ...base, box: 4, recallDays: 1, isNewRecallDay: true });
    expect(held.recallDays).toBe(2);
    expect(held.box).toBe(MASTERED_BOX - 1);
    // A second answer the same day does not add a recall day.
    const sameDay = scheduleReview({ ...base, box: 4, recallDays: 2, isNewRecallDay: false });
    expect(sameDay.box).toBe(MASTERED_BOX - 1);
    // A third separate day earns it.
    const earned = scheduleReview({ ...base, box: 4, recallDays: 2, isNewRecallDay: true });
    expect(earned.box).toBe(MASTERED_BOX);
    expect(isMastered(earned.box, earned.recallDays)).toBe(true);
  });

  test("fastest honest path to mastery takes at least the minimum number of recall days", () => {
    for (let days = 1; days < MASTERY_MIN_RECALL_DAYS; days += 1) {
      const out = studyOverDays(days, "easy", "flip");
      expect(isMastered(out.box, out.recallDays)).toBe(false);
    }
    const out = studyOverDays(MASTERY_MIN_RECALL_DAYS, "easy", "flip");
    expect(isMastered(out.box, out.recallDays)).toBe(true);
  });

  test("steady 'got it' recall reaches mastery after five scheduled reviews", () => {
    expect(isMastered(...Object.values(studyOverDays(4, "good", "flip")) as [number, number])).toBe(false);
    expect(isMastered(...Object.values(studyOverDays(5, "good", "flip")) as [number, number])).toBe(true);
  });
});

describe("stageFor", () => {
  test("old progress in the top box without recall evidence shows as Sólido", () => {
    expect(stageFor(MASTERED_BOX, 1)).toBe(MASTERED_BOX - 1);
    expect(stageFor(MASTERED_BOX, MASTERY_MIN_RECALL_DAYS)).toBe(MASTERED_BOX);
    expect(stageFor(2, 0)).toBe(2);
  });
});
