import { describe, expect, test } from "vitest";
import { daysBetween, localDate, rachaHint, rachaStatus, shiftDay } from "~/lib/dates";

describe("date helpers", () => {
  test("shiftDay and daysBetween work across month and year ends", () => {
    expect(shiftDay("2026-03-01", -1)).toBe("2026-02-28");
    expect(shiftDay("2026-12-31", 1)).toBe("2027-01-01");
    expect(daysBetween("2026-11-20", "2026-11-24")).toBe(4);
  });
  test("localDate is YYYY-MM-DD", () => {
    expect(localDate()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe("racha", () => {
  const recent = (days: string[]) => days.map((day) => ({ day, reviews: 3 }));

  test("a new learner has not started", () => {
    const status = rachaStatus({ studyDays: 0, lastStudiedOn: null, recent: [] }, "2026-11-24");
    expect(status).toEqual({ state: "new", daysThisWeek: 0 });
    expect(rachaHint(status)).toMatch(/begin/i);
  });

  test("studying today counts", () => {
    const streak = { studyDays: 5, lastStudiedOn: "2026-11-24", recent: recent(["2026-11-24", "2026-11-23", "2026-11-10"]) };
    expect(rachaStatus(streak, "2026-11-24")).toEqual({ state: "today", daysThisWeek: 2 });
  });

  test("a break pauses the racha instead of resetting it, with no pressure in the wording", () => {
    const streak = { studyDays: 12, lastStudiedOn: "2026-11-01", recent: recent(["2026-11-01"]) };
    const status = rachaStatus(streak, "2026-11-24");
    expect(status.state).toBe("paused");
    const hint = rachaHint(status);
    expect(hint).toMatch(/paused/i);
    expect(hint).not.toMatch(/keep it|lose|reset|today or/i);
  });
});
