import { createFileRoute } from "@tanstack/react-router";
import { NotFound } from "@/components/not-found";

// Catch-all so GitHub Pages 404.html hydrates against the same route the
// browser matches for unknown URLs.
export const Route = createFileRoute("/$")({
  component: NotFound,
});
