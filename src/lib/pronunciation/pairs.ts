// Minimal pairs and homophones in general Mexican Spanish
// (docs/SOBREMESA_CURRICULO_DE_PRONUNCIACION.md §5; estándar §7).
//
// A discrimination item ("same or different?", "which did you hear?") may
// only use a pair listed in MINIMAL_PAIRS: the two words sound different in
// the reference variety. HOMOPHONES sound the same in Mexico and are used
// only for spelling in context, never as a sound contrast (casa/caza).

export type Contrast = "vocal" | "r-rr" | "r-l" | "n-ñ" | "p-b" | "t-d" | "k-g" | "tonica" | "diptongo-hiato";

export const MINIMAL_PAIRS: Record<Contrast, readonly (readonly string[])[]> = {
  vocal: [["mesa", "misa", "masa"], ["peso", "piso", "paso", "puso"], ["mudo", "modo"], ["lima", "loma"]],
  "r-rr": [["pero", "perro"], ["caro", "carro"], ["coro", "corro"], ["para", "parra"], ["cero", "cerro"]],
  "r-l": [["pelo", "pero"], ["pala", "para"]],
  "n-ñ": [["ano", "año"], ["pena", "peña"], ["mono", "moño"], ["cana", "caña"]],
  "p-b": [["peso", "beso"], ["paso", "vaso"], ["pala", "bala"]],
  "t-d": [["tos", "dos"], ["tía", "día"], ["toma", "doma"]],
  "k-g": [["coma", "goma"], ["col", "gol"], ["cama", "gama"]],
  tonica: [["papa", "papá"], ["sábana", "sabana"], ["término", "termino", "terminó"], ["esta", "está"], ["ánimo", "animo", "animó"]],
  "diptongo-hiato": [["Mario", "mareo"], ["seis", "país"]],
};

/** Sets of words that sound the same in general Mexican Spanish (seseo, yeísmo, b = v, silent h). */
export const HOMOPHONES: readonly (readonly string[])[] = [
  ["casa", "caza"],
  ["cocer", "coser"],
  ["ciervo", "siervo"],
  ["vello", "bello"],
  ["tubo", "tuvo"],
  ["botar", "votar"],
  ["hola", "ola"],
  ["hay", "ay"],
  ["haya", "halla", "aya"],
  ["rayar", "rallar"],
  ["as", "has", "haz"],
  ["asar", "azar"],
  ["ves", "vez"],
  ["abría", "habría"],
];

const norm = (w: string) => w.normalize("NFC").toLocaleLowerCase("es");

/** The contrast two words illustrate, or null if they're not a listed minimal pair. */
export function minimalPairContrast(a: string, b: string): Contrast | null {
  const [x, y] = [norm(a), norm(b)];
  if (x === y) return null;
  for (const [contrast, sets] of Object.entries(MINIMAL_PAIRS) as [Contrast, readonly (readonly string[])[]][]) {
    for (const set of sets) {
      const s = set.map(norm);
      if (s.includes(x) && s.includes(y)) return contrast;
    }
  }
  return null;
}

/** True when the two words sound the same in general Mexican Spanish. */
export function areHomophones(a: string, b: string): boolean {
  const [x, y] = [norm(a), norm(b)];
  return x !== y && HOMOPHONES.some((set) => set.map(norm).includes(x) && set.map(norm).includes(y));
}
