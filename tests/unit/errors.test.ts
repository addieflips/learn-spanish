import { describe, expect, test, vi } from "vitest";
import { notFound } from "@tanstack/react-router";
import { errorRef } from "~/lib/errors";
import { withFriendlyErrors } from "~/server/errors.server";

describe("withFriendlyErrors", () => {
  test("replaces a database error with a plain message and logs the details", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    const failing = () => Promise.reject(new Error('Failed query: SELECT card_id FROM card_progress WHERE learner_id = $1'));
    const error = await withFriendlyErrors("progress", failing).catch((e: Error) => e);
    expect(error).toBeInstanceOf(Error);
    expect((error as Error).message).toMatch(/^We couldn't load your progress just now\. \(ref [A-Z0-9]{6}\)$/);
    expect((error as Error).message).not.toMatch(/SELECT|card_progress|query/i);
    expect((error as Error).stack).toBeUndefined();
    // The full detail went to the server log, with the same reference.
    const ref = errorRef(error);
    expect(log).toHaveBeenCalledTimes(1);
    expect(String(log.mock.calls[0][0])).toContain(`ref ${ref}`);
    expect(String((log.mock.calls[0][1] as Error).message)).toContain("SELECT card_id");
    log.mockRestore();
  });

  test("passes results and router not-found signals through untouched", async () => {
    await expect(withFriendlyErrors("home", () => 42)).resolves.toBe(42);
    const signal = notFound();
    await expect(withFriendlyErrors("session", () => Promise.reject(signal))).rejects.toBe(signal);
  });
});
