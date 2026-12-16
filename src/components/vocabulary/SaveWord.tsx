// Save a word for review (Tarjeta 06, 3 Dec 2026). A quiet toggle: saved
// words come back in Repaso on their own, with no deck to manage.
import { useState } from "react";
import { friendlyError } from "~/components/lesson/Graded";
import { useT } from "~/lib/ui-language";
import { saveWord, unsaveWord } from "~/server/functions";

type Source = "tema" | "journal" | "leccion" | "lectura" | "tutor";

export function SaveWordButton({
  meaningId,
  word,
  initiallySaved,
  source,
  context,
  onChange,
}: {
  meaningId: string;
  /** The word, for the button's accessible name. */
  word: string;
  initiallySaved: boolean;
  source: Source;
  context?: string | null;
  onChange?: (saved: boolean) => void;
}) {
  const t = useT();
  const [saved, setSaved] = useState(initiallySaved);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggle = async () => {
    const next = !saved;
    setBusy(true);
    setError(null);
    setSaved(next);
    try {
      if (next) await saveWord({ data: { meaningId, source, context: context ?? null } });
      else await unsaveWord({ data: { meaningId } });
      onChange?.(next);
    } catch (e) {
      setSaved(!next);
      setError(friendlyError(e, ["The word", "La palabra"], t));
    } finally {
      setBusy(false);
    }
  };

  return (
    <span className="inline-flex flex-col items-end">
      <button
        type="button"
        onClick={toggle}
        disabled={busy}
        aria-pressed={saved}
        aria-label={saved ? t(`Saved for review: ${word}. Remove`, `Guardada para repasar: ${word}. Quitar`) : t(`Save ${word} for review`, `Guardar ${word} para repasar`)}
        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full border px-3 text-[0.8rem] transition-colors disabled:opacity-60 ${
          saved ? "border-terracotta/60 bg-terracotta/10 text-terracotta" : "border-rule text-ink-soft hover:border-ink-faint hover:text-ink"
        }`}
      >
        <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5">
          <path d="M4 2.5h8v11l-4-2.8-4 2.8z" strokeLinejoin="round" />
        </svg>
        {saved ? t("Saved", "Guardada") : t("Save", "Guardar")}
      </button>
      {error ? (
        <span role="alert" className="mt-1 max-w-[220px] text-right text-[0.78rem] text-terracotta">
          {error}
        </span>
      ) : null}
    </span>
  );
}
