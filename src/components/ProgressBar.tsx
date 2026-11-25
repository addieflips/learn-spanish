/**
 * A thin bar: solid = top review strength, outlined = seen, faint = unseen.
 * Scales to any card count, unlike a row of pips.
 */
export function ProgressBar({
  total,
  filled,
  partial = 0,
  color,
  className = "",
  trackColor = "color-mix(in oklab, currentColor 14%, transparent)",
  height = 6,
}: {
  total: number;
  filled: number;
  partial?: number;
  color: string;
  className?: string;
  trackColor?: string;
  height?: number;
}) {
  const safeTotal = Math.max(total, 1);
  const filledPct = Math.min(100, (filled / safeTotal) * 100);
  const partialPct = Math.min(100 - filledPct, (partial / safeTotal) * 100);

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={filled}
      aria-label={`${filled} of ${total} at top review strength`}
      className={`relative w-full overflow-hidden rounded-full ${className}`}
      style={{ height, backgroundColor: trackColor }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-700"
        style={{ width: `${filledPct}%`, backgroundColor: color }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-y-0 transition-[width,left] duration-700"
        style={{
          left: `${filledPct}%`,
          width: `${partialPct}%`,
          backgroundColor: `color-mix(in oklab, ${color} 38%, transparent)`,
        }}
      />
    </div>
  );
}
