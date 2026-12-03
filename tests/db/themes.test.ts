// Vocabulary by theme (Tarjeta 06 §15, step D) against a real Postgres:
// themes follow the learner's path, a theme shows its words with a label,
// and sorting records recognition evidence that never counts toward mastery.
import { afterAll, beforeAll, beforeEach, describe, expect, test } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

const themes = await import("~/server/themes.server");
const { getConceptProgress } = await import("~/server/evidence.server");
const { vocabularyCatalogue } = await import("~/lib/vocabulary/catalog");
const { UNITS } = await import("~/lib/curriculum");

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

const DAY = "2026-12-03";
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows);
const learner = () => cookieJar.get("sobremesa_learner")!;

const cat = vocabularyCatalogue();
const unitGroups = cat.groups.filter((g) => g.id.startsWith("grupo-") && UNITS.some((u) => `grupo-${u.slug}` === g.id));
const unitOf = (groupId: string) => UNITS.find((u) => `grupo-${u.slug}` === groupId)!;
const sortable = unitGroups.find((g) => themes.sortRound(g.id, DAY))!;

async function reach(unitNumber: number) {
  const id = cookieJar.get("sobremesa_learner") ?? crypto.randomUUID();
  cookieJar.set("sobremesa_learner", id);
  await q(`INSERT INTO learners (id) VALUES ($1) ON CONFLICT (id) DO NOTHING`, [id]);
  await q(
    `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version) VALUES ($1, $2, 'en-curso', NULL, 'v1')`,
    [id, `U${String(unitNumber).padStart(2, "0")}-L01`],
  );
}

describe("themes list", () => {
  test("a new learner has no themes of their own, sees the first ones coming up, and the scenes", async () => {
    const data = await themes.getThemesData();
    expect(data.yours).toEqual([]);
    expect(data.upcoming).toHaveLength(themes.UPCOMING_THEMES);
    expect(data.upcoming.map((t) => t.unit!.number)).toEqual([...data.upcoming.map((t) => t.unit!.number)].sort((a, b) => a - b));
    expect(data.scenes.length).toBeGreaterThan(0);
    expect(data.scenes.every((t) => t.unit === null)).toBe(true);
    for (const t of [...data.upcoming, ...data.scenes]) {
      expect(t.met).toBe(0);
      expect(t.known).toBe(0);
      expect(t.words).toBeGreaterThan(0);
      expect(t.preview.length).toBeGreaterThan(0);
    }
    // Reading creates no learner.
    expect(await q(`SELECT * FROM evidence_events`)).toEqual([]);
  });

  test("reaching a unit makes its theme the learner's own, latest first, and shows what comes next", async () => {
    const [a, b] = unitGroups.map((g) => unitOf(g.id).number).sort((x, y) => x - y);
    await reach(a);
    await reach(b);
    const data = await themes.getThemesData();
    expect(data.yours.map((t) => t.unit!.number)).toEqual([b, a]);
    expect(data.upcoming.every((t) => t.unit!.number > b)).toBe(true);
    expect(data.upcoming.some((t) => t.reached)).toBe(false);
  });
});

describe("one theme", () => {
  test("shows each word once, in its section, labelled Nuevo for a new learner", async () => {
    const g = unitGroups[0];
    const theme = (await themes.getThemeData(g.id))!;
    expect(theme.unit?.number).toBe(unitOf(g.id).number);
    const words = theme.sections.flatMap((s) => s.words);
    expect(words.length).toBe(g.sections.reduce((n, s) => n + s.meaningIds.length, 0));
    expect(words.every((w) => w.label === "Nuevo")).toBe(true);
    expect(theme.counts.Nuevo).toBe(words.length);
    expect(words.some((w) => w.example)).toBe(true);
    expect(theme.sections.every((s) => s.nameEs && s.nameEn)).toBe(true);
  });

  test("an unknown theme is not found", async () => {
    expect(await themes.getThemeData("grupo-no-existe")).toBeNull();
  });
});

