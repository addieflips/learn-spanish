// «Mi mundo» (Tarjeta 06, 3 Dec 2026): choose parts of your life in Ajustes,
// get a theme of your own on Vocabulario.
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

test("choosing parts of your life makes Mi mundo, and choosing none hides it", async ({ page }) => {
  await page.goto("/vocabulario");
  await page.getByRole("link", { name: "Pick the parts of your life" }).click();
  await expect(page).toHaveURL(/\/yo\/ajustes#mi-mundo$/);
  await hydrated(page);
  const world = page.getByRole("region", { name: "Mi mundo" });
  await world.getByText("La comida", { exact: true }).click();
  await expect(world.getByRole("status")).toContainText("Saved.");
  await world.getByText("El trabajo", { exact: true }).click();
  await expect(world.getByRole("link", { name: "Open Mi mundo" })).toBeVisible();
  await expect(world.getByRole("checkbox", { name: /La comida/ })).toBeChecked();
  await expectNoSideScroll(page);

  await page.reload();
  await expect(page.getByRole("region", { name: "Mi mundo" }).getByRole("checkbox", { name: /El trabajo/ })).toBeChecked();

  await page.goto("/vocabulario");
  await page.getByRole("link", { name: /Tuyo.*Mi mundo/ }).click();
  await expect(page).toHaveURL(/\/tema\/mi-mundo$/);
  await expect(page.getByRole("heading", { name: "Mi mundo", level: 1 })).toBeVisible();
  await expect(page.getByRole("heading", { name: /El trabajo/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: /La comida/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "¿Dónde va cada palabra?" })).toHaveCount(0);
  await expectNoSideScroll(page);

  await page.goto("/yo/ajustes");
  await hydrated(page);
  const again = page.getByRole("region", { name: "Mi mundo" });
  await again.getByText("La comida", { exact: true }).click();
  await expect(again.getByRole("status")).toContainText("Saved.");
  await again.getByText("El trabajo", { exact: true }).click();
  await expect(again.getByRole("status")).toContainText("hidden until you choose");
  await page.goto("/tema/mi-mundo");
  await expect(page.getByRole("heading", { name: "That theme isn't here." })).toBeVisible();
});
