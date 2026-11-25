// Mastery from evidence (Blueprint §7.2–7.5) and the review schedule (§8).
import { describe, expect, test } from "vitest";
import { conceptState, directionState, type EvidenceEvent } from "~/lib/vocabulary/mastery";
import {
  MAX_STRENGTH,
  nextSchedule,
  restMinutes,
  scheduleFromCardProgress,
  selectReview,
  type ReviewCandidate,
} from "~/lib/vocabulary/review";

const DAY = 86400000;
const START = Date.parse("2026-12-01T15:00:00Z");

/** An event on day `day` (0-based) at `minute` past the start of that day's session. */
function ev(
  day: number,
  activityType: string,
  result: EvidenceEvent["result"],
  direction: EvidenceEvent["direction"] = "productiva",
  extra: Partial<EvidenceEvent> = {},
): EvidenceEvent {
  const createdAt = new Date(START + day * DAY + (extra.createdAt ? 0 : 0));
  return {
    conceptId: "ciudad-mesa",
    direction,
    activityType,
    result,
    independent: true,
    localDay: new Date(START + day * DAY).toISOString().slice(0, 10),
    createdAt,
    ...extra,
  };
}

describe("states", () => {
  test("no evidence: not introduced, shown as Nuevo", () => {
    const s = conceptState("ciudad-mesa", []);
    expect(s.state).toBe("no-introducida");
    expect(s.label).toBe("Nuevo");
  });

  test("seeing the word introduces it, nothing more", () => {
    const s = directionState([ev(0, "EX", "visto", "receptiva")], "receptiva");
    expect(s).toMatchObject({ state: "introducida", stage: 1, exposures: 1, mastered: false });
  });

  test("multiple choice never gives mastery, however often it is right", () => {
    const events = Array.from({ length: 10 }, (_, d) => ev(d * 2, "OM", "correcto", "receptiva"));
    const s = conceptState("ciudad-mesa", events);
    expect(s.receptive.mastered).toBe(false);
    expect(s.receptive.state).toBe("en-desarrollo");
    expect(s.label).toBe("Practicando");
  });

  test("one independent receptive success: understood, not mastered", () => {
    const s = directionState([ev(0, "TM", "correcto", "receptiva")], "receptiva");
    expect(s.state).toBe("comprendida");
    expect(s.mastered).toBe(false);
  });
});

