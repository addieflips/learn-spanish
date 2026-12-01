// The Journal (R4) against a real Postgres: drafts autosave and resume,
// saving keeps versions, entries are private to their learner, delete and
// discard, lesson Journal tasks land in the Journal, sign-in moves entries,
// and resetting progress leaves the Journal alone.
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from "vitest";
import { cookieJar, newBrowser } from "../helpers/setup";
import { startTestDatabase, type TestDatabase } from "../helpers/test-db";

vi.mock("~/server/auth.server", () => ({
  verifyFirebaseToken: async (token: string) => ({ uid: token, email: `${token}@example.test` }),
}));

const journal = await import("~/server/journal.server");
const lessons = await import("~/server/lessons.server");
const { resetProgressData, signInData, signOutData } = await import("~/server/progress.server");
const { UNIT_12 } = await import("~/lib/curriculum/units/unit-12");
const { JOURNAL_PROMPTS, promptsUpTo } = await import("~/lib/curriculum/journal-prompts");
const { UNITS } = await import("~/lib/curriculum");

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

const q = (sql: string, params: unknown[] = []) => tdb.db.query(sql, params).then((r) => r.rows);
const learner = () => cookieJar.get("sobremesa_learner")!;
/** Switch to another browser's cookie (or a fresh one). */
const actAs = (id: string | null) => {
  newBrowser();
  if (id) cookieJar.set("sobremesa_learner", id);
};

describe("prompts", () => {
  test("every unit has one prompt, and a learner only gets prompts up to their unit", () => {
    expect(JOURNAL_PROMPTS.map((p) => p.unit)).toEqual(UNITS.map((u) => u.id));
    expect(new Set(JOURNAL_PROMPTS.map((p) => p.id)).size).toBe(JOURNAL_PROMPTS.length);
    expect(promptsUpTo(null).map((p) => p.id)).toEqual(["J.U01"]);
    expect(promptsUpTo("U03").map((p) => p.id)).toEqual(["J.U03", "J.U02", "J.U01"]);
  });

  test("a brand-new learner sees the Unit 1 prompt and no entries, and reading creates nothing", async () => {
    const data = await journal.getJournalData();
    expect(data.prompts[0].id).toBe("J.U01");
    expect(data.entries).toEqual([]);
    expect(await q("SELECT * FROM learners")).toHaveLength(0);
  });
});

