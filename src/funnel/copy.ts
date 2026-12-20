export const QUIZ_COPY = {
  pageTitle: "Tempo de Prosperar — Uma mensagem de Jesus",
  pageDescription:
    "Uma jornada de fé, prosperidade e propósito. Toca para começar e recebe o que foi preparado para ti.",
  gateTitleLine1: "Uma mensagem de Jesus",
  gateTitleLine2: "está à tua espera",
  gateButton: "▶ TOCA PARA COMEÇAR",
  gateSound: "Liga o som 🔊",
  soundOn: "🔊",
  soundOff: "🔇",
  soundLabel: "Som",
  hello: (name: string) => `Olá, ${name} — a tua jornada começou...`,
  balanceLabel: "Saldo da Conta",
  energyLabel: "A tua energia está a alinhar-se com o divino...",
  speaking: "Jesus está a falar",
  entranceLead: "Deus não te trouxe até aqui por acaso.",
  entranceLeadBig: "Escreve o teu nome abaixo e entra naquilo que foi preparado para ti.",
  namePlaceholder: "O teu nome",
  begin: "COMEÇAR",
  vowNoteTop: "Repete esta frase em voz alta:",
  vowPhrase: '"A vida dos meus sonhos começa com a minha escolha."',
  vowNoteBottom: "Só clica em continuar depois de a repetires em voz alta.",
  continueJourney: "Continuar a Jornada",
  continue: "Continuar",
  sacredTag: "Uma Presença Sagrada",
  sacredQuestion: "[NOME], já alguma vez perdeste alguém que amas profundamente?",
  sacredYes: "Sim, já perdi",
  sacredNo: "Não, ainda não",
  mindTitle: "[NOME], pensa nessa pessoa com amor...",
  blessingTop: "🤍  BÊNÇÃO CELESTIAL DESBLOQUEADA",
  blessingYes:
    "O teu ente querido no céu acaba de te enviar uma bênção — e ela foi adicionada à tua conta.",
  blessingNo:
    "O escudo do Céu cobre agora todos os que amas — e uma bênção foi adicionada à tua conta.",
  newBalance: "Novo Saldo:",
  receiveBlessing: "🤍 Eu recebo esta bênção!",
  unlocked: "✓  DESBLOQUEADO!  ✦",
  continueEvolution: "⚡ Continuar Evolução",
  moneyTop: "💰  Dinheiro",
  moneyText:
    "O teu potencial de manifestação depende da tua escolha. Pensa em grande para manifestares coisas grandes — és do tamanho da tua coragem.",
  loadingTitle: "[NOME], o teu Guião Divino de Manifestação está a ser criado...",
  loadingReady: "O teu Guião Divino de Manifestação está pronto ✦",
  fallbackName: "amigo",
  multSub: (name: string) =>
    `${name}, hoje acrescento 100x mais na tua conta — acreditas?`,
} as const;

export const BLOCK_TAGS = {
  financial: "Despertar Financeiro",
  faith: "Fé e Compromisso",
  vision: "Visão e Desejo",
  blocks: "A Quebrar Bloqueios",
} as const;

export type Question =
  | { type: "number"; text: string; placeholder: string }
  | { type: "choice"; text: string; options: string[] };

