// The Journal in a real browser, on a phone and on a desktop: the empty state
// with a prompt for the learner's level, writing with autosave, leaving and
// resuming a draft, saving, editing with versions, deleting, privacy of an
// unknown entry, and calm messages when saving fails.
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

const box = (page: Page) => page.getByRole("textbox", { name: "Your entry, in Spanish" });

test("a new learner's journal: one main action with a prompt for their level, nothing to keep up", async ({ page }) => {
  await page.goto("/journal");
  await expect(page.getByRole("heading", { level: 1, name: "Tu diario" })).toBeVisible();
  await expect(page.getByText("Your first entry")).toBeVisible();
  // Unit 1 is where a new learner is, so the idea is about names and capitals.
  await expect(page.getByRole("heading", { level: 2, name: "Nombres" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Write about this/ })).toBeVisible();
  await expect(page.getByText(/no length to reach and nothing to keep up/)).toBeVisible();
  await expect(page.getByText("Only you can see your journal", { exact: false })).toBeVisible();
  // No list, search or download before there is anything to list.
  await expect(page.getByRole("heading", { name: /Your entries/ })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Download my journal" })).toHaveCount(0);
  await expect(page.getByText(/streak|racha/i)).toHaveCount(0);
  await expectNoSideScroll(page);
});

test("write with a prompt, leave, come back to the draft, save it, edit it, and delete it", async ({ page }) => {
  await page.goto("/journal");
  await hydrated(page);
  await page.getByRole("link", { name: /Write about this/ }).click();
  await expect(page).toHaveURL(/\/journal\/nueva\?prompt=J\.U01$/);
  await expect(page.getByRole("heading", { level: 1, name: "Nombres" })).toBeVisible();
  await hydrated(page);
  await box(page).fill("Ana, Luis");
  await page.getByRole("button", { name: "Type ñ" }).click();
  await expect(box(page)).toHaveValue("Ana, Luisñ");
  await box(page).fill("Ana, Luis, Begoña");
  await expect(page.getByText(/Draft saved at/)).toBeVisible({ timeout: 10_000 });
  await expectNoSideScroll(page);

  // Leaving keeps the draft; it's waiting under Unfinished.
  await page.getByRole("link", { name: /Back to your journal/ }).click();
  await expect(page.getByRole("heading", { name: "Unfinished" })).toBeVisible();
  await page.getByRole("link", { name: /Nombres.*Ana, Luis, Begoña/s }).click();
  await expect(box(page)).toHaveValue("Ana, Luis, Begoña");
  await hydrated(page);
  await box(page).fill("Ana, Luis, Begoña, Toño");
  await page.getByRole("button", { name: "Save entry" }).click();
  await expect(page.getByText("Saved in your journal.")).toBeVisible();
  await expect(page.getByRole("article")).toHaveText("Ana, Luis, Begoña, Toño");

  // Edit: the saved text stays until the change is saved; then it's an earlier version.
  await page.getByRole("button", { name: "Edit" }).click();
  await expect(page.getByRole("button", { name: "Save changes" })).toBeDisabled();
  await box(page).fill("Ana, Luis, Begoña, Toño, Ñoño");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.getByRole("article")).toHaveText("Ana, Luis, Begoña, Toño, Ñoño");
  await page.getByText(/Earlier versions · 1/).click();
  await expect(page.getByText("Ana, Luis, Begoña, Toño", { exact: true })).toBeVisible();

  await page.goto("/journal");
  await expect(page.getByRole("heading", { name: "Your entries · 1" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Download my journal" })).toBeVisible();
  await expect(page.getByText("Write today")).toBeVisible();

  await page.getByRole("link", { name: /Nombres/ }).click();
  await hydrated(page);
  await page.getByRole("button", { name: "Delete this entry" }).click();
  await expect(page.getByText(/can't be undone/)).toBeVisible();
  await page.getByRole("button", { name: "Keep it" }).click();
  await page.getByRole("button", { name: "Delete this entry" }).click();
  await page.getByRole("button", { name: "Yes, delete it" }).click();
  await expect(page).toHaveURL(/\/journal$/);
  await expect(page.getByText("Your first entry")).toBeVisible();
});

test("a free entry can be downloaded", async ({ page }) => {
  await page.goto("/journal");
  await hydrated(page);
  await page.getByRole("link", { name: "Write freely instead" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Escribe libremente" })).toBeVisible();
  await hydrated(page);
  await box(page).fill("Hoy hace sol.");
  await page.getByRole("button", { name: "Save entry" }).click();
  await expect(page.getByText("Saved in your journal.")).toBeVisible();
  await page.goto("/journal");
  await hydrated(page);
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download my journal" }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("sobremesa-diario.txt");
  const text = await (await file.createReadStream()).toArray();
  expect(Buffer.concat(text).toString("utf8")).toContain("Hoy hace sol.");
});

test("a failed save keeps the text on this device and says so plainly", async ({ page }) => {
  await page.goto("/journal/nueva");
  await hydrated(page);
  await page.route("**/_serverFn/**", (route) =>
    route.request().method() === "POST"
      ? route.fulfill({ status: 500, contentType: "text/plain", body: 'Failed query: INSERT INTO journal_entries ... relation "journal_entries"' })
      : route.continue(),
  );
  await box(page).fill("No quiero perder esto.");
  await page.getByRole("button", { name: "Save entry" }).click();
  await expect(page.getByRole("alert")).toContainText("Your text is kept on this device");
  await expect(page.locator("body")).not.toContainText("journal_entries");

  // Reopening the page offers the text back.
  await page.reload();
  await hydrated(page);
  await expect(page.getByText(/This device kept some writing/)).toBeVisible();
  await page.getByRole("button", { name: "Put it back" }).click();
  await expect(box(page)).toHaveValue("No quiero perder esto.");

  // Once saving works again, it goes through.
  await page.unroute("**/_serverFn/**");
  await page.getByRole("button", { name: "Save entry" }).click();
  await expect(page.getByText("Saved in your journal.")).toBeVisible();
});

test("an entry that isn't yours (or doesn't exist) is simply not here", async ({ page }) => {
  await page.goto("/journal/00000000-0000-4000-8000-000000000000");
  await expect(page.getByRole("heading", { name: "This entry isn't here" })).toBeVisible();
  await page.goto("/journal/not-an-id");
  await expect(page.getByRole("heading", { name: "This entry isn't here" })).toBeVisible();
});

test("the journal list shows a friendly screen when it can't load", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await page.route("**/_serverFn/**", (route) => route.fulfill({ status: 500, contentType: "text/plain", body: "Failed query: SELECT FROM journal_entries" }));
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Journal" }).click();
  await expect(page.getByRole("heading", { name: "We couldn't open your journal just now." })).toBeVisible();
  await expect(page.locator("body")).not.toContainText("SELECT");
  await page.unroute("**/_serverFn/**");
  await page.getByRole("button", { name: "Try again" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Tu diario" })).toBeVisible();
});
