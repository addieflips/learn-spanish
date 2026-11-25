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
  if (leaked.length > 0) {
    console.error(`✗ ${file} contains card content (e.g. ${leaked.slice(0, 3).join(", ")})`);
    failed = true;
  }
}
console.log(`Browser scripts: ${(total / 1024).toFixed(0)} KB in total.`);
if (failed) process.exit(1);
console.log("✓ No card content in the browser bundle and every script is under the limit.");