export const QUESTIONS: Question[] = [
  {
    type: "number",
    text: "[NOME], se olhasses hoje para a tua conta bancária, quanto terias disponível em euros?",
    placeholder: "Escreve apenas números (ex.: 1500)",
  },
  {
    type: "choice",
    text: "[NOME], sentes que estás a viver a vida que Deus sonhou para ti?",
    options: [
      "Sim, mas sei que posso viver mais",
      "Não, sinto que estou longe disso",
      "Às vezes penso nisso...",
    ],
  },
  {
    type: "choice",
    text: "Com que frequência sentes um vazio no peito... como se faltasse alguma coisa?",
    options: ["Todos os dias", "Algumas vezes por semana", "Raramente"],
  },
  {
    type: "choice",
    text: "Sentes-te preso nos mesmos ciclos negativos há anos?",
    options: ["Sim, parece um ciclo sem fim", "Às vezes sinto isto", "Não tenho a certeza"],
  },
  {
    type: "choice",
    text: "Se a vida que vives hoje fosse o resultado direto das tuas próprias escolhas... estarias satisfeito?",
    options: ["Não, quero mudar", "Mais ou menos", "Sim, mas quero mais"],
  },
  {
    type: "choice",
    text: "Quantas vezes pediste a Deus um sinal para mudares de vida?",
    options: [
      "Muitas vezes",
      "Algumas vezes",
      "Não costumo pedir sinais",
      "Esta é a minha primeira vez",
    ],
  },
  {
    type: "choice",
    text: "[NOME], se hoje fosse o teu teste final de fé… o que farias agora?",
    options: [
      "Agiria como alguém que acredita em milagres",
      "Daria um passo pequeno e com medo... mas ainda assim daria um passo",
      "Ficaria paralisado... mais uma vez... como nas outras vezes em que desisti",
    ],
  },
  {
    type: "choice",
    text: "Acreditas que Deus pode transformar a tua vida com uma única decisão tua?",
    options: ["Sim, com certeza", "Tenho dúvidas", "Não sei"],
  },
  {
    type: "choice",
    text: "Estás disposto a fazer de HOJE o teu dia de fé e responsabilidade pela tua nova vida?",
    options: ["Sim, estou pronto", "Preciso de um sinal mais claro", "Não"],
  },
  {
    type: "choice",
    text: "Se Deus te desse a oportunidade de ganhar a casa dos teus sonhos… como seria?",
    options: [
      "Grande, com várias divisões",
      "Um apartamento moderno",
      "Uma casa simples, mas cheia de paz",
      "Não penso muito nisso",
    ],
  },
  {
    type: "choice",
    text: "Que carro imaginas estacionado em frente à tua casa ideal?",
    options: [
      "Um SUV de luxo",
      "Uma berlina confortável",
      "Um carro simples, mas fiável",
      "Não me importo com carros",
    ],
  },
  {
    type: "choice",
    text: "Como está a tua vida familiar hoje?",
    options: [
      "Sinto que falta união",
      "Sinto falta de alguém especial",
      "Tenho uma boa família, mas podemos ser mais felizes",
      "Não penso muito nisso",
    ],
  },
  {
    type: "choice",
    text: "Se pudesses acordar amanhã com saúde perfeita… o que seria diferente?",
    options: [
      "Mais energia para perseguir os meus sonhos",
      "Poder praticar desporto sem dor",
      "Sentir-me bem com o meu corpo",
      "A minha saúde está boa, mas quero mais vitalidade",
    ],
  },
  {
    type: "choice",
    text: "Se recebesses uma grande quantia de dinheiro hoje… o que farias primeiro?",
    options: [
      "Liquidaria as minhas dívidas",
      "Compraria uma casa",
      "Realizaria o sonho da minha família",
      "Investiria no meu futuro",
    ],
  },
  {
    type: "choice",
    text: "Imagina que daqui a 30 dias a tua vida está 100% transformada. Qual destas imagens representa o teu futuro?",
    options: [
      "Casa de luxo e liberdade financeira",
      "Saúde perfeita e vitalidade",
      "Família feliz e amor",
      "Viagens e novas experiências",
    ],
  },
  {
    type: "choice",
    text: "Sentes que existe algo espiritual ou emocional a bloquear-te?",
    options: ["Sim, um peso que não consigo explicar", "Às vezes sinto isto", "Não"],
  },
  {
    type: "choice",
    text: "Qual destas frases te descreve melhor?",
    options: [
      "Sinto-me amaldiçoado, nada me corre bem",
      "A minha vida nunca foi fácil",
      "Não me sinto digno",
      "Falta-me energia e motivação",
    ],
  },
  {
    type: "choice",
    text: "Aceitas fazer parte de um grupo de pessoas que decidiu criar a vida dos sonhos pelo poder da fé?",
    options: ["Sim, aceito", "Não tenho a certeza", "Preciso de pensar nisso"],
  },
  {
    type: "choice",
    text: "Se pudesses mudar só uma coisa agora... o que seria?",
    options: [
      "A minha situação financeira",
      "As minhas relações",
      "A minha saúde",
      "O meu propósito de vida",
    ],
  },
  {
    type: "choice",
    text: "Se Deus te desse a oportunidade de recomeçares hoje… aceitarias?",
    options: ["Sim, sem hesitar", "Sim, mas com um pouco de medo", "Ainda não estou pronto"],
  },
];

