// Tarjeta 07: syllables, stress, accent marks, minimal pairs and the
// recognition/production split (src/lib/pronunciation).
import { describe, expect, test } from "vitest";
import { syllabify, stressIndex, stressClass, checkAccentMark } from "~/lib/pronunciation/syllables";
import { MINIMAL_PAIRS, HOMOPHONES, minimalPairContrast, areHomophones } from "~/lib/pronunciation/pairs";
import { SPEAK_CRITERIA } from "~/lib/pronunciation/criteria";
import { soundSkills } from "~/lib/pronunciation/skills";
// @ts-ignore plain JavaScript module without type declarations
import { checkCard } from "../../scripts/check-pronunciation.mjs";
import type { EvidenceEvent } from "~/lib/vocabulary/mastery";

describe("syllabify (RAE 2010, tl together as in Mexico)", () => {
  const cases: Record<string, string> = {
    casa: "ca-sa",
    perro: "pe-rro",
    calle: "ca-lle",
    leche: "le-che",
    queso: "que-so",
    guitarra: "gui-ta-rra",
    pingüino: "pin-güi-no",
    aguacate: "a-gua-ca-te",
    libro: "li-bro",
    compra: "com-pra",
    instante: "ins-tan-te",
    construir: "cons-truir",
    atleta: "a-tle-ta",
    leer: "le-er",
    mareo: "ma-re-o",
    día: "dí-a",
    país: "pa-ís",
    baúl: "ba-úl",
    cuidar: "cui-dar",
    aire: "ai-re",
    Uruguay: "u-ru-guay",
    buey: "buey",
    hoy: "hoy",
    ferretería: "fe-rre-te-rí-a",
    murciélago: "mur-cié-la-go",
    escuela: "es-cue-la",
    ciudad: "ciu-dad",
    guion: "guion",
  };
  for (const [word, split] of Object.entries(cases)) {
    test(word, () => expect(syllabify(word).join("-")).toBe(split));
  }
});

describe("stress", () => {
  test("the mark wins; otherwise vowel/n/s → second-to-last, others → last", () => {
    expect(stressIndex("casa")).toBe(0);
    expect(stressIndex("canción")).toBe(1);
    expect(stressIndex("reloj")).toBe(1);
    expect(stressIndex("cantan")).toBe(0);
    expect(stressIndex("Uruguay")).toBe(2); // final y counts as a consonant
    expect(stressIndex("México")).toBe(0);
  });
  test("classes", () => {
    expect(stressClass(2, 1)).toBe("aguda");
    expect(stressClass(3, 1)).toBe("llana");
    expect(stressClass(3, 0)).toBe("esdrujula");
    expect(stressClass(4, 0)).toBe("sobresdrujula");
  });
  test("accent marks follow the rules", () => {
    for (const w of ["café", "árbol", "lápiz", "México", "dígamelo", "día", "país", "búho", "tú", "él", "qué", "fue", "dio", "guion", "solo"]) {
      expect(checkAccentMark(w), w).toEqual({ ok: true });
    }
    expect(checkAccentMark("papa", 1).ok).toBe(false); // papá needs its mark
    expect(checkAccentMark("arbol", 0).ok).toBe(false);
    expect(checkAccentMark("fué").ok).toBe(false);
    expect(checkAccentMark("cása").ok).toBe(false);
  });
});

describe("minimal pairs (Mexican Spanish)", () => {
  test("listed pairs are recognised", () => {
    expect(minimalPairContrast("pero", "perro")).toBe("r-rr");
    expect(minimalPairContrast("papa", "papá")).toBe("tonica");
    expect(minimalPairContrast("año", "ano")).toBe("n-ñ");
  });
  test("homophones are never minimal pairs", () => {
    expect(areHomophones("casa", "caza")).toBe(true);
    expect(minimalPairContrast("casa", "caza")).toBeNull();
    for (const set of HOMOPHONES) {
      for (const a of set) for (const b of set) if (a !== b) expect(minimalPairContrast(a, b), `${a}/${b}`).toBeNull();
    }
  });
  test("no pair in the list is a homophone pair", () => {
    for (const sets of Object.values(MINIMAL_PAIRS)) {
      for (const set of sets) for (const a of set) for (const b of set) if (a !== b) expect(areHomophones(a, b), `${a}/${b}`).toBe(false);
    }
  });
  test("pairs that contrast b and v are never listed (b = v)", () => {
    for (const sets of Object.values(MINIMAL_PAIRS)) {
      for (const set of sets) {
        const bv = set.map((w) => w.replace(/v/g, "b"));
        expect(new Set(bv).size, set.join("/")).toBe(set.length);
      }
    }
  });
});

describe("speaking criteria", () => {
  test("every tip in a respelling follows the guide rules, and none teaches an English v", () => {
    for (const c of Object.values(SPEAK_CRITERIA)) {
      expect(c.tip.toLowerCase()).not.toMatch(/like (the )?english v|teeth on (the|your) lip/);
      for (const say of c.tip.match(/«([^»]+)»/g) ?? []) {
        const guide = say.slice(1, -1);
        expect(checkCard({ es: "", say: guide }), guide).toEqual([]);
      }
    }
  });
});

