import { useMemo, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { dateLabel } from "~/components/journal/format";
import { ErrorNote } from "~/components/lesson/Graded";
import { RichText } from "~/components/lesson/RichText";
import { errorRef, isOffline } from "~/lib/errors";
import { exportJournal, getJournal } from "~/server/functions";
import { useEs, useT, useUiLang } from "~/lib/ui-language";
import type { EntrySummary, JournalData, PublicPrompt } from "~/server/journal.server";

// The Journal tab (PD4; Blueprint §10.3; Foundation blueprint §9.3): a private
// place to write about your own life with the Spanish you know. One main
// action (write, with an idea from your unit), then your entries. No word
// counts, no daily requirement, no streak.
export const Route = createFileRoute("/journal/")({
  loader: () => getJournal(),
  staleTime: 0,
  head: () => ({ meta: [{ title: "Journal · Sobremesa" }] }),
  component: JournalPage,
  pendingComponent: JournalPending,
  errorComponent: (props) => <ErrorScreen {...props} area="journal" />,
});

function JournalPage() {
  const es = useEs();
  const lang = useUiLang();
  const t = useT();
  const data = Route.useLoaderData();
  const drafts = data.entries.filter((e) => e.isDraft);
  const entries = data.entries.filter((e) => !e.isDraft);
  const first = data.entries.length === 0;
  return (
    <main className="mx-auto max-w-3xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
      <p className="eyebrow text-terracotta">{t("Journal", "Diario")}</p>
      <h1 lang="es" className="display mt-4 text-[2.6rem] leading-[0.95] sm:text-[3.4rem]">
        {es(["Tu diario", "Su diario"])}
      </h1>
      {lang === "en" ? <p className="mt-3 text-[1.02rem] text-ink-soft">Your journal: write about your own life with the Spanish you know.</p> : null}

      <div className="mt-9">
        <WriteCard prompts={data.prompts} first={first} />
      </div>

      {drafts.length ? (
        <section aria-labelledby="drafts-heading" className="mt-10">
          <h2 id="drafts-heading" className="eyebrow text-ink-faint">
            {t("Unfinished", "Sin terminar")}
          </h2>
          <ul className="mt-3 divide-y divide-rule border-y border-rule">
            {drafts.map((entry) => (
              <EntryRow key={entry.id} entry={entry} />
            ))}
          </ul>
        </section>
      ) : null}

      {entries.length ? <Entries entries={entries} /> : null}

      <Privacy data={data} />
    </main>
  );
}

/** The one main action: write, with an idea for your level. */
function WriteCard({ prompts, first }: { prompts: PublicPrompt[]; first: boolean }) {
  const t = useT();
  const [index, setIndex] = useState(0);
  const prompt = prompts[index] ?? null;
  return (
    <article
      aria-labelledby="write-title"
      className="relative overflow-hidden rounded-[4px] border border-rule bg-card px-6 py-7 shadow-[0_30px_50px_-40px_rgba(36,28,21,0.55)] sm:px-10 sm:py-9"
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[5px] bg-terracotta" />
      <div className="flex items-start justify-between gap-4">
        <p className="eyebrow text-terracotta">{first ? t("Your first entry", ["Tu primera entrada", "Su primera entrada"]) : t("Write today", ["Escribe hoy", "Escriba hoy"])}</p>
        <JournalIllustration />
      </div>
      {prompt ? (
        <>
          <h2 id="write-title" lang="es" className="display mt-1 text-[2rem] leading-[1.05] sm:text-[2.4rem]">
            {prompt.title}
          </h2>
          <p className="mt-3 max-w-xl text-[1.02rem] text-ink-soft">
            <RichText text={prompt.prompt} />
          </p>
          {prompt.tryToUse.length ? (
            <div className="mt-4">
              <p className="text-[0.88rem] text-ink-faint">{t("If you like, try using:", ["Si quieres, intenta usar:", "Si quiere, intente usar:"])}</p>
              <ul className="mt-1.5 space-y-1">
                {prompt.tryToUse.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.95rem] text-ink-soft">
                    <span aria-hidden="true" className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-olive" />
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </>
      ) : (
        <h2 id="write-title" className="display mt-1 text-[2rem] leading-[1.05]">
          {t("Write anything", ["Escribe lo que quieras", "Escriba lo que quiera"])}
        </h2>
      )}
      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <Link
          to="/journal/nueva"
          search={prompt ? { prompt: prompt.id } : {}}
          className="letterpress inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-[1.02rem] text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          {prompt ? t("Write about this", ["Escribe sobre esto", "Escriba sobre esto"]) : t("Start writing", ["Empieza a escribir", "Empiece a escribir"])} <span aria-hidden="true">→</span>
        </Link>
        {prompts.length > 1 ? (
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % prompts.length)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-rule px-5 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
          >
            {t("Another idea", "Otra idea")}
          </button>
        ) : null}
        {prompt ? (
          <Link
            to="/journal/nueva"
            className="inline-flex min-h-[48px] items-center justify-center px-3 py-3 text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink"
          >
            {t("Write freely instead", "Mejor escribir libremente")}
          </Link>
        ) : null}
      </div>
      <p className="mt-5 text-[0.88rem] text-ink-faint">
        {first
          ? t("A few words is a fine start. There's no length to reach and nothing to keep up.", "Unas pocas palabras son un buen comienzo. No hay un largo que alcanzar ni nada que mantener.")
          : t("Any length is fine, and there's nothing to keep up.", "Cualquier largo está bien, y no hay nada que mantener.")}
      </p>
    </article>
  );
}

function Entries({ entries }: { entries: EntrySummary[] }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const shown = useMemo(() => {
    const q = fold(query.trim());
    if (!q) return entries;
    return entries.filter((e) => fold(`${e.title ?? ""} ${e.preview}`).includes(q));
  }, [entries, query]);
  return (
    <section aria-labelledby="entries-heading" className="mt-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 id="entries-heading" className="eyebrow text-ink-faint">
          {t("Your entries", ["Tus entradas", "Sus entradas"])} · {entries.length}
        </h2>
        {entries.length >= 5 ? (
          <label className="w-full sm:w-64">
            <span className="sr-only">{t("Search your entries", ["Busca en tus entradas", "Busque en sus entradas"])}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("Search your entries", ["Busca en tus entradas", "Busque en sus entradas"])}
              className="w-full rounded-full border border-rule bg-card px-4 py-2 text-[0.95rem] outline-none placeholder:text-ink-faint focus:border-ink-faint focus-visible:outline-2 focus-visible:outline-terracotta"
            />
          </label>
        ) : null}
      </div>
      {shown.length ? (
        <ul className="mt-3 divide-y divide-rule border-y border-rule">
          {shown.map((entry) => (
            <EntryRow key={entry.id} entry={entry} />
          ))}
        </ul>
      ) : (
        <p className="mt-4 text-ink-soft" role="status">
          {t(`No entries with «${query.trim()}». Search looks at the start of each entry.`, `No hay entradas con «${query.trim()}». La búsqueda mira el comienzo de cada entrada.`)}
        </p>
      )}
    </section>
  );
}

/** Lower case without accents, so "dia" finds "día". */
function fold(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function EntryRow({ entry }: { entry: EntrySummary }) {
  const t = useT();
  return (
    <li>
      <Link
        to="/journal/$entryId"
        params={{ entryId: entry.id }}
        className="group block py-4 transition-colors hover:bg-card/60 sm:px-2"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p lang={entry.title ? "es" : undefined} className="display text-[1.2rem] leading-snug text-ink group-hover:text-terracotta">
            {entry.title ?? t("Free entry", "Entrada libre")}
          </p>
          <p className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-ink-faint" suppressHydrationWarning>
            {dateLabel(entry.savedAt ?? entry.updatedAt)}
          </p>
        </div>
        <p lang="es" className="mt-1 line-clamp-2 text-[0.98rem] text-ink-soft">
          {entry.preview || "…"}
        </p>
        <p className="mt-1.5 flex flex-wrap gap-x-3 text-[0.8rem] text-ink-faint">
          {entry.isDraft ? <span>{t("Draft · keep writing →", ["Borrador · sigue escribiendo →", "Borrador · siga escribiendo →"])}</span> : null}
          {entry.hasUnsaved ? <span>{t("Unsaved changes", "Cambios sin guardar")}</span> : null}
          {entry.source === "leccion" ? <span>{t("From a lesson", "De una lección")}</span> : null}
        </p>
      </Link>
    </li>
  );
}

function Privacy({ data }: { data: JournalData }) {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const download = async () => {
    setBusy(true);
    setError(null);
    try {
      const entries = await exportJournal();
      const lines = entries.map((e) =>
        [
          `## ${e.title ?? "Free entry"} (${dateLabel(e.savedAt ?? e.createdAt)})`,
          `From: ${e.from}`,
          e.prompt ? `Prompt: ${e.prompt.replace(/\*/g, "")}` : null,
          "",
          e.text,
          e.unsavedChanges ? `\n[Unsaved changes]\n${e.unsavedChanges}` : null,
        ]
          .filter((l) => l !== null)
          .join("\n"),
      );
      const file = new Blob([`# Mi diario · Sobremesa\n\n${lines.join("\n\n---\n\n")}\n`], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(file);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sobremesa-diario.txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (caught) {
      console.error("[sobremesa] journal export failed", caught);
      const ref = errorRef(caught);
      setError(
        isOffline()
          ? t("The download needs a connection. Your entries are safe; try again when you're back online.", ["La descarga necesita conexión. Tus entradas están a salvo; inténtalo otra vez cuando vuelvas a estar en línea.", "La descarga necesita conexión. Sus entradas están a salvo; inténtelo otra vez cuando vuelva a estar en línea."])
          : t("The download didn't work just now. Your entries are safe; try again in a moment.", ["La descarga no funcionó. Tus entradas están a salvo; inténtalo de nuevo en un momento.", "La descarga no funcionó. Sus entradas están a salvo; inténtelo de nuevo en un momento."]) + (ref ? t(` (Reference ${ref})`, ` (Referencia ${ref})`) : ""),
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <section aria-labelledby="privacy-heading" className="mt-12 border-t border-rule pt-6">
      <h2 id="privacy-heading" className="eyebrow text-ink-faint">
        {t("Private", "Privado")}
      </h2>
      <p className="mt-2 max-w-xl text-[0.93rem] text-ink-soft">
        {t("Only you can see your journal. Entries are never shared, never sent to an AI service and never used to train models. You can delete any entry, or download them all.", ["Solo tú puedes ver tu diario. Las entradas nunca se comparten, nunca se envían a un servicio de IA y nunca se usan para entrenar modelos. Puedes borrar cualquier entrada o descargarlas todas.", "Solo usted puede ver su diario. Las entradas nunca se comparten, nunca se envían a un servicio de IA y nunca se usan para entrenar modelos. Puede borrar cualquier entrada o descargarlas todas."])}
        {data.hasAccount ? null : (
          <>
            {" "}
            {t("You're not signed in, so your journal belongs to this browser.", ["No has iniciado sesión, así que tu diario pertenece a este navegador.", "No ha iniciado sesión, así que su diario pertenece a este navegador."])}{" "}
            <Link to="/yo/ajustes" className="underline decoration-rule underline-offset-4 hover:text-terracotta">
              {t("Sign in", ["Inicia sesión", "Inicie sesión"])}
            </Link>{" "}
            {t("to keep it with your account on any device.", ["para guardarlo en tu cuenta en cualquier dispositivo.", "para guardarlo en su cuenta en cualquier dispositivo."])}
          </>
        )}
      </p>
      {data.entries.length ? (
        <button
          type="button"
          onClick={() => void download()}
          disabled={busy}
          className="mt-4 inline-flex min-h-[44px] items-center rounded-full border border-rule px-5 py-2 text-[0.93rem] text-ink-soft transition-colors hover:border-ink-faint hover:text-ink disabled:opacity-50"
        >
          {busy ? t("Preparing…", "Preparando…") : t("Download my journal", "Descargar mi diario")}
        </button>
      ) : null}
      <ErrorNote error={error} />
    </section>
  );
}

function JournalPending() {
  const t = useT();
  return (
    <main className="mx-auto max-w-3xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14" aria-busy="true" aria-label={t("Opening your journal", ["Abriendo tu diario", "Abriendo su diario"])}>
      <div className="h-4 w-20 animate-pulse rounded bg-paper-deep" />
      <div className="mt-5 h-12 w-56 animate-pulse rounded bg-paper-deep" />
      <div className="mt-10 h-[260px] animate-pulse rounded-[4px] border border-rule bg-card" />
      <div className="mt-10 space-y-3">
        <div className="h-16 animate-pulse rounded bg-paper-deep/70" />
        <div className="h-16 animate-pulse rounded bg-paper-deep/70" />
      </div>
    </main>
  );
}

/** An open notebook beside a cup of café de olla, in the house palette. */
function JournalIllustration() {
  return (
    <svg viewBox="0 0 160 72" className="hidden h-[56px] w-[124px] shrink-0 sm:block" aria-hidden="true">
      <ellipse cx="80" cy="66" rx="74" ry="4" fill="var(--color-paper-deep)" />
      <path d="M18 18c14-5 30-5 44 0v44c-14-5-30-5-44 0Z" fill="var(--color-card)" stroke="var(--color-ink)" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M62 18c14-5 30-5 44 0v44c-14-5-30-5-44 0Z" fill="var(--color-card)" stroke="var(--color-ink)" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M26 29c9-2 19-2 28 0M26 37c9-2 19-2 28 0M26 45c6-1.3 12-1.3 18 0" stroke="var(--color-azulejo)" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M70 29c9-2 19-2 28 0M70 37c5-1 10-1 14 0" stroke="var(--color-azulejo)" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M58 6l9 24-2.6 1-9-24Z" fill="var(--color-terracotta)" stroke="var(--color-ink)" strokeWidth="1" strokeLinejoin="round" />
      <path d="M118 34h24v16a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10Z" fill="var(--color-clay)" stroke="var(--color-ink)" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M142 39h4a5 5 0 0 1 0 10h-4" fill="none" stroke="var(--color-ink)" strokeWidth="1.3" />
      <path d="M118 40h24" stroke="var(--color-marigold)" strokeWidth="2" />
      <path d="M126 28c-2-3 2-5 0-8M134 28c-2-3 2-5 0-8" stroke="var(--color-ink-faint)" strokeWidth="1.1" strokeLinecap="round" fill="none" />
    </svg>
  );
}
