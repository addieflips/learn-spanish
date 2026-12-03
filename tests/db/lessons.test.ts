// The lesson engine against a real Postgres: answers are graded on the
// server, each answer stores exactly one evidence event, the position is
// saved after every activity (pause and resume, on another device too),
// multiple choice never counts toward mastery, reset and sign-in merge.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const lessons = await import("~/server/lessons.server");
const { resetProgressData, signInData, getProgressData, getHomeData } = await import("~/server/progress.server");
const { UNIT_01 } = await import("~/lib/curriculum/units/unit-01");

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
const L01 = UNIT_01.lessons[0];

const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows);
const learner = () => cookieJar.get("sobremesa_learner")!;

async function cont(activityId: string, lessonSlug = "u01-l01") {
  return lessons.continueLessonData({ lessonSlug, activityId, localDate: DAY });
}
async function choose(activityId: string, choice: number, lessonSlug = "u01-l01") {
  return lessons.submitAnswerData({ lessonSlug, activityId, response: { kind: "choice", choice }, helpUsed: false, localDate: DAY });
}
async function type(activityId: string, text: string, opts: { helpUsed?: boolean; lessonSlug?: string } = {}) {
  return lessons.submitAnswerData({
    lessonSlug: opts.lessonSlug ?? "u01-l01",
    activityId,
    response: { kind: "type", text },
    helpUsed: opts.helpUsed ?? false,
    localDate: DAY,
  });
}

describe("reading lessons", () => {
  test("a new learner sees lesson 1 at the start, with no answers sent to the page", async () => {
    const session = await lessons.getLessonSessionData("u01-l01");
    expect(session).toMatchObject({ position: 0, status: "nueva", runResults: [] });
    expect(session!.activities).toHaveLength(L01.activities.length);
    const json = JSON.stringify(session);
    expect(json).not.toContain('"answer"');
    expect(json).not.toContain('"answers"');
    expect(json).not.toContain('"explanation"');
    // Reading creates nothing.
    expect(cookieJar.size).toBe(0);
    expect(await q(`SELECT * FROM learners`)).toHaveLength(0);
  });

  test("an unknown lesson or unit is null", async () => {
    expect(await lessons.getLessonSessionData("u09-l99")).toBeNull();
    expect(await lessons.getUnitOverviewData("u99")).toBeNull();
  });

  test("order activities never arrive in the right order", async () => {
    const session = await lessons.getLessonSessionData("u01-l07");
    for (const a of session!.activities) {
      if (a.kind !== "order") continue;
      const original = UNIT_01.lessons[6].activities.find((x) => x.id === a.id) as { items: string[] };
      expect(a.items).not.toEqual(original.items);
      expect([...a.items].sort()).toEqual([...original.items].sort());
    }
  });

  test("the next lesson for a new learner is Unit 1, lesson 1", async () => {
    const next = await lessons.getNextLessonData(null);
    expect(next).toMatchObject({ unitNumber: 1, lessonNumber: 1, lessonsFinished: 0, lesson: { slug: "u01-l01", status: "nueva" } });
  });

  test("Tu camino lists Unit 1 under Foundations, not started, as the recommended unit", async () => {
    const path = await lessons.getPathData(null);
    expect(path.nextUnitSlug).toBe("u01");
    expect(path.units[0]).toMatchObject({
      slug: "u01",
      level: "pre-a1",
      lessonsTotal: UNIT_01.lessons.length,
      lessonsFinished: 0,
      started: false,
    });
    // Reading creates nothing.
    expect(cookieJar.size).toBe(0);
  });
});

