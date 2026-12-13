// Run after `npm run build`. Fails if the browser bundle grows back into
// "the whole curriculum on every page": any single script over the limit, or
// card content found in the files sent to the browser.
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const assets = path.join(root, "dist/client/assets");
const MAX_SCRIPT_BYTES = 450 * 1024;

const ids = JSON.parse(readFileSync(path.join(root, "tests/fixtures/card-ids.json"), "utf8"));
// A spread of card ids from across the curriculum.
const probes = ids.filter((_, i) => i % 97 === 0);

// Lesson content (with its answers) must stay on the server too: each unit
// file exports a key string that would show up if it were bundled.
// The audio manifest and recording script pair files with transcripts, so
// they stay on the server as well.
const lessonProbes = ["sobremesa-lesson-content-u01", "Pregunte por el señor Ramón", "sobremesa-audio-manifest", "sobremesa-audio-guion", "sobremesa-lesson-content-u02", "sobremesa-lesson-content-u03", "sobremesa-lesson-content-u04", "sobremesa-lesson-content-u05", "sobremesa-lesson-content-u06", "sobremesa-lesson-content-u07", "sobremesa-lesson-content-u08", "sobremesa-lesson-content-u09", "sobremesa-lesson-content-u10", "sobremesa-lesson-content-u11", "sobremesa-lesson-content-u12", "sobremesa-lesson-content-u13", "sobremesa-lesson-content-u14", "sobremesa-lesson-content-u15", "sobremesa-lesson-content-u16", "sobremesa-lesson-content-u17", "sobremesa-lesson-content-u18", "sobremesa-lesson-content-u19", "sobremesa-lesson-content-u20", "sobremesa-lesson-content-u21", "sobremesa-lesson-content-u22", "sobremesa-lesson-content-u23", "sobremesa-lesson-content-u24", "sobremesa-lesson-content-u25", "sobremesa-lesson-content-u26", "sobremesa-lesson-content-u27", "sobremesa-lesson-content-u28", "sobremesa-lesson-content-u29", "sobremesa-lesson-content-u30", "sobremesa-lesson-content-u31", "sobremesa-lesson-content-u32", "sobremesa-lesson-content-u33", "sobremesa-lesson-content-u34", "sobremesa-lesson-content-u35", "sobremesa-lesson-content-u36", "sobremesa-lesson-content-u37", "sobremesa-lesson-content-u38", "sobremesa-lesson-content-u39", "sobremesa-lesson-content-u40", "sobremesa-lesson-content-u41", "sobremesa-lesson-content-u42", "sobremesa-lesson-content-u43", "sobremesa-lesson-content-u44", "sobremesa-lesson-content-u45", "sobremesa-lesson-content-u46", "sobremesa-lesson-content-u47", "sobremesa-lesson-content-u48", "sobremesa-lesson-content-u49", "sobremesa-lesson-content-u50", "sobremesa-lesson-content-u51", "sobremesa-lesson-content-u52", "sobremesa-lesson-content-u53", "sobremesa-lesson-content-u54", "sobremesa-lesson-content-u55", "sobremesa-lesson-content-u56", "sobremesa-lesson-content-u57", "sobremesa-lesson-content-u58", "sobremesa-lesson-content-u59", "sobremesa-lesson-content-u60", "sobremesa-lesson-content-u61", "sobremesa-lesson-content-u62", "sobremesa-lesson-content-u63", "sobremesa-lesson-content-u64", "sobremesa-lesson-content-u65", "sobremesa-lesson-content-u66", "sobremesa-lesson-content-u67", "sobremesa-lesson-content-u68", "sobremesa-lesson-content-u69", "sobremesa-lesson-content-u70", "sobremesa-lesson-content-u71", "sobremesa-lesson-content-u72", "sobremesa-lesson-content-u73", "sobremesa-lesson-content-u74", "sobremesa-lesson-content-u75", "sobremesa-lesson-content-u76", "sobremesa-lesson-content-u77", "sobremesa-lesson-content-u78", "sobremesa-lesson-content-u79", "sobremesa-lesson-content-u80", "sobremesa-lesson-content-u81", "sobremesa-lesson-content-u82", "sobremesa-lesson-content-u83", "sobremesa-lesson-content-u84", "sobremesa-lesson-content-u85", "sobremesa-lesson-content-u86", "sobremesa-lesson-content-u87", "sobremesa-lesson-content-u88", "sobremesa-lesson-content-u89", "sobremesa-placement-content-pa", "sobremesa-taller-content"];

let failed = false;
let total = 0;
for (const file of readdirSync(assets)) {
  if (!file.endsWith(".js")) continue;
  const full = path.join(assets, file);
  const size = statSync(full).size;
  total += size;
  if (size > MAX_SCRIPT_BYTES) {
    console.error(`✗ ${file} is ${(size / 1024).toFixed(0)} KB (limit ${MAX_SCRIPT_BYTES / 1024} KB)`);
    failed = true;
  }
  const text = readFileSync(full, "utf8");
  // Minifiers may quote strings with ", ' or `.
  const leaked = probes.filter((id) => ['"', "'", "`"].some((q) => text.includes(`${q}${id}${q}`)));
  const lessonLeak = lessonProbes.find((probe) => text.includes(probe));
  if (lessonLeak) {
    console.error(`✗ ${file} contains lesson content ("${lessonLeak}")`);
    failed = true;
  }
  if (leaked.length > 0) {
    console.error(`✗ ${file} contains card content (e.g. ${leaked.slice(0, 3).join(", ")})`);
    failed = true;
  }
}
console.log(`Browser scripts: ${(total / 1024).toFixed(0)} KB in total.`);
if (failed) process.exit(1);
console.log("✓ No card or lesson content in the browser bundle and every script is under the limit.");
