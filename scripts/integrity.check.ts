// Runs the read-only progress integrity check (src/server/integrity.server.ts)
// against the database in NETLIFY_DB_URL and prints the report.
// Usage: NETLIFY_DB_URL="<connection string>" npm run check:integrity
import { expect, test } from "vitest";

test("progress integrity (read-only)", async () => {
  if (!process.env.NETLIFY_DB_URL) {
    throw new Error("Set NETLIFY_DB_URL to the database's connection string first (see scripts/integrity.md).");
  }
  const { checkIntegrity, formatIntegrityReport } = await import("~/server/integrity.server");
  const { closeDatabase } = await import("~/server/db.server");
  try {
    const report = await checkIntegrity();
    console.log(`\n${formatIntegrityReport(report)}\n`);
    expect(report.problems, "see the report above").toEqual([]);
  } finally {
    await closeDatabase();
  }
});
