// Tú or usted, and the interface language (D2; template review fix 5), in
// Me → Ajustes. Saving is immediate; a failed save puts the previous choice
// back and says so. The Spanish interface is offered from A2; before that the
// option says when it opens instead of being hidden.
import { useEffect, useId, useState, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";
import { errorRef, isOffline } from "~/lib/errors";
import { useT, type Address, type InterfaceLanguage, type UiPrefs } from "~/lib/ui-language";
import { setUiPrefs } from "~/server/functions";

type Status = "idle" | "saving" | "saved" | "error";

function Option({
  name,
  checked,
  disabled,
  onChange,
  title,
  lang,
  children,
}: {
  name: string;
  checked: boolean;
  disabled?: boolean;
  onChange: () => void;
  title: string;
  lang?: string;
  children: ReactNode;
}) {
  return (
    <label
      className={`relative flex flex-col rounded-[4px] border px-4 py-4 transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta ${
        disabled ? "cursor-not-allowed border-rule bg-card opacity-70" : "cursor-pointer"
      } ${checked ? "border-ink bg-paper" : disabled ? "" : "border-rule bg-card hover:border-ink-faint"}`}
    >
      <input type="radio" name={name} checked={checked} disabled={disabled} onChange={onChange} className="sr-only" />
      <span className="flex items-center justify-between gap-2">
        <span lang={lang} className="text-[1.02rem] text-ink">
          {title}
        </span>
        <span
          aria-hidden="true"
          className={`h-3.5 w-3.5 rounded-full border ${checked ? "border-ink bg-ink" : "border-ink-faint bg-transparent"}`}
        />
      </span>
      <span className="mt-2 text-[0.9rem] text-ink-soft">{children}</span>
    </label>
  );
}

function useSave(t: ReturnType<typeof useT>) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const save = async (change: { address?: Address; language?: InterfaceLanguage }, undo: () => void) => {
    setStatus("saving");
    setError(null);
    try {
      await setUiPrefs({ data: change });
      setStatus("saved");
      await router.invalidate();
    } catch (caught) {
      undo();
      setStatus("error");
      const message = caught instanceof Error ? caught.message : "";
      const ref = errorRef(caught);
      setError(
        /going a little fast/.test(message)
          ? message
          : isOffline()
            ? t("That didn't save because you seem to be offline. Reconnect and try again.", [
                "No se guardó porque parece que no tienes conexión. Vuelve a conectarte e inténtalo otra vez.",
                "No se guardó porque parece que no tiene conexión. Vuelva a conectarse e inténtelo otra vez.",
              ])
            : `${t("That didn't save. Try again in a moment.", ["No se guardó. Inténtalo otra vez en un momento.", "No se guardó. Inténtelo otra vez en un momento."])}${ref ? ` (${t("Reference", "Referencia")} ${ref})` : ""}`,
      );
    }
  };
  const message =
    status === "saving"
      ? t("Saving…", "Guardando…")
      : status === "saved"
        ? t("Saved. Change it whenever you like.", ["Guardado. Cámbialo cuando quieras.", "Guardado. Cámbielo cuando quiera."])
        : status === "error"
          ? error
          : null;
  return { save, status, message };
}

function StatusLine({ status, message }: { status: Status; message: string | null }) {
  return (
    <p className="mt-3 min-h-[1.4em] text-[0.88rem] text-ink-faint" role="status" aria-live="polite">
      {status === "error" ? <span className="text-terracotta">{message}</span> : message}
    </p>
  );
}

export function AddressChoice({ prefs }: { prefs: UiPrefs }) {
  const t = useT();
  const name = useId();
  const [chosen, setChosen] = useState<Address>(prefs.address);
  useEffect(() => setChosen(prefs.address), [prefs.address]);
  const { save, status, message } = useSave(t);
  const choose = (next: Address) => {
    if (next === chosen || status === "saving") return;
    const previous = chosen;
    setChosen(next);
    void save({ address: next }, () => setChosen(previous));
  };
  return (
    <fieldset>
      <legend className="sr-only">{t("How Sobremesa speaks to you in Spanish", "Cómo te habla Sobremesa en español")}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        <Option name={name} checked={chosen === "tu"} onChange={() => choose("tu")} title="Tú" lang="es">
          {t("Friendly and everyday, the usual choice for an app in Mexico.", "Cercano y cotidiano, lo más común en una app en México.")}{" "}
          <span lang="es" className="display-italic text-ink">
            ¿Listo para seguir?
          </span>
        </Option>
        <Option name={name} checked={chosen === "usted"} onChange={() => choose("usted")} title="Usted" lang="es">
          {t("More formal and respectful, if you prefer it.", "Más formal y respetuoso, si así lo prefiere.")}{" "}
          <span lang="es" className="display-italic text-ink">
            ¿Está listo para seguir?
          </span>
        </Option>
      </div>
      <StatusLine status={status} message={message} />
    </fieldset>
  );
}

export function LanguageChoice({ prefs }: { prefs: UiPrefs }) {
  const t = useT();
  const name = useId();
  const [chosen, setChosen] = useState<InterfaceLanguage>(prefs.language);
  useEffect(() => setChosen(prefs.language), [prefs.language]);
  const { save, status, message } = useSave(t);
  const choose = (next: InterfaceLanguage) => {
    if (next === chosen || status === "saving") return;
    const previous = chosen;
    setChosen(next);
    void save({ language: next }, () => setChosen(previous));
  };
  const spanish = prefs.spanishAvailable;
  return (
    <fieldset>
      <legend className="sr-only">{t("Interface language", "Idioma de la interfaz")}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        <Option name={name} checked={chosen === "en" || !spanish} onChange={() => choose("en")} title="English">
          {t(
            "English, with Spanish names for the main places: Inicio, Repaso, Vocabulario.",
            "Inglés, con nombres en español para los lugares principales: Inicio, Repaso, Vocabulario.",
          )}
        </Option>
        <Option
          name={name}
          checked={spanish && chosen === "es"}
          disabled={!spanish}
          onChange={() => choose("es")}
          title="Español"
          lang="es"
        >
          {spanish
            ? t("Menus, buttons and messages in Spanish. Lessons stay as they are.", "Menús, botones y mensajes en español. Las lecciones no cambian.")
            : "Opens at A2, once you finish the A1 level check. Until then, explanations work best in English."}
        </Option>
      </div>
      <StatusLine status={status} message={message} />
    </fieldset>
  );
}
