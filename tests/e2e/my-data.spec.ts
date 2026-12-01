// Your data in a real browser (Blueprint item 24): download everything as a
// JSON file, and delete everything after typing the confirmation word.
import { expect, test, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";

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

test("download all my data, then delete everything; the journal is empty afterwards", async ({ page }) => {
  // Something to keep: a journal entry.
  await page.goto("/journal/nueva");
  await hydrated(page);
  await page.getByRole("textbox").fill("Hoy aprendí a decir mi nombre en español.");
  await page.getByRole("button", { name: "Save entry" }).click();
  await expect(page.getByText("Saved in your journal.")).toBeVisible();

  await page.goto("/yo/ajustes");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Tus datos" })).toBeVisible();
  await expectNoSideScroll(page);

  const [download] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download all my data" }).click()]);
  expect(download.suggestedFilename()).toBe("sobremesa-mis-datos.json");
  const file = JSON.parse(await readFile((await download.path())!, "utf8"));
  expect(file.format).toBe("sobremesa-export");
  expect(file.journal[0].body).toBe("Hoy aprendí a decir mi nombre en español.");

  await page.getByRole("button", { name: "Delete everything…" }).click();
  const confirm = page.getByRole("button", { name: "Delete everything", exact: true });
  await expect(confirm).toBeDisabled();
  await page.getByLabel(/to confirm/).fill("borrar");
  await expect(confirm).toBeEnabled();
  await confirm.click();
  await expect(page.getByRole("status").filter({ hasText: "Everything" })).toContainText("Everything Sobremesa stored about you was deleted.");

  await page.goto("/journal");
  await hydrated(page);
  await expect(page.getByText("Hoy aprendí a decir mi nombre")).toHaveCount(0);
});

test("keeping my data cancels the delete", async ({ page }) => {
  await page.goto("/yo/ajustes");
  await hydrated(page);
  await page.getByRole("button", { name: "Delete everything…" }).click();
  await page.getByRole("button", { name: "Keep my data" }).click();
  await expect(page.getByRole("button", { name: "Delete everything…" })).toBeVisible();
});
