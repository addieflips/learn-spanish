import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useT } from "~/lib/ui-language";
import { RichText } from "~/components/lesson/RichText";

/** The way back to the Journal list. Drafts are saved, so leaving is always safe. */
export function BackToJournal() {
  const t = useT();
  return (
    <Link
      to="/journal"
      className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3.5 py-1.5 text-[0.88rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
      aria-label={t("Back to your journal. Your draft is saved.", ["Volver a tu diario. Tu borrador está guardado.", "Volver a su diario. Su borrador está guardado."])}
    >
      <span aria-hidden="true">←</span> {t("Journal", "Diario")}
    </Link>
  );
}

/** The prompt an entry answers, above the writing. */
export function PromptPanel({ title, text, tryToUse, from }: { title: string | null; text: string; tryToUse: string[]; from?: ReactNode }) {
  const t = useT();
  return (
    <aside aria-label={t("Prompt", "Idea")} className="rounded-[4px] border border-rule bg-card px-5 py-4 sm:px-6">
      {from ? <p className="eyebrow text-ink-faint">{from}</p> : null}
      {title ? (
        <p lang="es" className="display mt-1 text-[1.35rem] leading-snug">
          {title}
        </p>
      ) : null}
      <p className="mt-1 text-[0.98rem] text-ink-soft">
        <RichText text={text} />
      </p>
      {tryToUse.length ? (
        <ul className="mt-2.5 space-y-1">
          {tryToUse.map((item) => (
            <li key={item} className="flex gap-2.5 text-[0.9rem] text-ink-soft">
              <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-olive" />
              <RichText text={item} />
            </li>
          ))}
        </ul>
      ) : null}
    </aside>
  );
}
