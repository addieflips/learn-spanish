// End-to-end checks in a real browser against the real server and database.
// Each test starts with a fresh browser (so a fresh, anonymous learner).
import { expect, test, type Page } from "@playwright/test";

const PAPER = "rgb(244, 236, 224)";

async function expectNoSideScroll(page: Page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
}

/** Wait for the app's JavaScript to take over the server-rendered page. */
async function hydrated(page: Page) {
  await page.waitForFunction(() => {
    const root = document.querySelector("main");
    return Boolean(root && Object.keys(root).some((k) => k.startsWith("__react")));
  });
}

/** Turn the current flashcard and grade it. */
async function gradeFlashcard(page: Page, label: "Missed it" | "Got it" | "Too easy") {
  await page.getByText("Tap or press space to turn over").click();
  await page.getByRole("button", { name: new RegExp(`^${label}`) }).click();
}

test("Vocabulario lists the decks and the one suggested deck", async ({ page }) => {
  await page.goto("/vocabulario");
  await expect(page.getByRole("link", { name: /Start with Saludos/ })).toBeVisible();
  await expect(page.getByText("Answer one card to begin")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Los mazos" })).toBeVisible();
  await expectNoSideScroll(page);
});

test("search finds decks by words inside them, without accents", async ({ page }) => {
  await page.goto("/vocabulario");
  await hydrated(page);
  await page.getByPlaceholder(/Buscar/).fill("buenos dias");
  await expect(page.getByText(/decks? match/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Saludos y cortesía/ }).first()).toBeVisible();
  await page.getByPlaceholder(/Buscar/).fill("zzzqqq");
  await expect(page.getByText("No decks match")).toBeVisible();
});

test("answers save and show up on the progress page", async ({ page }) => {
  await page.goto("/estudiar/saludos");
  await hydrated(page);
  await expect(page.getByText("Card 1 of 12")).toBeVisible();
  // The study screen uses the warm paper palette, not the old dark one.
  expect(await page.locator("main").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(PAPER);
  await expectNoSideScroll(page);

  await gradeFlashcard(page, "Got it");
  await expect(page.getByText("Card 2 of 12")).toBeVisible();
  await gradeFlashcard(page, "Missed it");
  await expect(page.getByText("Card 3 of 12")).toBeVisible();
  await gradeFlashcard(page, "Too easy");
  await expect(page.getByText("Card 4 of 12")).toBeVisible();

  await page.goto("/yo/progreso");
  await expect(page.getByRole("heading", { name: /3 words in practice/ })).toBeVisible();
  await expect(page.getByText("3 answers this week", { exact: true })).toBeVisible();
  await expect(page.getByText("Today counts")).toBeVisible();
  await expect(page.getByText("2 of 3 deck answers right")).toBeVisible();
  // The missed card is listed among the words that keep escaping.
  await expect(page.getByRole("heading", { name: "Words that keep escaping" })).toBeVisible();
  await expectNoSideScroll(page);

  // And Vocabulario agrees.
  await page.goto("/vocabulario");
  await expect(page.getByText("Today counts")).toBeVisible();
  await expect(page.getByRole("link", { name: /Continue studying/ })).toBeVisible();
});

test("re-running a session is practice and cannot promote cards", async ({ page }) => {
  await page.goto("/estudiar/basico-colores");
  await hydrated(page);
  const total = Number((await page.getByText(/^Card 1 of \d+/).textContent())!.match(/of (\d+)/)![1]);
  for (let i = 0; i < total; i += 1) {
    await page.keyboard.press("Space");
    await page.keyboard.press("3"); // Too easy
    await expect(page.getByText(i + 1 < total ? `Card ${i + 2} of ${total}` : "Sesión terminada")).toBeVisible();
  }
  await page.getByRole("button", { name: "Practise these again" }).click();
  for (let i = 0; i < total; i += 1) {
    await page.keyboard.press("Space");
    await page.keyboard.press("3");
    await expect(page.getByText(i + 1 < total ? `Card ${i + 2} of ${total}` : "Sesión terminada")).toBeVisible();
  }
  await expect(page.getByText(/practice round/)).toBeVisible();
  // No card moved past its first step: every row reads "practice".
  await expect(page.getByText("Arraigado")).toHaveCount(0);
  await expect(page.getByText("· practice")).toHaveCount(total);

  // Nothing reached the top review strength.
  await page.goto("/yo/progreso");
  await expect(page.getByText("Top review strength, not mastery")).toBeVisible();
  await expect(page.locator("text=Arraigadas").locator("..")).toContainText("0");
});

test("multiple choice is explained as practice and still saves", async ({ page }) => {
  await page.goto("/estudiar/saludos");
  await hydrated(page);
  await page.getByRole("button", { name: "Multiple choice" }).click();
  await expect(page.getByText(/Multiple choice is practice/)).toBeVisible();
  await page.keyboard.press("1");
  await expect(page.getByText(/¡Correcto!|Not this time/)).toBeVisible();
  await page.getByRole("button", { name: /Next card/ }).click();
  await expect(page.getByText("Card 2 of 12")).toBeVisible();
  await page.goto("/yo/progreso");
  await expect(page.getByText("1 answer this week", { exact: true })).toBeVisible();
});

test("a failed save shows a plain message, keeps the card, and hides technical details", async ({ page }) => {
  await page.goto("/estudiar/saludos");
  await hydrated(page);
  await page.route("**/_serverFn/**", (route) =>
    route.request().method() === "POST"
      ? route.fulfill({ status: 500, contentType: "text/plain", body: 'Failed query: INSERT INTO card_progress ... relation "card_progress"' })
      : route.continue(),
  );
  await gradeFlashcard(page, "Got it");
  const alert = page.getByRole("alert");
  await expect(alert).toContainText("That answer didn't save");
  await expect(page.locator("body")).not.toContainText("card_progress");
  await expect(page.getByText("Card 1 of 12")).toBeVisible();

  // Once the connection works again, the same answer goes through.
  await page.unroute("**/_serverFn/**");
  await page.getByRole("button", { name: /^Got it/ }).click();
  await expect(page.getByText("Card 2 of 12")).toBeVisible();
});

test("a page that fails to load shows a friendly screen, not the raw error", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await page.route("**/_serverFn/**", (route) =>
    route.fulfill({ status: 500, contentType: "text/plain", body: "Failed query: SELECT card_id FROM card_progress" }),
  );
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Me" }).click();
  await expect(page.getByRole("heading", { name: "We couldn't load your progress just now." })).toBeVisible();
  await expect(page.locator("body")).not.toContainText("SELECT");
  await expect(page.getByRole("button", { name: "Try again" })).toBeVisible();

  await page.unroute("**/_serverFn/**");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByText("Tu progreso")).toBeVisible();
});

test("unknown decks and addresses get a helpful page", async ({ page }) => {
  await page.goto("/estudiar/no-such-deck");
  await expect(page.getByRole("heading", { name: "No deck by that name" })).toBeVisible();
  await page.goto("/no/such/page");
  await expect(page.getByRole("heading", { name: "Nothing at this address" })).toBeVisible();
});

test("pages are served with security headers (decision R21)", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  // The dev server sends the policy as report-only; production enforces it.
  const csp = headers["content-security-policy"] ?? headers["content-security-policy-report-only"];
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).toContain("object-src 'none'");
});
