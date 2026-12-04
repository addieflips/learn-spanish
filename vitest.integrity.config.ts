import path from "node:path";
import { defineConfig } from "vitest/config";

// `npm run check:integrity`: runs the read-only integrity check against the
// database in NETLIFY_DB_URL (see scripts/integrity.md). Not part of `npm test`.
export default defineConfig({
  resolve: { alias: { "~": path.resolve(import.meta.dirname, "src") } },
  test: {
    include: ["scripts/integrity.check.ts"],
    environment: "node",
    testTimeout: 120_000,
  },
});
