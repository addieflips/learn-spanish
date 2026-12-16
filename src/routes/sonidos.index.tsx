// Explore → Sonidos: the Taller de sonidos (Tarjeta 07; currículo §4.3).
// Short practice by sound pattern, only for patterns a lesson has taught.
// One recommended pattern first; the rest below, grouped like the card's
// units. Recognition, writing/reading and speaking are shown apart: never one
// overall score.
import { Link, createFileRoute } from "@tanstack/react-router";
import { ErrorScreen } from "~/components/ErrorScreen";
import { ExploreNav } from "~/components/SectionNav";
import { sessionLengthInfo } from "~/lib/session-length";
import { getTallerOverview } from "~/server/functions";
import { useT } from "~/lib/ui-language";
import type { PatternSummary, TallerOverview } from "~/server/taller.server";

export const Route = createFileRoute("/sonidos/")({
  loader: () => getTallerOverview(),
  staleTime: 0,
  head: () => ({ meta: [{ title: "Sonidos · Sobremesa" }] }),
  component: SonidosPage,
  pendingComponent: SonidosPending,
  errorComponent: (props) => <ErrorScreen {...props} area="taller" />,
});

/** The skill states (pronunciation/skills.ts) in the Spanish interface. */
const STATE_ES: Record<string, string> = {
  "Not started": "Sin empezar",
  Introduced: "Presentado",
  Developing: "En desarrollo",
  Practising: "En práctica",
  "Recognition shown": "Reconocimiento demostrado",
  "Production developing": "Producción en desarrollo",
  "Production shown": "Producción demostrada",
  "Needs a refresh": "Necesita un repaso",
};

