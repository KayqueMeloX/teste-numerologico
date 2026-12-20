/**
 * Configuração central do funil Tempo de Prosperar (Brasil).
 *
 * Preencha os 4 links de checkout, a VSL em PT-BR e os pixels quando estiverem prontos.
 * Campos vazios são ignorados com segurança: o quiz e a oferta continuam funcionando.
 */

export type SeedPlanId = "27" | "47" | "77" | "100";

export type QuizClipKey =
  "entrance" | "affirm" | "q0" | "q1" | "q6" | "q9" | "q15" | "sky" | "lost" | "yes" | "loading";

export const CHECKOUT_CONFIG = {
  brandName: "Tempo de Prosperar",
  productName: "Roteiro Divino de Manifestação",
  currency: "BRL",
  currencySymbol: "R$",
  locale: "pt-BR",

  /** 4 planos Semente de Fé — preços em reais e URLs de checkout no Brasil. */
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
   * - vslEmbedUrl: URL completa de embed (iframe) ou arquivo de vídeo (.mp4).
   * - vturbVideoId: ID do player VTurb, por exemplo "abc123...".
   * Deixe os dois vazios para exibir o cartão de espera em PT-BR.
   */
  vslEmbedUrl: "",
  vturbVideoId: "",

  /** Pixels próprios. Vazios = nenhum script de rastreio é carregado. */
  metaPixelId: "",
  utmifyPixelId: "",

  openInNewTab: false,

  /**
   * Clipes dublados em PT-BR (opcional).
   * Cole o caminho local, por exemplo "/funnel/media/v1.mp4".
   * Vazio = o quiz segue só com o vídeo mudo em loop e as trilhas instrumentais.
   */
  quizClips: {
    entrance: "",
    affirm: "",
    q0: "",
    q1: "",
    q6: "",
    q9: "",
    q15: "",
    sky: "",
    lost: "",
    yes: "",
    loading: "",
  } satisfies Record<QuizClipKey, string>,
};

export function formatPlanPrice(price: number): string {
  return `${CHECKOUT_CONFIG.currencySymbol} ${price}`;
}

export function planById(id: string) {
  return CHECKOUT_CONFIG.plans.find((plan) => plan.id === id);
}
