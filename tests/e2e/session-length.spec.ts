// Session length in a real browser (Blueprint §4.4, §12.2): chosen on Inicio
// or in Ajustes and kept, and in a lesson a good place to stop once the time
// is used, offered once, between steps, with keeping going just as easy.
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

/** Pretends this browser's sitting began `minutes` ago and is still going. */
async function sittingStarted(page: Page, minutes: number) {
  await page.evaluate((m) => {
    const now = Date.now();
    localStorage.setItem("sobremesa.sitting", JSON.stringify({ startedAt: now - m * 60_000, lastActiveAt: now - 60_000, stopOffered: false }));
  }, minutes);
}

async function next(page: Page) {
  await page.getByRole("button", { name: /^(Continue|Saving)/ }).click();
}

test("the time for today is chosen on Inicio, saved, and the same in Ajustes", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  const today = page.getByRole("group", { name: "Time today" });
  await expect(today).toBeVisible();
  // Nothing chosen yet: standard.
  await expect(today.getByRole("radio", { name: /15 min/ })).toBeChecked();
  await expectNoSideScroll(page);

  await today.getByText("5 min", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.")).toBeVisible();
  await page.reload();
  await hydrated(page);
  await expect(page.getByRole("group", { name: "Time today" }).getByRole("radio", { name: /^5 min/ })).toBeChecked();

  await page.goto("/yo/ajustes");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Tu tiempo" })).toBeVisible();
  await expect(page.getByRole("radio", { name: /Short/ })).toBeChecked();
  await expectNoSideScroll(page);
  await page.getByText("Long", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.")).toBeVisible();

  await page.goto("/");
  await hydrated(page);
  await expect(page.getByRole("group", { name: "Time today" }).getByRole("radio", { name: /30 min/ })).toBeChecked();
});

test("the choice works by keyboard", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  const standard = page.getByRole("group", { name: "Time today" }).getByRole("radio", { name: /15 min/ });
  await standard.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("group", { name: "Time today" }).getByRole("radio", { name: /30 min/ })).toBeChecked();
  await expect(page.getByText("Saved. Change it whenever you like.")).toBeVisible();
});

test("when the time is used, a lesson offers a good place to stop once, and keeping going is easy", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await page.getByRole("group", { name: "Time today" }).getByText("5 min", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.")).toBeVisible();

  // Four minutes in: no interruption.
  await sittingStarted(page, 4);
  await page.goto("/leccion/u01-l01");
  await hydrated(page);
  await next(page);
  await expect(page.getByRole("heading", { name: /How many letters/ })).toBeVisible();

  // Six minutes in: after the step, the pause.
  await sittingStarted(page, 6);
  await page.getByText("27", { exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await next(page);
  await expect(page.getByRole("heading", { name: "Un buen lugar para parar." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Un buen lugar para parar." })).toBeFocused();
  await expect(page.getByText(/That's about your 5 minutes/)).toBeVisible();
  await expect(page.getByText(/opens at step 3 of/)).toBeVisible();
  await expectNoSideScroll(page);

  await page.getByRole("button", { name: /Keep going/ }).click();
  await expect(page.getByRole("heading", { name: /Which of these letters/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await next(page);
  // Not asked again in this sitting.
  await expect(page.getByRole("heading", { name: "The ñ is not decoration" })).toBeVisible();
  await expect(page.getByText("Un buen lugar para parar.")).toHaveCount(0);
});

test("stopping at the pause loses nothing: Inicio picks the lesson up at the same step", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await page.getByRole("group", { name: "Time today" }).getByText("5 min", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.")).toBeVisible();
  await sittingStarted(page, 7);
  await page.goto("/leccion/u01-l01");
  await hydrated(page);
  await next(page);
  await expect(page.getByRole("heading", { name: "Un buen lugar para parar." })).toBeVisible();
  await page.getByRole("link", { name: "Stop here" }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByText("Pick up where you left off")).toBeVisible();
  await page.getByRole("link", { name: /Continue the lesson/ }).click();
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /How many letters/ })).toBeVisible();
});

test("a standard session isn't interrupted after five minutes", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await sittingStarted(page, 7);
  await page.goto("/leccion/u01-l01");
  await hydrated(page);
  await next(page);
  await expect(page.getByRole("heading", { name: /How many letters/ })).toBeVisible();
  await expect(page.getByText("Un buen lugar para parar.")).toHaveCount(0);
});

test("after a day's worth of new words, the next lesson suggests a rest before bringing more (never mid-way through the first)", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await page.getByRole("group", { name: "Time today" }).getByText("5 min", { exact: true }).click();
  await expect(page.getByText("Saved. Change it whenever you like.")).toBeVisible();

  // A fresh sitting: time is not the reason.
  await sittingStarted(page, 1);
  // The first lesson's two word explanations: 8 new words, and no interruption inside it.
  await page.goto("/leccion/u06-l01");
  await hydrated(page);
  await next(page);
  await next(page);
  // The third step is a question: both explanations are saved.
  await expect(page.getByRole("button", { name: "Check" })).toBeVisible();
  await expect(page.getByText("Un buen lugar para parar.")).toHaveCount(0);

  // The next lesson: its first step is fine, but before more new words, a rest is offered.
  await sittingStarted(page, 1);
  await page.goto("/leccion/u06-l02");
  await hydrated(page);
  await next(page);
  await expect(page.getByRole("heading", { name: "Un buen lugar para parar." })).toBeVisible();
  await expect(page.getByText("Palabras nuevas")).toBeVisible();
  await expect(page.getByText(/plenty of new words today/)).toBeVisible();
  await expectNoSideScroll(page);
  await page.getByRole("button", { name: /Keep going/ }).click();
  await expect(page.getByText("Un buen lugar para parar.")).toHaveCount(0);
});
