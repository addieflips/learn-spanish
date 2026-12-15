// Typed review against a real Postgres: practice rounds and the lesson
// warm-up bring back due concepts through typed activities the learner has
// already reached, answers are graded on the server and saved as evidence
// without touching lesson positions, and nothing piles up after a break.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const practice = await import("~/server/practice.server");
const lessons = await import("~/server/lessons.server");
const { recordEvidence } = await import("~/server/evidence.server");
const { getHomeData } = await import("~/server/progress.server");
const { LESSONS, LESSONS_BY_ID } = await import("~/lib/curriculum");
const { ACTIVITY_TYPES } = await import("~/lib/vocabulary/mastery");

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
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows as Record<string, unknown>[]);
const learner = () => cookieJar.get("sobremesa_learner")!;
const HOUR = 3600000;

/** Starts a learner by answering one lesson activity (makes the cookie and the learner row). */
async function startLearner() {
  await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: DAY });
}

/** Marks a lesson finished, and records a right answer for each of its typed activities `daysAgo` days ago. */
async function finishLesson(lessonId: string, daysAgo = 2) {
  const { lesson } = LESSONS_BY_ID.get(lessonId)!;
  await q(
    `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
     VALUES ($1, $2, 'terminada', NULL, $3, now(), 1)
     ON CONFLICT (learner_id, lesson_id) DO UPDATE SET status = 'terminada', current_activity = NULL`,
    [learner(), lessonId, lesson.version],
  );
  const at = new Date(Date.now() - daysAgo * 24 * HOUR);
  for (const a of lesson.activities) {
    if (a.kind !== "type" || !practice.inPracticeBank(a)) continue;
    await recordEvidence(learner(), {
      conceptId: a.concept,
      direction: a.direction,
      activityType: a.activityType,
      result: "correcto",
      lessonId,
      activityId: a.id,
      localDay: at.toISOString().slice(0, 10),
      at,
    });
  }
}

function answerFor(ref: string): string {
  const entry = practice.practiceBank().byId.get(ref)!;
  return entry.activity.answers[0];
}

describe("the practice bank", () => {
  test("holds only typed activities that can count: no choice, copying, hints-only, speech or long texts", () => {
    const { byId } = practice.practiceBank();
    expect(byId.size).toBeGreaterThan(500);
    for (const entry of byId.values()) {
      const a = entry.activity;
      expect(a.kind).toBe("type");
      expect(a.model).toBeUndefined();
      expect(a.long).toBeFalsy();
      const type = ACTIVITY_TYPES[a.activityType];
      expect(type.counts).toBe(true);
      expect(type.spoken).toBeFalsy();
      expect(a.prompt).not.toMatch(/^(Same|Now|Then)\b|\babove\b/);
    }
  });

  test("leaves out steps that lean on the one before («Same message…»)", () => {
    const leaning = LESSONS.flatMap(({ lesson }) => lesson.activities).filter(
      (a) => a.kind === "type" && /^Same\b/.test(a.prompt),
    );
    expect(leaning.length).toBeGreaterThan(0);
    for (const a of leaning) expect(practice.practiceBank().byId.has(a.id)).toBe(false);
  });
});

