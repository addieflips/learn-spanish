// Starts the app for the browser tests: a throwaway in-memory Postgres with
// every migration applied, then the normal dev server pointed at it.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";
import path from "node:path";
import { NetlifyDB } from "@netlify/database-dev";

const root = path.resolve(import.meta.dirname, "../..");
const port = process.env.E2E_PORT ?? "3100";

const db = new NetlifyDB({ logger: () => {} });
const url = await db.start();
await db.applyMigrations(path.join(root, "netlify/database/migrations"));
// Tests that need saved progress from days ago (review, warm-up) seed it here.
writeFileSync(path.join(root, "tests/e2e/.db-url"), url);

const server = spawn("npx", ["vite", "dev", "--port", port, "--strictPort"], {
  cwd: root,
  stdio: "inherit",
  env: {
    ...process.env,
    SOBREMESA_E2E: "1",
    NETLIFY_DB_URL: url,
    NETLIFY_DB_DRIVER: "server",
    // Fake reviewed audio for a few Unit 1 clips; the tests serve the files.
    SOBREMESA_AUDIO_MANIFEST: path.join(root, "tests/fixtures/audio/manifest.json"),
  },
});

async function shutdown() {
  server.kill("SIGTERM");
  await db.stop();
  process.exit(0);
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
server.on("exit", async (code) => {
  await db.stop();
  process.exit(code ?? 0);
});
