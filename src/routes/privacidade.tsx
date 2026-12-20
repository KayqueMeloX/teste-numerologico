import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/funnel/LegalPage";
import { LEGAL_COPY } from "@/funnel/copy";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [{ title: `${LEGAL_COPY.privacyTitle} — Tempo de Prosperar` }],
  }),
  component: () => <LegalPage kind="privacy" />,
});
