// Tarjeta 06 §16: the vocabulary migrations keep every learner's data, and
// their rollback scripts undo them without touching anything that was there
// before. The database starts as production has it before these changes, is
// filled through the app itself, then migrated up, used, and rolled back.
import { readFileSync } from "node:fs";
import path from "node:path";
import { afterAll, beforeAll, expect, test } from "vitest";
import { NetlifyDB } from "@netlify/database-dev";
import { newBrowser, cookieJar } from "../helpers/setup";
import { MIGRATIONS_DIR } from "../helpers/test-db";
import { closeDatabase } from "~/server/db.server";

const BEFORE = "20261201210000_tutor";
const NEW = ["20261203120000_saved_words", "20261203130000_life_areas", "20261216120000_address_and_interface"];
const ROLLBACK_DIR = path.resolve(MIGRATIONS_DIR, "../rollback");

let db: NetlifyDB;
beforeAll(async () => {
  db = new NetlifyDB({ logger: () => {} });
  const url = await db.start();
  process.env.NETLIFY_DB_URL = url;
  process.env.NETLIFY_DB_DRIVER = "server";
});
afterAll(async () => {
  await closeDatabase();
  await db.stop();
});

/** Every table's rows (and columns), for comparing before and after. */
async function snapshot(): Promise<Record<string, unknown[]>> {
  const { rows: tables } = await db.query<{ table_name: string }>(
    `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_type = 'BASE TABLE' ORDER BY table_name`,
  );
  const out: Record<string, unknown[]> = {};
  for (const { table_name } of tables) {
    // Migration bookkeeping and rate-limit counters are not learner data.
    if (/migration/i.test(table_name) || table_name === "rate_limits") continue;
    const { rows } = await db.query(`SELECT * FROM "${table_name}"`);
    out[table_name] = rows.map((r) => JSON.stringify(r)).sort();
  }
  return out;
}

test("the new tables and column keep all existing data, and rolling back restores the database exactly", async () => {
  await db.applyMigrations(MIGRATIONS_DIR, BEFORE);

  // A learner with lessons, answers, review, a journal entry and a session length, made through the app.
  newBrowser();
  const lessons = await import("~/server/lessons.server");
  const journal = await import("~/server/journal.server");
  const prefs = await import("~/server/preferences.server");
  await lessons.continueLessonData({ lessonSlug: "u01-l01", activityId: "U01.L01.a01", localDate: "2026-12-01" });
  const learnerId = cookieJar.get("sobremesa_learner")!;
  const { recordEvidence } = await import("~/server/evidence.server");
  await recordEvidence(learnerId, { conceptId: "ciudad-mesa", direction: "productiva", activityType: "TS", result: "correcto", localDay: "2026-12-01" });
  await recordEvidence(learnerId, { conceptId: "ciudad-mesa", direction: "receptiva", activityType: "OM", result: "incorrecto", localDay: "2026-12-02" });
  await journal.saveEntryData({ id: null, text: "Mi casa tiene una mesa.", promptId: null });
  await prefs.saveSessionLength(learnerId, false, "corta");
  const before = await snapshot();
  expect(before.evidence_events.length).toBeGreaterThanOrEqual(2);
  expect(before.saved_words).toBeUndefined();

  // Up: nothing that was there changes; preferences only gain an empty life_areas.
  await db.applyMigrations(MIGRATIONS_DIR);
  const after = await snapshot();
  for (const [table, rows] of Object.entries(before)) {
    if (table === "learner_preferences") continue;
    expect(after[table], table).toEqual(rows);
  }
  const { rows: pref } = await db.query<{ session_length: string; life_areas: string[] }>(`SELECT session_length, life_areas FROM learner_preferences`);
  expect(pref).toEqual([{ session_length: "corta", life_areas: [] }]);
  expect(after.saved_words).toEqual([]);

  // Used: a saved word and life areas.
  const saved = await import("~/server/saved-words.server");
  await saved.saveWordData({ meaningId: "ciudad-mesa", source: "tema" });
  await prefs.saveLifeAreas(learnerId, false, ["casa"]);
  expect(await prefs.loadLifeAreas(learnerId)).toEqual(["casa"]);

  // Down, newest first: the new things go; everything from before is exactly as it was.
  for (const name of [...NEW].reverse()) await db.exec(readFileSync(path.join(ROLLBACK_DIR, `${name}.down.sql`), "utf8"));
  const rolledBack = await snapshot();
  expect(rolledBack.saved_words).toBeUndefined();
  for (const [table, rows] of Object.entries(before)) {
    if (table === "learner_preferences") {
      // Only updated_at moved (saving life areas touched the row); the choice is as it was.
      const strip = (list: unknown[]) => list.map((r) => ({ ...JSON.parse(r as string), updated_at: null }));
      expect(strip(rolledBack[table]), table).toEqual(strip(rows));
      continue;
    }
    expect(rolledBack[table], table).toEqual(rows);
  }
});

test("every new migration has a rollback script, kept outside the migrations folder", () => {
  for (const name of NEW) {
    const down = readFileSync(path.join(ROLLBACK_DIR, `${name}.down.sql`), "utf8");
    expect(down).toMatch(/DROP (TABLE|COLUMN) IF EXISTS/);
    expect(readFileSync(path.join(MIGRATIONS_DIR, name, "migration.sql"), "utf8")).toContain(`${name}.down.sql`);
  }
});
