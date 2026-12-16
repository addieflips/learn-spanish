// The pages' side of the interface language and tú/usted: the context and
// hooks. The rules themselves are in ui-prefs.ts (no React, so server code can
// use them).
import { createContext, useContext } from "react";
import { DEFAULT_UI_PREFS, inSpanish, pick, pickEs, type Es, type UiPrefs } from "./ui-prefs";

export * from "./ui-prefs";

export const UiPrefsContext = createContext<UiPrefs>(DEFAULT_UI_PREFS);

export function useUiPrefs(): UiPrefs {
  return useContext(UiPrefsContext);
}

/** t(english, spanish): the text for the learner's interface language and tú/usted. */
export function useT(): (en: string, es: Es) => string {
  const prefs = useUiPrefs();
  return (en, es) => pick(prefs, en, es);
}

/** es([tú, usted]): Spanish the app shows in either interface language, in the learner's tú or usted. */
export function useEs(): (es: Es) => string {
  const prefs = useUiPrefs();
  return (es) => pickEs(prefs, es);
}

/** The lang attribute for interface text: "es" when the screens are in Spanish. */
export function useUiLang(): "en" | "es" {
  return inSpanish(useUiPrefs()) ? "es" : "en";
}
