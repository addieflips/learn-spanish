// Versioning of the vocabulary content (Tarjeta 06 §13, data/changelog.ts).
//
// tests/fixtures/meaning-fingerprints.json records, for every sense, the
// version and a short fingerprint of its meaning, pronunciation and examples
// as last recorded. A change to any of them must come with a change-log entry
// that raises the sense's version and names the fields. Then
// `npm run vocab:fingerprints` records the new state (it refuses while a
// change has no entry). New senses are added to the fixture the same way.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, test } from "vitest";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import type { VocabularyChange, VocabularyMeaning } from "~/lib/vocabulary/types";

const FIXTURE = path.resolve(import.meta.dirname, "../fixtures/meaning-fingerprints.json");
const cat = vocabularyCatalogue();
const FIELDS = ["sentido", "pronunciacion", "ejemplos"] as const;
type Field = (typeof FIELDS)[number];

const h = (text: string) => createHash("sha1").update(text).digest("hex").slice(0, 6);
const examplesOf = new Map<string, string[]>();
for (const ex of cat.examples) examplesOf.set(ex.meaningId, [...(examplesOf.get(ex.meaningId) ?? []), `${ex.es}|${ex.en}`]);

function fingerprint(m: VocabularyMeaning): Record<Field, string> {
  return {
    sentido: h([m.es, m.en, m.pos, m.definitionEs ?? ""].join("|")),
    pronunciacion: h(m.pronunciation.guide),
    ejemplos: h((examplesOf.get(m.id) ?? []).join("\n")),
  };
}

const encode = (m: VocabularyMeaning) => {
  const f = fingerprint(m);
  return `${m.version}.${f.sentido}.${f.pronunciacion}.${f.ejemplos}`;
};

function decode(value: string): { version: number } & Record<Field, string> {
  const [v, sentido, pronunciacion, ejemplos] = value.split(".");
  return { version: Number(v), sentido, pronunciacion, ejemplos };
}

const latest = new Map<string, VocabularyChange>();
for (const ch of cat.changes) latest.set(ch.meaningId, ch);

/** Senses whose recorded content changed, with what is wrong about each. */
function problems(recorded: Record<string, string>): string[] {
  const out: string[] = [];
  for (const m of cat.meanings) {
    const before = recorded[m.id];
    if (!before) {
      out.push(`${m.id}: new sense, not recorded yet`);
      continue;
    }
    const old = decode(before);
    const now = fingerprint(m);
    const changed = FIELDS.filter((f) => old[f] !== now[f]);
    if (!changed.length) continue;
    const entry = latest.get(m.id);
    if (m.version <= old.version || !entry) out.push(`${m.id}: ${changed.join(", ")} changed with no change-log entry`);
    else {
      const missing = changed.filter((f) => !entry.fields.includes(f));
      if (missing.length) out.push(`${m.id}: the change-log entry doesn't name ${missing.join(", ")}`);
    }
  }
  return out;
}

describe("vocabulary versions (Tarjeta 06 §13)", () => {
  const recorded: Record<string, string> = JSON.parse(readFileSync(FIXTURE, "utf8"));

  if (process.env.VOCAB_FINGERPRINTS === "1") {
    test("record the current fingerprints", () => {
      const blocking = problems(recorded).filter((p) => !p.endsWith("not recorded yet"));
      expect(blocking, "add change-log entries first").toEqual([]);
      const next: Record<string, string> = {};
      for (const m of [...cat.meanings].sort((a, b) => a.id.localeCompare(b.id))) next[m.id] = encode(m);
      writeFileSync(FIXTURE, `${JSON.stringify(next, null, 0).replace(/","/g, '",\n"')}\n`);
    });
    return;
  }

  test("every change to a meaning, pronunciation or examples is in the change log", () => {
    expect(problems(recorded)).toEqual([]);
  });

  test("no recorded sense disappears (retire with «archivado», never delete)", () => {
    const missing = Object.keys(recorded).filter((id) => !cat.meaningsById.has(id));
    expect(missing).toEqual([]);
  });

  test("a sense's version is 1 + its change-log entries", () => {
    const counts = new Map<string, number>();
    for (const ch of cat.changes) counts.set(ch.meaningId, (counts.get(ch.meaningId) ?? 0) + 1);
    for (const m of cat.meanings) expect(m.version, m.id).toBe(1 + (counts.get(m.id) ?? 0));
  });

  test("a change is caught", () => {
    const m = cat.meanings[0];
    const fake = { ...recorded, [m.id]: `${m.version}.000000.${fingerprint(m).pronunciacion}.${fingerprint(m).ejemplos}` };
    expect(problems(fake)).toEqual([`${m.id}: sentido changed with no change-log entry`]);
  });
});