describe("a practice round", () => {
  test("a new learner has nothing to review yet and is pointed to the first lesson; nothing is created", async () => {
    const session = await practice.getPracticeSessionData();
    expect(session).toEqual({ items: [], hasMaterial: false, nextLesson: { slug: "u01-l01", title: expect.any(String) }, sessionLength: "estandar" });
    expect(cookieJar.size).toBe(0);
    expect(await q(`SELECT * FROM learners`)).toHaveLength(0);
  });

  test("due concepts come back through typed activities from lessons already finished, with no answers sent", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    const session = await practice.getPracticeSessionData();
    expect(session.hasMaterial).toBe(true);
    expect(session.items.length).toBeGreaterThan(0);
    expect(session.items.length).toBeLessThanOrEqual(practice.PRACTICE_SIZE);
    for (const item of session.items) {
      expect(item.ref.startsWith("U06.L01.")).toBe(true);
      expect(item.reason).toBe("vencido");
      expect(item.activity.kind).toBe("type");
      expect(item.from).toMatchObject({ unitNumber: 6 });
    }
    // One item per concept in a round.
    const concepts = session.items.map((i) => practice.practiceBank().byId.get(i.ref)!.conceptId);
    expect(new Set(concepts).size).toBe(concepts.length);
    const json = JSON.stringify(session);
    expect(json).not.toContain('"answers"');
    expect(json).not.toContain('"explanation"');
    expect(json).not.toContain('"pattern"');
  });

  test("never previews a lesson still ahead: only steps already done in a lesson in progress", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    // In U06.L02, the learner has reached a09 (a07 and a08 done).
    await q(
      `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version) VALUES ($1, 'U06.L02', 'en-curso', 'U06.L02.a09', '1')`,
      [learner()],
    );
    const at = new Date(Date.now() - 2 * 24 * HOUR);
    for (const id of ["U06.L02.a07", "U06.L02.a10"]) {
      const a = practice.practiceBank().byId.get(id)!.activity;
      await recordEvidence(learner(), { conceptId: a.concept, direction: a.direction, activityType: a.activityType, result: "correcto", activityId: id, localDay: DAY, at });
    }
    const refs = (await practice.getPracticeSessionData()).items.map((i) => i.ref);
    expect(refs).toContain("U06.L02.a07");
    expect(refs).not.toContain("U06.L02.a10");
  });

  test("after a long break, a round is still 8 items, never a pile", async () => {
    await startLearner();
    for (const id of ["U06.L01", "U06.L02", "U06.L03", "U06.L04", "U06.L05", "U06.L06"]) await finishLesson(id, 60);
    const [{ n }] = await q(`SELECT count(*)::int AS n FROM concept_state WHERE learner_id = $1 AND due_at < now()`, [learner()]);
    expect(Number(n)).toBeGreaterThan(20);
    const session = await practice.getPracticeSessionData();
    expect(session.items).toHaveLength(practice.PRACTICE_SIZE);
  });

  test("with little due, the round tops up with extra practice on things not mastered yet", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    await finishLesson("U06.L02");
    // Only one concept is due; the rest rest until next week.
    await q(`UPDATE concept_state SET due_at = now() + interval '7 days' WHERE learner_id = $1`, [learner()]);
    const dueConcept = practice.practiceBank().byId.get("U06.L01.a07")!.conceptId;
    await q(`UPDATE concept_state SET due_at = now() - interval '1 hour' WHERE learner_id = $1 AND concept_id = $2`, [learner(), dueConcept]);
    const session = await practice.getPracticeSessionData();
    expect(session.items[0].reason).toBe("vencido");
    expect(session.items.slice(1).every((i) => i.reason === "extra")).toBe(true);
    expect(session.items.length).toBeGreaterThan(1);
  });

  test("something answered in the last half hour doesn't come back in the same sitting", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    const first = await practice.getPracticeSessionData();
    for (const item of first.items) {
      await practice.submitPracticeAnswerData({ ref: item.ref, response: { kind: "type", text: answerFor(item.ref) }, helpUsed: false, localDate: DAY });
    }
    const second = await practice.getPracticeSessionData();
    expect(second.items).toEqual([]);
    expect(second.hasMaterial).toBe(true);
  });
});

describe("repeated mistakes", () => {
  const daysAgo = (n: number) => new Date(Date.now() - n * 24 * HOUR);
  async function miss(ref: string, at: Date, errorTag?: string) {
    const a = practice.practiceBank().byId.get(ref)!.activity;
    await recordEvidence(learner(), {
      conceptId: a.concept, direction: a.direction, activityType: a.activityType, result: "incorrecto",
      activityId: ref, localDay: at.toISOString().slice(0, 10), at, ...(errorTag ? { errorTag } : {}),
    });
  }
  async function right(ref: string, at: Date) {
    const a = practice.practiceBank().byId.get(ref)!.activity;
    await recordEvidence(learner(), {
      conceptId: a.concept, direction: a.direction, activityType: a.activityType, result: "correcto",
      activityId: ref, localDay: at.toISOString().slice(0, 10), at,
    });
  }

  test("a word missed twice comes back early, and stops once it's right on two different days", async () => {
    await startLearner();
    await finishLesson("U06.L01", 10);
    const ref = "U06.L01.a07";
    const concept = practice.practiceBank().byId.get(ref)!.conceptId;
    await miss(ref, daysAgo(6));
    await miss(ref, daysAgo(5));
    await q(`UPDATE concept_state SET due_at = now() + interval '7 days' WHERE learner_id = $1`, [learner()]);
    const reasons = async () => {
      const items = (await practice.getPracticeSessionData()).items;
      return items.filter((i) => practice.practiceBank().byId.get(i.ref)!.conceptId === concept).map((i) => i.reason);
    };
    expect(await reasons()).toEqual(["refuerzo"]);
    // Right on one day: still open. Right on a second day: settled, back to its usual rest.
    await right(ref, daysAgo(3));
    await q(`UPDATE concept_state SET due_at = now() + interval '7 days' WHERE learner_id = $1`, [learner()]);
    expect(await reasons()).toEqual(["refuerzo"]);
    await right(ref, daysAgo(2));
    await q(`UPDATE concept_state SET due_at = now() + interval '7 days' WHERE learner_id = $1`, [learner()]);
    expect(await reasons()).not.toContain("refuerzo");
  });

  test("the same kind of mistake on different words brings back an activity that catches it", async () => {
    await startLearner();
    await finishLesson("U03.L07", 10);
    // One saludo-hora slip on each of two greetings: no word was missed twice.
    await miss("U03.L07.a06", daysAgo(4), "saludo-hora");
    await miss("U03.L07.a07", daysAgo(3), "saludo-hora");
    await q(`UPDATE concept_state SET due_at = now() + interval '7 days' WHERE learner_id = $1`, [learner()]);
    const items = (await practice.getPracticeSessionData()).items;
    expect(items.filter((i) => i.reason === "refuerzo")).toEqual([]);
    const patron = items.filter((i) => i.reason === "patron");
    expect(patron).toHaveLength(1); // one per kind of mistake, never a drill
    expect(practice.activityTags().get(patron[0].ref)).toContain("saludo-hora");
    // Not exposed to the page.
    expect(JSON.stringify(items)).not.toContain("saludo-hora");
  });

  test("valid variants are never treated as a mistake to work back in", async () => {
    await startLearner();
    await finishLesson("U03.L07", 10);
    await miss("U03.L07.a06", daysAgo(4), "variante-regional");
    await miss("U03.L07.a07", daysAgo(3), "variante-regional");
    await q(`UPDATE concept_state SET due_at = now() + interval '7 days' WHERE learner_id = $1`, [learner()]);
    const items = (await practice.getPracticeSessionData()).items;
    expect(items.some((i) => i.reason === "patron" || i.reason === "refuerzo")).toBe(false);
  });
});

