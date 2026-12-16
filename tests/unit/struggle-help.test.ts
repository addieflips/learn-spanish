// Struggle help (Blueprint §4.6): when a concept keeps slipping, the weakest
// required prerequisite gets a short refresher first, or the concept is
// explained again. Rules in vocabulary/struggle.ts; offered by the Today plan.
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { REQUIRED_PREREQUISITES } from "~/lib/curriculum/prerequisites";
import { buildTodayPlan, type TodayFacts } from "~/lib/today-plan";
import { firstStruggle, isWeak, struggleFrom, weakestPrerequisite, type PrerequisiteView } from "~/lib/vocabulary/struggle";

const miss = (localDay: string) => ({ result: "incorrecto" as const, localDay });
const right = (localDay: string) => ({ result: "correcto" as const, localDay });

describe("the prerequisite list matches the dependencies doc", () => {
  // Re-reads docs/SOBREMESA_DEPENDENCIAS_CURRICULARES.md §3, column «Obligatorios».
  const doc = readFileSync(path.resolve(import.meta.dirname, "../../docs/SOBREMESA_DEPENDENCIAS_CURRICULARES.md"), "utf8");
  const section = doc.slice(doc.indexOf("## 3. Prerrequisitos por concepto"), doc.indexOf("## 4. Papeles"));
  const ids = (cell: string) =>
    [...cell.matchAll(/([FGP])(\d{2,3})(?:\s*[–-]\s*\1?(\d{2,3}))?/g)].flatMap((m) => {
      const from = Number(m[2]);
      const to = m[3] ? Number(m[3]) : from;
      return Array.from({ length: to - from + 1 }, (_, i) => `${m[1]}${String(from + i).padStart(Math.max(m[2].length, 2), "0")}`);
    });
  const fromDoc: Record<string, string[]> = {};
  for (const line of section.split("\n")) {
    if (!line.startsWith("| ") || line.startsWith("| Concepto")) continue;
    const cells = line.slice(1).split("|").map((c) => c.trim());
    const head = /^([FGP]\d{2,3}(?:\s*[–-]\s*[FGP]?\d{2,3})?)/.exec(cells[0]);
    if (!head) continue;
    for (const id of ids(head[1])) {
      const required = ids(cells[1]).filter((x) => x !== id);
      if (required.length) fromDoc[id] = required;
      else delete fromDoc[id];
    }
  }

  test("same concepts, same prerequisites", () => {
    expect(Object.keys(fromDoc).length).toBeGreaterThan(100);
    expect(Object.fromEntries(Object.entries(REQUIRED_PREREQUISITES).map(([k, v]) => [k, [...v]]))).toEqual(fromDoc);
  });

});

describe("when a concept counts as a struggle", () => {
  test("three open misses on two different days, the latest answer still a miss", () => {
    expect(struggleFrom([miss("2026-12-10"), miss("2026-12-10"), miss("2026-12-11")])).toEqual({ open: 3, days: 2 });
  });

  test("three misses on one day is a bad day, not a struggle", () => {
    expect(struggleFrom([miss("2026-12-10"), miss("2026-12-10"), miss("2026-12-10")])).toBeNull();
  });

  test("a right answer since the latest miss: not now", () => {
    expect(struggleFrom([miss("2026-12-10"), miss("2026-12-11"), miss("2026-12-11"), right("2026-12-12")])).toBeNull();
  });

  test("misses settled by right answers on two days don't count again", () => {
    const settled = [miss("2026-12-01"), miss("2026-12-02"), right("2026-12-03"), right("2026-12-04")];
    expect(struggleFrom([...settled, miss("2026-12-05"), miss("2026-12-06")])).toBeNull();
    expect(struggleFrom([...settled, miss("2026-12-05"), miss("2026-12-05"), miss("2026-12-06")])).toEqual({ open: 3, days: 2 });
  });

  test("the first struggle: most open misses, then most days", () => {
    expect(
      firstStruggle(
        new Map([
          ["G04", { open: 3, days: 2 }],
          ["G08", { open: 4, days: 2 }],
          ["G06", { open: 4, days: 3 }],
        ]),
      ),
    ).toBe("G06");
    expect(firstStruggle(new Map())).toBeNull();
  });
});