export function tagFor(index: number): string {
  if (index <= 5) return BLOCK_TAGS.financial;
  if (index <= 8) return BLOCK_TAGS.faith;
  if (index <= 14) return BLOCK_TAGS.vision;
  return BLOCK_TAGS.blocks;
}

export type AchievementKey =
  | "mult"
  | "future"
  | "faith"
  | "home"
  | "car"
  | "family"
  | "health"
  | "abundance"
  | "boost"
  | "blocks"
  | "blessing";

export const ACHIEVEMENTS: Record<
  AchievementKey,
  { name: string; img: string; sub: string; btn: string }
> = {
  mult: {
    name: "Multiplicação 100x",
    img: "/funnel/root/100X-god.jpg",
    sub: "",
    btn: "⚡ SIM! Eu recebo 100x mais!",
  },
  future: {
    name: "Eu Escolho o Meu Futuro",
    img: "/funnel/root/I-choose-my-future.jpg",
    sub: "O poder de mudares a tua vida está nas tuas mãos!",
    btn: QUIZ_COPY.continueEvolution,
  },
  faith: {
    name: "Decisão de Fé",
    img: "/funnel/root/Faith.jpg",
    sub: "🙏 A Tua Fé Vai Mover Montanhas",
    btn: QUIZ_COPY.continueEvolution,
  },
  home: {
    name: "Casa dos Sonhos",
    img: "/funnel/root/dream-house.jpg",
    sub: "🏠 A Casa dos Teus Sonhos Está a Caminho",
    btn: QUIZ_COPY.continueEvolution,
  },
  car: {
    name: "Carro dos Sonhos",
    img: "/funnel/root/Dream-car.jpg",
    sub: "🚗 O Carro dos Teus Sonhos Está Reservado",
    btn: QUIZ_COPY.continueEvolution,
  },
  family: {
    name: "Família Feliz",
    img: "/funnel/root/family.jpg",
    sub: "👨‍👩‍👧‍👦 A Família Feliz que Mereces",
    btn: QUIZ_COPY.continueEvolution,
  },
  health: {
    name: "Saúde Perfeita",
    img: "/funnel/root/health.jpg",
    sub: "❤️ A Tua Saúde Perfeita Foi Ativada",
    btn: QUIZ_COPY.continueEvolution,
  },
  abundance: {
    name: "Abundância",
    img: "/funnel/root/abundance.jpg",
    sub: "💸 Imagina… 277.000 € a serem depositados na tua conta agora!",
    btn: "⚡ SIM! Eu creio, eu recebo!",
  },
  boost: {
    name: "Impulso 100x",
    img: "/funnel/root/100x-boost.jpg",
    sub: "⚡ O Teu Poder de Manifestação Acaba de se Multiplicar por 100x",
    btn: QUIZ_COPY.continueEvolution,
  },
  blocks: {
    name: "Bloqueios Quebrados",
    img: "/funnel/root/blocks-broken.jpg",
    sub: "🔓 Todos os Bloqueios Mentais Foram Removidos",
    btn: QUIZ_COPY.continueEvolution,
  },
  blessing: {
    name: "Bênção Celestial",
    img: "/funnel/media/blessing.jpg",
    sub: "",
    btn: QUIZ_COPY.receiveBlessing,
  },
};

