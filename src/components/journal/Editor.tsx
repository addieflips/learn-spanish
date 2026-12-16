// The Journal's writing box (Tarjeta 02 §15, S16): autosaves a draft a couple
// of seconds after the learner stops typing, keeps a copy in this browser
// until the server has it (so a dropped connection never loses text), and
// saves the entry when the learner chooses. No word count and no goal.
import { useCallback, useEffect, useRef, useState } from "react";
import { ErrorNote, PrimaryButton, SpecialKeys } from "~/components/lesson/Graded";
import { errorRef, isOffline } from "~/lib/errors";
import { timeLabel } from "./format";
import { useEs, useT, type Es } from "~/lib/ui-language";
import { discardJournalDraft, saveJournalDraft, saveJournalEntry } from "~/server/functions";

const AUTOSAVE_MS = 2000;
export const MAX_ENTRY_CHARS = 8000;

type Status =
  | { kind: "idle" }
  | { kind: "saving" }
  | { kind: "draft-saved"; at: string }
  | { kind: "failed"; message: string };

/** A copy of unsaved text in this browser. Wrapped: storage can be blocked. */
const backup = {
  key: (entryId: string | null, promptId: string | null) => `sobremesa.journal.unsaved.${entryId ?? `nueva.${promptId ?? "libre"}`}`,
  read(key: string): { text: string; at: string } | null {
    try {
      const raw = window.localStorage.getItem(key);
      const parsed = raw ? (JSON.parse(raw) as { text?: unknown; at?: unknown }) : null;
      return parsed && typeof parsed.text === "string" && typeof parsed.at === "string" ? { text: parsed.text, at: parsed.at } : null;
    } catch {
      return null;
    }
  },
  write(key: string, text: string) {
    try {
      window.localStorage.setItem(key, JSON.stringify({ text, at: new Date().toISOString() }));
    } catch {
      // Storage full or blocked: the server copy still saves.
    }
  },
  clear(key: string) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  },
};

