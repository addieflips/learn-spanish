// The check to skip Pre-A1 (D3) in a real browser, on a phone and a desktop:
// offered quietly on Inicio, full screen, a part ends early once its result is
// clear, the place is saved, and finishing it moves Inicio and Tu camino past
// the units placed out of while every lesson stays open.
import { expect, test, type Page } from "@playwright/test";

/** Text on the item's screen (prompt or cue) → a right answer. */
const ANSWERS: [string, string][] = [
  ["or-MEE-gah", "hormiga"],
  ["toh-RRAH-cheh", "torrache"],
  ["be grande, e, ere", "Bernal"],
  ["LAHM-pah-rah", "lámpara"],
  ["hah-BOHN", "jabón"],
  ["where is the shop", "¿Dónde está la tienda?"],
  ["soft drink", "20"],
  ["How many eggs", "12"],
  ["Dr. Peña in", "3"],
  ["knock on", "la puerta"],
  ["the milk", "la leche"],
  ["the plate", "el plato"],
  ["the grandmother", "la abuela"],
  ["una bolsa roja", "roja"],
  ["Two yellow chairs", "dos sillas amarillas"],
  ["el carro rojo", "los carros rojos"],
  ["The map is new", "El mapa es nuevo."],
  ["A neighbour says", "Buenos días"],
  ["Cómo te llamas", "Me llamo Jordan."],
  ["sign-up sheet", "Buenas tardes. Me llamo Jordan. Mucho gusto."],
];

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

async function answerItem(page: Page, wrong = false) {
  const form = page.locator("form").filter({ has: page.locator("#activity-heading") });
  const text = await form.innerText();
  const found = ANSWERS.find(([key]) => text.includes(key));
  expect(found, `a known item: ${text.slice(0, 120)}`).toBeTruthy();
  await page.getByRole("textbox", { name: "Your answer" }).fill(wrong ? "no sé" : found![1]);
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(wrong ? "Not quite" : "¡Muy bien!")).toBeVisible();
  await page.getByRole("button", { name: "Continue" }).click();
}

test("a new learner is offered the check quietly, under the one next lesson", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Empecemos por el principio." })).toBeVisible();
  const offer = page.getByRole("link", { name: /A short check \(10–12 min\) can start you further along/ });
  await expect(offer).toBeVisible();
  // One next step: the lesson card is still the only card.
  await expect(page.locator("article")).toHaveCount(1);
  await hydrated(page);
  await offer.click();
  await expect(page).toHaveURL(/\/comprobacion$/);
  await expect(page.getByRole("heading", { name: "¿Ya lees algo de español?" })).toBeVisible();
  await expect(page.getByText("You can't fail it, and nothing gets locked")).toBeVisible();
  // Full screen: no tabs.
  await expect(page.getByRole("navigation", { name: "Main" })).toHaveCount(0);
  await expectNoSideScroll(page);
});

test("a wrong answer ends a part early; leaving keeps the place", async ({ page }) => {
  await page.goto("/comprobacion");
  await hydrated(page);
  await page.getByRole("button", { name: /Start the check/ }).click();
  await expect(page.getByText("Part 1 of 6 · Letras y sonidos")).toBeVisible();
  await answerItem(page, true);
  await expect(page.getByText("Part 2 of 6 · Sílabas y tildes")).toBeVisible();
  await expect(page.getByText(/result was already clear, so we moved on/)).toBeVisible();
  await expectNoSideScroll(page);

  await page.getByRole("link", { name: /Leave the check/ }).click();
  await expect(page.getByRole("link", { name: /Pick it up where you left off/ })).toBeVisible();
  await page.goto("/comprobacion");
  // Resumes straight at the saved item, no welcome.
  await expect(page.getByText("Part 2 of 6 · Sílabas y tildes")).toBeVisible();
});

test("the whole check, all right: Inicio and Tu camino start at A1, and Foundations stays open", async ({ page }) => {
  test.setTimeout(150_000);
  await page.goto("/comprobacion");
  await hydrated(page);
  await page.getByRole("button", { name: /Start the check/ }).click();
  for (let i = 0; i < ANSWERS.length; i++) await answerItem(page);

  await expect(page.getByRole("heading", { name: "Empiezas en A1." })).toBeVisible();
  await expect(page.getByText("Ready")).toHaveCount(6);
  await expect(page.getByText("Placing out isn't the same as mastering")).toBeVisible();
  await expectNoSideScroll(page);
  await expect(page.getByRole("link", { name: /Start: Unidad 10/ })).toBeVisible();
  await page.screenshot({ path: test.info().outputPath("result.png"), fullPage: true });

  await page.goto("/");
  await expect(page.getByText(/Your next lesson · Unidad 10/)).toBeVisible();
  await expect(page.getByRole("link", { name: /can start you further along/ })).toHaveCount(0);

  await page.goto("/camino");
  await expect(page.getByText("Your check: 6 of 6 parts ready.")).toBeVisible();
  await expect(page.getByText("Placed out", { exact: true })).toHaveCount(9);
  await expectNoSideScroll(page);

  await page.goto("/unidad/u01");
  await expect(page.getByText(/Your check showed you already know this unit/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Start · / })).toBeVisible();
});
