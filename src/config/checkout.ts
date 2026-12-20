/**
 * Configuração central do funil Tempo de Prosperar (Portugal).
 *
 * Preenche os 4 links de checkout, a VSL em pt-PT e os pixels quando estiverem prontos.
 * Campos vazios são ignorados com segurança: o quiz e a oferta continuam a funcionar.
 */

export type SeedPlanId = "27" | "47" | "77" | "100";

export type QuizClipKey =
  "entrance" | "affirm" | "q0" | "q1" | "q6" | "q9" | "q15" | "sky" | "lost" | "yes" | "loading";

export const CHECKOUT_CONFIG = {
  brandName: "Tempo de Prosperar",
  productName: "Guião Divino de Manifestação",
  currency: "EUR",
  currencySymbol: "€",
  locale: "pt-PT",

  /** 4 planos Semente de Fé — preços em euros e URLs de checkout prontos a ligar. */
  plans: [
    {
      id: "27" as const,
      price: 27,
      image: "/funnel/root/sedd-of-fath-27.jpg",
      checkoutUrl: "",
    },
    {
      id: "47" as const,
      price: 47,
      image: "/funnel/root/seed-of-faith47.jpg",
      checkoutUrl: "",
    },
    {
      id: "77" as const,
      price: 77,
      image: "/funnel/root/seed-of-fath-77.jpg",
      checkoutUrl: "",
    },
    {
      id: "100" as const,
      price: 100,
      image: "/funnel/root/seed-of-faith-100.jpg",
      checkoutUrl: "",
    },
  ],

  /**
   * VSL da página /oferta.
   * - vslEmbedUrl: URL completa de embed (iframe) ou ficheiro de vídeo (.mp4).
   * - vturbVideoId: ID do player VTurb, por exemplo "abc123...".
   * Deixa os dois vazios para mostrar o cartão de espera em pt-PT.
   */
  vslEmbedUrl: "",
  vturbVideoId: "",

  /** Pixels próprios. Vazios = nenhum script de rastreio é carregado. */
  metaPixelId: "",
  utmifyPixelId: "",

  openInNewTab: false,

  /**
   * Clipes dobrados em pt-PT.
   * Caminhos locais dos 11 vídeos falados. O quiz regressa ao loop mudo
   * quando cada clipe termina, com as trilhas instrumentais por baixo.
   */
  quizClips: {
    entrance: "/funnel/media/v1.mp4",
    affirm: "/funnel/media/v2.mp4",
    q0: "/funnel/media/v3.mp4",
    q1: "/funnel/media/v4.mp4",
    q6: "/funnel/media/v5.mp4",
    q9: "/funnel/media/v6.mp4",
    q15: "/funnel/media/v7.mp4",
    sky: "/funnel/media/sky.mp4",
    lost: "/funnel/media/lost.mp4",
    yes: "/funnel/media/yes.mp4",
    loading: "/funnel/media/v8.mp4",
  } satisfies Record<QuizClipKey, string>,
};

export function formatPlanPrice(price: number): string {
  return `${price} ${CHECKOUT_CONFIG.currencySymbol}`;
}

export function planById(id: string) {
  return CHECKOUT_CONFIG.plans.find((plan) => plan.id === id);
}
