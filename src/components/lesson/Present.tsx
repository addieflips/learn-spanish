import { useState } from "react";
import type { DialogueStep, ExplainStep, VocabStep } from "~/lib/lessons/types";
import { AudioButton } from "./AudioButton";

export function ExplainView({ step }: { step: ExplainStep }) {
  return (
    <div>
      <h2 className="display text-[1.9rem] leading-tight sm:text-[2.2rem]">{step.title}</h2>
      <div className="mt-4 flex flex-col gap-3 text-[1.02rem] leading-relaxed text-ink-soft">
        {step.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      {step.examples?.length ? (
        <ul className="mt-6 flex flex-col divide-y divide-rule rounded-[4px] border border-rule bg-card">
          {step.examples.map((ex, i) => (
            <li key={i} className="flex items-start gap-3 px-4 py-3">
              <AudioButton text={ex.es} size="sm" />
              <div className="min-w-0">
                <p className="display text-[1.2rem] leading-snug">{ex.es}</p>
                <p className="text-[0.9rem] text-ink-soft">{ex.en}</p>
                {ex.note ? <p className="mt-1 text-[0.82rem] text-ink-faint">{ex.note}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      {step.table ? <LessonTable table={step.table} /> : null}
      {step.tip ? (
        <p className="mt-6 rounded-[4px] border-l-4 border-marigold bg-marigold/10 px-4 py-3 text-[0.94rem] text-ink">
          <span className="eyebrow mr-2 text-marigold">Ojo</span>
          {step.tip}
        </p>
      ) : null}
    </div>
  );
}

export function LessonTable({ table }: { table: NonNullable<ExplainStep["table"]> }) {
  return (
    <figure className="mt-6">
      <figcaption className="eyebrow text-ink-faint">{table.caption}</figcaption>
      <div className="mt-2 overflow-x-auto rounded-[4px] border border-rule bg-card">
        <table className="w-full min-w-[300px] border-collapse text-left text-[0.95rem]">
          <thead>
            <tr>
              {table.headers.map((h, i) => (
                <th key={i} scope="col" className="border-b border-rule px-4 py-2.5 font-mono text-[0.7rem] font-normal uppercase tracking-[0.12em] text-ink-faint">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, r) => (
              <tr key={r} className="border-b border-rule/70 last:border-b-0">
                {row.map((cell, c) => (
                  <td key={c} className={`px-4 py-2.5 ${c === 0 ? "text-ink-soft" : "display text-[1.08rem]"}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export function VocabView({ step }: { step: VocabStep }) {
  return (
    <div>
      <h2 className="display text-[1.9rem] leading-tight sm:text-[2.2rem]">{step.title}</h2>
      {step.intro ? <p className="mt-3 text-[1.02rem] text-ink-soft">{step.intro}</p> : null}
      <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {step.items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 rounded-[4px] border border-rule bg-card px-4 py-3">
            <AudioButton text={item.es} size="sm" />
            <div className="min-w-0">
              <p className="display text-[1.25rem] leading-snug">{item.es}</p>
              <p className="text-[0.9rem] text-ink-soft">{item.en}</p>
              {item.say ? <p className="mt-0.5 font-mono text-[0.74rem] tracking-[0.04em] text-ink-faint">{item.say}</p> : null}
              {item.note ? <p className="mt-1 text-[0.82rem] text-ink-faint">{item.note}</p> : null}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DialogueView({ step }: { step: DialogueStep }) {
  const [showEn, setShowEn] = useState(!step.hideTranslation);
  const speakers = [...new Set(step.lines.map((l) => l.speaker))];
  return (
    <div>
      <h2 className="display text-[1.9rem] leading-tight sm:text-[2.2rem]">{step.title}</h2>
      <p className="mt-3 text-[1rem] text-ink-soft">{step.context}</p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <AudioButton text={step.lines.map((l) => l.es).join(" ")} label="Escuchar toda la conversación" withSlow />
        <button
          type="button"
          onClick={() => setShowEn((v) => !v)}
          className="rounded-full border border-rule bg-card px-3.5 py-1.5 text-[0.85rem] text-ink-soft hover:border-ink-faint hover:text-ink"
        >
          {showEn ? "Ocultar traducción" : "Mostrar traducción"}
        </button>
      </div>
      <ol className="mt-6 flex flex-col gap-3">
        {step.lines.map((line, i) => {
          const right = speakers.indexOf(line.speaker) % 2 === 1;
          return (
            <li key={i} className={`flex ${right ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-[10px] border px-4 py-3 ${right ? "border-azulejo/30 bg-azulejo/[0.07]" : "border-rule bg-card"}`}>
                <p className="eyebrow text-ink-faint">{line.speaker}</p>
                <div className="mt-1 flex items-start gap-2">
                  <p className="display text-[1.15rem] leading-snug">{line.es}</p>
                  <AudioButton text={line.es} size="sm" />
                </div>
                {showEn ? <p className="mt-1 text-[0.88rem] text-ink-soft">{line.en}</p> : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
