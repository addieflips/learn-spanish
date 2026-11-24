// Applies every migration to the local development database in .netlify/db
// (the one `npm run dev` uses), so pages that read progress work locally
// without a separate Netlify CLI step. Safe to run repeatedly: migrations that
// already ran are skipped.
import path from "node:path";
import { NetlifyDB } from "@netlify/database-dev";

const root = path.resolve(import.meta.dirname, "..");
const db = new NetlifyDB({ directory: path.join(root, ".netlify/db"), logger: () => {} });
try {
  await db.start();
  const applied = await db.applyMigrations(path.join(root, "netlify/database/migrations"));
  console.log(applied.length ? `Applied migrations: ${applied.join(", ")}` : "Local database is up to date.");
} catch (error) {
  // Usually means the dev server is already running and holds the database.
  console.warn(`Could not migrate the local database (${error instanceof Error ? error.message : error}).`);
  console.warn("Stop `npm run dev` and run `npm run db:migrate` again.");
} finally {
  await db.stop().catch(() => {});
}
