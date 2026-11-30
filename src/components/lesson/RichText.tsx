import { Fragment } from "react";

/**
 * Lesson text with Spanish marked as *text*: shown in italics and tagged
 * lang="es", so screen readers switch to a Spanish voice for it.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  const parts = text.split("*");
  return (
    <span className={className}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <em key={i} lang="es" className="display-italic">
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </span>
  );
}

/** The same text without markup, for labels and alt text. */
export function plainText(text: string): string {
  return text.replace(/\*/g, "");
}
