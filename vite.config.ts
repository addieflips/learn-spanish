import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import netlify from "@netlify/vite-plugin-tanstack-start";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Browser tests (tests/e2e) start their own throwaway database and pass its
// address in NETLIFY_DB_URL, so the dev server must not start the local one.
const useExternalDatabase = process.env.SOBREMESA_E2E === "1";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    netlify(useExternalDatabase ? { dev: { database: { enabled: false } } } : undefined),
    viteReact(),
  ],
});
