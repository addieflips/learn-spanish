// The session length values and the sitting that decides when a lesson offers
// a good place to stop (Blueprint §4.4, §8.5).
import { describe, expect, test } from "vitest";
import {
  DEFAULT_SESSION_LENGTH,
  SESSION_LENGTHS,
  SITTING_IDLE_MS,
  isSessionLength,
  nextSitting,
  sessionLengthInfo,
  shouldOfferStop,
  timeUsed,
} from "~/lib/session-length";

const MIN = 60_000;

describe("session lengths", () => {
  test("short, standard and long are about 5, 15 and 30 minutes; standard is the default", () => {
    expect(SESSION_LENGTHS.map((s) => [s.id, s.minutes])).toEqual([
      ["corta", 5],
      ["estandar", 15],
      ["larga", 30],
    ]);
    expect(DEFAULT_SESSION_LENGTH).toBe("estandar");
  });

  test("review and warm-ups grow with the time, always small and capped", () => {
    for (let i = 1; i < SESSION_LENGTHS.length; i++) {
      expect(SESSION_LENGTHS[i].reviewItems).toBeGreaterThan(SESSION_LENGTHS[i - 1].reviewItems);
      expect(SESSION_LENGTHS[i].warmupItems).toBeGreaterThan(SESSION_LENGTHS[i - 1].warmupItems);
    }
    for (const s of SESSION_LENGTHS) {
      expect(s.reviewItems).toBeLessThanOrEqual(20);
      expect(s.warmupItems).toBeGreaterThanOrEqual(2);
    }
  });

  test("only the three ids are accepted", () => {
    expect(isSessionLength("corta")).toBe(true);
    expect(isSessionLength("larga")).toBe(true);
    for (const bad of ["", "short", "CORTA", null, undefined, 5]) expect(isSessionLength(bad)).toBe(false);
    expect(sessionLengthInfo("larga").minutes).toBe(30);
  });
});

describe("the sitting", () => {
  const t0 = Date.UTC(2026, 11, 1, 9, 0);

  test("starts with the first step and continues while the learner keeps going", () => {
    const first = nextSitting(null, t0);
    expect(first).toEqual({ startedAt: t0, lastActiveAt: t0, stopOffered: false });
    const later = nextSitting(first, t0 + 10 * MIN);
    expect(later).toEqual({ startedAt: t0, lastActiveAt: t0 + 10 * MIN, stopOffered: false });
  });

  test("a quiet half hour starts a new sitting, so yesterday's time never counts today", () => {
    const sitting = { startedAt: t0, lastActiveAt: t0 + 4 * MIN, stopOffered: true };
    const resumed = nextSitting(sitting, t0 + 4 * MIN + SITTING_IDLE_MS + 1);
    expect(resumed.startedAt).toBe(t0 + 4 * MIN + SITTING_IDLE_MS + 1);
    expect(resumed.stopOffered).toBe(false);
    // A clock that went backwards also starts fresh.
    expect(nextSitting(sitting, t0 - MIN).startedAt).toBe(t0 - MIN);
  });

  test("a good place to stop is offered once the chosen time is used, and only once", () => {
    const sitting = nextSitting(null, t0);
    expect(shouldOfferStop(sitting, "corta", t0 + 4 * MIN)).toBe(false);
    expect(shouldOfferStop(sitting, "corta", t0 + 5 * MIN)).toBe(true);
    expect(shouldOfferStop(sitting, "estandar", t0 + 5 * MIN)).toBe(false);
    expect(shouldOfferStop(sitting, "larga", t0 + 29 * MIN)).toBe(false);
    expect(shouldOfferStop({ ...sitting, stopOffered: true }, "corta", t0 + 9 * MIN)).toBe(false);
    expect(timeUsed(null, "corta", t0)).toBe(false);
  });
});
