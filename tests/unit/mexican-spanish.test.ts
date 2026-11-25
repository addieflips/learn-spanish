// Mexican Spanish first (Blueprint §3.4, roadmap item 8; Tarjeta 02 S7
// acceptance b): no card teaches or uses a Spain-default word or form unless
// the card labels it. A label is a note that names Spain ("En España…").
//
// The list holds words that are everyday in Spain and unusual in Mexico. Words
// that are normal in both (piso "floor", autobús, billetera, folio "case
// number") are not on it. When a real exception comes up, add the card id to
// EXCEPTIONS with the reason, rather than shortening the list.
import { describe, expect, test } from "vitest";
import { ALL_CARDS, type CardWithDeck } from "~/lib/decks";

/** Matches whole words only; JavaScript's \b treats accented letters as gaps. */
const word = (source: string) => new RegExp(`(?<![\\p{L}])(?:${source})(?![\\p{L}])`, "iu");

/** Spain-default word (a regular-expression source) → what Mexico says. */
const SPAIN_DEFAULTS: [RegExp, string][] = (
  [
    // billete is also a banknote, which is normal in Mexico: only the ticket sense is flagged.
    ["billetes? (?:de (?:ida|avión|tren|autobús|camión|metro|entrada)|sencillos?|redondos?)", "boleto"],
    ["ascensor(?:es)?", "elevador"],
    ["coches?", "carro"],
    ["conduc(?:ir|e|es|en|imos|o)(?! (?:la|el|un|una) (?:reunión|junta|programa|sesión|investigación))", "manejar"],
    ["móvil(?:es)?", "celular"],
    ["ordenador(?:es)?", "computadora"],
    ["zumos?", "jugo"],
    ["patatas?", "papa"],
    ["gafas", "lentes"],
    ["nevera|frigorífico", "refri, refrigerador"],
    ["aparca(?:r|miento|mientos)", "estacionar, estacionamiento"],
    ["zapatillas", "tenis"],
    ["bolígrafos?", "pluma"],
    ["rotulador(?:es)?", "plumón"],
    ["fontaner[oa]s?", "plomero"],
    ["grifos?", "llave"],
    ["bombillas?", "foco"],
    ["melocot(?:ón|ones)", "durazno"],
    ["cacahuetes?", "cacahuate"],
    ["mechero", "encendedor"],
    ["guay", "padre, chido"],
    ["enhorabuena", "felicidades"],
    ["(?<=^|[¡¿] ?)(?:vale|venga)(?=[,.!])", "sale, ok, está bien"],
    ["camarer[oa]s?", "mesero"],
    ["enfad(?:ar|arse|ado|ada|ados|adas|o|a|é|ó)", "enojar(se), enojado"],
    ["constipad[oa]s?", "resfriado, gripa"],
    ["chaquetas?", "chamarra (en México «chaqueta» tiene doble sentido)"],
    ["judías", "frijoles, ejotes"],
    ["¿diga\\?", "¿bueno? (al teléfono)"],
    ["vosotr[oa]s|vuestr[oa]s?", "ustedes, su"],
    ["habéis|sois|tenéis|queréis|podéis|estáis|vais|hacéis|sabéis|decís|venís|os", "forma de ustedes"],
    ["cog(?:er|e|es|ió|emos|en|iendo)|coj[oa]", "agarrar, tomar"],
    ["euros?|€", "pesos"],
  ] as const
).map(([source, mexico]) => [word(source), mexico]);

/** Decks or cards where a Spain form is the point of the card. */
const CONTRAST_DECKS = new Set(["local-ojo-espana-y-doble-sentido"]);
const EXCEPTIONS: Record<string, string> = {};

/** A note labels the word when it names Spain or gives the Mexican word. */
const labelled = (note: string | undefined, mexico: string) =>
  !!note && (/España|Spain|españ/i.test(note) || mexico.split(/, | \(/).some((w) => note.includes(w.replace(/\)$/, ""))));

/** Every unlabelled Spain-default use in these cards, as readable messages. */
function spainProblems(cards: CardWithDeck[]): string[] {
  const problems: string[] = [];
  for (const card of cards) {
    if (CONTRAST_DECKS.has(card.deckSlug) || EXCEPTIONS[card.id]) continue;
    // A ticket card whose headword is billete teaches the Spain word.
    if (/\bticket/i.test(card.en) && /billete/i.test(card.es) && !labelled(card.note, "boleto")) {
      problems.push(`${card.id} (es) «${card.es}» → en México: boleto`);
    }
    for (const [field, text] of [
      ["es", card.es],
      ["example", card.example.es],
    ] as const) {
      for (const [pattern, mexico] of SPAIN_DEFAULTS) {
        const hit = text.match(pattern);
        if (hit && !labelled(card.note, mexico)) problems.push(`${card.id} (${field}) «${hit[0]}» → en México: ${mexico}`);
      }
    }
  }
  return problems;
}

describe("Mexican Spanish first", () => {
  test("no card uses a Spain-default word without labelling it", () => {
    expect(spainProblems(ALL_CARDS)).toEqual([]);
  });

  test("the check finds what it should and leaves Mexican uses alone", () => {
    const card = (es: string, example: string, extra: Partial<CardWithDeck> = {}): CardWithDeck => ({
      id: "prueba",
      es,
      en: "test",
      say: "",
      kind: "noun",
      example: { es: example, en: "" },
      deckSlug: "prueba",
      ...extra,
    });
    const flagged = (c: CardWithDeck) => spainProblems([c]).length > 0;
    expect(flagged(card("coche", "Mi coche es rojo."))).toBe(true);
    expect(flagged(card("ustedes", "¿Vosotros venís?"))).toBe(true);
    expect(flagged(card("billete", "Un billete, por favor.", { en: "ticket" }))).toBe(true);
    expect(flagged(card("¡Vale!", "Vale, nos vemos."))).toBe(true);
    // Mexican or pan-Hispanic uses
    expect(flagged(card("carro", "Mi carro es rojo."))).toBe(false);
    expect(flagged(card("billete", "Solo traigo un billete de quinientos.", { en: "bill" }))).toBe(false);
    expect(flagged(card("ríos", "Los ríos de México."))).toBe(false);
    expect(flagged(card("valer", "No vale la pena."))).toBe(false);
    expect(flagged(card("venir", "No hay mal que por bien no venga."))).toBe(false);
    // Labelled
    expect(flagged(card("coche", "Mi coche es rojo.", { note: "Spain says coche; Mexico says carro." }))).toBe(false);
    expect(flagged(card("coche", "Mi coche es rojo.", { deckSlug: "local-ojo-espana-y-doble-sentido" }))).toBe(false);
  });

  test("every exception names a card that exists", () => {
    const ids = new Set(ALL_CARDS.map((c) => c.id));
    expect(Object.keys(EXCEPTIONS).filter((id) => !ids.has(id))).toEqual([]);
  });
});
