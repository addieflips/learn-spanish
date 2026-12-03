// Saved words (Tarjeta 06, extra approved by Addie on 3 Dec 2026). Server-only.
//
// A learner can keep a word from a theme, their Journal or a lesson (the
// tutor will use the same call). A saved word joins spaced review with no
// deck (word-practice.ts). Saving records no evidence and never counts toward
// mastery: only answers do.
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import type { VisibleLabel } from "~/lib/vocabulary/mastery";
import { canPractise, variantsOf } from "~/lib/vocabulary/word-practice";
import { db as getDatabase } from "./db.server";
import { conceptIdFor, getConceptProgress } from "./evidence.server";
import { ensureLearnerId, readLearnerId } from "./progress.server";
import { LIMITS, clientIp, hit } from "./rate-limit.server";

export const SAVE_SOURCES = ["tema", "journal", "leccion", "lectura", "tutor"] as const;
export type SaveSource = (typeof SAVE_SOURCES)[number];

/** A generous ceiling, so one learner can't fill the table. */
export const MAX_SAVED_WORDS = 2000;
export const MAX_CONTEXT = 300;

export class SavedWordError extends Error {}

export interface SavedWord {
  id: string;
  es: string;
  en: string;
  source: SaveSource;
  context: string | null;
  savedAt: string;
  label: VisibleLabel;
}

/** The learner's saved senses (stored ids, aliases resolved), with when each was saved. */
export async function savedConcepts(learnerId: string): Promise<Map<string, Date>> {
  const rows = await getDatabase().sql<{ meaning_id: string; saved_at: Date }>`
    SELECT meaning_id, saved_at FROM saved_words WHERE learner_id = ${learnerId}`;
  return new Map(rows.map((r) => [conceptIdFor(r.meaning_id), new Date(r.saved_at)]));
}

export async function isSaved(learnerId: string, meaningId: string): Promise<boolean> {
  const [row] = await getDatabase().sql<{ n: number }>`
    SELECT count(*)::int AS n FROM saved_words WHERE learner_id = ${learnerId} AND meaning_id = ${conceptIdFor(meaningId)}`;
  return Number(row?.n ?? 0) > 0;
}

export async function listSavedWordsData(): Promise<SavedWord[]> {
  const learnerId = readLearnerId();
  if (!learnerId) return [];
  const rows = await getDatabase().sql<{ meaning_id: string; source: SaveSource; context: string | null; saved_at: Date }>`
    SELECT meaning_id, source, context, saved_at FROM saved_words WHERE learner_id = ${learnerId} ORDER BY saved_at DESC, meaning_id`;
  if (!rows.length) return [];
  const cat = vocabularyCatalogue();
  const progress = await getConceptProgress(learnerId, rows.map((r) => r.meaning_id));
  const label = new Map(progress.map((p) => [p.conceptId, p.carriedOver ? ("Nuevo" as const) : p.label]));
  return rows.flatMap((r) => {
    const m = cat.meaningsById.get(r.meaning_id);
    if (!m) return []; // a sense retired from the catalogue: kept in the table, not shown
    return [{ id: m.id, es: m.es, en: m.en, source: r.source, context: r.context, savedAt: new Date(r.saved_at).toISOString(), label: label.get(m.id) ?? "Nuevo" }];
  });
}

/** Saves a sense for review. Saving again keeps the first time and context. */
export async function saveWordData(input: { meaningId: string; source: SaveSource; context?: string | null }): Promise<{ saved: true; id: string }> {
  const cat = vocabularyCatalogue();
  const id = conceptIdFor(input.meaningId);
  if (!cat.meaningsById.has(id)) throw new SavedWordError("That word isn't in Sobremesa's vocabulary yet");
  if (!canPractise(cat, id)) throw new SavedWordError("That one can't come back in review on its own yet");
  if (!SAVE_SOURCES.includes(input.source)) throw new SavedWordError("Unknown source");
  const context = input.context?.replace(/\s+/g, " ").trim().slice(0, MAX_CONTEXT) || null;

  const isNew = !readLearnerId();
  const ip = clientIp();
  if (isNew && ip !== "unknown") await hit(`new-learner:ip:${ip}`, LIMITS.newLearnersPerIp);
  const learnerId = ensureLearnerId();
  await hit(`saved-words:learner:${learnerId}`, LIMITS.savedWordWritesPerLearner);
  const db = getDatabase();
  await db.sql`INSERT INTO learners (id) VALUES (${learnerId}) ON CONFLICT (id) DO NOTHING`;
  const [count] = await db.sql<{ n: number }>`SELECT count(*)::int AS n FROM saved_words WHERE learner_id = ${learnerId}`;
  if (Number(count?.n ?? 0) >= MAX_SAVED_WORDS) throw new SavedWordError("You've saved a lot of words. Remove a few to save more.");
  await db.sql`
    INSERT INTO saved_words (learner_id, meaning_id, source, context) VALUES (${learnerId}, ${id}, ${input.source}, ${context})
    ON CONFLICT (learner_id, meaning_id) DO NOTHING`;
  return { saved: true, id };
}

