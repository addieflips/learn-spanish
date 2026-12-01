// Tutor foundation (Phase A: no AI call) against a real Postgres: sessions and
// messages belong to one learner, messages expire after 90 days and are
// purged, daily caps hold, sign-in keeps the tutor data, delete-everything
// removes it, and the context package is built from the learner's own records
// and carries nothing that identifies them.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const store = await import("~/server/tutor/store.server");
const { buildTutorContext } = await import("~/server/tutor/context.server");
const { guardOutgoing, PrivacyError } = await import("~/lib/tutor/privacy");
const { deleteAllData, exportAllData } = await import("~/server/my-data.server");
const { recordEvidence } = await import("~/server/evidence.server");
const { RateLimitError } = await import("~/server/rate-limit.server");
const { ensureLearnerId, signInData, signOutData, resetProgressData } = await import("~/server/progress.server");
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

const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows as Record<string, unknown>[]);
const learner = () => cookieJar.get("sobremesa_learner")!;

async function finish(lessonId: string) {
  const { lesson } = LESSONS_BY_ID.get(lessonId)!;
  await q(
    `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
     VALUES ($1, $2, 'terminada', NULL, $3, now(), 1)`,
    [learner(), lessonId, lesson.version],
  );
}

describe("tutor storage", () => {
  test("messages belong to the learner's own session; another learner can't write or read them", async () => {
    const me = ensureLearnerId();
    const session = await store.openSession(me, "journal_feedback", "entry-1");
    await store.addMessage(me, session, "learner", "Yo soy en Puebla.");
    await store.addMessage(me, session, "tutor", "Casi: *estoy en Puebla*.", { corrections: [{ tag: "ser-estar" }] });
    expect((await store.sessionMessages(me, session)).map((m) => m.role)).toEqual(["learner", "tutor"]);
    newBrowser();
    const other = ensureLearnerId();
    await q(`INSERT INTO learners (id) VALUES ($1)`, [other]);
    await expect(store.addMessage(other, session, "learner", "hola")).rejects.toThrow("No such tutor session");
    expect(await store.sessionMessages(other, session)).toEqual([]);
  });

  test("a message expires 90 days after it was written: never read again, then purged", async () => {
    const me = ensureLearnerId();
    const session = await store.openSession(me, "scenario", "U13.L07");
    await store.addMessage(me, session, "learner", "Quiero dos tacos.");
    await store.addMessage(me, session, "tutor", "¡Claro! ¿De qué?");
    const [row] = await q(`SELECT (expires_at - created_at) AS kept FROM tutor_messages LIMIT 1`);
    expect(JSON.stringify(row.kept)).toContain("90");
    await q(`UPDATE tutor_messages SET expires_at = now() - interval '1 minute' WHERE role = 'learner'`);
    expect((await store.sessionMessages(me, session)).map((m) => m.role)).toEqual(["tutor"]);
    expect(await store.purgeExpiredMessages()).toBe(1);
    expect(await q(`SELECT role FROM tutor_messages`)).toEqual([{ role: "tutor" }]);
  });

  test("the database refuses an unknown session kind or role, and overlong text", async () => {
    const me = ensureLearnerId();
    await q(`INSERT INTO learners (id) VALUES ($1)`, [me]);
    await expect(q(`INSERT INTO tutor_sessions (id, learner_id, kind) VALUES ('s1', $1, 'chat')`, [me])).rejects.toThrow();
    const session = await store.openSession(me, "explain", null);
    await expect(q(`INSERT INTO tutor_messages (session_id, learner_id, role, body) VALUES ($1, $2, 'system', 'x')`, [session, me])).rejects.toThrow();
    await expect(store.addMessage(me, session, "learner", "a".repeat(6001))).rejects.toThrow("up to 6000");
  });

  test("daily caps: 40 tutor turns and 10 Journal feedbacks", async () => {
    const me = ensureLearnerId();
    for (let i = 0; i < 10; i++) await store.limitTutorCall(me, "journal_feedback");
    await expect(store.limitTutorCall(me, "journal_feedback")).rejects.toBeInstanceOf(RateLimitError);
    for (let i = 0; i < 40; i++) await store.limitTutorCall(me, "scenario");
    await expect(store.limitTutorCall(me, "explain")).rejects.toBeInstanceOf(RateLimitError);
  });

  test("the memory summary can be read, replaced and forgotten", async () => {
    const me = ensureLearnerId();
    await q(`INSERT INTO learners (id) VALUES ($1)`, [me]);
    expect(await store.loadMemory(me)).toBe("");
    await store.saveMemory(me, "Mixes up ser and estar for places.");
    expect(await store.loadMemory(me)).toBe("Mixes up ser and estar for places.");
    await store.forgetMemory(me);
    expect(await store.loadMemory(me)).toBe("");
  });

  test("signing in keeps the tutor data; resetting progress keeps it; delete-everything removes it and it's in the download", async () => {
    // The account exists already (made on another device); this browser was signed out.
    await q(`INSERT INTO learners (id) VALUES ($1)`, [ensureLearnerId()]);
    await signInData("uid-tutor");
    await signOutData();
    const before = ensureLearnerId();
    const session = await store.openSession(before, "journal_feedback", null);
    await store.addMessage(before, session, "learner", "Me gusta los tacos.");
    await store.saveMemory(before, "gustar agreement");
    await store.recordUsage(before, "journal_feedback", "claude-opus-5-5", { input: 2500, cacheRead: 5000, cacheWrite: 0, output: 500 });
    await signInData("uid-tutor");
    const account = learner();
    expect(account).not.toBe(before);
    expect(await store.sessionMessages(account, session)).toHaveLength(1);
    expect(await store.loadMemory(account)).toBe("gustar agreement");
    await resetProgressData();
    expect(await store.sessionMessages(account, session)).toHaveLength(1);

    const out = await exportAllData(account);
    expect((out.tutorMessages as { body: string }[]).map((m) => m.body)).toEqual(["Me gusta los tacos."]);
    expect((out.tutorUsage as unknown[]).length).toBe(1);

    await deleteAllData(account);
    for (const t of ["tutor_sessions", "tutor_messages", "tutor_memory", "tutor_usage"]) expect(await q(`SELECT * FROM ${t}`)).toHaveLength(0);
    await signOutData();
  });
});

