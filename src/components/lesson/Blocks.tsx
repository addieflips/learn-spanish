// Explanation blocks for the lesson player: text, examples, letter grids,
// dialogues and painted signs. Signs are real text drawn in type (not images),
// so they are readable by screen readers and need no illustration yet.
import { PlayButton } from "~/components/audio/PlayButton";
import type { Block } from "~/lib/curriculum/types";
import { RichText } from "./RichText";

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  );
}

export function BlockView({ block }: { block: Block }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="text-[1.05rem] leading-relaxed text-ink">
          <RichText text={block.text} />
        </p>
      );
    case "note":
      return (
        <p className="border-l-2 border-marigold/70 pl-4 text-[0.95rem] leading-relaxed text-ink-soft">
          <RichText text={block.text} />
        </p>
      );
    case "examples":
      return (
        <ul className="divide-y divide-rule rounded-[4px] border border-rule bg-card">
          {block.items.map((item, i) => (
            <li key={i} className="flex flex-wrap items-baseline gap-x-4 gap-y-0.5 px-4 py-2.5">
              <span lang="es" className="display text-[1.3rem] text-ink">
                {item.es}
              </span>
              {item.en ? <span className="text-[0.92rem] text-ink-soft">{item.en}</span> : null}
            </li>
          ))}
        </ul>
      );
    case "letters":
      return <LetterGrid block={block} />;
    case "dialogue":
      return (
        <div className="space-y-2.5 rounded-[4px] border border-rule bg-card px-4 py-4 sm:px-5">
          {block.lines.map((line, i) => (
            <p key={i} className="grid grid-cols-[auto_1fr] gap-x-3">
              <span className="eyebrow pt-[0.35rem] text-ink-faint">{line.who}</span>
              <span>
                <span lang="es" className="display-italic block text-[1.25rem] leading-snug text-ink">
                  {line.es}
                </span>
                {line.en ? <span className="block text-[0.88rem] text-ink-soft">{line.en}</span> : null}
              </span>
            </p>
          ))}
        </div>
      );
    case "sign":
      return <Sign block={block} />;
  }
}

function LetterGrid({ block }: { block: Extract<Block, { kind: "letters" }> }) {
  const withNames = block.letters.some((l) => l.names);
  return (
    <ul
      className={`grid gap-2 ${withNames ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-5 sm:grid-cols-7 md:grid-cols-9"}`}
      aria-label="Letters"
    >
      {block.letters.map((l) => {
        const marked = block.highlight?.includes(l.lower);
        return (
          <li
            key={l.lower}
            className="rounded-[4px] border bg-card px-3 py-2.5"
            style={{ borderColor: marked ? "var(--color-marigold)" : "var(--color-rule)" }}
          >
            <span lang="es" className="display text-[1.6rem] text-ink" aria-label={`${l.upper}, ${l.lower}`}>
              {l.upper}
              <span className="ml-1 text-ink-soft">{l.lower}</span>
            </span>
            {l.names ? (
              <span className="mt-1 block">
                <span className="flex items-center justify-between gap-2">
                  <span lang="es" className="display-italic block text-[1.1rem] text-terracotta">
                    {l.names[0]}
                  </span>
                  {l.clips?.[0] ? <PlayButton clip={l.clips[0]} label={`Listen: ${l.names[0]}`} /> : null}
                </span>
                {l.names.length > 1 ? (
                  <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.8rem] text-ink-soft">
                    <span>also</span>
                    {l.names.slice(1).map((name, i) => (
                      <span key={name} className="inline-flex items-center gap-1">
                        <span lang="es">
                          {name}
                          {i < l.names!.length - 2 ? "," : ""}
                        </span>
                        {l.clips?.[i + 1] ? <PlayButton clip={l.clips[i + 1]!} label={`Listen: ${name}`} /> : null}
                      </span>
                    ))}
                  </span>
                ) : null}
                {l.say ? <span className="mt-0.5 block font-mono text-[0.72rem] tracking-[0.04em] text-ink-faint">{l.say}</span> : null}
              </span>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

const SIGN_STYLES: Record<Extract<Block, { kind: "sign" }>["style"], { box: string; text: string }> = {
  // Wooden letters above a café counter.
  cafe: {
    box: "border-[#7a4a2c] bg-[#8a5a3a] shadow-[inset_0_2px_0_rgba(255,255,255,0.12),0_14px_26px_-18px_rgba(36,28,21,0.8)]",
    text: "text-[#f6e7cc] display tracking-[0.12em]",
  },
  // A painted street sign: cream board, blue lettering, terracotta border.
  street: {
    box: "border-terracotta bg-[#f7ecd6] border-[3px]",
    text: "text-azulejo display tracking-[0.04em]",
  },
  // A slate menu board with chalk writing.
  menu: {
    box: "border-[#5b4a3a] bg-[#2f2a24]",
    text: "text-[#efe4cf] display-italic",
  },
  // A clinic appointment list on paper.
  clinic: {
    box: "border-rule bg-card",
    text: "font-mono text-ink tracking-[0.02em]",
  },
};

function Sign({ block }: { block: Extract<Block, { kind: "sign" }> }) {
  const style = SIGN_STYLES[block.style];
  return (
    <figure className="m-0">
      <div className={`rounded-[6px] border px-5 py-5 text-center sm:px-8 ${style.box}`}>
        {block.lines.map((line, i) => (
          <p
            key={i}
            lang="es"
            className={`${style.text} ${i === 0 ? "text-[1.45rem] sm:text-[1.8rem]" : "mt-1.5 text-[1.02rem] sm:text-[1.15rem]"} break-words leading-snug`}
          >
            {block.highlight ? highlightIn(line, block.highlight) : line}
          </p>
        ))}
      </div>
      <figcaption className="mt-2 text-[0.85rem] text-ink-soft">{block.caption}</figcaption>
    </figure>
  );
}

function highlightIn(line: string, mark: string) {
  const parts = line.split(mark);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 ? <span className="rounded-[3px] bg-marigold px-1 text-ink">{mark}</span> : null}
    </span>
  ));
}
