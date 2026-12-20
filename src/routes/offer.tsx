import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/offer")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: `/oferta${location.searchStr ?? ""}`,
    });
  },
});