function Skills({ p }: { p: PatternSummary }) {
  const t = useT();
  const state = (label: string) => t(label, STATE_ES[label] ?? label);
  const rows: [string, string][] = [
    [t("Hearing and recognising", "Oír y reconocer"), state(p.skills.recognition)],
    [t("Writing and reading", "Escribir y leer"), state(p.skills.production)],
    [t("Speaking (practice)", "Hablar (práctica)"), state(p.skills.speaking)],
  ];
  return (
    <dl className="mt-3 grid gap-x-5 gap-y-1 text-[0.85rem] sm:grid-cols-3">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt className="text-ink-faint">{label}</dt>
          <dd className="text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Recommended({ p, overview }: { p: PatternSummary; overview: TallerOverview }) {
  const t = useT();
  const info = sessionLengthInfo(overview.sessionLength);
  return (
    <section aria-labelledby="recomendado" className="mt-10 rounded-[4px] border border-olive/60 bg-card px-5 py-6 sm:px-7">
      <p className="eyebrow text-olive">{t("Recommended now", "Recomendado ahora")}</p>
      <h2 id="recomendado" className="display mt-2 text-[1.8rem] leading-tight sm:text-[2.1rem]">
        {p.title}
      </h2>
      <p className="mt-2 text-[0.95rem] text-ink-soft">
        {p.trouble > 0
          ? t("This one has tripped you up lately, so a few minutes on it will help most.", ["Este te ha costado últimamente, así que unos minutos aquí ayudan más.", "Este le ha costado últimamente, así que unos minutos aquí ayudan más."])
          : t("A short round to keep this pattern fresh.", "Una ronda corta para mantener fresco este patrón.")}{" "}
        {t(`Up to ${info.reviewItems} short activities; stop whenever you like.`, [`Hasta ${info.reviewItems} actividades cortas; para cuando quieras.`, `Hasta ${info.reviewItems} actividades cortas; pare cuando quiera.`])}
      </p>
      <Skills p={p} />
      <Link
        to="/sonidos/practica/$patternId"
        params={{ patternId: p.id }}
        className="letterpress mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
      >
        {t("Start practising", ["Empieza a practicar", "Empiece a practicar"])} <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}

function PatternRow({ p }: { p: PatternSummary }) {
  const t = useT();
  if (!p.available) {
    return (
      <li className="rounded-[4px] border border-dashed border-rule px-5 py-4">
        <p className="text-ink-soft">{p.title}</p>
        {p.lesson ? (
          <p className="mt-1 text-[0.85rem] text-ink-faint">
            {t("Opens after the lesson", "Se abre después de la lección")}{" "}
            <Link to="/leccion/$lessonSlug" params={{ lessonSlug: p.lesson.slug }} className="underline decoration-rule underline-offset-4 hover:text-terracotta" lang="es">
              {p.lesson.title}
            </Link>
            .
          </p>
        ) : null}
      </li>
    );
  }
  return (
    <li>
      <Link
        to="/sonidos/practica/$patternId"
        params={{ patternId: p.id }}
        className="group block rounded-[4px] border border-rule bg-card px-5 py-4 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_36px_-30px_rgba(36,28,21,0.6)]"
      >
        <p className="display text-[1.25rem] leading-tight group-hover:text-terracotta">{p.title}</p>
        <Skills p={p} />
      </Link>
    </li>
  );
}

function SonidosPage() {
  const t = useT();
  const overview = Route.useLoaderData();
  const all = overview.groups.flatMap((g) => g.patterns);
  const recommended = all.find((p) => p.id === overview.recommended) ?? null;
  const anyOpen = all.some((p) => p.available);
  return (
    <main>
      <ExploreNav />
      <div className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow text-terracotta">Explore · taller de sonidos</p>
        <h1 lang="es" className="display mt-4 text-[2.6rem] leading-[0.95] sm:text-[3.4rem]">
          Sonidos
        </h1>
        <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-ink-soft">
          {t("Short practice with Spanish sounds, spelling and stress: one pattern at a time, only ones your lessons have taught. Hearing a sound and saying it are different skills, so they're tracked apart.", ["Práctica corta con los sonidos, la ortografía y el acento del español: un patrón a la vez, solo los que tus lecciones ya enseñaron. Oír un sonido y decirlo son habilidades distintas, así que se siguen por separado.", "Práctica corta con los sonidos, la ortografía y el acento del español: un patrón a la vez, solo los que sus lecciones ya enseñaron. Oír un sonido y decirlo son habilidades distintas, así que se siguen por separado."])}
        </p>

        {recommended ? (
          <Recommended p={recommended} overview={overview} />
        ) : (
          <section className="mt-10 rounded-[4px] border border-rule bg-card px-5 py-6 sm:px-7">
            <h2 className="display text-[1.6rem]">{anyOpen ? t("Nothing to practise right now", "Ahora no hay nada que practicar") : t("Sound practice opens with your lessons", ["La práctica de sonidos se abre con tus lecciones", "La práctica de sonidos se abre con sus lecciones"])}</h2>
            <p className="mt-2 text-ink-soft">
              {anyOpen
                ? t("Pick any pattern below whenever you like.", ["Elige cualquier patrón de abajo cuando quieras.", "Elija cualquier patrón de abajo cuando quiera."])
                : t("After Unit 2's lessons on vowels and consonants, the first patterns open here. Your lessons come first.", ["Después de las lecciones de la Unidad 2 sobre vocales y consonantes, aquí se abren los primeros patrones. Tus lecciones van primero.", "Después de las lecciones de la Unidad 2 sobre vocales y consonantes, aquí se abren los primeros patrones. Sus lecciones van primero."])}
            </p>
            {!anyOpen ? (
              <Link to="/camino" className="mt-4 inline-flex min-h-[44px] items-center underline decoration-rule underline-offset-4 hover:text-terracotta">
                {t("Go to Tu camino", "Ir a Tu camino")}
              </Link>
            ) : null}
          </section>
        )}

        <div className="mt-14 flex flex-col gap-10">
          {overview.groups.map((g) => (
            <section key={g.cardUnit} aria-labelledby={`g-${g.cardUnit}`}>
              <h2 id={`g-${g.cardUnit}`} className="eyebrow border-b border-rule pb-2 text-ink-faint">
                {g.title}
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                {g.patterns.map((p) => (
                  <PatternRow key={p.id} p={p} />
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-12 max-w-xl text-[0.88rem] text-ink-faint">
          {t("Speaking is practice for now: there's no automatic voice check yet, so you check yourself against a short list, and it never counts toward mastery. Recording is optional and stays on your device.", ["Por ahora hablar es práctica: todavía no hay revisión automática de voz, así que te revisas con una lista corta, y nunca cuenta para el dominio. Grabar es opcional y se queda en tu dispositivo.", "Por ahora hablar es práctica: todavía no hay revisión automática de voz, así que usted se revisa con una lista corta, y nunca cuenta para el dominio. Grabar es opcional y se queda en su dispositivo."])}
        </p>
      </div>
    </main>
  );
}

function SonidosPending() {
  const t = useT();
  return (
    <main aria-busy="true" aria-label={t("Loading sound practice", "Cargando la práctica de sonidos")}>
      <div className="mx-auto max-w-3xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="h-3 w-40 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-12 w-1/2 animate-pulse rounded bg-paper-deep" />
        <div className="mt-10 h-44 animate-pulse rounded-[4px] border border-rule bg-card" />
      </div>
    </main>
  );
}
