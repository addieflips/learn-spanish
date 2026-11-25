// Server-only view of the curriculum. The full deck content (thousands of
// cards) is imported here and nowhere in the browser code: pages receive only
// the deck details and the handful of cards they actually show.
import { CARDS_BY_ID, DECKS, DECKS_BY_SLUG, TOTAL_CARDS, type Card, type Deck, type Lesson } from "~/lib/decks";
import type { Accent, Level } from "~/lib/levels";

export { CARDS_BY_ID, DECKS, DECKS_BY_SLUG, TOTAL_CARDS };

/** What a deck tile needs: no card content beyond a few preview words. */
export interface DeckInfo {
  slug: string;
  title: string;
  english: string;
  blurb: string;
  level: Level;
  accent: Accent;
  total: number;
  /** The first few Spanish words, shown as a taste of the deck. */
  preview: string[];
}

/** A card as shown on the study screen. */
export interface StudyCard {
  id: string;
  es: string;
  en: string;
  say: string;
  kind: string;
  article?: string;
  note?: string;
  example: { es: string; en: string };
}

/** One option in a multiple-choice question. */
export interface Choice {
  id: string;
  en: string;
}

export interface StudyDeck {
  slug: string;
  title: string;
  english: string;
  level: Level;
  accent: Accent;
  total: number;
  lesson?: Lesson;
}

const PREVIEW_WORDS = 5;

export function deckInfo(deck: Deck): DeckInfo {
  return {
    slug: deck.slug,
    title: deck.title,
    english: deck.english,
    blurb: deck.blurb,
    level: deck.level,
    accent: deck.accent,
    total: deck.cards.length,
    preview: deck.cards.slice(0, PREVIEW_WORDS).map((card) => card.es),
  };
}

export function studyDeck(deck: Deck): StudyDeck {
  return {
    slug: deck.slug,
    title: deck.title,
    english: deck.english,
    level: deck.level,
    accent: deck.accent,
    total: deck.cards.length,
    ...(deck.lesson ? { lesson: deck.lesson } : {}),
  };
}

export function studyCard(card: Card): StudyCard {
  return {
    id: card.id,
    es: card.es,
    en: card.en,
    say: card.say,
    kind: card.kind,
    ...(card.article ? { article: card.article } : {}),
    ...(card.note ? { note: card.note } : {}),
    example: card.example,
  };
}

/** Small seeded random generator, so a card's choices are the same every time. */
function seededRandom(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 15), h | 1);
    h ^= h + Math.imul(h ^ (h >>> 7), h | 61);
    return ((h ^ (h >>> 14)) >>> 0) / 4294967296;
  };
}

/** The right answer plus up to three wrong ones from the same deck, shuffled. */
export function buildChoices(card: Card, deck: Deck): Choice[] {
  const random = seededRandom(card.id);
  // Skip cards whose English repeats an option already chosen, so no question
  // ever shows two identical answers.
  const others = deck.cards.filter((c) => c.id !== card.id && c.en !== card.en);
  const meanings = new Set(others.map((c) => c.en));
  const wrong: Card[] = [];
  const picked = new Set<string>([card.en]);
  while (wrong.length < Math.min(3, meanings.size)) {
    const candidate = others[Math.floor(random() * others.length)];
    if (!picked.has(candidate.en)) {
      picked.add(candidate.en);
      wrong.push(candidate);
    }
  }
  const choices = [card, ...wrong];
  for (let i = choices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [choices[i], choices[j]] = [choices[j], choices[i]];
  }
  return choices.map((c) => ({ id: c.id, en: c.en }));
}

/** Lower-case and strip accents so "numeros" finds "Números". */
export function fold(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

// Built once per server process: one folded string per deck for searching.
let searchIndex: { slug: string; text: string }[] | null = null;

/** Slugs of decks whose title, description or any card matches the query. */
export function searchDecks(query: string): string[] {
  const needle = fold(query.trim());
  if (!needle) return [];
  searchIndex ??= DECKS.map((deck) => ({
    slug: deck.slug,
    text: [deck.title, deck.english, deck.blurb, ...deck.cards.flatMap((c) => [c.es, c.en])].map(fold).join("\n"),
  }));
  return searchIndex.filter((entry) => entry.text.includes(needle)).map((entry) => entry.slug);
}
