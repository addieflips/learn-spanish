// Vocabulary by theme (Tarjeta 06 §3, §7, §15; step D). Server-only.
//
// Explore → Vocabulario opens on themes, not decks: each curriculum unit's
// words as one scene (people, places, objects, actions, descriptions,
// expressions), shown in context with an example, with a quiet label of where
// the learner stands (Nuevo · Practicando · Lo entiendo · Lo uso). Decks stay
// openable below, as decided on 24 Nov.
//
// The only activity here is sorting a theme's words into the scene (CL,
// «clasificar»): recognition practice, recorded as evidence that never counts
// toward mastery (Blueprint §7.2; multiple choice and sorting are practice).
import { UNITS } from "~/lib/curriculum";
import { vocabularyCatalogue } from "~/lib/vocabulary/catalog";
import type { GroupSectionKind, VocabularyGroup } from "~/lib/vocabulary/types";
import type { VisibleLabel } from "~/lib/vocabulary/mastery";
import { db as getDatabase } from "./db.server";
import { getConceptProgress, recordEvidenceIn } from "./evidence.server";
import { ensureLearnerId, limitAnswer, markStudyDay, readLearnerId } from "./progress.server";
import { savedConcepts } from "./saved-words.server";
import { canPractise } from "~/lib/vocabulary/word-practice";
import { LEVEL_BY_PATH, CEFR_ORDER } from "~/lib/vocabulary/lesson-links";
import { MY_WORLD_PER_AREA, myWorld } from "~/lib/vocabulary/my-world";
import type { Cefr } from "~/lib/vocabulary/types";
import { loadLifeAreas } from "./preferences.server";

export const SECTION_NAMES: Record<GroupSectionKind, { es: string; en: string }> = {
  personas: { es: "Personas", en: "People" },
  lugares: { es: "Lugares", en: "Places" },
  objetos: { es: "Cosas", en: "Things" },
  alimentos: { es: "Comida y bebida", en: "Food and drink" },
  cuerpo: { es: "El cuerpo", en: "The body" },
  salud: { es: "La salud", en: "Health" },
  acciones: { es: "Acciones", en: "Actions" },
  descripciones: { es: "Cómo es", en: "Describing" },
  expresiones: { es: "Expresiones", en: "Expressions" },
};

export interface ThemeSummary {
  id: string;
  titleEs: string;
  titleEn: string;
  level: string | null;
  unit: { number: number; slug: string } | null;
  words: number;
  /** Words the learner has met (any label but Nuevo). */
  met: number;
  /** Words they understand or use. */
  known: number;
  /** A lesson of this unit was started or finished. */
  reached: boolean;
  preview: string[];
}

export interface ThemesData {
  /** Themes from units the learner has reached, latest first. */
  yours: ThemeSummary[];
  /** The next few themes on the path (open to look at: nothing is locked). */
  upcoming: ThemeSummary[];
  /** Hand-made scenes (the kitchen, the café…). */
  scenes: ThemeSummary[];
  /** «Mi mundo», when the learner chose parts of their life; null before. */
  myWorld: ThemeSummary | null;
}

export interface ThemeWord {
  id: string;
  es: string;
  en: string;
  example: { es: string; en: string } | null;
  label: VisibleLabel;
  /** In the learner's saved words. */
  saved: boolean;
  /** Can be saved (has a written recall for review). */
  savable: boolean;
}

export interface ThemeData {
  id: string;
  titleEs: string;
  titleEn: string;
  level: string | null;
  unit: { number: number; slug: string; title: string } | null;
  /** A scene's sections; for «mi mundo», the learner's life areas. */
  sections: { kind: string; nameEs: string; nameEn: string; words: ThemeWord[] }[];
  counts: Record<VisibleLabel, number>;
}

const unitOfGroup = (g: VocabularyGroup) => UNITS.find((u) => `grupo-${u.slug}` === g.id) ?? null;
const wordsOf = (g: VocabularyGroup) => g.sections.flatMap((s) => s.meaningIds);

async function reachedUnits(learnerId: string | null): Promise<Set<string>> {
  if (!learnerId) return new Set();
  const rows = await getDatabase().sql<{ lesson_id: string }>`
    SELECT lesson_id FROM lesson_progress WHERE learner_id = ${learnerId}`;
  return new Set(rows.map((r) => r.lesson_id.slice(0, 3)));
}

async function labels(learnerId: string | null, ids: string[]): Promise<Map<string, VisibleLabel>> {
  if (!learnerId || !ids.length) return new Map();
  const progress = await getConceptProgress(learnerId, ids);
  // Deck study alone (R7) is never shown as earned: it stays «Nuevo» here.
  return new Map(progress.map((p) => [p.conceptId, p.carriedOver ? "Nuevo" : p.label]));
}

