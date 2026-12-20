import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/funnel/LegalPage";
import { LEGAL_COPY } from "@/funnel/copy";

export const Route = createFileRoute("/suporte")({
  head: () => ({
    meta: [{ title: `${LEGAL_COPY.supportTitle} — Tempo de Prosperar` }],
  }),
  component: () => <LegalPage kind="support" />,
});
