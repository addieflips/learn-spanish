import { Link, useRouterState } from "@tanstack/react-router";
import { useT } from "~/lib/ui-language";

export function SiteFooter() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const t = useT();
  // Study screens and lessons are full screen (Foundation blueprint: the lesson player has no tabs).
  if (pathname.startsWith("/estudiar") || pathname.startsWith("/leccion")) return null;

  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div className="max-w-md">
          <p className="display-italic text-2xl">Sobremesa</p>
          <p className="mt-2 text-sm text-ink-soft">
            {t(
              "The stretch of conversation that outlasts the meal. Mexican Spanish from first greetings to work, with lessons that build on each other and words that come back when you're about to forget them.",
              [
                "La conversación que se alarga después de comer. Español de México desde los primeros saludos hasta el trabajo, con lecciones que se apoyan unas en otras y palabras que vuelven justo cuando estás por olvidarlas.",
                "La conversación que se alarga después de comer. Español de México desde los primeros saludos hasta el trabajo, con lecciones que se apoyan unas en otras y palabras que vuelven justo cuando está por olvidarlas.",
              ],
            )}
          </p>
        </div>
        <div className="flex flex-col gap-1.5 text-sm sm:items-end">
          <Link to="/camino" className="text-ink-soft transition-colors hover:text-terracotta">
            Tu camino
          </Link>
          <Link to="/vocabulario" className="text-ink-soft transition-colors hover:text-terracotta">
            Vocabulario
          </Link>
          <p className="eyebrow mt-3 text-ink-faint">
            {t("Progress saved to this browser, or your account when signed in", [
              "Progreso guardado en este navegador, o en tu cuenta si inicias sesión",
              "Progreso guardado en este navegador, o en su cuenta si inicia sesión",
            ])}
          </p>
          <p className="max-w-xs text-[0.78rem] text-ink-faint sm:text-right">
            {t(
              "Lesson audio uses computer-generated Mexican Spanish voices, checked by ear before learners hear it.",
              "El audio de las lecciones usa voces de español mexicano generadas por computadora, revisadas de oído antes de que nadie las escuche.",
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
