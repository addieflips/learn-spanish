// The learner's saved words on Vocabulario (Tarjeta 06, 3 Dec 2026): a short
// list, not a deck. They come back in Repaso on their own.
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import type { SavedWord } from "~/server/saved-words.server";
import { useEs, useT, type Es } from "~/lib/ui-language";
import { SaveWordButton } from "./SaveWord";

/** Shown before "Show all". */
export const SAVED_SHOWN = 12;

const SOURCE: Record<SavedWord["source"], [string, Es]> = {
  tema: ["from a theme", "de un tema"],
  journal: ["from your Journal", ["de tu diario", "de su diario"]],
  leccion: ["from a lesson", "de una lección"],
  lectura: ["from a reading", "de una lectura"],
  tutor: ["from the tutor", "del tutor"],
};

export function SavedWordsSection({ words }: { words: SavedWord[] }) {
  const es = useEs();
  const t = useT();
  const [all, setAll] = useState(false);
  const shown = all ? words : words.slice(0, SAVED_SHOWN);
  return (
    <section id="guardadas" aria-labelledby="guardadas-heading" className="mx-auto mt-16 max-w-6xl scroll-mt-20 px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
        <h2 id="guardadas-heading" lang="es" className="display text-[2rem] sm:text-[2.4rem]">
          {es(["Tus palabras", "Sus palabras"])}
        </h2>
        <p className="max-w-md text-[0.94rem] text-ink-soft">
          {t("Words you saved from a theme or your Journal. They come back in", ["Palabras que guardaste de un tema o de tu diario. Vuelven en", "Palabras que guardó de un tema o de su diario. Vuelven en"])}{" "}
          <Link to="/repaso" className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta">
            Repaso
          </Link>{" "}
          {t("on their own, in a sentence when there is one.", "solas, en una oración cuando la hay.")}
        </p>
      </div>
      {words.length === 0 ? (
        <p className="mt-6 max-w-xl text-ink-soft">
          {t("Nothing saved yet. Tap ", ["Nada guardado todavía. Toca ", "Nada guardado todavía. Toque "])}
          <span className="text-ink">{t("Save", "Guardar")}</span>
          {t(" next to a word in a theme or under a Journal entry to keep it.", [" junto a una palabra de un tema o bajo una entrada del diario para quedártela.", " junto a una palabra de un tema o bajo una entrada del diario para quedársela."])}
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
                    <span lang="es">{w.label}</span> · {t(...SOURCE[w.source])}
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
              {all ? t("Show fewer", "Ver menos") : t(`Show all ${words.length}`, `Ver las ${words.length}`)}
            </button>
          ) : null}
        </>
      )}
    </section>
  );
}
