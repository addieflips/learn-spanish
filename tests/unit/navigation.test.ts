import { describe, expect, it } from "vitest";
import { EXPLORE_SECTIONS, ME_SECTIONS, TABS, exploreSectionForPath, hidesNavigation, tabForPath } from "~/lib/navigation";

describe("the three tabs", () => {
  it("are Explore, Journal and Me, in that order, with English labels", () => {
    expect(TABS.map((t) => t.label)).toEqual(["Explore", "Journal", "Me"]);
    expect(TABS.map((t) => t.to)).toEqual(["/", "/journal", "/yo/progreso"]);
  });

  it("put every page under exactly one tab", () => {
    const cases: [string, string][] = [
      ["/", "explore"],
      ["/camino", "explore"],
      ["/vocabulario", "explore"],
      ["/unidad/u01", "explore"],
      ["/estudiar/saludos", "explore"],
      ["/leccion/u01-l01", "explore"],
      ["/journal", "journal"],
      ["/journal/nueva", "journal"],
      ["/yo", "me"],
      ["/yo/progreso", "me"],
      ["/yo/ajustes", "me"],
      ["/progreso", "me"],
      ["/no/such/page", "explore"],
    ];
    for (const [path, tab] of cases) expect(tabForPath(path), path).toBe(tab);
  });

  it("don't match look-alike prefixes", () => {
    expect(tabForPath("/journalism")).toBe("explore");
    expect(tabForPath("/yogur")).toBe("explore");
    expect(hidesNavigation("/lecciones")).toBe(false);
  });
});

describe("Explore sections", () => {
  it("are Inicio, Tu camino and Vocabulario", () => {
    expect(EXPLORE_SECTIONS.map((s) => s.label)).toEqual(["Inicio", "Tu camino", "Vocabulario", "Sonidos"]);
    expect(ME_SECTIONS.map((s) => s.label)).toEqual(["Progreso", "Ajustes"]);
  });

  it("place units on Tu camino and decks in Vocabulario", () => {
    expect(exploreSectionForPath("/")).toBe("/");
    expect(exploreSectionForPath("/camino")).toBe("/camino");
    expect(exploreSectionForPath("/unidad/u01")).toBe("/camino");
    expect(exploreSectionForPath("/vocabulario")).toBe("/vocabulario");
    expect(exploreSectionForPath("/estudiar/saludos")).toBe("/vocabulario");
    expect(exploreSectionForPath("/journal")).toBeNull();
  });
});

describe("full-screen lessons", () => {
  it("hide the header and tabs only in the lesson player", () => {
    expect(hidesNavigation("/leccion/u01-l01")).toBe(true);
    expect(hidesNavigation("/repaso")).toBe(true);
    expect(hidesNavigation("/comprobacion")).toBe(true);
    expect(hidesNavigation("/estudiar/saludos")).toBe(false);
    expect(hidesNavigation("/")).toBe(false);
  });
});
