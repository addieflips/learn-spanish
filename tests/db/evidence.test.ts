// Evidence and concept state against a real Postgres (decision R1):
// recording attempts, mastery across days, deck study read as review strength
// only (R7), reset, merge on sign-in, and deleting a learner.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const { EvidenceError, getConceptProgress, getVocabularySummary, recordEvidence } = await import("~/server/evidence.server");
const { resetProgressData, signInData } = await import("~/server/progress.server");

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

const LEARNER = "learner-evidence-0001";
const DAY = 86400000;
const START = Date.parse("2026-12-01T15:00:00Z");
const at = (day: number) => new Date(START + day * DAY);
const localDay = (day: number) => at(day).toISOString().slice(0, 10);

function attempt(day: number, activityType: string, result: "correcto" | "incorrecto", direction: "receptiva" | "productiva" = "productiva", conceptId = "ciudad-mesa") {
  return recordEvidence(LEARNER, { conceptId, direction, activityType, result, localDay: localDay(day), at: at(day) });
}

describe("recording evidence", () => {
  test("an attempt is stored and the state follows", async () => {
    const state = await attempt(0, "TS", "correcto");
    expect(state).toMatchObject({ state: "en-consolidacion", attempts: 1, correct: 1, mastered: false });
    const [row] = await tdb.db.query(`SELECT * FROM concept_state WHERE learner_id = $1`, [LEARNER]).then((r) => r.rows);
    expect(row).toMatchObject({ concept_id: "ciudad-mesa", direction: "productiva", review_strength: 1 });
    const events = await tdb.db.query(`SELECT count(*)::int AS n FROM evidence_events WHERE learner_id = $1`, [LEARNER]);
    expect(events.rows[0].n).toBe(1);
  });

  test("mastery needs successes on different days across a week, of two kinds", async () => {
    await attempt(0, "TS", "correcto");
    await attempt(3, "OP", "correcto");
    const third = await attempt(8, "TS", "correcto");
    expect(third.mastered).toBe(true);
    const [progress] = await getConceptProgress(LEARNER, ["ciudad-mesa"]);
    expect(progress.label).toBe("Lo uso");
    expect(await getVocabularySummary(LEARNER)).toMatchObject({ "Lo uso": 1 });
  });

  test("multiple choice is stored but never counts", async () => {
    for (const day of [0, 3, 8, 12]) await attempt(day, "OM", "correcto", "receptiva");
    const [progress] = await getConceptProgress(LEARNER, ["ciudad-mesa"]);
    expect(progress.receptive.mastered).toBe(false);
    expect(progress.label).toBe("Practicando");
  });

  test("a duplicate card is recorded under its primary sense", async () => {
    await attempt(0, "TM", "correcto", "receptiva", "local-ojo-espana-y-doble-sentido-jugo");
    const rows = await tdb.db.query(`SELECT DISTINCT concept_id FROM evidence_events WHERE learner_id = $1`, [LEARNER]);
    expect(rows.rows).toEqual([{ concept_id: "mercado-jugo" }]);
  });

  test("impossible evidence is rejected before anything is written", async () => {
    await expect(attempt(0, "OM", "correcto", "productiva")).rejects.toBeInstanceOf(EvidenceError); // choosing is not producing
    await expect(attempt(0, "TS", "correcto", "productiva", "no-such-card")).rejects.toBeInstanceOf(EvidenceError);
    const events = await tdb.db.query(`SELECT count(*)::int AS n FROM evidence_events`);
    expect(events.rows[0].n).toBe(0);
  });
});

describe("deck study (decision R7)", () => {
  async function studied(box: number) {
    await tdb.db.query(`INSERT INTO learners (id) VALUES ($1)`, [LEARNER]);
    await tdb.db.query(
      `INSERT INTO card_progress (learner_id, card_id, deck_slug, box, due_at) VALUES ($1, 'ciudad-mesa', 'ciudad', $2, now() - interval '1 hour')`,
      [LEARNER, box],
    );
  }

  test("is read as review strength, never as mastery", async () => {
    await studied(5);
    const [progress] = await getConceptProgress(LEARNER, ["ciudad-mesa"]);
    expect(progress.carriedOver).toBe(true);
    expect(progress.receptive.strength).toBe(5);
    expect(progress.receptive.mastered).toBe(false);
    expect(progress.label).not.toBe("Lo entiendo");
    expect(await getVocabularySummary(LEARNER)).toMatchObject({ "Lo entiendo": 0, "Lo uso": 0 });
  });

  test("is the starting strength of the first receptive attempt, and is not copied", async () => {
    await studied(3);
    await recordEvidence(LEARNER, { conceptId: "ciudad-mesa", direction: "receptiva", activityType: "TM", result: "correcto", localDay: localDay(0) });
    const [row] = (await tdb.db.query(`SELECT review_strength FROM concept_state WHERE learner_id = $1`, [LEARNER])).rows;
    expect(row.review_strength).toBe(4);
    const cards = await tdb.db.query(`SELECT box FROM card_progress WHERE learner_id = $1`, [LEARNER]);
    expect(cards.rows[0].box).toBe(3); // untouched
  });
});

describe("learner changes", () => {
  test("reset clears evidence and state but keeps the learner", async () => {
    await attempt(0, "TS", "correcto");
    cookieJar.set("sobremesa_learner", LEARNER);
    await resetProgressData();
    const n = async (table: string) => (await tdb.db.query(`SELECT count(*)::int AS n FROM ${table}`)).rows[0].n;
    expect(await n("evidence_events")).toBe(0);
    expect(await n("concept_state")).toBe(0);
    expect(await n("learners")).toBe(1);
  });

  test("signing in merges signed-out evidence into the account and recomputes mastery", async () => {
    // The account studied on two days on another device (signing in adopts that learner)…
    await attempt(0, "TS", "correcto");
    await attempt(3, "OP", "correcto");
    cookieJar.set("sobremesa_learner", LEARNER);
    await signInData("uid-merge");
    // …then a signed-out browser answered once more, on day 8.
    newBrowser();
    await recordEvidence("browser-signed-out-01", {
      conceptId: "ciudad-mesa",
      direction: "productiva",
      activityType: "TS",
      result: "correcto",
      localDay: localDay(8),
      at: at(8),
    });
    cookieJar.set("sobremesa_learner", "browser-signed-out-01");
    await signInData("uid-merge");
    const events = await tdb.db.query(`SELECT DISTINCT learner_id FROM evidence_events`);
    expect(events.rows).toEqual([{ learner_id: LEARNER }]);
    const [progress] = await getConceptProgress(LEARNER, ["ciudad-mesa"]);
    expect(progress.productive.mastered).toBe(true); // three days only together
  });

  test("deleting a learner deletes their evidence (cascade)", async () => {
    await attempt(0, "TS", "correcto");
    await tdb.db.query(`DELETE FROM learners WHERE id = $1`, [LEARNER]);
    expect((await tdb.db.query(`SELECT count(*)::int AS n FROM evidence_events`)).rows[0].n).toBe(0);
    expect((await tdb.db.query(`SELECT count(*)::int AS n FROM concept_state`)).rows[0].n).toBe(0);
  });
});
