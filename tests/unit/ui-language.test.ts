// The interface language and tú/usted (template review fix 5; Blueprint §12.3 D2).
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, test } from "vitest";
import { DEFAULT_UI_PREFS, inSpanish, isAddress, isInterfaceLanguage, pick, pickEs, type UiPrefs } from "~/lib/ui-language";

const prefs = (p: Partial<UiPrefs>): UiPrefs => ({ ...DEFAULT_UI_PREFS, ...p });

describe("picking the text", () => {
  test("English by default, and while Spanish isn't open yet (before A2)", () => {
    expect(pick(DEFAULT_UI_PREFS, "Check", ["Comprueba", "Compruebe"])).toBe("Check");
    expect(pick(prefs({ language: "es", spanishAvailable: false }), "Check", ["Comprueba", "Compruebe"])).toBe("Check");
    expect(inSpanish(prefs({ language: "es", spanishAvailable: false }))).toBe(false);
  });

  test("Spanish from A2, in tú or usted", () => {
    const tu = prefs({ language: "es", spanishAvailable: true });
    const usted = prefs({ language: "es", address: "usted", spanishAvailable: true });
    expect(pick(tu, "Check", ["Comprueba", "Compruebe"])).toBe("Comprueba");
    expect(pick(usted, "Check", ["Comprueba", "Compruebe"])).toBe("Compruebe");
    expect(pick(usted, "Saved", "Guardado")).toBe("Guardado");
    expect(inSpanish(tu)).toBe(true);
  });

  test("the app's own Spanish follows tú or usted in either language", () => {
    expect(pickEs(DEFAULT_UI_PREFS, ["Lo que aprendiste", "Lo que aprendió"])).toBe("Lo que aprendiste");
    expect(pickEs(prefs({ address: "usted" }), ["Lo que aprendiste", "Lo que aprendió"])).toBe("Lo que aprendió");
  });

  test("only known values are accepted", () => {
    expect(isAddress("usted")).toBe(true);
    expect(isAddress("vos")).toBe(false);
    expect(isInterfaceLanguage("es")).toBe(true);
    expect(isInterfaceLanguage("fr")).toBe(false);
  });
});

describe("the translations themselves", () => {
  function files(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      return statSync(path).isDirectory() ? files(path) : /\.tsx?$/.test(name) ? [path] : [];
    });
  }
  const sources = [...files("src/components"), ...files("src/routes")].map((path) => ({ path, text: readFileSync(path, "utf8") }));

  test("a [tú, usted] pair never repeats the same text (use a plain string when they agree)", () => {
    const same: string[] = [];
    for (const { path, text } of sources) {
      for (const m of text.matchAll(/\[\s*("(?:[^"\\]|\\.)*"|`[^`]*`),\s*("(?:[^"\\]|\\.)*"|`[^`]*`),?\s*\]/g)) {
        if (m[1] === m[2]) same.push(`${path}: ${m[1].slice(0, 60)}`);
      }
    }
    expect(same).toEqual([]);
  });

  test("the usted text doesn't slip into tú forms (tu/tus/te/ti/contigo as words)", () => {
    const slips: string[] = [];
    for (const { path, text } of sources) {
      for (const m of text.matchAll(/\[\s*("(?:[^"\\]|\\.)*"|`[^`]*`),\s*("(?:[^"\\]|\\.)*"|`[^`]*`),?\s*\]/g)) {
        const usted = m[2].replace(/\$\{[^}]*\}/g, "").replace(/Tu camino/g, ""); // the place's name stays
        if (/(^|[^\p{L}])(tu|tus|ti|contigo|te)(?![\p{L}])/iu.test(usted)) slips.push(`${path}: ${m[2].slice(0, 80)}`);
      }
    }
    expect(slips).toEqual([]);
  });
});
