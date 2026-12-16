// A level check's result, skill by skill: «Logrado» or «Todavía no», with
// what to reinforce, and the skills that don't count yet. No overall score
// (curriculum §11.3, CU3); nothing is locked either way (M2).
import { Link } from "@tanstack/react-router";
import { useT, useUiLang } from "~/lib/ui-language";
import type { LevelCheckPartResult } from "~/lib/curriculum/level-check";

interface Props {
  level: string;
  parts: LevelCheckPartResult[];
  pending: readonly { skill: string; english: string; note: string }[];
  headingId: string;
  title?: string;
}

export function LevelCheckResult({ level, parts, pending, headingId, title }: Props) {
  const lang = useUiLang();
  const t = useT();
  return (
    <section aria-labelledby={headingId} className="w-full">
      <h2 id={headingId} className="display text-[1.6rem]">
        {title ?? t("Skill by skill", "Habilidad por habilidad")}
      </h2>
      <ul className="mt-4 divide-y divide-rule border-y border-rule">
        {parts.map((part) => (
          <li key={part.id} className="grid grid-cols-1 gap-x-6 gap-y-1 py-4 sm:grid-cols-[1fr_auto]">
            <div>
              <p lang="es" className="text-[1.05rem] text-ink">
                {part.skill}
              </p>
              {lang === "en" ? <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint">{part.english}</p> : null}
              {part.achieved === false ? (
                <p className="mt-2 text-[0.88rem] text-ink-soft">
                  {t("To reinforce:", "Para reforzar:")} {part.reinforce.text.toLowerCase()} {t("in", "en")}{" "}
                  <Link
                    to="/unidad/$unitSlug"
                    params={{ unitSlug: part.reinforce.unitSlug }}
                    className="underline decoration-rule underline-offset-4 hover:text-terracotta"
                  >
                    Unidad {part.reinforce.unitNumber}
                  </Link>
                  {t(". After a few days of practice, try this part again.", [". Después de unos días de práctica, intenta esta parte otra vez.", ". Después de unos días de práctica, intente esta parte otra vez."])}
                </p>
              ) : null}
            </div>
            <div className="sm:text-right">
              {part.achieved === null ? (
                <p className="text-[0.95rem] text-ink-faint">{t("Not finished yet", "Sin terminar todavía")}</p>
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
                  {t(`${part.correct} of ${part.total} right`, `${part.correct} de ${part.total} bien`)}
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
        {t("Each skill counts on its own, with no overall score. «Logrado» needs about 80% of that part right. Nothing is locked whatever the result, and a check alone isn't mastery: what you can do keeps being checked in practice on other days.", ["Cada habilidad cuenta por separado, sin nota global. «Logrado» necesita cerca del 80 % de esa parte bien. Nada se bloquea sea cual sea el resultado, y una comprobación sola no es dominio: lo que sabes hacer se sigue comprobando en la práctica otros días.", "Cada habilidad cuenta por separado, sin nota global. «Logrado» necesita cerca del 80 % de esa parte bien. Nada se bloquea sea cual sea el resultado, y una comprobación sola no es dominio: lo que sabe hacer se sigue comprobando en la práctica otros días."])}
      </p>
    </section>
  );
}
