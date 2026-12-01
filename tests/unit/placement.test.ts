// The check to skip Pre-A1 (D3): its content follows the curriculum rules,
// every answer key passes its own grader, and the result rules (early end,
// threshold, assumed units) work as documented.
import { describe, expect, test } from "vitest";
import { LESSONS, UNITS } from "~/lib/curriculum";
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import { grade } from "~/lib/curriculum/grade";
import { PLACEMENT_ID, PLACEMENT_ITEMS, PLACEMENT_PARTS, partAchieved, partSettled } from "~/lib/curriculum/placement";
import { isGraded } from "~/lib/curriculum/types";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { ACTIVITY_TYPES } from "~/lib/vocabulary/mastery";
import { assumedUnitsFor, placementFrom, summarizeParts, type PlacementEvent } from "~/server/placement-result.server";

const knownConcept = (id: string) => CURRICULUM_CONCEPTS_BY_ID.has(id) || vocabularyCatalogue().meaningsById.has(id);
const typed = (activityId: string, text: string) => grade(PLACEMENT_ITEMS.find((x) => x.item.id === activityId)!.item, { kind: "type", text });

describe("placement content", () => {
  test("six parts, the same as the course-mode check, with 3–4 items each", () => {
    expect(PLACEMENT_PARTS.map((p) => p.title)).toEqual([
      "Letras y sonidos",
      "Sílabas y tildes",
      "Lectura",
      "Vocabulario",
      "Palabras y concordancia",
      "Comunicación",
    ]);
    for (const p of PLACEMENT_PARTS) {
      expect(p.items.length, p.id).toBeGreaterThanOrEqual(3);
      expect(p.items.length, p.id).toBeLessThanOrEqual(4);
    }
  });

  test("every Pre-A1 unit is covered by a part, and only Pre-A1 units", () => {
    const preA1 = UNITS.filter((u) => u.level === "pre-a1").map((u) => u.id);
    const covered = new Set(PLACEMENT_PARTS.flatMap((p) => p.units));
    expect([...covered].sort()).toEqual([...preA1].sort());
  });

  test("ids are permanent-style, unique, and never clash with lesson ids", () => {
    const ids = PLACEMENT_ITEMS.map((x) => x.item.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const { item, part } of PLACEMENT_ITEMS) expect(item.id.startsWith(`${PLACEMENT_ID}.${part.id}.`)).toBe(true);
    const lessonIds = new Set(LESSONS.map(({ lesson }) => lesson.id));
    expect(lessonIds.has(PLACEMENT_ID)).toBe(false);
  });

  test("every item is typed, independent and can count: no options, models, hints or listening without audio", () => {
    for (const { item } of PLACEMENT_ITEMS) {
      expect(item.kind, item.id).toBe("type");
      expect(item.model, item.id).toBeUndefined();
      expect(item.hint, item.id).toBeUndefined();
      expect(item.listen, item.id).toBeUndefined();
      expect(knownConcept(item.concept), `${item.id} ${item.concept}`).toBe(true);
      const type = ACTIVITY_TYPES[item.activityType];
      expect(type?.counts, item.id).toBe(true);
      expect(type.spoken, item.id).toBeFalsy();
      expect(type.directions, item.id).toContain(item.direction);
    }
  });

  test("all material is new: no item repeats a lesson's prompt or answer", () => {
    const lessonPrompts = new Set<string>();
    const lessonAnswers = new Set<string>();
    for (const { lesson } of LESSONS) {
      for (const a of lesson.activities) {
        if (!isGraded(a)) continue;
        lessonPrompts.add(`${a.prompt}|${a.cue ?? ""}`);
        if (a.kind === "type") lessonAnswers.add(a.answers[0].toLowerCase());
      }
    }
    for (const { item, part } of PLACEMENT_ITEMS) {
      expect(lessonPrompts.has(`${item.prompt}|${item.cue ?? ""}`), item.id).toBe(false);
      // Reading answers are often a number from the scene; the scene is what must be new.
      // Part 4 recalls taught Unit 6 words on purpose (new prompts, same words).
      if (part.id === "b4") continue;
      // Own-words answers (a pattern) only carry an example answer.
      if (item.pattern) continue;
      if (!/^\d+$/.test(item.answers[0])) expect(lessonAnswers.has(item.answers[0].toLowerCase()), `${item.id} ${item.answers[0]}`).toBe(false);
    }
  });

  test("every answer key passes its own grader, and every listed wrong answer fails", () => {
    for (const { item } of PLACEMENT_ITEMS) {
      for (const answer of item.answers) expect(grade(item, { kind: "type", text: answer }).correct, `${item.id} ${answer}`).toBe(true);
      for (const w of item.wrong ?? []) expect(grade(item, { kind: "type", text: w.answer }).correct, `${item.id} ${w.answer}`).toBe(false);
      for (const a of item.accepted ?? []) expect(grade(item, { kind: "type", text: a.answer }).correct, `${item.id} ${a.answer}`).toBe(true);
    }
  });

  test("own-words answers: any name, greeting by the hour, capitals where names are the point", () => {
    expect(typed("PA.SALTO.b6.i1", "Buenos días").correct).toBe(true);
    expect(typed("PA.SALTO.b6.i1", "¡Hola! Buenos días, ¿cómo está?").correct).toBe(true);
    expect(typed("PA.SALTO.b6.i1", "Buenas tardes").errorTag).toBe("saludo-hora");
    expect(typed("PA.SALTO.b6.i2", "Me llamo Jordan.").correct).toBe(true);
    expect(typed("PA.SALTO.b6.i2", "soy maría, ¿y tú?").correct).toBe(true);
    expect(typed("PA.SALTO.b6.i2", "Jordan").correct).toBe(false);
    expect(typed("PA.SALTO.b6.i3", "Buenas tardes. Me llamo María José. Mucho gusto.").correct).toBe(true);
    expect(typed("PA.SALTO.b6.i3", "buenas tardes, me llamo Ana de la Cruz, mucho gusto").correct).toBe(true);
    expect(typed("PA.SALTO.b6.i3", "Buenas tardes. Me llamo carlos. Mucho gusto.").correct).toBe(false);
    expect(typed("PA.SALTO.b6.i3", "Buenos días. Me llamo Ana. Mucho gusto.").errorTag).toBe("saludo-hora");
  });

  test("accent marks count where they are the objective", () => {
    expect(typed("PA.SALTO.b2.i1", "lampara")).toMatchObject({ correct: false, errorTag: "tilde-omitida" });
    expect(typed("PA.SALTO.b2.i2", "jabon")).toMatchObject({ correct: false, errorTag: "tilde-omitida" });
    expect(typed("PA.SALTO.b2.i3", "¿Donde esta la tienda?").correct).toBe(false);
    expect(typed("PA.SALTO.b1.i3", "bernal")).toMatchObject({ correct: true, errorTag: "mayuscula-nombre" });
  });
});

