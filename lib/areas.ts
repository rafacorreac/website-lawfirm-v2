export interface Area {
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  iconName: string;
  coverImage: string;
  heroImage: string;
  commonSituations: string[];
  firmApproach: string;
  cta: string;
}

export const AREAS: Area[] = [
  {
    slug: "direito-trabalhista",
    name: "Direito Trabalhista",
    shortDescription:
      "Representação de empregados e empregadores em disputas trabalhistas, rescisões e negociações coletivas.",
    longDescription:
      "O Direito do Trabalho regula as relações entre empregados e empregadores, assegurando o cumprimento dos direitos fundamentais dos trabalhadores e a observância das obrigações legais pelas empresas. Nossa equipe atua tanto na esfera consultiva — orientando empresas na adequação de suas práticas às normas vigentes — quanto no contencioso trabalhista, com representação plena perante a Justiça do Trabalho em todas as suas instâncias.",
    iconName: "Briefcase",
    coverImage:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80",
    commonSituations: [
      "Rescisão indireta e demissão sem justa causa",
      "Assédio moral e sexual no ambiente de trabalho",
      "Horas extras e adicional noturno não pagos",
      "Equiparação salarial e desvio de função",
      "Acidente de trabalho e doença ocupacional",
      "Negociação e homologação de acordos trabalhistas",
      "Ações de empregadores em reclamações trabalhistas",
    ],
    firmApproach:
      "Adotamos uma abordagem estratégica que combina assessoria preventiva com atuação contenciosa eficaz. Antes de qualquer litígio, analisamos as possibilidades de composição amigável, preservando tempo e recursos do cliente. Quando necessário, representamos com dedicação integral nas audiências e recursos perante o Tribunal Regional do Trabalho.",
    cta: "Agende uma consulta sobre sua situação trabalhista",
  },
  {
    slug: "direito-civil",
    name: "Direito Civil",
    shortDescription:
      "Contratos, responsabilidade civil, cobranças e defesa de interesses em todas as esferas do direito privado.",
    longDescription:
      "O Direito Civil abrange a maior parte das relações jurídicas entre particulares: contratos, obrigações, responsabilidade por danos, direitos reais e relações de vizinhança. Nossa atuação contempla desde a elaboração e revisão de contratos complexos até a condução de ações de indenização, cobranças e execuções, sempre com foco na melhor estratégia para o caso concreto.",
    iconName: "Scale",
    coverImage:
      "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1589994965851-a8f479c573a9?auto=format&fit=crop&w=1600&q=80",
    commonSituations: [
      "Revisão e rescisão contratual",
      "Ações de indenização por danos materiais e morais",
      "Cobrança de dívidas e execução de títulos",
      "Vícios do produto e defeito na prestação de serviços",
      "Conflitos de vizinhança e direitos reais",
      "Usucapião e regularização de imóveis",
      "Ações possessórias (reintegração e manutenção de posse)",
    ],
    firmApproach:
      "Cada caso civil é analisado individualmente, com mapeamento detalhado dos riscos e das alternativas disponíveis. Priorizamos soluções negociadas quando viáveis, reduzindo custos e tempo de resolução. Para os litígios que exigem intervenção judicial, contamos com equipe especializada e acompanhamento contínuo do processo.",
    cta: "Consulte nossos advogados sobre seu caso",
  },
  {
    slug: "direito-de-familia",
    name: "Direito de Família",
    shortDescription:
      "Divórcio, guarda, alimentos, inventário e partilha com sensibilidade e eficiência.",
    longDescription:
      "O Direito de Família exige, além do conhecimento técnico, elevada sensibilidade humana. Atuamos em questões como divórcio consensual e litigioso, regulamentação de guarda e visitas, fixação e revisão de alimentos, reconhecimento de paternidade, adoção e inventário. Nossa equipe conduz cada caso com discrição, respeito e comprometimento com o melhor interesse das famílias envolvidas.",
    iconName: "Heart",
    coverImage:
      "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&w=1600&q=80",
    commonSituations: [
      "Divórcio consensual e litigioso",
      "Guarda compartilhada e regulamentação de visitas",
      "Fixação, revisão e exoneração de alimentos",
      "Reconhecimento e negatória de paternidade",
      "Inventário judicial e extrajudicial",
      "Partilha de bens e meação",
      "União estável: reconhecimento e dissolução",
    ],
    firmApproach:
      "Buscamos sempre a solução menos traumática para todas as partes, especialmente quando há crianças envolvidas. Privilegiamos acordos homologados judicialmente, que garantem segurança jurídica sem os desgastes de um processo litigioso prolongado. Quando o litígio é inevitável, defendemos os interesses do cliente com firmeza e competência.",
    cta: "Fale com um advogado especializado em família",
  },
  {
    slug: "direito-empresarial",
    name: "Direito Empresarial",
    shortDescription:
      "Constituição de empresas, contratos societários, fusões, aquisições e assessoria jurídica empresarial contínua.",
    longDescription:
      "O ambiente empresarial exige suporte jurídico ágil e preventivo. Assessoramos empresários e sociedades em todas as fases do ciclo de negócios: desde a escolha da estrutura societária ideal, passando pela elaboração de contratos comerciais, até operações de fusão, aquisição e reestruturação. Também atuamos na resolução de conflitos entre sócios e na recuperação de créditos empresariais.",
    iconName: "Building2",
    coverImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
    commonSituations: [
      "Constituição e alteração de sociedades (LTDA, S/A, EIRELI)",
      "Elaboração e revisão de contratos comerciais",
      "Fusões, aquisições e due diligence",
      "Acordos de sócios e pactos parassociais",
      "Resolução de conflitos societários",
      "Recuperação judicial e extrajudicial",
      "Contratos de distribuição, franquia e licenciamento",
    ],
    firmApproach:
      "Nossa assessoria empresarial vai além da resolução de problemas: trabalhamos de forma preventiva, identificando riscos antes que se tornem litígios. Oferecemos suporte jurídico contínuo para que as decisões de negócio sejam tomadas com plena consciência das implicações legais e com a proteção jurídica adequada.",
    cta: "Proteja sua empresa com assessoria jurídica especializada",
  },
  {
    slug: "direito-tributario",
    name: "Direito Tributário",
    shortDescription:
      "Planejamento tributário, defesa em autuações fiscais e recuperação de créditos tributários.",
    longDescription:
      "A complexidade do sistema tributário brasileiro exige orientação especializada para empresas e pessoas físicas. Atuamos no planejamento tributário lícito, na impugnação de autos de infração, no contencioso administrativo e judicial perante os órgãos fazendários, além da identificação e recuperação de créditos tributários pagos indevidamente.",
    iconName: "FileText",
    coverImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
    commonSituations: [
      "Planejamento tributário para pessoas físicas e jurídicas",
      "Defesa em autos de infração e notificações fiscais",
      "Impugnações administrativas junto ao CARF e SEFAZ",
      "Ações anulatórias e mandados de segurança tributários",
      "Recuperação de créditos tributários (PIS/COFINS, ICMS, IRPJ)",
      "Parcelamentos e negociações com a Fazenda Pública",
      "Consultoria em operações com impacto tributário relevante",
    ],
    firmApproach:
      "Combinamos expertise técnica com visão estratégica de negócios. Antes de qualquer posicionamento, realizamos diagnóstico completo da situação fiscal do cliente, identificando oportunidades de economia tributária legítima e os melhores caminhos para a regularização de passivos. Atuamos tanto na esfera administrativa quanto judicial, buscando a solução mais favorável.",
    cta: "Agende uma análise da sua situação tributária",
  },
  {
    slug: "direito-imobiliario",
    name: "Direito Imobiliário",
    shortDescription:
      "Compra, venda, locação, regularização de imóveis e contratos imobiliários com segurança jurídica.",
    longDescription:
      "O Direito Imobiliário abrange todas as transações e conflitos relacionados a bens imóveis. Nossa equipe assiste clientes em compras e vendas, elaboração e revisão de contratos de locação, regularização de imóveis junto aos cartórios e prefeituras, além de disputas como despejo, revisional de aluguel e ações de rescisão contratual.",
    iconName: "Home",
    coverImage:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1600&q=80",
    commonSituations: [
      "Elaboração e revisão de contratos de compra e venda",
      "Due diligence imobiliária antes da aquisição",
      "Locação residencial e comercial",
      "Ação de despejo e cobrança de aluguéis",
      "Revisional de aluguel",
      "Regularização de imóveis e registro em cartório",
      "Condomínios: elaboração de convenções e regimentos",
    ],
    firmApproach:
      "Realizamos análise completa da documentação do imóvel antes de qualquer transação, garantindo que o cliente não assuma riscos ocultos. Para locações, elaboramos contratos claros que protegem locador e locatário. Em disputas imobiliárias, buscamos soluções ágeis, sabendo que o tempo muitas vezes representa custo financeiro direto para o cliente.",
    cta: "Proteja seu patrimônio imobiliário com orientação especializada",
  },
];

export function getAreaBySlug(slug: string): Area | undefined {
  return AREAS.find((a) => a.slug === slug);
}
