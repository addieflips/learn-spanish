// The facts behind the "Today" plan on Inicio, read from the tables the app
// already keeps (no new table): what's due, the next lesson, lessons finished
// lately, new words met per day and Journal prompts written.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const { getTodayFactsData } = await import("~/server/today.server");
const practice = await import("~/server/practice.server");
const lessons = await import("~/server/lessons.server");
const { recordEvidence } = await import("~/server/evidence.server");
const { saveEntryData } = await import("~/server/journal.server");
const { saveSessionLength } = await import("~/server/preferences.server");
const { LESSONS_BY_ID } = await import("~/lib/curriculum");
const { buildTodayPlan } = await import("~/lib/today-plan");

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

const HOUR = 3600000;
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows as Record<string, unknown>[]);
const learner = () => cookieJar.get("sobremesa_learner")!;
const dayOf = (d: Date) => d.toISOString().slice(0, 10);

/** Marks a lesson finished now, with right answers to its typed activities `daysAgo` days ago. */
async function finishLesson(lessonId: string, daysAgo = 2) {
  const { lesson } = LESSONS_BY_ID.get(lessonId)!;
  await q(
    `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
     VALUES ($1, $2, 'terminada', NULL, $3, now(), 1)
     ON CONFLICT (learner_id, lesson_id) DO UPDATE SET status = 'terminada', current_activity = NULL, completed_at = now()`,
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
      localDay: dayOf(at),
      at,
    });
  }
}

describe("today's facts", () => {
  test("a new learner: the first lesson, nothing due, nothing created", async () => {
    const facts = await getTodayFactsData();
    expect(facts.lesson).toMatchObject({ slug: "u01-l01", brandNew: true, unitNumber: 1, lessonNumber: 1 });
    expect(facts.review).toEqual({ due: 0, available: 0, answeredByDay: {} });
    expect(facts.lessonsCompleted).toEqual([]);
    expect(facts.sessionLength).toBe("estandar");
    expect(cookieJar.size).toBe(0);
    expect(await q(`SELECT * FROM learners`)).toHaveLength(0);
    // The plan: just the first lesson, with no use-it step before any unit is started.
    expect(buildTodayPlan(facts, facts.serverToday).steps.map((s) => s.kind)).toEqual(["leccion"]);
  });

  test("after some lessons: what's due, finished lessons, new words per day and journal prompts", async () => {
    await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: dayOf(new Date()) });
    await finishLesson("U06.L01");
    const facts = await getTodayFactsData();
    expect(facts.lesson?.brandNew).toBe(false);
    expect(facts.review.due).toBeGreaterThan(0);
    expect(facts.review.available).toBeGreaterThanOrEqual(facts.review.due);
    expect(facts.lessonsCompleted[0]).toMatchObject({ slug: LESSONS_BY_ID.get("U06.L01")!.lesson.slug, unitNumber: 6 });
    expect(facts.newWordsByDay[dayOf(new Date(Date.now() - 48 * HOUR))]).toBeGreaterThan(0);
    expect(facts.prompts.map((p) => p.id)).toContain("J.U06");
  });

  test("review answers count per day, and a saved prompt entry shows up", async () => {
    await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: dayOf(new Date()) });
    await finishLesson("U06.L01", 3);
    const round = await practice.getPracticeSessionData();
    const item = round.items[0];
    const entry = practice.practiceBank().byId.get(item.ref)!;
    await practice.submitPracticeAnswerData({
      ref: item.ref,
      response: { kind: "type", text: entry.activity.answers[0] },
      helpUsed: false,
      localDate: dayOf(new Date()),
    });
    await saveEntryData({ id: null, text: "la mesa, el café", promptId: "J.U06" });
    await saveEntryData({ id: null, text: "free entry", promptId: null });
    const facts = await getTodayFactsData();
    expect(facts.review.answeredByDay[dayOf(new Date())]).toBe(1);
    expect(facts.journalSaved).toEqual([{ promptId: "J.U06", at: expect.any(String) }]);
  });

  test("the session length sizes the plan", async () => {
    await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: dayOf(new Date()) });
    await saveSessionLength(learner(), false, "corta");
    const facts = await getTodayFactsData();
    expect(facts.sessionLength).toBe("corta");
  });
});
