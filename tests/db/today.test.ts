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

  describe("coming back after a long break", () => {
    const AWAY = 20;
    const awayDay = () => dayOf(new Date(Date.now() - AWAY * 24 * HOUR));

    /** Studied Unit 6 lessons 1 and 2 twenty days ago (lesson 2 last), and nothing since. */
    async function studiedLongAgo() {
      await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: awayDay() });
      await finishLesson("U06.L01", AWAY);
      await finishLesson("U06.L02", AWAY);
      await q(`UPDATE lesson_progress SET completed_at = CASE WHEN completed_at IS NULL THEN NULL ELSE now() - make_interval(days => $2) END, updated_at = now() - make_interval(days => $2) - make_interval(hours => (lesson_id <> 'U06.L02')::int) WHERE learner_id = $1`, [learner(), AWAY]);
    }

    test("the facts carry the last study days and a refresh from the lesson worked on last", async () => {
      await studiedLongAgo();
      const facts = await getTodayFactsData();
      expect(facts.studyDays).toEqual([awayDay()]);
      expect(facts.refresh?.lesson).toMatchObject({ title: LESSONS_BY_ID.get("U06.L02")!.lesson.title, unitNumber: 6 });
      expect(facts.refresh?.items).toBe(4);
      const plan = buildTodayPlan(facts, facts.serverToday);
      expect(plan.welcomeBack).not.toBeNull();
      expect(plan.steps.map((s) => s.kind)).toEqual(["retomar", "leccion"]);
    });

    test("the refresh round: what was learned last, one item per concept, meaning first, nothing created or moved", async () => {
      await studiedLongAgo();
      const before = await q(`SELECT lesson_id, status, current_activity FROM lesson_progress ORDER BY lesson_id`);
      const round = await practice.getRefreshData();
      expect(round.kind).toBe("retomar");
      expect(round.items).toHaveLength(4);
      expect(round.items.every((i) => i.reason === "retomar")).toBe(true);
      const entries = round.items.map((i) => practice.practiceBank().byId.get(i.ref)!);
      expect(entries[0].lesson?.id).toBe("U06.L02");
      expect(new Set(entries.map((e) => e.conceptId)).size).toBe(4);
      const directions = entries.map((e) => e.activity.direction);
      expect(directions.indexOf("productiva") === -1 || directions.lastIndexOf("receptiva") < directions.indexOf("productiva")).toBe(true);
      expect(await q(`SELECT lesson_id, status, current_activity FROM lesson_progress ORDER BY lesson_id`)).toEqual(before);
      // A short session gets a shorter refresh.
      await saveSessionLength(learner(), false, "corta");
      expect((await practice.getRefreshData()).items).toHaveLength(3);
    });

    test("answering the refresh is ordinary review evidence, and ticks the step off", async () => {
      await studiedLongAgo();
      const round = await practice.getRefreshData();
      for (const item of round.items) {
        const entry = practice.practiceBank().byId.get(item.ref)!;
        await practice.submitPracticeAnswerData({ ref: item.ref, response: { kind: "type", text: entry.activity.answers[0] }, helpUsed: false, localDate: dayOf(new Date()) });
      }
      const facts = await getTodayFactsData();
      expect(facts.studyDays[0]).toBe(dayOf(new Date()));
      const plan = buildTodayPlan(facts, dayOf(new Date()));
      expect(plan.welcomeBack).not.toBeNull();
      expect(plan.steps.map((s) => `${s.kind}:${s.state}`)).toEqual(["retomar:hecho", "leccion:ahora"]);
    });

    test("a recent learner gets no refresh work at all", async () => {
      await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: dayOf(new Date()) });
      await finishLesson("U06.L01", 3);
      const facts = await getTodayFactsData();
      expect(facts.refresh).toBeNull();
      expect(buildTodayPlan(facts, facts.serverToday).welcomeBack).toBeNull();
    });

    test("no learner: an empty refresh", async () => {
      const round = await practice.getRefreshData();
      expect(round).toMatchObject({ items: [], kind: "retomar", hasMaterial: false });
    });
  });
});
