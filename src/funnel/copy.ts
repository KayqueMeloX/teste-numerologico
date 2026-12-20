export const QUIZ_COPY = {
  pageTitle: "Tempo de Prosperar — Uma mensagem de Jesus",
  pageDescription:
    "Uma jornada de fé, prosperidade e propósito. Toque para começar e receba o que foi preparado para você.",
  gateTitleLine1: "Uma mensagem de Jesus",
  gateTitleLine2: "está esperando por você",
  gateButton: "▶ TOQUE PARA COMEÇAR",
  gateSound: "Ative o som 🔊",
  soundOn: "🔊",
  soundOff: "🔇",
  soundLabel: "Som",
  hello: (name: string) => `Olá, ${name} — sua jornada começou...`,
  balanceLabel: "Saldo da Conta",
  energyLabel: "Sua energia está se alinhando com o divino...",
  speaking: "Jesus está falando",
  entranceLead: "Deus não trouxe você até aqui por acaso.",
  entranceLeadBig: "Digite seu nome abaixo e entre naquilo que foi preparado para você.",
  namePlaceholder: "Seu nome",
  begin: "COMEÇAR",
  vowNoteTop: "Repita esta frase em voz alta:",
  vowPhrase: '"A vida dos meus sonhos começa com a minha escolha."',
  vowNoteBottom: "Só clique em continuar depois de repetir em voz alta.",
  continueJourney: "Continuar a Jornada",
  continue: "Continuar",
  sacredTag: "Uma Presença Sagrada",
  sacredQuestion: "[NOME], você já perdeu alguém que ama profundamente?",
  sacredYes: "Sim, eu já perdi",
  sacredNo: "Não, ainda não",
  mindTitle: "[NOME], pense nessa pessoa com amor...",
  blessingTop: "🤍  BÊNÇÃO CELESTIAL DESBLOQUEADA",
  blessingYes:
    "Seu ente querido no céu acaba de enviar uma bênção para você — e ela foi adicionada à sua conta.",
  blessingNo:
    "O escudo do Céu agora cobre todos que você ama — e uma bênção foi adicionada à sua conta.",
  newBalance: "Novo Saldo:",
  receiveBlessing: "🤍 Eu recebo esta bênção!",
  unlocked: "✓  DESBLOQUEADO!  ✦",
  continueEvolution: "⚡ Continuar Evolução",
  moneyTop: "💰  Dinheiro",
  moneyText:
    "O seu potencial de manifestação depende da sua escolha. Pense grande para manifestar coisas grandes — você é do tamanho da sua coragem.",
  loadingTitle: "[NOME], o seu Roteiro Divino de Manifestação está sendo criado...",
  loadingReady: "O seu Roteiro Divino de Manifestação está pronto ✦",
  fallbackName: "amigo",
  multSub: (name: string) =>
    `${name}, hoje acrescento 100x mais na sua conta — você acredita?`,
} as const;

export const BLOCK_TAGS = {
  financial: "Despertar Financeiro",
  faith: "Fé e Compromisso",
  vision: "Visão e Desejo",
  blocks: "Quebrando Bloqueios",
} as const;

export type Question =
  | { type: "number"; text: string; placeholder: string }
  | { type: "choice"; text: string; options: string[] };

