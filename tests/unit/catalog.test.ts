import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { ALL_CARDS, CARDS_BY_ID, DECKS } from "~/lib/decks";
import { LEVELS } from "~/lib/levels";
import { buildChoices, searchDecks } from "~/server/catalog.server";

const frozenIds: string[] = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, "../fixtures/card-ids.json"), "utf8"),
);

describe("card content", () => {
  test("every card id that has ever shipped still exists (progress is keyed by id)", () => {
    const missing = frozenIds.filter((id) => !CARDS_BY_ID.has(id));
    expect(missing).toEqual([]);
  });

  test("card ids are unique", () => {
    expect(new Set(ALL_CARDS.map((c) => c.id)).size).toBe(ALL_CARDS.length);
  });

  test("every deck has a known level and at least one card", () => {
    const levels = new Set<string>(LEVELS.map((l) => l.id));
    for (const deck of DECKS) {
      expect(levels.has(deck.level), deck.slug).toBe(true);
      expect(deck.cards.length, deck.slug).toBeGreaterThan(0);
    }
  });
});

describe("multiple choice options", () => {
  test("always include the right answer, at most four options, no duplicate meanings", () => {
    for (const deck of DECKS) {
      for (const card of deck.cards.slice(0, 20)) {
        const choices = buildChoices(card, deck);
        expect(choices.some((c) => c.id === card.id)).toBe(true);
        expect(choices.length).toBeLessThanOrEqual(4);
        expect(new Set(choices.map((c) => c.en)).size).toBe(choices.length);
      }
    }
  });
});

describe("search", () => {
  test("is accent-insensitive and searches inside cards", () => {
    expect(searchDecks("numeros").length).toBeGreaterThan(0);
    expect(searchDecks("buenos dias")).toContain("saludos");
    expect(searchDecks("   ")).toEqual([]);
    expect(searchDecks("zzzz-no-such-word")).toEqual([]);
  });
});
