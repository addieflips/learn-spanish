// Decision R28: fonts are served from the site itself, so drawing a page never
// sends a learner's IP address to Google Fonts.
import { readFileSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { CONTENT_SECURITY_POLICY } from "~/lib/security-headers";

describe("self-hosted fonts (R28)", () => {
  test("no page links to Google Fonts", () => {
    const root = readFileSync("src/routes/__root.tsx", "utf8");
    expect(root).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  });

  test("the stylesheet loads the three families from the site", () => {
    const css = readFileSync("src/styles.css", "utf8");
    for (const family of ["fraunces", "instrument-sans", "spline-sans-mono"]) {
      expect(css).toContain(`@import "@fontsource-variable/${family}/`);
    }
  });

  test("the security policy allows fonts and styles from the site only", () => {
    expect(CONTENT_SECURITY_POLICY).toContain("font-src 'self';");
    expect(CONTENT_SECURITY_POLICY).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  });
});
