// The lesson player in a real browser: start a lesson, leave mid-way, open it
// on "another device" (a new browser with the same learner cookie) and
// continue at the same activity, then finish it.
import { expect, test, type Page } from "@playwright/test";

const PAPER = "rgb(244, 236, 224)";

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

async function next(page: Page) {
  await page.getByRole("button", { name: /^(Continue|Saving)/ }).click();
}

test("home and the unit page point to the first lesson", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Start lesson 1/ })).toBeVisible();
  await page.goto("/unidad/u01");
  await expect(page.getByRole("heading", { name: "Alfabeto y escritura en español" })).toBeVisible();
  await expect(page.getByText("0 of 10 finished")).toBeVisible();
  await expectNoSideScroll(page);
});

test("a lesson pauses and resumes on another device, then finishes", async ({ page, browser }) => {
  await page.goto("/leccion/u01-l01");
  await hydrated(page);
  // Full screen, warm paper, no site header.
  expect(await page.locator("main").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(PAPER);
  await expect(page.getByRole("link", { name: /Leave the lesson/ })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Hola. Me llamo Lupe." })).toBeVisible();
  await expectNoSideScroll(page);
  await next(page);

  // A wrong answer gets the right one and a reason.
  await expect(page.getByRole("heading", { name: /How many letters/ })).toBeVisible();
  await page.getByText("26", { exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/26 is English/)).toBeVisible();
  await expect(page.getByText(/doesn't count toward mastery/)).toBeVisible();
  await next(page);

  // Multiple choice by keyboard.
  await expect(page.getByRole("heading", { name: /Which of these letters/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);

  // Leave: everything so far is saved.
  await expect(page.getByRole("heading", { name: "The ñ is not decoration" })).toBeVisible();
  await page.getByRole("link", { name: /Leave the lesson/ }).click();
  await expect(page.getByText("Pick up where you left off")).toBeVisible();

  // Another device with the same learner.
  const cookies = await page.context().cookies();
  const other = await browser.newContext();
  await other.addCookies(cookies);
  const page2 = await other.newPage();
  await page2.goto("/leccion/u01-l01");
  await hydrated(page2);
  await expect(page2.getByText("Welcome back")).toBeVisible();
  await expect(page2.getByRole("heading", { name: "The ñ is not decoration" })).toBeVisible();
  await next(page2);

  await page2.getByText("it's a different word").click();
  await page2.getByRole("button", { name: "Check" }).click();
  await next(page2);

  // Typing ñ with the on-screen key; the answer counts as evidence.
  await expect(page2.getByText("m  n  _  o  p")).toBeVisible();
  await page2.getByRole("button", { name: "Type ñ" }).click();
  await page2.getByRole("button", { name: "Check" }).click();
  await expect(page2.getByText(/Saved as evidence/)).toBeVisible();
  await next(page2);

  await page2.getByPlaceholder("one letter").fill("d");
  await page2.keyboard.press("Enter");
  await expect(page2.getByText("¡Muy bien!")).toBeVisible();
  await page2.keyboard.press("Enter");

  await page2.getByPlaceholder("one letter").fill("y");
  await page2.getByRole("button", { name: "Check" }).click();
  await next(page2);

  await page2.getByText("twice").click();
  await page2.getByRole("button", { name: "Check" }).click();
  await next(page2);

  await expect(page2.getByRole("heading", { name: "Lo que aprendiste" })).toBeVisible();
  await page2.getByRole("button", { name: "Finish the lesson" }).click();
  await expect(page2.getByText("Lección terminada")).toBeVisible();
  await expect(page2.getByRole("link", { name: /Next: Los nombres de las letras/ })).toBeVisible();
  await expectNoSideScroll(page2);

  await page2.goto("/unidad/u01");
  await expect(page2.getByText("1 of 10 finished")).toBeVisible();
  await expect(page2.getByRole("heading", { name: "Los nombres de las letras: de la A a la M" })).toBeVisible();
  await other.close();
});

test("spelling a name with Mexican letter names", async ({ page }) => {
  await page.goto("/leccion/u01-l09");
  await hydrated(page);
  // A gentle note, not a lock: earlier lessons aren't finished.
  await expect(page.getByText(/Starting here is fine too/)).toBeVisible();
  // Answer through to the spelling activities.
  const pick = async (heading: RegExp, option: string) => {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await next(page);
  };
  await next(page);
  await pick(/What does ¿Cómo se escribe\? mean/, "How do you spell it?");
  await pick(/Complete the conversation/, "Me llamo");
  await expect(page.getByText("Ele, u, pe, e.")).toBeVisible();
  await pick(/Complete the conversation/, "¿Cómo se escribe?");
  for (const name of ["Hugo", "Toño", "Carlos"]) {
    await page.getByPlaceholder("the name").fill(name);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  // Own name: the spelling must match it.
  await page.getByPlaceholder("your first name").fill("Ana");
  await page.getByPlaceholder("ve chica, a, ele…").fill("a, ene, a");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  // Javier, with ve chica.
  await page.getByPlaceholder("ve chica, a, ele…").fill("jota, a, ve chica, i, e, ere");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("an unknown lesson shows a friendly page", async ({ page }) => {
  await page.goto("/leccion/u09-l99");
  await expect(page.getByRole("heading", { name: "No lesson at this address" })).toBeVisible();
});

test("Unit 2: a pronunciation-guide step is spelled and recorded as writing, not dictation", async ({ page }) => {
  await page.goto("/unidad/u02");
  await expect(page.getByRole("heading", { name: "Vocales y sonidos de las consonantes" })).toBeVisible();
  await expect(page.getByText("0 of 11 finished")).toBeVisible();
  await expectNoSideScroll(page);

  await page.goto("/leccion/u02-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Five vowels, five sounds" })).toBeVisible();
  await next(page);
  for (const [heading, key] of [[/in mesa is/, "1"], [/written «ee»/, "3"], [/starts with/, "1"]] as const) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.keyboard.press(key);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  // «meh» → me: the guide is shown, marked as the reading version.
  await expect(page.getByText("«meh»")).toBeVisible();
  await expect(page.getByText("Pronunciation guide")).toBeVisible();
  await expect(page.getByText(/Reading version/)).toBeVisible();
  await page.getByRole("textbox").fill("mi");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/would be «mee»/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 3 says which lessons wait for recorded audio", async ({ page }) => {
  await page.goto("/unidad/u03");
  await expect(page.getByRole("heading", { name: "Pronunciación y reconocimiento auditivo" })).toBeVisible();
  await expect(page.getByText(/arrive with recorded Mexican voices/)).toBeVisible();
  await expect(page.getByText("0 of 2 finished")).toBeVisible();
  await expectNoSideScroll(page);
});

test("lesson work shows on Progreso as a study day, unit by unit", async ({ page }) => {
  await page.goto("/yo/progreso");
  await expect(page.getByRole("heading", { name: /Nothing recorded/ })).toBeVisible();

  await page.goto("/leccion/u01-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Hola. Me llamo Lupe." })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /How many letters/ })).toBeVisible();
  await page.getByText("27", { exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();

  await page.goto("/yo/progreso");
  await expect(page.getByRole("heading", { name: /0 lessons finished/ })).toBeVisible();
  await expect(page.getByText("Today counts")).toBeVisible();
  await expect(page.getByText("1 answer this week", { exact: true })).toBeVisible();
  const lessons = page.getByRole("region", { name: "Lessons" });
  await expect(lessons.getByText("Alfabeto y escritura en español")).toBeVisible();
  await expect(lessons.getByText("under way")).toBeVisible();
  await expect(page.getByRole("link", { name: /Browse the word decks/ })).toBeVisible();
  // No deck figures that would read as a 0% score.
  await expect(page.getByText("Acierto")).toHaveCount(0);
  await expectNoSideScroll(page);
});

test("Unit 6: a word without its el/la still counts, with a note", async ({ page }) => {
  await page.goto("/unidad/u06");
  await expect(page.getByRole("heading", { name: "Vocabulario cotidiano fundamental" })).toBeVisible();
  await expect(page.getByText("0 of 12 finished")).toBeVisible();

  await page.goto("/leccion/u06-l08");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Lupe's house on a video call" })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: "Hay: there is, there are" })).toBeVisible();
  await next(page);
  for (const [heading, key] of [[/Hay dos sillas/, "1"], [/Which is right/, "1"], [/Complete with a tile/, "1"]] as const) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.keyboard.press(key);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await expect(page.getByRole("heading", { name: /The kitchen/ })).toBeVisible();
  await page.getByRole("textbox").fill("cocina");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expect(page.getByText(/Learn it with its article/)).toBeVisible();
  await expect(page.getByText(/Saved as evidence/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 7: a word's job can be answered in plain words", async ({ page }) => {
  await page.goto("/unidad/u07");
  await expect(page.getByRole("heading", { name: "Categorías y estructura de las palabras" })).toBeVisible();
  await expect(page.getByText("0 of 11 finished")).toBeVisible();

  await page.goto("/leccion/u07-l10");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "The jobs, all together" })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: "Words change form, and sometimes job" })).toBeVisible();
  await next(page);
  // Guided first, with the table in view (GU), then on their own.
  await expect(page.getByRole("heading", { name: /With the table in front of you/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /what job does café do/ })).toBeVisible();
  await page.getByRole("textbox").fill("it describes the dog");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 8: the article is the objective now", async ({ page }) => {
  await page.goto("/unidad/u08");
  await expect(page.getByRole("heading", { name: "Artículos, sustantivos, género y número" })).toBeVisible();
  await expect(page.getByText("0 of 10 finished")).toBeVisible();

  await page.goto("/leccion/u08-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "A few very common exceptions" })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: "El agua is feminine" })).toBeVisible();
  await next(page);
  for (const [heading, key] of [[/strong syllable is A/, "1"], [/strong syllable is BUE/, "1"], [/Which is right/, "1"], [/the motorbike/, "2"]] as const) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.keyboard.press(key);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await expect(page.getByRole("heading", { name: /The day/ })).toBeVisible();
  await page.getByRole("textbox").fill("la día");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/think of/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 9: adjectives, with a regional word kept right", async ({ page }) => {
  await page.goto("/unidad/u09");
  await expect(page.getByRole("heading", { name: "Adjetivos y concordancia" })).toBeVisible();
  await expect(page.getByText("0 of 8 finished")).toBeVisible();

  await page.goto("/leccion/u09-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Three backpacks" })).toBeVisible();
  await next(page);
  for (const heading of [/which word says what the cat is like/, /describes…/]) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.keyboard.press("1");
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  for (const [heading, answer] of [[/the pencil is yellow/, "amarillo"], [/the book is green/, "verde"]] as const) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.getByRole("textbox").fill(answer);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await expect(page.getByRole("heading", { name: /the dog is brown/ })).toBeVisible();
  await page.getByRole("textbox").fill("marrón");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expect(page.getByText(/Right in Spain/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 10: tú or usted, and the accent mark on él", async ({ page }) => {
  await page.goto("/unidad/u10");
  await expect(page.getByRole("heading", { name: "Verbos, infinitivos y pronombres básicos" })).toBeVisible();
  await expect(page.getByText("0 of 14 finished")).toBeVisible();

  await page.goto("/leccion/u10-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /Who: yo, tú, usted/ })).toBeVisible();
  await next(page);
  for (const [heading, key] of [[/girl of about eight/, "1"], [/man you don't know/, "1"], [/waiter/, "1"], [/Your brother/, "2"], [/doctor at the clinic/, "1"], [/Luis/, "1"]] as const) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.keyboard.press(key);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await expect(page.getByRole("heading", { name: /Dr\. Ruiz \(a woman\)/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Talking about Lupe/ })).toBeVisible();
  await page.getByRole("textbox").fill("ella");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Mr. Ramírez/ })).toBeVisible();
  await page.getByRole("textbox").fill("el");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/takes the accent mark/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 11: a question word needs its accent mark", async ({ page }) => {
  await page.goto("/unidad/u11");
  await expect(page.getByRole("heading", { name: "Patrones gramaticales fundamentales" })).toBeVisible();
  await expect(page.getByText("0 of 13 finished")).toBeVisible();

  await page.goto("/leccion/u11-l05");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /Question word, then the verb/ })).toBeVisible();
  await next(page);
  for (const heading of [/What was the question/, /vives\? —En Querétaro/, /Which is right/, /estudias español/, /hermanas tienes/]) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.keyboard.press("1");
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await expect(page.getByRole("heading", { name: /Me llamo Rosa/ })).toBeVisible();
  await page.getByRole("textbox").fill("¿Cómo te llamas?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /colonia Roma/ })).toBeVisible();
  await page.getByRole("textbox").fill("¿Donde vives?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/question words take an accent mark/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 12: telling the time, and a first text written in a text box", async ({ page }) => {
  await page.goto("/unidad/u12");
  await expect(page.getByRole("heading", { name: "Construcción guiada de frases y oraciones" })).toBeVisible();
  await expect(page.getByText("0 of 13 finished")).toBeVisible();

  await page.goto("/leccion/u12-l03");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /Es la una, son las dos/ })).toBeVisible();
  await next(page);
  for (const heading of [/1:00/, /3:00/, /cuarto para las tres/, /A qué hora es la clase/]) {
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page.keyboard.press("1");
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await expect(page.getByText("4:15", { exact: true })).toBeVisible();
  await page.getByRole("textbox").fill("Son las cuatro y cuarto.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByText("1:30", { exact: true })).toBeVisible();
  await page.getByRole("textbox").fill("Son la una y media.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/One o'clock is singular/)).toBeVisible();

  await page.goto("/leccion/u12-l12");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /Your first text/ })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Where does the comma go/ })).toBeVisible();
  await page.keyboard.press("1");
  await page.getByRole("button", { name: "Check" }).click();
  await next(page);
  const words = page.getByRole("group", { name: "Words to place" });
  for (const item of ["¡Hola!", "Me llamo Sam y soy de Canadá.", "Tengo treinta y dos años.", "Vivo en Querétaro."]) {
    await words.getByRole("button", { name: item, exact: true }).click();
  }
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  for (const sentence of [
    "Me llamo Dana y soy de Oregón.",
    "Tengo veintiocho años.",
    "Vivo en Oaxaca.",
    "Trabajo en un café.",
    "Me gusta cocinar porque es divertido.",
    "Los domingos camino en el parque.",
  ]) {
    await page.getByRole("textbox").fill(sentence);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await expect(page.getByRole("heading", { name: /Now your whole text/ })).toBeVisible();
  const box = page.locator("textarea");
  await expect(box).toBeVisible();
  await box.fill(
    "¡Hola! Me llamo Dana y soy de Oregón.\nTengo veintiocho años. Vivo en Oaxaca con mi novio en un depa pequeño. Trabajo en un café. Me gusta mucho cocinar, pero no me gusta lavar los platos. Los domingos camino en el parque. ¡Saludos!",
  );
  await expect(page.getByText("43 words")).toBeVisible();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 13: a transcript to read, and open answers in English or Spanish", async ({ page }) => {
  await page.goto("/unidad/u13");
  await expect(page.getByRole("heading", { name: "Comprensión auditiva y lectura cotidiana" })).toBeVisible();
  await expect(page.getByText("0 of 14 finished")).toBeVisible();

  await page.goto("/leccion/u13-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /The big picture, then the details/ })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Who are these people/ })).toBeVisible();
  await expect(page.getByText(/Me llamo Rodrigo Martínez/)).toBeVisible();
  await page.keyboard.press("1");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.keyboard.press("1");
  await page.getByRole("button", { name: "Check" }).click();
  await next(page);
  await expect(page.getByRole("heading", { name: /todos me ___ Fer|todos me/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Where is Rodrigo from/ })).toBeVisible();
  await page.getByRole("textbox").fill("Ciudad de México");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/That's where he lives/)).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Where does Rodrigo live/ })).toBeVisible();
  await page.getByRole("textbox").fill("in Mexico City");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
});

test("Unit 14: tú or usted, checked in the learner's own questions", async ({ page }) => {
  await page.goto("/unidad/u14");
  await expect(page.getByRole("heading", { name: "Expresión oral y escrita básica" })).toBeVisible();
  await expect(page.getByText("0 of 14 finished")).toBeVisible();

  await page.goto("/leccion/u14-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /Your answers stay; your questions change/ })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /En qué le puedo ayudar/ })).toBeVisible();
  await page.keyboard.press("1");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /where she's from/ })).toBeVisible();
  const words = page.getByRole("group", { name: "Words to place" });
  for (const item of ["¿De", "dónde", "es", "usted?"]) {
    await words.getByRole("button", { name: item, exact: true }).click();
  }
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /ask her name/ })).toBeVisible();
  await page.getByRole("textbox").fill("¿Cómo te llamas?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/That's for a friend/)).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /ask where they're from/ })).toBeVisible();
  await page.getByRole("textbox").fill("¿De dónde eres?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
});

test("Unit 15: answer and ask back, in the right register", async ({ page }) => {
  await page.goto("/unidad/u15");
  await expect(page.getByRole("heading", { name: "Español mexicano cotidiano y contexto cultural" })).toBeVisible();
  await expect(page.getByText("0 of 12 finished")).toBeVisible();

  await page.goto("/leccion/u15-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /A greeting, not a health check/ })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /passes you in the hallway/ })).toBeVisible();
  await page.keyboard.press("1");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Aquí nomás/ })).toBeVisible();
  await page.keyboard.press("1");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Your older neighbour: / })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Doña Carmen, your older neighbour/ })).toBeVisible();
  await page.getByRole("textbox").fill("Bien, gracias, ¿y tú?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/With an older neighbour/)).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Your friend Toño/ })).toBeVisible();
  await page.getByRole("textbox").fill("Aquí nomás, ¿y tú?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
});

