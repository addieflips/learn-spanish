import { createFileRoute, redirect } from "@tanstack/react-router";

// Progress moved into the Me tab (Foundation blueprint §9.4). Old links and
// bookmarks keep working.
export const Route = createFileRoute("/progreso")({
  beforeLoad: () => {
    throw redirect({ to: "/yo/progreso", statusCode: 301 });
  },
});
