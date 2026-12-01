// The Journal (decision R4; Blueprint §10.3; Tarjeta 02 §15, S16). Server-only.
//
// Entries are private: every query is filtered by the learner id from the
// httpOnly cookie, so a learner can only ever see, change or delete their
// own entries. An id belonging to someone else behaves exactly like an id
// that doesn't exist. Nothing here sends text to an outside service.
import { db as getDatabase } from "./db.server";
import { LIMITS, clientIp, hit } from "./rate-limit.server";
import { ensureLearnerId, readLearnerId } from "./progress.server";
import { getNextLessonData } from "./lessons.server";
import { JOURNAL_PROMPTS, JOURNAL_PROMPTS_BY_ID, promptsUpTo, type JournalPrompt } from "~/lib/curriculum/journal-prompts";
import { LESSONS_BY_ID } from "~/lib/curriculum";
import { MAX_ENTRY_CHARS, addVersion, cleanText } from "./journal-store.server";

const PREVIEW_CHARS = 180;

export class JournalError extends Error {}

export type PublicPrompt = JournalPrompt;

export interface EntrySummary {
  id: string;
  preview: string;
  /** The prompt's title (a Journal prompt) or the lesson's title. */
  title: string | null;
  source: "diario" | "leccion";
  /** Never saved yet: only a draft. */
  isDraft: boolean;
  /** Saved, with newer unsaved changes waiting. */
  hasUnsaved: boolean;
  createdAt: string;
  updatedAt: string;
  savedAt: string | null;
}

export interface JournalData {
  /** Prompts for the learner's level: the current unit's first. */
  prompts: PublicPrompt[];
  entries: EntrySummary[];
  /** Signed in: entries follow the account to other devices. */
  hasAccount: boolean;
}

export interface EntryDetail {
  id: string;
  body: string;
  draftBody: string | null;
  prompt: { id: string | null; title: string | null; text: string; tryToUse: string[] } | null;
  source: "diario" | "leccion";
  lesson: { id: string; title: string; slug: string; unitNumber: number } | null;
  createdAt: string;
  updatedAt: string;
  savedAt: string | null;
  /** Earlier saved versions, newest first (not including the current text). */
  versions: { body: string; savedAt: string }[];
}

interface EntryRow {
  id: string;
  body: string;
  draft_body: string | null;
  prompt_id: string | null;
  prompt_text: string | null;
  source: "diario" | "leccion";
  lesson_id: string | null;
  activity_id: string | null;
  created_at: Date;
  updated_at: Date;
  saved_at: Date | null;
}

const iso = (d: Date | null) => (d ? new Date(d).toISOString() : null);

function preview(text: string) {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > PREVIEW_CHARS ? `${flat.slice(0, PREVIEW_CHARS - 1).trimEnd()}…` : flat;
}

function entryTitle(row: Pick<EntryRow, "prompt_id" | "lesson_id">): string | null {
  if (row.prompt_id) {
    const prompt = JOURNAL_PROMPTS_BY_ID.get(row.prompt_id);
    if (prompt) return prompt.title;
  }
  if (row.lesson_id) return LESSONS_BY_ID.get(row.lesson_id)?.lesson.title ?? null;
  return null;
}

/** Rate limit for Journal writes (R21). Autosave sends at most one every few seconds. */
async function limitWrite() {
  const existing = readLearnerId();
  const ip = clientIp();
  if (existing) await hit(`journal:learner:${existing}`, LIMITS.journalWritesPerLearner);
  else if (ip !== "unknown") await hit(`new-learner:ip:${ip}`, LIMITS.newLearnersPerIp);
}

// ---------------------------------------------------------------------------
// Reading

/** The unit whose prompt leads: the unit of the next lesson; all of them once every lesson is finished. */
async function currentUnitId(learnerId: string | null): Promise<string | null> {
  const next = await getNextLessonData(learnerId);
  if (next) return `U${String(next.unitNumber).padStart(2, "0")}`;
  return learnerId ? (JOURNAL_PROMPTS.at(-1)?.unit ?? null) : null;
}

