/** A row of small squares: filled = mastered, outlined = seen, faint = unseen. */
export function Pips({
  total,
  filled,
  partial = 0,
  color,
  className = "",
  emptyColor = "color-mix(in oklab, currentColor 18%, transparent)",
}: {
  total: number;
  filled: number;
  partial?: number;
  color: string;
  className?: string;
  emptyColor?: string;
}) {
  return (
    <div className={`flex flex-wrap gap-[3px] ${className}`} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => {
        const isFilled = i < filled;
        const isPartial = !isFilled && i < filled + partial;
        return (
          <span
            key={i}
            className="h-[7px] w-[7px] rounded-[1px]"
            style={{
              backgroundColor: isFilled ? color : isPartial ? "transparent" : emptyColor,
              boxShadow: isPartial ? `inset 0 0 0 1.2px ${color}` : undefined,
            }}
          />
        );
      })}
    </div>
  );
}
