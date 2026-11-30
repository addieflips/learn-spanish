import { createFileRoute, redirect } from "@tanstack/react-router";

// The Me tab opens on Progreso.
export const Route = createFileRoute("/yo/")({
  beforeLoad: () => {
    throw redirect({ to: "/yo/progreso" });
  },
});
