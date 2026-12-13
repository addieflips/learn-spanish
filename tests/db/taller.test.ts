// Taller de sonidos against a real Postgres (Tarjeta 07 phase 6): patterns
// open only after their lesson, answers are graded on the server and stored
// as one evidence event each without touching lesson positions,
// recognition and production stay apart, and speaking never counts (M6).
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const taller = await import("~/server/taller.server");
const lessons = await import("~/server/lessons.server");
const { LESSONS_BY_ID } = await import("~/lib/curriculum");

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

const DAY = "2026-12-13";
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows as Record<string, unknown>[]);
const learner = () => cookieJar.get("sobremesa_learner")!;

async function startLearner() {
  await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: DAY });
}

async function finish(lessonId: string) {
  const { lesson } = LESSONS_BY_ID.get(lessonId)!;
  await q(
    `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
     VALUES ($1, $2, 'terminada', NULL, $3, now(), 1)
     ON CONFLICT (learner_id, lesson_id) DO UPDATE SET status = 'terminada', current_activity = NULL`,
    [learner(), lessonId, lesson.version],
  );
}

describe("Taller de sonidos", () => {
  test("a new visitor sees every pattern closed and nothing recommended", async () => {
    const overview = await taller.getTallerOverviewData();
    expect(overview.recommended).toBeNull();
    expect(overview.groups.flatMap((g) => g.patterns).every((p) => !p.available)).toBe(true);
  });

  test("a pattern opens after its lesson and is recommended", async () => {
    await startLearner();
    await finish("U02.L07");
    const overview = await taller.getTallerOverviewData();
    const rr = overview.groups.flatMap((g) => g.patterns).find((p) => p.id === "r-rr")!;
    expect(rr.available).toBe(true);
    expect(overview.recommended).toBe("r-rr");
    await expect(taller.getTallerSessionData("tildes")).rejects.toThrow(/opens after/);
    await expect(taller.submitTallerAnswerData({ ref: "taller.tildes.05", response: { kind: "type", text: "café" }, helpUsed: false, localDate: DAY })).rejects.toThrow();
  });

  test("a session follows the session length, leaves out unrecorded pairs and ends with speaking", async () => {
    await startLearner();
    await finish("U02.L07");
    const session = (await taller.getTallerSessionData("r-rr"))!;
    expect(session.items.length).toBeLessThanOrEqual(8);
    expect(session.items.some((i) => i.activity.kind === "discriminate")).toBe(false);
    expect(session.items.at(-1)!.activity.kind).toBe("speak");
    // Answers never reach the page.
    expect(JSON.stringify(session)).not.toMatch(/"answers"|"answer"/);
  });

  test("answers are saved as evidence apart from lesson positions; speaking never counts", async () => {
    await startLearner();
    await finish("U02.L07");
    const before = await q(`SELECT lesson_id, status FROM lesson_progress WHERE learner_id = $1 ORDER BY lesson_id`, [learner()]);

    const written = await taller.submitTallerAnswerData({ ref: "taller.r-rr.03", response: { kind: "type", text: "perro" }, helpUsed: false, localDate: DAY });
    expect(written).toMatchObject({ correct: true, countsTowardMastery: true, recordedAs: "reading" });

    const spoken = await taller.submitTallerAnswerData({ ref: "taller.r-rr.07", response: { kind: "speak", met: ["tap", "trill"], recorded: true }, helpUsed: false, localDate: DAY });
    expect(spoken).toMatchObject({ correct: true, countsTowardMastery: false });

    const wrong = await taller.submitTallerAnswerData({ ref: "taller.r-rr.04", response: { kind: "type", text: "carro" }, helpUsed: false, localDate: DAY });
    expect(wrong).toMatchObject({ correct: false, feedback: expect.stringMatching(/single tap/) });

    const rows = await q(
      `SELECT concept_id, direction, activity_type, result, skill, lesson_id, activity_id, content_version, error_tag FROM evidence_events WHERE learner_id = $1 AND activity_id LIKE 'taller.%' ORDER BY id`,
      [learner()],
    );
    expect(rows).toEqual([
      { concept_id: "F12", direction: "productiva", activity_type: "TS", result: "correcto", skill: "Es", lesson_id: null, activity_id: "taller.r-rr.03", content_version: "taller-v1", error_tag: null },
      { concept_id: "F12", direction: "productiva", activity_type: "LV", result: "correcto", skill: "Or", lesson_id: null, activity_id: "taller.r-rr.07", content_version: "taller-v1", error_tag: null },
      { concept_id: "F12", direction: "productiva", activity_type: "TS", result: "incorrecto", skill: "Es", lesson_id: null, activity_id: "taller.r-rr.04", content_version: "taller-v1", error_tag: "r-rr" },
    ]);
    const after = await q(`SELECT lesson_id, status FROM lesson_progress WHERE learner_id = $1 ORDER BY lesson_id`, [learner()]);
    expect(after).toEqual(before);

    // Skills are separate: speaking is practice, recognition untouched.
    const overview = await taller.getTallerOverviewData();
    const rr = overview.groups.flatMap((g) => g.patterns).find((p) => p.id === "r-rr")!;
    expect(rr.skills).toEqual({ recognition: "Not started", production: "Production developing", speaking: "Production developing" });
  });

  test("U05.L10's new activity kinds are graded and saved in the lesson", async () => {
    await startLearner();
    const r = await lessons.submitAnswerData({
      lessonSlug: "u05-l10",
      activityId: "U05.L10.a04",
      response: { kind: "syllables", parts: ["tian", "guis"], stress: 0 },
      helpUsed: false,
      mode: "read",
      localDate: DAY,
    });
    expect(r).toMatchObject({ correct: true, expected: "TIAN-guis", countsTowardMastery: true });
    const s = await lessons.submitAnswerData({
      lessonSlug: "u05-l10",
      activityId: "U05.L10.a08",
      response: { kind: "speak", met: ["stress"], recorded: false },
      helpUsed: false,
      mode: "read",
      localDate: DAY,
    });
    expect(s).toMatchObject({ correct: false, countsTowardMastery: false });
  });
});
