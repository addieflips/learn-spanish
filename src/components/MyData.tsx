// Me → Ajustes → "Tus datos" (Blueprint item 24; Requisitos S18): download
// everything Sobremesa stores about you, or delete all of it. Both act only on
// this learner. Deleting can't be undone, so it asks for a typed word first.
import { useId, useState } from "react";
import { useRouter } from "@tanstack/react-router";
import { useAccount } from "~/components/Account";
import { errorRef, isOffline } from "~/lib/errors";
import { deleteMyData, exportMyData } from "~/server/functions";

function friendly(prefix: string, error: unknown) {
  if (isOffline()) return `${prefix} This needs a connection; try again when you're back online.`;
  const ref = errorRef(error);
  return `${prefix} Try again in a moment.${ref ? ` (Reference ${ref})` : ""}`;
}

export function MyDataPanel() {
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
      setDownloadError(friendly("The download didn't work. Nothing was changed.", error));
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
      setDeleteError(friendly("We couldn't delete your data, so nothing was deleted.", error));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div>
      <p className="max-w-xl text-[0.95rem] text-ink-soft">
        Sobremesa keeps your lessons, answers, review, journal, settings and permissions{user ? " in your account" : " for this browser"}.
        Nothing is sold or shared, and nothing you write is sent to an AI service unless you turn that on.
      </p>

      <div className="mt-5">
        <button
          type="button"
          onClick={download}
          disabled={downloading}
          className="inline-flex min-h-[44px] items-center rounded-full border border-rule px-6 py-2.5 text-ink transition-colors hover:border-ink-faint disabled:opacity-60"
        >
          {downloading ? "Preparing…" : "Download all my data"}
        </button>
        <p className="mt-2 text-[0.85rem] text-ink-faint">A JSON file with everything stored about you.</p>
        {downloadError ? (
          <p role="alert" className="mt-2 text-[0.9rem] text-terracotta">
            {downloadError}
          </p>
        ) : null}
      </div>

      {done ? (
        <div role="status" className="mt-6 max-w-xl rounded-[3px] border border-olive/40 bg-olive/10 px-4 py-3 text-[0.93rem] text-ink">
          Everything Sobremesa stored about you was deleted.
          {done === "signed-out"
            ? " You're signed out. Your sign-in itself (just your email) stays with our sign-in provider; signing in again starts an empty account."
            : done === "deleted"
              ? " Your sign-in was removed too."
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
            Delete everything…
          </button>
        ) : (
          <div className="max-w-xl rounded-[3px] border border-terracotta/40 bg-terracotta/5 px-5 py-5">
            <p className="font-medium text-ink">Delete everything?</p>
            <p className="mt-2 text-[0.93rem] text-ink-soft">
              This deletes your lessons, answers, review, journal entries, settings, permissions{user ? " and your account" : ""}, for good.
              It can't be undone. Download your data first if you want a copy.
            </p>
            <label htmlFor={confirmId} className="mt-4 block text-[0.9rem] text-ink">
              Type <span lang="es" className="font-mono">borrar</span> to confirm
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
                {deleting ? "Deleting…" : "Delete everything"}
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
                Keep my data
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