function failure(caught: unknown, what: readonly [string, Es], t: (en: string, es: Es) => string) {
  console.error("[sobremesa] journal save failed", caught);
  const message = caught instanceof Error ? caught.message : "";
  if (/going a little fast|Write something first|up to \d+ characters|isn't here/.test(message)) return message.replace(/ \(ref [A-Z0-9]{6}\)$/, "");
  const ref = errorRef(caught);
  const [en, es] = what;
  const whatEs = t("", es);
  return isOffline()
    ? t(`${en} didn't save because you seem to be offline. Your text is kept on this device; it saves when you're back.`, [
        `${whatEs} no se guardó porque parece que no tienes conexión. Tu texto se queda en este dispositivo; se guarda cuando vuelvas.`,
        `${whatEs} no se guardó porque parece que no tiene conexión. Su texto se queda en este dispositivo; se guarda cuando vuelva.`,
      ])
    : t(`${en} didn't save just now. Your text is kept on this device, so nothing is lost.`, [
        `${whatEs} no se guardó. Tu texto se queda en este dispositivo, así que no se pierde nada.`,
        `${whatEs} no se guardó. Su texto se queda en este dispositivo, así que no se pierde nada.`,
      ]) + (ref ? t(` (Reference ${ref})`, ` (Referencia ${ref})`) : "");
}

export function Editor({
  entryId: initialId,
  savedBody,
  initialText,
  promptId,
  placeholder,
  isDraftOnly,
  onSaved,
  onDiscarded,
  onCancel,
}: {
  /** null for a new entry: it's created on the first autosave. */
  entryId: string | null;
  /** The entry's saved text, or null if it was never saved. */
  savedBody: string | null;
  initialText: string;
  promptId: string | null;
  placeholder?: string;
  /** The entry exists only as a draft (never saved). */
  isDraftOnly: boolean;
  onSaved: (id: string) => void;
  /** Unsaved changes dropped (deleted: the whole draft entry went). */
  onDiscarded: (deleted: boolean) => void;
  /** Stop editing a saved entry without changes. */
  onCancel?: () => void;
}) {
  const es = useEs();
  const t = useT();
  const [text, setText] = useState(initialText);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [discarding, setDiscarding] = useState(false);
  const [restore, setRestore] = useState<{ text: string; at: string } | null>(null);
  const idRef = useRef<string | null>(initialId);
  const lastSent = useRef(initialText);
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const areaRef = useRef<HTMLTextAreaElement>(null);
  const backupKey = useRef(backup.key(initialId, promptId));

  // Text left unsaved in this browser last time (offline, or the tab closed mid-save).
  useEffect(() => {
    const found = backup.read(backupKey.current);
    if (found && found.text.trim() && found.text !== initialText) setRestore(found);
    else if (found) backup.clear(backupKey.current);
    areaRef.current?.focus({ preventScroll: true });
    // Only on opening.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Saves the draft; calls run one after another so a new entry is created once. */
  const saveDraft = useCallback(
    (value: string) => {
      const run = async () => {
        if (value === lastSent.current) return;
        if (!idRef.current && !value.trim()) return;
        setStatus({ kind: "saving" });
        try {
          const saved = await saveJournalDraft({ data: { id: idRef.current, text: value, promptId } });
          const firstSave = !idRef.current;
          idRef.current = saved.id;
          lastSent.current = value;
          if (firstSave) {
            // The entry now has an id: keep the browser copy under it.
            const newKey = backup.key(saved.id, promptId);
            backup.clear(backupKey.current);
            backupKey.current = newKey;
          }
          backup.clear(backupKey.current);
          setStatus({ kind: "draft-saved", at: saved.updatedAt });
        } catch (caught) {
          setStatus({ kind: "failed", message: failure(caught, ["Your draft", ["Tu borrador", "Su borrador"]], t) });
        }
      };
      queue.current = queue.current.then(run, run);
      return queue.current;
    },
    [promptId],
  );

  const change = (value: string) => {
    setText(value);
    setError(null);
    if (value !== lastSent.current) backup.write(backupKey.current, value);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void saveDraft(value), AUTOSAVE_MS);
  };

  // Leaving the page or hiding the tab: send what's there now.
  const latest = useRef(text);
  latest.current = text;
  useEffect(() => {
    const flush = () => {
      if (timer.current) clearTimeout(timer.current);
      if (latest.current !== lastSent.current) void saveDraft(latest.current);
    };
    const onHide = () => {
      if (document.visibilityState === "hidden") flush();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [saveDraft]);

  const save = async () => {
    if (!text.trim() || saving) return;
    if (timer.current) clearTimeout(timer.current);
    setSaving(true);
    setError(null);
    try {
      await queue.current;
      const saved = await saveJournalEntry({ data: { id: idRef.current, text, promptId } });
      idRef.current = saved.id;
      lastSent.current = text;
      backup.clear(backupKey.current);
      backup.clear(backup.key(saved.id, promptId));
      onSaved(saved.id);
    } catch (caught) {
      setError(failure(caught, ["Your entry", ["Tu entrada", "Su entrada"]], t));
      backup.write(backupKey.current, text);
    } finally {
      setSaving(false);
    }
  };

  const discard = async () => {
    if (timer.current) clearTimeout(timer.current);
    setDiscarding(true);
    setError(null);
    try {
      await queue.current;
      let deleted = true;
      if (idRef.current) deleted = (await discardJournalDraft({ data: { id: idRef.current } })).deleted;
      lastSent.current = text; // nothing left to autosave
      backup.clear(backupKey.current);
      onDiscarded(deleted);
    } catch (caught) {
      setError(failure(caught, ["That", "Eso"], t));
    } finally {
      setDiscarding(false);
    }
  };

  const unchanged = savedBody !== null && text === savedBody;
  const tooLong = text.length > MAX_ENTRY_CHARS;
  const hasSomething = !!idRef.current || !!text.trim();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
    >
      {restore ? (
        <div className="mb-4 rounded-[3px] border border-marigold/60 bg-marigold/10 px-4 py-3 text-[0.92rem]" role="status">
          <p>
            {t(`This device kept some writing from ${timeLabel(restore.at)} that hadn't reached the server.`, `Este dispositivo guardó algo de texto de las ${timeLabel(restore.at)} que no había llegado al servidor.`)}
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <button
              type="button"
              className="underline decoration-marigold underline-offset-4 hover:text-terracotta"
              onClick={() => {
                change(restore.text);
                setRestore(null);
              }}
            >
              {t("Put it back", "Recuperarlo")}
            </button>
            <button
              type="button"
              className="text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink"
              onClick={() => {
                backup.clear(backupKey.current);
                setRestore(null);
              }}
            >
              {t("Keep what's here", "Quedarse con lo de ahora")}
            </button>
          </div>
        </div>
      ) : null}

      <label className="block">
        <span className="sr-only">{t("Your entry, in Spanish", ["Tu entrada, en español", "Su entrada, en español"])}</span>
        <textarea
          ref={areaRef}
          lang="es"
          value={text}
          onChange={(e) => change(e.target.value)}
          rows={10}
          placeholder={placeholder ?? es(["Escribe aquí…", "Escriba aquí…"])}
          autoCapitalize="sentences"
          autoCorrect="off"
          spellCheck={false}
          className="block min-h-[14rem] w-full resize-y rounded-[4px] border border-rule bg-card px-4 py-4 text-[1.15rem] leading-relaxed text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-ink-faint focus-visible:outline-2 focus-visible:outline-terracotta sm:px-5"
          aria-describedby="journal-save-status"
        />
      </label>
      <SpecialKeys target={areaRef} disabled={false} />

      <p id="journal-save-status" className="mt-3 min-h-[1.4em] text-[0.88rem] text-ink-faint" role="status" aria-live="polite">
        {tooLong
          ? t(
              `An entry can be up to ${MAX_ENTRY_CHARS.toLocaleString()} characters. This one has ${text.length.toLocaleString()}.`,
              `Una entrada puede tener hasta ${MAX_ENTRY_CHARS.toLocaleString("es-MX")} caracteres. Esta tiene ${text.length.toLocaleString("es-MX")}.`,
            )
          : status.kind === "saving"
            ? t("Saving your draft…", ["Guardando tu borrador…", "Guardando su borrador…"])
            : status.kind === "draft-saved"
              ? t(`Draft saved at ${timeLabel(status.at)}. You can leave and come back to it.`, [
                  `Borrador guardado a las ${timeLabel(status.at)}. Puedes salir y volver a él.`,
                  `Borrador guardado a las ${timeLabel(status.at)}. Puede salir y volver a él.`,
                ])
              : status.kind === "failed"
                ? status.message
                : t("Your draft saves as you write.", ["Tu borrador se guarda mientras escribes.", "Su borrador se guarda mientras escribe."])}
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <PrimaryButton type="submit" disabled={!text.trim() || tooLong || unchanged} busy={saving}>
          {saving ? t("Saving…", "Guardando…") : savedBody === null ? t("Save entry", "Guardar entrada") : t("Save changes", "Guardar cambios")}
        </PrimaryButton>
        {savedBody !== null && unchanged && onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
          >
            {t("Done", "Listo")}
          </button>
        ) : null}
        {savedBody !== null && !unchanged ? (
          <button
            type="button"
            onClick={() => void discard()}
            disabled={discarding}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full px-4 py-3 text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink disabled:opacity-50"
          >
            {discarding ? t("Going back…", "Volviendo…") : t("Go back to the saved version", "Volver a la versión guardada")}
          </button>
        ) : null}
        {savedBody === null && (isDraftOnly || hasSomething) ? (
          <button
            type="button"
            onClick={() => void discard()}
            disabled={discarding}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full px-4 py-3 text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink disabled:opacity-50"
          >
            {discarding ? t("Deleting…", "Borrando…") : t("Delete this draft", "Borrar este borrador")}
          </button>
        ) : null}
      </div>
      <ErrorNote error={error} />
    </form>
  );
}