describe("placement rules", () => {
  test("80 % threshold, as in course mode", () => {
    expect(partAchieved(3, 3)).toBe(true);
    expect(partAchieved(3, 2)).toBe(false);
    expect(partAchieved(4, 4)).toBe(true);
    expect(partAchieved(4, 3)).toBe(false);
    expect(partAchieved(5, 4)).toBe(true);
  });

  test("a part ends early only once its result can't change", () => {
    expect(partSettled(3, 1, 1)).toBe(false);
    expect(partSettled(3, 1, 0)).toBe(true); // can't reach 80 % any more
    expect(partSettled(4, 2, 2)).toBe(false);
    expect(partSettled(4, 3, 3)).toBe(false);
    expect(partSettled(4, 4, 3)).toBe(true);
    expect(partSettled(10, 8, 8)).toBe(true); // reached whatever the rest
  });

  const run = (answers: Record<string, boolean>): PlacementEvent[] =>
    Object.entries(answers).map(([activity_id, correct]) => ({ activity_id, correct }));
  const allRight = (): PlacementEvent[] =>
    PLACEMENT_ITEMS.map(({ item }) => ({ activity_id: item.id, correct: true }));

  test("all parts right: every Pre-A1 unit is assumed", () => {
    const parts = summarizeParts(allRight());
    expect(parts.every((p) => p.achieved)).toBe(true);
    expect(assumedUnitsFor(parts).sort()).toEqual(["U01", "U02", "U03", "U04", "U05", "U06", "U07", "U08", "U09"]);
  });

  test("a part not achieved keeps its units (and only those) on the recommendation", () => {
    const events = allRight().filter((e) => !e.activity_id.startsWith("PA.SALTO.b2."));
    events.push({ activity_id: "PA.SALTO.b2.i1", correct: false }); // ends part 2 early
    const parts = summarizeParts(events);
    expect(parts.find((p) => p.id === "b2")).toMatchObject({ achieved: false, answered: 1, correct: 0 });
    expect(assumedUnitsFor(parts).sort()).toEqual(["U01", "U02", "U05", "U06", "U07", "U08", "U09"]);
  });

  test("a retake that stops halfway keeps the earlier result for unfinished parts", () => {
    const first = allRight();
    const retake = run({ "PA.SALTO.b1.i1": true, "PA.SALTO.b1.i2": false, "PA.SALTO.b2.i1": true });
    const parts = summarizeParts([...first, ...retake]);
    expect(parts.find((p) => p.id === "b1")!.achieved).toBe(false); // redone, settled
    expect(parts.find((p) => p.id === "b2")!.achieved).toBe(true); // unfinished retake: the earlier attempt stands
  });

  test("nothing is placed until the check has been finished once", () => {
    const row = { lesson_id: PLACEMENT_ID, status: "en-curso" as const, current_activity: "PA.SALTO.b6.i1" };
    const p = placementFrom(row as never, allRight());
    expect(p).toMatchObject({ status: "en-curso", inProgress: true, assumedUnits: [] });
    expect(placementFrom(undefined, [])).toMatchObject({ status: "none", inProgress: false, assumedUnits: [] });
  });
});
