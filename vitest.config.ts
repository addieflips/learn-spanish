import path from "node:path";
import { defineConfig } from "vitest/config";

// Unit and database tests. Kept separate from vite.config.ts so tests don't
// start the TanStack Start or Netlify dev plugins.
export default defineConfig({
  resolve: { alias: { "~": path.resolve(import.meta.dirname, "src") } },
  test: {
    include: ["tests/unit/**/*.test.ts", "tests/db/**/*.test.ts"],
    environment: "node",
    setupFiles: ["tests/helpers/setup.ts"],
    // The local test database (PGlite) is one Postgres session shared by
    // every connection, so database test files must not run side by side.
    fileParallelism: false,
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
