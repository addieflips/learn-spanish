import type { Accent } from "./levels";

const ACCENT_COLORS: Record<Accent, string> = {
  terracotta: "var(--color-terracotta)",
  azulejo: "var(--color-azulejo)",
  marigold: "var(--color-marigold)",
  olive: "var(--color-olive)",
  plum: "var(--color-plum)",
  sea: "var(--color-sea)",
  clay: "var(--color-clay)",
};

export function accentColor(accent: Accent): string {
  return ACCENT_COLORS[accent];
}
