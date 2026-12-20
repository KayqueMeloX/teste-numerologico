import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/funnel/LegalPage";
import { LEGAL_COPY } from "@/funnel/copy";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [{ title: `${LEGAL_COPY.termsTitle} — Tempo de Prosperar` }],
  }),
  component: () => <LegalPage kind="terms" />,
});
