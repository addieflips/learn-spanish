// Runs the real server code against a real Postgres (in-memory PGlite with
// every migration applied): saving answers, mastery, the racha, the study
// queue and the numbers the home and progress pages show.
import { afterAll, beforeAll, beforeEach, describe, expect, test } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";
import { DECKS_BY_SLUG } from "~/lib/decks";
import { TOP_BOX, RECOGNITION_MAX_BOX, SESSION_SIZE, type Rating, type StudyMode } from "~/lib/scheduling";
import {
  getDeckSessionData,
  getHomeData,
  getProgressData,
  recordReviewData,
  resetProgressData,
} from "~/server/progress.server";

let tdb: TestDatabase;
beforeAll(async () => {
  tdb = await startTestDatabase();
});
afterAll(async () => {
  await tdb.stop();
});
beforeEach(async () => {
  await tdb.clear();
  newBrowser();
});

const CARD = "saludos-buenos-dias";

function answer(cardId: string, rating: Rating, mode: StudyMode, localDate: string) {
  return recordReviewData({ cardId, rating, mode, localDate });
}

/** Pretend the card's rest period has run out. */
async function makeDue(cardId: string) {
  await tdb.db.query(`UPDATE card_progress SET due_at = now() - interval '1 minute' WHERE card_id = $1`, [cardId]);
}

async function progressRow(cardId: string) {
  const { rows } = await tdb.db.query<{ box: number; recall_days: number; times_seen: number; times_correct: number }>(
    `SELECT box, recall_days, times_seen, times_correct FROM card_progress WHERE card_id = $1`,
    [cardId],
  );
  return rows[0];
}

describe("saving answers", () => {
  test("the first answer creates the learner, saves the card and logs the answer", async () => {
    const result = await answer(CARD, "good", "flip", "2026-11-24");
    expect(result).toEqual({ correct: true, box: 1, stage: 1, counted: true, strong: false });
    expect(cookieJar.get("sobremesa_learner")).toMatch(/^[0-9a-f-]{36}$/);

    expect(await progressRow(CARD)).toEqual({ box: 1, recall_days: 1, times_seen: 1, times_correct: 1 });
    const events = await tdb.db.query<{ correct: boolean; mode: string; counted: boolean; reviewed_on: string }>(
      `SELECT correct, mode, counted, to_char(reviewed_on, 'YYYY-MM-DD') AS reviewed_on FROM review_events`,
    );
    expect(events.rows).toEqual([{ correct: true, mode: "flip", counted: true, reviewed_on: "2026-11-24" }]);
  });

  test("an unknown card is refused and nothing is written", async () => {
    await expect(answer("no-such-card", "good", "flip", "2026-11-24")).rejects.toThrow(/Unknown card/);
    const { rows } = await tdb.db.query(`SELECT 1 FROM card_progress`);
    expect(rows).toHaveLength(0);
  });

  test("answers from two browsers are kept apart", async () => {
    await answer(CARD, "good", "flip", "2026-11-24");
    newBrowser();
    await answer(CARD, "again", "flip", "2026-11-24");
    const { rows } = await tdb.db.query(`SELECT box FROM card_progress ORDER BY box`);
    expect(rows).toEqual([{ box: 0 }, { box: 1 }]);
  });
});

describe("review strength (never mastery)", () => {
  test("a card cannot be strong in one sitting, however many times it is answered", async () => {
    for (let i = 0; i < 25; i += 1) await answer(CARD, "easy", "flip", "2026-11-24");
    const row = await progressRow(CARD);
    expect(row.box).toBe(2); // the first answer moved it; the other 24 were practice
    expect(row.recall_days).toBe(1);
    expect(row.times_seen).toBe(25);
    const progress = await getProgressData();
    expect(progress.cardsStrong).toBe(0);
  });

  test("practice answers are logged but marked as not counted", async () => {
    await answer(CARD, "good", "flip", "2026-11-24");
    const practice = await answer(CARD, "easy", "flip", "2026-11-24");
    expect(practice).toMatchObject({ box: 1, counted: false });
    const { rows } = await tdb.db.query(`SELECT counted FROM review_events ORDER BY id`);
    expect(rows).toEqual([{ counted: true }, { counted: false }]);
  });

  test("multiple choice never lifts a card past Asentado, even over many days", async () => {
    for (let day = 1; day <= 12; day += 1) {
      await makeDue(CARD);
      await answer(CARD, "good", "choice", `2026-11-${String(day).padStart(2, "0")}`);
    }
    const row = await progressRow(CARD);
    expect(row.box).toBe(RECOGNITION_MAX_BOX);
    expect(row.recall_days).toBe(0);
    expect((await getProgressData()).cardsStrong).toBe(0);
  });

  test("spaced recall on separate days earns the top box, and every page shows it", async () => {
    const days = ["2026-11-01", "2026-11-02", "2026-11-05", "2026-11-12", "2026-11-28"];
    for (const day of days) {
      await makeDue(CARD);
      await answer(CARD, "good", "flip", day);
    }
    const row = await progressRow(CARD);
    expect(row).toMatchObject({ box: TOP_BOX, recall_days: 5 });

    const home = await getHomeData();
    expect(home.cardsStrong).toBe(1);
    expect(home.summaries.find((s) => s.slug === "saludos")).toMatchObject({ seen: 1, strong: 1, due: 0 });
    const progress = await getProgressData();
    expect(progress.cardsStrong).toBe(1);
    expect(progress.stageSpread[TOP_BOX]).toBe(1);
  });

  test("a miss at the top sends the card back to the start", async () => {
    await answer(CARD, "good", "flip", "2026-11-01");
    await tdb.db.query(`UPDATE card_progress SET box = 5, recall_days = 4`);
    const result = await answer(CARD, "again", "flip", "2026-11-30");
    expect(result).toMatchObject({ box: 0, counted: true, strong: false });
  });
});

