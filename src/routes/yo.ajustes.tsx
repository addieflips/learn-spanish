import { createFileRoute } from "@tanstack/react-router";
import { AccountPanel } from "~/components/Account";
import { MeNav } from "~/components/SectionNav";

// Me → Ajustes (Foundation blueprint §9.4). Only settings that work are shown:
// today that is the account. Preferences (session length, tú/usted, audio
// speed) arrive with the features they control.
export const Route = createFileRoute("/yo/ajustes")({
  head: () => ({ meta: [{ title: "Ajustes · Sobremesa" }] }),
  component: AjustesPage,
});

function AjustesPage() {
  return (
    <>
      <MeNav />
      <main className="mx-auto max-w-3xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14">
        <p className="eyebrow text-plum">Me</p>
        <h1 lang="es" className="display mt-4 text-[2.6rem] leading-[0.95] sm:text-[3.4rem]">
          Ajustes
        </h1>
        <p className="mt-3 text-[1.02rem] text-ink-soft">Settings</p>

        <section aria-labelledby="account-heading" className="mt-10 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9">
          <h2 id="account-heading" lang="es" className="display text-[1.7rem] leading-tight">
            Tu cuenta
          </h2>
          <p className="mb-5 mt-1 text-[0.92rem] text-ink-faint">Your account</p>
          <AccountPanel />
        </section>

        <section aria-labelledby="later-heading" className="mt-8 px-1">
          <h2 id="later-heading" className="eyebrow text-ink-faint">
            Coming with the features they control
          </h2>
          <p className="mt-2 max-w-xl text-[0.95rem] text-ink-soft">
            Session length, <span lang="es">tú</span> or <span lang="es">usted</span>, audio speed and an optional
            reminder (off unless you turn it on) will appear here once the lessons and audio that use them are ready.
          </p>
        </section>
      </main>
    </>
  );
}