describe("the weakest prerequisite", () => {
  const view = (over: Partial<PrerequisiteView>): PrerequisiteView => ({ conceptId: "G01", reached: true, strength: 3, mastered: false, openMistakes: 0, ...over });

  test("only prerequisites the learner has met, and not mastered ones", () => {
    expect(isWeak(view({ reached: false, strength: null }))).toBe(false);
    expect(isWeak(view({ mastered: true, openMistakes: 2 }))).toBe(false);
    expect(isWeak(view({ strength: 0 }))).toBe(true);
    expect(isWeak(view({ strength: null }))).toBe(true);
    expect(isWeak(view({ openMistakes: 1 }))).toBe(true);
    expect(isWeak(view({ strength: 2 }))).toBe(false);
  });

  test("open mistakes first, then the lowest strength; none weak: null (explain the concept again)", () => {
    expect(weakestPrerequisite([view({ conceptId: "G01", strength: 0 }), view({ conceptId: "G02", openMistakes: 1, strength: 2 })])).toBe("G02");
    expect(weakestPrerequisite([view({ conceptId: "G01", strength: 0 }), view({ conceptId: "G02", strength: null })])).toBe("G02");
    expect(weakestPrerequisite([view({ conceptId: "G01" }), view({ conceptId: "G02", strength: 4 })])).toBeNull();
    expect(weakestPrerequisite([])).toBeNull();
  });
});

describe("the Today plan offers it", () => {
  const TODAY = "2026-12-15";
  const base: TodayFacts = {
    sessionLength: "estandar",
    serverToday: TODAY,
    review: { due: 6, available: 8, answeredByDay: {} },
    lesson: {
      slug: "u09-l03",
      title: "Lesson",
      objective: "",
      minutes: "8–10",
      status: "nueva",
      done: 0,
      total: 12,
      unitNumber: 9,
      lessonNumber: 3,
      lessonsInUnit: 8,
      brandNew: false,
    },
    lessonsCompleted: [],
    newWordsByDay: {},
    prompts: [],
    journalSaved: [],
    studyDays: ["2026-12-14"],
    refresh: null,
  };
  const help = { conceptName: "Agreement of adjectives with the noun (gender and number)", conceptEs: false, focusName: "Number", focusEs: false, reteach: false, items: 4, reviewedDays: [] as string[] };

  test("first, as one short optional step, then the usual day", () => {
    const plan = buildTodayPlan({ ...base, help }, TODAY);
    expect(plan.steps.map((s) => `${s.kind}:${s.state}`)).toEqual(["ayuda:ahora", "repaso:despues", "leccion:despues"]);
    expect(plan.current).toMatchObject({ kind: "ayuda", focusName: "Number", items: 4 });
  });

  test("once a day: after review answers on it today, it's done and the day goes on", () => {
    const plan = buildTodayPlan({ ...base, help: { ...help, reviewedDays: [TODAY] } }, TODAY);
    expect(plan.steps[0]).toMatchObject({ kind: "ayuda", state: "hecho" });
    expect(plan.current?.kind).toBe("repaso");
  });

  test("not on the day back after a long break, which stays light", () => {
    const plan = buildTodayPlan({ ...base, studyDays: ["2026-11-20"], help }, TODAY);
    expect(plan.steps.some((s) => s.kind === "ayuda")).toBe(false);
  });

  test("no struggle, no step", () => {
    expect(buildTodayPlan({ ...base, help: null }, TODAY).steps.some((s) => s.kind === "ayuda")).toBe(false);
  });
});
