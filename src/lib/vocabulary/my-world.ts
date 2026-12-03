// «Mi mundo» (Tarjeta 06, extra approved by Addie on 3 Dec 2026). Server-only.
//
// A personal set of words from the parts of life the learner chooses (work,
// family, home, food…), shown as a theme of its own. It never replaces the
// curriculum: it is a place to look around and save words from.
//
// Which words, in order:
//   1. Words the curriculum teaches up to one level past where the learner is
//      (curriculum order, core words first). Never words far above it.
//   2. Then everyday words of that area not taught by the curriculum yet,
//      single words before phrases, in catalogue order (beginner decks come
//      first there). Deck levels are only an order here, never a CEFR level.
//   Professional words (the parallel track) join «work» only from B1, and
//   only when the learner chose work (CU4).
import type { VocabularyCatalogue } from "./catalog";
import { CEFR_ORDER } from "./lesson-links";
import { canPractise } from "./word-practice";
import type { Cefr, VocabularyMeaning } from "./types";

export interface LifeArea {
  id: string;
  es: string;
  en: string;
  /** Category ids (or prefixes) whose words belong here. */
  categories: string[];
}

/** A fixed list, so the choice stays simple (and checked). */
export const LIFE_AREAS: readonly LifeArea[] = [
  { id: "trabajo", es: "El trabajo", en: "Work", categories: ["trabajo-y-estudios/trabajo", "trabajo-y-estudios/oficina", "trabajo-y-estudios/comunicacion-profesional", "trabajo-y-estudios/atencion-al-cliente"] },
  { id: "estudios", es: "Los estudios", en: "Studying", categories: ["trabajo-y-estudios/escuela"] },
  { id: "familia", es: "La familia y los amigos", en: "Family and friends", categories: ["personas-y-relaciones"] },
  { id: "casa", es: "La casa", en: "Home", categories: ["hogar-y-objetos"] },
  { id: "comida", es: "La comida", en: "Food and cooking", categories: ["comida-y-bebidas"] },
  { id: "salud", es: "La salud", en: "Health", categories: ["salud-y-bienestar", "cuerpo-y-cuidado-personal"] },
  { id: "viajes", es: "Viajar y moverse", en: "Travel and getting around", categories: ["transporte-y-desplazamientos", "lugares-y-ubicaciones"] },
  { id: "compras", es: "Las compras", en: "Shopping and money", categories: ["compras-y-dinero", "ropa-y-accesorios"] },
  { id: "tiempo-libre", es: "El tiempo libre", en: "Free time", categories: ["ocio-deportes-y-cultura"] },
  { id: "tecnologia", es: "La tecnología", en: "Phones and computers", categories: ["tecnologia-y-comunicacion"] },
  { id: "naturaleza", es: "La naturaleza", en: "Nature and animals", categories: ["naturaleza-y-medioambiente", "animales"] },
];

export const LIFE_AREA_IDS = LIFE_AREAS.map((a) => a.id);
export const isLifeArea = (id: unknown): id is string => typeof id === "string" && LIFE_AREA_IDS.includes(id);

/** Words per area in «mi mundo». */
export const MY_WORLD_PER_AREA = 12;

const inArea = (area: LifeArea, m: VocabularyMeaning) =>
  m.categoryIds.some((c) => area.categories.some((a) => c === a || c.startsWith(`${a}/`)));

/** The level after `level` (C2 stays C2). */
function nextLevel(level: Cefr): Cefr {
  const i = CEFR_ORDER.indexOf(level);
  return CEFR_ORDER[Math.min(i + 1, CEFR_ORDER.length - 1)];
}

export interface MyWorldArea {
  area: LifeArea;
  ids: string[];
}

/**
 * The learner's «mi mundo»: for each chosen area (in the fixed order), the
 * senses that can be saved and practised, best first, each in one area only.
 * The server drops what the learner already understands or uses and keeps
 * MY_WORLD_PER_AREA. `reach` is the
 * level of the furthest unit the learner has reached (Pre-A1 for a new learner).
 */
export function myWorld(cat: VocabularyCatalogue, areaIds: string[], reach: Cefr): MyWorldArea[] {
  const upTo = CEFR_ORDER.indexOf(nextLevel(reach));
  const professionalOk = CEFR_ORDER.indexOf(reach) >= CEFR_ORDER.indexOf("B1");
  const order = new Map(cat.meanings.map((m, i) => [m.id, i]));
  const used = new Set<string>();
  const out: MyWorldArea[] = [];
  for (const area of LIFE_AREAS) {
    if (!areaIds.includes(area.id)) continue;
    const pool = cat.meanings.filter(
      (m) =>
        !cat.aliases.has(m.id) &&
        !used.has(m.id) &&
        inArea(area, m) &&
        (m.track === "general" || (area.id === "trabajo" && professionalOk)) &&
        (m.level === null || CEFR_ORDER.indexOf(m.level) <= upTo) &&
        !m.receptiveOnly &&
        canPractise(cat, m.id),
    );
    const taught = pool
      .filter((m) => m.level !== null)
      .sort(
        (a, b) =>
          CEFR_ORDER.indexOf(a.level!) - CEFR_ORDER.indexOf(b.level!) ||
          Number(b.priority === "nucleo") - Number(a.priority === "nucleo") ||
          order.get(a.id)! - order.get(b.id)!,
      );
    const everyday = pool
      .filter((m) => m.level === null && m.track === "general")
      .sort((a, b) => Number(a.es.includes(" ")) - Number(b.es.includes(" ")) || order.get(a.id)! - order.get(b.id)!);
    const ids = [...taught, ...everyday].map((m) => m.id);
    ids.forEach((id) => used.add(id));
    if (ids.length) out.push({ area, ids });
  }
  return out;
}