export const UNLOCK_AFTER: Record<number, AchievementKey> = {
  0: "mult",
  4: "future",
  7: "faith",
  9: "home",
  10: "car",
  11: "family",
  12: "health",
  13: "abundance",
  14: "boost",
  15: "blocks",
};

export const FINAL_PORTAL_ORDER: AchievementKey[] = [
  "future",
  "faith",
  "home",
  "car",
  "family",
  "health",
  "abundance",
  "boost",
  "blocks",
  "mult",
];

export const LOADING_STAGES: Array<[number, string]> = [
  [0, "A iniciar a transformação..."],
  [22, "A ler os desejos do teu coração..."],
  [45, "A alinhar a tua energia com o divino..."],
  [68, "A quebrar bloqueios espirituais..."],
  [85, "A escrever o teu Guião Sagrado, palavra por palavra..."],
  [97, "A finalizar a tua manifestação..."],
];

export const OFFER_COPY = {
  pageTitle: "O Teu Guião Divino de Manifestação — Tempo de Prosperar",
  pageDescription:
    "Chegaste até aqui. Vê a mensagem e escolhe a tua Semente de Fé para receberes o teu guião.",
  headlineNamed: (name: string) => `${name}, chegaste até aqui… e isto não é por acaso.`,
  headlineAnon: "Chegaste até aqui… e isto não é por acaso.",
  subtitle: (date: string) => `Hoje é ${date} – o primeiro dia da tua nova realidade.`,
  vslPlaceholderTitle: "A tua mensagem está a ser preparada",
  vslPlaceholderText:
    "Dentro de instantes, este espaço receberá o vídeo especial da tua jornada. Entretanto, respira fundo e segue com o coração aberto.",
  vslFrameTitle: "Mensagem especial",
  winnersTitle: "🏆 Vencedores Recentes",
  portalsTitle: "🏆 Os Teus Portais de Prosperidade Desbloqueados:",
  warningTitle: "⚠ ATENÇÃO",
  warningBefore: "Se sentes que ",
  warningNotReady: "NÃO estás pronto",
  warningMid: " para teres os próximos ",
  warningMonths: "6 meses da tua vida completamente transformados",
  warningAfter:
    " — por uma abundância tão invulgar que vai parecer estranha a quem te conhece — recomendamos que ",
  warningIgnore: "ignores esta mensagem de escolha",
  warningEnd: ".",
  chooseNamed: (name: string) => `${name}, faz a tua escolha agora`,
  chooseAnon: "Faz a tua escolha agora",
  seedCta: (priceLabel: string) => `Esta é a vida que eu escolho – ${priceLabel}`,
  seedAlt: (priceLabel: string) => `Semente de Fé ${priceLabel}`,
  infoLead: "O que recebes:",
  infoBody:
    " um Guião inspiracional digital e personalizado e o Manual completo de Fé e Abundância — um guia bíblico com mais de 200 páginas, com orações, escrituras e declarações diárias para cada área da tua vida.",
  badgeEmail: "📩 Entrega imediata por e-mail",
  badgeDigital: "💻 100% digital — sem portes",
  badgeSecure: "🔒 Checkout seguro",
  guaranteeBefore: "Com garantia de 7 dias — vê a nossa ",
  guaranteeLink: "Política de Reembolso",
  guaranteeAfter: ".",
  terms: "Termos de Utilização",
  privacy: "Política de Privacidade",
  refund: "Política de Reembolso",
  support: "Apoio",
  legalLine: "Produto digital entregue por e-mail após a compra.",
  disclaimer:
    "Conteúdo educacional e inspiracional. Os resultados variam de pessoa para pessoa. Isto não é aconselhamento financeiro, médico ou profissional.",
} as const;

