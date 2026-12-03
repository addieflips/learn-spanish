// «Mi mundo» word choice (Tarjeta 06, 3 Dec 2026).
import { describe, expect, test } from "vitest";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { LIFE_AREAS, isLifeArea, myWorld } from "~/lib/vocabulary/my-world";
import { CEFR_ORDER } from "~/lib/vocabulary/lesson-links";

const cat = vocabularyCatalogue();
const m = (id: string) => cat.meaningsById.get(id)!;

describe("mi mundo", () => {
  test("a fixed list of life areas, each with words", () => {
    expect(LIFE_AREAS.length).toBeGreaterThanOrEqual(10);
    expect(isLifeArea("trabajo")).toBe(true);
    expect(isLifeArea("anything")).toBe(false);
    for (const a of myWorld(cat, LIFE_AREAS.map((x) => x.id), "A1")) expect(a.ids.length, a.area.id).toBeGreaterThanOrEqual(12);
  });

  test("curriculum words come first, never more than one level above the learner", () => {
    const [comida] = myWorld(cat, ["comida"], "Pre-A1");
    const levels = comida.ids.map((id) => m(id).level);
    const firstUnlevelled = levels.indexOf(null);
    expect(firstUnlevelled).toBeGreaterThan(0);
    expect(levels.slice(firstUnlevelled).every((l) => l === null)).toBe(true);
    for (const l of levels) if (l) expect(CEFR_ORDER.indexOf(l)).toBeLessThanOrEqual(CEFR_ORDER.indexOf("A1"));
  });

  test("professional work words only from B1, and only for work", () => {
    const pro = (reach: "A2" | "B1", areas: string[]) => myWorld(cat, areas, reach).flatMap((a) => a.ids).filter((id) => m(id).track === "profesional");
    expect(pro("A2", ["trabajo"])).toEqual([]);
    expect(pro("B1", ["trabajo"]).length).toBeGreaterThan(0);
    expect(pro("B1", ["salud", "tecnologia"])).toEqual([]);
  });

  test("each word belongs to one area only, and nothing is shown for areas not chosen", () => {
    const world = myWorld(cat, ["trabajo", "estudios", "casa"], "B1");
    expect(world.map((a) => a.area.id)).toEqual(["trabajo", "estudios", "casa"]);
    const ids = world.flatMap((a) => a.ids);
    expect(new Set(ids).size).toBe(ids.length);
    expect(myWorld(cat, [], "B1")).toEqual([]);
  });
});
