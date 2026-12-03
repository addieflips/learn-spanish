// The learner's saved words on Vocabulario (Tarjeta 06, 3 Dec 2026): a short
// list, not a deck. They come back in Repaso on their own.
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { SavedWord } from "~/server/saved-words.server";
import { SaveWordButton } from "./SaveWord";

/** Shown before "Show all". */
export const SAVED_SHOWN = 12;

const SOURCE: Record<SavedWord["source"], string> = {
  tema: "from a theme",
  journal: "from your Journal",
  leccion: "from a lesson",
  lectura: "from a reading",
  tutor: "from the tutor",
};

export function SavedWordsSection({ words }: { words: SavedWord[] }) {
  const [all, setAll] = useState(false);
  const shown = all ? words : words.slice(0, SAVED_SHOWN);
  return (
    <section id="guardadas" aria-labelledby="guardadas-heading" className="mx-auto mt-16 max-w-6xl scroll-mt-20 px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
        <h2 id="guardadas-heading" lang="es" className="display text-[2rem] sm:text-[2.4rem]">
          Tus palabras
        </h2>
        <p className="max-w-md text-[0.94rem] text-ink-soft">
          Words you saved from a theme or your Journal. They come back in{" "}
          <Link to="/repaso" className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta">
            Repaso
          </Link>{" "}
          on their own, in a sentence when there is one.
        </p>
      </div>
      {words.length === 0 ? (
        <p className="mt-6 max-w-xl text-ink-soft">
          Nothing saved yet. Tap <span className="text-ink">Save</span> next to a word in a theme or under a Journal entry to keep it.
        </p>
      ) : (
        <>
          <ul className="mt-4 grid grid-cols-1 gap-x-10 md:grid-cols-2">
            {shown.map((w) => (
              <li key={w.id} className="flex items-center justify-between gap-4 border-b border-rule/70 py-3">
                <p className="min-w-0">
                  <span lang="es" className="display text-[1.15rem]">
                    {w.es}
                  </span>
                  <span className="ml-2 text-[0.88rem] text-ink-faint">{w.en}</span>
                  <span className="block text-[0.78rem] text-ink-faint">
                    <span lang="es">{w.label}</span> · {SOURCE[w.source]}
                  </span>
                </p>
                <SaveWordButton meaningId={w.id} word={w.es} initiallySaved source={w.source} context={w.context} />
              </li>
            ))}
          </ul>
          {words.length > SAVED_SHOWN ? (
            <button
              type="button"
              onClick={() => setAll((a) => !a)}
              aria-expanded={all}
              className="mt-4 min-h-[44px] text-[0.92rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-terracotta"
            >
              {all ? "Show fewer" : `Show all ${words.length}`}
            </button>
          ) : null}
        </>
      )}
    </section>
  );
}