describe("writing", () => {
  test("an empty new draft is not created", async () => {
    await expect(journal.saveDraftData({ id: null, text: "   ", promptId: null })).rejects.toThrow("Write something first");
    expect(await q("SELECT * FROM journal_entries")).toHaveLength(0);
  });

  test("autosave creates a draft, keeps updating it, and it resumes from the list", async () => {
    const first = await journal.saveDraftData({ id: null, text: "Hola, me llamo", promptId: "J.U10" });
    await journal.saveDraftData({ id: first.id, text: "Hola, me llamo Ana.", promptId: "J.U10" });
    const data = await journal.getJournalData();
    expect(data.entries).toHaveLength(1);
    expect(data.entries[0]).toMatchObject({ id: first.id, isDraft: true, hasUnsaved: false, preview: "Hola, me llamo Ana.", title: "Yo" });
    const entry = await journal.getEntryData(first.id);
    expect(entry).toMatchObject({ body: "", draftBody: "Hola, me llamo Ana.", savedAt: null, source: "diario" });
    expect(entry!.prompt).toMatchObject({ id: "J.U10", title: "Yo" });
  });

  test("saving keeps a version; edits are drafts until saved; going back drops them", async () => {
    const { id } = await journal.saveEntryData({ id: null, text: "Vivo en Puebla.\r\n", promptId: null });
    let entry = await journal.getEntryData(id);
    expect(entry).toMatchObject({ body: "Vivo en Puebla.", draftBody: null, versions: [] });
    expect(entry!.savedAt).not.toBeNull();

    await journal.saveDraftData({ id, text: "Vivo en Puebla con mi hija.", promptId: null });
    expect((await journal.getJournalData()).entries[0]).toMatchObject({ isDraft: false, hasUnsaved: true });
    // Typing back to the saved text leaves nothing unsaved.
    await journal.saveDraftData({ id, text: "Vivo en Puebla.", promptId: null });
    expect((await journal.getEntryData(id))!.draftBody).toBeNull();

    await journal.saveDraftData({ id, text: "Vivo en Puebla con mi hija.", promptId: null });
    await journal.saveEntryData({ id, text: "Vivo en Puebla con mi hija.", promptId: null });
    entry = await journal.getEntryData(id);
    expect(entry).toMatchObject({ body: "Vivo en Puebla con mi hija.", draftBody: null });
    expect(entry!.versions.map((v) => v.body)).toEqual(["Vivo en Puebla."]);

    await journal.saveDraftData({ id, text: "Algo nuevo", promptId: null });
    expect(await journal.discardDraftData({ id })).toEqual({ deleted: false });
    expect((await journal.getEntryData(id))!.body).toBe("Vivo en Puebla con mi hija.");
  });

  test("discarding a draft that was never saved deletes it", async () => {
    const { id } = await journal.saveDraftData({ id: null, text: "Borrador", promptId: null });
    expect(await journal.discardDraftData({ id })).toEqual({ deleted: true });
    expect(await q("SELECT * FROM journal_entries")).toHaveLength(0);
  });

  test("too long or empty entries are refused with a reason", async () => {
    await expect(journal.saveEntryData({ id: null, text: "a".repeat(5001), promptId: null })).rejects.toThrow("up to 5000 characters");
    await expect(journal.saveEntryData({ id: null, text: "\n  ", promptId: null })).rejects.toThrow("Write something first");
  });

  test("an unknown prompt id is stored as a free entry", async () => {
    const { id } = await journal.saveDraftData({ id: null, text: "Hola", promptId: "J.U99" });
    expect((await journal.getEntryData(id))!.prompt).toBeNull();
  });

  test("delete removes the entry and its versions for good", async () => {
    const { id } = await journal.saveEntryData({ id: null, text: "Uno", promptId: null });
    await journal.saveEntryData({ id, text: "Dos", promptId: null });
    await journal.deleteEntryData({ id });
    expect(await q("SELECT * FROM journal_entries")).toHaveLength(0);
    expect(await q("SELECT * FROM journal_versions")).toHaveLength(0);
  });

  test("export returns every entry in full, oldest first", async () => {
    await journal.saveEntryData({ id: null, text: "Primera entrada", promptId: "J.U03" });
    await journal.saveDraftData({ id: null, text: "Un borrador", promptId: null });
    const exported = await journal.exportJournalData();
    expect(exported.map((e) => [e.title, e.text, e.from])).toEqual([
      ["Saludos", "Primera entrada", "Journal"],
      [null, "Un borrador", "Journal"],
    ]);
  });
});

describe("privacy", () => {
  test("another learner can't read, list, change, discard, delete or export someone's entry", async () => {
    const { id } = await journal.saveEntryData({ id: null, text: "Mi secreto", promptId: null });
    const owner = learner();

    actAs(null);
    await journal.saveEntryData({ id: null, text: "Lo mío", promptId: null });
    expect(learner()).not.toBe(owner);
    expect(await journal.getEntryData(id)).toBeNull();
    expect((await journal.getJournalData()).entries.map((e) => e.preview)).toEqual(["Lo mío"]);
    await expect(journal.saveDraftData({ id, text: "cambio", promptId: null })).rejects.toThrow("isn't here");
    await expect(journal.saveEntryData({ id, text: "cambio", promptId: null })).rejects.toThrow("isn't here");
    await journal.discardDraftData({ id });
    await journal.deleteEntryData({ id });
    expect((await journal.exportJournalData()).map((e) => e.text)).toEqual(["Lo mío"]);

    // With no cookie at all there is nothing to see either.
    actAs(null);
    expect(await journal.getEntryData(id)).toBeNull();
    expect(await journal.exportJournalData()).toEqual([]);

    const [row] = await q("SELECT body, draft_body FROM journal_entries WHERE id = $1", [id]);
    expect(row).toEqual({ body: "Mi secreto", draft_body: null });
  });
});

