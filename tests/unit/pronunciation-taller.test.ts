// Tarjeta 07: the Taller de sonidos content and the new lesson U05.L10 follow
// the pronunciation standard (estándar §4, §7), and sessions adapt (§8).
import { describe, expect, test } from "vitest";
// @ts-ignore plain JavaScript module without type declarations
import { checkCard } from "../../scripts/check-pronunciation.mjs";
import { LESSONS_BY_ID, UNITS } from "~/lib/curriculum";
import { CURRICULUM_CONCEPTS_BY_ID } from "~/lib/curriculum/concepts";
import { isGraded, type Activity, type Block, type GradedActivity } from "~/lib/curriculum/types";
import { SOUND_PATTERNS } from "~/lib/pronunciation/patterns";
import { SPEAK_CRITERIA } from "~/lib/pronunciation/criteria";
import { areHomophones, minimalPairContrast } from "~/lib/pronunciation/pairs";
import { checkAccentMark, stressIndex, syllabify, RULE_EXCEPTIONS } from "~/lib/pronunciation/syllables";
import { ACTIVITY_TYPES, type EvidenceEvent } from "~/lib/vocabulary/mastery";
import { chooseItems, recommend, struggling, troubleOf, type TallerView } from "~/server/taller.server";

const L10 = LESSONS_BY_ID.get("U05.L10")!.lesson;
const allItems: GradedActivity[] = [...SOUND_PATTERNS.flatMap((p) => p.items), ...L10.activities.filter(isGraded)];

const BANNED = [
  /sounds? (just )?like (an |the )?english \*?v\b/i,
  /\be\*? as in \*?day/i,
  /\bo\*? as in \*?go\b/i,
  /\bll\*? (sounds )?like \*?l-l/i,
  /\bj\*? (sounds )?like (the |an )?english \*?j\b/i,
  /\bh\*? (sounds )?like (the |an )?english \*?h\b/i,
  /\bz\*? (sounds )?like (the |an )?english \*?z\b/i,
];

function blockTexts(b: Block): string[] {
  switch (b.kind) {
    case "text":
    case "note":
      return [b.text];
    case "examples":
      return b.items.flatMap((i) => [i.es, i.en ?? ""]);
    default:
      return [];
  }
}

function texts(a: Activity): string[] {
  if (a.kind === "explain") return a.blocks.flatMap(blockTexts);
  if (a.kind === "wrapup") return [...a.learned, ...a.comesBack];
  return [a.prompt, a.explanation];
}