describe("racha (streak)", () => {
  test("a break pauses it instead of resetting it", async () => {
    await answer(CARD, "good", "flip", "2026-11-01");
    await answer("saludos-buenas-tardes", "good", "flip", "2026-11-02");
    // Ten days off, then back.
    await answer("saludos-buenas-noches", "good", "flip", "2026-11-12");
    const progress = await getProgressData();
    expect(progress.streak.studyDays).toBe(3);
    expect(progress.streak.lastStudiedOn).toBe("2026-11-12");
    expect(progress.streak.recent.map((d) => d.day)).toEqual(["2026-11-12", "2026-11-02", "2026-11-01"]);
  });

  test("several answers on one day count as one study day", async () => {
    await answer(CARD, "good", "flip", "2026-11-01");
    await answer("saludos-buenas-tardes", "again", "choice", "2026-11-01");
    const home = await getHomeData();
    expect(home.streak.studyDays).toBe(1);
    expect(home.streak.recent).toEqual([{ day: "2026-11-01", reviews: 2 }]);
  });
});

describe("study sessions", () => {
  test("a new learner gets the deck's first cards, with choices, and nothing else", async () => {
    const session = await getDeckSessionData("saludos");
    expect(session).not.toBeNull();
    const deck = DECKS_BY_SLUG.get("saludos")!;
    expect(session!.queue).toHaveLength(Math.min(SESSION_SIZE, deck.cards.length));
    expect(session!.queue.every((item) => item.isFresh)).toBe(true);
    for (const item of session!.queue) {
      expect(item.choices.map((c) => c.id)).toContain(item.card.id);
      expect(item.card.id.startsWith("saludos-")).toBe(true);
    }
    expect(session!.isExtraPass).toBe(false);
  });

  test("due cards come first, then new ones; resting cards are left out", async () => {
    const deck = DECKS_BY_SLUG.get("saludos")!;
    const [first, second] = deck.cards;
    await answer(first.id, "good", "flip", "2026-11-01");
    await answer(second.id, "good", "flip", "2026-11-01");
    await makeDue(second.id);
    const session = (await getDeckSessionData("saludos"))!;
    expect(session.queue[0].card.id).toBe(second.id);
    expect(session.queue[0].isFresh).toBe(false);
    expect(session.queue.map((q) => q.card.id)).not.toContain(first.id);
    expect(session.counts).toMatchObject({ seen: 2, due: 1 });
  });

  test("when nothing is due or new, an extra practice pass is offered", async () => {
    const deck = DECKS_BY_SLUG.get("saludos")!;
    for (const card of deck.cards) await answer(card.id, "good", "flip", "2026-11-01");
    const session = (await getDeckSessionData("saludos"))!;
    expect(session.isExtraPass).toBe(true);
    expect(session.queue.length).toBeGreaterThan(0);
    // Answers in that pass are practice.
    const result = await answer(session.queue[0].card.id, "easy", "flip", "2026-11-01");
    expect(result.counted).toBe(false);
  });

  test("an unknown deck returns nothing", async () => {
    expect(await getDeckSessionData("no-such-deck")).toBeNull();
  });
});

describe("progress page", () => {
  test("is empty and valid for a brand-new visitor", async () => {
    const progress = await getProgressData();
    expect(progress).toMatchObject({ reviews: 0, correct: 0, cardsSeen: 0, cardsStrong: 0, trickiest: [] });
    expect(progress.streak).toEqual({ studyDays: 0, lastStudiedOn: null, recent: [] });
    expect(progress.starterDecks.length).toBeGreaterThan(0);
  });

  test("shows totals, accuracy and the words that keep escaping", async () => {
    await answer(CARD, "again", "flip", "2026-11-01");
    await answer("saludos-buenas-tardes", "good", "flip", "2026-11-01");
    const progress = await getProgressData();
    expect(progress).toMatchObject({ reviews: 2, correct: 1, cardsSeen: 2 });
    expect(progress.trickiest.map((t) => t.cardId)).toEqual([CARD]);
    expect(progress.trickiest[0]).toMatchObject({ es: "buenos días", accuracy: 0 });
  });

  test("reset clears this learner's history and nobody else's", async () => {
    await answer(CARD, "good", "flip", "2026-11-01");
    const other = new Map(cookieJar);
    newBrowser();
    await answer(CARD, "good", "flip", "2026-11-01");
    await resetProgressData();
    expect((await getProgressData()).reviews).toBe(0);
    newBrowser();
    for (const [k, v] of other) cookieJar.set(k, v);
    expect((await getProgressData()).reviews).toBe(1);
  });
});