describe("answering", () => {
  test("each answer stores exactly one evidence event with its type, stage and lesson", async () => {
    await cont("U01.L01.a01");
    const result = await type("U01.L01.a06", "ñ");
    expect(result).toMatchObject({ correct: true, countsTowardMastery: true, recorded: true });
    const events = await q(`SELECT * FROM evidence_events WHERE activity_id = 'U01.L01.a06'`);
    expect(events).toHaveLength(1);
    expect(events[0]).toMatchObject({
      concept_id: "F02",
      concept_kind: "sonido",
      direction: "productiva",
      activity_type: "TS",
      stage: 5,
      result: "correcto",
      help_used: false,
      lesson_id: "U01.L01",
      content_version: "1",
    });
    const [state] = await q(`SELECT * FROM concept_state WHERE concept_id = 'F02' AND direction = 'productiva'`);
    expect(state).toMatchObject({ concept_kind: "sonido", correct: 1, attempts: 1 });
  });

  test("an explanation records exposure (visto), not an attempt", async () => {
    await cont("U01.L01.a01");
    const events = await q(`SELECT activity_type, result FROM evidence_events`);
    expect(events).toEqual([{ activity_type: "EX", result: "visto" }]);
  });

  test("a hint makes the answer guided practice: stage 4 at most, never counts", async () => {
    const result = await type("U01.L01.a06", "ñ", { helpUsed: true });
    expect(result).toMatchObject({ correct: true, countsTowardMastery: false });
    const [event] = await q(`SELECT help_used FROM evidence_events`);
    expect(event.help_used).toBe(true);
    const [state] = await q(`SELECT stage FROM concept_state`);
    expect(state.stage).toBeLessThanOrEqual(4);
  });

  test("multiple choice is recorded but never counts toward mastery, even right every day for weeks", async () => {
    // Fifteen right answers to the same choice question on fifteen days.
    for (let d = 0; d < 15; d++) {
      const localDate = `2026-12-${String(d + 1).padStart(2, "0")}`;
      await lessons.restartLessonData({ lessonSlug: "u01-l01" });
      const r = await lessons.submitAnswerData({
        lessonSlug: "u01-l01",
        activityId: "U01.L01.a03",
        response: { kind: "choice", choice: 1 },
        helpUsed: false,
        localDate,
      });
      expect(r.countsTowardMastery).toBe(false);
    }
    const [state] = await q(`SELECT mastered_at, success_days, state FROM concept_state WHERE concept_id = 'F02'`);
    expect(state).toMatchObject({ mastered_at: null, success_days: 0 });
    expect(state.state).not.toMatch(/dominio/);
  });

  test("a wrong answer gets the right one and a reason; the error is tagged", async () => {
    const r = await type("U01.L02.a06", "g", { lessonSlug: "u01-l02" });
    expect(r).toMatchObject({ correct: false, expected: "j", recorded: true });
    expect(r.feedback).toMatch(/jota/);
    const [event] = await q(`SELECT result, error_tag FROM evidence_events`);
    expect(event).toEqual({ result: "incorrecto", error_tag: "nombre-letra-ingles" });
  });

  test("an answer that doesn't fit the activity is refused and nothing is saved", async () => {
    await expect(
      lessons.submitAnswerData({ lessonSlug: "u01-l01", activityId: "U01.L01.a06", response: { kind: "choice", choice: 0 }, helpUsed: false, localDate: DAY }),
    ).rejects.toThrow();
    await expect(choose("U01.L01.a99", 0)).rejects.toThrow(/Unknown activity/);
    await expect(cont("U01.L01.a06")).rejects.toThrow(/needs an answer/);
    expect(await q(`SELECT * FROM evidence_events`)).toHaveLength(0);
    expect(await q(`SELECT * FROM lesson_progress`)).toHaveLength(0);
  });

  test("the study day counts for the racha", async () => {
    await cont("U01.L01.a01");
    const [row] = await q(`SELECT streak_days, to_char(last_studied_on, 'YYYY-MM-DD') AS day FROM learners`);
    expect(row).toEqual({ streak_days: 1, day: DAY });
  });

  test("lesson work is a study day on Inicio and Progreso, with answers counted", async () => {
    await cont("U01.L01.a01");
    await choose("U01.L01.a02", 1);
    const progress = await getProgressData();
    expect(progress.streak).toEqual({ studyDays: 1, lastStudiedOn: DAY, recent: [{ day: DAY, reviews: 1 }] });
    expect((await getHomeData()).streak.studyDays).toBe(1);
  });
});

describe("pause and resume", () => {
  test("leaving after an activity resumes at the next one, on another device with the same learner", async () => {
    await cont("U01.L01.a01");
    await choose("U01.L01.a02", 1);
    await choose("U01.L01.a03", 1);
    const id = learner();

    newBrowser();
    cookieJar.set("sobremesa_learner", id); // the same account on another device
    const session = await lessons.getLessonSessionData("u01-l01");
    expect(session).toMatchObject({ position: 3, status: "en-curso" });
    expect(session!.activities[3].id).toBe("U01.L01.a04");
    expect(session!.runResults).toEqual([
      { activityId: "U01.L01.a02", correct: true },
      { activityId: "U01.L01.a03", correct: true },
    ]);
  });

  test("a repeated request for an activity already done is graded but not recorded twice", async () => {
    await choose("U01.L01.a02", 1);
    const again = await choose("U01.L01.a02", 1);
    expect(again.recorded).toBe(false);
    expect(await q(`SELECT * FROM evidence_events`)).toHaveLength(1);
    const [row] = await q(`SELECT current_activity FROM lesson_progress`);
    expect(row.current_activity).toBe("U01.L01.a03");
  });

  test("finishing the wrap-up completes the lesson and recommends the next one", async () => {
    for (const a of L01.activities) {
      if (a.kind === "explain" || a.kind === "wrapup") await cont(a.id);
      else if (a.kind === "choice") await choose(a.id, a.answer);
      else if (a.kind === "type") await type(a.id, a.answers[0]);
    }
    const [row] = await q(`SELECT status, current_activity, times_completed, completed_at FROM lesson_progress`);
    expect(row).toMatchObject({ status: "terminada", current_activity: null, times_completed: 1 });
    expect(row.completed_at).not.toBeNull();

    const next = await lessons.getNextLessonData(learner());
    expect(next).toMatchObject({ lessonNumber: 2, lessonsFinished: 1, lesson: { slug: "u01-l02" } });
    const path = await lessons.getPathData(learner());
    expect(path.units[0]).toMatchObject({ lessonsFinished: 1, started: true });
    expect(path.nextUnitSlug).toBe("u01");
    const unit = await lessons.getUnitOverviewData("u01");
    expect(unit!.lessons[0]).toMatchObject({ status: "terminada", done: L01.activities.length });
    expect(unit!.nextSlug).toBe("u01-l02");

    // A finished lesson opens on its wrap-up; doing it again starts a new run and keeps it finished.
    const finished = await lessons.getLessonSessionData("u01-l01");
    expect(finished).toMatchObject({ status: "terminada", position: L01.activities.length - 1 });
    await lessons.restartLessonData({ lessonSlug: "u01-l01" });
    const replay = await lessons.getLessonSessionData("u01-l01");
    expect(replay).toMatchObject({ status: "terminada", position: 0, runResults: [] });
  });

  test("the unit check asks to wait a day after lesson 9 (a suggestion, not a lock)", async () => {
    await lessons.continueLessonData({ lessonSlug: "u01-l09", activityId: "U01.L09.a01", localDate: DAY });
    const check = await lessons.getLessonSessionData("u01-l10");
    expect(check!.spacedAfterDay).toBe(DAY);
    expect(check!.unfinishedEarlier.map((l) => l.slug)).toEqual(["u01-l09"]);
    // It can still be started.
    await lessons.continueLessonData({ lessonSlug: "u01-l10", activityId: "U01.L10.a01", localDate: DAY });
    expect((await lessons.getLessonSessionData("u01-l10"))!.position).toBe(1);
  });
});

