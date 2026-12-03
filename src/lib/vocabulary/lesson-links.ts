// Course links, levels, priority and prerequisites from the lessons themselves
// (Tarjeta 06 §4, §9, §10). SERVER AND TESTS ONLY: it reads lesson content.
//
// The Tarjeta 05 links (catalog.ts) come from the A1 curriculum document.
// Every later unit (A2, B1, B2…) exists only as lesson code, so this module
// reads each lesson's activities and records, for every vocabulary sense
// they use: the course, unit, lesson, role, depth, skill and first activity.
// Nothing here changes an id or a card; it fills derived fields that were
// empty (`level` when still «pendiente», `priority`, `prerequisites`).
//
// Roles, in curriculum order:
//   introduce — the first lesson that uses the sense (unless the Tarjeta 05
//               document already introduced it earlier: then it's «recicla»);
//   practica  — a later lesson in the same unit;
//   recicla   — a lesson in a later unit;
//   evalua    — a unit check (a lesson that waits some days: `spacedDays`).
// Depth is «productivo» when the lesson asks for the sense in production.
import type { Lesson, Unit } from "../curriculum/types";
import type { VocabularyCatalogue } from "./catalog";
import { withoutArticle, normalize } from "./catalog";
import { PUBLISHABLE_STATUSES, type Cefr, type CourseRole, type Skill, type VocabularyCourseLink, type VocabularyMeaning } from "./types";

export const CEFR_ORDER: Cefr[] = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"];

const LEVEL_BY_PATH: Record<string, Cefr> = {
  "pre-a1": "Pre-A1",
  a1: "A1",
  a2: "A2",
  b1: "B1",
  b2: "B2",
  c1: "C1",
  c2: "C2",
};

export const LESSON_LINK_SOURCE = "lecciones";

/** One use of a sense in one lesson, before it becomes a link. */
interface Use {
  unit: Unit;
  lesson: Lesson;
  productive: boolean;
  skill?: Skill;
  activityId: string;
}

/** Every vocabulary sense each lesson uses, in curriculum order. */
function usesByMeaning(cat: VocabularyCatalogue, units: Unit[], primary: (id: string) => string): Map<string, Use[]> {
  const out = new Map<string, Use[]>();
  const ordered = [...units].sort((a, b) => a.number - b.number);
  for (const unit of ordered) {
    for (const lesson of unit.lessons) {
      const inLesson = new Map<string, Use>();
      for (const a of lesson.activities) {
        const ids = a.kind === "explain" ? a.concepts : a.kind === "wrapup" ? [] : [a.concept];
        for (const raw of ids) {
          const id = primary(raw);
          if (!cat.meaningsById.has(id)) continue; // a sound, grammar or pragmatics concept
          const productive = a.kind !== "explain" && a.kind !== "wrapup" && a.direction === "productiva";
          const skill = a.kind !== "explain" && a.kind !== "wrapup" ? a.skill : undefined;
          const use = inLesson.get(id);
          if (!use) inLesson.set(id, { unit, lesson, productive, activityId: a.id, ...(skill ? { skill } : {}) });
          else if (productive) use.productive = true;
        }
      }
      for (const [id, use] of inLesson) out.set(id, [...(out.get(id) ?? []), use]);
    }
  }
  return out;
}

/** The Tarjeta 05 lesson ids already linked to a sense (they win: they were read by a person). */
function existingLinks(cat: VocabularyCatalogue): Map<string, VocabularyCourseLink[]> {
  const out = new Map<string, VocabularyCourseLink[]>();
  for (const l of cat.courseLinks) out.set(l.meaningId, [...(out.get(l.meaningId) ?? []), l]);
  return out;
}

const lessonOrder = (id: string) => {
  const m = /^U(\d+)\.L(\d+)/.exec(id);
  return m ? Number(m[1]) * 1000 + Number(m[2]) : Number.MAX_SAFE_INTEGER;
};

/**
 * Adds a course link for every (sense, lesson) the lesson code uses and the
 * Tarjeta 05 document didn't already link, then fills levels, priority and
 * prerequisites. Mutates and returns the catalogue.
 */
export function linkLessons(cat: VocabularyCatalogue, units: Unit[]): VocabularyCatalogue {
  const primary = (id: string) => cat.aliases.get(id) ?? id;
  const uses = usesByMeaning(cat, units, primary);
  const before = existingLinks(cat);

  for (const [meaningId, list] of uses) {
    const doc = before.get(meaningId) ?? [];
    const docLessons = new Set(doc.map((l) => l.lesson));
    const firstDoc = Math.min(...doc.filter((l) => l.role === "introduce").map((l) => lessonOrder(l.lesson ?? "")));
    let introducedUnit: number | null = null;
    for (const [i, use] of list.entries()) {
      const order = lessonOrder(use.lesson.id);
      let role: CourseRole;
      if (use.lesson.spacedDays) role = "evalua";
      else if (i === 0 && !(firstDoc < order)) role = "introduce";
      else if (introducedUnit === use.unit.number || (i > 0 && list[i - 1].unit.number === use.unit.number)) role = "practica";
      else role = "recicla";
      if (role === "introduce") introducedUnit = use.unit.number;
      if (docLessons.has(use.lesson.id)) continue; // already linked from the document
      cat.courseLinks.push({
        meaningId,
        course: use.unit.course,
        unit: `U${String(use.unit.number).padStart(2, "0")}`,
        lesson: use.lesson.id,
        role,
        depth: use.productive ? "productivo" : "receptivo",
        ...(use.skill ? { skill: use.skill } : {}),
        activityId: use.activityId,
        source: LESSON_LINK_SOURCE,
      });
    }
  }

  fillLevels(cat, units);
  fillPriority(cat);
  fillPrerequisites(cat);
  return cat;
}

