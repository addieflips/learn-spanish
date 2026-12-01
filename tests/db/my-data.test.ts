// Your data (Blueprint item 24; R6) against a real Postgres: permissions are
// off until given, can be withdrawn, follow sign-in with the most recent
// choice winning; the download holds everything about this learner and
// nothing about anyone else; deleting removes every row, the cookie and the
// learner's rate-limit counters, and leaves other learners alone.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const data = await import("~/server/my-data.server");
const journal = await import("~/server/journal.server");
const lessons = await import("~/server/lessons.server");
const prefs = await import("~/server/preferences.server");
const { ensureLearnerId, signInData, signOutData, resetProgressData } = await import("~/server/progress.server");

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

/** A learner with a bit of everything: a lesson answer, a journal entry, a preference, a permission. */
async function busyLearner() {
  await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: DAY });
  await journal.saveEntryData({ id: null, text: "Me llamo Ana y vivo en Puebla.", promptId: null });
  await prefs.saveSessionLength(ensureLearnerId(), false, "corta");
  await data.setConsent(learner(), "tutor", true);
  return learner();
}

const TABLES = ["learners", "evidence_events", "lesson_progress", "journal_entries", "journal_versions", "learner_preferences", "consents", "accounts"];
async function rowsFor(id: string) {
  const counts: Record<string, number> = {};
  for (const t of TABLES) {
    const col = t === "learners" ? "id" : "learner_id";
    const [r] = await q(`SELECT count(*)::int AS n FROM ${t} WHERE ${col} = $1`, [id]);
    counts[t] = r.n as number;
  }
  return counts;
}

describe("permissions", () => {
  test("nothing is permitted until the learner says yes, and reading creates nothing", async () => {
    expect(await data.loadConsents(null)).toEqual({ tutor: false, journal_feedback: false });
    expect(await data.hasConsent("nobody-here-1234", "tutor")).toBe(false);
    expect(await q(`SELECT * FROM consents`)).toHaveLength(0);
  });

  test("a yes stands until withdrawn; withdrawing keeps when it was given", async () => {
    const id = ensureLearnerId();
    expect(await data.setConsent(id, "tutor", true)).toEqual({ tutor: true, journal_feedback: false });
    expect(await data.hasConsent(id, "tutor")).toBe(true);
    expect(await data.hasConsent(id, "journal_feedback")).toBe(false);
    expect(await data.setConsent(id, "tutor", false)).toEqual({ tutor: false, journal_feedback: false });
    const [row] = await q(`SELECT granted_at, revoked_at FROM consents WHERE learner_id = $1`, [id]);
    expect(row.granted_at).not.toBeNull();
    expect(row.revoked_at).not.toBeNull();
    await data.setConsent(id, "tutor", true);
    expect(await data.hasConsent(id, "tutor")).toBe(true);
  });

  test("the database refuses an unknown kind", async () => {
    const id = ensureLearnerId();
    await data.setConsent(id, "tutor", true);
    await expect(q(`INSERT INTO consents (learner_id, kind, granted_at) VALUES ($1, 'ads', now())`, [id])).rejects.toThrow();
  });

  test("resetting progress keeps permissions", async () => {
    await busyLearner();
    await resetProgressData();
    expect(await data.hasConsent(learner(), "tutor")).toBe(true);
  });

  test("signing in: a more recent no on another device is never overridden by an older yes", async () => {
    await data.setConsent(ensureLearnerId(), "tutor", true);
    await signInData("uid-consent");
    const account = learner();
    await signOutData();
    await new Promise((r) => setTimeout(r, 15));
    // Signed out, the learner says yes then no on this browser, later than the account's yes.
    await data.setConsent(ensureLearnerId(), "tutor", true);
    await data.setConsent(learner(), "tutor", false);
    await data.setConsent(learner(), "journal_feedback", true);
    await signInData("uid-consent");
    expect(learner()).toBe(account);
    expect(await data.loadConsents(account)).toEqual({ tutor: false, journal_feedback: true });
  });
});

describe("download everything", () => {
  test("holds this learner's data, without internal learner ids, and nothing of anyone else", async () => {
    const other = await busyLearner();
    newBrowser();
    const me = await busyLearner();
    await signInData("uid-me");
    const out = await data.exportAllData(me);
    expect(out.format).toBe("sobremesa-export");
    expect(out.account?.email).toBe("uid-me@example.test");
    expect(out.learner?.studyDays).toBe(1);
    expect((out.journal as { body: string }[]).map((e) => e.body)).toEqual(["Me llamo Ana y vivo en Puebla."]);
    expect((out.preferences as { session_length: string }[])[0].session_length).toBe("corta");
    expect((out.permissions as { kind: string }[]).map((p) => p.kind)).toEqual(["tutor"]);
    expect((out.answers as unknown[]).length).toBeGreaterThan(0);
    const text = JSON.stringify(out);
    expect(text).not.toContain(me);
    expect(text).not.toContain(other);
    expect(text).not.toContain("learner_id");
  });

  test("a browser with nothing stored gets an empty file, and nothing is created", async () => {
    const out = await data.exportAllData(null);
    expect(out.account).toBeNull();
    expect(out.learner).toBeNull();
    expect(await q(`SELECT * FROM learners`)).toHaveLength(0);
  });
});

describe("delete everything", () => {
  test("removes every row about the learner, their rate-limit counters and the cookie; others keep theirs", async () => {
    const other = await busyLearner();
    newBrowser();
    const me = await busyLearner();
    await signInData("uid-delete");
    expect((await rowsFor(me)).accounts).toBe(1);
    expect(await q(`SELECT * FROM rate_limits WHERE bucket LIKE $1`, [`%:learner:${me}`])).not.toHaveLength(0);

    expect(await data.deleteAllData(me)).toEqual({ deleted: true });
    expect(Object.values(await rowsFor(me)).every((n) => n === 0)).toBe(true);
    expect(await q(`SELECT * FROM rate_limits WHERE bucket LIKE $1`, [`%:learner:${me}`])).toHaveLength(0);
    expect(cookieJar.get("sobremesa_learner")).toBeUndefined();

    const theirs = await rowsFor(other);
    expect(theirs.learners).toBe(1);
    expect(theirs.journal_entries).toBe(1);
    expect(theirs.consents).toBe(1);
  });

  test("signing in again after deleting starts an empty account", async () => {
    await busyLearner();
    await signInData("uid-again");
    await data.deleteAllData(learner());
    await signInData("uid-again");
    const fresh = learner();
    const counts = await rowsFor(fresh);
    expect(counts.journal_entries).toBe(0);
    expect(counts.evidence_events).toBe(0);
    expect(counts.consents).toBe(0);
  });

  test("with nothing stored there is nothing to delete", async () => {
    expect(await data.deleteAllData(null)).toEqual({ deleted: false });
  });
});
