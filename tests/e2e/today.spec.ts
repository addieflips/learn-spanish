// The "Today" plan on Inicio in a real browser: one button that leads through
// the day's review, the next lesson and a short task that uses it, ticking
// off as it goes. Learners are seeded straight into the test database.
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

async function withDb<T>(work: (client: pg.Client) => Promise<T>): Promise<T> {
  const client = new pg.Client({ connectionString: DB_URL() });
  await client.connect();
  try {
    return await work(client);
  } finally {
    await client.end();
  }
}

/** Finished two Unit 6 lessons three days ago; four things are due now. */
async function seedWithReview(): Promise<string> {
  const id = randomUUID();
  await withDb(async (client) => {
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
  });
  return id;
}

/** Finished the first lesson just now; nothing is due. */
async function seedFinishedToday(): Promise<string> {
  const id = randomUUID();
  await withDb(async (client) => {
    await client.query(`INSERT INTO learners (id) VALUES ($1)`, [id]);
    await client.query(
      `INSERT INTO lesson_progress (learner_id, lesson_id, status, current_activity, content_version, completed_at, times_completed)
       VALUES ($1, 'U01.L01', 'terminada', NULL, '1', now(), 1)`,
      [id],
    );
  });
  return id;
}

/** Studied Unit 6, lesson 1, twenty days ago and nothing since; plenty came due meanwhile. */
async function seedLongBreak(): Promise<string> {
  const id = await seedWithReview();
  await withDb(async (client) => {
    await client.query(
      `UPDATE lesson_progress SET completed_at = now() - interval '20 days',
              updated_at = now() - interval '20 days' - (CASE WHEN lesson_id = 'U06.L01' THEN interval '0' ELSE interval '1 hour' END)
        WHERE learner_id = $1`,
      [id],
    );
    await client.query(
      `INSERT INTO evidence_events (learner_id, concept_id, direction, activity_type, result, lesson_id, activity_id, local_day, created_at)
       VALUES ($1, 'saludos-gracias', 'productiva', 'TS', 'correcto', 'U06.L01', 'U06.L01.seed', (now() - interval '20 days')::date, now() - interval '20 days')`,
      [id],
    );
  });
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

const plan = (page: Page) => page.getByRole("list", { name: "Today's plan" });

test("a new learner's plan is just the first lesson, with no list and nothing to keep up", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Empecemos por el principio." })).toBeVisible();
  await expect(page.getByRole("link", { name: /Start lesson 1/ })).toHaveAttribute("href", /\/leccion\/u01-l01\?hoy=true/);
  await expect(plan(page)).toHaveCount(0);
  await expectNoSideScroll(page);
});