describe("recognition and production are separate", () => {
  const at = (day: string, h = 10) => new Date(`${day}T${String(h).padStart(2, "0")}:00:00Z`);
  const ev = (day: string, direction: "receptiva" | "productiva", activityType: string, result: "correcto" | "incorrecto" = "correcto", id = "x", tag?: string): EvidenceEvent => ({
    conceptId: "F12",
    direction,
    activityType,
    result,
    independent: true,
    localDay: day,
    createdAt: at(day),
    activityId: id,
    ...(tag ? { errorTag: tag } : {}),
  });

  test("nothing yet", () => {
    const s = soundSkills("F12", []);
    expect([s.recognition, s.production, s.speaking]).toEqual(["no-introducido", "no-introducido", "no-introducido"]);
  });

  test("recognition shown does not make production shown", () => {
    const events = [ev("2026-12-01", "receptiva", "DI", "correcto", "a"), ev("2026-12-04", "receptiva", "AU", "correcto", "b"), ev("2026-12-09", "receptiva", "DI", "correcto", "c")];
    const s = soundSkills("F12", events);
    expect(s.recognition).toBe("reconocimiento-demostrado");
    expect(s.production).toBe("no-introducido");
    expect(s.speaking).toBe("no-introducido");
  });

  test("speaking never reaches production shown without a validated voice check (M6)", () => {
    const events = ["2026-12-01", "2026-12-04", "2026-12-09", "2026-12-12"].flatMap((d, i) => [ev(d, "productiva", "LV", "correcto", `l${i}`), ev(d, "productiva", "DV", "correcto", `d${i}`)]);
    const s = soundSkills("F12", events);
    expect(s.speaking).toBe("produccion-en-desarrollo");
    expect(s.production).toBe("no-introducido"); // spoken practice is not written production
  });

  test("written production counts on its own", () => {
    const events = [ev("2026-12-01", "productiva", "TS", "correcto", "a"), ev("2026-12-04", "productiva", "DI", "correcto", "b"), ev("2026-12-09", "productiva", "TS", "correcto", "c")];
    expect(soundSkills("F12", events).production).toBe("produccion-demostrada");
  });

  test("repeated error tags are reported", () => {
    const events = [ev("2026-12-01", "receptiva", "DI", "incorrecto", "a", "r-rr"), ev("2026-12-02", "receptiva", "DI", "incorrecto", "b", "r-rr")];
    expect(soundSkills("F12", events).recurringErrors).toEqual(["r-rr"]);
  });
});

describe("grading the new activity kinds", async () => {
  const { grade } = await import("~/lib/curriculum/grade");
  const base = { id: "t.1", step: 5 as const, activityType: "TS", concept: "F22", direction: "productiva" as const, prompt: "p", explanation: "e" };

  test("syllables: split and stress by rule", () => {
    const a = { ...base, kind: "syllables" as const, word: "molcajete", markStress: true };
    expect(grade(a, { kind: "syllables", parts: ["mol", "ca", "je", "te"], stress: 2 })).toMatchObject({ correct: true, expected: "mol-ca-JE-te" });
    expect(grade(a, { kind: "syllables", parts: ["mol", "ca", "je", "te"], stress: 1 })).toMatchObject({ correct: false, errorTag: "tonica" });
    expect(grade(a, { kind: "syllables", parts: ["mo", "lca", "je", "te"], stress: 2 })).toMatchObject({ correct: false, errorTag: "silabeo" });
    expect(() => grade(a, { kind: "syllables", parts: ["mol", "ca"], stress: 0 })).toThrow();
  });

  test("syllables: a digraph cut gets its own feedback", () => {
    const a = { ...base, kind: "syllables" as const, word: "perro" };
    const g = grade(a, { kind: "syllables", parts: ["per", "ro"] });
    expect(g.correct).toBe(false);
    expect(g.feedback).toMatch(/rr\* is one sound/);
    expect(grade(a, { kind: "syllables", parts: ["Pe", "rro"] }).correct).toBe(true);
  });

  test("discriminate", () => {
    const a = { ...base, activityType: "OM", direction: "receptiva" as const, kind: "discriminate" as const, pair: ["pero", "perro"] as [string, string], same: false };
    expect(grade(a, { kind: "discriminate", same: false }).correct).toBe(true);
    expect(grade(a, { kind: "discriminate", same: true })).toMatchObject({ correct: false, errorTag: "discriminacion" });
  });

  test("speak: self-check with concrete criteria, tip for what wasn't ticked", () => {
    const a = { ...base, activityType: "LV", kind: "speak" as const, text: "perro", criteria: ["tap", "trill"] as ("tap" | "trill")[] };
    expect(grade(a, { kind: "speak", met: ["tap", "trill"], recorded: false }).correct).toBe(true);
    const g = grade(a, { kind: "speak", met: ["tap"], recorded: true });
    expect(g).toMatchObject({ correct: false, errorTag: "r-rr" });
    expect(g.feedback).toMatch(/Several quick taps/);
    expect(() => grade(a, { kind: "speak", met: ["vowels"], recorded: false })).toThrow();
  });
});
