// Struggle help in a real browser (Blueprint §4.6): agreement (G04) missed on
// two days, with number (G02) slipping too. The Today plan opens with a short
// refresher on number; the refresher shows the explanation, then the items.
import { readFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import pg from "pg";
import { expect, test, type Page } from "@playwright/test";

const DB_URL = () => readFileSync(path.resolve(import.meta.dirname, ".db-url"), "utf8").trim();

async function seedStruggle(): Promise<string> {
  const id = randomUUID();
  const client = new pg.Client({ connectionString: DB_URL() });
  await client.connect();
  try {
    await client.query(`INSERT INTO learners (id) VALUES ($1)`, [id]);
    for (const lesson of ["U08.L02", "U08.L03", "U08.L06", "U09.L02"]) {
      await client.query(
        `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
         VALUES ($1, $2, 'terminada', NULL, '1', now() - interval '10 days', 1)`,
        [id, lesson],
      );
    }
    const misses: [string, string, number][] = [
      ["G04", "U09.L02.a06", 3],
      ["G04", "U09.L02.a07", 3],
      ["G04", "U09.L02.a08", 2],
      ["G02", "U08.L06.a04", 2],
    ];
    for (const [concept, activity, days] of misses) {
      await client.query(
        `INSERT INTO evidence_events (learner_id, concept_id, concept_kind, direction, activity_type, result, activity_id, local_day, created_at)
         VALUES ($1, $2, 'gramatica', 'productiva', 'TS', 'incorrecto', $3, (now() - make_interval(days => $4))::date, now() - make_interval(days => $4))`,
        [id, concept, activity, days],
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

test("a concept that keeps slipping: Today offers a short refresher on what it builds on", async ({ page }) => {
  await asLearner(page, await seedStruggle());
  await page.goto("/");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Una ayuda" })).toBeVisible();
  await expect(page.getByText(/has slipped a few times/)).toBeVisible();
  await expect(page.getByText("number", { exact: true }).first()).toBeVisible();
  await expectNoSideScroll(page);

  await page.getByRole("link", { name: /Start the refresher/ }).click();
  await expect(page.getByRole("heading", { name: "Una ayuda", level: 1 })).toBeVisible();
  await expect(page.getByText("To remember")).toBeVisible();
  await expectNoSideScroll(page);
  await page.getByRole("button", { name: /Now try it/ }).click();
  await expect(page.getByText(/^1 of \d$/)).toBeVisible();
  await expect(page.getByText("A short refresher").first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("nothing slipping: the refresher page says so kindly", async ({ page }) => {
  const id = randomUUID();
  const client = new pg.Client({ connectionString: DB_URL() });
  await client.connect();
  await client.query(`INSERT INTO learners (id) VALUES ($1)`, [id]);
  await client.end();
  await asLearner(page, id);
  await page.goto("/repaso?ayuda=true");
  await expect(page.getByRole("heading", { name: "Nothing needs extra help right now" })).toBeVisible();
});