test("Unit 16: A2 opens with reflexive verbs, the pronoun matched to the person", async ({ page }) => {
  await page.goto("/unidad/u16");
  await expect(page.getByRole("heading", { name: "Mi rutina" })).toBeVisible();
  await expect(page.getByText("0 of 9 finished")).toBeVisible();

  await page.goto("/leccion/u16-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /When you do it to yourself/ })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /In which one do you wash yourself/ })).toBeVisible();
  await page.keyboard.press("1");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Mi hermano ___ levanta/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/is for you. For your brother/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 17: the boot, with nosotros outside it", async ({ page }) => {
  await page.goto("/unidad/u17");
  await expect(page.getByRole("heading", { name: "Lo que puedo y quiero" })).toBeVisible();
  await expect(page.getByText("0 of 8 finished")).toBeVisible();

  await page.goto("/leccion/u17-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /The e → ie boot/ })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /ir a Oaxaca/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/is outside the boot: pensamos/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 18: the phone the Mexican way, other countries' forms labelled", async ({ page }) => {
  await page.goto("/unidad/u18");
  await expect(page.getByRole("heading", { name: "¿Qué estás haciendo?" })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u18-l03");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "¿Bueno?", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /most people in Mexico say/ })).toBeVisible();
  await page.keyboard.press("3");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/Correct Spanish, used in Spain/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 19: qué or cuál, with the Mexican cuál + noun labelled", async ({ page }) => {
  await page.goto("/unidad/u19");
  await expect(page.getByRole("heading", { name: "Comparar" })).toBeVisible();
  await expect(page.getByText("0 of 8 finished")).toBeVisible();

  await page.goto("/leccion/u19-l05");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "¿Qué o cuál?", exact: true })).toBeVisible();
  await expect(page.getByText(/In Mexico you'll hear/)).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /es tu dirección/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/Asking for a piece of information/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 20: an event takes place with ser", async ({ page }) => {
  await page.goto("/unidad/u20");
  await expect(page.getByRole("heading", { name: "Mi gente" })).toBeVisible();
  await expect(page.getByText("0 of 8 finished")).toBeVisible();

  await page.goto("/leccion/u20-l05");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "La fiesta es en casa de Ana", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /La fiesta ___ en casa/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/A party is an event/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 21: the accent mark that changes hablo into habló", async ({ page }) => {
  await page.goto("/unidad/u21");
  await expect(page.getByRole("heading", { name: "¿Ya comiste?" })).toBeVisible();
  await expect(page.getByText("0 of 8 finished")).toBeVisible();

  await page.goto("/leccion/u21-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Hablo o habló", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Ella ___ aquí el año pasado/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/= I work/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 22: irregular stems take no accent mark", async ({ page }) => {
  await page.goto("/unidad/u22");
  await expect(page.getByRole("heading", { name: "Fui, hice, tuve" })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u22-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /^Hice, tuve, estuve/ })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /una reunión larga/ })).toBeVisible();
  await page.keyboard.press("3");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/These endings have no accent mark/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 23: only -ir verbs change in the past, and only él and ellos", async ({ page }) => {
  await page.goto("/unidad/u23");
  await expect(page.getByRole("heading", { name: "De viaje" })).toBeVisible();
  await expect(page.getByText("0 of 9 finished")).toBeVisible();

  await page.goto("/leccion/u23-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Pidió, durmió, se sintió", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /El mesero nos ___ rápido/ })).toBeVisible();
  await page.keyboard.press("1");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/Servir.*él.*sirvió/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 24: the imperfect for what you used to do", async ({ page }) => {
  await page.goto("/unidad/u24");
  await expect(page.getByRole("heading", { name: "Cuando era niño" })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u24-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "What you used to do", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Todos los días ___ a la escuela/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 25: phase verbs keep their little word", async ({ page }) => {
  await page.goto("/unidad/u25");
  await expect(page.getByRole("heading", { name: "Vidas" })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u25-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Four useful verb pairs", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Empecé ___ estudiar español en enero/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/Starting takes/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 26: lo, la, los, las replace what was already named", async ({ page }) => {
  await page.goto("/unidad/u26");
  await expect(page.getByRole("heading", { name: "Lo quiero, lo compro" })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u26-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "No lo repitas", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /La compré en el tianguis/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 27: what thing or to whom", async ({ page }) => {
  await page.goto("/unidad/u27");
  await expect(page.getByRole("heading", { name: "Le escribo, le doy" })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u27-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "¿Qué cosa o a quién?", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Para mi mamá: ___ compré flores/ })).toBeVisible();
  await page.keyboard.press("3");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/A quién: \*?le/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 28: commands, and the stem change stays", async ({ page }) => {
  await page.goto("/unidad/u28");
  await expect(page.getByRole("heading", { name: "Hazlo así" })).toBeVisible();
  await expect(page.getByText("0 of 8 finished")).toBeVisible();

  await page.goto("/leccion/u28-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "La forma de él", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Tienes que llamar a tu mamá/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 29: errands and appointments, read in context", async ({ page }) => {
  await page.goto("/unidad/u29");
  await expect(page.getByRole("heading", { name: "Citas y trámites" })).toBeVisible();
  await expect(page.getByText("0 of 8 finished")).toBeVisible();

  await page.goto("/leccion/u29-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Pendientes de la semana", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /where is dialogue 1/ })).toBeVisible();
  await expect(page.getByText(/¿Me da su receta, por favor?/)).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 30: ads with se, read as a block", async ({ page }) => {
  await page.goto("/unidad/u30");
  await expect(page.getByRole("heading", { name: "Avisos, mensajes y recados" })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u30-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Anuncios con «se»", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Se vende bici/ })).toBeVisible();
  await page.keyboard.press("2");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 31: the A2 level check is offered skill by skill", async ({ page }) => {
  await page.goto("/unidad/u31");
  await expect(page.getByRole("heading", { name: "Comprobación de nivel A2" })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u31-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /What you can do at A2, skill by skill/ })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /beginners' classes/ })).toBeVisible();
  await expect(page.getByText(/Principiantes: martes y jueves/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 32: B1 opens with Toño's story", async ({ page }) => {
  await page.goto("/unidad/u32");
  await expect(page.getByRole("heading", { name: "Te cuento lo que pasó" })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u32-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Toño cuenta su viaje", exact: true })).toBeVisible();
  await expect(page.getByText(/Era diciembre y hacía un frío tremendo/)).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Ordena/ })).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 33: soler, and doña Chayo's neighbourhood", async ({ page }) => {
  await page.goto("/unidad/u33");
  await expect(page.getByRole("heading", { name: "Antes y ahora" })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u33-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Soler + infinitivo", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("Suelo de comer a las tres");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 34: the present perfect, and Mexico's preterite for today", async ({ page }) => {
  await page.goto("/unidad/u34");
  await expect(page.getByRole("heading", { name: "Lo que he vivido" })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u34-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Haber + participio", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("hemos");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 35: the accidental se agrees with the thing", async ({ page }) => {
  await page.goto("/unidad/u35");
  await expect(page.getByRole("heading", { name: "¡No me digas!" })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u35-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Se me cayó", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("Se me perdió las llaves");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 36: the B1.1 course check opens with its comprehension part", async ({ page }) => {
  await page.goto("/unidad/u36");
  await expect(page.getByRole("heading", { name: "Noticias de la colonia" })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u36-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Lo que puedes hacer al terminar B1.1", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("heading", { name: /Parte 1/ })).toBeVisible();
  await expect(page.getByText(/estaba viendo el fútbol/)).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 37: the future keeps its accent mark", async ({ page }) => {
  await page.goto("/unidad/u37");
  await expect(page.getByRole("heading", { name: "Lo que vendrá" })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u37-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "El futuro", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("hablaré");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 38: the conditional from the future's stem", async ({ page }) => {
  await page.goto("/unidad/u38");
  await expect(page.getByRole("heading", { name: "Yo que tú" })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u38-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "El condicional", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("tendría");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 39: an opinion needs its que", async ({ page }) => {
  await page.goto("/unidad/u39");
  await expect(page.getByRole("heading", { name: "Creo que…" })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u39-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Dar tu opinión", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("que");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 40: the que never disappears", async ({ page }) => {
  await page.goto("/unidad/u40");
  await expect(page.getByRole("heading", { name: "El lugar donde vivo" })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u40-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Que une dos ideas", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("Tengo una vecina hace tamales");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 41: the B1.2 course check opens with its comprehension part", async ({ page }) => {
  await page.goto("/unidad/u41");
  await expect(page.getByRole("heading", { name: "Trabajo y estudios" })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u41-l05");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Lo que puedes hacer al terminar B1.2", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByText(/semana laboral de cuatro días/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 42: the subjunctive starts from yo", async ({ page }) => {
  await page.goto("/unidad/u42");
  await expect(page.getByRole("heading", { name: "Ojalá" })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u42-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Una forma que ya conoces", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("tena");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 43: recommendations take the subjunctive", async ({ page }) => {
  await page.goto("/unidad/u43");
  await expect(page.getByRole("heading", { name: "Te recomiendo que", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u43-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Cuando quieres que otro haga algo", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("descansas");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 44: feelings about others take the subjunctive", async ({ page }) => {
  await page.goto("/unidad/u44");
  await expect(page.getByRole("heading", { name: "Me alegra que", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u44-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Lo que hacen los demás", exact: true })).toBeVisible();
  await next(page);
  await page.getByText("que te vea", { exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 45: negative commands and two pronouns", async ({ page }) => {
  await page.goto("/unidad/u45");
  await expect(page.getByRole("heading", { name: "No lo hagas", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u45-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "No + subjuntivo", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("habla");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 46: passing on messages, and the B1.3 course check", async ({ page }) => {
  await page.goto("/unidad/u46");
  await expect(page.getByRole("heading", { name: "Trámites y consultas", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u46-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Repetir lo que dice otro", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("estoy");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();

  await page.goto("/leccion/u46-l05");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Lo que puedes hacer al terminar B1.3", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByText(/casi no puedo tragar/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 47: the B1 level check opens skill by skill", async ({ page }) => {
  await page.goto("/unidad/u47");
  await expect(page.getByRole("heading", { name: "Comprobación de nivel B1", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u47-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "What you can do at B1, skill by skill", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByText(/San Miguel de los Pinos/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 48: para que takes the subjunctive", async ({ page }) => {
  await page.goto("/unidad/u48");
  await expect(page.getByRole("heading", { level: 1, name: "Para que", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u48-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Comprobación", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("pierdes");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/always takes the subjunctive/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 49: cuando + subjunctive for what hasn't happened yet", async ({ page }) => {
  await page.goto("/unidad/u49");
  await expect(page.getByRole("heading", { level: 1, name: "Cuando llegues", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u49-l05");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Comprobación", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("termine");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/It's a habit/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 50: aunque + subjunctive for what is only possible", async ({ page }) => {
  await page.goto("/unidad/u50");
  await expect(page.getByRole("heading", { level: 1, name: "Aunque", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u50-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Comprobación", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("hace");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/only possible/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 51: busco a alguien que + subjunctive", async ({ page }) => {
  await page.goto("/unidad/u51");
  await expect(page.getByRole("heading", { level: 1, name: "Busco a alguien que", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u51-l02");
  await hydrated(page);
  await next(page);
  await page.getByText("sabe", { exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/subjunctive: sepa/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 52: no creo que + subjunctive", async ({ page }) => {
  await page.goto("/unidad/u52");
  await expect(page.getByRole("heading", { level: 1, name: "Dudo que", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u52-l01");
  await hydrated(page);
  await next(page);
  await page.getByText("llueve", { exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/subjunctive: llueva/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 53: the B2.1 course check opens with its comprehension part", async ({ page }) => {
  await page.goto("/unidad/u53");
  await expect(page.getByRole("heading", { level: 1, name: "El debate", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u53-l05");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Lo que puedes hacer al terminar B2.1", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByText(/semana laboral de cuatro días/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 54: never the conditional after si", async ({ page }) => {
  await page.goto("/unidad/u54");
  await expect(page.getByRole("heading", { level: 1, name: "Si tuviera", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u54-l05");
  await hydrated(page);
  await next(page);
  await page.getByRole("textbox").fill("podría");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/never the conditional/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 55: a past main verb takes the imperfect subjunctive", async ({ page }) => {
  await page.goto("/unidad/u55");
  await expect(page.getByRole("heading", { level: 1, name: "Quería que", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u55-l04");
  await hydrated(page);
  await next(page);
  await page.getByRole("textbox").fill("aprenda");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/subjunctive goes to the past/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 56: the past perfect for what came first", async ({ page }) => {
  await page.goto("/unidad/u56");
  await expect(page.getByRole("heading", { level: 1, name: "Ya había salido", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u56-l01");
  await hydrated(page);
  await next(page);
  await page.getByText("fueron", { exact: true }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/before you arrived/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 57: si hubiera, never si habría", async ({ page }) => {
  await page.goto("/unidad/u57");
  await expect(page.getByRole("heading", { level: 1, name: "Si hubiera sabido", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u57-l01");
  await hydrated(page);
  await next(page);
  await page.getByRole("textbox").fill("Si habría tenido tiempo, habría ido");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/never \*?habría/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 58: a guess about the past is not the future", async ({ page }) => {
  await page.goto("/unidad/u58");
  await expect(page.getByRole("heading", { level: 1, name: "Habrá sido", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u58-l01");
  await hydrated(page);
  await next(page);
  await page.locator("label", { hasText: "Saldrán" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/already happened: \*?habrán salido/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 59: telling it later, the tense moves back", async ({ page }) => {
  await page.goto("/unidad/u59");
  await expect(page.getByRole("heading", { level: 1, name: "Me dijo que", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u59-l01");
  await hydrated(page);
  await next(page);
  await page.locator("label", { hasText: "Dijo que iría el sábado." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("tiene");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/the tense moves back/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 60: with se, the verb agrees with the thing", async ({ page }) => {
  await page.goto("/unidad/u60");
  await expect(page.getByRole("heading", { level: 1, name: "Se dice", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u60-l01");
  await hydrated(page);
  await next(page);
  await page.getByRole("textbox").fill("Se venden casas");
  await page.getByRole("button", { name: "Check" }).click();
  await next(page);
  await page.getByRole("textbox").fill("Se rentan cuartos para estudiantes");
  await page.getByRole("button", { name: "Check" }).click();
  await next(page);
  await page.getByRole("textbox").fill("necesita");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/agrees with the thing/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 61: a formal email opens with a colon", async ({ page }) => {
  await page.goto("/unidad/u61");
  await expect(page.getByRole("heading", { level: 1, name: "Estimado señor", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u61-l01");
  await hydrated(page);
  await next(page);
  await expect(page.getByRole("heading", { name: /Ordena el correo/ })).toBeVisible();
  await page.goto("/leccion/u61-l02");
  await hydrated(page);
  await next(page);
  await page.getByRole("textbox").fill("Le escribo para pedir información sobre el envío del Lunes");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/Days of the week are lower case/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 62: lo cual comments on the whole idea", async ({ page }) => {
  await page.goto("/unidad/u62");
  await expect(page.getByRole("heading", { level: 1, name: "Noticias y televisión", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 8 finished")).toBeVisible();

  await page.goto("/leccion/u62-l01");
  await hydrated(page);
  await next(page);
  await page.getByRole("textbox").fill("que");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/To comment on the whole idea/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 63: vosotros is understood and answered with ustedes", async ({ page }) => {
  await page.goto("/unidad/u63");
  await expect(page.getByRole("heading", { level: 1, name: "El español en el mundo", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u63-l01");
  await hydrated(page);
  await next(page);
  await page.getByRole("textbox").fill("¿Ustedes vienen?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/Ustedes vienen/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 64: the B2 level check opens skill by skill", async ({ page }) => {
  await page.goto("/unidad/u64");
  await expect(page.getByRole("heading", { name: "Comprobación de nivel B2", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u64-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "What you can do at B2, skill by skill", exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByText(/Ramón Treviño/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 65: near-synonyms, with the calque caught", async ({ page }) => {
  await page.goto("/unidad/u65");
  await expect(page.getByRole("heading", { name: "Palabras casi iguales", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u65-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Palabras que van juntas", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Cometí un error." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("hizo");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/Hacer una pregunta/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 66: no es que takes the subjunctive, and el hecho de que + indicative is accepted", async ({ page }) => {
  await page.goto("/unidad/u66");
  await expect(page.getByRole("heading", { name: "El subjuntivo que cambia el sentido", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u66-l03");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Negar la explicación, dar la verdadera", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("quiero");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/no es que no quiera/).first()).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("sea");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("hay");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/Accepted: with the indicative/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 67: the future after dijo is caught, and the long story takes up to 6,000 characters", async ({ page }) => {
  await page.goto("/unidad/u67");
  await expect(page.getByRole("heading", { name: "Concordancia de tiempos", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u67-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Un punto de referencia en el pasado", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "se había ido" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Después de decirlo." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await next(page);
  await page.getByRole("textbox").fill("vendrá");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/moves back to/).first()).toBeVisible();

  await page.goto("/leccion/u67-l03");
  await hydrated(page);
  await next(page);
  const steps = ["Situación y fondo", "Lo que había pasado antes", "Los hechos", "Lo que alguien dijo", "Lo que iba a pasar", "Cierre desde hoy"];
  for (const step of steps) await page.getByRole("group", { name: "Words to place" }).getByRole("button", { name: new RegExp(step) }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await expect(page.getByRole("textbox")).toHaveAttribute("maxlength", "6000");
  await expectNoSideScroll(page);
});

test("Unit 68: reformulators by function, o sea pointed out but accepted", async ({ page }) => {
  await page.goto("/unidad/u68");
  await expect(page.getByRole("heading", { name: "Decirlo con otras palabras", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u68-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Aclarar, corregirse, resumir", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["corregirse", "aclarar", "resumir, en conversación"]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("es decir");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("o sea");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("o sea");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/sounds better than/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 69: cleft sentences, que accepted with a note, es never dropped", async ({ page }) => {
  await page.goto("/unidad/u69");
  await expect(page.getByRole("heading", { name: "Lo que importa es…", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u69-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Fue ella quien…, lo que pasa es que…", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("Fue Lucía que propuso el cambio.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText(/Accepted in conversation/).first()).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("Lo que necesitamos tiempo");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/Don't drop/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 70: reading a soft no and irony, and what Iván really wants", async ({ page }) => {
  await page.goto("/unidad/u70");
  await expect(page.getByRole("heading", { name: "Decirlo sin decirlo", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 7 finished")).toBeVisible();

  await page.goto("/leccion/u70-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Análisis de una conversación", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["Una petición indirecta", "Que probablemente no.", "Es ironía: llegaron tarde.", "Literal: agradece de verdad."]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("Lucía es su amiga.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("No, dice que tiene un compromiso.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 71: explaining a pun, and an exit from an albur checked to be clean", async ({ page }) => {
  await page.goto("/unidad/u71");
  await expect(page.getByRole("heading", { name: "Humor y doble sentido", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u71-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Juegos de palabras", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["Una palabra con dos sentidos", "Un sonido parecido", "Una frase hecha tomada al pie de la letra"]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("Porque problemas son los ejercicios y también las preocupaciones.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 72: a saying completed, a close variant noted, a literal translation caught", async ({ page }) => {
  await page.goto("/unidad/u72");
  await expect(page.getByRole("heading", { name: "Refranes y expresiones", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u72-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Refranes", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["Camarón que se duerme…", "No hay mal que por bien no venga.", "Quien mucho abarca, poco aprieta."]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  for (const answer of ["hay mucho trecho", "buena cara", "y échate a dormir"]) {
    await page.getByRole("textbox").fill(answer);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("que temprano");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/fixed block/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 73: the register ladder put in order, a request raised, a colloquial word caught", async ({ page }) => {
  await page.goto("/unidad/u73");
  await expect(page.getByRole("heading", { name: "Cambiar de registro", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u73-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Escalera de registros", exact: true })).toBeVisible();
  await next(page);
  const words = page.getByRole("group", { name: "Words to place" });
  for (const item of ["Pásame la sal, güey.", "¿Me pasas la sal?", "¿Me pasa la sal, por favor?", "¿Sería tan amable de pasarme la sal?", "Le ruego que me disculpe por la interrupción."]) {
    await words.getByRole("button", { name: item, exact: true }).click();
  }
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  for (const option of ["A un amigo", "Neutro o formal, con usted"]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("¿Sería tan amable de pasarme la sal, porfa?");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/colloquial/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 74: euphemisms chosen, a blunt word caught, and the C1.2 course check opens", async ({ page }) => {
  await page.goto("/unidad/u74");
  await expect(page.getByRole("heading", { name: "Temas delicados", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u74-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Eufemismos", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["Siento mucho que su papá haya fallecido.", "Dale el asiento al señor, es una persona mayor.", "Demasiado eufemismo"]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("Su esposo se murió el martes.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/direct word/).first()).toBeVisible();
  await expectNoSideScroll(page);

  await page.goto("/leccion/u74-l04");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Comprobación del curso C1.2", exact: true }).first()).toBeVisible();
});

test("Unit 75: the parts of an essay found, and its thesis read", async ({ page }) => {
  await page.goto("/unidad/u75");
  await expect(page.getByRole("heading", { name: "El ensayo", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u75-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Anatomía de un ensayo", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["La introducción: el contexto y la tesis", "El contraargumento y su refutación", "La conclusión"]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("Que la ciudad debe pensarse primero para los peatones.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 76: the signals of a talk, and an invented figure caught", async ({ page }) => {
  await page.goto("/unidad/u76");
  await expect(page.getByRole("heading", { name: "Exponer", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u76-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Estructura de una exposición", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["Una transición", "El énfasis: el mensaje central", "El cierre"]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("Tres: la pregunta, lo que encontró y las ideas para seguir.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 77: narrators and tones in three fragments", async ({ page }) => {
  await page.goto("/unidad/u77");
  await expect(page.getByRole("heading", { name: "Leer literatura", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u77-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Narrador y voz", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["Un niño, en primera persona, con humor", "Una cronista en tercera persona, con ironía distante", "Un hombre que recuerda a su padre, en primera persona, con nostalgia", "Doña Amparo: son sus pensamientos", "El narrador"]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("El niño dice que se ensució después de la iglesia, «que no es lo mismo».");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 78: features of academic register, and the C1.3 course check", async ({ page }) => {
  await page.goto("/unidad/u78");
  await expect(page.getByRole("heading", { name: "Lenguaje académico y especializado", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u78-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Rasgos del registro académico", exact: true })).toBeVisible();
  await next(page);
  for (const option of ["Una construcción absoluta", "Un infinitivo compuesto: lo que pasó antes", "Importan las entrevistas"]) {
    await page.locator("label", { hasText: option }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.getByRole("textbox").fill("El mal estado de las banquetas.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 79: an integration practice, and the C1 level check listed", async ({ page }) => {
  await page.goto("/unidad/u79");
  await expect(page.getByRole("heading", { name: "Comprobación de nivel C1", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u79-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Lectura y escucha auténticas", exact: true })).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("Que hay demasiadas juntas y que muchas podrían ser un correo.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 80: a lease in plain language, with a lost condition caught", async ({ page }) => {
  await page.goto("/unidad/u80");
  await expect(page.getByRole("heading", { name: "Registros extremos", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u80-l03");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Seis reglas del lenguaje claro", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Por favor, quiten sus cosas." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Tienes que pedir más tiempo." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Te entregamos las llaves el lunes." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.getByRole("textbox").fill("Tienes que pagar la renta cada mes.");
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText(/los primeros cinco días/).first()).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 81: -ra and -se, with the polite quisiese caught", async ({ page }) => {
  await page.goto("/unidad/u81");
  await expect(page.getByRole("heading", { name: "Tiempos de otros textos", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u81-l03");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Dos formas, el mismo subjuntivo", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Sí: tuviese = tuviera" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Quisiese un café, por favor." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 82: figures of speech, with a comparison taken for a metaphor caught", async ({ page }) => {
  await page.goto("/unidad/u82");
  await expect(page.getByRole("heading", { name: "Recursos retóricos", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u82-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Decir una cosa con otra", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Una metáfora: dice que es fuerte" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Sí: compara a una persona con un árbol." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 83: three readers, with versions that only change the greeting caught", async ({ page }) => {
  await page.goto("/unidad/u83");
  await expect(page.getByRole("heading", { name: "Estilo propio", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u83-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Cinco preguntas antes de escribir", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Un oficio de usted" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Oraciones cortas, tú, palabras concretas" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Ninguno: el saludo basta" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 84: interpreting, with ahorita read as right now caught", async ({ page }) => {
  await page.goto("/unidad/u84");
  await expect(page.getByRole("heading", { name: "Mediar", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 3 finished")).toBeVisible();

  await page.goto("/leccion/u84-l02");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "El intérprete habla en primera persona", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "¿Tres semanas por plato?" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "I'm sending it right now." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 85: accents by region, with a ranking of varieties caught", async ({ page }) => {
  await page.goto("/unidad/u85");
  await expect(page.getByRole("heading", { name: "Los Méxicos", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u85-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Seis maneras de sonar mexicano", exact: true })).toBeVisible();
  await next(page);
  for (const answer of ["Del norte (Chihuahua, Sonora).", "La *s* final aspirada", "De Yucatán, por el contacto", "Del occidente (Jalisco)."]) {
    await page.locator("label", { hasText: answer.replace(/\*/g, "") }).first().click();
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText("¡Muy bien!")).toBeVisible();
    await next(page);
  }
  await page.locator("label", { hasText: "Que tiene razón" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 86: another variety is never corrected as an error", async ({ page }) => {
  await page.goto("/unidad/u86");
  await expect(page.getByRole("heading", { name: "Las variedades del español", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 6 finished")).toBeVisible();

  await page.goto("/leccion/u86-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "El español de España, para entenderlo", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Que es un error" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expect(page.getByText("el perfecto se usa para lo que pasó hoy")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 87: telling a fact from a judgement", async ({ page }) => {
  await page.goto("/unidad/u87");
  await expect(page.getByRole("heading", { name: "Lengua y sociedad", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u87-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Que una forma «suene mal» depende de quién la usa", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Una afirmación: se puede comprobar." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "Una afirmación: se puede comprobar." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 88: historical referents, with a literal reading caught", async ({ page }) => {
  await page.goto("/unidad/u88");
  await expect(page.getByRole("heading", { name: "Cultura en profundidad", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 5 finished")).toBeVisible();

  await page.goto("/leccion/u88-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "La historia que se esconde en una frase", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "La Malinche, intérprete de Hernán Cortés." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "El fin de la Revolución." }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await expectNoSideScroll(page);
});

test("Unit 89: a research question, with a question too broad caught", async ({ page }) => {
  await page.goto("/unidad/u89");
  await expect(page.getByRole("heading", { name: "Proyecto final y comprobación de nivel C2", exact: true })).toBeVisible();
  await expect(page.getByText("0 of 4 finished")).toBeVisible();

  await page.goto("/leccion/u89-l01");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: "Tu proyecto final: una pregunta, dos textos, una entrevista", exact: true })).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "¿Cómo es el español de México?" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Not quite")).toBeVisible();
  await next(page);
  await page.locator("label", { hasText: "¿Qué palabras del náhuatl se usan en la cocina de mi familia" }).first().click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("¡Muy bien!")).toBeVisible();
  await expectNoSideScroll(page);
});

test("the A1 level check reports each skill: Logrado or Todavía no, also on Progreso", async ({ page }) => {
  await page.goto("/leccion/u15-l12");
  await hydrated(page);
  await expect(page.getByRole("heading", { name: /What you can do at A1, skill by skill/ })).toBeVisible();
  await next(page);
  const host =
    "Buenas tardes, señora Ruiz. Me llamo Kim y soy de Corea. Soy estudiante y trabajo en un café. En la mañana corro y en la noche estudio español. Me gusta mucho la comida mexicana, pero no como chile picante. ¿A qué hora comen ustedes? ¿Tienen wifi en la casa? Muchas gracias.";
  const answers = [
    "jitomates y queso",
    "a las 9",
    "martes y jueves a las 7",
    "450",
    "traje, gorra y toalla",
    "Marisol",
    "ready",
    "21 de octubre de 1985",
    host,
    "Dos camisas.", // missing the greeting and the question: interaction is «Todavía no»
    "Soy Kim Lee, mi teléfono es 55 9876 5432.",
    "No puedo, tengo que estudiar. ¿Y si vamos el domingo?",
    "Va. ¿A qué hora?",
  ];
  for (const answer of answers) {
    await page.getByRole("textbox").fill(answer);
    await page.getByRole("button", { name: "Check" }).click();
    await expect(page.getByText(/¡Muy bien!|Not quite/).first()).toBeVisible();
    await next(page);
  }
  await page.getByRole("button", { name: "Finish the lesson" }).click();
  await expect(page.getByText("Lección terminada")).toBeVisible();

  const result = page.getByRole("region", { name: "Skill by skill" });
  await expect(result.getByLabel("Comprensión lectora: Logrado, A1")).toBeVisible();
  await expect(result.getByLabel("Expresión escrita: Logrado, A1")).toBeVisible();
  await expect(result.getByLabel("Interacción escrita: Todavía no")).toBeVisible();
  await expect(result.getByText("3 of 4 right")).toBeVisible();
  await expect(result.getByRole("link", { name: "Unidad 15" })).toBeVisible();
  await expect(result.getByText(/Practice for now/)).toBeVisible();
  await expect(result.getByText(/reviewed audio is ready/)).toBeVisible();
  await expectNoSideScroll(page);

  await page.goto("/yo/progreso");
  const saved = page.getByRole("region", { name: "Comprobación de nivel A1" });
  await expect(saved.getByLabel("Comprensión lectora: Logrado, A1")).toBeVisible();
  await expect(saved.getByLabel("Interacción escrita: Todavía no")).toBeVisible();
  await expect(page.getByRole("link", { name: /Open the check/ })).toBeVisible();

  await page.setViewportSize({ width: 375, height: 800 });
  await expectNoSideScroll(page);
});
