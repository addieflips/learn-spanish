// Tarjeta 06 §16 and §6: content types, the professional specialization,
// communicative functions, the dialogue index, decks as views and the
// English-transfer errors (drafts until a person reviews them).
import { describe, expect, test } from "vitest";
import { DECKS } from "~/lib/decks";
import { UNITS } from "~/lib/curriculum";
import { baseKind, vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import { COMMON_ERRORS } from "~/lib/vocabulary/data/common-errors";
import { FUNCTIONS_BY_ID } from "~/lib/vocabulary/functions";
import { PUBLISHABLE_STATUSES } from "~/lib/vocabulary/types";
import { validateCatalogue } from "~/lib/vocabulary/validate";

const cat = vocabularyCatalogue();
const deckOf = new Map(DECKS.flatMap((d) => d.cards.map((c) => [c.id, d] as const)));

describe("content types (§16 C)", () => {
  test("questions and slot patterns are their own entry types", () => {
    const types = new Set(cat.entries.map((e) => e.entryType));
    expect(types.has("pregunta")).toBe(true);
    expect(types.has("patron")).toBe(true);
    for (const e of cat.entries.filter((x) => x.entryType === "pregunta")) {
      expect(cat.meaningsById.get(e.meaningIds[0])!.es.trim().startsWith("¿"), e.id).toBe(true);
    }
    for (const e of cat.entries.filter((x) => x.entryType === "patron")) {
      expect(cat.meaningsById.get(e.meaningIds[0])!.es, e.id).toMatch(/…|\.\.\./);
    }
  });

  test("Profesional is a parallel track, never a CEFR level", () => {
    for (const m of cat.meanings) {
      const deck = deckOf.get(m.id);
      if (!deck) continue;
      expect(m.track, m.id).toBe(deck.level === "Profesional" ? "profesional" : "general");
    }
    // A professional sense only gets a level from a lesson that uses it.
    const linked = new Set(cat.courseLinks.map((l) => l.meaningId));
    for (const m of cat.meanings.filter((x) => x.track === "profesional" && x.level)) {
      expect(linked.has(m.id) || m.levelSource === "revision", m.id).toBe(true);
    }
  });

  test("communicative functions only on phrases and sentences, from the fixed list", () => {
    const withFn = cat.meanings.filter((m) => m.functionId);
    expect(withFn.length).toBeGreaterThan(500);
    for (const m of withFn) {
      expect(FUNCTIONS_BY_ID.has(m.functionId!), m.id).toBe(true);
      expect(["sentence", "phrase"]).toContain(baseKind(m.source.kind));
    }
  });
});

describe("dialogues (§16 C7)", () => {
  test("every lesson dialogue is indexed once, with a stable id", () => {
    let blocks = 0;
    for (const u of UNITS)
      for (const l of u.lessons)
        for (const a of l.activities) {
          const bs = a.kind === "explain" ? a.blocks : a.kind === "wrapup" ? [] : a.scene ? [a.scene] : [];
          blocks += bs.filter((b) => b.kind === "dialogue").length;
        }
    expect(cat.dialogues.length).toBe(blocks);
    expect(new Set(cat.dialogues.map((d) => d.id)).size).toBe(blocks);
  });

  test("a line's reliable links are senses its own lesson uses", () => {
    const lessonSenses = new Map<string, Set<string>>();
    for (const l of cat.courseLinks) {
      if (!l.lesson) continue;
      const s = lessonSenses.get(l.lesson) ?? new Set<string>();
      s.add(l.meaningId);
      lessonSenses.set(l.lesson, s);
    }
    for (const d of cat.dialogues)
      for (const line of d.lines)
        for (const id of line.meaningIds) expect(lessonSenses.get(d.lessonId)?.has(id), `${d.id} ${id}`).toBe(true);
  });

  test("most dialogue lines link to words learners know", () => {
    const lines = cat.dialogues.flatMap((d) => d.lines);
    const linked = lines.filter((l) => l.meaningIds.length || l.knownIds?.length);
    expect(linked.length / lines.length).toBeGreaterThan(0.8);
  });
});

describe("decks as views (§16 D)", () => {
  test("every vocabulary deck is a view that keeps all its cards", () => {
    const views = new Map(cat.deckLinks.map((d) => [d.deckSlug, d]));
    for (const deck of DECKS.filter((d) => !d.lesson)) {
      const view = views.get(deck.slug);
      expect(view, deck.slug).toBeDefined();
      for (const card of deck.cards) expect(view!.meaningIds, card.id).toContain(cat.aliases.get(card.id) ?? card.id);
    }
  });

  test("deck → unit suggestions come from real lesson links", () => {
    const withUnits = cat.deckLinks.filter((d) => d.units.length);
    expect(withUnits.length).toBeGreaterThan(50);
    expect(cat.deckLinks.find((d) => d.deckSlug === "saludos")!.units.length).toBeGreaterThan(0);
  });
});

describe("English-transfer errors (§6)", () => {
  test("drafts until a person reviews them (decision of 3 Dec 2026)", () => {
    expect(COMMON_ERRORS.length).toBeGreaterThanOrEqual(15);
    for (const e of COMMON_ERRORS) {
      if (PUBLISHABLE_STATUSES.includes(e.status)) expect(e.review?.by, e.id).toBeTruthy();
    }
  });

  test("each error explains why and shows a wrong and a fixed example", () => {
    for (const e of COMMON_ERRORS) {
      expect(e.why.length, e.id).toBeGreaterThan(20);
      expect(e.wrongExample).not.toBe(e.fixedExample);
    }
  });

  test("a published error without a reviewer is a validator error", () => {
    const bad = { ...cat, commonErrors: [{ ...COMMON_ERRORS[0], status: "revisado" as const, review: undefined }] };
    expect(validateCatalogue(bad).some((i) => i.check === "publicacion" && i.id === COMMON_ERRORS[0].id)).toBe(true);
  });

  test("the validator finds no errors in the new data", () => {
    const errors = validateCatalogue(cat).filter((i) => i.severity === "error");
    expect(errors).toEqual([]);
  });
});
