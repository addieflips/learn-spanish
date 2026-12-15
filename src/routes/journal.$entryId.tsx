import { useEffect, useRef, useState } from "react";
import { Link, createFileRoute, notFound, useRouter } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { Editor } from "~/components/journal/Editor";
import { dateLabel, timeLabel } from "~/components/journal/format";
import { BackToJournal, PromptPanel } from "~/components/journal/PromptPanel";
import { EntryWords } from "~/components/journal/EntryWords";
import { ErrorNote } from "~/components/lesson/Graded";
import { errorRef, isOffline } from "~/lib/errors";
import { deleteJournalEntry, getJournalEntry } from "~/server/functions";
import type { EntryDetail } from "~/server/journal.server";

// One Journal entry (Tarjeta 02 §5: /journal/$entryId): read it, edit it
// (drafts autosave, each save keeps a version), or delete it. Only its owner
// can open it; anyone else gets "not here".
export const Route = createFileRoute("/journal/$entryId")({
  validateSearch: (search: Record<string, unknown>): { guardada?: boolean; hoy?: boolean } => ({
    ...(search.guardada === true || search.guardada === "true" ? { guardada: true } : {}),
    // Written from the "Today" plan on Inicio: the saved note leads back to it.
    ...(search.hoy === true || search.hoy === "true" ? { hoy: true } : {}),
  }),
  loader: async ({ params }) => {
    const entry = await getJournalEntry({ data: { id: params.entryId } });
    if (!entry) throw notFound();
    return entry;
  },
  staleTime: 0,
  gcTime: 0,
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.prompt?.title ?? "Entrada"} · Journal · Sobremesa` }] }),
  component: EntryPage,
  notFoundComponent: EntryNotFound,
  errorComponent: (props) => <ErrorScreen {...props} area="journal" />,
});

function EntryPage() {
  const entry = Route.useLoaderData();
  return <Entry key={`${entry.id}-${entry.updatedAt}`} entry={entry} />;
}

function Entry({ entry }: { entry: EntryDetail }) {
  const router = useRouter();
  const { guardada, hoy } = Route.useSearch();
  // Unsaved work (a draft, or changes to a saved entry) opens straight in the editor.
  const [editing, setEditing] = useState(entry.savedAt === null || entry.draftBody !== null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus({ preventScroll: true }), [editing]);

  const from =
    entry.source === "leccion" && entry.lesson ? (
      <>
        From Unidad {entry.lesson.unitNumber} ·{" "}
        <Link to="/leccion/$lessonSlug" params={{ lessonSlug: entry.lesson.slug }} lang="es" className="underline decoration-rule underline-offset-4 hover:text-terracotta">
          {entry.lesson.title}
        </Link>
      </>
    ) : entry.prompt ? (
      "Prompt"
    ) : null;

  const reload = () => router.invalidate();

  return (
    <main className="mx-auto max-w-2xl px-5 pb-12 pt-6 sm:px-8 sm:pt-10">
      <BackToJournal />
      <p className="eyebrow mt-7 text-terracotta" suppressHydrationWarning>
        {entry.savedAt ? dateLabel(entry.savedAt) : "Draft"}
      </p>
      <h1 ref={headingRef} tabIndex={-1} lang={entry.prompt?.title ? "es" : undefined} className="display mt-2 text-[2.2rem] leading-[1] outline-none sm:text-[2.7rem]">
        {entry.prompt?.title ?? (entry.lesson ? "Texto de la lección" : "Entrada libre")}
      </h1>

      {guardada && !editing ? (
        <p className="pop mt-4 rounded-[3px] border border-olive/50 bg-olive/10 px-4 py-2.5 text-[0.92rem]" role="status">
          Saved in your journal.
          {hoy ? (
            <>
              {" "}
              <Link to="/" className="underline decoration-rule underline-offset-4 hover:text-terracotta">
                Back to today's plan <span aria-hidden="true">→</span>
              </Link>
            </>
          ) : null}
        </p>
      ) : null}

      {entry.prompt ? (
        <div className="mt-6">
          <PromptPanel title={null} text={entry.prompt.text} tryToUse={editing ? entry.prompt.tryToUse : []} from={from} />
        </div>
      ) : null}

      <div className="mt-6">
        {editing ? (
          <>
            {entry.draftBody !== null && entry.savedAt !== null ? (
              <p className="mb-3 text-[0.9rem] text-ink-soft" suppressHydrationWarning>
                You have changes from {dateLabel(entry.updatedAt)}, {timeLabel(entry.updatedAt)} that aren't saved yet.
              </p>
            ) : null}
            <Editor
              entryId={entry.id}
              savedBody={entry.savedAt ? entry.body : null}
              initialText={entry.draftBody ?? entry.body}
              promptId={entry.prompt?.id ?? null}
              isDraftOnly={entry.savedAt === null}
              onSaved={() => {
                void router.navigate({ to: "/journal/$entryId", params: { entryId: entry.id }, search: { guardada: true }, replace: true }).then(reload);
              }}
              onDiscarded={(deleted) => {
                if (deleted) void router.navigate({ to: "/journal" });
                else void reload();
              }}
              onCancel={() => setEditing(false)}
            />
          </>
        ) : (
          <Reading entry={entry} onEdit={() => setEditing(true)} />
        )}
      </div>
    </main>
  );
}

function Reading({ entry, onEdit }: { entry: EntryDetail; onEdit: () => void }) {
  return (
    <>
      <article lang="es" className="whitespace-pre-wrap break-words rounded-[4px] border border-rule bg-card px-5 py-6 text-[1.15rem] leading-relaxed sm:px-7">
        {entry.body}
      </article>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="button"
          onClick={onEdit}
          className="letterpress inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          Edit
        </button>
        <Link
          to="/journal/nueva"
          className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
        >
          Write a new entry
        </Link>
      </div>
      {entry.savedAt ? <EntryWords entryId={entry.id} /> : null}
      {entry.versions.length ? <Versions versions={entry.versions} /> : null}
      <DeleteEntry id={entry.id} />
    </>
  );
}

function Versions({ versions }: { versions: EntryDetail["versions"] }) {
  return (
    <details className="mt-10 border-t border-rule pt-5">
      <summary className="cursor-pointer text-[0.95rem] text-ink-soft hover:text-ink">
        Earlier versions · {versions.length}
      </summary>
      <ol className="mt-4 space-y-4">
        {versions.map((v, i) => (
          <li key={`${v.savedAt}-${i}`}>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-faint" suppressHydrationWarning>
              Saved {dateLabel(v.savedAt)}, {timeLabel(v.savedAt)}
            </p>
            <p lang="es" className="mt-1 whitespace-pre-wrap break-words border-l-2 border-rule pl-4 text-ink-soft">
              {v.body}
            </p>
          </li>
        ))}
      </ol>
    </details>
  );
}

/** Deleting asks once, inline (no browser dialog), and is for good. */
function DeleteEntry({ id }: { id: string }) {
  const router = useRouter();
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (asking) confirmRef.current?.focus();
  }, [asking]);
  const remove = async () => {
    setBusy(true);
    setError(null);
    try {
      await deleteJournalEntry({ data: { id } });
      await router.navigate({ to: "/journal" });
    } catch (caught) {
      console.error("[sobremesa] journal delete failed", caught);
      const ref = errorRef(caught);
      setError(
        isOffline()
          ? "It wasn't deleted because you seem to be offline. Try again when you're back."
          : `It wasn't deleted just now. Try again in a moment.${ref ? ` (Reference ${ref})` : ""}`,
      );
      setBusy(false);
    }
  };
  return (
    <div className="mt-10 border-t border-rule pt-5">
      {asking ? (
        <div role="group" aria-label="Delete this entry?">
          <p className="text-[0.95rem]">Delete this entry and its earlier versions? This can't be undone.</p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              ref={confirmRef}
              type="button"
              onClick={() => void remove()}
              disabled={busy}
              className="inline-flex min-h-[44px] items-center rounded-full border border-terracotta px-5 py-2 text-[0.93rem] text-terracotta transition-colors hover:bg-terracotta hover:text-paper disabled:opacity-50"
            >
              {busy ? "Deleting…" : "Yes, delete it"}
            </button>
            <button
              type="button"
              onClick={() => setAsking(false)}
              disabled={busy}
              className="inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-[0.93rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink"
            >
              Keep it
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAsking(true)}
          className="text-[0.9rem] text-ink-faint underline decoration-rule underline-offset-4 hover:text-terracotta"
        >
          Delete this entry
        </button>
      )}
      <ErrorNote error={error} />
    </div>
  );
}

function EntryNotFound() {
  return (
    <main className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8">
      <p className="eyebrow text-terracotta">Entrada no encontrada</p>
      <h1 className="display mt-4 text-[2.4rem] leading-[1]">This entry isn't here</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">
        It may have been deleted, or it belongs to a different sign-in. Journal entries can only be opened by the person who wrote them.
      </p>
      <Link to="/journal" className="mt-9 inline-block rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5">
        Go to your journal
      </Link>
    </main>
  );
}