export async function getJournalData(): Promise<JournalData> {
  const learnerId = readLearnerId();
  const prompts = promptsUpTo(await currentUnitId(learnerId));
  if (!learnerId) return { prompts, entries: [], hasAccount: false };
  const db = getDatabase();
  const [rows, account] = await Promise.all([
    db.sql<EntryRow>`
      SELECT id, body, draft_body, prompt_id, prompt_text, source, lesson_id, activity_id, created_at, updated_at, saved_at
        FROM journal_entries
       WHERE learner_id = ${learnerId}
       ORDER BY COALESCE(saved_at, updated_at) DESC, created_at DESC
       LIMIT 500`,
    db.sql<{ n: number }>`SELECT count(*)::int AS n FROM accounts WHERE learner_id = ${learnerId}`,
  ]);
  return {
    prompts,
    hasAccount: (account[0]?.n ?? 0) > 0,
    entries: rows.map((r) => ({
      id: r.id,
      preview: preview(r.draft_body ?? r.body),
      title: entryTitle(r),
      source: r.source,
      isDraft: r.saved_at === null,
      hasUnsaved: r.saved_at !== null && r.draft_body !== null,
      createdAt: iso(r.created_at)!,
      updatedAt: iso(r.updated_at)!,
      savedAt: iso(r.saved_at),
    })),
  };
}

async function ownEntry(learnerId: string | null, id: string): Promise<EntryRow | null> {
  if (!learnerId) return null;
  const [row] = await getDatabase().sql<EntryRow>`
    SELECT id, body, draft_body, prompt_id, prompt_text, source, lesson_id, activity_id, created_at, updated_at, saved_at
      FROM journal_entries WHERE id = ${id} AND learner_id = ${learnerId}`;
  return row ?? null;
}

function promptFor(row: Pick<EntryRow, "prompt_id" | "prompt_text">): EntryDetail["prompt"] {
  const known = row.prompt_id ? JOURNAL_PROMPTS_BY_ID.get(row.prompt_id) : undefined;
  if (known) return { id: known.id, title: known.title, text: known.prompt, tryToUse: known.tryToUse };
  if (row.prompt_text) return { id: row.prompt_id, title: null, text: row.prompt_text, tryToUse: [] };
  return null;
}

/** One of the learner's own entries, or null (also for someone else's id). */
export async function getEntryData(id: string): Promise<EntryDetail | null> {
  const learnerId = readLearnerId();
  const row = await ownEntry(learnerId, id);
  if (!row) return null;
  const versions = await getDatabase().sql<{ body: string; created_at: Date }>`
    SELECT body, created_at FROM journal_versions
     WHERE entry_id = ${id} AND learner_id = ${learnerId}
     ORDER BY created_at DESC, id DESC`;
  // The newest version is the current text; the rest are earlier versions.
  const earlier = versions.slice(1);
  const found = row.lesson_id ? LESSONS_BY_ID.get(row.lesson_id) : undefined;
  return {
    id: row.id,
    body: row.body,
    draftBody: row.draft_body,
    prompt: promptFor(row),
    source: row.source,
    lesson: found ? { id: found.lesson.id, title: found.lesson.title, slug: found.lesson.slug, unitNumber: found.unit.number } : null,
    createdAt: iso(row.created_at)!,
    updatedAt: iso(row.updated_at)!,
    savedAt: iso(row.saved_at),
    versions: earlier.map((v) => ({ body: v.body, savedAt: iso(v.created_at)! })),
  };
}

/** A prompt for a new entry, if the id is a known prompt. */
export function getPromptData(promptId: string): PublicPrompt | null {
  return JOURNAL_PROMPTS_BY_ID.get(promptId) ?? null;
}

// ---------------------------------------------------------------------------
// Writing

function checkLength(text: string) {
  if (text.length > MAX_ENTRY_CHARS) throw new JournalError(`An entry can be up to ${MAX_ENTRY_CHARS} characters.`);
}

/** Creates a new draft entry (only once there is some text). */
async function createDraft(text: string, promptId: string | null): Promise<{ id: string; learnerId: string; updatedAt: string }> {
  if (!text.trim()) throw new JournalError("Write something first.");
  const prompt = promptId ? JOURNAL_PROMPTS_BY_ID.get(promptId) : undefined;
  const learnerId = ensureLearnerId();
  const id = crypto.randomUUID();
  const db = getDatabase();
  await db.sql`INSERT INTO learners (id) VALUES (${learnerId}) ON CONFLICT (id) DO NOTHING`;
  const [row] = await db.sql<{ updated_at: Date }>`
    INSERT INTO journal_entries (id, learner_id, draft_body, prompt_id, prompt_text)
    VALUES (${id}, ${learnerId}, ${text}, ${prompt?.id ?? null}, ${prompt?.prompt ?? null})
    RETURNING updated_at`;
  return { id, learnerId, updatedAt: iso(row.updated_at)! };
}

/**
 * Autosave. With no id, creates a new draft entry and returns its id; with an
 * id, keeps the text as the entry's draft. The most recent save wins (R3).
 */
