// Vocabulario by theme (Tarjeta 06 §15, step D): themes first, words in
// sentences with a quiet label, and sorting that saves as practice.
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

test("Vocabulario opens on themes, and a new learner is pointed to Tu camino", async ({ page }) => {
  await page.goto("/vocabulario");
  await expect(page.getByRole("heading", { name: "Tus temas" })).toBeVisible();
  await expect(page.getByText(/Your themes appear here as you go through/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Start on Tu camino/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Coming up on your path" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Everyday scenes" })).toBeVisible();
  // Decks stay one tap away, below the themes.
  await expect(page.getByRole("heading", { name: "Los mazos" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Start with Saludos/ })).toBeVisible();
  await expectNoSideScroll(page);
});

test("a theme shows its words in sentences, and sorting them saves as practice", async ({ page }) => {
  await page.goto("/vocabulario");
  await hydrated(page);
  const upcoming = page.getByRole("heading", { name: "Coming up on your path" }).locator("..");
  await upcoming.getByRole("link").first().click();
  await expect(page).toHaveURL(/\/tema\/grupo-/);
  await expect(page.getByRole("link", { name: "← Vocabulario" })).toBeVisible();
  await expect(page.getByText(/^\d+ words$/)).toBeVisible();
  await expect(page.getByText("Nuevo").first()).toBeVisible();
  await expect(page.getByRole("link", { name: /^Unidad \d+:/ })).toBeVisible();
  // Explore stays highlighted on Vocabulario.
  await expect(page.getByRole("navigation", { name: "Explore" }).getByRole("link", { name: "Vocabulario" })).toHaveAttribute("aria-current", "page");
  await expectNoSideScroll(page);

  await hydrated(page);
  const sort = page.getByRole("region", { name: "¿Dónde va cada palabra?" });
  await expect(sort).toBeVisible();
  const check = sort.getByRole("button", { name: "Check" });
  await expect(check).toBeDisabled();
  const groups = sort.getByRole("group");
  const n = await groups.count();
  expect(n).toBeGreaterThanOrEqual(4);
  for (let i = 0; i < n; i += 1) await groups.nth(i).locator("label").first().click();
  await expect(check).toBeEnabled();
  await check.click();
  await expect(sort.getByText(new RegExp(`^\\d+ of ${n} in the right place`))).toBeFocused();
  // Every word gets its answer, and the choices lock.
  await expect(sort.getByText(/^(✓ Yes\.|It goes in )/)).toHaveCount(n);
  await expect(sort.getByRole("radio").first()).toBeDisabled();

  // Saved: the sorted words are now in practice, never known from sorting alone.
  await page.reload();
  await expect(page.getByText(new RegExp(`· ${n} in practice`))).toBeVisible();
  await expect(page.getByText(/you understand or use/)).toHaveCount(0);
});

test("an unknown theme says so and links back", async ({ page }) => {
  await page.goto("/tema/grupo-no-existe");
  await expect(page.getByRole("heading", { name: "That theme isn't here." })).toBeVisible();
  await page.getByRole("link", { name: "See all themes in Vocabulario" }).click();
  await expect(page).toHaveURL(/\/vocabulario$/);
});
