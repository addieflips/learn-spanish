import { useEffect } from "react";
import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { FRIENDLY_ERRORS, errorRef, isOffline, type FriendlyErrorKey } from "~/lib/errors";

/**
 * Shown when a page can't load. Never shows the raw error (which can include
 * database queries): the learner gets a plain explanation and a way forward,
 * and the details go to the browser console for whoever is debugging.
 */
export function ErrorScreen({ error, reset, area }: ErrorComponentProps & { area?: FriendlyErrorKey }) {
  const router = useRouter();
  const ref = errorRef(error);
  const offline = isOffline();

  useEffect(() => {
    console.error("[sobremesa] page failed to load", error);
  }, [error]);

  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8" role="alert">
      <p className="eyebrow text-terracotta">Un momento</p>
      <h1 className="display mt-4 text-[2.6rem] leading-[1]">{area ? FRIENDLY_ERRORS[area] : "Something didn't load."}</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">
        {offline
          ? "It looks like you're offline. Your saved progress is safe; reconnect and try again."
          : "This is on our side, not yours. Your saved progress is safe. Trying again usually fixes it."}
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={() => {
            reset();
            void router.invalidate();
          }}
          className="rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          Try again
        </button>
        <Link
          to="/"
          className="rounded-full border border-rule px-6 py-3 text-ink-soft transition-colors hover:border-ink-faint hover:text-ink"
        >
          Back to Inicio
        </Link>
      </div>
      {ref ? <p className="mt-8 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-ink-faint">Reference {ref}</p> : null}
    </section>
  );
}

/** Shown for any address that doesn't exist. */
export function NotFoundScreen() {
  return (
    <section className="mx-auto max-w-xl px-5 py-24 text-center sm:px-8">
      <p className="eyebrow text-terracotta">Página no encontrada</p>
      <h1 className="display mt-4 text-[2.6rem] leading-[1]">Nothing at this address</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">The link may be out of date. Your next step is always on Inicio, and every deck is in Vocabulario.</p>
      <Link
        to="/"
        className="mt-9 inline-block rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
      >
        Go to Inicio
      </Link>
    </section>
  );
}
