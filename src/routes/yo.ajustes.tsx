import { createFileRoute } from "@tanstack/react-router";
import { AccountPanel } from "~/components/Account";
import { ErrorScreen } from "~/components/ErrorScreen";
import { MyDataPanel } from "~/components/MyData";
import { MeNav } from "~/components/SectionNav";
import { SessionLengthChoice } from "~/components/SessionLengthChoice";
import { LifeAreasChoice } from "~/components/LifeAreasChoice";
import { getLifeAreas, getSessionLength } from "~/server/functions";

// Me → Ajustes (Foundation blueprint §9.4). Only settings that work are shown:
// session length, «mi mundo», the account, and your data (download or delete everything). Other preferences (tú/usted, audio speed)
// arrive with the features they control.
export const Route = createFileRoute("/yo/ajustes")({
  loader: async () => {
    const [sessionLength, lifeAreas] = await Promise.all([getSessionLength(), getLifeAreas()]);
    return { sessionLength, lifeAreas };
  },
  staleTime: 0,
  head: () => ({ meta: [{ title: "Ajustes · Sobremesa" }] }),
  component: AjustesPage,
  pendingComponent: AjustesPending,
  errorComponent: (props) => <ErrorScreen {...props} area="settings" />,
});

function AjustesPage() {
  const { sessionLength, lifeAreas } = Route.useLoaderData();
  return (
    <>
      <MeNav />
      <main className="mx-auto max-w-3xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow text-plum">Me</p>
        <h1 lang="es" className="display mt-4 text-[2.6rem] leading-[0.95] sm:text-[3.4rem]">
          Ajustes
        </h1>
        <p className="mt-3 text-[1.02rem] text-ink-soft">Settings</p>

        <section aria-labelledby="length-heading" className="mt-10 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="length-heading" lang="es" className="display text-[1.7rem] leading-tight">
            Tu tiempo
          </h2>
          <p className="mt-1 text-[0.92rem] text-ink-faint">Session length</p>
          <p className="mb-5 mt-3 max-w-xl text-[0.95rem] text-ink-soft">
            How long you usually have. Review rounds and warm-ups fit it, and lessons suggest a good place to stop when the time is up.
            It's never a daily goal: stopping early is fine, and you can change it here or on Inicio whenever you like.
          </p>
          <SessionLengthChoice value={sessionLength} variant="full" />
        </section>

        <section id="mi-mundo" aria-labelledby="world-heading" className="mt-8 scroll-mt-20 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="world-heading" lang="es" className="display text-[1.7rem] leading-tight">
            Mi mundo
          </h2>
          <p className="mt-1 text-[0.92rem] text-ink-faint">Words from your own life</p>
          <p className="mb-5 mt-3 max-w-xl text-[0.95rem] text-ink-soft">
            Pick the parts of your life you want to talk about. Vocabulario gathers words from them into a theme of your own, at
            your level, to look through and save. Choosing <span lang="es">el trabajo</span> also brings in work words from the
            professional track once you reach B1. Lessons stay the same.
          </p>
          <LifeAreasChoice chosen={lifeAreas.chosen} options={lifeAreas.options} />
        </section>

        <section aria-labelledby="account-heading" className="mt-8 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="account-heading" lang="es" className="display text-[1.7rem] leading-tight">
            Tu cuenta
          </h2>
          <p className="mb-5 mt-1 text-[0.92rem] text-ink-faint">Your account</p>
          <AccountPanel />
        </section>

        <section aria-labelledby="data-heading" className="mt-8 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="data-heading" lang="es" className="display text-[1.7rem] leading-tight">
            Tus datos
          </h2>
          <p className="mb-5 mt-1 text-[0.92rem] text-ink-faint">Your data</p>
          <MyDataPanel />
        </section>

        <section aria-labelledby="later-heading" className="mt-8 px-1">
          <h2 id="later-heading" className="eyebrow text-ink-faint">
            Coming with the features they control
          </h2>
          <p className="mt-2 max-w-xl text-[0.95rem] text-ink-soft">
            <span lang="es">Tú</span> or <span lang="es">usted</span>, audio speed and an optional reminder (off unless you turn it on)
            will appear here once the lessons and audio that use them are ready.
          </p>
        </section>
      </main>
    </>
  );
}

function AjustesPending() {
  return (
    <>
      <MeNav />
      <main aria-busy="true" aria-label="Loading your settings" className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14">
        <div className="h-3 w-12 animate-pulse rounded bg-paper-deep" />
        <div className="mt-5 h-12 w-1/2 animate-pulse rounded bg-paper-deep" />
        <div className="mt-10 h-48 animate-pulse rounded-[4px] border border-rule bg-card" />
      </main>
    </>
  );
}
