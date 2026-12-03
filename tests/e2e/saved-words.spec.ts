// Saved words (Tarjeta 06, 3 Dec 2026): save from a theme or the Journal,
// see them on Vocabulario, and get them back in Repaso with no deck.
import { expect, test, type Page } from "@playwright/test";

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

test("a word saved from a theme shows on Vocabulario and comes back in Repaso", async ({ page }) => {
  await page.goto("/vocabulario");
  await expect(page.getByRole("heading", { name: "Tus palabras" })).toBeVisible();
  await expect(page.getByText(/Nothing saved yet/)).toBeVisible();

  await page.goto("/tema/grupo-u06");
  await hydrated(page);
  const save = page.getByRole("button", { name: "Save mesa for review" });
  await save.click();
  await expect(page.getByRole("button", { name: "Saved for review: mesa. Remove" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("button", { name: "Saved for review: mesa. Remove" })).toBeEnabled(); // saved on the server
  await expectNoSideScroll(page);

  // Still saved after a reload.
  await page.reload();
  await expect(page.getByRole("button", { name: "Saved for review: mesa. Remove" })).toBeVisible();

  await page.goto("/vocabulario");
  const list = page.getByRole("region", { name: "Tus palabras" });
  await expect(list.getByText("mesa", { exact: true })).toBeVisible();
  await expect(list.getByText(/Nuevo · from a theme/)).toBeVisible();

  await page.goto("/repaso");
  await hydrated(page);
  await expect(page.getByText("A word you saved", { exact: true })).toBeVisible();
  await expect(page.getByText(/___/)).toBeVisible();
  await page.getByRole("textbox", { name: "Your answer" }).fill("mesa");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expect(page.getByText(/Saved as evidence/)).toBeVisible();
  await expectNoSideScroll(page);

  // Removing it from Vocabulario.
  await page.goto("/vocabulario");
  await hydrated(page);
  await page.getByRole("region", { name: "Tus palabras" }).getByRole("button", { name: "Saved for review: mesa. Remove" }).click();
  await expect(page.getByRole("region", { name: "Tus palabras" }).getByRole("button", { name: "Save mesa for review" })).toBeEnabled();
  await page.reload();
  await expect(page.getByText(/Nothing saved yet/)).toBeVisible();
});

test("words from a Journal entry can be kept, with the sentence they were written in", async ({ page }) => {
  await page.goto("/journal/nueva");
  await hydrated(page);
  await page.getByRole("textbox", { name: "Your entry, in Spanish" }).fill("En mi casa hay una mesa grande.");
  await page.getByRole("button", { name: "Save entry" }).click();
  await expect(page.getByText("Saved in your journal.")).toBeVisible();
  const words = page.getByRole("region", { name: "Words to keep" });
  await expect(words).toBeVisible();
  await words.getByRole("button", { name: "Save mesa for review" }).click();
  await expect(words.getByRole("button", { name: "Saved for review: mesa. Remove" })).toBeEnabled();
  await expectNoSideScroll(page);

  await page.goto("/vocabulario");
  await expect(page.getByRole("region", { name: "Tus palabras" }).getByText(/from your Journal/)).toBeVisible();
});
