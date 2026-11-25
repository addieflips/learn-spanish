import type { ReactNode } from "react";

/** Full-height surface for the study screens, in the same warm paper palette as the rest of the app. */
export function StudyShell({ children }: { children: ReactNode }) {
  return <main className="min-h-[calc(100dvh-57px)] bg-paper text-ink">{children}</main>;
}
