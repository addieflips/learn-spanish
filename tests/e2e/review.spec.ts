// Typed review in a real browser: the warm-up before a lesson and a practice
// round on /repaso. Being "due" needs time to pass, so these tests seed a
// learner who finished two Unit 6 lessons days ago, straight into the test
// database, and give the browser that learner's cookie.
import { readFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import pg from "pg";
import { expect, test, type Page } from "@playwright/test";

const DB_URL = () => readFileSync(path.resolve(import.meta.dirname, ".db-url"), "utf8").trim();

/** Prompt → answer, for the four seeded concepts (Unit 6, lesson 1). */
const ANSWERS: [RegExp, string][] = [
  [/get past someone/, "Con permiso"],
  [/bump into someone/, "Perdón"],
  [/Muchas gracias/, "De nada"],
  [/hands you your change/, "Gracias"],
];
const DUE = ["basico-palabras-de-cortesia-con-permiso", "saludos-perdon", "saludos-de-nada", "saludos-gracias"];

async function seedLearner(): Promise<string> {
  const id = randomUUID();
  const client = new pg.Client({ connectionString: DB_URL() });
  await client.connect();
  try {
    await client.query(`INSERT INTO learners (id) VALUES ($1)`, [id]);
    for (const lesson of ["U06.L01", "U06.L02"]) {
      await client.query(
        `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
         VALUES ($1, $2, 'terminada', NULL, '1', now() - interval '3 days', 1)`,
        [id, lesson],
      );
    }
    for (const concept of DUE) {
      await client.query(
        `INSERT INTO concept_state (learner_id, concept_id, direction, state, stage, review_strength, due_at, last_seen_at, last_activity_type, attempts, correct)
         VALUES ($1, $2, 'productiva', 'en-desarrollo', 5, 1, now() - interval '1 day', now() - interval '3 days', 'TS', 1, 1)`,
        [id, concept],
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

/** Answers the review item on screen; `wrong` types a wrong answer instead. */
async function answer(page: Page, wrong = false) {
  const heading = (await page.locator("#activity-heading").innerText()).trim();
  const found = ANSWERS.find(([re]) => re.test(heading));
  expect(found, `a known review prompt: ${heading}`).toBeTruthy();
  await page.getByRole("textbox", { name: "Your answer" }).fill(wrong ? "Hola" : found![1]);
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(wrong ? "Not quite" : "¡Muy bien!")).toBeVisible();
  if (wrong) await expect(page.getByText(`The answer: ${found![1]}`)).toBeVisible();
  else await expect(page.getByText(/Saved as evidence/)).toBeVisible();
}

test("a new learner's review page says it fills up after the first lessons", async ({ page }) => {
  await page.goto("/repaso");
  await expect(page.getByRole("heading", { name: "Review starts after your first lessons" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Start a lesson/ })).toBeVisible();
  await expectNoSideScroll(page);
});

test("a lesson starts with a short warm-up, and only once in the hour", async ({ page }) => {
  await asLearner(page, await seedLearner());
  await page.goto("/leccion/u06-l03");
  await hydrated(page);
  await expect(page.getByText("Warm-up · 1 of 3")).toBeVisible();
  await expect(page.getByText(/from Unidad 6/)).toBeVisible();
  await expectNoSideScroll(page);
  await answer(page);
  await page.getByRole("button", { name: /^Continue/ }).click();
  await expect(page.getByText("Warm-up · 2 of 3")).toBeVisible();
  await answer(page, true);
  await page.getByRole("button", { name: /^Continue/ }).click();
  await expect(page.getByText("Warm-up · 3 of 3")).toBeVisible();
  await answer(page);
  await page.getByRole("button", { name: /Start the lesson/ }).click();
  // The lesson's own first step, with nothing of the warm-up left.
  await expect(page.getByText(/^Warm-up/)).toHaveCount(0);
  await expect(page.locator("#activity-heading")).toBeFocused();

  // Opening the lesson again within the hour goes straight in.
  await page.reload();
  await hydrated(page);
  await expect(page.locator("#activity-heading")).toBeVisible();
  await expect(page.getByText(/^Warm-up/)).toHaveCount(0);
});

test("the warm-up can be skipped", async ({ page }) => {
  await asLearner(page, await seedLearner());
  await page.goto("/leccion/u06-l03");
  await hydrated(page);
  await expect(page.getByText("Warm-up · 1 of 3")).toBeVisible();
  await page.getByRole("button", { name: "Skip to the lesson" }).click();
  await expect(page.getByText(/^Warm-up/)).toHaveCount(0);
  await expect(page.locator("#activity-heading")).toBeVisible();
});

test("a review round: due items in a new way, a summary, and nothing repeated straight away", async ({ page }) => {
  await asLearner(page, await seedLearner());
  await page.goto("/");
  await page.getByRole("link", { name: /Review what you've learned/ }).click();
  await expect(page).toHaveURL(/\/repaso$/);
  await hydrated(page);
  // Full screen: no tabs.
  await expect(page.getByRole("link", { name: /Leave review/ })).toBeVisible();
  await expect(page.getByRole("navigation")).toHaveCount(0);
  await expect(page.getByText("1 of 4", { exact: true })).toBeVisible();
  await expect(page.getByText(/Due for review · from Unidad 6/)).toBeVisible();
  await expectNoSideScroll(page);
  for (let i = 0; i < 4; i++) {
    await answer(page, i === 1);
    await page.getByRole("button", { name: i === 3 ? /^Finish/ : /^Continue/ }).click();
  }
  await expect(page.getByText("Repaso terminado")).toBeVisible();
  await expect(page.getByText(/You answered 4, 3 right/)).toBeVisible();
  await expectNoSideScroll(page);
  await page.getByRole("button", { name: "Another round" }).click();
  await expect(page.getByRole("heading", { name: "Nothing needs review right now" })).toBeVisible();
});
