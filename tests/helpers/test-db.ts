// Starts a throwaway in-memory Postgres (the same PGlite server Netlify's dev
// tooling uses), applies every migration in netlify/database/migrations, and
// points the app's database code at it through NETLIFY_DB_URL.
import path from "node:path";
import { NetlifyDB } from "@netlify/database-dev";

export const MIGRATIONS_DIR = path.resolve(import.meta.dirname, "../../netlify/database/migrations");

export interface TestDatabase {
  db: NetlifyDB;
  url: string;
  /** Empty every app table between tests. */
  clear(): Promise<void>;
  stop(): Promise<void>;
}

export async function startTestDatabase(): Promise<TestDatabase> {
  const db = new NetlifyDB({ logger: () => {} });
  const url = await db.start();
  await db.applyMigrations(MIGRATIONS_DIR);
  process.env.NETLIFY_DB_URL = url;
  process.env.NETLIFY_DB_DRIVER = "server";
  return {
    db,
    url,
    async clear() {
      await db.exec("TRUNCATE rate_limits, tutor_usage, tutor_memory, tutor_messages, tutor_sessions, consents, learner_preferences, journal_versions, journal_entries, lesson_progress, evidence_events, concept_state, review_events, card_progress, accounts, learners RESTART IDENTITY CASCADE");
    },
    async stop() {
      const { closeDatabase } = await import("~/server/db.server");
      await closeDatabase();
      await db.stop();
    },
  };
}
