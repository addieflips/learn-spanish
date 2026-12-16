// Session length (Blueprint §4.4, §8.5; Tarjeta 02 S3) against a real
// Postgres: the choice is saved per learner, follows them when they sign in,
// survives a progress reset, and sizes review rounds and warm-ups.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const prefs = await import("~/server/preferences.server");
const practice = await import("~/server/practice.server");
const lessons = await import("~/server/lessons.server");
const { recordEvidence } = await import("~/server/evidence.server");
const { resetProgressData, signInData, signOutData, ensureLearnerId, readLearnerId } = await import("~/server/progress.server");
const { LESSONS_BY_ID } = await import("~/lib/curriculum");
const { SESSION_LENGTHS, sessionLengthInfo } = await import("~/lib/session-length");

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
const HOUR = 3600000;
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows as Record<string, unknown>[]);
const learner = () => cookieJar.get("sobremesa_learner")!;

/** What the setSessionLength server function does. */
async function choose(length: "corta" | "estandar" | "larga") {
  const isNew = readLearnerId() === null;
  return prefs.saveSessionLength(ensureLearnerId(), isNew, length);
}

async function finishLesson(lessonId: string, daysAgo: number) {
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

describe("the session length setting", () => {
  test("a learner who never chose gets the standard length, and reading it creates nothing", async () => {
    expect(await prefs.loadSessionLength(null)).toBe("estandar");
    expect(await prefs.loadSessionLength("someone-not-here")).toBe("estandar");
    expect(await q(`SELECT * FROM learners`)).toHaveLength(0);
  });

  test("choosing saves it for this learner, even before any answer, and it can change any time", async () => {
    await choose("corta");
    expect(learner()).toBeTruthy();
    expect(await prefs.loadSessionLength(learner())).toBe("corta");
    await choose("larga");
    expect(await prefs.loadSessionLength(learner())).toBe("larga");
    expect(await q(`SELECT learner_id, session_length FROM learner_preferences`)).toEqual([{ learner_id: learner(), session_length: "larga" }]);
  });

  test("the database refuses a length that isn't one of the three", async () => {
    await choose("corta");
    await expect(q(`UPDATE learner_preferences SET session_length = 'eterna' WHERE learner_id = $1`, [learner()])).rejects.toThrow();
  });

  test("one learner's choice never changes another's", async () => {
    await choose("corta");
    const first = learner();
    newBrowser();
    await choose("larga");
    expect(await prefs.loadSessionLength(first)).toBe("corta");
    expect(await prefs.loadSessionLength(learner())).toBe("larga");
  });

  test("resetting progress keeps it (it's a preference, not progress)", async () => {
    await choose("corta");
    await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: DAY });
    await resetProgressData();
    expect(await prefs.loadSessionLength(learner())).toBe("corta");
  });

  test("signing in brings a signed-out choice to the account; when both chose, the more recent wins", async () => {
    // The account chooses long on one device.
    await choose("larga");
    await signInData("uid-prefs");
    const account = learner();
    await signOutData();
    // Signed out on another device, the learner picks short, later.
    newBrowser();
    await choose("corta");
    await q(`UPDATE learner_preferences SET updated_at = now() + interval '1 minute' WHERE learner_id = $1`, [learner()]);
    await signInData("uid-prefs");
    expect(learner()).toBe(account);
    expect(await prefs.loadSessionLength(account)).toBe("corta");
    expect(await q(`SELECT * FROM learner_preferences`)).toHaveLength(1);
  });

  test("an older signed-out choice doesn't replace the account's newer one", async () => {
    newBrowser();
    await choose("corta");
    const anon = learner();
    await q(`UPDATE learner_preferences SET updated_at = now() - interval '1 day' WHERE learner_id = $1`, [anon]);
    newBrowser();
    await choose("larga");
    await signInData("uid-newer");
    const account = learner();
    await signOutData();
    cookieJar.set("sobremesa_learner", anon);
    await signInData("uid-newer");
    expect(await prefs.loadSessionLength(account)).toBe("larga");
    expect(await q(`SELECT * FROM learner_preferences WHERE learner_id = $1`, [anon])).toHaveLength(0);
  });

  test("a new account adopts this browser's choice", async () => {
    await choose("corta");
    await signInData("uid-fresh");
    expect(await prefs.loadSessionLength(learner())).toBe("corta");
  });
});

