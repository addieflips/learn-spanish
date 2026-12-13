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
import type { PatternSummary, TallerOverview } from "~/server/taller.server";

export const Route = createFileRoute("/sonidos/")({
  loader: () => getTallerOverview(),
  staleTime: 0,
  head: () => ({ meta: [{ title: "Sonidos · Sobremesa" }] }),
  component: SonidosPage,
  pendingComponent: SonidosPending,
  errorComponent: (props) => <ErrorScreen {...props} area="taller" />,
});

function Skills({ p }: { p: PatternSummary }) {
  const rows: [string, string][] = [
    ["Hearing and recognising", p.skills.recognition],
    ["Writing and reading", p.skills.production],
    ["Speaking (practice)", p.skills.speaking],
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
  const info = sessionLengthInfo(overview.sessionLength);
  return (
    <section aria-labelledby="recomendado" className="mt-10 rounded-[4px] border border-olive/60 bg-card px-5 py-6 sm:px-7">
      <p className="eyebrow text-olive">Recommended now</p>
      <h2 id="recomendado" className="display mt-2 text-[1.8rem] leading-tight sm:text-[2.1rem]">
        {p.title}
      </h2>
      <p className="mt-2 text-[0.95rem] text-ink-soft">
        {p.trouble > 0
          ? "This one has tripped you up lately, so a few minutes on it will help most."
          : "A short round to keep this pattern fresh."}{" "}
        Up to {info.reviewItems} short activities; stop whenever you like.
      </p>
      <Skills p={p} />
      <Link
        to="/sonidos/practica/$patternId"
        params={{ patternId: p.id }}
        className="letterpress mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
      >
        Start practising <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}

function PatternRow({ p }: { p: PatternSummary }) {
  if (!p.available) {
    return (
      <li className="rounded-[4px] border border-dashed border-rule px-5 py-4">
        <p className="text-ink-soft">{p.title}</p>
        {p.lesson ? (
          <p className="mt-1 text-[0.85rem] text-ink-faint">
            Opens after the lesson{" "}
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
          Short practice with Spanish sounds, spelling and stress: one pattern at a time, only ones your lessons have taught.
          Hearing a sound and saying it are different skills, so they're tracked apart.
        </p>

        {recommended ? (
          <Recommended p={recommended} overview={overview} />
        ) : (
          <section className="mt-10 rounded-[4px] border border-rule bg-card px-5 py-6 sm:px-7">
            <h2 className="display text-[1.6rem]">{anyOpen ? "Nothing to practise right now" : "Sound practice opens with your lessons"}</h2>
            <p className="mt-2 text-ink-soft">
              {anyOpen
                ? "Pick any pattern below whenever you like."
                : "After Unit 2's lessons on vowels and consonants, the first patterns open here. Your lessons come first."}
            </p>
            {!anyOpen ? (
              <Link to="/camino" className="mt-4 inline-flex min-h-[44px] items-center underline decoration-rule underline-offset-4 hover:text-terracotta">
                Go to Tu camino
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
          Speaking is practice for now: there's no automatic voice check yet, so you check yourself against a short list, and it never
          counts toward mastery. Recording is optional and stays on your device.
        </p>
      </div>
    </main>
  );
}

function SonidosPending() {
  return (
    <main aria-busy="true" aria-label="Loading sound practice">
      <div className="mx-auto max-w-3xl px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="h-3 w-40 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-12 w-1/2 animate-pulse rounded bg-paper-deep" />
        <div className="mt-10 h-44 animate-pulse rounded-[4px] border border-rule bg-card" />
      </div>
    </main>
  );
}
