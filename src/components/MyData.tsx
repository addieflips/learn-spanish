// Me → Ajustes → "Tus datos" (Blueprint item 24; Requisitos S18): download
// everything Sobremesa stores about you, or delete all of it. Both act only on
// this learner. Deleting can't be undone, so it asks for a typed word first.
import { useId, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useAccount } from "~/components/Account";
import { errorRef, isOffline } from "~/lib/errors";
import { useT, type Es } from "~/lib/ui-language";
import { deleteMyData, exportMyData } from "~/server/functions";

function friendly(prefix: string, error: unknown, t: (en: string, es: Es) => string) {
  if (isOffline())
    return `${prefix} ${t("This needs a connection; try again when you're back online.", [
      "Esto necesita conexión; inténtalo otra vez cuando vuelvas a estar en línea.",
      "Esto necesita conexión; inténtelo otra vez cuando vuelva a estar en línea.",
    ])}`;
  const ref = errorRef(error);
  return `${prefix} ${t("Try again in a moment.", ["Inténtalo de nuevo en un momento.", "Inténtelo de nuevo en un momento."])}${ref ? t(` (Reference ${ref})`, ` (Referencia ${ref})`) : ""}`;
}

export function MyDataPanel() {
  const t = useT();
  const router = useRouter();
  const { user, forgetSignIn } = useAccount();
  const confirmId = useId();
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [done, setDone] = useState<null | "none" | "deleted" | "signed-out">(null);

  const download = async () => {
    setDownloading(true);
    setDownloadError(null);
    try {
      const { json } = await exportMyData();
      const url = URL.createObjectURL(new Blob([json], { type: "application/json;charset=utf-8" }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "sobremesa-mis-datos.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
      console.error("[sobremesa] data export failed", error);
      setDownloadError(friendly(t("The download didn't work. Nothing was changed.", "La descarga no funcionó. No se cambió nada."), error, t));
    } finally {
      setDownloading(false);
    }
  };

  const erase = async () => {
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteMyData({ data: { confirm: "borrar" } });
      const signIn = await forgetSignIn();
      setDone(signIn);
      setConfirming(false);
      setTyped("");
      await router.invalidate();
    } catch (error) {
      console.error("[sobremesa] delete everything failed", error);
      setDeleteError(friendly(t("We couldn't delete your data, so nothing was deleted.", ["No pudimos borrar tus datos, así que no se borró nada.", "No pudimos borrar sus datos, así que no se borró nada."]), error, t));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <p className="max-w-xl text-[0.95rem] text-ink-soft">
        {t(
          `Sobremesa keeps your lessons, answers, review, journal, settings and permissions${user ? " in your account" : " for this browser"}. Nothing is sold or shared, and nothing you write is sent to an AI service unless you turn that on.`,
          [
            `Sobremesa guarda tus lecciones, respuestas, repaso, diario, ajustes y permisos${user ? " en tu cuenta" : " para este navegador"}. Nada se vende ni se comparte, y nada de lo que escribes se envía a un servicio de IA a menos que lo actives.`,
            `Sobremesa guarda sus lecciones, respuestas, repaso, diario, ajustes y permisos${user ? " en su cuenta" : " para este navegador"}. Nada se vende ni se comparte, y nada de lo que escribe se envía a un servicio de IA a menos que lo active.`,
          ],
        )}
      </p>

      <div className="mt-5">
        <button
          type="button"
          onClick={download}
          disabled={downloading}
          className="inline-flex min-h-[44px] items-center rounded-full border border-rule px-6 py-2.5 text-ink transition-colors hover:border-ink-faint disabled:opacity-60"
        >
          {downloading ? t("Preparing…", "Preparando…") : t("Download all my data", "Descargar todos mis datos")}
        </button>
        <p className="mt-2 text-[0.85rem] text-ink-faint">{t("A JSON file with everything stored about you.", ["Un archivo JSON con todo lo que se guarda sobre ti.", "Un archivo JSON con todo lo que se guarda sobre usted."])}</p>
        {downloadError ? (
          <p role="alert" className="mt-2 text-[0.9rem] text-terracotta">
            {downloadError}
          </p>
        ) : null}
      </div>

      {done ? (
        <div role="status" className="mt-6 max-w-xl rounded-[3px] border border-olive/40 bg-olive/10 px-4 py-3 text-[0.93rem] text-ink">
          {t("Everything Sobremesa stored about you was deleted.", ["Se borró todo lo que Sobremesa guardaba sobre ti.", "Se borró todo lo que Sobremesa guardaba sobre usted."])}
          {done === "signed-out"
            ? t(
                " You're signed out. Your sign-in itself (just your email) stays with our sign-in provider; signing in again starts an empty account.",
                [
                  " Cerraste sesión. Tu inicio de sesión (solo tu email) se queda con nuestro proveedor de inicio de sesión; si vuelves a entrar, empiezas con una cuenta vacía.",
                  " Cerró sesión. Su inicio de sesión (solo su email) se queda con nuestro proveedor de inicio de sesión; si vuelve a entrar, empieza con una cuenta vacía.",
                ],
              )
            : done === "deleted"
              ? t(" Your sign-in was removed too.", [" También se quitó tu inicio de sesión.", " También se quitó su inicio de sesión."])
              : ""}
        </div>
      ) : null}

      <div className="mt-8 border-t border-rule pt-6">
        {!confirming ? (
          <button
            type="button"
            onClick={() => {
              setConfirming(true);
              setDone(null);
            }}
            className="min-h-[44px] text-[0.95rem] text-terracotta underline decoration-terracotta/40 underline-offset-4 hover:decoration-terracotta"
          >
            {t("Delete everything…", "Borrar todo…")}
          </button>
        ) : (
          <div className="max-w-xl rounded-[3px] border border-terracotta/40 bg-terracotta/5 px-5 py-5">
            <p className="font-medium text-ink">{t("Delete everything?", "¿Borrar todo?")}</p>
            <p className="mt-2 text-[0.93rem] text-ink-soft">
              {t(
                `This deletes your lessons, answers, review, journal entries, settings, permissions${user ? " and your account" : ""}, for good. It can't be undone. Download your data first if you want a copy.`,
                [
                  `Esto borra tus lecciones, respuestas, repaso, entradas del diario, ajustes, permisos${user ? " y tu cuenta" : ""}, para siempre. No se puede deshacer. Descarga tus datos antes si quieres una copia.`,
                  `Esto borra sus lecciones, respuestas, repaso, entradas del diario, ajustes, permisos${user ? " y su cuenta" : ""}, para siempre. No se puede deshacer. Descargue sus datos antes si quiere una copia.`,
                ],
              )}
            </p>
            <label htmlFor={confirmId} className="mt-4 block text-[0.9rem] text-ink">
              {t("Type", ["Escribe", "Escriba"])} <span lang="es" className="font-mono">borrar</span> {t("to confirm", "para confirmar")}
            </label>
            <input
              id={confirmId}
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              className="mt-1.5 w-full max-w-[14rem] rounded-[3px] border border-rule bg-card px-3 py-2 text-ink"
            />
            {deleteError ? (
              <p role="alert" className="mt-3 text-[0.9rem] text-terracotta">
                {deleteError}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={erase}
                disabled={typed.trim().toLowerCase() !== "borrar" || deleting}
                className="inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-6 py-2.5 text-paper disabled:opacity-50"
              >
                {deleting ? t("Deleting…", "Borrando…") : t("Delete everything", "Borrar todo")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setConfirming(false);
                  setTyped("");
                  setDeleteError(null);
                }}
                className="inline-flex min-h-[44px] items-center rounded-full border border-rule px-6 py-2.5 text-ink-soft hover:text-ink"
              >
                {t("Keep my data", "Conservar mis datos")}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
