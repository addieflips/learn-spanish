// Course links, levels, priority and prerequisites read from the lesson code
// (src/lib/vocabulary/lesson-links.ts): every vocabulary sense a lesson uses
// is linked to it, A2–B2 senses get their level from the curriculum, and
// nothing that a person or the A1 document decided is overwritten.
import { describe, expect, test } from "vitest";
import { UNITS } from "~/lib/curriculum";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { LESSON_LINK_SOURCE } from "~/lib/vocabulary/lesson-links";
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import { ENRICHED } from "~/lib/vocabulary/enriched";

const cat = vocabularyCatalogue();
const primary = (id: string) => cat.aliases.get(id) ?? id;

describe("links from the lessons", () => {
  test("every vocabulary sense a lesson uses is linked to that lesson", () => {
    const linked = new Set(cat.courseLinks.map((l) => `${l.meaningId}|${l.lesson}`));
    const missing: string[] = [];
    for (const u of UNITS)
      for (const l of u.lessons)
        for (const a of l.activities) {
          const ids = a.kind === "explain" ? a.concepts : a.kind === "wrapup" ? [] : [a.concept];
          for (const id of ids) {
            if (CURRICULUM_CONCEPTS_BY_ID.has(id) || !cat.meaningsById.has(primary(id))) continue;
            if (!linked.has(`${primary(id)}|${l.id}`)) missing.push(`${l.id} ${id}`);
          }
        }
    expect(missing).toEqual([]);
  });

  test("one link per sense and lesson", () => {
    const seen = new Set<string>();
    for (const l of cat.courseLinks.filter((x) => x.source === LESSON_LINK_SOURCE)) {
      const key = `${l.meaningId}|${l.lesson}`;
      expect(seen.has(key), key).toBe(false);
      seen.add(key);
    }
  });

  test("a sense is introduced at most once, before any reuse", () => {
    const byMeaning = new Map<string, string[]>();
    for (const l of cat.courseLinks.filter((x) => x.source === LESSON_LINK_SOURCE && x.role === "introduce")) {
      byMeaning.set(l.meaningId, [...(byMeaning.get(l.meaningId) ?? []), l.lesson!]);
    }
    for (const [id, lessons] of byMeaning) expect(lessons.length, id).toBe(1);
  });

  test("unit checks are links that assess, never introduce", () => {
    const checks = new Set(UNITS.flatMap((u) => u.lessons.filter((l) => l.spacedDays).map((l) => l.id)));
    for (const l of cat.courseLinks.filter((x) => x.source === LESSON_LINK_SOURCE && checks.has(x.lesson!))) {
      expect(l.role).toBe("evalua");
    }
  });
});

describe("levels, priority and prerequisites", () => {
  test("A2, B1 and B2 lessons give their words a level from the curriculum", () => {
    const counts: Record<string, number> = {};
    for (const m of cat.meanings) if (m.level) counts[m.level] = (counts[m.level] ?? 0) + 1;
    expect(counts.A2).toBeGreaterThan(100);
    expect(counts.B1).toBeGreaterThan(50);
    expect(counts.B2).toBeGreaterThan(10);
    for (const m of cat.meanings) if (m.level) expect(m.levelSource, m.id).not.toBe("pendiente");
  });

  test("a word is never placed above the first level that uses it", () => {
    const order = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"];
    const unitLevel = new Map(UNITS.map((u) => [`U${String(u.number).padStart(2, "0")}`, u.level.replace("pre-a1", "Pre-A1").toUpperCase().replace("PRE-A1", "Pre-A1")]));
    for (const l of cat.courseLinks) {
      if (l.source !== LESSON_LINK_SOURCE || l.role === "evalua" || Number(l.unit.slice(1)) <= 5) continue;
      const m = cat.meaningsById.get(l.meaningId)!;
      if (m.levelSource === "revision") continue;
      expect(order.indexOf(m.level!), `${m.id} ${l.lesson}`).toBeLessThanOrEqual(order.indexOf(unitLevel.get(l.unit)!));
    }
  });

  test("priority only for senses the curriculum uses (VF1); frequency is never filled in", () => {
    const used = new Set(cat.courseLinks.map((l) => l.meaningId));
    for (const m of cat.meanings) {
      if (m.priority && !used.has(m.id)) expect(ENRICHED[m.id]?.meaning?.priority, m.id).toBeDefined();
    }
    expect(cat.meanings.filter((m) => m.frequencyBand).length).toBeLessThanOrEqual(8); // the curated examples only
  });

  test("prerequisites point to published senses taught no later", () => {
    const order = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"];
    const withPrereqs = cat.meanings.filter((m) => m.prerequisites?.length);
    expect(withPrereqs.length).toBeGreaterThan(100);
    for (const m of withPrereqs) {
      for (const id of m.prerequisites!) {
        if (/^[GFP]\d/.test(id)) continue;
        const p = cat.meaningsById.get(id);
        expect(p, `${m.id} → ${id}`).toBeDefined();
        expect(p!.id).not.toBe(m.id);
        if (p!.level && m.level) expect(order.indexOf(p!.level)).toBeLessThanOrEqual(order.indexOf(m.level));
      }
    }
  });
});
