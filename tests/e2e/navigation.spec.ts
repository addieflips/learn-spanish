// The three tabs (Explore, Journal, Me) in a real browser, on a phone and on a
// desktop: where they sit, where they lead, that old addresses still work,
// that lessons stay full screen. The Journal itself is in journal.spec.ts.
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

const mainNav = (page: Page) => page.getByRole("navigation", { name: "Main" });
const isPhone = (page: Page) => (page.viewportSize()?.width ?? 1280) < 640;

test("Inicio shows one next step and the three tabs, with Explore current", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Empecemos por el principio." })).toBeVisible();
  await expect(page.getByRole("link", { name: /Start lesson 1/ })).toBeVisible();
  // One main action: no deck grid or dashboard on Inicio.
  await expect(page.getByRole("heading", { name: "Los mazos" })).toHaveCount(0);

  const nav = mainNav(page);
  await expect(nav).toHaveCount(1); // only one is ever shown
  await expect(nav.getByRole("link")).toHaveText([/Explore/, /Journal/, /Me/]);
  await expect(nav.getByRole("link", { name: "Explore" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("navigation", { name: "Explore" }).getByRole("link", { name: "Inicio" })).toHaveAttribute(
    "aria-current",
    "page",
  );

  // Phones: a bar along the bottom with ≥44 px targets. Desktop: in the header.
  const box = (await nav.boundingBox())!;
  const viewport = page.viewportSize()!;
  if (isPhone(page)) {
    expect(box.y + box.height).toBeGreaterThan(viewport.height - 2);
    for (const link of await nav.getByRole("link").all()) {
      expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
  } else {
    expect(box.y).toBeLessThan(80);
  }
  await expectNoSideScroll(page);
});

test("the tabs lead to Journal and Me, and Me's sections work", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);

  await mainNav(page).getByRole("link", { name: "Journal" }).click();
  await expect(page).toHaveURL(/\/journal$/);
  await expect(page.getByRole("heading", { level: 1, name: "Tu diario" })).toBeVisible();
  await expect(mainNav(page).getByRole("link", { name: "Journal" })).toHaveAttribute("aria-current", "page");
  await expectNoSideScroll(page);

  await mainNav(page).getByRole("link", { name: "Me" }).click();
  await expect(page).toHaveURL(/\/yo\/progreso$/);
  await expect(page.getByText("Tu progreso")).toBeVisible();
  await expect(mainNav(page).getByRole("link", { name: "Me" })).toHaveAttribute("aria-current", "page");

  await page.getByRole("navigation", { name: "Me" }).getByRole("link", { name: "Ajustes" }).click();
  await expect(page).toHaveURL(/\/yo\/ajustes$/);
  await expect(page.getByRole("heading", { name: "Tu cuenta" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in or create an account" })).toBeVisible();
  // Sign-in no longer lives in the header.
  await expect(page.locator("header").getByRole("button", { name: /Sign in/ })).toHaveCount(0);
  await page.getByRole("button", { name: "Sign in or create an account" }).click();
  await expect(page.getByRole("dialog", { name: "Sign in" })).toBeVisible();
  await page.getByRole("button", { name: "Close" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expectNoSideScroll(page);
});

test("Tu camino shows the levels, Unit 1 recommended, and unbuilt levels in preparation", async ({ page }) => {
  await page.goto("/camino");
  await expect(page.getByRole("heading", { level: 1, name: "Tu camino" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "Foundations",
    "Survival",
    "Everyday life",
    "Independent",
    "Confident",
    "Fluent",
    "Mastery",
  ]);
  const unit = page.getByRole("link", { name: /Alfabeto y escritura en español/ });
  await expect(unit).toContainText("Recommended next");
  await expect(unit).toContainText("0 of 10 lessons");
  // Every level has units now, Mastery (C2) included: nothing is «In preparation».
  await expect(page.getByRole("link", { name: /Verbos, infinitivos y pronombres básicos/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Mi rutina/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Te cuento lo que pasó/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Para que/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Palabras casi iguales/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Registros extremos/ })).toBeVisible();
  await expect(page.getByText("In preparation", { exact: true })).toHaveCount(0);
  await expectNoSideScroll(page);

  await hydrated(page);
  await unit.click();
  await expect(page).toHaveURL(/\/unidad\/u01$/);
  await expect(page.getByRole("navigation", { name: "Explore" }).getByRole("link", { name: "Tu camino" })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("Vocabulario keeps every deck one tap away", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await page.getByRole("navigation", { name: "Explore" }).getByRole("link", { name: "Vocabulario" }).click();
  await expect(page).toHaveURL(/\/vocabulario$/);
  await expect(page.getByRole("heading", { name: "Los mazos" })).toBeVisible();
  await page.getByRole("link", { name: /Start with Saludos/ }).click();
  await expect(page).toHaveURL(/\/estudiar\/saludos$/);
  await expect(page.getByText("Card 1 of 12")).toBeVisible();
  // Deck study is part of Explore and keeps the tabs.
  await expect(mainNav(page).getByRole("link", { name: "Explore" })).toHaveAttribute("aria-current", "page");
});

test("old and short addresses still work", async ({ page }) => {
  await page.goto("/progreso");
  await expect(page).toHaveURL(/\/yo\/progreso$/);
  await expect(page.getByText("Tu progreso")).toBeVisible();
  await page.goto("/yo");
  await expect(page).toHaveURL(/\/yo\/progreso$/);
});

test("lessons are full screen, with no header or tabs", async ({ page }) => {
  await page.goto("/leccion/u01-l01");
  await expect(page.getByRole("link", { name: /Leave the lesson/ })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Sobremesa, Explore home" })).toHaveCount(0);
});

test("the bottom bar never covers the end of the page (phone)", async ({ page }) => {
  test.skip(!isPhone(page), "phone only");
  await page.goto("/vocabulario");
  await hydrated(page);
  // Jump (no smooth scrolling) to the very end, then measure in the same frame.
  const gap = await page.evaluate(async () => {
    await document.fonts.ready;
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, root.scrollHeight);
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const footer = document.querySelector("footer")!.getBoundingClientRect();
    // The header copy of the tabs is hidden on phones; measure the bottom bar.
    const bar = [...document.querySelectorAll('nav[aria-label="Main"]')]
      .find((el) => getComputedStyle(el).position === "fixed")!
      .getBoundingClientRect();
    return Math.round(bar.top - footer.bottom);
  });
  expect(gap).toBeGreaterThanOrEqual(-1);
});

test("the tabs work from the keyboard (desktop)", async ({ page }) => {
  test.skip(isPhone(page), "desktop only");
  await page.goto("/");
  await hydrated(page);
  // Tab past the logo to the first tab, then on to Journal.
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(mainNav(page).getByRole("link", { name: "Explore" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(mainNav(page).getByRole("link", { name: "Journal" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/journal$/);
});
