import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Browser tests (tests/e2e) start their own throwaway database and pass its
// address in NETLIFY_DB_URL, so the dev server must not start the local one.
// The app has no edge functions, and the edge-functions dev server needs a
// matching Deno install (CI runners have another version, which crashed the
// dev server mid-run), so tests leave it off too.
const useExternalDatabase = process.env.SOBREMESA_E2E === "1";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    netlify(
      useExternalDatabase
        ? { dev: { database: { enabled: false }, edgeFunctions: { enabled: false } } }
        : undefined,
    ),
    viteReact(),
  ],
});
