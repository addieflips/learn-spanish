import { useId } from "react";

/** Repeating Spanish-tile pattern used as a quiet background ornament. */
export function Azulejo({
  className = "",
  size = 44,
  opacity = 0.18,
}: {
  className?: string;
  size?: number;
  opacity?: number;
}) {
  const id = `azulejo-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const r = size;
  return (
    <svg aria-hidden="true" className={className} style={{ opacity }} width="100%" height="100%">
      <defs>
        <pattern id={id} width={r} height={r} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1.1">
            <path d={`M0 ${r / 2} L${r / 2} 0 L${r} ${r / 2} L${r / 2} ${r} Z`} />
            <circle cx={r / 2} cy={r / 2} r={r / 7} />
            <path d={`M0 0 L${r / 5} 0 L0 ${r / 5} Z`} fill="currentColor" stroke="none" />
            <path d={`M${r} ${r} L${r - r / 5} ${r} L${r} ${r - r / 5} Z`} fill="currentColor" stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