export const QUESTIONS: Question[] = [
  {
    type: "number",
    text: "[NOME], se você olhasse hoje para a sua conta bancária, quanto teria disponível em reais?",
    placeholder: "Digite apenas números (ex.: 1500)",
  },
  {
    type: "choice",
    text: "[NOME], você sente que está vivendo a vida que Deus sonhou para você?",
    options: [
      "Sim, mas sei que posso viver mais",
      "Não, sinto que estou longe disso",
      "Às vezes eu penso nisso...",
    ],
  },
  {
    type: "choice",
    text: "Com que frequência você sente um vazio no peito... como se faltasse alguma coisa?",
    options: ["Todos os dias", "Algumas vezes por semana", "Raramente"],
  },
  {
    type: "choice",
    text: "Você se sente preso nos mesmos ciclos negativos há anos?",
    options: ["Sim, parece um ciclo sem fim", "Às vezes eu sinto isso", "Não tenho certeza"],
  },
  {
    type: "choice",
    text: "Se a vida que você vive hoje fosse o resultado direto das suas próprias escolhas... você estaria satisfeito?",
    options: ["Não, eu quero mudar", "Mais ou menos", "Sim, mas quero mais"],
  },
  {
    type: "choice",
    text: "Quantas vezes você pediu a Deus um sinal para mudar de vida?",
    options: [
      "Muitas vezes",
      "Algumas vezes",
      "Eu não costumo pedir sinais",
      "Esta é a minha primeira vez",
    ],
  },
  {
    type: "choice",
    text: "[NOME], se hoje fosse o seu teste final de fé… o que você faria agora?",
    options: [
      "Eu agiria como alguém que acredita em milagres",
      "Eu daria um passo pequeno e com medo... mas ainda assim daria um passo",
      "Eu ficaria paralisado... mais uma vez... como nas outras vezes em que desisti",
    ],
  },
  {
    type: "choice",
    text: "Você acredita que Deus pode transformar a sua vida com uma única decisão sua?",
    options: ["Sim, com certeza", "Eu tenho dúvidas", "Eu não sei"],
  },
  {
    type: "choice",
    text: "Você está disposto a fazer de HOJE o seu dia de fé e responsabilidade pela sua nova vida?",
    options: ["Sim, estou pronto", "Preciso de um sinal mais claro", "Não"],
  },
  {
    type: "choice",
    text: "Se Deus desse a você a chance de ganhar a casa dos seus sonhos… como ela seria?",
    options: [
      "Grande, com vários cômodos",
      "Um apartamento moderno",
      "Uma casa simples, mas cheia de paz",
      "Eu não penso muito nisso",
    ],
  },
  {
    type: "choice",
    text: "Que carro você imagina estacionado em frente à sua casa ideal?",
    options: [
      "Um SUV de luxo",
      "Um sedã confortável",
      "Um carro simples, mas confiável",
      "Eu não me importo com carros",
    ],
  },
  {
    type: "choice",
    text: "Como está a sua vida familiar hoje?",
    options: [
      "Sinto que falta união",
      "Sinto falta de alguém especial",
      "Tenho uma boa família, mas podemos ser mais felizes",
      "Eu não penso muito nisso",
    ],
  },
  {
    type: "choice",
    text: "Se você pudesse acordar amanhã com saúde perfeita… o que seria diferente?",
    options: [
      "Mais energia para correr atrás dos meus sonhos",
      "Poder praticar esportes sem dor",
      "Me sentir bem com o meu corpo",
      "Minha saúde está boa, mas quero mais vitalidade",
    ],
  },
  {
    type: "choice",
    text: "Se você recebesse uma grande quantia de dinheiro hoje… o que faria primeiro?",
    options: [
      "Quitaria as minhas dívidas",
      "Compraria uma casa",
      "Realizaria o sonho da minha família",
      "Investiria no meu futuro",
    ],
  },
  {
    type: "choice",
    text: "Imagine que daqui a 30 dias a sua vida esteja 100% transformada. Qual destas imagens representa o seu futuro?",
    options: [
      "Casa de luxo e liberdade financeira",
      "Saúde perfeita e vitalidade",
      "Família feliz e amor",
      "Viagens e novas experiências",
    ],
  },
  {
    type: "choice",
    text: "Você sente que existe algo espiritual ou emocional bloqueando você?",
    options: ["Sim, um peso que eu não consigo explicar", "Às vezes eu sinto isso", "Não"],
  },
  {
    type: "choice",
    text: "Qual destas frases melhor descreve você?",
    options: [
      "Sinto que estou amaldiçoado, nada nunca dá certo para mim",
      "A minha vida nunca foi fácil",
      "Eu não me sinto digno",
      "Falta energia e motivação",
    ],
  },
  {
    type: "choice",
    text: "Você aceita fazer parte de um grupo de pessoas que decidiu criar a vida dos sonhos pelo poder da fé?",
    options: ["Sim, eu aceito", "Não tenho certeza", "Preciso pensar nisso"],
  },
  {
    type: "choice",
    text: "Se você pudesse mudar só uma coisa agora... o que seria?",
    options: [
      "A minha situação financeira",
      "Os meus relacionamentos",
      "A minha saúde",
      "O meu propósito de vida",
    ],
  },
  {
    type: "choice",
    text: "Se Deus desse a você a chance de recomeçar hoje… você aceitaria?",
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
    sub: "O poder de mudar a sua vida está nas suas mãos!",
    btn: QUIZ_COPY.continueEvolution,
  },
  faith: {
    name: "Decisão de Fé",
    img: "/funnel/root/Faith.jpg",
    sub: "🙏 A Sua Fé Vai Mover Montanhas",
    btn: QUIZ_COPY.continueEvolution,
  },
  home: {
    name: "Casa dos Sonhos",
    img: "/funnel/root/dream-house.jpg",
    sub: "🏠 A Casa dos Seus Sonhos Está Chegando",
    btn: QUIZ_COPY.continueEvolution,
  },
  car: {
    name: "Carro dos Sonhos",
    img: "/funnel/root/Dream-car.jpg",
    sub: "🚗 O Carro dos Seus Sonhos Está Reservado",
    btn: QUIZ_COPY.continueEvolution,
  },
  family: {
    name: "Família Feliz",
    img: "/funnel/root/family.jpg",
    sub: "👨‍👩‍👧‍👦 A Família Feliz que Você Merece",
    btn: QUIZ_COPY.continueEvolution,
  },
  health: {
    name: "Saúde Perfeita",
    img: "/funnel/root/health.jpg",
    sub: "❤️ A Sua Saúde Perfeita Foi Ativada",
    btn: QUIZ_COPY.continueEvolution,
  },
  abundance: {
    name: "Abundância",
    img: "/funnel/root/abundance.jpg",
    sub: "💸 Imagine… R$ 277.000,00 sendo depositados na sua conta agora!",
    btn: "⚡ SIM! Eu creio, eu recebo!",
  },
  boost: {
    name: "Impulso 100x",
    img: "/funnel/root/100x-boost.jpg",
    sub: "⚡ O Seu Poder de Manifestação Acaba de se Multiplicar por 100x",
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
  [0, "Iniciando a transformação..."],
  [22, "Lendo os desejos do seu coração..."],
  [45, "Alinhando a sua energia com o divino..."],
  [68, "Quebrando bloqueios espirituais..."],
  [85, "Escrevendo o seu Roteiro Sagrado, palavra por palavra..."],
  [97, "Finalizando a sua manifestação..."],
];

export const OFFER_COPY = {
  pageTitle: "Seu Roteiro Divino de Manifestação — Tempo de Prosperar",
  pageDescription:
    "Você chegou até aqui. Assista à mensagem e escolha a sua Semente de Fé para receber o seu roteiro.",
  headlineNamed: (name: string) => `${name}, você chegou até aqui… e isso não é por acaso.`,
  headlineAnon: "Você chegou até aqui… e isso não é por acaso.",
  subtitle: (date: string) => `Hoje é ${date} – o primeiro dia da sua nova realidade.`,
  vslPlaceholderTitle: "Sua mensagem está sendo preparada",
  vslPlaceholderText:
    "Em instantes, este espaço receberá o vídeo especial da sua jornada. Enquanto isso, respire fundo e siga com o coração aberto.",
  vslFrameTitle: "Mensagem especial",
  winnersTitle: "🏆 Vencedores Recentes",
  portalsTitle: "🏆 Seus Portais de Prosperidade Desbloqueados:",
  warningTitle: "⚠ ATENÇÃO",
  warningBefore: "Se você sente que ",
  warningNotReady: "NÃO está pronto",
  warningMid: " para ter os próximos ",
  warningMonths: "6 meses da sua vida completamente transformados",
  warningAfter:
    " — por uma abundância tão incomum que vai parecer estranha para quem conhece você — recomendamos que você ",
  warningIgnore: "ignore esta mensagem de escolha",
  warningEnd: ".",
  chooseNamed: (name: string) => `${name}, faça a sua escolha agora`,
  chooseAnon: "Faça a sua escolha agora",
  seedCta: (priceLabel: string) => `Esta é a vida que eu escolho – ${priceLabel}`,
  seedAlt: (priceLabel: string) => `Semente de Fé ${priceLabel}`,
  infoLead: "O que você recebe:",
  infoBody:
    " um Roteiro inspiracional digital e personalizado e o Manual completo de Fé e Abundância — um guia bíblico com mais de 200 páginas, com orações, escrituras e declarações diárias para cada área da sua vida.",
  badgeEmail: "📩 Entrega imediata por e-mail",
  badgeDigital: "💻 100% digital — sem frete",
  badgeSecure: "🔒 Checkout seguro",
  guaranteeBefore: "Com garantia de 7 dias — veja a nossa ",
  guaranteeLink: "Política de Reembolso",
  guaranteeAfter: ".",
  terms: "Termos de Uso",
  privacy: "Política de Privacidade",
  refund: "Política de Reembolso",
  support: "Suporte",
  legalLine: "Produto digital entregue por e-mail após a compra.",
  disclaimer:
    "Conteúdo educacional e inspiracional. Os resultados variam de pessoa para pessoa. Isto não é aconselhamento financeiro, médico ou profissional.",
} as const;

export const WINNERS = [
  {
    name: "Roberta Tavares",
    city: "São Paulo",
    image: "/funnel/root/winner-roberta.jpg",
    quote: "Eu orei pedindo um sinal e a porta se abriu na mesma semana.",
  },
  {
    name: "Bruno Silva",
    city: "Belo Horizonte",
    image: "/funnel/root/winner-brian.webp",
    quote: "Minha família voltou a ter paz depois que eu escolhi agir com fé.",
  },
  {
    name: "Diogo Alves Martins",
    city: "Salvador",
    image: "/funnel/root/winner-deivison.jpg",
    quote: "Eu estava sem esperança. Hoje eu acordo com propósito e gratidão.",
  },
  {
    name: "Jaime Costa",
    city: "Curitiba",
    image: "/funnel/root/winner-jamie.webp",
    quote: "A bênção chegou quando eu parei de adiar a minha decisão.",
  },
  {
    name: "Roberto Mendes",
    city: "Recife",
    image: "/funnel/root/winner-robert.jpg",
    quote: "Paguei dívidas antigas e voltei a sonhar com a casa própria.",
  },
  {
    name: "Cristina & Marcos Ferreira",
    city: "Goiânia",
    image: "/funnel/root/winner-christine.jpg",
    quote: "Nós dois fizemos o juramento juntos e a nossa casa mudou.",
  },
  {
    name: "Teodoro Sousa",
    city: "Fortaleza",
    image: "/funnel/root/winner-terry.jpg",
    quote: "Eu recebi uma paz que eu não sentia há muitos anos.",
  },
  {
    name: "Tiago Pereira & Catarina Silva",
    city: "Porto Alegre",
    image: "/funnel/root/winner-terry-kay.jpg",
    quote: "O primeiro passo foi com medo. O segundo já foi com fé.",
  },
] as const;

export const LEGAL_COPY = {
  termsTitle: "Termos de Uso",
  privacyTitle: "Política de Privacidade",
  refundTitle: "Política de Reembolso",
  supportTitle: "Suporte",
  backHome: "Voltar ao início",
  backOffer: "Voltar à oferta",
  termsBody: [
    "Estes Termos de Uso regulam o acesso ao conteúdo digital Tempo de Prosperar, incluindo o guia digital de fé, reflexão e devocional diário, o roteiro inspiracional, o quiz e os materiais de fé e prosperidade.",
    "Ao utilizar este site, você declara ter lido e aceito estas condições. O conteúdo tem caráter educacional e inspiracional e não substitui orientação profissional.",
    "O acesso ao material digital é pessoal e intransferível. É proibido copiar, revender ou redistribuir o conteúdo sem autorização.",
    "Podemos atualizar estes termos a qualquer momento. A versão vigente é sempre a publicada nesta página.",
  ],
  privacyBody: [
    "Respeitamos a sua privacidade. Coletamos apenas os dados necessários para entregar o produto digital, processar o pagamento e melhorar a sua experiência.",
    "O nome informado no quiz fica no seu navegador para personalizar a jornada e a página de oferta. Parâmetros de campanha podem ser guardados para atribuição de anúncios.",
    "Não vendemos os seus dados. Quando houver pixels de anúncio configurados, eles seguem as políticas das respectivas plataformas.",
    "Você pode solicitar acesso, correção ou exclusão dos seus dados pelo e-mail de suporte: support.fakko.solutions@gmail.com.",
  ],
  refundBody: [
    "Oferecemos garantia de 7 dias a partir da compra. Se o conteúdo não fizer sentido para você, peça o reembolso dentro desse prazo.",
    "O pedido deve ser feito pelo e-mail de suporte (support.fakko.solutions@gmail.com), com o e-mail usado na compra. Após a confirmação, o valor é devolvido pelo mesmo meio de pagamento.",
    "A garantia cobre o produto digital descrito na página de oferta. Ela não se aplica a uso indevido, compartilhamento não autorizado ou pedidos fora do prazo.",
  ],
  supportBody: [
    "Estamos aqui para ajudar com dúvidas sobre o acesso, a entrega por e-mail e a garantia de 7 dias.",
    "Envie a sua mensagem para support.fakko.solutions@gmail.com. Inclua o nome completo e o e-mail usado no pedido para agilizar o atendimento.",
    "O prazo de resposta é de até 2 dias úteis.",
  ],
} as const;

export const WHITE_PAGE_COPY = {
  pageTitle: "Tempo de Prosperar — Guia Digital de Fé, Reflexão e Devocional Diário",
  pageDescription:
    "Guia digital de fé, reflexão e devocional diário. Leituras, orações guiadas e exercícios de gratidão, com acesso imediato por e-mail.",
  eyebrow: "Guia Digital de Fé, Reflexão e Devocional Diário",
  heroTitle: "Um caminho diário de fé, presença e propósito",
  heroLead:
    "Tempo de Prosperar é um guia digital criado para acompanhar a sua rotina espiritual com leituras devocionais, orações guiadas e reflexões bíblicas. O material é educacional e inspiracional, pensado para quem deseja cultivar gratidão, clareza e constância na fé.",
  ctaPrimary: "Conhecer o guia digital",
  ctaSecondary: "Falar com o suporte",
  aboutTitle: "O que você encontra no guia",
  aboutLead:
    "O conteúdo foi organizado para caber no dia a dia: poucos minutos de leitura, uma oração e um exercício simples de reflexão.",
  features: [
    {
      title: "Leituras devocionais diárias",
      text: "Textos curtos para começar ou encerrar o dia com uma mensagem de fé, esperança e direção espiritual.",
    },
    {
      title: "Orações guiadas",
      text: "Orações passo a passo para momentos de gratidão, pedido de sabedoria, paz interior e cuidado com a família.",
    },
    {
      title: "Reflexões bíblicas",
      text: "Comentários acessíveis sobre passagens bíblicas, com perguntas para aplicar o ensinamento na vida prática.",
    },
    {
      title: "Gratidão e propósito",
      text: "Exercícios práticos para registrar bênçãos, organizar intenções e cultivar um senso de propósito com serenidade.",
    },
  ],
  deliveryTitle: "Como funciona a entrega digital",
  deliveryLead:
    "O acesso é 100% digital. Depois da confirmação do pagamento, o material é enviado imediatamente para o e-mail informado na compra.",
  deliverySteps: [
    {
      title: "Escolha o plano",
      text: "Selecione a opção do guia digital que fizer sentido para você. Os valores são apresentados em reais (R$).",
    },
    {
      title: "Confirme o pagamento",
      text: "O checkout é processado em ambiente seguro. Não há envio físico, frete ou material impresso.",
    },
    {
      title: "Receba por e-mail",
      text: "Assim que a compra for confirmada, você recebe o acesso digital no e-mail cadastrado.",
    },
  ],
  plansTitle: "Planos do guia digital",
  plansLead:
    "Cada plano libera o acesso ao material digital Tempo de Prosperar. Escolha o valor que deseja investir no seu acompanhamento diário de fé.",
  planCta: (priceLabel: string) => `Acessar o plano de ${priceLabel}`,
  guaranteeTitle: "Garantia de satisfação de 7 dias",
  guaranteeText:
    "Se o conteúdo não fizer sentido para você, é possível solicitar o reembolso em até 7 dias após a compra, pelo canal de suporte. Consulte a Política de Reembolso para ver as condições.",
  guaranteeLink: "Ler a Política de Reembolso",
  faqTitle: "Perguntas frequentes",
  faqs: [
    {
      q: "O que é o Tempo de Prosperar?",
      a: "É um guia digital de fé, reflexão e devocional diário. O material reúne leituras, orações guiadas, reflexões bíblicas e exercícios de gratidão e propósito.",
    },
    {
      q: "O conteúdo promete resultados financeiros?",
      a: "Não. O guia tem caráter educacional e inspiracional. Ele não promete ganhos, prêmios, milagres financeiros nem qualquer resultado material garantido.",
    },
    {
      q: "Como eu recebo o material?",
      a: "A entrega é 100% digital. Após a confirmação do pagamento, o acesso é enviado imediatamente para o e-mail informado na compra.",
    },
    {
      q: "Preciso baixar algum aplicativo?",
      a: "Não. O acesso é feito pelos arquivos e links enviados por e-mail, em celular ou computador com conexão à internet.",
    },
    {
      q: "Existe garantia?",
      a: "Sim. Há garantia de satisfação de 7 dias. Se o conteúdo não atender às suas expectativas, solicite o reembolso pelo e-mail de suporte dentro desse prazo.",
    },
    {
      q: "Como falo com o suporte?",
      a: "Escreva para support.fakko.solutions@gmail.com com o nome completo e o e-mail usado na compra. O prazo de resposta é de até 2 dias úteis.",
    },
  ],
  disclaimerTitle: "Aviso educacional e inspiracional",
  disclaimerText:
    "Tempo de Prosperar oferece conteúdo educacional e inspiracional de fé e reflexão. Os resultados de qualquer prática espiritual variam de pessoa para pessoa. Este material não substitui aconselhamento financeiro, médico, psicológico ou profissional, e não garante prosperidade material, prêmios ou mudanças patrimoniais.",
  supportTitle: "Suporte",
  supportText:
    "Dúvidas sobre acesso, entrega por e-mail ou garantia de 7 dias? Nossa equipe responde em até 2 dias úteis.",
  supportEmailLabel: "E-mail de suporte",
  footerNote: "Produto digital entregue por e-mail após a confirmação da compra.",
  terms: "Termos de Uso",
  privacy: "Política de Privacidade",
  refund: "Política de Reembolso",
  support: "Suporte",
} as const;
