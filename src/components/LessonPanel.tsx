import type { Lesson } from "~/lib/decks";

/**
 * The written rule for a grammar deck, shown above the cards. Open by default
 * the first time; the learner can fold it away and reopen it whenever.
 */
export function LessonPanel({ lesson, color, defaultOpen }: { lesson: Lesson; color: string; defaultOpen: boolean }) {
  return (
    <details
      open={defaultOpen}
      className="group/lesson mt-6 overflow-hidden rounded-[4px] border border-rule bg-card"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-3.5 sm:px-7 [&::-webkit-details-marker]:hidden">
        <span className="flex items-baseline gap-3">
          <span className="eyebrow" style={{ color }}>
            La regla
          </span>
          <span className="text-[0.92rem] text-ink-soft">How this works</span>
        </span>
        <span
          aria-hidden="true"
          className="font-mono text-[0.78rem] text-ink-faint transition-transform duration-300 group-open/lesson:rotate-180"
        >
          ↓
        </span>
      </summary>
      <div className="border-t border-rule px-5 pb-6 pt-5 sm:px-7">
        <p className="max-w-2xl text-[0.98rem] leading-relaxed text-ink">{lesson.intro}</p>
        <ol className="mt-5 flex flex-col gap-3.5">
          {lesson.points.map((point, i) => (
            <li key={point.rule} className="grid grid-cols-[auto_1fr] gap-x-4">
              <span className="font-mono text-[0.72rem] leading-[1.6rem] text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="text-[0.95rem] text-ink">{point.rule}</p>
                <p
                  lang="es"
                  className="display-italic mt-0.5 text-[1.05rem]"
                  style={{ color: `color-mix(in oklab, ${color} 75%, var(--color-ink))` }}
                >
                  {point.examples}
                </p>
              </div>
            </li>
          ))}
        </ol>
        {lesson.table ? (
          <figure className="mt-6">
            <figcaption className="eyebrow text-ink-faint">{lesson.table.caption}</figcaption>
            <div className="mt-2.5 overflow-x-auto">
              <table className="w-full min-w-[280px] border-collapse text-left text-[0.92rem]">
                <thead>
                  <tr>
                    {lesson.table.headers.map((h) => (
                      <th key={h} scope="col" className="border-b border-rule py-2 pr-4 font-mono text-[0.7rem] font-normal uppercase tracking-[0.12em] text-ink-faint">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {lesson.table.rows.map((row, r) => (
                    <tr key={r} className="border-b border-rule/60 last:border-b-0">
                      {row.map((cell, c) => (
                        <td key={c} className={`py-2 pr-4 ${c === 0 ? "text-ink-soft" : "display text-[1.1rem] text-ink"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </figure>
        ) : null}
      </div>
    </details>
  );
}