describe("the mastery rule (§7.3)", () => {
  const productive = (events: EvidenceEvent[]) => directionState(events, "productiva");

  test("three successes, three days over a week, two activity types: mastered", () => {
    const s = productive([ev(0, "TS", "correcto"), ev(3, "OP", "correcto"), ev(8, "TS", "correcto")]);
    expect(s.mastered).toBe(true);
    expect(s.state).toBe("dominio-productivo");
    expect(s.stage).toBe(7);
  });

  test("all in one sitting does not count", () => {
    const s = productive([
      ev(0, "TS", "correcto"),
      ev(0, "OP", "correcto", "productiva", { createdAt: new Date(START + 15 * 60000) }),
      ev(0, "TS", "correcto", "productiva", { createdAt: new Date(START + 40 * 60000) }),
    ]);
    expect(s.mastered).toBe(false);
  });

  test("three days that do not span a week are not enough", () => {
    expect(productive([ev(0, "TS", "correcto"), ev(1, "OP", "correcto"), ev(2, "TS", "correcto")]).mastered).toBe(false);
  });

  test("one activity type is not enough", () => {
    expect(productive([ev(0, "TS", "correcto"), ev(3, "TS", "correcto"), ev(8, "TS", "correcto")]).mastered).toBe(false);
  });

  test("answers with help never count", () => {
    const helped = { independent: false };
    const s = productive([
      ev(0, "TS", "correcto", "productiva", helped),
      ev(3, "OP", "correcto", "productiva", helped),
      ev(8, "TS", "correcto", "productiva", helped),
    ]);
    expect(s.mastered).toBe(false);
    expect(s.stage).toBeLessThanOrEqual(4);
  });

  test("an immediate repeat is not a new success", () => {
    const repeat = ev(8, "OP", "correcto", "productiva", { createdAt: new Date(START + 8 * DAY + 2 * 60000) });
    const s = productive([ev(0, "TS", "correcto"), ev(8, "TS", "correcto"), repeat]);
    expect(s.countingSuccesses).toBe(2);
    expect(s.mastered).toBe(false);
  });

  test("the most recent attempt must be a success", () => {
    const s = productive([ev(0, "TS", "correcto"), ev(3, "OP", "correcto"), ev(4, "TS", "incorrecto"), ev(8, "TS", "correcto"), ev(9, "OP", "incorrecto")]);
    expect(s.mastered).toBe(false);
  });

  test("speaking is practice until speech checking is validated (M6)", () => {
    const spoken = [ev(0, "DV", "correcto"), ev(3, "LV", "correcto"), ev(8, "DV", "correcto")];
    expect(productive(spoken).mastered).toBe(false);
    expect(directionState(spoken, "productiva", { voiceValidated: true }).mastered).toBe(true);
  });

  test("the same exercise three times is one context: vocabulary needs different contexts", () => {
    const same = { activityId: "u06-l06-ts-3" };
    const s = productive([
      ev(0, "TS", "correcto", "productiva", same),
      ev(3, "OP", "correcto", "productiva", same),
      ev(8, "TS", "correcto", "productiva", same),
    ]);
    expect(s.mastered).toBe(false);
    const varied = productive([
      ev(0, "TS", "correcto", "productiva", { activityId: "u06-l06-ts-3" }),
      ev(3, "OP", "correcto", "productiva", { activityId: "u06-l08-op-1" }),
      ev(8, "TS", "correcto", "productiva", { activityId: "u13-l07-ts-2" }),
    ]);
    expect(varied.mastered).toBe(true);
  });

  test("a scenario turn counts for understanding and for producing", () => {
    const turns = [ev(0, "EC", "correcto", "receptiva"), ev(3, "AU", "correcto", "receptiva"), ev(8, "EC", "correcto", "receptiva")];
    expect(directionState(turns, "receptiva").mastered).toBe(true);
  });

  test("receptive and productive are separate: understanding first", () => {
    const events = [
      ev(0, "TM", "correcto", "receptiva"),
      ev(3, "AU", "correcto", "receptiva"),
      ev(8, "LG", "correcto", "receptiva"),
      ev(8, "TS", "correcto"),
    ];
    const s = conceptState("ciudad-mesa", events);
    expect(s.receptive.mastered).toBe(true);
    expect(s.productive.mastered).toBe(false);
    expect(s.label).toBe("Lo entiendo");
    expect(s.state).toBe("dominio-receptivo");
  });
});

describe("forgetting (§7.4)", () => {
  const mastered = [ev(0, "TS", "correcto"), ev(3, "OP", "correcto"), ev(8, "TS", "correcto")];

  test("a later miss sends it back to practice without resetting anything", () => {
    const s = directionState([...mastered, ev(20, "TS", "incorrecto")], "productiva");
    expect(s.mastered).toBe(false);
    expect(s.needsReinforcement).toBe(true);
    expect(s.stage).toBe(6);
    expect(s.countingSuccesses).toBe(3); // earlier evidence stays
    expect(conceptState("x", [...mastered, ev(20, "TS", "incorrecto")]).label).toBe("Practicando");
  });

  test("shown again across a spaced review, it is mastered again", () => {
    const s = directionState([...mastered, ev(20, "TS", "incorrecto"), ev(22, "OP", "correcto"), ev(25, "TS", "correcto")], "productiva");
    expect(s.mastered).toBe(true);
    expect(s.needsReinforcement).toBe(false);
  });

  test("a success two weeks after the last one is retention evidence (§8.6)", () => {
    expect(directionState([...mastered, ev(30, "OP", "correcto")], "productiva").retained).toBe(true);
  });

  test("recurring errors are noticed", () => {
    const s = directionState(
      [ev(0, "TS", "incorrecto", "productiva", { errorTag: "genero" }), ev(2, "TS", "incorrecto", "productiva", { errorTag: "genero" })],
      "productiva",
    );
    expect(s.recurringErrors).toEqual(["genero"]);
  });
});

