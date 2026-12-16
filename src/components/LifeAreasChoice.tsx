// «Mi mundo» (Tarjeta 06, extra approved 3 Dec 2026): the parts of life the
// learner's personal word set comes from. Saved on each tap; a failed save
// puts the previous choice back and says so. Choosing none is fine.
import { useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { setLifeAreas } from "~/server/functions";
import { useT, useUiLang, type Es } from "~/lib/ui-language";
import { errorRef, isOffline } from "~/lib/errors";

function saveError(caught: unknown, t: (en: string, es: Es) => string) {
  const message = caught instanceof Error ? caught.message : "";
  if (/going a little fast/.test(message)) return message;
  if (isOffline())
    return t("That didn't save because you seem to be offline. Reconnect and try again.", [
      "No se guardó porque parece que no tienes conexión. Vuelve a conectarte e inténtalo otra vez.",
      "No se guardó porque parece que no tiene conexión. Vuelva a conectarse e inténtelo otra vez.",
    ]);
  const ref = errorRef(caught);
  return (
    t("That didn't save. Try again in a moment.", ["No se guardó. Inténtalo de nuevo en un momento.", "No se guardó. Inténtelo de nuevo en un momento."]) +
    (ref ? t(` (Reference ${ref})`, ` (Referencia ${ref})`) : "")
  );
}

export function LifeAreasChoice({ chosen: initial, options }: { chosen: string[]; options: { id: string; es: string; en: string }[] }) {
  const t = useT();
  const lang = useUiLang();
  const router = useRouter();
  const [chosen, setChosen] = useState<string[]>(initial);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const toggle = async (id: string) => {
    if (status === "saving") return;
    const previous = chosen;
    const next = chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id];
    setChosen(next);
    setStatus("saving");
    setError(null);
    try {
      await setLifeAreas({ data: { areas: next } });
      setStatus("saved");
      await router.invalidate();
    } catch (caught) {
      setChosen(previous);
      setStatus("error");
      setError(saveError(caught, t));
    }
  };

  return (
    <fieldset>
      <legend className="sr-only">{t("Parts of your life", ["Partes de tu vida", "Partes de su vida"])}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = chosen.includes(o.id);
          return (
            <label
              key={o.id}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 text-[0.92rem] transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta ${
                on ? "border-ink bg-ink text-paper" : "border-rule bg-paper text-ink-soft hover:border-ink-faint hover:text-ink"
              }`}
            >
              <input type="checkbox" className="sr-only" checked={on} onChange={() => void toggle(o.id)} />
              <span lang="es">{o.es}</span>
              {lang === "en" ? <span className={on ? "text-paper/70" : "text-ink-faint"}>· {o.en}</span> : null}
            </label>
          );
        })}
      </div>
      <p className="mt-3 min-h-[1.4em] text-[0.86rem] text-ink-faint" role="status" aria-live="polite">
        {status === "saving" ? (
          t("Saving…", "Guardando…")
        ) : status === "saved" ? (
          chosen.length ? (
            <>
              {t("Saved.", "Guardado.")}{" "}
              <Link to="/tema/$groupId" params={{ groupId: "mi-mundo" }} className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta">
                {t("Open Mi mundo", ["Abre Mi mundo", "Abra Mi mundo"])}
              </Link>
            </>
          ) : (
            t("Saved. Mi mundo is hidden until you choose something.", ["Guardado. Mi mundo queda oculto hasta que elijas algo.", "Guardado. Mi mundo queda oculto hasta que elija algo."])
          )
        ) : status === "error" ? (
          <span className="text-terracotta">{error}</span>
        ) : null}
      </p>
    </fieldset>
  );
}
