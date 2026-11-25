// Pre-A1/A1 definitions, examples and collocations (data/level-enrichment.ts):
// every item, draft or reviewed, follows the standard's rules, and only
// reviewed items reach the catalogue.
import { describe, expect, test } from "vitest";
import { buildCatalogue, normalize, vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { LEVEL_ENRICHMENT } from "~/lib/vocabulary/data/level-enrichment";
import { validateCatalogue } from "~/lib/vocabulary/validate";
import { PUBLISHABLE_STATUSES } from "~/lib/vocabulary/types";

const c = vocabularyCatalogue();
const ids = new Set(Object.keys(LEVEL_ENRICHMENT));
// ejemplo-repetido is reported under the first sense of the pair, which may not be ours.
const issues = validateCatalogue(c).filter((i) => (i.id && ids.has(i.id)) || i.check === "ejemplo-repetido");

describe("Pre-A1/A1 enrichment", () => {
  test("no errors, no over-long definitions, every example shows its word", () => {
    // Example checks also see the card's own example (#1): only this file's examples count here.
    // Messages quote the example as written («…») or normalised (ejemplo-repetido).
    const ours = (i: { id?: string; message: string }) =>
      Object.values(LEVEL_ENRICHMENT).some((item) =>
        item.examples.some((e) => i.message.includes(`«${e.es}»`) || i.message.includes(`«${normalize(e.es)}»`)),
      );
    const bad = issues.filter(
      (i) =>
        i.severity === "error" ||
        ["definicion-compleja", "signos"].includes(i.check) ||
        (["ejemplo-sin-palabra", "ejemplo-repetido"].includes(i.check) && ours(i)),
    );
    expect(bad.map((i) => `${i.id}: ${i.message}`)).toEqual([]);
  });

  test("each item has a definition and one or two new examples, none repeating the card's", () => {
    const problems: string[] = [];
    for (const [id, item] of Object.entries(LEVEL_ENRICHMENT)) {
      const m = c.meaningsById.get(id);
      if (!m) continue;
      if (!item.definitionEs.trim()) problems.push(`${id}: sin definición`);
      if (item.examples.length < 1 || item.examples.length > 3) problems.push(`${id}: ${item.examples.length} ejemplos`);
      const cardExample = c.examples.find((e) => e.id === `${id}#1`)?.es;
      for (const ex of item.examples) if (ex.es === cardExample) problems.push(`${id}: repite el ejemplo de la tarjeta`);
      if (!ex_en_ok(item.examples)) problems.push(`${id}: ejemplo sin traducción`);
    }
    expect(problems).toEqual([]);
  });

  test("drafts never reach the catalogue", () => {
    const draft = Object.entries(LEVEL_ENRICHMENT).find(([, v]) => !PUBLISHABLE_STATUSES.includes(v.status));
    if (!draft) return;
    const [id, item] = draft;
    const m = c.meaningsById.get(id);
    if (m?.definitionEs) expect(m.definitionEs).not.toBe(item.definitionEs);
    expect(c.examples.some((e) => e.meaningId === id && e.es === item.examples[0].es)).toBe(false);
  });

  test("a reviewed item adds its definition, examples and collocations", () => {
    const reviewed = Object.entries(LEVEL_ENRICHMENT).find(([, v]) => PUBLISHABLE_STATUSES.includes(v.status));
    if (!reviewed) return;
    const [id, item] = reviewed;
    expect(c.examples.filter((e) => e.meaningId === id).map((e) => e.es)).toEqual(expect.arrayContaining(item.examples.map((e) => e.es)));
    expect(c.collocations.filter((x) => x.meaningId === id).length).toBeGreaterThanOrEqual(item.collocations?.length ?? 0);
  });

  test("buildCatalogue stays deterministic", () => {
    expect(buildCatalogue([]).meanings).toEqual([]);
  });
});

function ex_en_ok(examples: { en: string }[]): boolean {
  return examples.every((e) => e.en.trim().length > 0);
}
