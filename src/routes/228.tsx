import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/228")({
  beforeLoad: ({ location }) => {
    throw redirect({
      href: `/quiz${location.searchStr ?? ""}`,
    });
  },
});
