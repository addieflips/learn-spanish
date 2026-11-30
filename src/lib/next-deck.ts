import type { DeckInfo } from "~/server/catalog.server";
import type { DeckSummary } from "~/server/progress.server";

/**
 * Which deck to suggest: the one with the most overdue cards; otherwise the
 * first deck already started that still has unseen cards; otherwise the first
 * untouched deck in ladder order.
 */
export function pickNextDeck(decks: DeckInfo[], summaries: Map<string, DeckSummary>, cardsSeen: number): DeckInfo {
  if (cardsSeen === 0) return decks[0];
  const withSummary = decks.map((deck) => ({ deck, summary: summaries.get(deck.slug) })).filter(
    (d): d is { deck: DeckInfo; summary: DeckSummary } => d.summary !== undefined,
  );
  const mostDue = [...withSummary].sort((a, b) => b.summary.due - a.summary.due)[0];
  if (mostDue && mostDue.summary.due > 0) return mostDue.deck;
  const started = withSummary.find((d) => d.summary.seen > 0 && d.summary.fresh > 0);
  if (started) return started.deck;
  const untouched = withSummary.find((d) => d.summary.fresh > 0);
  return untouched?.deck ?? decks[0];
}