test("review first, then back to the plan, where it's ticked off and the lesson is next", async ({ page }) => {
  await asLearner(page, await seedWithReview());
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Tu plan de hoy." })).toBeVisible();
  await expect(page.getByText(/Step 1 of 2/)).toBeVisible();
  await expect(plan(page).getByRole("listitem")).toHaveCount(2);
  await expect(plan(page).getByRole("listitem").first()).toHaveAttribute("aria-current", "step");
  await expect(page.getByText(/stop after any step/i)).toBeVisible();
  await expectNoSideScroll(page);
  await page.getByRole("link", { name: /Start today's session/ }).click();
  await expect(page).toHaveURL(/\/repaso\?hoy=true$/);
  await hydrated(page);
  for (let i = 0; i < 4; i++) {
    const heading = (await page.locator("#activity-heading").innerText()).trim();
    const found = ANSWERS.find(([re]) => re.test(heading))!;
    await page.getByRole("textbox", { name: "Your answer" }).fill(found[1]);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await page.getByRole("button", { name: i === 3 ? /^Finish/ : /^Continue/ }).click();
  }
  await expect(page.getByText("Repaso terminado")).toBeVisible();
  await page.getByRole("link", { name: /Back to today's plan/ }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(plan(page).getByRole("listitem").first()).toContainText("Review done");
  await expect(page.getByText(/Step 2 of 2/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Start lesson 1|Next lesson/ })).toHaveAttribute("href", /\/leccion\/u01-l01\?hoy=true/);
});

test("on a short day the plan is review and part of the lesson", async ({ page }) => {
  await asLearner(page, await seedWithReview());
  await page.goto("/");
  await hydrated(page);
  await page.getByRole("group", { name: "Time today" }).getByText("5 min", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.")).toBeVisible();
  await expect(page.getByText(/A short round of 4 things/)).toBeVisible();
  await expect(plan(page).getByRole("listitem")).toHaveCount(2);
  await expect(page.getByText(/use it in your journal/i)).toHaveCount(0);
});

test("a lesson finished today ticks off, then a few lines in the Journal finish the day", async ({ page }) => {
  await asLearner(page, await seedFinishedToday());
  await page.goto("/");
  await expect(plan(page).getByRole("listitem").first()).toContainText("Lesson done");
  await expect(page.getByRole("heading", { level: 2, name: "Nombres" })).toBeVisible();
  await page.getByRole("link", { name: /Write a few lines/ }).click();
  await expect(page).toHaveURL(/\/journal\/nueva\?prompt=J\.U01&hoy=true$/);
  await hydrated(page);
  await page.getByRole("textbox", { name: "Your entry, in Spanish" }).fill("Ana, Luis");
  await page.getByRole("button", { name: "Save entry" }).click();
  await expect(page.getByText("Saved in your journal.")).toBeVisible();
  await page.getByRole("link", { name: /Back to today's plan/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Listo por hoy." })).toBeVisible();
  await expect(page.getByText("Today's plan is done")).toBeVisible();
  await expect(plan(page).getByRole("listitem")).toHaveCount(2);
  await expect(page.getByRole("link", { name: /Next lesson:/ })).toBeVisible();
  await expectNoSideScroll(page);
});

test("after a long break: a warm welcome and a short refresh of the last lesson first, then that lesson, and nothing more", async ({ page }) => {
  await asLearner(page, await seedLongBreak());
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "¡Qué gusto verte!" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "Para retomar" })).toBeVisible();
  await expect(page.getByText(/your last lesson,/)).toBeVisible();
  await expect(plan(page).getByRole("listitem")).toHaveCount(2);
  await expect(plan(page).getByRole("listitem").first()).toContainText("Ease back in");
  // Gentle: no counting of days away, no "forgotten", no journal task today.
  await expect(page.locator("main article").first()).not.toContainText(/forg[eo]t|missed|days? away|behind/i);
  await expect(page.getByText(/use it in your journal/i)).toHaveCount(0);
  await expectNoSideScroll(page);

  await page.getByRole("link", { name: /Ease back in/ }).click();
  await expect(page).toHaveURL(/\/repaso\?hoy=true&retomar=true$/);
  await hydrated(page);
  await expect(page.getByRole("heading", { level: 1, name: "Para retomar" })).toBeVisible();
  await expect(page.getByText(/to ease back in/)).toBeVisible();
  const total = await page.getByRole("progressbar", { name: "Review progress" }).getAttribute("aria-valuemax");
  expect(Number(total)).toBeGreaterThanOrEqual(2);
  for (let i = 0; i < Number(total); i++) {
    await expect(page.getByText("From your last lessons")).toBeVisible();
    const heading = (await page.locator("#activity-heading").innerText()).trim();
    const found = ANSWERS.find(([re]) => re.test(heading));
    await page.getByRole("textbox", { name: "Your answer" }).fill(found ? found[1] : "no sé");
    await page.getByRole("button", { name: "Check" }).click();
    await page.getByRole("button", { name: i === Number(total) - 1 ? /^Finish/ : /^Continue/ }).click();
  }
  await expect(page.getByText("Ya estás de vuelta")).toBeVisible();
  await expect(page.getByRole("button", { name: "Another round" })).toHaveCount(0);
  await expectNoSideScroll(page);
  await page.getByRole("link", { name: /Back to today's plan/ }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(plan(page).getByRole("listitem").first()).toContainText("Eased back in");
  await expect(page.getByText(/Step 2 of 2/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Start lesson 1|Next lesson/ })).toBeVisible();
});
