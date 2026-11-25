// Runs the pronunciation-guide check (scripts/check-pronunciation.mjs) as part
// of the test suite, so English-sound respellings can't come back unnoticed.
import { expect, test } from "vitest";
// @ts-ignore plain JavaScript module without type declarations
import { checkAll } from "../../scripts/check-pronunciation.mjs";
import { ALL_CARDS } from "~/lib/decks";
import { NEW_ENTRIES } from "~/lib/vocabulary/data/new-entries";

test("every pronunciation guide follows the Mexican Spanish respelling rules", () => {
  const { total, failures } = checkAll() as { total: number; failures: { es: string; say: string; problems: string[] }[] };
  expect(total).toBe(ALL_CARDS.length + NEW_ENTRIES.length);
  expect(failures.map((f) => `${f.es} → ${f.say}: ${f.problems.join("; ")}`)).toEqual([]);
});
