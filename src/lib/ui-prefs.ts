// The interface language and how Sobremesa speaks to the learner (template
// review fix 5; Blueprint §12.3 decision D2; product requirements §16).
//
//   - English is the default: English with fixed Spanish words for core ideas
//     (Inicio, Repaso, Vocabulario, Ajustes…), as the screens already are.
//   - From A2 the learner can switch the interface to Spanish. Lessons stay as
//     they are: their instructions already move into Spanish level by level.
//   - Tú or usted: how the app's own Spanish addresses the learner. It never
//     changes what lessons teach or accept (both are taught and both are right).
//
// Strings live next to the component that shows them: t("Continue", "Continúa")
// or, when tú and usted differ, t("Check", ["Comprueba", "Compruebe"]).
// Pure rules, shared by the server and the pages (no React: server code
// imports this file). The hooks are in ui-language.ts.
export type InterfaceLanguage = "en" | "es";
export type Address = "tu" | "usted";

export interface UiPrefs {
  language: InterfaceLanguage;
  address: Address;
  /** The learner has reached A2, so the Spanish interface can be chosen (D2). */
  spanishAvailable: boolean;
}

export const DEFAULT_UI_PREFS: UiPrefs = { language: "en", address: "tu", spanishAvailable: false };

export const isInterfaceLanguage = (v: unknown): v is InterfaceLanguage => v === "en" || v === "es";
export const isAddress = (v: unknown): v is Address => v === "tu" || v === "usted";

/** Spanish text: one string, or [tú, usted] when the two differ. */
export type Es = string | readonly [tu: string, usted: string];

/** Picks the text for these preferences. The Spanish interface only applies once it's available. */
export function pick(prefs: UiPrefs, en: string, es: Es): string {
  if (prefs.language !== "es" || !prefs.spanishAvailable) return en;
  return typeof es === "string" ? es : es[prefs.address === "usted" ? 1 : 0];
}

/** The app's own Spanish (shown in either interface language): tú or usted. */
export function pickEs(prefs: UiPrefs, es: Es): string {
  return typeof es === "string" ? es : es[prefs.address === "usted" ? 1 : 0];
}

/** Whether the screens are in Spanish now. */
export function inSpanish(prefs: UiPrefs): boolean {
  return prefs.language === "es" && prefs.spanishAvailable;
}

