import { createFileRoute } from "@tanstack/react-router";
import { WhitePage } from "@/funnel/WhitePage";
import { WHITE_PAGE_COPY } from "@/funnel/copy";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: WHITE_PAGE_COPY.pageTitle },
      { name: "description", content: WHITE_PAGE_COPY.pageDescription },
      { property: "og:title", content: WHITE_PAGE_COPY.pageTitle },
      { property: "og:description", content: WHITE_PAGE_COPY.pageDescription },
    ],
  }),
  component: WhitePage,
});
