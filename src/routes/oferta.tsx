import { createFileRoute } from "@tanstack/react-router";
import { OfferPage } from "@/funnel/OfferPage";
import { OFFER_COPY } from "@/funnel/copy";

export const Route = createFileRoute("/oferta")({
  head: () => ({
    meta: [
      { title: OFFER_COPY.pageTitle },
      { name: "description", content: OFFER_COPY.pageDescription },
      { property: "og:title", content: OFFER_COPY.pageTitle },
      { property: "og:description", content: OFFER_COPY.pageDescription },
    ],
  }),
  component: OfferPage,
});