describe("review schedule (§8.3)", () => {
  const now = new Date(START);
  const success = (direction: EvidenceEvent["direction"] = "receptiva", extra: Partial<EvidenceEvent> = {}) =>
    ev(0, direction === "receptiva" ? "TM" : "TS", "correcto", direction, extra);

  test("independent recall lengthens the rest, help keeps it, a miss shortens it", () => {
    const s = { strength: 2, dueAt: new Date(START - 1000) };
    expect(nextSchedule(s, success(), now).strength).toBe(3);
    expect(nextSchedule(s, success("receptiva", { independent: false }), now).strength).toBe(2);
    expect(nextSchedule(s, ev(0, "TM", "incorrecto", "receptiva"), now).strength).toBe(0);
    expect(nextSchedule({ strength: 4, dueAt: s.dueAt }, ev(0, "TM", "incorrecto", "receptiva"), now).strength).toBe(2);
  });

  test("recognition never lengthens the rest", () => {
    const s = { strength: 2, dueAt: new Date(START - 1000) };
    expect(nextSchedule(s, ev(0, "OM", "correcto", "receptiva"), now).strength).toBe(2);
  });

  test("answering early is practice: the schedule does not move", () => {
    const s = { strength: 2, dueAt: new Date(START + DAY) };
    expect(nextSchedule(s, success(), now)).toBe(s);
  });

  test("productive rests are shorter than receptive ones", () => {
    for (let strength = 1; strength <= MAX_STRENGTH; strength++) {
      expect(restMinutes(strength, "productiva")).toBeLessThan(restMinutes(strength, "receptiva"));
    }
  });

  test("deck-study progress is the starting receptive strength (R7)", () => {
    const due = new Date(START + DAY);
    expect(scheduleFromCardProgress(4, due)).toEqual({ strength: 4, dueAt: due });
    expect(scheduleFromCardProgress(9, due).strength).toBe(MAX_STRENGTH);
  });
});

describe("choosing what to review (§8.4–8.5)", () => {
  const now = new Date(START);
  const past = new Date(START - DAY);
  const future = new Date(START + DAY);
  const candidate = (id: string, extra: Partial<ReviewCandidate> = {}): ReviewCandidate => ({
    conceptId: id,
    receptive: { strength: 2, dueAt: past },
    productive: { strength: 1, dueAt: past },
    receptiveMastered: false,
    productiveMastered: false,
    importance: 1,
    ...extra,
  });

  test("never more than the session holds, however many are due (no backlog)", () => {
    const many = Array.from({ length: 300 }, (_, i) => candidate(`c${i}`));
    expect(selectReview(many, { now, capacity: 8 })).toHaveLength(8);
  });

  test("the weaker due direction comes first", () => {
    expect(selectReview([candidate("a")], { now, capacity: 5 })[0].direction).toBe("productiva");
  });

  test("the activity type changes from last time", () => {
    const [item] = selectReview([candidate("a", { lastActivityType: "OP" })], { now, capacity: 5 });
    expect(item.activityType).not.toBe("OP");
  });

  test("nothing that is not due, nothing seen moments ago", () => {
    const notDue = candidate("a", { receptive: { strength: 3, dueAt: future }, productive: { strength: 3, dueAt: future } });
    const justSeen = candidate("b", { lastSeenAt: new Date(START - 5 * 60000) });
    expect(selectReview([notDue, justSeen], { now, capacity: 5 })).toEqual([]);
  });

  test("words often confused come back together", () => {
    const items = selectReview(
      [candidate("derecha", { confusedWith: ["izquierda"] }), candidate("izquierda", { importance: 0 })],
      { now, capacity: 5 },
    );
    expect(items.map((i) => i.conceptId)).toEqual(["derecha", "izquierda"]);
  });

  test("understanding-only words are never asked productively", () => {
    const items = selectReview([candidate("a", { receptiveOnly: true })], { now, capacity: 5 });
    expect(items[0].direction).toBe("receptiva");
  });

  test("more important and more overdue items go first", () => {
    const items = selectReview([candidate("low", { importance: 0 }), candidate("high", { importance: 3 })], { now, capacity: 1 });
    expect(items[0].conceptId).toBe("high");
  });
});
