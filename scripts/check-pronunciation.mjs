#!/usr/bin/env node
// Checks every card's pronunciation guide (the `say` field) for mistakes that
// would teach English sounds instead of Mexican Spanish ones.
//
// Run:  node scripts/check-pronunciation.mjs
// Covers every flashcard (src/lib/decks*.ts) and every lesson guide (the
// `say` of vocabulary items and speaking steps in content/lessons/json).
// Exits with code 1 and lists each problem (file, line, card text, guide)
// when a rule is broken. No dependencies: it reads the content files as text.
//
// The rules, and why each one exists:
//   v       Spanish b and v are the same sound. Write both as "b", never as
//           English v ("fah-BOHR", not "fah-VOR").
//   th      Mexican Spanish has no "th" sound: z, ce and ci sound like s, and
//           d is never English th.
//   z       z, ce and ci are written "s" (seseo).
//   j       English j does not exist in Spanish. Spanish j, ge and gi are
//           written "h" ("HEH-feh", "heh-NEH-roh").
//   zh/sh   Not Mexican Spanish sounds, except in the loanwords and Nahuatl
//           words listed in SH_ALLOWED.
//   digits  A guide must spell numbers out ("TRAYN-tah", not "30").
//   -ción   -ción is one syllable: "SYOHN", never "see-OHN".
//   México  x in México, mexicano and Oaxaca sounds like Spanish j ("h"),
//           never "ks".
//   bare    Every vowel is written ah, eh, ee, oh, oo (or a glide: y, w, ay,
//           oy, ow, eye). A bare "a", "e" or "o" invites an English reading
//           ("per" sounds like "pur").

import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LIB = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "lib");

/** Words whose guide may use "sh": English loanwords and the Nahuatl name. */
const SH_ALLOWED = /(^|\s)(mexicas?|short|caché)([\s.,]|$)/i;

/** Pull every card's Spanish text and guide out of one content file. */
export function readCards(source, file = "") {
  const cards = [];
  const lines = source.split("\n");
  let current = null;
  lines.forEach((line, i) => {
    const id = line.match(/^\s*id: "([^"]+)",/);
    if (id) {
      current = { id: id[1], file };
      return;
    }
    if (!current) return;
    const es = line.match(/^\s*es: (["'])((?:\\.|(?!\1).)*)\1,?$/);
    if (es && current.es === undefined && current.say === undefined) {
      current.es = es[2];
      return;
    }
    const say = line.match(/^\s*say: "([^"]*)",/);
    if (say) {
      cards.push({ ...current, say: say[1], line: i + 1 });
      current = null;
    }
  });
  return cards;
}

/** Return a list of problems for one card (empty when the guide is fine). */
export function checkCard({ es = "", say }) {
  const problems = [];
  const words = say.split(/[\s,/%…]+/).filter(Boolean);

  if (!say.trim()) problems.push("empty guide");
  if (/v/i.test(say)) problems.push('uses English "v"; Spanish b and v are both "b"');
  if (/th/i.test(say)) problems.push('uses "th"; Mexican Spanish has no th sound');
  if (/z/i.test(say)) problems.push('uses "z"; z, ce and ci are written "s"');
  if (/j/i.test(say)) problems.push('uses English "j"; Spanish j, ge and gi are written "h"');
  if (/\d/.test(say)) problems.push("contains digits; spell the number out");
  if (/see-OH(N|-n)/i.test(say)) problems.push('splits -ción into "see-OHN"; it is one syllable, "SYOHN"');
  if (/sh/i.test(say) && !SH_ALLOWED.test(es)) problems.push('uses "sh", which is not a Mexican Spanish sound here');
  if (/\bm[eé]xic(o|an)/i.test(es) && /mehk-s|MEHK-s/.test(say)) problems.push('reads the x in México as "ks"; it sounds like "h"');

  for (const word of words) {
    for (const syllable of word.split("-")) {
      // Drop the multi-letter vowels, then any a, e or o left must be
      // followed by h (ah, eh, oh) or a glide (ay, oy, ow, ehw).
      const s = syllable.toLowerCase().replace(/eye|ee|oo/g, "");
      if (/[aeo](?![hyw])/.test(s)) {
        problems.push(`bare vowel in "${word}"; write ah, eh or oh`);
        break;
      }
    }
  }
  return problems;
}

const LESSONS = join(dirname(fileURLToPath(import.meta.url)), "..", "content", "lessons", "json");

/** Pull every pronunciation guide out of the lesson sources. */
export function readLessonGuides(dir = LESSONS) {
  const guides = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".json"))) {
    const lesson = JSON.parse(readFileSync(join(dir, file), "utf8"));
    lesson.sections.forEach((section, si) =>
      section.steps.forEach((step, i) => {
        const where = `${file} ${section.stage}[${i}]`;
        if (step.type === "vocab") for (const item of step.items) if (item.say) guides.push({ es: item.es, say: item.say, file: where, line: si });
        if (step.type === "speak") guides.push({ es: step.text, say: step.say, file: where, line: si });
      }),
    );
  }
  return guides;
}

export function checkAll(dir = LIB) {
  const files = readdirSync(dir).filter((f) => /^decks.*\.ts$/.test(f));
  const failures = [];
  let total = 0;
  for (const file of files) {
    for (const card of readCards(readFileSync(join(dir, file), "utf8"), file)) {
      total++;
      const problems = checkCard(card);
      if (problems.length) failures.push({ ...card, problems });
    }
  }
  for (const guide of readLessonGuides()) {
    total++;
    const problems = checkCard(guide);
    if (problems.length) failures.push({ ...guide, problems });
  }
  return { total, failures };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { total, failures } = checkAll();
  if (total === 0) {
    console.error("No cards found. Did the content files move?");
    process.exit(1);
  }
  for (const f of failures) {
    console.log(`${f.file}:${f.line}  ${f.es}  →  ${f.say}`);
    for (const p of f.problems) console.log(`    - ${p}`);
  }
  console.log(`\n${total} pronunciation guides checked, ${failures.length} with problems.`);
  process.exit(failures.length ? 1 : 0);
}