function summary(g: VocabularyGroup, reached: Set<string>, label: Map<string, VisibleLabel>): ThemeSummary {
  const cat = vocabularyCatalogue();
  const unit = unitOfGroup(g);
  const ids = wordsOf(g);
  const of = (id: string) => label.get(cat.aliases.get(id) ?? id) ?? "Nuevo";
  return {
    id: g.id,
    titleEs: g.titleEs,
    titleEn: g.titleEn,
    level: g.level ?? null,
    unit: unit ? { number: unit.number, slug: unit.slug } : null,
    words: ids.length,
    met: ids.filter((id) => of(id) !== "Nuevo").length,
    known: ids.filter((id) => of(id) === "Lo entiendo" || of(id) === "Lo uso").length,
    reached: unit ? reached.has(`U${String(unit.number).padStart(2, "0")}`) : false,
    preview: ids.slice(0, 4).map((id) => cat.meaningsById.get(id)!.es),
  };
}

/** How many upcoming themes to show after the learner's own. */
export const UPCOMING_THEMES = 3;

export async function getThemesData(): Promise<ThemesData> {
  const cat = vocabularyCatalogue();
  const learnerId = readLearnerId();
  const [reached, label] = await Promise.all([reachedUnits(learnerId), labels(learnerId, cat.groups.flatMap(wordsOf))]);
  const unitThemes = cat.groups.filter((g) => unitOfGroup(g)).map((g) => summary(g, reached, label));
  const yours = unitThemes.filter((t) => t.reached).reverse();
  const lastReached = Math.max(0, ...yours.map((t) => t.unit!.number));
  const upcoming = unitThemes.filter((t) => !t.reached && t.unit!.number > lastReached).slice(0, UPCOMING_THEMES);
  const scenes = cat.groups.filter((g) => !unitOfGroup(g)).map((g) => summary(g, reached, label));
  const world = await getMyWorldData();
  const myWorld = world
    ? {
        id: world.id,
        titleEs: world.titleEs,
        titleEn: world.titleEn,
        level: null,
        unit: null,
        words: world.sections.reduce((n, sec) => n + sec.words.length, 0),
        met: world.sections.flatMap((sec) => sec.words).filter((w) => w.label !== "Nuevo").length,
        known: 0, // «mi mundo» leaves out what is already known
        reached: true,
        preview: world.sections.flatMap((sec) => sec.words.slice(0, 1).map((w) => w.es)).slice(0, 4),
      }
    : null;
  return { yours, upcoming, scenes, myWorld };
}

// ---------------------------------------------------------------------------
// «Mi mundo» (Tarjeta 06, extra approved 3 Dec 2026)

export const MY_WORLD_ID = "mi-mundo";

/** The level of the furthest unit the learner has reached (Pre-A1 for a new learner). */
function reachLevel(reached: Set<string>): Cefr {
  let best: Cefr = "Pre-A1";
  for (const u of UNITS) {
    if (!reached.has(`U${String(u.number).padStart(2, "0")}`)) continue;
    const level = LEVEL_BY_PATH[u.level];
    if (level && CEFR_ORDER.indexOf(level) > CEFR_ORDER.indexOf(best)) best = level;
  }
  return best;
}

/**
 * The learner's own theme: words from the parts of life they chose, at or
 * just above their level, leaving out what they already understand or use.
 * Null until they choose.
 */
export async function getMyWorldData(): Promise<ThemeData | null> {
  const learnerId = readLearnerId();
  const areas = await loadLifeAreas(learnerId);
  if (!areas.length) return null;
  const cat = vocabularyCatalogue();
  const reached = await reachedUnits(learnerId);
  const world = myWorld(cat, areas, reachLevel(reached));
  const ids = world.flatMap((a) => a.ids);
  const [label, saved] = await Promise.all([labels(learnerId, ids), learnerId ? savedConcepts(learnerId) : new Map<string, Date>()]);
  const firstExample = new Map<string, { es: string; en: string }>();
  for (const ex of cat.examples) if (!firstExample.has(ex.meaningId)) firstExample.set(ex.meaningId, { es: ex.es, en: ex.en });
  const counts: Record<VisibleLabel, number> = { Nuevo: 0, Practicando: 0, "Lo entiendo": 0, "Lo uso": 0 };
  const sections = world.map(({ area, ids: areaIds }) => ({
    kind: area.id,
    nameEs: area.es,
    nameEn: area.en,
    words: areaIds
      .map((id) => ({ id, l: label.get(id) ?? ("Nuevo" as VisibleLabel) }))
      .filter((w) => w.l !== "Lo entiendo" && w.l !== "Lo uso")
      .slice(0, MY_WORLD_PER_AREA)
      .map(({ id, l }) => {
        const m = cat.meaningsById.get(id)!;
        counts[l]++;
        return { id, es: m.es, en: m.en, example: firstExample.get(id) ?? null, label: l, saved: saved.has(id), savable: true };
      }),
  })).filter((sec) => sec.words.length);
  return { id: MY_WORLD_ID, titleEs: "Mi mundo", titleEn: "Words from your own life", level: null, unit: null, sections, counts };
}

