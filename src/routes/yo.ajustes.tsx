import { createFileRoute } from "@tanstack/react-router";
import { AccountPanel } from "~/components/Account";
import { ErrorScreen } from "~/components/ErrorScreen";
import { MyDataPanel } from "~/components/MyData";
import { MeNav } from "~/components/SectionNav";
import { SessionLengthChoice } from "~/components/SessionLengthChoice";
import { LifeAreasChoice } from "~/components/LifeAreasChoice";
import { AddressChoice, LanguageChoice } from "~/components/UiPrefsChoice";
import { useT, useUiPrefs } from "~/lib/ui-language";
import { getLifeAreas, getSessionLength } from "~/server/functions";

// Me → Ajustes (Foundation blueprint §9.4). Only settings that work are shown:
// session length, tú/usted and the interface language (D2), «mi mundo», the
// account, and your data (download or delete everything). Audio speed and the
// optional reminder arrive with the features they control.
export const Route = createFileRoute("/yo/ajustes")({
  loader: async () => {
    const [sessionLength, lifeAreas] = await Promise.all([getSessionLength(), getLifeAreas()]);
    return { sessionLength, lifeAreas };
  },
  staleTime: 0,
  head: () => ({ meta: [{ title: "Ajustes · Sobremesa" }] }),
  component: AjustesPage,
  pendingComponent: AjustesPending,
  errorComponent: (props) => <ErrorScreen {...props} area="settings" />,
});

