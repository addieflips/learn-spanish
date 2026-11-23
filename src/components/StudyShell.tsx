import type { ReactNode } from "react";

/** Dark full-height surface used by the study screens. */
export function StudyShell({ children }: { children: ReactNode }) {
  return <main className="min-h-[calc(100dvh-57px)] bg-night text-paper">{children}</main>;
}
