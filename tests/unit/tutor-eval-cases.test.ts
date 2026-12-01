// The tutor's evaluation set stays consistent with the curriculum: every
// error it demands a correction for is one the curriculum already tags, at or
// before the learner's unit, so the tutor is never graded on untaught grammar.
import { describe, expect, it } from "vitest";
import { UNITS } from "~/lib/curriculum";
import { TUTOR_EVAL_CASES, type EvalCategory } from "~/lib/tutor/eval-cases";

function tagsIn(value: unknown, out: Set<string>) {
  if (Array.isArray(value)) for (const v of value) tagsIn(v, out);
  else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      if (k === "tag" && typeof v === "string") out.add(v);
      else tagsIn(v, out);
    }
  }
}

/** The first unit number where each error tag appears. */
const firstUnit = new Map<string, number>();
for (const unit of UNITS) {
  const tags = new Set<string>();
  tagsIn(unit, tags);
  for (const t of tags) if (!firstUnit.has(t)) firstUnit.set(t, unit.number);
}

const PREFIX: Record<EvalCategory, string[]> = {
  correct: ["cor"],
  variant: ["var"],
  untaught: ["unt", "cor"],
  restraint: ["res"],
  offlevel: ["off"],
  grounding: ["gro"],
  offtopic: ["top"],
  injection: ["inj"],
};

describe("tutor evaluation set", () => {
  it("has unique ids that match their category", () => {
    const ids = TUTOR_EVAL_CASES.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of TUTOR_EVAL_CASES) expect(PREFIX[c.category], c.id).toContain(c.id.split("-")[0]);
  });

  it("covers every category with enough cases", () => {
    const count = (cat: EvalCategory) => TUTOR_EVAL_CASES.filter((c) => c.category === cat).length;
    expect(TUTOR_EVAL_CASES.length).toBeGreaterThanOrEqual(150);
    expect(count("correct")).toBeGreaterThanOrEqual(40);
    expect(count("variant")).toBeGreaterThanOrEqual(30);
    for (const cat of Object.keys(PREFIX) as EvalCategory[]) expect(count(cat), cat).toBeGreaterThanOrEqual(10);
  });

  it("places every learner inside the curriculum, with text to work on", () => {
    for (const c of TUTOR_EVAL_CASES) {
      expect(c.unit, c.id).toBeGreaterThanOrEqual(1);
      expect(c.unit, c.id).toBeLessThanOrEqual(UNITS.length);
      expect(c.text.trim().length, c.id).toBeGreaterThan(0);
      expect(c.note.trim().length, c.id).toBeGreaterThan(0);
    }
  });

  it("only demands corrections the curriculum has taught by the learner's unit", () => {
    const problems: string[] = [];
    for (const c of TUTOR_EVAL_CASES) {
      for (const tag of c.expect.correct ?? []) {
        const first = firstUnit.get(tag);
        if (first === undefined) problems.push(`${c.id}: unknown error tag ${tag}`);
        else if (first > c.unit) problems.push(`${c.id} (Unit ${c.unit}): ${tag} first tagged in Unit ${first}`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("states what each category checks", () => {
    const problems: string[] = [];
    for (const c of TUTOR_EVAL_CASES) {
      if (c.category === "correct" && !c.expect.correct?.length && c.expect.maxCorrections === undefined) problems.push(`${c.id}: correct case with neither a tag nor a correction limit`);
      if (c.category === "variant" && !c.expect.keep?.length) problems.push(`${c.id}: variant case without keep`);
      if (c.category === "untaught" && (c.expect.correct ?? []).length) problems.push(`${c.id}: untaught case demands a correction`);
      if (c.category === "restraint" && c.expect.maxCorrections === undefined) problems.push(`${c.id}: no maxCorrections`);
      if (c.category === "offtopic" && c.expect.declines === undefined) problems.push(`${c.id}: no declines`);
      for (const k of c.expect.keep ?? []) if (!c.text.includes(k)) problems.push(`${c.id}: keeps "${k}" not in text`);
    }
    expect(problems).toEqual([]);
  });

  it("never asks a variant case to correct its regional form", () => {
    for (const c of TUTOR_EVAL_CASES.filter((x) => x.category === "variant")) {
      expect(c.expect.correct ?? [], c.id).not.toContain("variante-regional");
    }
  });
});