describe("answering in review", () => {
  test("a right typed answer is one evidence event with its activity and no lesson; lesson positions don't move", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    const before = await q(`SELECT lesson_id, status, current_activity FROM lesson_progress ORDER BY lesson_id`);
    const ref = "U06.L01.a07";
    const result = await practice.submitPracticeAnswerData({ ref, response: { kind: "type", text: answerFor(ref) }, helpUsed: false, localDate: DAY });
    expect(result).toMatchObject({ correct: true, countsTowardMastery: true, recorded: true, recordedAs: "reading" });
    expect(result.explanation).toBeTruthy();
    const events = await q(`SELECT * FROM evidence_events WHERE activity_id = $1 AND lesson_id IS NULL`, [ref]);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({ activity_type: "TS", result: "correcto", help_used: false, direction: "productiva" });
    expect(await q(`SELECT lesson_id, status, current_activity FROM lesson_progress ORDER BY lesson_id`)).toEqual(before);
  });

  test("a due concept answered right moves its rest longer; a miss brings it back sooner, never to zero for one miss", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    const ref = "U06.L01.a07";
    const concept = practice.practiceBank().byId.get(ref)!.conceptId;
    await q(`UPDATE concept_state SET review_strength = 3, due_at = now() - interval '1 hour' WHERE concept_id = $1`, [concept]);
    await practice.submitPracticeAnswerData({ ref, response: { kind: "type", text: answerFor(ref) }, helpUsed: false, localDate: DAY });
    let [state] = await q(`SELECT review_strength FROM concept_state WHERE concept_id = $1 AND direction = 'productiva'`, [concept]);
    expect(state.review_strength).toBe(4);
    await q(`UPDATE concept_state SET due_at = now() - interval '1 hour' WHERE concept_id = $1`, [concept]);
    const miss = await practice.submitPracticeAnswerData({ ref, response: { kind: "type", text: "no sé" }, helpUsed: false, localDate: DAY });
    expect(miss).toMatchObject({ correct: false, countsTowardMastery: false });
    expect(miss.expected).toBe(answerFor(ref));
    [state] = await q(`SELECT review_strength FROM concept_state WHERE concept_id = $1 AND direction = 'productiva'`, [concept]);
    expect(state.review_strength).toBe(2);
  });

  test("answering before a concept is due is practice: its schedule doesn't change", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    const ref = "U06.L01.a07";
    const concept = practice.practiceBank().byId.get(ref)!.conceptId;
    await q(`UPDATE concept_state SET review_strength = 2, due_at = now() + interval '3 days' WHERE concept_id = $1`, [concept]);
    const [before] = await q(`SELECT review_strength, due_at FROM concept_state WHERE concept_id = $1 AND direction = 'productiva'`, [concept]);
    await practice.submitPracticeAnswerData({ ref, response: { kind: "type", text: answerFor(ref) }, helpUsed: false, localDate: DAY });
    const [after] = await q(`SELECT review_strength, due_at FROM concept_state WHERE concept_id = $1 AND direction = 'productiva'`, [concept]);
    expect(after).toEqual(before);
  });

  test("a hint makes it practice with help: saved, never counted", async () => {
    await startLearner();
    const ref = "U06.L01.a07";
    const result = await practice.submitPracticeAnswerData({ ref, response: { kind: "type", text: answerFor(ref) }, helpUsed: true, localDate: DAY });
    expect(result).toMatchObject({ correct: true, countsTowardMastery: false });
    const [event] = await q(`SELECT help_used FROM evidence_events WHERE activity_id = $1`, [ref]);
    expect(event.help_used).toBe(true);
  });

  test("activities outside the bank and answers that don't fit are refused, and nothing is saved", async () => {
    await startLearner();
    const choice = LESSONS.flatMap(({ lesson }) => lesson.activities).find((a) => a.kind === "choice")!;
    await expect(
      practice.submitPracticeAnswerData({ ref: choice.id, response: { kind: "choice", choice: 0 }, helpUsed: false, localDate: DAY }),
    ).rejects.toThrow(practice.PracticeError);
    await expect(
      practice.submitPracticeAnswerData({ ref: "U06.L01.a07", response: { kind: "choice", choice: 0 }, helpUsed: false, localDate: DAY }),
    ).rejects.toThrow(practice.PracticeError);
    await expect(
      practice.submitPracticeAnswerData({ ref: "U99.L01.a01", response: { kind: "type", text: "x" }, helpUsed: false, localDate: DAY }),
    ).rejects.toThrow(practice.PracticeError);
    expect(await q(`SELECT * FROM evidence_events WHERE lesson_id IS NULL`)).toHaveLength(0);
  });

  test("a review answer is a study day, counted with its answers", async () => {
    await startLearner();
    await practice.submitPracticeAnswerData({ ref: "U06.L01.a07", response: { kind: "type", text: answerFor("U06.L01.a07") }, helpUsed: false, localDate: "2026-12-03" });
    const home = await getHomeData();
    expect(home.streak.recent).toContainEqual({ day: "2026-12-03", reviews: 1 });
  });
});

