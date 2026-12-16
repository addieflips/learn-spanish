import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { Editor } from "~/components/journal/Editor";
import { BackToJournal, PromptPanel } from "~/components/journal/PromptPanel";
import { useEs, useUiLang } from "~/lib/ui-language";
import { getJournalPrompt } from "~/server/functions";

// A new Journal entry (Tarjeta 02 §5: /journal/nueva), free or with a prompt
// for the learner's level. The entry is created on the first autosave, so an
// empty page leaves nothing behind.
export const Route = createFileRoute("/journal/nueva")({
  // hoy: opened from the "Today" plan on Inicio, so the saved entry leads back to it.
  validateSearch: (search: Record<string, unknown>): { prompt?: string; hoy?: boolean } => ({
    ...(typeof search.prompt === "string" && /^J\.U\d{2}$/.test(search.prompt) ? { prompt: search.prompt } : {}),
    ...(search.hoy === true || search.hoy === "true" ? { hoy: true } : {}),
  }),
  loaderDeps: ({ search }) => ({ prompt: search.prompt }),
  loader: async ({ deps }) => ({ prompt: deps.prompt ? await getJournalPrompt({ data: { promptId: deps.prompt } }) : null }),
  head: () => ({ meta: [{ title: "Nueva entrada · Journal · Sobremesa" }] }),
  component: NewEntryPage,
  errorComponent: (props) => <ErrorScreen {...props} area="journal" />,
});

function NewEntryPage() {
  const es = useEs();
  const lang = useUiLang();
  const { prompt } = Route.useLoaderData();
  const router = useRouter();
  const { hoy } = Route.useSearch();
  return (
    <main className="mx-auto max-w-2xl px-5 pb-12 pt-6 sm:px-8 sm:pt-10">
      <BackToJournal />
      <p className="eyebrow mt-7 text-terracotta">Nueva entrada</p>
      <h1 lang="es" className="display mt-2 text-[2.2rem] leading-[1] sm:text-[2.7rem]">
        {prompt ? prompt.title : es(["Escribe libremente", "Escriba libremente"])}
      </h1>
      {lang === "en" ? <p className="mt-2 text-ink-soft">{prompt ? "A new entry" : "A free entry: write about anything."}</p> : null}
      {prompt ? (
        <div className="mt-6">
          <PromptPanel title={null} text={prompt.prompt} tryToUse={prompt.tryToUse} />
        </div>
      ) : null}
      <div className="mt-6">
        <Editor
          key={prompt?.id ?? "libre"}
          entryId={null}
          savedBody={null}
          initialText=""
          promptId={prompt?.id ?? null}
          placeholder={prompt?.placeholder}
          isDraftOnly
          onSaved={(id) => void router.navigate({ to: "/journal/$entryId", params: { entryId: id }, search: hoy ? { guardada: true, hoy: true } : { guardada: true }, replace: true })}
          onDiscarded={() => void router.navigate({ to: "/journal" })}
        />
      </div>
    </main>
  );
}
