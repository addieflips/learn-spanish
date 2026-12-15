// Tarjeta 06 step C: repeated errors bring a word back early (in a few
// reserved places, never as a drill), confusable words come back together,
// and lessons suggest a rest once a day has brought enough new words.
import { describe, expect, test } from "vitest";
import { REINFORCE_GAP_MINUTES, openMistakes, repeatedPatterns, selectReview, type ReviewCandidate } from "~/lib/vocabulary/review";
import { SESSION_LENGTHS, newWordsReached } from "~/lib/session-length";
import { confusionPartners } from "~/server/practice.server";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";

const DAY = 86_400_000;
const START = Date.parse("2026-12-03T15:00:00Z");
const now = new Date(START);
const past = new Date(START - DAY);
const future = new Date(START + 5 * DAY);
const due = (id: string, extra: Partial<ReviewCandidate> = {}): ReviewCandidate => ({
  conceptId: id,
  receptive: { strength: 2, dueAt: past },
  productive: { strength: 1, dueAt: past },
  receptiveMastered: false,
  productiveMastered: false,
  importance: 0,
  ...extra,
});
const notDue = (id: string, extra: Partial<ReviewCandidate> = {}) =>
  due(id, { receptive: { strength: 3, dueAt: future }, productive: { strength: 2, dueAt: future }, ...extra });

describe("reinforcement after repeated errors", () => {
  test("a word missed twice comes back before it's due, marked as reinforcement", () => {
    const items = selectReview([notDue("embarazada", { recentErrors: 2, lastSeenAt: past }), due("a"), due("b"), due("c")], { now, capacity: 4 });
    expect(items.map((i) => i.conceptId)).toContain("embarazada");
    expect(items.find((i) => i.conceptId === "embarazada")!.reason).toBe("refuerzo");
    expect(items.find((i) => i.conceptId === "embarazada")!.direction).toBe("productiva"); // the weaker one
  });

  test("one mistake is just information: no early return", () => {
    const items = selectReview([notDue("x", { recentErrors: 1, lastSeenAt: past })], { now, capacity: 8 });
    expect(items).toEqual([]);
  });

  test("never right after it was seen (no drilling)", () => {
    const recently = new Date(START - (REINFORCE_GAP_MINUTES - 30) * 60000);
    expect(selectReview([notDue("x", { recentErrors: 4, lastSeenAt: recently })], { now, capacity: 8 })).toEqual([]);
  });

  test("reinforcement takes at most about a quarter of the session", () => {
    const missed = Array.from({ length: 10 }, (_, i) => notDue(`m${i}`, { recentErrors: 3, lastSeenAt: past }));
    const dueOnes = Array.from({ length: 10 }, (_, i) => due(`d${i}`));
    const items = selectReview([...missed, ...dueOnes], { now, capacity: 8 });
    expect(items).toHaveLength(8);
    expect(items.filter((i) => i.conceptId.startsWith("m"))).toHaveLength(2);
  });

  test("a due word with repeated errors ranks higher and says why", () => {
    const items = selectReview([due("plain"), due("missed", { recentErrors: 2 })], { now, capacity: 1 });
    expect(items).toEqual([expect.objectContaining({ conceptId: "missed", reason: "refuerzo" })]);
  });
});

describe("settling a mistake (Dec 15 2026)", () => {
  const no = (localDay: string) => ({ result: "incorrecto" as const, localDay });
  const yes = (localDay: string) => ({ result: "correcto" as const, localDay });

  test("misses stay open until the word is right on two different days", () => {
    expect(openMistakes([no("2026-12-01"), no("2026-12-02")])).toBe(2);
    expect(openMistakes([no("2026-12-01"), no("2026-12-02"), yes("2026-12-03"), yes("2026-12-03")])).toBe(2);
    expect(openMistakes([no("2026-12-01"), no("2026-12-02"), yes("2026-12-03"), yes("2026-12-05")])).toBe(0);
  });

  test("a slip after a fix starts a new count: one slip is just information", () => {
    expect(openMistakes([no("2026-12-01"), no("2026-12-02"), yes("2026-12-03"), yes("2026-12-04"), no("2026-12-06")])).toBe(1);
  });

  test("a miss in between resets the right answers so far", () => {
    expect(openMistakes([no("2026-12-01"), yes("2026-12-02"), no("2026-12-03"), yes("2026-12-04")])).toBe(2);
  });
});