export const WINNERS = [
  {
    name: "Roberta Tavares",
    city: "Lisboa",
    image: "/funnel/root/winner-roberta.jpg",
    quote: "Orei a pedir um sinal e a porta abriu-se na mesma semana.",
  },
  {
    name: "Bruno Silva",
    city: "Porto",
    image: "/funnel/root/winner-brian.webp",
    quote: "A minha família voltou a ter paz depois de eu escolher agir com fé.",
  },
  {
    name: "Diogo Alves Martins",
    city: "Braga",
    image: "/funnel/root/winner-deivison.jpg",
    quote: "Estava sem esperança. Hoje acordo com propósito e gratidão.",
  },
  {
    name: "Jaime Costa",
    city: "Faro",
    image: "/funnel/root/winner-jamie.webp",
    quote: "A bênção chegou quando deixei de adiar a minha decisão.",
  },
  {
    name: "Roberto Mendes",
    city: "Coimbra",
    image: "/funnel/root/winner-robert.jpg",
    quote: "Liquidei dívidas antigas e voltei a sonhar com casa própria.",
  },
  {
    name: "Cristina & Nuno Ferreira",
    city: "Aveiro",
    image: "/funnel/root/winner-christine.jpg",
    quote: "Fizemos o juramento juntos e a nossa casa mudou.",
  },
  {
    name: "Teodoro Sousa",
    city: "Setúbal",
    image: "/funnel/root/winner-terry.jpg",
    quote: "Recebi uma paz que não sentia há muitos anos.",
  },
  {
    name: "Tiago Pereira & Catarina Silva",
    city: "Funchal",
    image: "/funnel/root/winner-terry-kay.jpg",
    quote: "O primeiro passo foi com medo. O segundo já foi com fé.",
  },
] as const;

export const LEGAL_COPY = {
  termsTitle: "Termos de Utilização",
  privacyTitle: "Política de Privacidade",
  refundTitle: "Política de Reembolso",
  supportTitle: "Apoio",
  back: "Voltar à oferta",
  termsBody: [
    "Estes Termos de Utilização regulam o acesso ao conteúdo digital Tempo de Prosperar, incluindo o guião inspiracional, o quiz e os materiais de fé e prosperidade.",
    "Ao utilizares este sítio, declaras ter lido e aceite estas condições. O conteúdo tem carácter educacional e inspiracional e não substitui orientação profissional.",
    "O acesso ao material digital é pessoal e intransmissível. É proibido copiar, revender ou redistribuir o conteúdo sem autorização.",
    "Podemos atualizar estes termos a qualquer momento. A versão vigente é sempre a publicada nesta página.",
  ],
  privacyBody: [
    "Respeitamos a tua privacidade. Recolhemos apenas os dados necessários para entregar o produto digital, processar o pagamento e melhorar a tua experiência.",
    "O nome indicado no quiz fica no teu navegador para personalizar a jornada e a página de oferta. Parâmetros de campanha podem ser guardados para atribuição de anúncios.",
    "Não vendemos os teus dados. Quando houver pixels de anúncio configurados, seguem as políticas das respectivas plataformas.",
    "Podes pedir acesso, correção ou eliminação dos teus dados pelo canal de apoio.",
  ],
  refundBody: [
    "Oferecemos garantia de 7 dias a partir da compra. Se o conteúdo não fizer sentido para ti, pede o reembolso dentro desse prazo.",
    "O pedido deve ser feito pelo canal de apoio, com o e-mail usado na compra. Após a confirmação, o valor é devolvido pelo mesmo meio de pagamento.",
    "A garantia cobre o produto digital descrito na página de oferta. Não se aplica a uso indevido, partilha não autorizada ou pedidos fora do prazo.",
  ],
  supportBody: [
    "Estamos aqui para ajudar com dúvidas sobre o acesso, a entrega por e-mail e a garantia de 7 dias.",
    "Envia a tua mensagem pelo canal de apoio indicado no e-mail de confirmação da compra. Inclui o nome completo e o e-mail usado no pedido para acelerar o atendimento.",
    "O prazo de resposta é de até 2 dias úteis.",
  ],
} as const;