describe("sorting", () => {
  test("a round has words from two or three sections, the same all day, without the answers", () => {
    const round = themes.sortRound(sortable.id, DAY)!;
    expect(round.sections.length).toBeGreaterThanOrEqual(2);
    expect(round.sections.length).toBeLessThanOrEqual(3);
    expect(round.words.length).toBeGreaterThanOrEqual(4);
    expect(round.words.length).toBeLessThanOrEqual(themes.SORT_WORDS + 1);
    expect(new Set(round.words.map((w) => w.id)).size).toBe(round.words.length);
    expect(themes.sortRound(sortable.id, DAY)).toEqual(round);
    expect(JSON.stringify(round)).not.toMatch(/"section"/);
  });

  test("checking stores one recognition event per word, marks the day, and never counts toward mastery", async () => {
    const round = themes.sortRound(sortable.id, DAY)!;
    const sectionOf = new Map(sortable.sections.flatMap((s) => s.meaningIds.map((id) => [id, s.kind] as const)));
    const [first, ...rest] = round.words;
    const wrongSection = round.sections.find((s) => s.kind !== sectionOf.get(first.id))!.kind;
    const answers = [{ id: first.id, section: wrongSection }, ...rest.map((w) => ({ id: w.id, section: sectionOf.get(w.id)! }))];
    // Every word sorted right, again and again on spaced days, still never makes it known.
    const result = await themes.submitSortData({ groupId: sortable.id, answers, localDate: DAY });
    expect(result.results.find((r) => r.id === first.id)).toEqual({ id: first.id, correct: false, section: sectionOf.get(first.id) });
    expect(result.results.filter((r) => r.correct)).toHaveLength(rest.length);

    const events = await q(`SELECT concept_id, direction, activity_type, result, activity_id FROM evidence_events WHERE learner_id = $1`, [learner()]);
    expect(events).toHaveLength(round.words.length);
    expect(events.every((e) => e.direction === "receptiva" && e.activity_type === "CL" && e.activity_id === `${sortable.id}#clasificar`)).toBe(true);
    expect(await q(`SELECT last_studied_on::text AS d, streak_days FROM learners WHERE id = $1`, [learner()])).toEqual([{ d: DAY, streak_days: 1 }]);

    for (const day of ["2026-12-06", "2026-12-12", "2026-12-20"]) {
      await themes.submitSortData({ groupId: sortable.id, answers: rest.map((w) => ({ id: w.id, section: sectionOf.get(w.id)! })), localDate: day });
    }
    const progress = await getConceptProgress(learner(), rest.map((w) => w.id));
    expect(progress.every((p) => !p.receptive.mastered && p.label === "Practicando")).toBe(true);

    // And the theme now shows them as in practice.
    const theme = (await themes.getThemeData(sortable.id))!;
    expect(theme.counts.Practicando).toBeGreaterThanOrEqual(rest.length);
  });

  test("words from another theme, repeats and unknown themes are refused or ignored", async () => {
    const other = unitGroups.find((g) => g.id !== sortable.id && !g.sections.some((s) => s.meaningIds.some((id) => sortable.sections.some((t) => t.meaningIds.includes(id)))))!;
    const foreign = other.sections[0].meaningIds[0];
    await expect(themes.submitSortData({ groupId: sortable.id, answers: [{ id: foreign, section: "personas" }], localDate: DAY })).rejects.toThrow(
      "Nothing to check",
    );
    await expect(themes.submitSortData({ groupId: "grupo-no-existe", answers: [{ id: foreign, section: "personas" }], localDate: DAY })).rejects.toThrow(
      "Unknown theme",
    );
    const own = sortable.sections[0].meaningIds[0];
    const r = await themes.submitSortData({
      groupId: sortable.id,
      answers: [
        { id: own, section: "nada" },
        { id: own, section: sortable.sections[0].kind },
        { id: foreign, section: "personas" },
      ],
      localDate: DAY,
    });
    expect(r.results).toEqual([{ id: own, correct: false, section: sortable.sections[0].kind }]);
    expect(await q(`SELECT count(*)::int AS n FROM evidence_events`)).toEqual([{ n: 1 }]);
  });
});
