// The vocabulary catalogue (Tarjeta 06): every card becomes a sense with the
// same id, the structured fields are derived correctly, and the quality
// checks find no errors. Warnings are written to the vocabulary report when
// VOCAB_REPORT=1 (npm run report:vocabulary).
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { ALL_CARDS, DECKS } from "~/lib/decks";
import { CATEGORIES, CATEGORIES_BY_ID, DECK_CATEGORIES } from "~/lib/vocabulary/categories";
import {
  baseForms,
  conceptIdFor,
  regularPlural,
  spainVariants,
  stressedSyllable,
  vocabularyCatalogue,
} from "~/lib/vocabulary/catalog";
import { buildReport } from "~/lib/vocabulary/report";
import { NEW_ENTRIES } from "~/lib/vocabulary/data/new-entries";
import { summarize, validateCatalogue } from "~/lib/vocabulary/validate";

const catalogue = vocabularyCatalogue();
const frozenEntryIds: string[] = JSON.parse(
  readFileSync(path.resolve(import.meta.dirname, "../fixtures/entry-ids.json"), "utf8"),
);

describe("identity (decision R11)", () => {
  test("every vocabulary card is a sense with the same id", () => {
    const vocabularyCards = DECKS.filter((d) => !d.lesson).flatMap((d) => d.cards);
    expect(catalogue.meanings.length).toBe(vocabularyCards.length + NEW_ENTRIES.length);
    for (const card of vocabularyCards) expect(catalogue.meaningsById.has(card.id), card.id).toBe(true);
  });

  test("grammar drills are not vocabulary", () => {
    const drills = DECKS.filter((d) => d.lesson).flatMap((d) => d.cards);
    expect(drills.length).toBeGreaterThan(0);
    for (const card of drills) expect(catalogue.meaningsById.has(card.id)).toBe(false);
    expect(catalogue.meanings.length + drills.length).toBe(ALL_CARDS.length + NEW_ENTRIES.length);
  });

  test("every entry id that has ever shipped still exists", () => {
    const missing = frozenEntryIds.filter((id) => !catalogue.entriesById.has(id));
    expect(missing).toEqual([]);
  });

  test("every sense belongs to exactly one entry", () => {
    const owner = new Map<string, string>();
    for (const e of catalogue.entries) {
      for (const id of e.meaningIds) {
        expect(owner.has(id), id).toBe(false);
        owner.set(id, e.id);
      }
    }
    expect(owner.size).toBe(catalogue.meanings.length);
  });

  test("café the drink and café the colour are two senses of one entry", () => {
    const drink = catalogue.meaningsById.get("comida-cafe")!;
    const colour = catalogue.meaningsById.get("colores-cafe")!;
    expect(drink.entryId).toBe(colour.entryId);
    expect(drink.pos).toBe("sustantivo");
    expect(colour.pos).toBe("adjetivo");
  });

  test("duplicates are stored under one concept (aliases)", () => {
    // The Spain-vs-Mexico contrast deck repeats jugo on purpose.
    expect(conceptIdFor("local-ojo-espana-y-doble-sentido-jugo")).toBe("mercado-jugo");
    expect(conceptIdFor("basico-salud-enfermo")).toBe("basico-como-estas-enfermo-enferma");
    expect(conceptIdFor("mercado-jugo")).toBe("mercado-jugo");
  });
});

describe("derived fields", () => {
  test("gender comes from the article, with el + stressed a- nouns kept feminine", () => {
    const form = (id: string) => catalogue.forms.find((f) => f.meaningId === id)!;
    expect(form("ciudad-mesa").gender).toBe("femenino");
    expect(form("comida-agua")).toMatchObject({ articleDef: "el", gender: "femenino" });
    expect(form("viaje-camion")).toMatchObject({ gender: "masculino", plural: "camiones" });
  });

  test("plurals follow the spelling rules and never guess", () => {
    const cases: Record<string, string | undefined> = {
      mesa: "mesas",
      café: "cafés",
      flor: "flores",
      lápiz: "lápices",
      canción: "canciones",
      país: "países",
      árbol: "árboles",
      examen: "exámenes",
      joven: "jóvenes",
      autobús: "autobuses",
      lunes: "lunes",
      mes: "meses",
      carácter: "caracteres",
      menú: undefined,
      "fin de semana": undefined,
    };
    for (const [word, plural] of Object.entries(cases)) expect(regularPlural(word), word).toBe(plural);
  });

  test("the stressed syllable is read from the respelling", () => {
    expect(stressedSyllable("kah-FEH")).toBe(2);
    expect(stressedSyllable("MEH-sah")).toBe(1);
    expect(stressedSyllable("BWEH-nohs DEE-ahs")).toBeUndefined();
  });

  test("register comes from the card kind", () => {
    const formal = catalogue.meanings.filter((m) => m.source.kind.endsWith("· formal"));
    expect(formal.length).toBeGreaterThan(0);
    expect(formal.every((m) => m.register === "formal")).toBe(true);
  });

  test("“Spain says …” notes become Spain variants, not Mexican forms", () => {
    const zumo = catalogue.variants.find((v) => v.meaningId === "local-ojo-espana-y-doble-sentido-jugo");
    expect(zumo).toMatchObject({ variety: "es-ES", form: "zumo", preferredInMexico: false });
  });

  test("Spain variants are read without their explanations", () => {
    expect(spainVariants("Spain says zumo; in Mexico it's always jugo.")).toEqual(["zumo"]);
    expect(spainVariants("The Mexican term; Spain says papel higiénico, which is also understood.")).toEqual(["papel higiénico"]);
    expect(spainVariants("From trapo (rag). Spain says fregar el suelo or pasar la mopa.")).toEqual(["fregar el suelo", "pasar la mopa"]);
    expect(spainVariants("Feminine and singular in Mexico: la pijama. Spain says el pijama with a hard j sound.")).toEqual(["el pijama"]);
    expect(spainVariants("Madrugar = to get up very early. Spain says 'a quien madruga, Dios le ayuda'.")).toEqual(["a quien madruga, Dios le ayuda"]);
    expect(spainVariants("Mexico says cubeta; Spain says cubo and much of South America says balde.")).toEqual(["cubo"]);
  });

  test("inflected curriculum words find their base form", () => {
    expect(baseForms("maestra")).toContain("maestro");
    expect(baseForms("doctora")).toContain("doctor");
    expect(baseForms("flores")).toContain("flor");
  });
});

