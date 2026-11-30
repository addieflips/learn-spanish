// Records a person's review of generated clips in the manifest. Only clips
// marked "revisado" are ever served; "rechazado" ones stay hidden until they
// are fixed (pronunciation-fixes.json) and generated again.
//
//   node scripts/review-audio.mjs --by Addie --approve jota,ele,be-e-te-o
//   node scripts/review-audio.mjs --by Addie --reject ge --note "sounds like «gue»"
//   node scripts/review-audio.mjs --list           (drafts waiting for review)
//
// A ref approves both speeds; add :natural or :lenta for one (e.g. ge:lenta).
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const manifestPath = path.resolve(import.meta.dirname, "../src/lib/audio/data/manifest.json");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const args = process.argv.slice(2);
const option = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

if (args.includes("--list")) {
  const drafts = manifest.clips.filter((c) => c.status === "borrador");
  for (const c of drafts) console.log(`${c.ref}:${c.speed}\t${c.text}\t${c.file}`);
  console.log(`${drafts.length} draft clip(s) waiting for review.`);
  process.exit(0);
}

const by = option("by");
if (!by) throw new Error("Say who listened: --by <name>");
const today = new Date().toISOString().slice(0, 10);
const note = option("note");

function apply(spec, status) {
  let changed = 0;
  for (const item of (spec ?? "").split(",").map((s) => s.trim()).filter(Boolean)) {
    const [ref, speed] = item.split(":");
    const clips = manifest.clips.filter((c) => c.ref === ref && (!speed || c.speed === speed));
    if (clips.length === 0) throw new Error(`No clip ${item} in the manifest`);
    for (const c of clips) {
      c.status = status;
      c.review = { by, on: today, ...(note ? { note } : {}) };
      changed++;
    }
  }
  return changed;
}

const approved = apply(option("approve"), "revisado");
const rejected = apply(option("reject"), "rechazado");
writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`${approved} approved, ${rejected} rejected.`);
