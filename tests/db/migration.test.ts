// The mastery migration must keep every existing learner's data and fill in
// recall evidence from the answers they already gave.
import { afterAll, beforeAll, expect, test } from "vitest";
import { NetlifyDB } from "@netlify/database-dev";
import { newBrowser, cookieJar } from "../helpers/setup";
import { MIGRATIONS_DIR } from "../helpers/test-db";
import { closeDatabase } from "~/server/db.server";
import { getProgressData } from "~/server/progress.server";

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

test("existing progress survives and inflated top boxes are no longer shown as the top stage", async () => {
  // The database as it is in production before this change.
  await db.applyMigrations(MIGRATIONS_DIR, "20261124120000_create_accounts");
  await db.exec(`
    INSERT INTO learners (id, last_studied_on, streak_days, longest_streak_days)
      VALUES ('learner-aaaa-1111', '2026-11-20', 1, 4);
    -- Re-run in one sitting until it showed Dominado: one day of recall only.
    INSERT INTO card_progress (learner_id, card_id, deck_slug, box, times_seen, times_correct)
      VALUES ('learner-aaaa-1111', 'saludos-buenos-dias', 'saludos', 5, 6, 6);
    -- Earned over three different days.
    INSERT INTO card_progress (learner_id, card_id, deck_slug, box, times_seen, times_correct)
      VALUES ('learner-aaaa-1111', 'saludos-buenas-tardes', 'saludos', 5, 4, 4);
    -- Only ever answered with multiple choice.
    INSERT INTO card_progress (learner_id, card_id, deck_slug, box, times_seen, times_correct)
      VALUES ('learner-aaaa-1111', 'saludos-buenas-noches', 'saludos', 5, 5, 5);
    INSERT INTO review_events (learner_id, card_id, deck_slug, correct, mode, reviewed_on) VALUES
      ('learner-aaaa-1111', 'saludos-buenos-dias', 'saludos', true, 'flip', '2026-11-20'),
      ('learner-aaaa-1111', 'saludos-buenos-dias', 'saludos', true, 'flip', '2026-11-20'),
      ('learner-aaaa-1111', 'saludos-buenas-tardes', 'saludos', true, 'flip', '2026-11-01'),
      ('learner-aaaa-1111', 'saludos-buenas-tardes', 'saludos', true, 'flip', '2026-11-04'),
      ('learner-aaaa-1111', 'saludos-buenas-tardes', 'saludos', false, 'flip', '2026-11-08'),
      ('learner-aaaa-1111', 'saludos-buenas-tardes', 'saludos', true, 'flip', '2026-11-18'),
      ('learner-aaaa-1111', 'saludos-buenas-noches', 'saludos', true, 'choice', '2026-11-02'),
      ('learner-aaaa-1111', 'saludos-buenas-noches', 'saludos', true, 'choice', '2026-11-09');
  `);

  await db.applyMigrations(MIGRATIONS_DIR);

  const { rows } = await db.query<{ card_id: string; box: number; recall_days: number; last_recall_on: string | null; times_seen: number }>(
    `SELECT card_id, box, recall_days, to_char(last_recall_on, 'YYYY-MM-DD') AS last_recall_on, times_seen
       FROM card_progress ORDER BY card_id`,
  );
  // Nothing removed or rewritten: boxes and counts are as they were.
  expect(rows).toEqual([
    { card_id: "saludos-buenas-noches", box: 5, recall_days: 0, last_recall_on: null, times_seen: 5 },
    { card_id: "saludos-buenas-tardes", box: 5, recall_days: 3, last_recall_on: "2026-11-18", times_seen: 4 },
    { card_id: "saludos-buenos-dias", box: 5, recall_days: 1, last_recall_on: "2026-11-20", times_seen: 6 },
  ]);
  const events = await db.query<{ n: number }>(`SELECT count(*)::int AS n FROM review_events`);
  expect(events.rows[0].n).toBe(8);

  // What the learner now sees: only the card recalled on 3 days is at the top stage.
  newBrowser();
  cookieJar.set("sobremesa_learner", "learner-aaaa-1111");
  const progress = await getProgressData();
  expect(progress.cardsStrong).toBe(1);
  expect(progress.stageSpread).toEqual([0, 0, 0, 0, 2, 1]);
  // The old reset-to-1 streak is replaced by study days, counted from history.
  expect(progress.streak.studyDays).toBe(7);
});
