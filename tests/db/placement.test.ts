// The check to skip Pre-A1 (D3) against a real Postgres: answers are graded on
// the server and saved as ordinary evidence, the place is saved after every
// answer, a part ends early once its result is clear, and finishing it moves
// the one recommended next lesson past the units placed out of, without
// writing any mastery and without locking anything.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const placement = await import("~/server/placement.server");
const lessons = await import("~/server/lessons.server");
const practice = await import("~/server/practice.server");
const { resetProgressData } = await import("~/server/progress.server");
const { PLACEMENT_ID, PLACEMENT_ITEMS } = await import("~/lib/curriculum/placement");

let tdb: TestDatabase;
beforeAll(async () => {
  tdb = await startTestDatabase();
});
afterAll(async () => {
  await tdb.stop();
});
beforeEach(async () => {
  await tdb.clear();
  newBrowser();
});

const DAY = "2026-12-01";
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows);

/** A right answer for an item (own-words items: their example). */
const right = (id: string) => PLACEMENT_ITEMS.find((x) => x.item.id === id)!.item.answers[0];

async function answer(activityId: string, text: string) {
  return placement.submitPlacementAnswerData({ activityId, response: { kind: "type", text }, helpUsed: false, localDate: DAY });
}

/** Answers from the saved place to the end; `wrong` items get a wrong answer. Returns the ids actually asked. */
async function takeCheck(wrong: string[] = []): Promise<string[]> {
  const asked: string[] = [];
  let { position } = await placement.getPlacementSessionData();
  while (position !== null) {
    const id = PLACEMENT_ITEMS[position].item.id;
    asked.push(id);
    const r = await answer(id, wrong.includes(id) ? "no sé" : right(id));
    expect(r.correct, id).toBe(!wrong.includes(id));
    position = r.nextIndex;
  }
  return asked;
}

