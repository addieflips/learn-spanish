// The session length choice (Blueprint §4.4, §12.2; Tarjeta 02 S3), on Inicio
// (compact: "Time today") and in Me → Ajustes (with what each length holds).
// Saving is immediate; a failed save puts the previous choice back and says so.
import { useEffect, useId, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { SESSION_LENGTHS, type SessionLength } from "~/lib/session-length";
import { setSessionLength } from "~/server/functions";
import { errorRef, isOffline } from "~/lib/errors";
import { useT, type Es } from "~/lib/ui-language";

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

export function SessionLengthChoice({ value, variant }: { value: SessionLength; variant: "compact" | "full" }) {
  const router = useRouter();
  const t = useT();
  const name = useId();
  const [chosen, setChosen] = useState<SessionLength>(value);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  // A fresh value from the server (another tab or device) replaces ours when we're not mid-save.
  useEffect(() => {
    setChosen(value);
  }, [value]);

  const choose = async (next: SessionLength) => {
    if (next === chosen || status === "saving") return;
    const previous = chosen;
    setChosen(next);
    setStatus("saving");
    setError(null);
    try {
      await setSessionLength({ data: { length: next } });
      setStatus("saved");
      await router.invalidate();
    } catch (caught) {
      setChosen(previous);
      setStatus("error");
      setError(saveError(caught, t));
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

  if (variant === "compact") {
    return (
      <fieldset className="mt-5">
        <legend className="float-left mr-3 flex min-h-[40px] items-center text-[0.95rem] text-ink-soft">{t("Time today", "Tiempo hoy")}</legend>
        <div className="flex flex-wrap items-center gap-2">
          {SESSION_LENGTHS.map((s) => (
            <label
              key={s.id}
              className={`relative inline-flex min-h-[40px] cursor-pointer items-center rounded-full border px-4 text-[0.92rem] transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta ${
                chosen === s.id ? "border-ink bg-ink text-paper" : "border-rule bg-card text-ink-soft hover:border-ink-faint hover:text-ink"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={s.id}
                checked={chosen === s.id}
                onChange={() => void choose(s.id)}
                className="sr-only"
              />
              <span>{s.minutes} min</span>
              <span className="sr-only">{t(`, ${s.label.toLowerCase()} session`, `, sesión ${s.labelEs.toLowerCase()}`)}</span>
            </label>
          ))}
        </div>
        <p className="mt-2 min-h-[1.4em] text-[0.86rem] text-ink-faint" role="status" aria-live="polite">
          {status === "error" ? <span className="text-terracotta">{message}</span> : message}
        </p>
      </fieldset>
    );
  }

  return (
    <fieldset>
      <legend className="sr-only">{t("Session length", "Duración de la sesión")}</legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {SESSION_LENGTHS.map((s) => (
          <label
            key={s.id}
            className={`relative flex cursor-pointer flex-col rounded-[4px] border px-4 py-4 transition-colors duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-terracotta ${
              chosen === s.id ? "border-ink bg-paper" : "border-rule bg-card hover:border-ink-faint"
            }`}
          >
            <input type="radio" name={name} value={s.id} checked={chosen === s.id} onChange={() => void choose(s.id)} className="sr-only" />
            <span className="flex items-center justify-between gap-2">
              <span className="text-[1.02rem] text-ink">{t(s.label, s.labelEs)}</span>
              <span
                aria-hidden="true"
                className={`h-3.5 w-3.5 rounded-full border ${chosen === s.id ? "border-ink bg-ink" : "border-ink-faint bg-transparent"}`}
              />
            </span>
            <span className="mt-1 font-mono text-[0.74rem] uppercase tracking-[0.1em] text-ink-faint">{t(`About ${s.minutes} minutes`, `Unos ${s.minutes} minutos`)}</span>
            <span className="mt-2 text-[0.9rem] text-ink-soft">{t(s.holds, s.holdsEs)}</span>
          </label>
        ))}
      </div>
      <p className="mt-3 min-h-[1.4em] text-[0.88rem] text-ink-faint" role="status" aria-live="polite">
        {status === "error" ? <span className="text-terracotta">{message}</span> : message}
      </p>
    </fieldset>
  );
}