/** Removes a saved word. Its answers and review history stay: they are evidence. */
export async function unsaveWordData(input: { meaningId: string }): Promise<{ saved: false; id: string }> {
  const learnerId = readLearnerId();
  const id = conceptIdFor(input.meaningId);
  if (!learnerId) return { saved: false, id };
  await hit(`saved-words:learner:${learnerId}`, LIMITS.savedWordWritesPerLearner);
  await getDatabase().sql`DELETE FROM saved_words WHERE learner_id = ${learnerId} AND meaning_id = ${id}`;
  return { saved: false, id };
}

// ---------------------------------------------------------------------------
// Words in a text (the learner's Journal entry)

export interface WordInText {
  id: string;
  es: string;
  en: string;
  /** The word as the learner wrote it. */
  written: string;
  /** The learner's sentence it appears in (kept with the saved word). */
  context: string;
  saved: boolean;
  label: VisibleLabel;
}

/** How many words to offer from one text. */
export const WORDS_IN_TEXT = 12;

const tokenNorm = (s: string) => s.normalize("NFC").toLocaleLowerCase("es");
let formIndex: Map<string, string[]> | null = null;

/** Single words (and their «-s/-es» plurals) → the senses written that way. */
function forms(): Map<string, string[]> {
  if (formIndex) return formIndex;
  const cat = vocabularyCatalogue();
  const out = new Map<string, string[]>();
  for (const m of cat.meanings) {
    if (cat.aliases.has(m.id) || !canPractise(cat, m.id)) continue;
    for (const v of variantsOf(m)) {
      const w = tokenNorm(v);
      if (!/^\p{L}+$/u.test(w) || w.length < 3) continue;
      for (const f of [w, `${w}s`, `${w}es`]) out.set(f, [...(out.get(f) ?? []), m.id]);
    }
  }
  formIndex = out;
  return out;
}

/** Common words a learner never needs to save from their own text. */
const SKIP = new Set(["que", "con", "por", "para", "los", "las", "una", "unos", "unas", "del", "pero", "muy", "más", "como", "este", "esta", "eso", "esto", "también"]);

/**
 * Catalogue words in the learner's own text that aren't known yet, in the
 * order they appear, for saving. A word written two ways (*cuarto*: a room,
 * a quarter) is offered with each meaning, so the learner picks theirs.
 */
export async function wordsInTextData(text: string): Promise<WordInText[]> {
  const cat = vocabularyCatalogue();
  const index = forms();
  const found: { id: string; written: string; context: string }[] = [];
  const seen = new Set<string>();
  const body = text.slice(0, 20000);
  for (const match of body.matchAll(/\p{L}+/gu)) {
    const w = tokenNorm(match[0]);
    if (SKIP.has(w)) continue;
    for (const id of index.get(w) ?? []) {
      if (seen.has(id)) continue;
      seen.add(id);
      found.push({ id, written: match[0], context: sentenceAround(body, match.index ?? 0) });
    }
  }
  if (!found.length) return [];
  const learnerId = readLearnerId();
  const [progress, saved] = learnerId
    ? await Promise.all([getConceptProgress(learnerId, found.map((f) => f.id)), savedConcepts(learnerId)])
    : [[], new Map<string, Date>()];
  const label = new Map(progress.map((p) => [p.conceptId, p.carriedOver ? ("Nuevo" as const) : p.label]));
  return found
    .map((f) => {
      const m = cat.meaningsById.get(f.id)!;
      return { id: f.id, es: m.es, en: m.en, written: f.written, context: f.context, saved: saved.has(f.id), label: label.get(f.id) ?? ("Nuevo" as VisibleLabel) };
    })
    .filter((w) => w.saved || (w.label !== "Lo entiendo" && w.label !== "Lo uso"))
    .slice(0, WORDS_IN_TEXT);
}

/** The sentence around a position, trimmed to MAX_CONTEXT characters. */
function sentenceAround(text: string, at: number): string {
  const before = text.slice(0, at);
  const start = Math.max(before.lastIndexOf("."), before.lastIndexOf("?"), before.lastIndexOf("!"), before.lastIndexOf("\n")) + 1;
  const rest = text.slice(at);
  const endRel = rest.search(/[.?!\n]/);
  const end = endRel === -1 ? text.length : at + endRel + 1;
  return text.slice(start, end).replace(/\s+/g, " ").trim().slice(0, MAX_CONTEXT);
}

/** Words to save from one of the learner's own Journal entries (none for anyone else's). */
export async function wordsInEntryData(entryId: string): Promise<WordInText[]> {
  const learnerId = readLearnerId();
  if (!learnerId) return [];
  const [row] = await getDatabase().sql<{ body: string }>`
    SELECT body FROM journal_entries WHERE id = ${entryId} AND learner_id = ${learnerId} AND saved_at IS NOT NULL`;
  return row ? wordsInTextData(row.body) : [];
}
