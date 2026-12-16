// One theme (Tarjeta 06 §3, §7, §15): a unit's words as a scene, each in a
// sentence, with a quiet label of where the learner stands, and one small
// activity: sort the words into the scene (CL, recognition practice that
// never counts toward mastery). Nothing is locked: any theme can be opened.
import { useEffect, useRef, useState } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ExploreNav } from "~/components/SectionNav";
import { localDate } from "~/lib/dates";
import { friendlyError } from "~/components/lesson/Graded";
import { SaveWordButton } from "~/components/vocabulary/SaveWord";
import { getTheme, submitSort } from "~/server/functions";
import { useEs, useT, useUiLang } from "~/lib/ui-language";
import type { SortResult, SortRound, ThemeWord } from "~/server/themes.server";

export const Route = createFileRoute("/tema/$groupId")({
  loader: async ({ params }) => {
    const data = await getTheme({ data: { groupId: params.groupId, localDate: localDate() } });
    if (!data) throw notFound();
    return data;
  },
  staleTime: 0,
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.theme.titleEs} · Vocabulario · Sobremesa` : "Vocabulario · Sobremesa" }],
  }),
  component: ThemePage,
  pendingComponent: ThemePending,
  notFoundComponent: ThemeNotFound,
  errorComponent: (props) => <ErrorScreen {...props} area="themes" />,
});

const LABEL_STYLE: Record<ThemeWord["label"], string> = {
  Nuevo: "border-rule text-ink-faint",
  Practicando: "border-marigold/60 text-ink-soft",
  "Lo entiendo": "border-olive/60 text-olive",
  "Lo uso": "border-olive bg-olive/10 text-olive",
};

function WordRow({ word }: { word: ThemeWord }) {
  return (
    <li className="border-b border-rule/70 py-4 last:border-b-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p>
          <span lang="es" className="display text-[1.3rem] leading-tight">
            {word.es}
          </span>
          <span className="ml-2 text-[0.92rem] text-ink-faint">{word.en}</span>
        </p>
        <span className="flex items-center gap-2">
          <span lang="es" className={`rounded-full border px-2.5 py-0.5 text-[0.74rem] ${LABEL_STYLE[word.label]}`}>
            {word.label}
          </span>
          {word.savable ? <SaveWordButton meaningId={word.id} word={word.es} initiallySaved={word.saved} source="tema" /> : null}
        </span>
      </div>
      {word.example ? (
        <p className="mt-1.5 text-[0.95rem] leading-snug">
          <span lang="es" className="display-italic text-ink-soft">
            {word.example.es}
          </span>
          <span className="block text-[0.84rem] text-ink-faint">{word.example.en}</span>
        </p>
      ) : null}
    </li>
  );
}

function ThemePage() {
  const es = useEs();
  const lang = useUiLang();
  const t = useT();
  const { theme, sort } = Route.useLoaderData();
  const total = theme.sections.reduce((n, s) => n + s.words.length, 0);
  const known = theme.counts["Lo entiendo"] + theme.counts["Lo uso"];
  return (
    <>
      <ExploreNav />
      <main className="mx-auto w-full max-w-3xl px-5 pb-16 pt-8 sm:px-8 sm:pt-12">
        <Link to="/vocabulario" className="text-[0.9rem] text-ink-soft underline decoration-rule underline-offset-4 hover:text-terracotta">
          ← Vocabulario
        </Link>
        <p className="eyebrow mt-6 text-terracotta">
          {theme.unit ? `Unidad ${theme.unit.number}` : theme.id === "mi-mundo" ? es(["Tuyo", "Suyo"]) : "Escena"}
          {theme.level ? ` · ${theme.level}` : ""}
        </p>
        <h1 lang="es" className="display mt-3 text-[2.6rem] leading-[1] sm:text-[3.2rem]">
          {theme.titleEs}
        </h1>
        {lang === "en" ? <p className="mt-2 text-ink-soft">{theme.titleEn}</p> : null}
        <p className="mt-4 text-[0.92rem] text-ink-faint">
          {t(`${total} words`, `${total} palabras`)}
          {known ? t(` · ${known} you understand or use`, [` · ${known} que entiendes o usas`, ` · ${known} que entiende o usa`]) : ""}
          {theme.counts.Practicando ? t(` · ${theme.counts.Practicando} in practice`, ` · ${theme.counts.Practicando} en práctica`) : ""}
        </p>
        {theme.unit ? (
          <p className="mt-2 text-[0.92rem] text-ink-soft">
            {t("Taught in", "Se enseña en")}{" "}
            <Link
              to="/unidad/$unitSlug"
              params={{ unitSlug: theme.unit.slug }}
              className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta"
            >
              Unidad {theme.unit.number}: <span lang="es">{theme.unit.title}</span>
            </Link>
            .
          </p>
        ) : theme.id === "mi-mundo" ? (
          <p className="mt-2 text-[0.92rem] text-ink-soft">
            {t("From the parts of life you chose, at your level, leaving out what you already understand.", ["De las partes de tu vida que elegiste, a tu nivel, sin lo que ya entiendes.", "De las partes de su vida que eligió, a su nivel, sin lo que ya entiende."])}{" "}
            <Link to="/yo/ajustes" hash="mi-mundo" className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta">
              {t("Change them", ["Cámbialas", "Cámbielas"])}
            </Link>
            .
          </p>
        ) : null}

        {theme.sections.map((s) => (
          <section key={s.kind} aria-labelledby={`sec-${s.kind}`} className="mt-10">
            <h2 id={`sec-${s.kind}`} className="flex items-baseline gap-3 border-b border-ink pb-2">
              <span lang="es" className="display text-[1.5rem]">
                {s.nameEs}
              </span>
              <span className="text-[0.86rem] text-ink-faint">{s.nameEn}</span>
            </h2>
            <ul>
              {s.words.map((w) => (
                <WordRow key={w.id} word={w} />
              ))}
            </ul>
          </section>
        ))}

        {sort ? <Sort groupId={theme.id} round={sort} /> : null}
      </main>
    </>
  );
}

function Sort({ groupId, round }: { groupId: string; round: SortRound }) {
  const t = useT();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SortResult | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (result) resultRef.current?.focus();
  }, [result]);
  const nameOf = (kind: string) => round.sections.find((s) => s.kind === kind)?.nameEs ?? kind;
  const done = round.words.every((w) => answers[w.id]);
  const byId = new Map(result?.results.map((r) => [r.id, r]) ?? []);
  const right = result?.results.filter((r) => r.correct).length ?? 0;

  const check = async () => {
    setSaving(true);
    setError(null);
    try {
      const r = await submitSort({
        data: { groupId, localDate: localDate(), answers: round.words.map((w) => ({ id: w.id, section: answers[w.id] })) },
      });
      setResult(r);
    } catch (e) {
      setError(friendlyError(e, ["Your answers", ["Tus respuestas", "Sus respuestas"]], t));
    } finally {
      setSaving(false);
    }
  };

  return (
    <section aria-labelledby="sort-heading" className="mt-14 rounded-[3px] border border-rule bg-card px-5 py-6 sm:px-7">
      <p className="eyebrow text-olive">Clasificar</p>
      <h2 id="sort-heading" lang="es" className="display mt-2 text-[1.7rem] leading-tight">
        ¿Dónde va cada palabra?
      </h2>
      <p className="mt-1 text-[0.92rem] text-ink-soft">
        {t("Put each word in its part of the scene. It's practice for noticing, not a test: it never changes what counts as known.", ["Pon cada palabra en su parte de la escena. Es práctica para fijarse, no un examen: nunca cambia lo que cuenta como sabido.", "Ponga cada palabra en su parte de la escena. Es práctica para fijarse, no un examen: nunca cambia lo que cuenta como sabido."])}
      </p>
      <ul className="mt-5 flex flex-col gap-4">
        {round.words.map((w) => {
          const r = byId.get(w.id);
          return (
            <li key={w.id}>
              <fieldset disabled={!!result}>
                <legend lang="es" className="display text-[1.15rem]">
                  {w.es}
                </legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {round.sections.map((s) => {
                    const chosen = answers[w.id] === s.kind;
                    return (
                      <label
                        key={s.kind}
                        className={`inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-[0.9rem] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ink ${
                          chosen ? "border-ink bg-ink text-paper" : "border-rule bg-paper text-ink-soft hover:border-ink-faint"
                        }`}
                      >
                        <input
                          type="radio"
                          className="sr-only"
                          name={`sort-${w.id}`}
                          value={s.kind}
                          checked={chosen}
                          onChange={() => setAnswers((a) => ({ ...a, [w.id]: s.kind }))}
                        />
                        <span lang="es">{s.nameEs}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
              {r ? (
                <p className={`mt-1.5 text-[0.86rem] ${r.correct ? "text-olive" : "text-terracotta"}`}>
                  {r.correct ? t("✓ Yes.", "✓ Sí.") : (
                    <>
                      {t("It goes in", "Va en")} <span lang="es">{nameOf(r.section)}</span>.
                    </>
                  )}
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
      {error ? (
        <p role="alert" className="mt-4 text-[0.92rem] text-terracotta">
          {error}
        </p>
      ) : null}
      {result ? (
        <p ref={resultRef} tabIndex={-1} className="mt-6 text-ink outline-none" aria-live="polite">
          {t(
            `${right} of ${result.results.length} in the right place. These words come back in your lessons and review, in new sentences.`,
            [
              `${right} de ${result.results.length} en su lugar. Estas palabras vuelven en tus lecciones y en el repaso, en oraciones nuevas.`,
              `${right} de ${result.results.length} en su lugar. Estas palabras vuelven en sus lecciones y en el repaso, en oraciones nuevas.`,
            ],
          )}
        </p>
      ) : (
        <button
          type="button"
          onClick={check}
          disabled={!done || saving}
          className="letterpress mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {saving ? t("Checking…", "Comprobando…") : t("Check", ["Comprueba", "Compruebe"])}
        </button>
      )}
    </section>
  );
}

function ThemePending() {
  const t = useT();
  return (
    <main className="mx-auto w-full max-w-3xl px-5 pt-14 sm:px-8">
      <p className="eyebrow text-ink-faint" aria-live="polite">
        {t("Opening the theme…", "Abriendo el tema…")}
      </p>
    </main>
  );
}

function ThemeNotFound() {
  const t = useT();
  return (
    <main className="mx-auto w-full max-w-3xl px-5 pt-14 sm:px-8">
      <h1 className="display text-[2.2rem]">{t("That theme isn't here.", "Ese tema no está aquí.")}</h1>
      <p className="mt-3 text-ink-soft">
        <Link to="/vocabulario" className="underline decoration-rule underline-offset-4 hover:text-terracotta">
          {t("See all themes in Vocabulario", "Ver todos los temas en Vocabulario")}
        </Link>
        .
      </p>
    </main>
  );
}