describe("reset and sign-in", () => {
  test("reset clears lesson positions with the rest of the progress", async () => {
    await cont("U01.L01.a01");
    await resetProgressData();
    expect(await q(`SELECT * FROM lesson_progress`)).toHaveLength(0);
    expect(await q(`SELECT * FROM evidence_events`)).toHaveLength(0);
  });

  test("signing in keeps the furthest-along position and never loses a finished lesson", async () => {
    // The account, on a first device: lesson 1 finished.
    await cont("U01.L01.a01");
    await signInData("uid-lessons");
    const accountLearner = learner();
    for (const a of L01.activities.slice(1)) {
      if (a.kind === "explain" || a.kind === "wrapup") await cont(a.id);
      else if (a.kind === "choice") await choose(a.id, a.answer);
      else if (a.kind === "type") await type(a.id, a.answers[0]);
    }

    // A second device, signed out: lesson 2 started, then signs in.
    newBrowser();
    await lessons.continueLessonData({ lessonSlug: "u01-l02", activityId: "U01.L02.a01", localDate: DAY });
    await signInData("uid-lessons");
    expect(learner()).toBe(accountLearner);

    const rows = await q(`SELECT lesson_id, status, current_activity FROM lesson_progress WHERE learner_id = $1 ORDER BY lesson_id`, [accountLearner]);
    expect(rows).toEqual([
      { lesson_id: "U01.L01", status: "terminada", current_activity: null },
      { lesson_id: "U01.L02", status: "en-curso", current_activity: "U01.L02.a02" },
    ]);
  });
});

describe("new words per day (Tarjeta 06 §11)", () => {
  test("a lesson says how many new words each step brings, and counts the words met today", async () => {
    const { LESSONS_BY_SLUG } = await import("~/lib/curriculum");
    const { conceptIdFor, conceptKindFor } = await import("~/server/evidence.server");
    const { lesson } = LESSONS_BY_SLUG.get("u06-l01")!;
    const lexical = new Set(
      lesson.activities
        .flatMap((a) => (a.kind === "explain" ? a.concepts : a.kind === "wrapup" ? [] : [a.concept]))
        .map(conceptIdFor)
        .filter((id) => conceptKindFor(id) === "lexico"),
    );
    expect(lexical.size).toBeGreaterThan(0);

    const fresh = await lessons.getLessonSessionData("u06-l01");
    expect(fresh!.newWords.firstMetByDay).toEqual({});
    expect(fresh!.newWords.perActivity.reduce((n, x) => n + x, 0)).toBe(lexical.size);

    // The first explanation shows its words (recorded as «visto»).
    const first = lesson.activities[0];
    expect(first.kind).toBe("explain");
    await lessons.continueLessonData({ lessonSlug: "u06-l01", activityId: first.id, localDate: DAY });
    const seen = new Set(first.kind === "explain" ? first.concepts.map(conceptIdFor).filter((id) => conceptKindFor(id) === "lexico") : []);

    const after = await lessons.getLessonSessionData("u06-l01");
    expect(after!.newWords.firstMetByDay[DAY]).toBe(seen.size);
    // They came from this same lesson, so they never split it.
    expect(after!.newWords.lessonFirstMetByDay[DAY]).toBe(seen.size);
    const other = await lessons.getLessonSessionData("u06-l02");
    expect(other!.newWords.lessonFirstMetByDay[DAY] ?? 0).toBeLessThan(seen.size);
    expect(after!.newWords.perActivity[0]).toBe(0);
    expect(after!.newWords.perActivity.reduce((n, x) => n + x, 0)).toBe(lexical.size - seen.size);
  });
});
