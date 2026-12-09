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
import type { Block, Lesson, Unit } from "../curriculum/types";
import { DECKS } from "../decks";
import type { VocabularyCatalogue } from "./catalog";
import { withoutArticle, normalize } from "./catalog";
import {
  PUBLISHABLE_STATUSES,
  type Cefr,
  type CourseRole,
  type Skill,
  type VocabularyCourseLink,
  type VocabularyDeckLink,
  type VocabularyDialogue,
  type GroupSectionKind,
  type VocabularyGroup,
  type VocabularyMeaning,
} from "./types";

export const CEFR_ORDER: Cefr[] = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"];

export const LEVEL_BY_PATH: Record<string, Cefr> = {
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
  addUnitGroups(cat, units);
  cat.dialogues = indexDialogues(cat, units, uses);
  cat.deckLinks = linkDecks(cat);
  return cat;
}

/**
 * Level from the lessons: the level of the earliest unit that uses the sense.
 * Units 1–5 use words to illustrate sounds and letters, so they never set a
 * level (the same rule as the Tarjeta 05 links). A level already set by the
 * document or by a person is kept unless the lessons teach the sense earlier.
 */
/**
 * Units 1–5 teach letters, sounds, syllables and reading: their words are
 * examples of a sound or a spelling, not words taught for their meaning, so
 * they set no level and make no theme.
 */
const LITERACY_UNITS = 5;

function fillLevels(cat: VocabularyCatalogue, units: Unit[]) {
  const unitLevel = new Map(units.map((u) => [`U${String(u.number).padStart(2, "0")}`, LEVEL_BY_PATH[u.level]]));
  for (const link of cat.courseLinks) {
    if (link.source !== LESSON_LINK_SOURCE || link.role === "evalua") continue;
    if (Number(link.unit.slice(1)) <= LITERACY_UNITS) continue;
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

// ---------------------------------------------------------------------------
// Dialogues (§16 C7)

/** True when `phrase` appears in `text` as whole words (both normalized). */
function containsWords(text: string, phrase: string): boolean {
  // Most phrases are not in most lines: a plain substring test first keeps
  // indexing fast as the lessons grow (each scene is checked against every known word).
  if (!phrase || !text.includes(phrase)) return false;
  const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}])${esc}($|[^\\p{L}])`, "u").test(text);
}

/**
 * Every dialogue in the lessons, with the senses each line uses. A line is
 * matched only against the senses its own lesson teaches or practises, so a
 * word is never linked to the wrong sense (banco the bench in a lesson about
 * money).
 */
function indexDialogues(cat: VocabularyCatalogue, units: Unit[], uses: Map<string, Use[]>): VocabularyDialogue[] {
  const byLesson = new Map<string, VocabularyMeaning[]>();
  for (const [id, list] of uses) {
    for (const u of list) byLesson.set(u.lesson.id, [...(byLesson.get(u.lesson.id) ?? []), cat.meaningsById.get(id)!]);
  }
  // Besides the lesson's own senses: curriculum words with one clear sense,
  // taught at or below the dialogue's level (known words reused in context).
  const byHead = new Map<string, VocabularyMeaning[]>();
  for (const m of cat.meanings) {
    if (cat.aliases.has(m.id) || m.pos === "frase" || !PUBLISHABLE_STATUSES.includes(m.status)) continue;
    for (const part of m.es.split(/\s*\/\s*/)) {
      const head = withoutArticle(part);
      if (head) byHead.set(head, [...(byHead.get(head) ?? []), m]);
    }
  }
  const known: { m: VocabularyMeaning; head: string }[] = [];
  for (const [head, senses] of byHead) {
    if (senses.length !== 1 || !senses[0].level || FUNCTION_WORDS.has(head) || head.length < 3) continue;
    if (senses[0].pos === "interrogativo") continue; // ¿qué? vs ¡qué bueno!
    known.push({ m: senses[0], head });
  }
  // A scene is repeated on every question about it: match each distinct line once.
  const knownInText = new Map<string, typeof known>();
  const knownIn = (text: string) => {
    let found = knownInText.get(text);
    if (!found) knownInText.set(text, (found = known.filter((k) => containsWords(text, k.head))));
    return found;
  };
  const out: VocabularyDialogue[] = [];
  for (const unit of units) {
    const level = LEVEL_BY_PATH[unit.level];
    for (const lesson of unit.lessons) {
      const senses = byLesson.get(lesson.id) ?? [];
      const own = new Set(senses.map((m) => m.id));
      const forms = [
        ...senses.map((m) => ({ id: m.id, parts: m.es.split(/\s*\/\s*/).map((p) => withoutArticle(p)).filter(Boolean) })),
      ];
      const levelIndex = CEFR_ORDER.indexOf(level);
      for (const a of lesson.activities) {
        const blocks: Block[] = a.kind === "explain" ? a.blocks : a.kind === "wrapup" ? [] : a.scene ? [a.scene] : [];
        let n = 0;
        for (const b of blocks) {
          if (b.kind !== "dialogue") continue;
          n++;
          out.push({
            id: `${a.id}#d${n}`,
            lessonId: lesson.id,
            unit: `U${String(unit.number).padStart(2, "0")}`,
            level: LEVEL_BY_PATH[unit.level] ?? null,
            track: "general",
            lines: b.lines.map((line) => {
              const text = normalize(line.es);
              const meaningIds = [...new Set(forms.filter((f) => f.parts.some((p) => containsWords(text, p))).map((f) => f.id))];
              const knownIds = [...new Set(knownIn(text).filter((k) => CEFR_ORDER.indexOf(k.m.level!) <= levelIndex && !own.has(k.m.id)).map((k) => k.m.id))];
              return { who: line.who, es: line.es, ...(line.en ? { en: line.en } : {}), meaningIds, ...(knownIds.length ? { knownIds } : {}) };
            }),
          });
        }
      }
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// Decks as views (§16 D)

