// The curriculum: units in path order, each a short sequence of lessons.
// Lessons are the core of Sobremesa; flashcard decks are optional review.
import { LESSON_LIST } from "./content";
import type { Lesson, Level, Unit } from "./types";

export const UNITS: Unit[] = [
  {
    slug: "pre-sonidos",
    level: "Pre-A1",
    title: "Los sonidos del español",
    english: "The sounds of Spanish",
    summary: "Hear and say the five vowels and the letters that surprise English speakers, then greet people.",
    lessons: ["pre-vocales", "pre-letras", "pre-saludos"],
  },
  {
    slug: "a1-primeros-pasos",
    level: "A1",
    title: "Primeros pasos",
    english: "First steps",
    summary: "Introduce yourself, name the things around you and ask simple questions.",
    lessons: ["a1-presentarse", "a1-el-la", "a1-preguntas"],
  },
  {
    slug: "a1-restaurante",
    level: "A1",
    title: "Comer y comprar",
    english: "Eating out and shopping",
    summary: "Read a taquería menu, order and pay, and buy at the market with prices in pesos.",
    lessons: ["a1-taqueria-carta", "a1-taqueria-pedir", "a1-mercado"],
  },
  {
    slug: "a2-vida-diaria",
    level: "A2",
    title: "La vida diaria",
    english: "Daily life",
    summary: "Describe your routine, say what you did yesterday and make plans with friends.",
    lessons: ["a2-mi-dia", "a2-ayer", "a2-planes"],
  },
  {
    slug: "b1-contar",
    level: "B1",
    title: "Contar y opinar",
    english: "Telling and giving opinions",
    summary: "Tell a story with the right past tenses, give your opinion and explain what hurts.",
    lessons: ["b1-historia", "b1-opinion", "b1-medico"],
  },
  {
    slug: "b2-matices",
    level: "B2",
    title: "Deseos e hipótesis",
    english: "Wishes and hypotheses",
    summary: "Express wishes and feelings about others, and talk about what would happen if…",
    lessons: ["b2-deseos", "b2-hipotesis"],
  },
  {
    slug: "c1-registro",
    level: "C1",
    title: "Registro y matices",
    english: "Register and nuance",
    summary: "Adapt your tone to anyone, and catch irony, sayings and double meanings.",
    lessons: ["c1-registro", "c1-matices"],
  },
  {
    slug: "pro-atencion",
    level: "Profesional",
    title: "Atención al cliente",
    english: "Customer support",
    summary: "Handle a support call from greeting to follow-up in polished Mexican business Spanish.",
    lessons: ["pro-llamada"],
  },
];

export const LEVEL_NAMES: Record<Unit["level"], string> = {
  "Pre-A1": "Antes de empezar",
  A1: "Principiante",
  A2: "Básico",
  B1: "Intermedio",
  B2: "Intermedio alto",
  C1: "Avanzado",
  C2: "Maestría",
  Profesional: "Profesional",
};

export const LESSONS_BY_SLUG = new Map<string, Lesson>(LESSON_LIST.map((l) => [l.slug, l]));

/** Lessons in the order the path presents them; only lessons that exist. */
export const LESSON_ORDER: Lesson[] = UNITS.flatMap((u) =>
  u.lessons.map((s) => LESSONS_BY_SLUG.get(s)).filter((l): l is Lesson => Boolean(l)),
);

export const UNIT_OF = new Map<string, Unit>(UNITS.flatMap((u) => u.lessons.map((s) => [s, u] as const)));

export function lessonsOfUnit(unit: Unit): Lesson[] {
  return unit.lessons.map((s) => LESSONS_BY_SLUG.get(s)).filter((l): l is Lesson => Boolean(l));
}

export function levelOrder(level: Level) {
  return ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2", "Profesional"].indexOf(level);
}
