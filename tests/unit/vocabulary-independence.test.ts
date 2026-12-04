// Tarjeta 06 §16 G: the vocabulary infrastructure is independent of the
// screens that present it. Its data, logic and server code must never reach a
// page, a component or React, directly or through another module, so the same
// words can appear in lessons, themes, reading, listening, the Journal or the
// tutor, and the look of any screen (decks included) can change freely.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { describe, expect, test } from "vitest";

const ROOT = resolve(__dirname, "../..");
const SRC = join(ROOT, "src");

/** The vocabulary infrastructure: data, logic and the server code that stores learning. */
const INFRASTRUCTURE = [
  ...listTs(join(SRC, "lib/vocabulary")),
  ...["evidence", "saved-words", "saved-words-store", "themes", "practice"].map((name) => join(SRC, `server/${name}.server.ts`)),
];

/** Packages and folders that belong to the interface. */
const UI_PACKAGES = /^(react|react-dom|@tanstack\/react-router|@tanstack\/react-start)(\/|$)/;
/** The framework's server side (request headers, cookies, status): HTTP, not interface. */
const SERVER_RUNTIME = /^@tanstack\/react-start\/server$/;
const UI_FOLDERS = [join(SRC, "components"), join(SRC, "routes")];

function listTs(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return listTs(path);
    return /\.tsx?$/.test(name) ? [path] : [];
  });
}

/** Module specifiers a file imports or re-exports (type-only imports count too: they couple the code). */
function importsOf(file: string): string[] {
  const text = readFileSync(file, "utf8");
  return [...text.matchAll(/(?:import|export)\s[^'"]*?from\s+["']([^"']+)["']|import\(\s*["']([^"']+)["']\s*\)/g)].map((m) => m[1] ?? m[2]);
}

/** Resolve "~/…" and relative specifiers to a file in src; packages return undefined. */
function resolveLocal(from: string, spec: string): string | undefined {
  const base = spec.startsWith("~/") ? join(SRC, spec.slice(2)) : spec.startsWith(".") ? resolve(dirname(from), spec) : undefined;
  if (!base) return undefined;
  for (const candidate of [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts"), join(base, "index.tsx")]) {
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return undefined;
}

/** Every interface dependency reachable from `roots`, as "file → what it imports". */
function uiReach(roots: string[]): string[] {
  const seen = new Set<string>();
  const problems: string[] = [];
  const stack = [...roots];
  while (stack.length) {
    const file = stack.pop()!;
    if (seen.has(file)) continue;
    seen.add(file);
    for (const spec of importsOf(file)) {
      const where = relative(ROOT, file);
      if (UI_PACKAGES.test(spec) && !SERVER_RUNTIME.test(spec)) {
        problems.push(`${where} → ${spec}`);
        continue;
      }
      const target = resolveLocal(file, spec);
      if (!target) continue;
      if (UI_FOLDERS.some((folder) => target.startsWith(folder)) || target.endsWith(".tsx")) {
        problems.push(`${where} → ${relative(ROOT, target)}`);
        continue;
      }
      stack.push(target);
    }
  }
  return problems;
}

describe("vocabulary infrastructure is independent of the interface (§16 G)", () => {
  test("the files it checks exist", () => {
    expect(INFRASTRUCTURE.filter((file) => !existsSync(file))).toEqual([]);
    expect(INFRASTRUCTURE.length).toBeGreaterThan(20);
  });

  test("no vocabulary module reaches a page, a component or React, even indirectly", () => {
    expect(uiReach(INFRASTRUCTURE)).toEqual([]);
  });

  test("the check would notice a screen import", () => {
    // A route file always imports the router: if this stopped being found, the check would be blind.
    const route = listTs(join(SRC, "routes"))[0];
    expect(uiReach([route]).length).toBeGreaterThan(0);
  });
});