describe("the tutor's context package", () => {
  test("a new learner: Pre-A1, Unit 1, nothing taught yet", async () => {
    const ctx = await buildTutorContext(null);
    expect(ctx.level).toBe("pre-a1");
    expect(ctx.currentUnit?.number).toBe(1);
    expect(ctx.conceptsTaught).toEqual([]);
    expect(ctx.wordsTaught).toEqual([]);
    expect(ctx.recurringErrors).toEqual([]);
    expect(ctx.memory).toBe("");
  });

  test("taught concepts and words come only from finished lessons; recurring errors from evidence, not accepted variants", async () => {
    const me = ensureLearnerId();
    await q(`INSERT INTO learners (id) VALUES ($1)`, [me]);
    await finish("U01.L01");
    await finish("U10.L01");
    const day = new Date().toISOString().slice(0, 10);
    for (const tag of ["ser-estar", "ser-estar", "ser-estar", "tu-usted", "tu-usted", "variante-regional", "variante-regional", "genero"]) {
      await recordEvidence(me, { conceptId: "G08", direction: "productiva", activityType: "TS", result: tag === "variante-regional" ? "correcto" : "incorrecto", errorTag: tag, localDay: day });
    }
    const ctx = await buildTutorContext(me);
    expect(ctx.lessonsFinished).toBe(2);
    expect(ctx.conceptsTaught.map((c) => c.id)).toContain("F02");
    expect(ctx.conceptsTaught.every((c) => c.name.length > 0)).toBe(true);
    // Nothing from a lesson not finished (Unit 12's gustar).
    expect(ctx.conceptsTaught.map((c) => c.id)).not.toContain("G15");
    expect(ctx.recurringErrors).toEqual([
      { tag: "ser-estar", count: 3 },
      { tag: "tu-usted", count: 2 },
    ]);
  });

  test("the package names no learner: no id, no email, no account", async () => {
    const me = ensureLearnerId();
    await q(`INSERT INTO learners (id) VALUES ($1)`, [me]);
    await finish("U01.L01");
    await signInData("uid-private");
    const ctx = await buildTutorContext(learner());
    const text = JSON.stringify(ctx);
    expect(text).not.toContain(learner());
    expect(text).not.toContain("uid-private");
    expect(text).not.toContain("@example.test");
    expect(() => guardOutgoing({ system: "rules", context: ctx }, { learnerId: learner(), email: "uid-private@example.test", firebaseUid: "uid-private" })).not.toThrow();
    expect(() => guardOutgoing({ context: ctx, note: learner() }, { learnerId: learner() })).toThrow(PrivacyError);
  });
});