export async function getThemeData(groupId: string): Promise<ThemeData | null> {
  const cat = vocabularyCatalogue();
  const g = cat.groups.find((x) => x.id === groupId);
  if (!g) return null;
  const learnerId = readLearnerId();
  const [label, saved] = await Promise.all([labels(learnerId, wordsOf(g)), learnerId ? savedConcepts(learnerId) : new Map<string, Date>()]);
  const firstExample = new Map<string, { es: string; en: string }>();
  for (const ex of cat.examples) if (!firstExample.has(ex.meaningId)) firstExample.set(ex.meaningId, { es: ex.es, en: ex.en });
  const counts: Record<VisibleLabel, number> = { Nuevo: 0, Practicando: 0, "Lo entiendo": 0, "Lo uso": 0 };
  const sections = g.sections.map((s) => ({
    kind: s.kind,
    nameEs: SECTION_NAMES[s.kind].es,
    nameEn: SECTION_NAMES[s.kind].en,
    words: s.meaningIds.map((id) => {
      const m = cat.meaningsById.get(id)!;
      const l = label.get(cat.aliases.get(id) ?? id) ?? "Nuevo";
      counts[l]++;
      const concept = cat.aliases.get(id) ?? id;
      return { id, es: m.es, en: m.en, example: firstExample.get(id) ?? null, label: l, saved: saved.has(concept), savable: canPractise(cat, id) };
    }),
  }));
  const unit = unitOfGroup(g);
  return {
    id: g.id,
    titleEs: g.titleEs,
    titleEn: g.titleEn,
    level: g.level ?? null,
    unit: unit ? { number: unit.number, slug: unit.slug, title: unit.title } : null,
    sections,
    counts,
  };
}

// ---------------------------------------------------------------------------
// Sorting (CL)

export interface SortRound {
  /** The scene's sections to sort into (at least two). */
  sections: { kind: GroupSectionKind; nameEs: string; nameEn: string }[];
  /** Words to sort, shuffled; their section is checked on the server. */
  words: { id: string; es: string }[];
}

/** Words in one sorting round. */
export const SORT_WORDS = 8;

/** A small stable shuffle, different each day. */
function shuffled<T>(items: T[], seed: string): T[] {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ i, 16777619) >>> 0;
    const j = h % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A round of up to SORT_WORDS words from up to three sections, or null when the scene has only one section. */
export function sortRound(groupId: string, day: string): SortRound | null {
  const g = vocabularyCatalogue().groups.find((x) => x.id === groupId);
  if (!g) return null;
  const usable = g.sections.filter((s) => s.meaningIds.length >= 2);
  if (usable.length < 2) return null;
  const picked = shuffled(usable, `${groupId}|${day}`).slice(0, 3);
  const per = Math.max(2, Math.floor(SORT_WORDS / picked.length));
  const cat = vocabularyCatalogue();
  const words = picked.flatMap((s) => shuffled(s.meaningIds, `${s.kind}|${day}`).slice(0, per)).map((id) => ({ id, es: cat.meaningsById.get(id)!.es }));
  return {
    sections: picked.map((s) => ({ kind: s.kind, nameEs: SECTION_NAMES[s.kind].es, nameEn: SECTION_NAMES[s.kind].en })),
    words: shuffled(words, `words|${day}`),
  };
}

export interface SortResult {
  results: { id: string; correct: boolean; section: GroupSectionKind }[];
}

/**
 * Checks a sorting round and records one CL evidence event per word
 * (receptive, never counts toward mastery). Words not in the theme are refused.
 */
export async function submitSortData(input: {
  groupId: string;
  answers: { id: string; section: string }[];
  localDate: string;
}): Promise<SortResult> {
  const g = vocabularyCatalogue().groups.find((x) => x.id === input.groupId);
  if (!g) throw new Error("Unknown theme");
  const sectionOf = new Map<string, GroupSectionKind>();
  for (const s of g.sections) for (const id of s.meaningIds) sectionOf.set(id, s.kind);
  const answers = input.answers.filter((a, i, all) => sectionOf.has(a.id) && all.findIndex((b) => b.id === a.id) === i).slice(0, SORT_WORDS + 4);
  if (!answers.length) throw new Error("Nothing to check");

  await limitAnswer();
  const learnerId = ensureLearnerId();
  const client = await getDatabase().pool.connect();
  try {
    await client.query("BEGIN");
    await markStudyDay(client, learnerId, input.localDate);
    const results: SortResult["results"] = [];
    for (const a of answers) {
      const section = sectionOf.get(a.id)!;
      const correct = a.section === section;
      await recordEvidenceIn(client, learnerId, {
        conceptId: a.id,
        direction: "receptiva",
        activityType: "CL",
        result: correct ? "correcto" : "incorrecto",
        activityId: `${g.id}#clasificar`,
        localDay: input.localDate,
      });
      results.push({ id: a.id, correct, section });
    }
    await client.query("COMMIT");
    return { results };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
