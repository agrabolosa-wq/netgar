import { createFileRoute, redirect } from "@tanstack/react-router";

// Guies i casos d'èxit ara viuen dins de les pàgines combinades d'Actualitat.
export const Route = createFileRoute("/actualitat/guies")({
  beforeLoad: () => {
    throw redirect({ to: "/actualitat/blogs", statusCode: 301 });
  },
});