describe("Taller patterns", () => {
  test("ids are permanent-looking and unique", () => {
    const ids = SOUND_PATTERNS.flatMap((p) => p.items.map((i) => i.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of SOUND_PATTERNS) for (const i of p.items) expect(i.id).toMatch(new RegExp(`^taller\\.${p.id}\\.\\d{2}$`));
  });

  test("every pattern points at a real lesson and has tags, errors and both explanations", () => {
    for (const p of SOUND_PATTERNS) {
      expect(LESSONS_BY_ID.has(p.introducedBy), p.id).toBe(true);
      expect(p.errorTags.length, p.id).toBeGreaterThan(0);
      expect(p.explanation.length && p.alternative.length, p.id).toBeTruthy();
      for (const e of p.commonErrors) expect(e).toMatch(/^EP-(0[1-9]|1[0-4])$/);
      for (const i of p.items) for (const l of i.after ?? []) expect(LESSONS_BY_ID.has(l), `${i.id} after ${l}`).toBe(true);
    }
  });

  test("the pattern is taught before (or by) its lesson, never later than its items need", () => {
    const order = new Map(UNITS.flatMap((u) => u.lessons.map((l) => l.id)).map((id, i) => [id, i]));
    for (const p of SOUND_PATTERNS) for (const i of p.items) for (const l of i.after ?? []) expect(order.get(l)! >= order.get(p.introducedBy)!).toBe(true);
  });
});

describe("every Taller item and U05.L10 activity", () => {
  test("concepts and activity types are known and give evidence in their direction", () => {
    for (const a of allItems) {
      expect(CURRICULUM_CONCEPTS_BY_ID.has(a.concept), `${a.id}: ${a.concept}`).toBe(true);
      const type = ACTIVITY_TYPES[a.activityType];
      expect(type, a.id).toBeDefined();
      expect(type!.directions, a.id).toContain(a.direction);
    }
  });

  test("speaking is spoken practice (M6) with known criteria", () => {
    for (const a of allItems) {
      if (a.kind !== "speak") continue;
      expect(["LV", "DV"], a.id).toContain(a.activityType);
      expect(ACTIVITY_TYPES[a.activityType]!.spoken, a.id).toBe(true);
      expect(a.criteria.length).toBeGreaterThan(0);
      expect(a.criteria.length).toBeLessThanOrEqual(3);
      for (const c of a.criteria) expect(SPEAK_CRITERIA[c], `${a.id}: ${c}`).toBeDefined();
    }
  });

  test("every pronunciation guide follows the say rules", () => {
    for (const a of allItems) {
      const guides = [a.cueKind === "say" ? a.cue : undefined, a.kind === "speak" ? a.guide : undefined].filter(Boolean) as string[];
      for (const g of guides) expect(checkCard({ es: "", say: g }), `${a.id}: ${g}`).toEqual([]);
    }
  });

  test("discrimination uses Mexican minimal pairs, never homophones", () => {
    for (const a of allItems) {
      if (a.kind !== "discriminate") continue;
      const [x, y] = a.pair;
      if (x === y) continue;
      expect(areHomophones(x, y), a.id).toBe(false);
      expect(minimalPairContrast(x, y), a.id).not.toBeNull();
    }
  });

  test("syllable answers and the strong syllable agree with the rules and with the explanation", () => {
    for (const a of allItems) {
      if (a.kind === "syllables") {
        if (RULE_EXCEPTIONS.has(a.word)) expect(a.answer, a.id).toBeDefined();
        const parts = a.answer ?? syllabify(a.word);
        const shown = /\*([^*\s]+-[^*\s]+)\*/.exec(a.explanation)?.[1];
        expect(shown, `${a.id} shows its split`).toBeDefined();
        const expected = parts.map((p, i) => (a.markStress && i === stressIndex(a.word, parts) ? p.toLocaleUpperCase("es") : p)).join("-");
        const got = shown!.replace(/[.,:;]$/, "");
        expect(a.markStress ? got : got.toLocaleLowerCase("es"), a.id).toBe(a.markStress ? expected : expected.toLocaleLowerCase("es"));
      }
      if (a.kind === "choice" && a.layout === "syllables") {
        const word = a.options.join("");
        expect(a.options, a.id).toEqual(syllabify(word));
        expect(a.answer, a.id).toBe(stressIndex(word));
      }
    }
  });

  test("accent marks in answers follow the rules", () => {
    for (const a of allItems) {
      const words: string[] = [];
      if (a.kind === "type") words.push(...a.answers.flatMap((t) => t.split(/[^\p{L}]+/u)));
      if (a.kind === "syllables") words.push(a.word);
      for (const w of words.filter((x) => /[áéíóú]/i.test(x))) expect(checkAccentMark(w), `${a.id}: ${w}`).toEqual({ ok: true });
    }
  });

  test("no banned English equivalences in any explanation", () => {
    const pattTexts = SOUND_PATTERNS.flatMap((p) => [...p.explanation, ...p.alternative].flatMap(blockTexts));
    const itemTexts = [...SOUND_PATTERNS.flatMap((p) => p.items), ...L10.activities].flatMap(texts);
    for (const t of [...pattTexts, ...itemTexts]) for (const re of BANNED) expect(t, String(re)).not.toMatch(re);
  });

  test("no lesson uses same-or-different until reviewed audio exists (it can't be answered in writing)", () => {
    for (const u of UNITS) for (const l of u.lessons) for (const a of l.activities) expect(a.kind, a.id).not.toBe("discriminate");
  });

  test("U05.L10 comes before the course check and uses words new to the course", () => {
    const unit = UNITS.find((u) => u.id === "U05")!;
    const ids = unit.lessons.map((l) => l.id);
    expect(ids.indexOf("U05.L10")).toBeLessThan(ids.indexOf("U05.L09"));
    expect(ids.indexOf("U05.L10")).toBeGreaterThan(ids.indexOf("U05.L08"));
  });
});

describe("adaptation", () => {
  const p = SOUND_PATTERNS.find((x) => x.id === "r-rr")!;
  const now = new Date("2026-12-13T12:00:00Z");
  const ev = (id: string, result: "correcto" | "incorrecto", minutesAgo: number, tag?: string): EvidenceEvent => ({
    conceptId: "F12",
    direction: "productiva",
    activityType: "TS",
    result,
    independent: true,
    activityId: id,
    localDay: "2026-12-13",
    createdAt: new Date(now.getTime() - minutesAgo * 60_000),
    ...(tag ? { errorTag: tag } : {}),
  });
  const view = (events: EvidenceEvent[], finished: string[] = ["U02.L07", "U02.L02", "U02.L06"]): TallerView => ({
    finished: new Set(finished),
    assumedUnits: new Set(),
    events,
  });

  test("same-or-different items are left out without reviewed clips", () => {
    const items = chooseItems(p, view([]), 12);
    expect(items.some((i) => i.kind === "discriminate")).toBe(false);
    expect(items[items.length - 1]!.kind).toBe("speak");
  });

  test("after repeated mistakes: easier items first, the hardest left out", () => {
    const events = [ev("taller.r-rr.03", "incorrecto", 5, "r-rr"), ev("taller.r-rr.04", "incorrecto", 4, "r-rr")];
    expect(struggling(p, events)).toBe(true);
    const items = chooseItems(p, view(events), 12);
    expect(items.every((i) => i.difficulty < 3)).toBe(true);
    expect(items[0]!.difficulty).toBe(1);
  });

  test("steady success brings harder items first", () => {
    const events = ["01", "03", "04", "05"].map((n, i) => ev(`taller.r-rr.${n}`, "correcto", 10 - i));
    const items = chooseItems(p, view(events), 12);
    expect(items[0]!.difficulty).toBe(3);
  });

  test("the recommendation goes to recent trouble, among taught patterns only", () => {
    const lessonMistakes = [ev("U02.L07.a05", "incorrecto", 60, "r-rr"), ev("U02.L07.a06", "incorrecto", 50, "r-rr")];
    expect(troubleOf(p, lessonMistakes, now)).toBe(2);
    expect(recommend(view(lessonMistakes), now)).toBe("r-rr");
    expect(recommend(view([], []), now)).toBeNull();
    // Not taught yet: never recommended, whatever the mistakes.
    expect(recommend(view(lessonMistakes, ["U02.L02"]), now)).toBe("vocales");
  });
});
