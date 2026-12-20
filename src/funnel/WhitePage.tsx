import { useEffect } from "react";
import { CHECKOUT_CONFIG, formatPlanPrice } from "@/config/checkout";
import { BrandLockup } from "@/funnel/BrandLockup";
import { WHITE_PAGE_COPY } from "@/funnel/copy";
import { useTrackedPath } from "@/funnel/use-tracked-path";
import "@/funnel/white-page.css";

export function WhitePage() {
  const trackedPath = useTrackedPath();

  useEffect(() => {
    document.documentElement.classList.add("white-open");
    document.body.classList.add("white-open");
    return () => {
      document.documentElement.classList.remove("white-open");
      document.body.classList.remove("white-open");
    };
  }, []);

  return (
    <div className="white-page">
      <header className="white-hero">
        <div className="white-wrap">
          <BrandLockup variant="hero" />
          <p className="white-eyebrow">{WHITE_PAGE_COPY.eyebrow}</p>
          <h1>{WHITE_PAGE_COPY.heroTitle}</h1>
          <p className="white-lead">{WHITE_PAGE_COPY.heroLead}</p>
          <div className="white-hero-actions">
            <a className="white-btn" href="#planos">
              {WHITE_PAGE_COPY.ctaPrimary}
            </a>
            <a className="white-btn ghost" href={trackedPath("/suporte")}>
              {WHITE_PAGE_COPY.ctaSecondary}
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="white-section" id="conteudo">
          <div className="white-wrap">
            <h2>{WHITE_PAGE_COPY.aboutTitle}</h2>
            <p className="white-section-lead">{WHITE_PAGE_COPY.aboutLead}</p>
            <div className="white-grid">
              {WHITE_PAGE_COPY.features.map((feature) => (
                <article className="white-card" key={feature.title}>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="white-section alt" id="entrega">
          <div className="white-wrap">
            <h2>{WHITE_PAGE_COPY.deliveryTitle}</h2>
            <p className="white-section-lead">{WHITE_PAGE_COPY.deliveryLead}</p>
            <ol className="white-steps">
              {WHITE_PAGE_COPY.deliverySteps.map((step, index) => (
                <li key={step.title}>
                  <span>{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="white-section" id="planos">
          <div className="white-wrap">
            <h2>{WHITE_PAGE_COPY.plansTitle}</h2>
            <p className="white-section-lead">{WHITE_PAGE_COPY.plansLead}</p>
            <div className="white-plans">
              {CHECKOUT_CONFIG.plans.map((plan) => {
                const priceLabel = formatPlanPrice(plan.price);
                return (
                  <a
                    className="white-plan"
                    key={plan.id}
                    href={trackedPath("/oferta")}
                  >
                    <img src={plan.image} alt={`Guia digital ${priceLabel}`} />
                    <strong>{priceLabel}</strong>
                    <span>{WHITE_PAGE_COPY.planCta(priceLabel)}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        <section className="white-section alt" id="garantia">
          <div className="white-wrap white-narrow">
            <h2>{WHITE_PAGE_COPY.guaranteeTitle}</h2>
            <p>{WHITE_PAGE_COPY.guaranteeText}</p>
            <p>
              <a href={trackedPath("/reembolso")}>{WHITE_PAGE_COPY.guaranteeLink}</a>
            </p>
          </div>
        </section>

        <section className="white-section" id="faq">
          <div className="white-wrap white-narrow">
            <h2>{WHITE_PAGE_COPY.faqTitle}</h2>
            <div className="white-faq">
              {WHITE_PAGE_COPY.faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="white-section alt" id="aviso">
          <div className="white-wrap white-narrow">
            <h2>{WHITE_PAGE_COPY.disclaimerTitle}</h2>
            <p>{WHITE_PAGE_COPY.disclaimerText}</p>
          </div>
        </section>

        <section className="white-section" id="suporte">
          <div className="white-wrap white-narrow">
            <h2>{WHITE_PAGE_COPY.supportTitle}</h2>
            <p>{WHITE_PAGE_COPY.supportText}</p>
            <p>
              {WHITE_PAGE_COPY.supportEmailLabel}:{" "}
              <a href={`mailto:${CHECKOUT_CONFIG.supportEmail}`}>{CHECKOUT_CONFIG.supportEmail}</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="white-footer">
        <div className="white-wrap">
          <nav className="white-foot-links">
            <a href={trackedPath("/termos")}>{WHITE_PAGE_COPY.terms}</a>
            <a href={trackedPath("/privacidade")}>{WHITE_PAGE_COPY.privacy}</a>
            <a href={trackedPath("/reembolso")}>{WHITE_PAGE_COPY.refund}</a>
            <a href={trackedPath("/suporte")}>{WHITE_PAGE_COPY.support}</a>
          </nav>
          <p>{WHITE_PAGE_COPY.footerNote}</p>
          <p>{WHITE_PAGE_COPY.disclaimerText}</p>
        </div>
      </footer>
    </div>
  );
}
