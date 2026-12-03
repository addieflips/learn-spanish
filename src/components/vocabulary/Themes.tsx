// Explore → Vocabulario, by theme (Tarjeta 06 §15): each unit's words as a
// scene, with a quiet count of what's understood. No lists of translations,
// no card counts, no pressure: a theme is somewhere to look around.
import { Link } from "@tanstack/react-router";
import type { ThemeSummary, ThemesData } from "~/server/themes.server";
import { ProgressBar } from "~/components/ProgressBar";

function ThemeCard({ theme }: { theme: ThemeSummary }) {
  return (
    <Link
      to="/tema/$groupId"
      params={{ groupId: theme.id }}
      className="group flex h-full flex-col gap-3 rounded-[3px] border border-rule bg-card px-6 py-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_32px_-28px_rgba(36,28,21,0.6)]"
    >
      <div className="flex items-baseline justify-between gap-3">
        <span className="eyebrow text-olive">
          {theme.unit ? `Unidad ${theme.unit.number}` : theme.id === "mi-mundo" ? "Tuyo" : "Escena"}
          {theme.level ? ` · ${theme.level}` : ""}
        </span>
        <span className="eyebrow text-ink-faint">{theme.words} words</span>
      </div>
      <div>
        <h3 lang="es" className="display text-[1.5rem] leading-tight">
          {theme.titleEs}
        </h3>
        <p className="mt-0.5 text-[0.86rem] text-ink-faint">{theme.titleEn}</p>
      </div>
      <p className="flex flex-wrap gap-x-2 text-[0.95rem]">
        {theme.preview.map((w, i) => (
          <span key={`${w}-${i}`} lang="es" className="display-italic text-ink-soft">
            {w}
            {i < theme.preview.length - 1 ? <span className="not-italic text-ink-faint"> ·</span> : null}
          </span>
        ))}
      </p>
      {theme.met > 0 ? (
        <div className="mt-auto pt-1">
          <ProgressBar total={theme.words} filled={theme.known} partial={theme.met - theme.known} color="var(--color-olive)" className="max-w-[200px] text-ink" />
          <p className="mt-1.5 text-[0.8rem] text-ink-soft">
            {theme.known > 0 ? `${theme.known} you understand or use` : `${theme.met} met so far`}
          </p>
        </div>
      ) : (
        <p className="mt-auto pt-1 text-[0.8rem] text-ink-faint">Not met yet</p>
      )}
    </Link>
  );
}

export function ThemesSection({ themes }: { themes: ThemesData }) {
  const hasYours = themes.yours.length > 0 || themes.myWorld !== null;
  return (
    <section id="temas" aria-labelledby="temas-heading" className="mx-auto max-w-6xl scroll-mt-20 px-5 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-rule pb-5">
        <h2 id="temas-heading" lang="es" className="display text-[2.2rem] sm:text-[2.8rem]">
          Tus temas
        </h2>
        <p className="max-w-md text-[0.94rem] text-ink-soft">
          Words live in scenes: who's there, what's around, what people do and say. Open a theme to see its words in sentences,
          and sort them to check your feel for them.
        </p>
      </div>

      {hasYours ? (
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {themes.myWorld ? <ThemeCard theme={themes.myWorld} /> : null}
          {themes.yours.map((t) => (
            <ThemeCard key={t.id} theme={t} />
          ))}
        </div>
      ) : (
        <p className="mt-7 max-w-xl text-ink-soft">
          Your themes appear here as you go through{" "}
          <Link to="/camino" className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta">
            Tu camino
          </Link>
          . Until then, the scenes below are open to explore.
        </p>
      )}

      {themes.myWorld === null ? (
        <p className="mt-5 text-[0.92rem] text-ink-soft">
          Want a theme of your own?{" "}
          <Link to="/yo/ajustes" hash="mi-mundo" className="text-ink underline decoration-rule underline-offset-4 hover:text-terracotta">
            Pick the parts of your life
          </Link>{" "}
          and <span lang="es">Mi mundo</span> gathers words from them.
        </p>
      ) : null}

      {themes.upcoming.length ? (
        <div className="mt-10">
          <h3 className="eyebrow text-ink-faint">Coming up on your path</h3>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {themes.upcoming.map((t) => (
              <ThemeCard key={t.id} theme={t} />
            ))}
          </div>
        </div>
      ) : null}

      {themes.scenes.length ? (
        <div className="mt-10">
          <h3 className="eyebrow text-ink-faint">Everyday scenes</h3>
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {themes.scenes.map((t) => (
              <ThemeCard key={t.id} theme={t} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