describe("lesson Journal tasks", () => {
  const L12 = UNIT_12.lessons.find((l) => l.slug === "u12-l12")!;
  const task = L12.activities.find((a) => a.id === "U12.L12.a10")!;
  const MINE =
    "¡Hola! Me llamo Chris y soy de Ohio. Tengo treinta años. Vivo en Querétaro con mi esposa. Soy maestro y trabajo en una escuela. Me gusta caminar, pero no me gusta cocinar. El sábado voy a visitar a mis amigos. ¡Saludos!";

  test("the learner's text is saved in the Journal with the task's prompt, in the same step as the answer", async () => {
    const result = await lessons.submitAnswerData({
      lessonSlug: "u12-l12",
      activityId: task.id,
      response: { kind: "type", text: MINE },
      helpUsed: false,
      localDate: "2026-12-01",
    });
    expect(result.correct).toBe(true);
    expect(result.journalEntryId).toBeTruthy();
    const entry = await journal.getEntryData(result.journalEntryId!);
    expect(entry).toMatchObject({ body: MINE, source: "leccion", draftBody: null });
    expect(entry!.lesson).toMatchObject({ id: "U12.L12", slug: "u12-l12", unitNumber: 12 });
    expect(entry!.prompt!.text).toBe((task as { prompt: string }).prompt);
    expect((await journal.getJournalData()).entries[0]).toMatchObject({ source: "leccion", isDraft: false, title: L12.title });

    // A retried request (behind the saved position) doesn't save it twice.
    const again = await lessons.submitAnswerData({ lessonSlug: "u12-l12", activityId: task.id, response: { kind: "type", text: MINE }, helpUsed: false, localDate: "2026-12-01" });
    expect(again.journalEntryId).toBeUndefined();
    expect(await q("SELECT * FROM journal_entries")).toHaveLength(1);
  });

  test("a copy of the lesson's model text is not saved as the learner's entry", async () => {
    const sam = (task as { wrong: { answer: string }[] }).wrong[0].answer;
    const result = await lessons.submitAnswerData({ lessonSlug: "u12-l12", activityId: task.id, response: { kind: "type", text: sam }, helpUsed: false, localDate: "2026-12-01" });
    expect(result.correct).toBe(false);
    expect(result.journalEntryId).toBeUndefined();
    expect(await q("SELECT * FROM journal_entries")).toHaveLength(0);
  });

  test("ordinary typed answers never reach the Journal", async () => {
    const own = L12.activities.find((a) => a.id === "U12.L12.a09")!;
    await lessons.submitAnswerData({ lessonSlug: "u12-l12", activityId: own.id, response: { kind: "type", text: "El domingo voy a visitar a mi papá." }, helpUsed: false, localDate: "2026-12-01" });
    expect(await q("SELECT * FROM journal_entries")).toHaveLength(0);
  });
});

describe("accounts and reset", () => {
  test("resetting progress keeps the Journal", async () => {
    await journal.saveEntryData({ id: null, text: "Me quedo", promptId: null });
    await resetProgressData();
    expect((await journal.getJournalData()).entries).toHaveLength(1);
  });

  test("signing in moves entries written while signed out into the account", async () => {
    await signInData("uid-1");
    const accountLearner = learner();
    const { id: older } = await journal.saveEntryData({ id: null, text: "En mi cuenta", promptId: null });
    await journal.saveEntryData({ id: older, text: "En mi cuenta, otra vez", promptId: null });
    expect((await journal.getJournalData()).hasAccount).toBe(true);
    await signOutData();

    actAs(null);
    const { id } = await journal.saveEntryData({ id: null, text: "Sin cuenta", promptId: null });
    expect((await journal.getJournalData()).hasAccount).toBe(false);
    await signInData("uid-1");
    expect(learner()).toBe(accountLearner);
    const data = await journal.getJournalData();
    expect(data.entries.map((e) => e.preview).sort()).toEqual(["En mi cuenta, otra vez", "Sin cuenta"]);
    expect((await journal.getEntryData(id))!.body).toBe("Sin cuenta");
    expect((await journal.getEntryData(older))!.versions).toHaveLength(1);
    expect(await q("SELECT DISTINCT learner_id FROM journal_versions")).toEqual([{ learner_id: accountLearner }]);
  });
});
