// «Mi mundo» (Tarjeta 06, 3 Dec 2026) against a real Postgres: the learner's
// chosen life areas, kept with their preferences, and the personal theme
// built from them at their level.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const prefs = await import("~/server/preferences.server");
const themes = await import("~/server/themes.server");
const { signInData } = await import("~/server/progress.server");
const { recordEvidence } = await import("~/server/evidence.server");
const { vocabularyCatalogue } = await import("~/lib/vocabulary/catalog");
const { MY_WORLD_PER_AREA } = await import("~/lib/vocabulary/my-world");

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
});

const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows);
const learner = () => cookieJar.get("sobremesa_learner")!;
const cat = vocabularyCatalogue();
const newLearner = () => {
  const id = crypto.randomUUID();
  cookieJar.set("sobremesa_learner", id);
  return id;
};

describe("life areas", () => {
  test("none until chosen; unknown ids are dropped; the order is fixed", async () => {
    expect(await prefs.loadLifeAreas(null)).toEqual([]);
    const id = newLearner();
    expect(await prefs.saveLifeAreas(id, true, ["comida", "nada", "trabajo"])).toEqual(["trabajo", "comida"]);
    expect(await prefs.loadLifeAreas(id)).toEqual(["trabajo", "comida"]);
    // Changing the session length keeps them, and the reverse.
    await prefs.saveSessionLength(id, false, "larga");
    expect(await prefs.loadLifeAreas(id)).toEqual(["trabajo", "comida"]);
    expect(await prefs.loadSessionLength(id)).toBe("larga");
    expect(await prefs.saveLifeAreas(id, false, [])).toEqual([]);
    expect(await prefs.loadLifeAreas(id)).toEqual([]);
  });

  test("signing in keeps the more recent choice", async () => {
    const id = newLearner();
    await prefs.saveLifeAreas(id, true, ["familia"]);
    await signInData("uid-world");
    newBrowser();
    const other = newLearner();
    await prefs.saveLifeAreas(other, true, ["salud"]);
    await signInData("uid-world");
    expect(await prefs.loadLifeAreas(learner())).toEqual(["salud"]);
  });
});

describe("mi mundo", () => {
  test("hidden until the learner chooses, then one section per area, each word once", async () => {
    expect(await themes.getMyWorldData()).toBeNull();
    expect((await themes.getThemesData()).myWorld).toBeNull();
    const id = newLearner();
    await prefs.saveLifeAreas(id, true, ["comida", "familia"]);
    const world = (await themes.getMyWorldData())!;
    expect(world).toMatchObject({ id: "mi-mundo", titleEs: "Mi mundo", unit: null });
    expect(world.sections.map((s) => s.kind)).toEqual(["familia", "comida"]);
    const words = world.sections.flatMap((s) => s.words);
    expect(new Set(words.map((w) => w.id)).size).toBe(words.length);
    for (const s of world.sections) expect(s.words.length).toBeLessThanOrEqual(MY_WORLD_PER_AREA);
    for (const w of words) {
      const m = cat.meaningsById.get(w.id)!;
      expect(m.track, w.es).toBe("general");
      expect(w.savable).toBe(true);
      // A new learner (Pre-A1) sees nothing above A1.
      if (m.level) expect(["Pre-A1", "A1"], w.es).toContain(m.level);
    }
    const summary = (await themes.getThemesData()).myWorld!;
    expect(summary.words).toBe(words.length);
  });

  test("words the learner already understands are left out", async () => {
    const id = newLearner();
    await prefs.saveLifeAreas(id, true, ["comida"]);
    const first = (await themes.getMyWorldData())!.sections[0].words[0];
    for (const [day, type] of [[1, "TM"], [4, "TM"], [11, "LG"], [25, "TM"]] as const) {
      await recordEvidence(id, {
        conceptId: first.id,
        direction: "receptiva",
        activityType: type,
        result: "correcto",
        localDay: `2026-11-${String(day).padStart(2, "0")}`,
        at: new Date(`2026-11-${String(day).padStart(2, "0")}T12:00:00Z`),
      });
    }
    const [label] = await q(`SELECT mastered_at IS NOT NULL AS m FROM concept_state WHERE learner_id = $1 AND concept_id = $2`, [id, first.id]);
    const world = (await themes.getMyWorldData())!;
    expect(label.m).toBe(true);
    expect(world.sections.flatMap((s) => s.words).some((w) => w.id === first.id)).toBe(false);
  });

  test("work words from the professional track join only from B1", async () => {
    const id = newLearner();
    await prefs.saveLifeAreas(id, true, ["trabajo"]);
    const early = (await themes.getMyWorldData())!.sections.flatMap((s) => s.words);
    expect(early.every((w) => cat.meaningsById.get(w.id)!.track === "general")).toBe(true);
  });
});