/** A deck is suggested next to a unit when the unit uses at least this many of its senses. */
export const DECK_UNIT_MIN = 3;

function linkDecks(cat: VocabularyCatalogue): VocabularyDeckLink[] {
  const linksByMeaning = new Map<string, VocabularyCourseLink[]>();
  for (const l of cat.courseLinks) linksByMeaning.set(l.meaningId, [...(linksByMeaning.get(l.meaningId) ?? []), l]);
  const out: VocabularyDeckLink[] = [];
  for (const deck of DECKS) {
    if (deck.lesson) continue; // grammar drills
    const meaningIds = [...new Set(deck.cards.map((c) => cat.aliases.get(c.id) ?? c.id))];
    const perUnit = new Map<string, { course: string; ids: Set<string> }>();
    for (const id of meaningIds) {
      for (const l of linksByMeaning.get(id) ?? []) {
        const u = perUnit.get(l.unit) ?? { course: l.course, ids: new Set<string>() };
        u.ids.add(id);
        perUnit.set(l.unit, u);
      }
    }
    const units = [...perUnit.entries()]
      .map(([unit, u]) => ({ unit, course: u.course, count: u.ids.size }))
      .filter((u) => u.count >= DECK_UNIT_MIN)
      .sort((a, b) => b.count - a.count || a.unit.localeCompare(b.unit));
    out.push({ deckSlug: deck.slug, meaningIds, track: deck.level === "Profesional" ? "profesional" : "general", units });
  }
  return out;
}

// ---------------------------------------------------------------------------
// One situation and one pedagogical group per unit (Tarjeta 06 §3, step B)

/** A unit group needs at least this many words to be worth showing as a scene. */
export const UNIT_GROUP_MIN = 6;

const SECTION_ORDER: GroupSectionKind[] = ["personas", "lugares", "objetos", "alimentos", "cuerpo", "salud", "acciones", "descripciones", "expresiones"];

/** What a word does in a scene, from its part of speech and main category. */
/**
 * A theme is a scene: who is there, where, what is around, what people do and
 * say. A noun goes in a section only when that is clear from its category or
 * from these short lists (rooms are places, a doctor is a person, a ticket is
 * a thing). Time words, animals, ideas and other abstract nouns stay out of
 * the scene, because a sorting round must have one right answer; lessons and
 * review still teach them.
 */
const PLACE_NOUNS = new Set([
  "casa", "cocina", "baño", "recámara", "sala", "comedor", "cuarto", "patio", "jardín", "cochera", "oficina", "depa", "departamento",
  "calle", "carretera", "autopista", "avenida", "estación", "aeropuerto", "caseta", "salida", "parada", "terminal", "gasolinera", "glorieta",
  "andén", "zócalo", "gimnasio", "farmacia", "consultorio", "clínica", "hospital", "habitación", "playa", "alberca", "montaña", "rancho",
]);
const PERSON_NOUNS = new Set([
  "doctor", "doctora", "médico", "médica", "enfermero", "enfermera", "dentista", "mesero", "mesera", "don", "seño", "marchante",
  "güero", "licenciado", "novio", "cajero", "vecinos", "jefe", "jefa", "compañero", "vecino", "vecina", "cliente",
]);
const THING_NOUNS = new Set([
  "libro", "mochila", "pluma", "lápiz", "cuaderno", "celular", "computadora", "escritorio", "pantalla", "tableta", "cámara", "llave",
  "cartera", "paraguas", "sombrilla", "regalo", "boleto", "ticket", "recibo", "uniforme", "escalera", "batería", "cuerda", "popote", "pelota", "columpio", "cuenta", "propina",
]);
const THING_CATEGORIES = ["hogar-y-objetos", "ropa-y-accesorios", "transporte-y-desplazamientos/transporte", "transporte-y-desplazamientos/viajes"];
const DETERMINERS = new Set(["este", "ese", "aquel", "otro", "nuestro", "vuestro", "cada", "mismo", "todo", "propio"]);
const UNCLEAR_NOUNS = new Set([
  "beso", "abrazo", "consejo", "favor", "sorpresa", "tráfico", "vuelo", "reservación", "izquierda", "derecha", "metro", "canción",
  "horario", "empresa", "luz", "niñez", "renta", "camión", // camión: a bus in Mexico, a truck elsewhere; taught with its note, not sorted
]);