/**
 * Level from the lessons: the level of the earliest unit that uses the sense.
 * Units 1–5 use words to illustrate sounds and letters, so they never set a
 * level (the same rule as the Tarjeta 05 links). A level already set by the
 * document or by a person is kept unless the lessons teach the sense earlier.
 */
function fillLevels(cat: VocabularyCatalogue, units: Unit[]) {
  const unitLevel = new Map(units.map((u) => [`U${String(u.number).padStart(2, "0")}`, LEVEL_BY_PATH[u.level]]));
  for (const link of cat.courseLinks) {
    if (link.source !== LESSON_LINK_SOURCE || link.role === "evalua") continue;
    if (Number(link.unit.slice(1)) <= 5) continue;
    const level = unitLevel.get(link.unit);
    if (!level) continue;
    const m = cat.meaningsById.get(link.meaningId)!;
    if (m.levelSource === "revision") continue; // a person decided
    if (m.level === null || CEFR_ORDER.indexOf(level) < CEFR_ORDER.indexOf(m.level)) {
      m.level = level;
      m.levelSource = "curriculo";
    }
  }
}

/**
 * Priority from the curriculum (decision VF1, Addie 3 Dec 2026): what the
 * curriculum asks learners to produce early is core; what it teaches later,
 * or only for recognition, supports it. Senses the curriculum doesn't use
 * keep no priority (never guessed). A priority set by hand is kept.
 * Frequency (`frequencyBand`) stays empty until a licensed list is chosen.
 */
function fillPriority(cat: VocabularyCatalogue) {
  const productive = new Set<string>();
  const used = new Set<string>();
  for (const l of cat.courseLinks) {
    used.add(l.meaningId);
    if (l.depth === "productivo") productive.add(l.meaningId);
  }
  for (const m of cat.meanings) {
    if (m.priority || !used.has(m.id) || !m.level) continue;
    const early = m.level === "Pre-A1" || m.level === "A1";
    m.priority = early && productive.has(m.id) ? "nucleo" : "apoyo";
  }
}

/** Words that never count as a prerequisite of an expression. */
const FUNCTION_WORDS = new Set([
  "el", "la", "los", "las", "un", "una", "unos", "unas", "lo", "al", "del", "de", "a", "en", "con", "por", "para",
  "y", "o", "que", "se", "me", "te", "le", "les", "nos", "mi", "tu", "su", "sus", "mis", "tus", "es", "no", "si", "sí",
]);

/**
 * Prerequisites (Tarjeta 06 §4): an expression made of words the catalogue
 * also teaches on their own (*tener hambre* → *tener*, *hambre*) lists those
 * words, so lessons and the tutor can build on them. Only when the word has
 * one clear sense, is published and is not taught later than the expression.
 * They guide; they never lock (M2). Prerequisites set by hand are kept.
 */
function fillPrerequisites(cat: VocabularyCatalogue) {
  const single = new Map<string, VocabularyMeaning[]>();
  for (const m of cat.meanings) {
    if (cat.aliases.has(m.id) || m.pos === "frase" || !PUBLISHABLE_STATUSES.includes(m.status)) continue;
    const head = withoutArticle(m.es);
    if (head.includes(" ") || head.includes("/")) continue;
    single.set(head, [...(single.get(head) ?? []), m]);
  }
  for (const m of cat.meanings) {
    if (m.prerequisites?.length || cat.aliases.has(m.id) || !m.level) continue;
    const head = withoutArticle(m.es);
    if (!head.includes(" ") || head.includes("/")) continue;
    const words = normalize(head)
      .replace(/[¿?¡!.,;:«»"]/g, "")
      .split(/\s+/)
      .filter((w) => w && !FUNCTION_WORDS.has(w));
    const prereqs: string[] = [];
    for (const w of words) {
      const senses = single.get(w) ?? [];
      // One clear sense only: banco (bank / bench) is left for a person.
      const distinct = new Set(senses.map((s) => normalize(s.en)));
      if (senses.length === 0 || distinct.size > 1) continue;
      const p = senses[0];
      if (p.id === m.id || !p.level) continue;
      if (CEFR_ORDER.indexOf(p.level) > CEFR_ORDER.indexOf(m.level)) continue;
      if (!prereqs.includes(p.id)) prereqs.push(p.id);
    }
    if (prereqs.length) m.prerequisites = prereqs;
  }
}