export async function saveDraftData(input: { id: string | null; text: string; promptId: string | null }): Promise<{ id: string; updatedAt: string }> {
  const text = cleanText(input.text);
  checkLength(text);
  await limitWrite();
  if (!input.id) {
    const created = await createDraft(text, input.promptId);
    return { id: created.id, updatedAt: created.updatedAt };
  }
  const learnerId = readLearnerId();
  if (!learnerId) throw new JournalError("This entry isn't here.");
  // Back to exactly the saved text: nothing unsaved is left.
  const [row] = await getDatabase().sql<{ updated_at: Date }>`
    UPDATE journal_entries
       SET draft_body = CASE WHEN saved_at IS NOT NULL AND ${text} = body THEN NULL ELSE ${text} END,
           updated_at = now()
     WHERE id = ${input.id} AND learner_id = ${learnerId}
     RETURNING updated_at`;
  if (!row) throw new JournalError("This entry isn't here.");
  return { id: input.id, updatedAt: iso(row.updated_at)! };
}

/** Saves the entry: the text becomes the entry, and a version is kept. */
export async function saveEntryData(input: { id: string | null; text: string; promptId: string | null }): Promise<{ id: string; savedAt: string }> {
  const text = cleanText(input.text);
  checkLength(text);
  if (!text.trim()) throw new JournalError("Write something first.");
  await limitWrite();
  let id = input.id;
  let learnerId = readLearnerId();
  if (!id) {
    const created = await createDraft(text, input.promptId);
    id = created.id;
    learnerId = created.learnerId;
  }
  if (!learnerId) throw new JournalError("This entry isn't here.");
  const client = await getDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    const current = await client.query<{ body: string; saved_at: Date | null }>(
      `SELECT body, saved_at FROM journal_entries WHERE id = $1 AND learner_id = $2 FOR UPDATE`,
      [id, learnerId],
    );
    const row = current.rows[0];
    if (!row) throw new JournalError("This entry isn't here.");
    const changed = row.saved_at === null || row.body !== text;
    const saved = await client.query<{ saved_at: Date }>(
      `UPDATE journal_entries
          SET body = $3, draft_body = NULL, updated_at = now(),
              saved_at = CASE WHEN $4 THEN now() ELSE saved_at END
        WHERE id = $1 AND learner_id = $2
        RETURNING saved_at`,
      [id, learnerId, text, changed],
    );
    if (changed) await addVersion(client, id, learnerId, text);
    await client.query("COMMIT");
    return { id, savedAt: iso(saved.rows[0].saved_at)! };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}

/**
 * Drops unsaved changes. An entry that was never saved has nothing else, so
 * it goes; a saved entry keeps its saved text.
 */
export async function discardDraftData(input: { id: string }): Promise<{ deleted: boolean }> {
  const learnerId = readLearnerId();
  if (!learnerId) return { deleted: true };
  await limitWrite();
  const db = getDatabase();
  const gone = await db.sql<{ id: string }>`
    DELETE FROM journal_entries WHERE id = ${input.id} AND learner_id = ${learnerId} AND saved_at IS NULL RETURNING id`;
  if (gone.length) return { deleted: true };
  await db.sql`UPDATE journal_entries SET draft_body = NULL, updated_at = now() WHERE id = ${input.id} AND learner_id = ${learnerId}`;
  return { deleted: false };
}

/** Deletes one of the learner's entries and all its versions, for good. */
export async function deleteEntryData(input: { id: string }): Promise<{ ok: true }> {
  const learnerId = readLearnerId();
  if (!learnerId) return { ok: true };
  await limitWrite();
  await getDatabase().sql`DELETE FROM journal_entries WHERE id = ${input.id} AND learner_id = ${learnerId}`;
  return { ok: true };
}

export interface ExportedEntry {
  title: string | null;
  prompt: string | null;
  text: string;
  unsavedChanges: string | null;
  from: string;
  createdAt: string;
  savedAt: string | null;
}

/** Every entry, in full, oldest first, for the learner to download. */
export async function exportJournalData(): Promise<ExportedEntry[]> {
  const learnerId = readLearnerId();
  if (!learnerId) return [];
  const rows = await getDatabase().sql<EntryRow>`
    SELECT id, body, draft_body, prompt_id, prompt_text, source, lesson_id, activity_id, created_at, updated_at, saved_at
      FROM journal_entries WHERE learner_id = ${learnerId} ORDER BY created_at, id`;
  return rows.map((r) => {
    const found = r.lesson_id ? LESSONS_BY_ID.get(r.lesson_id) : undefined;
    return {
      title: entryTitle(r),
      prompt: promptFor(r)?.text ?? null,
      text: r.saved_at ? r.body : (r.draft_body ?? ""),
      unsavedChanges: r.saved_at ? r.draft_body : null,
      from: found ? `Unidad ${found.unit.number}, ${found.lesson.title}` : "Journal",
      createdAt: iso(r.created_at)!,
      savedAt: iso(r.saved_at),
    };
  });
}