function sectionFor(cat: VocabularyCatalogue, m: VocabularyMeaning): GroupSectionKind | null {
  const entry = cat.entriesById.get(m.entryId);
  if (entry && entry.entryType !== "palabra") return "expresiones";
  const category = m.categoryIds[0] ?? "";
  const roots = m.categoryIds.map((c) => c.split("/")[0]);
  const head = m.es.split(/[ /]/)[0].toLowerCase();
  switch (m.pos) {
    case "verbo":
      return "acciones";
    case "adjetivo":
      // Possessives and demonstratives (mi, ese, este…) are grammar, not descriptions.
      if (roots[0] === "palabras-funcionales" || category === "interaccion-social/preguntas" || FUNCTION_WORDS.has(head) || DETERMINERS.has(head)) return null;
      return "descripciones";
    case "expresion":
    case "frase":
    case "interjeccion":
      return "expresiones";
    case "sustantivo":
      if (UNCLEAR_NOUNS.has(head)) return null;
      if (PLACE_NOUNS.has(head)) return "lugares";
      if (PERSON_NOUNS.has(head)) return "personas";
      if (THING_NOUNS.has(head)) return "objetos";
      if (roots.includes("comida-y-bebidas")) return "alimentos";
      if (["personas-y-relaciones/familia", "personas-y-relaciones/personas", "personas-y-relaciones/profesiones"].includes(category)) return "personas";
      if (roots[0] === "lugares-y-ubicaciones") return "lugares";
      if (roots[0] === "cuerpo-y-cuidado-personal") return "cuerpo";
      if (roots[0] === "salud-y-bienestar") return "salud";
      if (THING_CATEGORIES.some((c) => category === c || category.startsWith(`${c}/`))) return "objetos";
      return null;
    default:
      // Adverbs (hoy, muy, no, aquí), pronouns, numbers, prepositions… are
      // taught as grammar and time words, not as part of a scene.
      return null;
  }
}

/**
 * The words each unit introduces and practises, as one situation (the unit's
 * own theme, from the curriculum) and one group split by what the words do.
 * Recycled words and unit checks are left out: a group shows what the unit
 * brings. Units with fewer than UNIT_GROUP_MIN words get no group.
 */
function addUnitGroups(cat: VocabularyCatalogue, units: Unit[]) {
  for (const unit of [...units].sort((a, b) => a.number - b.number)) {
    if (unit.number <= LITERACY_UNITS) continue;
    const code = `U${String(unit.number).padStart(2, "0")}`;
    const ids: string[] = [];
    for (const l of cat.courseLinks) {
      if (l.unit !== code || (l.role !== "introduce" && l.role !== "practica")) continue;
      const m = cat.meaningsById.get(l.meaningId);
      if (!m || !PUBLISHABLE_STATUSES.includes(m.status) || ids.includes(m.id)) continue;
      ids.push(m.id);
    }
    const sections = new Map<GroupSectionKind, string[]>();
    for (const id of ids) {
      const kind = sectionFor(cat, cat.meaningsById.get(id)!);
      if (kind) sections.set(kind, [...(sections.get(kind) ?? []), id]);
    }
    const total = [...sections.values()].reduce((n, list) => n + list.length, 0);
    if (total < UNIT_GROUP_MIN) continue;
    const situationId = `unidad-${unit.slug}`;
    cat.situations.push({ id: situationId, nameEs: unit.title, nameEn: unit.english });
    const group: VocabularyGroup = {
      id: `grupo-${unit.slug}`,
      titleEs: unit.title,
      titleEn: unit.english,
      situationId,
      level: LEVEL_BY_PATH[unit.level],
      sections: SECTION_ORDER.filter((k) => sections.get(k)?.length).map((kind) => ({ kind, meaningIds: sections.get(kind)! })),
    };
    cat.groups.push(group);
    for (const id of ids) {
      const m = cat.meaningsById.get(id)!;
      if (!m.situationIds.includes(situationId)) m.situationIds.push(situationId);
    }
  }
}
