// One situation and one pedagogical group per curriculum unit (Tarjeta 06 §3):
// the words a unit brings, split by what they do in its scene.
import { describe, expect, test } from "vitest";
import { UNITS } from "~/lib/curriculum";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { UNIT_GROUP_MIN } from "~/lib/vocabulary/lesson-links";
import { PUBLISHABLE_STATUSES } from "~/lib/vocabulary/types";

const cat = vocabularyCatalogue();
const unitGroups = cat.groups.filter((g) => g.id.startsWith("grupo-u"));

describe("unit groups", () => {
  test("most units with vocabulary get a group named after the unit", () => {
    expect(unitGroups.length).toBeGreaterThan(30);
    const bySlug = new Map(UNITS.map((u) => [`grupo-${u.slug}`, u]));
    for (const g of unitGroups) {
      const u = bySlug.get(g.id);
      expect(u, g.id).toBeDefined();
      expect(g.titleEs).toBe(u!.title);
      expect(cat.situations.some((s) => s.id === g.situationId)).toBe(true);
    }
  });

  test("a group only holds published words its unit introduces or practises", () => {
    for (const g of unitGroups) {
      const unit = `U${g.id.slice("grupo-u".length).padStart(2, "0")}`;
      const words = g.sections.flatMap((s) => s.meaningIds);
      expect(words.length, g.id).toBeGreaterThanOrEqual(UNIT_GROUP_MIN);
      expect(new Set(words).size, g.id).toBe(words.length);
      for (const id of words) {
        const m = cat.meaningsById.get(id)!;
        expect(PUBLISHABLE_STATUSES).toContain(m.status);
        expect(cat.courseLinks.some((l) => l.meaningId === id && l.unit === unit && (l.role === "introduce" || l.role === "practica")), `${g.id} ${id}`).toBe(true);
        expect(m.situationIds).toContain(g.situationId);
      }
    }
  });

  test("verbs are actions and adjectives are descriptions", () => {
    for (const g of unitGroups)
      for (const s of g.sections)
        for (const id of s.meaningIds) {
          const m = cat.meaningsById.get(id)!;
          const entry = cat.entriesById.get(m.entryId)!;
          if (entry.entryType !== "palabra") continue;
          if (m.pos === "verbo") expect(s.kind, id).toBe("acciones");
          if (m.pos === "adjetivo") expect(s.kind, id).toBe("descripciones");
        }
  });
});
