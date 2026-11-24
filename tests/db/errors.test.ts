// With the database unreachable, pages must get a friendly message, never
// connection strings or SQL.
import { afterAll, beforeAll, expect, test, vi } from "vitest";
import "../helpers/setup";
import { closeDatabase } from "~/server/db.server";
import { withFriendlyErrors } from "~/server/errors.server";
import { getProgressData, recordReviewData } from "~/server/progress.server";

beforeAll(async () => {
  await closeDatabase();
  // Nothing listens on this port.
  process.env.NETLIFY_DB_URL = "postgres://user:secret@127.0.0.1:9/sobremesa";
  process.env.NETLIFY_DB_DRIVER = "server";
});
afterAll(async () => {
  await closeDatabase();
});

test("a database outage becomes a plain message with a reference", async () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const save = await withFriendlyErrors("review", () =>
    recordReviewData({ cardId: "saludos-buenos-dias", rating: "good", mode: "flip", localDate: "2026-11-24" }),
  ).catch((e: Error) => e);
  expect((save as Error).message).toMatch(/^That answer didn't save\. \(ref [A-Z0-9]{6}\)$/);

  const page = await withFriendlyErrors("progress", getProgressData).catch((e: Error) => e);
  expect((page as Error).message).toMatch(/^We couldn't load your progress just now\./);
  expect((page as Error).message).not.toMatch(/secret|127\.0\.0\.1|ECONNREFUSED|SELECT/);
  expect(log).toHaveBeenCalledTimes(2);
  log.mockRestore();
});