function AjustesPage() {
  const { sessionLength, lifeAreas } = Route.useLoaderData();
  const prefs = useUiPrefs();
  const t = useT();
  return (
    <>
      <MeNav />
      <main className="mx-auto max-w-3xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow text-plum">Me</p>
        <h1 lang="es" className="display mt-4 text-[2.6rem] leading-[0.95] sm:text-[3.4rem]">
          Ajustes
        </h1>
        {prefs.language === "es" && prefs.spanishAvailable ? null : <p className="mt-3 text-[1.02rem] text-ink-soft">Settings</p>}

        <section aria-labelledby="length-heading" className="mt-10 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="length-heading" lang="es" className="display text-[1.7rem] leading-tight">
            {t("Tu tiempo", ["Tu tiempo", "Su tiempo"])}
          </h2>
          <p className="mt-1 text-[0.92rem] text-ink-faint">{t("Session length", "Duración de la sesión")}</p>
          <p className="mb-5 mt-3 max-w-xl text-[0.95rem] text-ink-soft">
            {t(
              "How long you usually have. Review rounds and warm-ups fit it, and lessons suggest a good place to stop when the time is up. It's never a daily goal: stopping early is fine, and you can change it here or on Inicio whenever you like.",
              [
                "El tiempo que sueles tener. Los repasos y los calentamientos se ajustan a él, y las lecciones te sugieren un buen momento para parar cuando se acaba. Nunca es una meta diaria: parar antes está bien, y puedes cambiarlo aquí o en Inicio cuando quieras.",
                "El tiempo que suele tener. Los repasos y los calentamientos se ajustan a él, y las lecciones le sugieren un buen momento para parar cuando se acaba. Nunca es una meta diaria: parar antes está bien, y puede cambiarlo aquí o en Inicio cuando quiera.",
              ],
            )}
          </p>
          <SessionLengthChoice value={sessionLength} variant="full" />
        </section>

        <section aria-labelledby="address-heading" className="mt-8 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="address-heading" lang="es" className="display text-[1.7rem] leading-tight">
            ¿Tú o usted?
          </h2>
          <p className="mt-1 text-[0.92rem] text-ink-faint">
            {t("How Sobremesa speaks to you in Spanish", ["Cómo te habla Sobremesa", "Cómo le habla Sobremesa"])}
          </p>
          <p className="mb-5 mt-3 max-w-xl text-[0.95rem] text-ink-soft">
            {t(
              "For the app's own Spanish: the Spanish interface and its messages. Lessons always teach both, and both are always right in your answers.",
              [
                "Para el español de la app: la interfaz en español y sus mensajes. Las lecciones siempre enseñan las dos formas, y las dos son correctas en tus respuestas.",
                "Para el español de la app: la interfaz en español y sus mensajes. Las lecciones siempre enseñan las dos formas, y las dos son correctas en sus respuestas.",
              ],
            )}
          </p>
          <AddressChoice prefs={prefs} />
        </section>

        <section aria-labelledby="language-heading" className="mt-8 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="language-heading" lang="es" className="display text-[1.7rem] leading-tight">
            Idioma
          </h2>
          <p className="mt-1 text-[0.92rem] text-ink-faint">{t("Interface language", "Idioma de la interfaz")}</p>
          <p className="mb-5 mt-3 max-w-xl text-[0.95rem] text-ink-soft">
            {t(
              "Menus, buttons and messages. Lesson explanations follow your level either way: English at first, more and more Spanish from A2.",
              [
                "Menús, botones y mensajes. Las explicaciones de las lecciones siguen tu nivel de todos modos: en inglés al principio y cada vez más en español desde A2.",
                "Menús, botones y mensajes. Las explicaciones de las lecciones siguen su nivel de todos modos: en inglés al principio y cada vez más en español desde A2.",
              ],
            )}
          </p>
          <LanguageChoice prefs={prefs} />
        </section>

        <section
          id="mi-mundo"
          aria-labelledby="world-heading"
          className="mt-8 scroll-mt-20 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9"
        >
          <h2 id="world-heading" lang="es" className="display text-[1.7rem] leading-tight">
            Mi mundo
          </h2>
          <p className="mt-1 text-[0.92rem] text-ink-faint">
            {t("Words from your own life", ["Palabras de tu propia vida", "Palabras de su propia vida"])}
          </p>
          <p className="mb-5 mt-3 max-w-xl text-[0.95rem] text-ink-soft">
            {t(
              "Pick the parts of your life you want to talk about. Vocabulario gathers words from them into a theme of your own, at your level, to look through and save. Choosing «el trabajo» also brings in work words from the professional track once you reach B1. Lessons stay the same.",
              [
                "Elige las partes de tu vida de las que quieres hablar. Vocabulario reúne palabras de ellas en un tema propio, a tu nivel, para mirar y guardar. Elegir «el trabajo» también trae palabras del ámbito profesional cuando llegues a B1. Las lecciones no cambian.",
                "Elija las partes de su vida de las que quiere hablar. Vocabulario reúne palabras de ellas en un tema propio, a su nivel, para mirar y guardar. Elegir «el trabajo» también trae palabras del ámbito profesional cuando llegue a B1. Las lecciones no cambian.",
              ],
            )}
          </p>
          <LifeAreasChoice chosen={lifeAreas.chosen} options={lifeAreas.options} />
        </section>

        <section aria-labelledby="account-heading" className="mt-8 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="account-heading" lang="es" className="display text-[1.7rem] leading-tight">
            {t("Tu cuenta", ["Tu cuenta", "Su cuenta"])}
          </h2>
          <p className="mb-5 mt-1 text-[0.92rem] text-ink-faint">{t("Your account", "Inicio de sesión y progreso guardado")}</p>
          <AccountPanel />
        </section>

        <section aria-labelledby="data-heading" className="mt-8 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="data-heading" lang="es" className="display text-[1.7rem] leading-tight">
            {t("Tus datos", ["Tus datos", "Sus datos"])}
          </h2>
          <p className="mb-5 mt-1 text-[0.92rem] text-ink-faint">{t("Your data", "Descargar o borrar todo")}</p>
          <MyDataPanel />
        </section>

        <section aria-labelledby="later-heading" className="mt-8 px-1">
          <h2 id="later-heading" className="eyebrow text-ink-faint">
            {t("Coming with the features they control", "Llegarán con lo que controlan")}
          </h2>
          <p className="mt-2 max-w-xl text-[0.95rem] text-ink-soft">
            {t(
              "Audio speed and an optional reminder (off unless you turn it on) will appear here once the audio that uses them is ready.",
              [
                "La velocidad del audio y un recordatorio opcional (apagado a menos que lo actives) aparecerán aquí cuando esté listo el audio que los usa.",
                "La velocidad del audio y un recordatorio opcional (apagado a menos que lo active) aparecerán aquí cuando esté listo el audio que los usa.",
              ],
            )}
          </p>
        </section>
      </main>
    </>
  );
}

function AjustesPending() {
  const t = useT();
  return (
    <>
      <MeNav />
      <main aria-busy="true" aria-label={t("Loading your settings", ["Cargando tus ajustes", "Cargando sus ajustes"])} className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="h-3 w-12 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-12 w-1/2 animate-pulse rounded bg-paper-deep" />
        <div className="mt-10 h-48 animate-pulse rounded-[4px] border border-rule bg-card" />
      </main>
    </>
  );
}