describe("course links (Tarjeta 05)", () => {
  test("lesson words link to their sense", () => {
    const cafe = catalogue.courseLinks.find((l) => l.lesson === "U06.L06" && l.meaningId === "comida-cafe");
    expect(cafe).toMatchObject({ course: "PA.2", unit: "U06", role: "introduce", depth: "productivo" });
  });

  test("a level is only ever set from the curriculum, never guessed", () => {
    for (const m of catalogue.meanings) {
      if (m.level === null) expect(m.levelSource).toBe("pendiente");
      else expect(m.levelSource, m.id).not.toBe("pendiente");
    }
    expect(catalogue.meaningsById.get("comida-cafe")!.level).toBe("Pre-A1");
  });

  test("the words that illustrate sounds in Units 1–5 do not get a level from that alone", () => {
    const soundOnly = catalogue.meaningsById.get("basico-cocina-y-utensilios-tenedor");
    expect(soundOnly?.level ?? null).not.toBe("Pre-A1");
  });
});

describe("organisation", () => {
  test("the twenty categories Tarjeta 06 asks for exist", () => {
    const required = [
      "Personas y relaciones",
      "Hogar y objetos cotidianos",
      "Comida y bebidas",
      "Animales",
      "Naturaleza y medioambiente",
      "Colores y formas",
      "Descripciones y características",
      "Números y cantidades",
      "Tiempo, fechas y calendario",
      "Lugares y ubicaciones",
      "Acciones y actividades",
      "Emociones y sentimientos",
      "Transporte y desplazamientos",
      "Compras y dinero",
      "Ropa y accesorios",
      "Cuerpo y cuidado personal",
      "Salud y bienestar",
      "Trabajo y estudios",
      "Tecnología y comunicación",
      "Interacción social y conversaciones",
    ];
    const names = new Set(CATEGORIES.filter((c) => !c.parentId).map((c) => c.nameEs));
    for (const name of required) expect(names.has(name), name).toBe(true);
  });

  test("every vocabulary deck is assigned a category (or explicitly left for card-by-card)", () => {
    for (const deck of DECKS.filter((d) => !d.lesson)) {
      expect(deck.slug in DECK_CATEGORIES, deck.slug).toBe(true);
      const category = DECK_CATEGORIES[deck.slug];
      if (category) expect(CATEGORIES_BY_ID.has(category), category).toBe(true);
    }
  });

  test("groups present words used together, not single lists", () => {
    expect(catalogue.groups.length).toBeGreaterThanOrEqual(8);
    for (const g of catalogue.groups) expect(g.sections.length, g.id).toBeGreaterThanOrEqual(1);
    const kitchen = catalogue.groups.find((g) => g.id === "grupo-la-cocina")!;
    expect(kitchen.sections.map((s) => s.kind)).toEqual(["objetos", "alimentos", "acciones", "descripciones", "expresiones"]);
  });
});

describe("quality checks", () => {
  const issues = validateCatalogue(catalogue);

  test("there are no errors", () => {
    const errors = issues.filter((i) => i.severity === "error");
    expect(errors.map((e) => `${e.check} ${e.id ?? ""} ${e.message}`)).toEqual([]);
  });

  test("the checks catch broken data", () => {
    const broken = {
      ...catalogue,
      meanings: [
        ...catalogue.meanings,
        { ...catalogue.meaningsById.get("ciudad-mesa")!, id: "test-roto", status: "borrador" as const, level: "A1" as const, levelSource: "pendiente" as const },
      ],
      forms: [...catalogue.forms, { meaningId: "ciudad-mesa", articleDef: "la", gender: "masculino" as const }],
      courseLinks: [
        ...catalogue.courseLinks,
        { meaningId: "test-roto", course: "A1.1", unit: "U10", lesson: "U10.L01", role: "introduce" as const, depth: "productivo" as const, source: "test" },
      ],
    };
    broken.meaningsById = new Map(broken.meanings.map((m) => [m.id, m]));
    const found = new Set(validateCatalogue(broken).map((i) => i.check));
    expect(found).toContain("publicacion"); // a draft used in a lesson
    expect(found).toContain("nivel-sin-fuente"); // a level nobody assigned
    expect(found).toContain("articulo-genero"); // "la mesa" marked masculine
  });

  test("warnings are reported for people to review", () => {
    const report = buildReport(catalogue, issues);
    expect(report).toContain("# Informe de calidad del vocabulario");
    if (process.env.VOCAB_REPORT) {
      writeFileSync(path.resolve(import.meta.dirname, "../../docs/SOBREMESA_INFORME_DE_VOCABULARIO.md"), report);
    }
    expect(summarize(issues).every((g) => g.severity === "aviso")).toBe(true);
  });
});