describe("kinds of mistake across words", () => {
  const miss = (day: string, errorTag: string) => ({ result: "incorrecto" as const, localDay: day, errorTag, activityTags: [] });
  const ok = (day: string, activityTags: string[]) => ({ result: "correcto" as const, localDay: day, activityTags });

  test("the same tag missed on two words is a pattern; a single miss isn't", () => {
    expect(repeatedPatterns([miss("2026-12-01", "ser-estar"), miss("2026-12-02", "ser-estar"), miss("2026-12-02", "tilde")])).toEqual(
      new Map([["ser-estar", 2]]),
    );
  });

  test("right answers on activities that catch it, on two days, settle it", () => {
    const base = [miss("2026-12-01", "ser-estar"), miss("2026-12-02", "ser-estar")];
    expect(repeatedPatterns([...base, ok("2026-12-03", ["ser-estar"])]).size).toBe(1);
    expect(repeatedPatterns([...base, ok("2026-12-03", ["ser-estar"]), ok("2026-12-04", ["ser-estar"])]).size).toBe(0);
    // Right answers elsewhere don't settle it.
    expect(repeatedPatterns([...base, ok("2026-12-03", ["tilde"]), ok("2026-12-04", [])]).size).toBe(1);
  });

  test("valid variants and catch-all tags are never patterns", () => {
    expect(repeatedPatterns([miss("2026-12-01", "variante-regional"), miss("2026-12-02", "variante-regional")]).size).toBe(0);
    expect(repeatedPatterns([miss("2026-12-01", "respuesta-incompleta"), miss("2026-12-02", "respuesta-incompleta")]).size).toBe(0);
  });

  test("a pattern word comes back early in a reserved place, one per kind of mistake", () => {
    const items = selectReview(
      [
        notDue("a", { pattern: "ser-estar", recentErrors: 1, lastSeenAt: past }),
        notDue("b", { pattern: "ser-estar", lastSeenAt: past }),
        notDue("c", { pattern: "tilde", lastSeenAt: past }),
        ...Array.from({ length: 10 }, (_, i) => due(`d${i}`)),
      ],
      { now, capacity: 8 },
    );
    const patron = items.filter((i) => i.reason === "patron");
    expect(patron.map((i) => [i.conceptId, i.pattern])).toEqual([
      ["a", "ser-estar"],
      ["c", "tilde"],
    ]);
    expect(items).toHaveLength(8);
  });

  test("words missed twice keep their places first", () => {
    const items = selectReview(
      [notDue("p", { pattern: "ser-estar", lastSeenAt: past }), notDue("m", { recentErrors: 2, lastSeenAt: past }), due("d1"), due("d2"), due("d3")],
      { now, capacity: 4 },
    );
    expect(items.filter((i) => i.reason === "refuerzo" || i.reason === "patron").map((i) => i.conceptId)).toEqual(["m"]);
  });

  test("a due word that practises a repeated mistake says so", () => {
    expect(selectReview([due("x", { pattern: "ser-estar" })], { now, capacity: 1 })).toEqual([
      expect.objectContaining({ conceptId: "x", reason: "patron", pattern: "ser-estar" }),
    ]);
  });
});

describe("confusable words", () => {
  test("partners come from confusion and false-friend relations, never from draft errors", () => {
    const partners = confusionPartners();
    const cat = vocabularyCatalogue();
    for (const r of cat.relations.filter((x) => x.type === "confusion")) expect(partners.get(r.from)).toContain(r.to);
    // All common errors are drafts today: none of them pairs words yet.
    const drafts = cat.commonErrors.filter((e) => e.status === "borrador");
    expect(drafts.length).toBe(cat.commonErrors.length);
    expect(partners.get("medio-falsos-amigos-libreria") ?? []).not.toContain("basico-lugares-biblioteca");
  });
});

describe("new words per day (Addie, 3 Dec 2026)", () => {
  test("about 6 for short sessions, 10 standard, 15 long", () => {
    expect(SESSION_LENGTHS.map((s) => [s.id, s.newWords])).toEqual([
      ["corta", 6],
      ["estandar", 10],
      ["larga", 15],
    ]);
  });

  test("suggests a rest only before a step that brings new words", () => {
    expect(newWordsReached(6, 2, "corta")).toBe(true);
    expect(newWordsReached(6, 0, "corta")).toBe(false); // a step with known words is fine
    expect(newWordsReached(5, 3, "corta")).toBe(false);
    expect(newWordsReached(12, 1, "larga")).toBe(false);
  });
});
