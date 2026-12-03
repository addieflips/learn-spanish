// Words from the learner's own Journal entry that they can keep for review
// (Tarjeta 06, 3 Dec 2026). Only words Sobremesa knows and the learner doesn't
// understand or use yet; saving keeps the sentence they wrote it in.
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { SaveWordButton } from "~/components/vocabulary/SaveWord";
import { friendlyError } from "~/components/lesson/Graded";
import { getEntryWords } from "~/server/functions";
import type { WordInText } from "~/server/saved-words.server";

export function EntryWords({ entryId }: { entryId: string }) {
  const [words, setWords] = useState<WordInText[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    getEntryWords({ data: { id: entryId } })
      .then((w) => live && setWords(w))
      .catch((e) => live && setError(friendlyError(e, "savedWords")));
    return () => {
      live = false;
    };
  }, [entryId]);

  if (error) return null; // optional extra: the entry itself is what matters
  if (words === null) {
    return (
      <p className="mt-8 text-[0.9rem] text-ink-faint" aria-live="polite">
        Looking for words to keep…
      </p>
    );
  }
  if (!words.length) return null;

  return (
    <section aria-labelledby="entry-words" className="mt-10 border-t border-rule pt-6">
      <h2 id="entry-words" className="display text-[1.4rem]">
        Words to keep
      </h2>
      <p className="mt-1 text-[0.92rem] text-ink-soft">
        Words from your entry you're still getting to know. Save one and it comes back in{" "}
        <Link to="/repaso" className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta">
          Repaso
        </Link>
        , no deck needed.
      </p>
      <ul className="mt-4">
        {words.map((w) => (
          <li key={w.id} className="flex items-center justify-between gap-4 border-b border-rule/70 py-3 last:border-b-0">
            <p className="min-w-0">
              <span lang="es" className="display text-[1.15rem]">
                {w.es}
              </span>
              <span className="ml-2 text-[0.88rem] text-ink-faint">{w.en}</span>
            </p>
            <SaveWordButton meaningId={w.id} word={w.es} initiallySaved={w.saved} source="journal" context={w.context} />
          </li>
        ))}
      </ul>
    </section>
  );
}
