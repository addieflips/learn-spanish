// Saved words (Tarjeta 06, 3 Dec 2026) against a real Postgres: saving and
// removing, review with no deck (a saved word comes back as written recall),
// Journal words, sign-in merge, reset and the data download.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const saved = await import("~/server/saved-words.server");
const practice = await import("~/server/practice.server");
const journal = await import("~/server/journal.server");
const { resetProgressData, signInData } = await import("~/server/progress.server");
const { exportAllData } = await import("~/server/my-data.server");
const { vocabularyCatalogue } = await import("~/lib/vocabulary/catalog");
const { wordActivity, savedRef } = await import("~/lib/vocabulary/word-practice");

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

const DAY = "2026-12-03";
const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows);
const learner = () => cookieJar.get("sobremesa_learner")!;
const cat = vocabularyCatalogue();
const sense = (es: string) => cat.meanings.find((m) => m.es === es && !cat.aliases.has(m.id) && wordActivity(cat, m.id))!;
const MESA = sense("mesa");
const SILLA = sense("silla");

describe("saving words", () => {
  test("a word is saved once, listed with its label, and can be removed", async () => {
    expect(await saved.listSavedWordsData()).toEqual([]);
    await saved.saveWordData({ meaningId: MESA.id, source: "tema" });
    await saved.saveWordData({ meaningId: MESA.id, source: "journal", context: "La mesa es grande." }); // again: the first stays
    const list = await saved.listSavedWordsData();
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ id: MESA.id, es: "mesa", source: "tema", context: null, label: "Nuevo" });
    // Saving is not evidence.
    expect(await q(`SELECT * FROM evidence_events`)).toEqual([]);
    await saved.unsaveWordData({ meaningId: MESA.id });
    expect(await saved.listSavedWordsData()).toEqual([]);
  });

  test("unknown words and patterns that can't be typed are refused", async () => {
    await expect(saved.saveWordData({ meaningId: "no-such-word", source: "tema" })).rejects.toThrow("isn't in Sobremesa's vocabulary");
    const pattern = cat.meanings.find((m) => /…|\.\.\./.test(m.es))!;
    await expect(saved.saveWordData({ meaningId: pattern.id, source: "tema" })).rejects.toThrow("can't come back in review");
    await expect(saved.saveWordData({ meaningId: MESA.id, source: "nowhere" as never })).rejects.toThrow("Unknown source");
    expect(await q(`SELECT * FROM saved_words`)).toEqual([]);
  });

  test("a long context is trimmed to 300 characters", async () => {
    await saved.saveWordData({ meaningId: MESA.id, source: "journal", context: `La mesa ${"muy ".repeat(200)}` });
    const [row] = await q(`SELECT char_length(context) AS n FROM saved_words`);
    expect(row.n).toBe(300);
  });
});

