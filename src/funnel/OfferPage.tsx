import { useEffect, useMemo, useState } from "react";
import { CHECKOUT_CONFIG, formatPlanPrice } from "@/config/checkout";
import { BrandLockup } from "@/funnel/BrandLockup";
import { ACHIEVEMENTS, FINAL_PORTAL_ORDER, OFFER_COPY, WINNERS } from "@/funnel/copy";
import { formatTodayPtBR } from "@/funnel/format";
import { readOfferHandoff, type OfferHandoff } from "@/funnel/handoff";
import { FunnelPixels } from "@/funnel/Pixels";
import { appendTrackingToPath, captureTrackingFromUrl, withTracking } from "@/funnel/tracking";
import "@/funnel/funnel.css";

function VslPlayer() {
  const embed = CHECKOUT_CONFIG.vslEmbedUrl.trim();
  const vturbId = CHECKOUT_CONFIG.vturbVideoId.trim();

  useEffect(() => {
    if (!vturbId || embed) return;
    const script = document.createElement("script");
    script.src = `https://scripts.converteai.net/lib/js/smartplayer-wc/v4/smartplayer.js`;
    script.async = true;
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [embed, vturbId]);

  if (embed) {
    const isVideo = /\.(mp4|webm|ogg)(\?|$)/i.test(embed);
    return (
      <div className="videobox">
        <div className="vsl-frame">
          {isVideo ? (
            <video src={embed} controls playsInline />
          ) : (
            <iframe
              src={embed}
              title="Mensagem especial"
              allow="autoplay; fullscreen; encrypted-media"
            />
          )}
        </div>
      </div>
    );
  }

  if (vturbId) {
    return (
      <div className="videobox">
        <div className="vsl-frame">
          <vturb-smartplayer
            id={`vid-${vturbId}`}
            style={{ display: "block", width: "100%", height: "100%" }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="videobox">
      <div className="vsl-frame">
        <div className="vsl-placeholder">
          <h2>{OFFER_COPY.vslPlaceholderTitle}</h2>
          <p>{OFFER_COPY.vslPlaceholderText}</p>
        </div>
      </div>
    </div>
  );
}

export function OfferPage() {
  const [handoff, setHandoff] = useState<OfferHandoff | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    captureTrackingFromUrl();
    document.documentElement.classList.add("offer-open");
    document.body.classList.add("offer-open");
    setHandoff(readOfferHandoff());
    setToday(formatTodayPtBR());
    return () => {
      document.documentElement.classList.remove("offer-open");
      document.body.classList.remove("offer-open");
    };
  }, []);

  const fromQuiz = Boolean(handoff?.fromQuiz && handoff.completed);
  const name = (handoff?.name || "").trim().toUpperCase();

  const headline = name ? OFFER_COPY.headlineNamed(name) : OFFER_COPY.headlineAnon;
  const chooseHead = name ? OFFER_COPY.chooseNamed(name) : OFFER_COPY.chooseAnon;

  const goCheckout = (url: string) => {
    const target = url.trim();
    if (!target) return;
    const tracked = withTracking(target);
    if (CHECKOUT_CONFIG.openInNewTab) window.open(tracked, "_blank", "noopener,noreferrer");
    else window.location.href = tracked;
  };

  const portals = useMemo(() => FINAL_PORTAL_ORDER, []);

  return (
    <>
      <FunnelPixels />
      <div className="funnel-offer">
        <div className="wrap">
          <BrandLockup variant="hero" />
          <h1>{headline}</h1>
          <div className="sub">
            {today ? (
              <>
                Hoje é <b>{today}</b> – o primeiro dia da sua nova realidade.
              </>
            ) : (
              OFFER_COPY.subtitle("hoje")
            )}
          </div>

          <VslPlayer />

          {fromQuiz ? (
            <>
              <h2>{OFFER_COPY.winnersTitle}</h2>
              <div className="winners">
                {WINNERS.map((winner) => (
                  <div className="winner" key={winner.name}>
                    <div className="winner-card">
                      <div className="wavatar">{winner.name.slice(0, 1)}</div>
                      <div className="wquote">“{winner.quote}”</div>
                      <div className="wname">{winner.name}</div>
                      <div className="wcity">{winner.city}</div>
                    </div>
                  </div>
                ))}
              </div>

              <h2>{OFFER_COPY.portalsTitle}</h2>
              <div className="portals">
                {portals.map((key) => (
                  <div className="portal" key={key}>
                    <img src={ACHIEVEMENTS[key].img} alt="" />
                    {ACHIEVEMENTS[key].name}
                  </div>
                ))}
              </div>

              <div className="warning">
                <span className="wtitle">{OFFER_COPY.warningTitle}</span>
                {OFFER_COPY.warningBefore}
                <b>{OFFER_COPY.warningNotReady}</b>
                {OFFER_COPY.warningMid}
                <b>{OFFER_COPY.warningMonths}</b>
                {OFFER_COPY.warningAfter}
                <b>{OFFER_COPY.warningIgnore}</b>
                {OFFER_COPY.warningEnd}
              </div>
            </>
          ) : (
            <div>
              <div className="info">
                <b>{OFFER_COPY.infoLead}</b>
                {OFFER_COPY.infoBody}
              </div>
              <div className="badges">
                <div className="badge">{OFFER_COPY.badgeEmail}</div>
                <div className="badge">{OFFER_COPY.badgeDigital}</div>
                <div className="badge">{OFFER_COPY.badgeSecure}</div>
              </div>
              <div className="guarantee">
                {OFFER_COPY.guaranteeBefore}
                <a href={appendTrackingToPath("/reembolso")}>{OFFER_COPY.guaranteeLink}</a>
                {OFFER_COPY.guaranteeAfter}
              </div>
            </div>
          )}

          <h2>{chooseHead}</h2>
          <div className="seeds">
            {CHECKOUT_CONFIG.plans.map((plan) => {
              const priceLabel = formatPlanPrice(plan.price);
              return (
                <div className="seed-block" key={plan.id}>
                  <button
                    className="seed-card checkout-btn"
                    type="button"
                    data-amt={plan.id}
                    onClick={() => goCheckout(plan.checkoutUrl)}
                  >
                    <img src={plan.image} alt={OFFER_COPY.seedAlt(priceLabel)} />
                  </button>
                  <button
                    className="seed-cta checkout-btn"
                    type="button"
                    data-amt={plan.id}
                    onClick={() => goCheckout(plan.checkoutUrl)}
                  >
                    {OFFER_COPY.seedCta(priceLabel)}
                  </button>
                </div>
              );
            })}
          </div>

          <footer className="site-footer">
            <div className="foot-links">
              <a href={appendTrackingToPath("/termos")}>{OFFER_COPY.terms}</a>
              <a href={appendTrackingToPath("/privacidade")}>{OFFER_COPY.privacy}</a>
              <a href={appendTrackingToPath("/reembolso")}>{OFFER_COPY.refund}</a>
              <a href={appendTrackingToPath("/suporte")}>{OFFER_COPY.support}</a>
            </div>
            <div className="foot-legal">{OFFER_COPY.legalLine}</div>
            <div className="foot-disc">{OFFER_COPY.disclaimer}</div>
          </footer>
        </div>
      </div>
    </>
  );
}
