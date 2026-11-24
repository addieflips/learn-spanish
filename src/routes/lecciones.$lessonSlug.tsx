import { createFileRoute, notFound } from "@tanstack/react-router";
import { LessonPlayer } from "~/components/lesson/LessonPlayer";
import { LESSONS_BY_SLUG } from "~/lib/lessons/curriculum";
import { getLessonStatuses } from "~/server/functions";

export const Route = createFileRoute("/lecciones/$lessonSlug")({
  loader: async ({ params }) => {
    if (!LESSONS_BY_SLUG.has(params.lessonSlug)) throw notFound();
    return { statuses: await getLessonStatuses() };
  },
  head: ({ params }) => ({
    meta: [{ title: `${LESSONS_BY_SLUG.get(params.lessonSlug)?.title ?? "Lección"} · Sobremesa` }],
  }),
  component: LessonPage,
  notFoundComponent: () => (
    <main className="mx-auto max-w-xl px-5 py-24 text-center">
      <h1 className="display text-[2.4rem]">No encontramos esa lección</h1>
      <p className="mt-3 text-ink-soft">El enlace puede estar desactualizado. Todas las lecciones están en el camino de aprendizaje.</p>
    </main>
  ),
});

function LessonPage() {
  const { lessonSlug } = Route.useParams();
  const { statuses } = Route.useLoaderData();
  const lesson = LESSONS_BY_SLUG.get(lessonSlug)!;
  return <LessonPlayer key={lessonSlug} lesson={lesson} statuses={statuses} />;
}