describe("the lesson warm-up", () => {
  test("a fresh lesson warms up with 2–3 due items, never from the lesson itself", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    await finishLesson("U06.L02");
    const warmup = await practice.getWarmupData("u06-l03");
    expect(warmup.length).toBeGreaterThanOrEqual(practice.WARMUP_MIN_DUE);
    expect(warmup.length).toBeLessThanOrEqual(practice.WARMUP_SIZE);
    for (const item of warmup) expect(item.ref.startsWith("U06.L03.")).toBe(false);
    // Re-doing a finished lesson never reviews its own steps either.
    await q(`UPDATE lesson_progress SET current_activity = 'U06.L01.a01' WHERE lesson_id = 'U06.L01'`);
    for (const item of await practice.getWarmupData("u06-l01")) expect(item.ref.startsWith("U06.L01.")).toBe(false);
  });

  test("no warm-up with fewer than 2 due, for a new learner, or when a lesson is resumed", async () => {
    expect(await practice.getWarmupData("u01-l01")).toEqual([]);
    await startLearner();
    await finishLesson("U06.L01");
    await q(`INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version) VALUES ($1, 'U06.L02', 'en-curso', 'U06.L02.a05', '1')`, [learner()]);
    expect(await practice.getWarmupData("u06-l02")).toEqual([]);
    await q(`UPDATE concept_state SET due_at = now() + interval '1 day' WHERE learner_id = $1`, [learner()]);
    const dueConcept = practice.practiceBank().byId.get("U06.L01.a07")!.conceptId;
    await q(`UPDATE concept_state SET due_at = now() - interval '1 hour' WHERE learner_id = $1 AND concept_id = $2`, [learner(), dueConcept]);
    expect((await practice.getPracticeSessionData()).items[0].reason).toBe("vencido");
    expect(await practice.getWarmupData("u06-l03")).toEqual([]);
  });

  test("no second warm-up within the hour after reviewing", async () => {
    await startLearner();
    await finishLesson("U06.L01");
    await finishLesson("U06.L02");
    const warmup = await practice.getWarmupData("u06-l03");
    expect(warmup.length).toBeGreaterThan(0);
    await practice.submitPracticeAnswerData({ ref: warmup[0].ref, response: { kind: "type", text: answerFor(warmup[0].ref) }, helpUsed: false, localDate: DAY });
    expect(await practice.getWarmupData("u06-l03")).toEqual([]);
  });
});
