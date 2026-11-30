// Lesson audio in a real browser, with fake reviewed clips (a short tone, see
// tests/fixtures/audio): letter names play from the grid; a listening step
// must be heard before it's answered and is saved as dictation; when the audio
// fails the learner can read instead; a step whose clip is still a draft
// stays the written version.
import { readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

const tone = readFileSync(path.resolve(import.meta.dirname, "../fixtures/audio/tone.mp3"));

async function hydrated(page: Page) {
  await page.waitForFunction(() => {
    const root = document.querySelector("main");
    return Boolean(root && Object.keys(root).some((k) => k.startsWith("__react")));
  });
}

async function next(page: Page) {
  await page.getByRole("button", { name: /^(Continue|Saving)/ }).click();
}

test("listening steps: hear, answer, fall back to reading", async ({ page }) => {
  const played: string[] = [];
  await page.route("**/audio/a/*.mp3", async (route) => {
    const url = route.request().url();
    played.push(url);
    // The clip for «ele» fails, as if offline.
    if (url.endsWith("00000000000000000003.mp3")) return route.abort("internetdisconnected");
    return route.fulfill({ status: 200, contentType: "audio/mpeg", body: tone });
  });

  await page.goto("/leccion/u01-l02");
  await hydrated(page);

  // The letter grid: a speaker button for a name that has reviewed audio, none without.
  const jotaButton = page.getByRole("button", { name: "Listen: jota" });
  await expect(jotaButton).toBeVisible();
  await expect(page.getByRole("button", { name: "Listen: efe" })).toHaveCount(0);
  await jotaButton.click();
  await expect.poll(() => played.some((u) => u.endsWith("00000000000000000001.mp3"))).toBe(true);
  await next(page);
  await next(page);

  // Three multiple-choice questions.
  for (const [name, key] of [["jota", "2"], ["ge", "3"], ["hache", "3"]]) {
    await expect(page.getByRole("heading", { name: `Which letter is called ${name}?` })).toBeVisible();
    await page.keyboard.press(key);
    await page.getByRole("button", { name: "Check" }).click();
    await next(page);
  }

  // «jota»: the listening version, with no written name on screen.
  await expect(page.getByRole("heading", { name: /Escucha the name of a letter/ })).toBeVisible();
  await expect(page.locator("main").getByText("jota", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Computer-generated Mexican Spanish voice")).toBeVisible();
  await page.getByPlaceholder("one letter").fill("j");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Press Listen first")).toBeVisible();
  await page.getByRole("button", { name: "Listen", exact: true }).click();
  await expect(page.getByRole("button", { name: "Listen again" })).toBeVisible();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expect(page.getByText("You heard:")).toBeVisible();
  await expect(page.getByText(/Saved as evidence/)).toBeVisible();
  await next(page);

  // «ele»: the audio fails, so the learner reads instead.
  await page.getByRole("button", { name: "Listen", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("The audio didn't play");
  await page.getByRole("button", { name: /Read it instead/ }).click();
  await expect(page.getByRole("heading", { name: /letter with this name/ })).toBeVisible();
  await expect(page.getByText("ele", { exact: true })).toBeVisible();
  await expect(page.getByText(/saved as reading practice/)).toBeVisible();
  await page.getByPlaceholder("one letter").fill("l");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expect(page.getByText("You heard:")).toHaveCount(0);
  await next(page);

  // «efe»: its clip is only a draft, so this step is the written version.
  await expect(page.getByText(/audio for this step is still being checked/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Listen", exact: true })).toHaveCount(0);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});
