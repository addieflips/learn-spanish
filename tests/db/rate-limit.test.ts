// Rate limits on the write endpoints (decision R21, audit P0-4), against a
// real Postgres: the counter, the per-learner and per-network limits, and the
// friendly 429 the page sees.
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser, requestHeaders, responseStatus } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";
import { FRIENDLY_ERRORS } from "~/lib/errors";
import { withFriendlyErrors } from "~/server/errors.server";
import { recordReviewData, resetProgressData } from "~/server/progress.server";
import { LIMITS, RateLimitError, hit } from "~/server/rate-limit.server";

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
  // Windows are fixed clock windows: a run that crossed a minute or hour
  // boundary would start a fresh window and never reach the limit. Only Date
  // is frozen, mid-window, so timers and the database keep working.
  vi.useFakeTimers({ toFake: ["Date"], now: new Date("2026-12-01T15:20:30Z") });
});
afterEach(() => {
  vi.useRealTimers();
});

const answer = () => recordReviewData({ cardId: "saludos-buenos-dias", rating: "good", mode: "flip", localDate: "2026-11-25" });

/** Use up this learner's answers for the current window, without waiting on real answers. */
async function useUpAnswers() {
  await answer(); // creates the learner and its cookie
  const learner = cookieJar.get("sobremesa_learner")!;
  // The first answer counted as a new learner, not against the learner itself.
  for (let i = 0; i < LIMITS.answersPerLearner.max; i++) await hit(`answers:learner:${learner}`, LIMITS.answersPerLearner);
}

describe("the counter", () => {
  test("allows up to the limit in a window, then refuses", async () => {
    const limit = { max: 3, windowSeconds: 60 };
    const now = new Date("2026-11-25T12:00:10Z");
    for (let i = 1; i <= 3; i++) expect(await hit("t:a", limit, now)).toBe(i);
    await expect(hit("t:a", limit, now)).rejects.toBeInstanceOf(RateLimitError);
  });

  test("a new window starts fresh, and buckets are separate", async () => {
    const limit = { max: 1, windowSeconds: 60 };
    await hit("t:b", limit, new Date("2026-11-25T12:00:10Z"));
    await expect(hit("t:b", limit, new Date("2026-11-25T12:00:50Z"))).rejects.toBeInstanceOf(RateLimitError);
    expect(await hit("t:b", limit, new Date("2026-11-25T12:01:05Z"))).toBe(1);
    expect(await hit("t:c", limit, new Date("2026-11-25T12:00:50Z"))).toBe(1);
  });

  test("says when to try again", async () => {
    const limit = { max: 0, windowSeconds: 60 };
    const error = await hit("t:d", limit, new Date("2026-11-25T12:00:45Z")).catch((e) => e);
    expect(error.retryAfterSeconds).toBe(15);
  });
});

describe("answers", () => {
  test("one learner can answer about once a second, but not faster for a whole minute", async () => {
    await useUpAnswers();
    await expect(answer()).rejects.toBeInstanceOf(RateLimitError);
    // Refused answers change nothing.
    const events = await tdb.db.query(`SELECT count(*)::int AS n FROM review_events`);
    expect(events.rows[0].n).toBe(1);
  });

  test("one network cannot create endless anonymous learners", async () => {
    requestHeaders.set("x-nf-client-connection-ip", "203.0.113.7");
    for (let i = 0; i < LIMITS.newLearnersPerIp.max; i++) {
      cookieJar.clear(); // a fresh browser each time
      await answer();
    }
    cookieJar.clear();
    await expect(answer()).rejects.toBeInstanceOf(RateLimitError);
    const learners = await tdb.db.query(`SELECT count(*)::int AS n FROM learners`);
    expect(learners.rows[0].n).toBe(LIMITS.newLearnersPerIp.max);
  });

  test("a learner who is refused gets a calm message and a 429", async () => {
    await useUpAnswers();
    const error = await withFriendlyErrors("review", answer).catch((e) => e);
    expect(error.message).toBe(FRIENDLY_ERRORS.rateLimit);
    expect(responseStatus.value).toBe(429);
  });
});

test("resets are limited per learner", async () => {
  await answer();
  for (let i = 0; i < LIMITS.resetsPerLearner.max; i++) await resetProgressData();
  await expect(resetProgressData()).rejects.toBeInstanceOf(RateLimitError);
});

test("old windows are pruned by the request's clock, never the current window", async () => {
  const limit = { max: 5, windowSeconds: 60 };
  const now = new Date("2026-11-25T12:00:10Z");
  await hit("t:old", limit, new Date("2026-11-23T12:00:10Z"));
  const random = vi.spyOn(Math, "random").mockReturnValue(0); // always prune
  try {
    expect(await hit("t:p", limit, now)).toBe(1);
    expect(await hit("t:p", limit, now)).toBe(2); // the current window survives the prune
    const old = await tdb.db.query(`SELECT count(*)::int AS n FROM rate_limits WHERE bucket = 't:old'`);
    expect(old.rows[0].n).toBe(0);
  } finally {
    random.mockRestore();
  }
});