describe("review fits the session length", () => {
  test("after a long break, a round holds 5, 8 or 12 items for short, standard and long", async () => {
    await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: DAY });
    for (const id of ["U06.L01", "U06.L02", "U06.L03", "U06.L04", "U06.L05", "U06.L06"]) await finishLesson(id, 60);
    for (const length of SESSION_LENGTHS) {
      await choose(length.id);
      const session = await practice.getPracticeSessionData();
      expect(session.sessionLength).toBe(length.id);
      expect(session.items).toHaveLength(length.reviewItems);
    }
    expect(SESSION_LENGTHS.map((s) => s.reviewItems)).toEqual([5, practice.PRACTICE_SIZE, 12]);
  });

  test("a warm-up holds at most 2, 3 or 4 due items, never fewer than 2", async () => {
    await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: DAY });
    for (const id of ["U06.L01", "U06.L02", "U06.L03", "U06.L04", "U06.L05", "U06.L06"]) await finishLesson(id, 60);
    for (const length of SESSION_LENGTHS) {
      await choose(length.id);
      const warmup = await practice.getWarmupData("u06-l07");
      expect(warmup).toHaveLength(sessionLengthInfo(length.id).warmupItems);
    }
  });
});

describe("tú/usted and the Spanish interface (D2)", () => {
  async function chooseUi(change: { address?: "tu" | "usted"; language?: "en" | "es" }) {
    const isNew = readLearnerId() === null;
    return prefs.saveUiPrefs(ensureLearnerId(), isNew, change);
  }
  async function markLesson(lessonId: string, status: "en-curso" | "terminada") {
    const { lesson } = LESSONS_BY_ID.get(lessonId)!;
    await q(
      `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
       VALUES ($1, $2, $3, NULL, $4, now(), 1)`,
      [learner(), lessonId, status, lesson.version],
    );
  }

  test("a new learner gets English and tú; tú/usted can be chosen any time", async () => {
    expect(await prefs.loadUiPrefs(null)).toEqual({ language: "en", address: "tu", spanishAvailable: false });
    const saved = await chooseUi({ address: "usted" });
    expect(saved).toEqual({ language: "en", address: "usted", spanishAvailable: false });
    expect(await prefs.loadUiPrefs(learner())).toEqual(saved);
  });

  test("Spanish is refused before A2, and nothing is saved", async () => {
    await chooseUi({ address: "usted" });
    await markLesson("U15.L11", "terminada");
    await expect(chooseUi({ language: "es" })).rejects.toThrow(/A2/);
    expect((await prefs.loadUiPrefs(learner())).language).toBe("en");
  });

  test("finishing the A1 level check opens Spanish; choosing it keeps tú/usted", async () => {
    await chooseUi({ address: "usted" });
    await markLesson("U15.L12", "en-curso");
    expect(await prefs.reachedA2(learner())).toBe(false);
    await q(`UPDATE lesson_progress SET status = 'terminada' WHERE learner_id = $1`, [learner()]);
    expect(await prefs.reachedA2(learner())).toBe(true);
    expect(await chooseUi({ language: "es" })).toEqual({ language: "es", address: "usted", spanishAvailable: true });
  });

  test("any A2 lesson started also counts as reaching A2", async () => {
    const a2 = [...LESSONS_BY_ID.values()].find((l) => l.unit.level === "a2")!;
    await chooseUi({ address: "tu" });
    await markLesson(a2.lesson.id, "en-curso");
    expect((await prefs.loadUiPrefs(learner())).spanishAvailable).toBe(true);
  });

  test("the choices follow the learner when they sign in, with the session length", async () => {
    await choose("larga");
    await markLesson("U15.L12", "terminada");
    await chooseUi({ address: "usted", language: "es" });
    await signInData("uid-ui");
    const prefsNow = await prefs.loadUiPrefs(learner());
    expect(prefsNow).toMatchObject({ language: "es", address: "usted" });
    expect(await prefs.loadSessionLength(learner())).toBe("larga");
  });

  test("the database only accepts known values", async () => {
    await chooseUi({ address: "tu" });
    await expect(q(`UPDATE learner_preferences SET address = 'vos' WHERE learner_id = $1`, [learner()])).rejects.toThrow();
    await expect(q(`UPDATE learner_preferences SET interface_language = 'fr' WHERE learner_id = $1`, [learner()])).rejects.toThrow();
  });
});
