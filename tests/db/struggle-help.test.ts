// Struggle help against a real Postgres (Blueprint §4.6): a concept missed on
// several days gets a short refresher on its weakest prerequisite, then a
// fresh activity on the concept; with no weak prerequisite, the concept is
// explained again. Offered once a day by the Today plan. No new table.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const practice = await import("~/server/practice.server");
const lessons = await import("~/server/lessons.server");
const { recordEvidence } = await import("~/server/evidence.server");
const { getTodayFactsData } = await import("~/server/today.server");
const { buildTodayPlan } = await import("~/lib/today-plan");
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

const HOUR = 3600000;
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows as Record<string, unknown>[]);
const learner = () => cookieJar.get("sobremesa_learner")!;
const daysAgo = (n: number) => new Date(Date.now() - n * 24 * HOUR);
const dayOf = (d: Date) => d.toISOString().slice(0, 10);

async function startLearner() {
  await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: dayOf(daysAgo(20)) });
}

async function finishLesson(lessonId: string, days = 10) {
  const { lesson } = LESSONS_BY_ID.get(lessonId)!;
  await q(
    `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
     VALUES ($1, $2, 'terminada', NULL, $3, now(), 1)
     ON CONFLICT (learner_id, lesson_id) DO UPDATE SET status = 'terminada', current_activity = NULL`,
    [learner(), lessonId, lesson.version],
  );
  const at = daysAgo(days);
  for (const a of lesson.activities) {
    if (a.kind !== "type" || !practice.inPracticeBank(a)) continue;
    await recordEvidence(learner(), { conceptId: a.concept, direction: a.direction, activityType: a.activityType, result: "correcto", lessonId, activityId: a.id, localDay: dayOf(at), at });
  }
}

async function answer(ref: string, at: Date, result: "correcto" | "incorrecto", lessonId?: string) {
  const a = practice.practiceBank().byId.get(ref)!.activity;
  await recordEvidence(learner(), { conceptId: a.concept, direction: a.direction, activityType: a.activityType, result, activityId: ref, localDay: dayOf(at), at, ...(lessonId ? { lessonId } : {}) });
}

/** Agreement (G04) builds on gender (G01) and number (G02): Units 8 and 9. */
async function agreementStruggle() {
  await startLearner();
  for (const id of ["U08.L02", "U08.L03", "U08.L06", "U09.L02"]) await finishLesson(id);
  await answer("U09.L02.a06", daysAgo(3), "incorrecto", "U09.L02");
  await answer("U09.L02.a07", daysAgo(3), "incorrecto", "U09.L02");
  await answer("U09.L02.a08", daysAgo(2), "incorrecto");
}

describe("struggle help", () => {
  test("nothing slipping: no offer, and the help round is empty", async () => {
    await startLearner();
    await finishLesson("U09.L02");
    expect((await practice.getPracticeSessionData()).helpOffer).toBeNull();
    const help = await practice.getHelpData();
    expect(help).toMatchObject({ kind: "ayuda", items: [] });
    expect(help.help).toBeUndefined();
  });

  test("a weak prerequisite: its explanation and a few items first, then a fresh activity on the concept", async () => {
    await agreementStruggle();
    await answer("U08.L06.a04", daysAgo(2), "incorrecto"); // number (G02) slipped too
    const offer = (await practice.getPracticeSessionData()).helpOffer!;
    expect(offer).toMatchObject({ concept: "G04", focus: "G02", reteach: false, conceptEs: false, focusName: "number" });
    expect(offer.reviewedDays).toContain(dayOf(daysAgo(2)));

    const session = await practice.getHelpData();
    expect(session.kind).toBe("ayuda");
    expect(session.help?.explain?.blocks.length).toBeGreaterThan(0);
    const concepts = session.items.map((i) => practice.practiceBank().byId.get(i.ref)!.conceptId);
    expect(concepts.slice(0, -1).every((c) => c === "G02")).toBe(true);
    expect(concepts.at(-1)).toBe("G04");
    // Never the question that was missed.
    expect(session.items.map((i) => i.ref)).not.toEqual(expect.arrayContaining(["U09.L02.a06"]));
    for (const ref of ["U09.L02.a06", "U09.L02.a07", "U09.L02.a08"]) expect(session.items.some((i) => i.ref === ref)).toBe(false);
    expect(session.items.every((i) => i.reason === "ayuda")).toBe(true);
    // Answers on the fresh activity are ordinary review answers; right means it's settled for now.
    const fresh = session.items.at(-1)!;
    const entry = practice.practiceBank().byId.get(fresh.ref)!;
    const result = await practice.submitPracticeAnswerData({ ref: fresh.ref, response: { kind: "type", text: entry.activity.answers[0] }, helpUsed: false, localDate: dayOf(new Date()) });
    expect(result.correct).toBe(true);
    expect((await practice.getPracticeSessionData()).helpOffer).toBeNull();
  });

  test("no weak prerequisite: the concept is explained again, with activities other than the ones missed", async () => {
    await agreementStruggle();
    const session = await practice.getHelpData();
    expect(session.help).toMatchObject({ concept: "G04", focus: "G04", reteach: true });
    expect(session.items.length).toBeGreaterThanOrEqual(2);
    for (const i of session.items) {
      expect(practice.practiceBank().byId.get(i.ref)!.conceptId).toBe("G04");
      expect(["U09.L02.a06", "U09.L02.a07", "U09.L02.a08"]).not.toContain(i.ref);
    }
  });

  test("the Today plan: one step first, done for the day once it's been practised in review", async () => {
    await agreementStruggle();
    const today = dayOf(new Date());
    let plan = buildTodayPlan(await getTodayFactsData(), today);
    expect(plan.steps[0]).toMatchObject({ kind: "ayuda", state: "ahora", reteach: true });
    // A review answer on it today (wrong again): the step is done for today, the day moves on.
    const ref = (await practice.getHelpData()).items[0].ref;
    await practice.submitPracticeAnswerData({ ref, response: { kind: "type", text: "zzz" }, helpUsed: false, localDate: today });
    plan = buildTodayPlan(await getTodayFactsData(), today);
    expect(plan.steps[0]).toMatchObject({ kind: "ayuda", state: "hecho" });
    expect(plan.current?.kind).not.toBe("ayuda");
    expect(await q(`SELECT tablename FROM pg_tables WHERE tablename LIKE '%help%' OR tablename LIKE '%ayuda%'`)).toEqual([]);
  });
});
