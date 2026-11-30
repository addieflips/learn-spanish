import { Link, createFileRoute } from "@tanstack/react-router";

// Journal tab (PD4; Foundation blueprint §9.3). The real journal is built in
// Phase 3 (Blueprint §14 item 25). Until then this page says plainly what is
// coming: no fake entries, no writing box that doesn't save.
export const Route = createFileRoute("/journal")({
  head: () => ({ meta: [{ title: "Journal · Sobremesa" }] }),
  component: JournalPage,
});

const COMING = [
  {
    title: "Write about your own life",
    body: "Short entries in the Spanish you know, with a prompt from your current unit when you want one. No word counts and no daily requirement.",
  },
  {
    title: "Gentle feedback, only if you ask",
    body: "Accents, ¿ and ¡ first. It will never rewrite your voice.",
  },
  {
    title: "A place to save words",
    body: "One list for words and phrases you want to keep from lessons and readings. You decide which ones join your review.",
  },
  {
    title: "Private",
    body: "Your entries stay yours: private by default, exportable and deletable, never shared or used to train models.",
  },
];

function JournalPage() {
  return (
    <main className="mx-auto max-w-3xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14">
      <p className="eyebrow text-terracotta">Journal</p>
      <h1 lang="es" className="display mt-4 text-[2.6rem] leading-[0.95] sm:text-[3.4rem]">
        Tu diario
      </h1>
      <p className="mt-3 text-[1.02rem] text-ink-soft">Your journal</p>

      <section
        aria-labelledby="journal-status"
        className="mt-9 rounded-[4px] border border-rule bg-card px-6 py-7 sm:px-9 sm:py-8"
      >
        <JournalIllustration />
        <h2 id="journal-status" className="display mt-5 text-[1.7rem] leading-tight sm:text-[2rem]">
          The journal isn't open yet
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          It's being built after the lessons it draws on, so your first prompts can use the words you've actually
          learned. There's nothing here you need to do today.
        </p>

        <h3 className="eyebrow mt-8 text-ink-faint">What's coming</h3>
        <ul className="mt-3 divide-y divide-rule border-y border-rule">
          {COMING.map((item) => (
            <li key={item.title} className="py-4">
              <p className="text-ink">{item.title}</p>
              <p className="mt-1 text-[0.93rem] text-ink-soft">{item.body}</p>
            </li>
          ))}
        </ul>

        <Link
          to="/"
          className="letterpress mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 py-3 text-paper transition-transform duration-200 hover:-translate-y-0.5"
        >
          Go to your next lesson <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}

/** An open notebook beside a cup of café de olla, in the house palette. */
function JournalIllustration() {
  return (
    <svg viewBox="0 0 160 72" className="h-[72px] w-[160px]" aria-hidden="true">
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
