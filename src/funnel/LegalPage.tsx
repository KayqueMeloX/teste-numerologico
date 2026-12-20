import { BrandLockup } from "@/funnel/BrandLockup";
import { LEGAL_COPY } from "@/funnel/copy";
import "@/funnel/funnel.css";

type LegalKind = "terms" | "privacy" | "refund" | "support";

const TITLES: Record<LegalKind, string> = {
  terms: LEGAL_COPY.termsTitle,
  privacy: LEGAL_COPY.privacyTitle,
  refund: LEGAL_COPY.refundTitle,
  support: LEGAL_COPY.supportTitle,
};

const BODIES: Record<LegalKind, readonly string[]> = {
  terms: LEGAL_COPY.termsBody,
  privacy: LEGAL_COPY.privacyBody,
  refund: LEGAL_COPY.refundBody,
  support: LEGAL_COPY.supportBody,
};

export function LegalPage({ kind }: { kind: LegalKind }) {
  return (
    <div className="funnel-legal">
      <div className="legal-wrap">
        <BrandLockup variant="hero" />
        <h1>{TITLES[kind]}</h1>
        {BODIES[kind].map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <p>
          <a href="/">{LEGAL_COPY.backHome}</a>
          {" · "}
          <a href="/oferta">{LEGAL_COPY.backOffer}</a>
        </p>
      </div>
    </div>
  );
}
