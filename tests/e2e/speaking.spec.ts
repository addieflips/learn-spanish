// Speaking practice inside lessons (template review fix 3): a say-it step
// keeps the Spanish hidden until the learner has spoken, then shows it as the
// model. Optional private recording, self-check, never counts (M6).
import { readFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import pg from "pg";
import { expect, test, type Page } from "@playwright/test";

const DB_URL = () => readFileSync(path.resolve(import.meta.dirname, ".db-url"), "utf8").trim();

async function learnerAt(lesson: string, activity: string): Promise<string> {
  const id = randomUUID();
  const client = new pg.Client({ connectionString: DB_URL() });
  await client.connect();
  try {
    await client.query(`INSERT INTO learners (id) VALUES ($1)`, [id]);
    await client.query(
      `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, times_completed)
       VALUES ($1, $2, 'en-curso', $3, '1', 0)`,
      [id, lesson, activity],
    );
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

test("say it from memory: the model appears only after speaking, and it never counts", async ({ page }) => {
  await asLearner(page, await learnerAt("U06.L02", "U06.L02.a14"));
  await page.goto("/leccion/u06-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /hotel front desk/ })).toBeVisible();
  await expect(page.getByText(/Say it from memory first/)).toBeVisible();
  await expect(page.getByText(/Me llamo…/)).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Check" })).toBeDisabled();

  await page.getByRole("checkbox", { name: "I said it out loud" }).check();
  await expect(page.getByText(/Me llamo… ¿Cómo se llama\?/).first()).toBeVisible();
  await page.getByRole("checkbox", { name: /melody matched/ }).check();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite").or(page.getByText(/Something to try next time/)).first()).toBeVisible();
  await expect(page.getByText(/doesn't count toward mastery/).first()).toBeVisible();
  const width = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(width).toBeLessThanOrEqual(1);
});

test("read it out loud: the text is on screen from the start", async ({ page }) => {
  await asLearner(page, await learnerAt("U02.L07", "U02.L07.a11"));
  await page.goto("/leccion/u02-l07");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /One tap for \*?r/ }).or(page.getByRole("heading", { name: /One tap for/ })).first()).toBeVisible();
  await expect(page.getByText("pero, perro. Un carro rojo.")).toBeVisible();
  await page.getByRole("checkbox", { name: "I said it out loud" }).check();
  await page.getByRole("checkbox", { name: /single \*?r\*? was one quick tap|single r was one quick tap/ }).check();
  await page.getByRole("checkbox", { name: /longer, stronger/ }).check();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
});
