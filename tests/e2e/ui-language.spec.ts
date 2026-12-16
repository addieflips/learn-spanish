// Tú/usted and the Spanish interface (template review fix 5; Blueprint §12.3
// D2) in a real browser: Spanish stays closed before A2, opens after the A1
// level check, and then Inicio, the menus, Repaso and lessons speak Spanish in
// the learner's tú or usted. Learners are seeded straight into the test database.
import { readFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import pg from "pg";
import { expect, test, type Page } from "@playwright/test";

const DB_URL = () => readFileSync(path.resolve(import.meta.dirname, ".db-url"), "utf8").trim();

async function seed(finished: string[]): Promise<string> {
  const id = randomUUID();
  const client = new pg.Client({ connectionString: DB_URL() });
  await client.connect();
  try {
    await client.query(`INSERT INTO learners (id) VALUES ($1)`, [id]);
    for (const lesson of finished) {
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

test("before A2, Spanish is closed; usted can be chosen and the screens stay in English", async ({ page }) => {
  await asLearner(page, await seed(["U01.L01"]));
  await page.goto("/yo/ajustes");
  await hydrated(page);
  await expect(page.getByRole("radio", { name: /^Español/ })).toBeDisabled();
  await expect(page.getByText(/Opens at A2, once you finish the A1 level check/)).toBeVisible();
  await page.getByText("Usted", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.").first()).toBeVisible();
  await expect(page.getByRole("radio", { name: /^Usted/ })).toBeChecked();

  await page.reload();
  await expect(page.getByRole("radio", { name: /^Usted/ })).toBeChecked();
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Explore", exact: true }).first()).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expectNoSideScroll(page);
});

test("after the A1 level check, Spanish with usted reaches Inicio, the menus, Repaso and lessons", async ({ page }) => {
  await asLearner(page, await seed(["U01.L01", "U15.L12"]));
  await page.goto("/yo/ajustes");
  await hydrated(page);
  await page.getByText("Usted", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.").first()).toBeVisible();
  await page.getByText("Español", { exact: true }).click();
  // The page itself switches to Spanish once saved.
  await expect(page.getByText("Guardado. Cámbielo cuando quiera.").first()).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");

  await page.goto("/");
  await hydrated(page);
  await expect(page.getByRole("link", { name: "Explorar", exact: true }).first()).toBeVisible();
  await expect(page.getByText(/Su siguiente lección/)).toBeVisible();
  await expectNoSideScroll(page);

  await page.goto("/repaso");
  await expect(page.getByRole("link", { name: /Practique palabras en Vocabulario/ })).toBeVisible();

  await page.goto("/leccion/u16-l01");
  await hydrated(page);
  await expect(page.getByRole("link", { name: /Salir de la lección/ })).toBeVisible();
  await expectNoSideScroll(page);

  // Back to English: everything returns.
  await page.goto("/yo/ajustes");
  await hydrated(page);
  await page.getByText("English", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.").first()).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("the rest of the app follows too: Diario, Vocabulario, Progreso, Tu camino and Sonidos in Spanish with tú", async ({ page }) => {
  await asLearner(page, await seed(["U01.L01", "U15.L12"]));
  await page.goto("/yo/ajustes");
  await hydrated(page);
  await page.getByText("Español", { exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");

  const pages: [string, RegExp][] = [
    ["/journal", /Escribe sobre esto|Escribe lo que quieras/],
    ["/vocabulario", /Mazos de palabras para repasar más/],
    ["/yo/progreso", /Lecciones terminadas hasta ahora/],
    ["/camino", /El curso completo, desde tus primeras letras/],
    ["/sonidos", /Práctica corta con los sonidos/],
  ];
  for (const [url, text] of pages) {
    await page.goto(url);
    await hydrated(page);
    await expect(page.getByText(text).first(), url).toBeVisible();
    await expectNoSideScroll(page);
  }
});
