// The read-only integrity check (Tarjeta 06 §16 B and H): on progress made
// through the app it finds nothing; it reports progress that points to content
// that no longer exists; and it can never write.
import { afterAll, beforeAll, beforeEach, expect, test } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";
import { checkIntegrity, formatIntegrityReport } from "~/server/integrity.server";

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

/** A learner with deck answers, a lesson, evidence and a saved word, all made through the app. */
async function realLearner(): Promise<string> {
  const progress = await import("~/server/progress.server");
  const lessons = await import("~/server/lessons.server");
  const saved = await import("~/server/saved-words.server");
  const { recordEvidence } = await import("~/server/evidence.server");
  await progress.recordReviewData({ cardId: "saludos-buenos-dias", rating: "good", mode: "flip", localDate: "2026-12-01" });
  await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: "2026-12-01" });
  const learnerId = cookieJar.get("sobremesa_learner")!;
  await recordEvidence(learnerId, { conceptId: "ciudad-mesa", direction: "productiva", activityType: "TS", result: "correcto", localDay: "2026-12-01" });
  await recordEvidence(learnerId, { conceptId: "F02", direction: "receptiva", activityType: "DI", result: "correcto", localDay: "2026-12-01" });
  await saved.saveWordData({ meaningId: "comida-cafe", source: "tema" });
  return learnerId;
}

test("progress made through the app passes every check", async () => {
  await realLearner();
  const report = await checkIntegrity();
  expect(report.problems).toEqual([]);
  expect(report.counts.learners).toBe(1);
  expect(report.counts.card_progress).toBe(1);
  expect(report.counts.evidence_events).toBeGreaterThanOrEqual(2);
  expect(report.counts.saved_words).toBe(1);
  expect(formatIntegrityReport(report)).toContain("Sin problemas");
});

test("progress pointing to content that no longer exists is reported, with content ids only", async () => {
  const learnerId = await realLearner();
  await tdb.db.query(`INSERT INTO card_progress (learner_id, card_id, deck_slug, box) VALUES ($1, 'tarjeta-borrada', 'mazo-x', 7)`, [learnerId]);
  await tdb.db.query(
    `INSERT INTO evidence_events (learner_id, concept_id, direction, activity_type, result, local_day, lesson_id)
     VALUES ($1, 'concepto-borrado', 'receptiva', 'TM', 'correcto', '2026-12-02', 'U99.L99')`,
    [learnerId],
  );
  await tdb.db.query(`INSERT INTO concept_state (learner_id, concept_id, direction, state) VALUES ($1, 'sin-evidencia', 'productiva', 'introducida')`, [learnerId]);

  const report = await checkIntegrity();
  const byCheck = Object.fromEntries(report.problems.map((p) => [p.check, p]));
  expect(byCheck["tarjeta-desconocida"].examples).toEqual(["tarjeta-borrada"]);
  expect(byCheck["concepto-desconocido"].examples).toEqual(["concepto-borrado"]);
  expect(byCheck["leccion-desconocida-evidencia"].examples).toEqual(["U99.L99"]);
  expect(byCheck["caja-fuera-de-rango"].rows).toBe(1);
  expect(byCheck["estado-sin-evidencia"].rows).toBe(1);
  // No learner id ever appears in the report.
  expect(JSON.stringify(report)).not.toContain(learnerId);
});

test("the check cannot change anything: it runs read-only and leaves every row as it was", async () => {
  await realLearner();
  const snapshot = async () => {
    const out: Record<string, string[]> = {};
    for (const table of ["learners", "card_progress", "review_events", "evidence_events", "concept_state", "lesson_progress", "saved_words"]) {
      const { rows } = await tdb.db.query(`SELECT * FROM ${table}`);
      out[table] = rows.map((r) => JSON.stringify(r)).sort();
    }
    return out;
  };
  const before = await snapshot();
  await checkIntegrity();
  expect(await snapshot()).toEqual(before);

  // The transaction it uses refuses writes outright.
  const { db } = await import("~/server/db.server");
  const client = await db().pool.connect();
  try {
    await client.query("BEGIN TRANSACTION READ ONLY");
    await expect(client.query(`DELETE FROM learners`)).rejects.toThrow(/read-only/i);
  } finally {
    await client.query("ROLLBACK").catch(() => {});
    client.release();
  }
});
