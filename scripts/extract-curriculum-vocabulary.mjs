// Reads the vocabulary field of every lesson in the Pre-A1 and A1 curriculum
// (docs/SOBREMESA_CURRICULO_MAESTRO_A1.md, Tarjeta 05) and writes the terms
// each lesson introduces or recycles to
// src/lib/vocabulary/data/curriculum-terms.json.
//
// The vocabulary catalogue (src/lib/vocabulary/catalog.ts) turns these terms
// into course links by matching them to existing senses. Run this script
// again whenever the curriculum document changes:
//
//   node scripts/extract-curriculum-vocabulary.mjs
//
// How a lesson's vocabulary field is read:
//   - "N …" introduces a term, "R …" recycles one from an earlier lesson;
//   - "productivo" / "receptivo" / "exposición" after that label set the depth
//     (exposure counts as receptive);
//   - terms are the *italic* words; comma lists inside one italic span are
//     split, and so are "a / b" pairs;
//   - a bold heading counts as an "N" label (Unit 15 uses them);
//   - pronunciation notes and "Nota" remarks are skipped.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE = path.join(ROOT, "docs/SOBREMESA_CURRICULO_MAESTRO_A1.md");
const OUT = path.join(ROOT, "src/lib/vocabulary/data/curriculum-terms.json");

const text = readFileSync(SOURCE, "utf8");
const lessons = text.split(/^##### /m).slice(1);

/** Last match of `re` in `s` before index `end`, or -1. */
function lastIndex(s, re, end) {
  let found = -1;
  const g = new RegExp(re.source, "g");
  let m;
  while ((m = g.exec(s)) && m.index < end) found = m.index;
  return found;
}

// A label starts the field, a sentence, a clause or a sub-bullet; an "R" inside
// parentheses (e.g. "(R, U08.L05)") is a cross-reference, not a label.
const LABEL_N = /(?:^|[.;:]\s+|\n\s*-\s+|^\s*)N\s*[,(:]/;
const LABEL_R = /(?:^|[.;:]\s+|\n\s*-\s+|^\s*)R\s*[,(:]/;
const PRODUCTIVE = /productiv/;
const RECEPTIVE = /receptiv|exposici[oó]n/;
const SKIP = /Pronunciaci[oó]n|Nota\b|Instrucciones|Metalenguaje/;

const terms = [];
for (const lesson of lessons) {
  const id = lesson.slice(0, 7);
  if (!/^U\d\d\.L\d\d$/.test(id)) continue;
  const start = lesson.indexOf("- **Vocabulario:**");
  if (start < 0) continue;
  // The field ends at the next top-level "- **Field:**".
  const rest = lesson.slice(start + 18);
  const next = rest.search(/\n- \*\*/);
  // Bold headings ("**Uso general en México** (… productivas)") introduce
  // terms like an "N" label; turn them into one so they are not read as terms.
  const block = (next < 0 ? rest : rest.slice(0, next)).replace(/\*\*([^*\n]+)\*\*/g, "N: $1");

  for (const m of block.matchAll(/\*([^*\n]+)\*/g)) {
    const at = m.index;
    const n = lastIndex(block, LABEL_N, at);
    const r = lastIndex(block, LABEL_R, at);
    if (n < 0 && r < 0) continue;
    const labelAt = Math.max(n, r);
    const skipAt = lastIndex(block, SKIP, at);
    if (skipAt > labelAt) continue;
    const role = r > n ? "recicla" : "introduce";
    // Depth: the nearest depth word between the label and the term, else the
    // nearest one before it in the same line.
    const between = block.slice(labelAt, at);
    const p = lastIndex(between, PRODUCTIVE, between.length);
    const q = lastIndex(between, RECEPTIVE, between.length);
    let depth = p > q ? "productivo" : q > p ? "receptivo" : null;
    if (!depth) depth = role === "recicla" ? "receptivo" : "receptivo";
    // "el/la estudiante" is one term with both articles.
    const span = m[1].replace(/\b(el|la|los|las)\/(el|la|los|las)\s+/g, "");
    for (const raw of span.split(/,\s*/)) {
      for (const part of raw.split(/\s+\/\s+|(?<=\p{L})\/(?=\p{L})/u)) {
        const term = part.trim();
        if (!term || term.length > 40) continue;
        terms.push({ lesson: id, term, role, depth });
      }
    }
  }
}

mkdirSync(path.dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(terms, null, 1) + "\n");
console.log(`${terms.length} terms from ${new Set(terms.map((t) => t.lesson)).size} lessons → ${path.relative(ROOT, OUT)}`);
