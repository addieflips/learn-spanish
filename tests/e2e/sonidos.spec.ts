// Explore → Sonidos in a real browser (Tarjeta 07 phase 6): closed until a
// lesson teaches a pattern, then one recommended practice; splitting a word
// by tapping, the speaking self-check (practice only), leaving at any time.
import { readFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import pg from "pg";
import { expect, test, type Page } from "@playwright/test";

const DB_URL = () => readFileSync(path.resolve(import.meta.dirname, ".db-url"), "utf8").trim();

async function seedLearner(lessons: string[]): Promise<string> {
  const id = randomUUID();
  const client = new pg.Client({ connectionString: DB_URL() });
  await client.connect();
  try {
    await client.query(`INSERT INTO learners (id) VALUES ($1)`, [id]);
    for (const lesson of lessons) {
      await client.query(
        `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
         VALUES ($1, $2, 'terminada', NULL, '1', now() - interval '1 day', 1)`,
        [id, lesson],
      );
    }
  } finally {
    await client.end();
  }
  return id;
}

async function asLearner(page: Page, id: string) {
  const url = new URL(test.info().project.use.baseURL!);
  await page.context().addCookies([{ name: "sobremesa_learner", value: id, domain: url.hostname, path: "/" }]);
}

async function hydrated(page: Page) {
  await page.waitForFunction(() => {
    const root = document.querySelector("main");
    return Boolean(root && Object.keys(root).some((k) => k.startsWith("__react")));
  });
}

async function expectNoSideScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
}

test("a new learner finds Sonidos in Explore, closed until the lessons open it", async ({ page }) => {
  await page.goto("/sonidos");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Sonidos", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Sound practice opens with your lessons" })).toBeVisible();
  await expect(page.getByText("Opens after the lesson").first()).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Explore" }).getByRole("link", { name: "Sonidos" })).toHaveAttribute("aria-current", "page");
  await expectNoSideScroll(page);
});

test("split a word into syllables by tapping, in the recommended practice", async ({ page }) => {
  await asLearner(page, await seedLearner(["U04.L02"]));
  await page.goto("/sonidos");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Splitting words into syllables" }).first()).toBeVisible();
  await page.getByRole("link", { name: /Start practising/ }).click();
  await hydrated(page);
  await expect(page.getByText(/Every syllable has a vowel/)).toBeVisible();
  await page.getByRole("button", { name: /^Start:/ }).click();
  await expect(page.locator("#activity-heading")).toHaveText("Split the word into syllables.");
  // chocolate → cho-co-la-te
  await page.getByRole("button", { name: "Cut between o and c" }).click();
  await page.getByRole("button", { name: "Cut between o and l" }).click();
  await page.getByRole("button", { name: "Cut between a and t" }).click();
  await expect(page.getByText("cho · co · la · te")).toBeVisible();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expect(page.getByText(/Saved as evidence/)).toBeVisible();
  await expectNoSideScroll(page);
  await page.getByRole("button", { name: /Continue/ }).click();
  // A wrong split gets a reason (calle: ll never splits).
  await expect(page.locator("#activity-heading")).toHaveText("Split the word into syllables.");
  await page.getByRole("button", { name: "Cut between l and l" }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/is one sound: it never splits/)).toBeVisible();
  await page.getByRole("link", { name: /Leave/ }).click();
  await expect(page.getByRole("heading", { name: "Sonidos", level: 1 })).toBeVisible();
});

test("speaking is an optional, private self-check that never counts", async ({ page }) => {
  await asLearner(page, await seedLearner(["U05.L08"]));
  await page.goto("/sonidos/practica/entonacion");
  await hydrated(page);
  await page.getByRole("button", { name: /^Start:/ }).click();
  // Two melody questions, then a written question, then speaking.
  for (let i = 0; i < 2; i++) {
    await page.locator("fieldset label").first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText(/¡Muy bien!|Not quite/)).toBeVisible();
    await page.getByRole("button", { name: /Continue/ }).click();
  }
  await page.getByRole("textbox", { name: "Your answer" }).fill("¿Hay agua?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await page.getByRole("button", { name: /Continue/ }).click();

  await expect(page.locator("#activity-heading")).toContainText("Read it out loud");
  await expect(page.getByText(/stays on this device|isn't available in this browser/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Check" })).toBeDisabled();
  await page.getByRole("checkbox", { name: "I said it out loud" }).check();
  await page.getByRole("checkbox", { name: /The melody matched/ }).check();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expect(page.getByText(/Practice · helps you learn, doesn't count toward mastery/)).toBeVisible();
  await expectNoSideScroll(page);
  await page.getByRole("button", { name: /Finish/ }).click();
  await expect(page.getByRole("heading", { name: "Bien hecho." })).toBeVisible();
});