describe("the check to skip Pre-A1", () => {
  test("a new learner gets the items without answers, at the start; reading creates nothing", async () => {
    const session = await placement.getPlacementSessionData();
    expect(session.position).toBe(0);
    expect(session.placement).toMatchObject({ status: "none", inProgress: false, assumedUnits: [] });
    expect(session.items).toHaveLength(PLACEMENT_ITEMS.length);
    expect(session.parts).toHaveLength(6);
    const json = JSON.stringify(session.items);
    expect(json).not.toContain('"answers"');
    expect(json).not.toContain('"explanation"');
    expect(json).not.toContain('"pattern"');
    expect(session.next!.lesson.slug).toBe("u01-l01");
    expect(cookieJar.size).toBe(0);
    expect(await q(`SELECT * FROM learners`)).toHaveLength(0);
  });

  test("each answer is one honest evidence event, and the place is saved (pause and resume)", async () => {
    const first = PLACEMENT_ITEMS[0].item;
    const r = await answer(first.id, right(first.id));
    expect(r).toMatchObject({ correct: true, countsTowardMastery: true, recorded: true, nextIndex: 1, partEndedEarly: false });
    const events = await q(`SELECT lesson_id, activity_id, activity_type, result, help_used, concept_id FROM evidence_events`);
    expect(events).toEqual([
      { lesson_id: PLACEMENT_ID, activity_id: first.id, activity_type: first.activityType, result: "correcto", help_used: false, concept_id: first.concept },
    ]);
    // Leaving and coming back resumes at the next item.
    const session = await placement.getPlacementSessionData();
    expect(session.position).toBe(1);
    expect(session.placement).toMatchObject({ status: "en-curso", inProgress: true, assumedUnits: [] });
    // A retried request for the same item is graded but not stored twice.
    const again = await answer(first.id, right(first.id));
    expect(again).toMatchObject({ recorded: false, nextIndex: 1 });
    expect(await q(`SELECT * FROM evidence_events`)).toHaveLength(1);
    // Nothing is placed out halfway through.
    expect((await lessons.getNextLessonData(cookieJar.get("sobremesa_learner")!))!.lesson.slug).toBe("u01-l01");
  });

  test("a wrong answer that settles a part ends it early and moves to the next part", async () => {
    const r = await answer("PA.SALTO.b1.i1", "ormiga");
    expect(r).toMatchObject({ correct: false, partEndedEarly: true, feedback: expect.stringContaining("silent") });
    expect(PLACEMENT_ITEMS[r.nextIndex!].item.id).toBe("PA.SALTO.b2.i1");
    const [event] = await q(`SELECT result, error_tag FROM evidence_events`);
    expect(event).toEqual({ result: "incorrecto", error_tag: "h-omitida" });
  });

  test("all right: Tu camino starts at A1, Pre-A1 is placed out (still open), and no mastery is written", async () => {
    const asked = await takeCheck();
    expect(asked).toHaveLength(PLACEMENT_ITEMS.length);
    const learnerId = cookieJar.get("sobremesa_learner")!;
    const session = await placement.getPlacementSessionData();
    expect(session.position).toBeNull();
    expect(session.placement.status).toBe("terminada");
    expect(session.placement.parts.every((p) => p.achieved)).toBe(true);
    expect(session.next!.lesson.slug).toBe("u10-l01");

    const path = await lessons.getPathData(learnerId);
    expect(path.nextUnitSlug).toBe("u10");
    expect(path.units.filter((u) => u.assumed).map((u) => u.slug)).toEqual(["u01", "u02", "u03", "u04", "u05", "u06", "u07", "u08", "u09"]);
    // Still open: the lesson and unit load as usual.
    expect(await lessons.getLessonSessionData("u01-l01")).not.toBeNull();
    expect(await lessons.getUnitOverviewData("u01")).toMatchObject({ assumed: true, nextSlug: "u01-l01" });
    // Repaso points to the same next lesson.
    expect((await practice.getPracticeSessionData()).nextLesson!.slug).toBe("u10-l01");

    // Honest evidence: one success per concept on one day is never mastery.
    const mastered = await q(`SELECT * FROM concept_state WHERE learner_id = $1 AND mastered_at IS NOT NULL`, [learnerId]);
    expect(mastered).toHaveLength(0);
    expect(await q(`SELECT lesson_id, status, current_activity, times_completed FROM lesson_progress`)).toEqual([
      { lesson_id: PLACEMENT_ID, status: "terminada", current_activity: null, times_completed: 1 },
    ]);
  });

  test("a part not reached recommends its own units, not Unit 1", async () => {
    // Part 2 (syllables and accent marks) not achieved: Units 3–4 stay on the recommendation.
    await takeCheck(["PA.SALTO.b2.i1"]);
    const session = await placement.getPlacementSessionData();
    expect(session.placement.parts.find((p) => p.id === "b2")).toMatchObject({ achieved: false, answered: 1 });
    expect(session.placement.assumedUnits).toEqual(["U01", "U02", "U05", "U06", "U07", "U08", "U09"]);
    expect(session.next!.unitNumber).toBe(3);
  });

  test("taking it again keeps the earlier result until a part is redone; the new result then replaces it", async () => {
    await takeCheck();
    await placement.restartPlacementData();
    let session = await placement.getPlacementSessionData();
    expect(session.position).toBe(0);
    expect(session.placement).toMatchObject({ status: "terminada", inProgress: true });
    expect(session.next!.lesson.slug).toBe("u10-l01"); // earlier result still stands
    // Redo part 1 with a slip: only Units 1, 2 and 5 come back.
    const r = await answer("PA.SALTO.b1.i1", "ormiga");
    expect(r.partEndedEarly).toBe(true);
    session = await placement.getPlacementSessionData();
    expect(session.placement.parts.find((p) => p.id === "b1")!.achieved).toBe(false);
    expect(session.next!.lesson.slug).toBe("u01-l01");
    // Finish the retake (everything else right).
    await takeCheck();
    session = await placement.getPlacementSessionData();
    expect(session.position).toBeNull();
    expect((await q(`SELECT times_completed FROM lesson_progress`))[0].times_completed).toBe(2);
  });

  test("resetting progress clears the check too", async () => {
    await takeCheck();
    await resetProgressData();
    const session = await placement.getPlacementSessionData();
    expect(session.position).toBe(0);
    expect(session.placement.status).toBe("none");
    expect(session.next!.lesson.slug).toBe("u01-l01");
  });

  test("unknown items and malformed answers are refused", async () => {
    await expect(answer("PA.SALTO.b9.i9", "x")).rejects.toThrow(/Unknown activity/);
    await expect(
      placement.submitPlacementAnswerData({ activityId: "PA.SALTO.b1.i1", response: { kind: "choice", choice: 0 }, helpUsed: false, localDate: DAY }),
    ).rejects.toThrow();
    expect(await q(`SELECT * FROM evidence_events`)).toHaveLength(0);
  });
});
