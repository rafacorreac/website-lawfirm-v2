export interface Advogado {
  slug: string;
  name: string;
  oab: string;
  role: string;
  photo: string;
  areas: string[];
  education: string[];
  bio: string;
}

export const ADVOGADOS: Advogado[] = [
  {
    slug: "carlos-eduardo-ferreira",
    name: "Dr. Carlos Eduardo Ferreira",
    oab: "OAB/SP 187.432",
    role: "Sócio-Fundador",
    photo:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=400&q=80",
    areas: ["direito-trabalhista", "direito-empresarial"],
    education: [
      "Graduação em Direito — USP (Largo de São Francisco)",
      "Mestrado em Direito do Trabalho — USP",
      "Especialização em Direito Empresarial — FGV Law",
    ],
    bio: "Com mais de 25 anos de experiência, Dr. Carlos Eduardo fundou o escritório com a missão de oferecer advocacia de alto padrão com atenção personalizada. Atuou como advogado de grandes corporações antes de dedicar-se à advocacia independente, onde construiu reputação sólida em direito trabalhista e empresarial. É membro da Comissão de Direito do Trabalho da OAB/SP.",
  },
  {
    slug: "mariana-costa-ribeiro",
    name: "Dra. Mariana Costa Ribeiro",
    oab: "OAB/SP 312.891",
    role: "Sócia",
    photo:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80",
    areas: ["direito-de-familia", "direito-civil"],
    education: [
      "Graduação em Direito — PUC-SP",
      "Especialização em Direito de Família e Sucessões — IBDFAM",
      "Mediação e Conciliação — CNJ",
    ],
    bio: "Dra. Mariana é referência em direito de família na região, conhecida pela abordagem humanizada e pela habilidade em conduzir casos delicados com discrição e eficiência. Mediadora certificada pelo CNJ, prioriza soluções consensuais que preservam vínculos familiares e reduzem o impacto emocional dos processos. Integra o Instituto Brasileiro de Direito de Família (IBDFAM).",
  },
  {
    slug: "rafael-augusto-mendes",
    name: "Dr. Rafael Augusto Mendes",
    oab: "OAB/SP 445.203",
    role: "Advogado Associado",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    areas: ["direito-tributario", "direito-empresarial"],
    education: [
      "Graduação em Direito — Mackenzie",
      "LLM em Direito Tributário — IBET",
      "Especialização em Direito Societário — Mackenzie",
    ],
    bio: "Dr. Rafael integrou o escritório após passagem pela consultoria tributária de uma das maiores firmas de auditoria do país. Sua experiência com estruturação tributária de operações complexas e contencioso fiscal de alto valor agregado complementa a equipe do escritório. Especialista em planejamento tributário para grupos econômicos e recuperação de créditos federais.",
  },
  {
    slug: "beatriz-lopes-carvalho",
    name: "Dra. Beatriz Lopes Carvalho",
    oab: "OAB/SP 521.674",
    role: "Advogada Associada",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    areas: ["direito-imobiliario", "direito-civil"],
    education: [
      "Graduação em Direito — FGV Direito SP",
      "Especialização em Direito Imobiliário — SECOVI-SP",
      "Extensão em Contratos Internacionais — FGV",
    ],
    bio: "Dra. Beatriz atua com foco em direito imobiliário e contratos civis, assessorando tanto pessoas físicas em transações imobiliárias quanto construtoras e incorporadoras em seus empreendimentos. Formada pela FGV Direito SP, traz visão moderna e pragmática ao escritório, com especial expertise em regularização fundiária e contratos de incorporação imobiliária.",
  },
];