describe("review with no deck", () => {
  test("a saved word comes back at once as written recall, without its answer", async () => {
    await saved.saveWordData({ meaningId: MESA.id, source: "tema" });
    const session = await practice.getPracticeSessionData(new Date());
    expect(session.hasMaterial).toBe(true);
    const item = session.items.find((i) => i.ref === savedRef(MESA.id))!;
    expect(item).toMatchObject({ reason: "guardada", from: null });
    expect(item.activity.kind).toBe("type");
    expect(JSON.stringify(item)).not.toContain('"answers"');
  });

  test("answering records productive evidence that can count, and schedules it like any word", async () => {
    await saved.saveWordData({ meaningId: MESA.id, source: "tema" });
    const activity = wordActivity(cat, MESA.id)!;
    const result = await practice.submitPracticeAnswerData({
      ref: savedRef(MESA.id),
      response: { kind: "type", text: activity.answers[0] },
      helpUsed: false,
      localDate: DAY,
    });
    expect(result).toMatchObject({ correct: true, countsTowardMastery: true, recorded: true });
    const [event] = await q(`SELECT concept_id, direction, activity_type, result, activity_id, lesson_id, content_version FROM evidence_events`);
    expect(event).toEqual({
      concept_id: MESA.id,
      direction: "productiva",
      activity_type: "TS",
      result: "correcto",
      activity_id: savedRef(MESA.id),
      lesson_id: null,
      content_version: `palabra-v${MESA.version}`,
    });
    // Just answered: not due again in the next round.
    const next = await practice.getPracticeSessionData(new Date());
    expect(next.items.some((i) => i.ref === savedRef(MESA.id) && i.reason !== "extra")).toBe(false);
  });

  test("only the learner who saved a word can answer its activity", async () => {
    await saved.saveWordData({ meaningId: MESA.id, source: "tema" });
    const answer = { ref: savedRef(SILLA.id), response: { kind: "type" as const, text: "silla" }, helpUsed: false, localDate: DAY };
    await expect(practice.submitPracticeAnswerData(answer)).rejects.toThrow("isn't part of review");
    newBrowser();
    await expect(practice.submitPracticeAnswerData({ ...answer, ref: savedRef(MESA.id) })).rejects.toThrow("isn't part of review");
    expect(await q(`SELECT * FROM evidence_events`)).toEqual([]);
  });

  test("a removed word stops coming back; its answers stay", async () => {
    await saved.saveWordData({ meaningId: MESA.id, source: "tema" });
    await practice.submitPracticeAnswerData({ ref: savedRef(MESA.id), response: { kind: "type", text: "nada" }, helpUsed: false, localDate: DAY });
    await saved.unsaveWordData({ meaningId: MESA.id });
    const session = await practice.getPracticeSessionData(new Date(Date.now() + 30 * 86400000));
    expect(session.items.some((i) => i.ref === savedRef(MESA.id))).toBe(false);
    expect(await q(`SELECT count(*)::int AS n FROM evidence_events`)).toEqual([{ n: 1 }]);
  });
});

describe("words from the Journal", () => {
  test("offers the catalogue words of the learner's own entry with their sentence, and nothing for someone else's", async () => {
    const { id } = await journal.saveEntryData({ id: null, text: "Hoy compré una mesa. Las sillas son azules.", promptId: null });
    const words = await saved.wordsInEntryData(id);
    const mesa = words.find((w) => w.id === MESA.id)!;
    expect(mesa).toMatchObject({ written: "mesa", context: "Hoy compré una mesa.", saved: false, label: "Nuevo" });
    expect(words.some((w) => w.id === SILLA.id && w.written === "sillas")).toBe(true);
    expect(words.length).toBeLessThanOrEqual(saved.WORDS_IN_TEXT);
    await saved.saveWordData({ meaningId: MESA.id, source: "journal", context: mesa.context });
    expect((await saved.wordsInEntryData(id)).find((w) => w.id === MESA.id)?.saved).toBe(true);

    newBrowser();
    expect(await saved.wordsInEntryData(id)).toEqual([]);
  });
});

describe("keeping saved words", () => {
  test("signing in keeps the words saved on both devices", async () => {
    await saved.saveWordData({ meaningId: MESA.id, source: "tema" });
    await signInData("uid-saved");
    const account = learner();
    newBrowser();
    await saved.saveWordData({ meaningId: SILLA.id, source: "journal", context: "La silla." });
    await saved.saveWordData({ meaningId: MESA.id, source: "journal" });
    await signInData("uid-saved");
    expect(learner()).toBe(account);
    const rows = await q(`SELECT meaning_id, source FROM saved_words WHERE learner_id = $1 ORDER BY meaning_id`, [account]);
    expect(rows).toEqual(
      [
        { meaning_id: MESA.id, source: "tema" },
        { meaning_id: SILLA.id, source: "journal" },
      ].sort((a, b) => a.meaning_id.localeCompare(b.meaning_id)),
    );
    expect(await q(`SELECT count(*)::int AS n FROM saved_words`)).toEqual([{ n: 2 }]);
  });

  test("resetting progress keeps saved words, and the download includes them", async () => {
    await saved.saveWordData({ meaningId: MESA.id, source: "tema" });
    await resetProgressData();
    expect(await saved.listSavedWordsData()).toHaveLength(1);
    const data = await exportAllData(learner());
    expect(data.savedWords).toEqual([expect.objectContaining({ meaning_id: MESA.id, source: "tema" })]);
  });
});
