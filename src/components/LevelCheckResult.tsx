// A level check's result, skill by skill: «Logrado» or «Todavía no», with
// what to reinforce, and the skills that don't count yet. No overall score
// (curriculum §11.3, CU3); nothing is locked either way (M2).
import { Link } from "@tanstack/react-router";
import type { LevelCheckPartResult } from "~/lib/curriculum/level-check";

interface Props {
  level: string;
  parts: LevelCheckPartResult[];
  pending: readonly { skill: string; english: string; note: string }[];
  headingId: string;
  title?: string;
}

export function LevelCheckResult({ level, parts, pending, headingId, title = "Skill by skill" }: Props) {
  return (
    <section aria-labelledby={headingId} className="w-full">
      <h2 id={headingId} className="display text-[1.6rem]">
        {title}
      </h2>
      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {parts.map((part) => (
          <li key={part.id} className="grid grid-cols-1 gap-x-6 gap-y-1 py-4 sm:grid-cols-[1fr_auto]">
            <div>
              <p lang="es" className="text-[1.05rem] text-ink">
                {part.skill}
              </p>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint">{part.english}</p>
              {part.achieved === false ? (
                <p className="mt-2 text-[0.88rem] text-ink-soft">
                  To reinforce: {part.reinforce.text.toLowerCase()} in{" "}
                  <Link
                    to="/unidad/$unitSlug"
                    params={{ unitSlug: part.reinforce.unitSlug }}
                    className="underline decoration-rule underline-offset-4 hover:text-terracotta"
                  >
                    Unidad {part.reinforce.unitNumber}
                  </Link>
                  . After a few days of practice, try this part again.
                </p>
              ) : null}
            </div>
            <div className="sm:text-right">
              {part.achieved === null ? (
                <p className="text-[0.95rem] text-ink-faint">Not finished yet</p>
              ) : (
                <p
                  lang="es"
                  className={`text-[1.05rem] ${part.achieved ? "text-olive" : "text-terracotta"}`}
                  aria-label={`${part.skill}: ${part.achieved ? `Logrado, ${level}` : "Todavía no"}`}
                >
                  {part.achieved ? `Logrado · ${level}` : "Todavía no"}
                </p>
              )}
              {part.achieved !== null ? (
                <p className="text-[0.8rem] text-ink-faint">
                  {part.correct} of {part.total} right
                </p>
              ) : null}
            </div>
          </li>
        ))}
        {pending.map((p) => (
          <li key={p.english} className="grid grid-cols-1 gap-x-6 gap-y-1 py-4 sm:grid-cols-[1fr_auto]">
            <div>
              <p lang="es" className="text-[1.05rem] text-ink-soft">
                {p.skill}
              </p>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint">{p.english}</p>
            </div>
            <p className="text-[0.88rem] text-ink-faint sm:max-w-[16rem] sm:text-right">{p.note}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 max-w-2xl text-[0.82rem] text-ink-soft">
        Each skill counts on its own, with no overall score. «Logrado» needs about 80% of that part right. Nothing is locked
        whatever the result, and a check alone isn't mastery: what you can do keeps being checked in practice on other days.
      </p>
    </section>
  );
}
