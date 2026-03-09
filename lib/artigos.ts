export interface Artigo {
  slug: string;
  title: string;
  category: string;
  categorySlug: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  excerpt: string;
  coverImage: string;
  body: ArtigoSection[];
}

export type ArtigoSection =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string };

export const ARTIGOS: Artigo[] = [
  {
    slug: "demissao-por-justa-causa",
    title: "Demissão por justa causa: o que o empregado pode fazer?",
    category: "Direito Trabalhista",
    categorySlug: "direito-trabalhista",
    author: "Dr. Carlos Eduardo Ferreira",
    authorRole: "Sócio-Fundador · OAB/SP 187.432",
    date: "12 fev. 2026",
    readTime: "7 min de leitura",
    excerpt:
      "Entenda os fundamentos legais da demissão por justa causa, os direitos que persistem mesmo nessa modalidade e as hipóteses em que o empregado pode questionar a validade da rescisão.",
    coverImage:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1600&q=80",
    body: [
      {
        type: "paragraph",
        text: "A demissão por justa causa é a forma mais grave de rescisão do contrato de trabalho e representa, na prática, uma penalidade aplicada pelo empregador ao trabalhador que cometeu falta grave. Prevista no artigo 482 da Consolidação das Leis do Trabalho (CLT), ela priva o empregado de boa parte das verbas rescisórias a que teria direito em uma dispensa sem justa causa.",
      },
      {
        type: "heading",
        text: "Quais são as causas previstas na CLT?",
      },
      {
        type: "paragraph",
        text: "A lei trabalhista lista taxativamente os motivos que autorizam o empregador a rescindir o contrato por justa causa. Entre os mais comuns na prática estão: ato de improbidade (desonestidade no trabalho), incontinência de conduta, negociação habitual em detrimento do empregador, condenação criminal transitada em julgado, desídia (negligência reiterada), embriaguez habitual, ato de indisciplina ou insubordinação, abandono de emprego e ofensas físicas ou verbais no ambiente de trabalho.",
      },
      {
        type: "list",
        items: [
          "Improbidade e desonestidade comprovada",
          "Abandono de emprego (ausência injustificada por mais de 30 dias corridos)",
          "Ato de indisciplina ou insubordinação",
          "Desídia no desempenho das funções",
          "Embriaguez habitual ou em serviço",
          "Violação de segredo da empresa",
          "Conduta imoral ou ofensa à honra do empregador",
        ],
      },
      {
        type: "heading",
        text: "Quais direitos o empregado mantém mesmo com justa causa?",
      },
      {
        type: "paragraph",
        text: "Mesmo quando demitido por justa causa, o trabalhador mantém o direito ao levantamento do saldo de salário referente aos dias trabalhados no mês da rescisão, ao pagamento das férias vencidas (aquelas já completadas mas não gozadas) com acréscimo de um terço, e à entrega dos documentos necessários para dar baixa na carteira de trabalho. O empregado perde, contudo, o aviso prévio indenizado, o 13º proporcional, as férias proporcionais, a multa de 40% sobre o FGTS e o direito ao saque do fundo de garantia.",
      },
      {
        type: "heading",
        text: "Quando a justa causa pode ser questionada na Justiça?",
      },
      {
        type: "paragraph",
        text: "Nem toda demissão rotulada pelo empregador como justa causa é, de fato, juridicamente válida. A justa causa precisa ser: contemporânea (aplicada logo após o conhecimento do fato), proporcional à gravidade da falta, e devidamente comprovada — o ônus da prova é sempre do empregador. Na prática, muitos empregadores aplicam a justa causa de forma irregular, sem documentação suficiente, por fatos que não se enquadram no rol taxativo da CLT, ou como represália a reclamações trabalhistas anteriores, o que caracteriza dispensa discriminatória.",
      },
      {
        type: "callout",
        text: "O prazo para contestar uma demissão por justa causa perante a Justiça do Trabalho é de 2 anos após a extinção do contrato. Não espere: documentos e testemunhos ficam mais difíceis de reunir com o passar do tempo.",
      },
      {
        type: "paragraph",
        text: "Se você foi demitido por justa causa e tem dúvidas sobre a validade da rescisão, o caminho é consultar um advogado trabalhista para análise do caso concreto. Uma avaliação criteriosa dos fatos, dos documentos e das testemunhas disponíveis pode revelar que a dispensa foi irregular — o que, comprovado em juízo, converte a rescisão em dispensa sem justa causa, com direito a todas as verbas correspondentes.",
      },
    ],
  },

  {
    slug: "guarda-compartilhada",
    title: "Guarda compartilhada: mitos e realidades",
    category: "Direito de Família",
    categorySlug: "direito-de-familia",
    author: "Dra. Mariana Costa Ribeiro",
    authorRole: "Sócia · OAB/SP 312.891",
    date: "28 jan. 2026",
    readTime: "6 min de leitura",
    excerpt:
      "A guarda compartilhada é hoje a regra no direito brasileiro. Neste artigo, esclarecemos como ela funciona na prática, quando pode ser afastada e o que os pais precisam saber.",
    coverImage:
      "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&w=1600&q=80",
    body: [
      {
        type: "paragraph",
        text: "Desde a reforma legislativa de 2014 e, mais ainda, com a Lei nº 13.058/2014, a guarda compartilhada tornou-se a regra padrão no Brasil para os casos em que ambos os pais são aptos ao exercício do poder familiar. Isso significa que, na ausência de um acordo diverso e de circunstâncias excepcionais, o juiz deve determinar a guarda compartilhada, independentemente de os pais manterem ou não uma convivência harmoniosa.",
      },
      {
        type: "heading",
        text: "O que a guarda compartilhada significa na prática?",
      },
      {
        type: "paragraph",
        text: "Muitas pessoas confundem guarda compartilhada com residência alternada. São conceitos distintos: a guarda compartilhada diz respeito ao exercício conjunto do poder familiar — ou seja, ambos os pais participam das decisões relevantes sobre a vida do filho, como escola, saúde e atividades extracurriculares. A residência da criança, por outro lado, pode ser fixada na casa de um dos pais (residência principal), com ampla convivência com o outro, ou dividida de forma alternada, conforme a realidade de cada família.",
      },
      {
        type: "heading",
        text: "Principais mitos sobre o tema",
      },
      {
        type: "list",
        items: [
          "\"Guarda compartilhada elimina a pensão alimentícia\" — Falso. Os alimentos são calculados com base nas necessidades do filho e na capacidade contributiva de cada pai, independentemente do modelo de guarda.",
          "\"Só é possível com acordo entre os pais\" — Falso. O juiz pode impor a guarda compartilhada mesmo sem consenso, se entender que é o melhor para a criança.",
          "\"Guarda compartilhada significa semanas alternadas\" — Não necessariamente. A divisão de tempo é flexível e deve atender a rotina e as necessidades do filho.",
          "\"Quem tem a guarda principal decide tudo\" — Falso. Decisões relevantes devem ser tomadas em conjunto por ambos os guardiões.",
        ],
      },
      {
        type: "heading",
        text: "Quando a guarda unilateral ainda é cabível?",
      },
      {
        type: "paragraph",
        text: "A guarda unilateral — em que um dos pais detém a guarda, cabendo ao outro direito de visitas — pode ser determinada quando um dos genitores declarar que não deseja a guarda, ou quando o juiz verificar que um deles não está apto ao seu exercício. Entre as situações que podem justificar a guarda unilateral estão: histórico comprovado de violência doméstica ou abuso, uso abusivo de álcool ou drogas, abandono afetivo grave, ou ausência prolongada e sem justificativa da vida do filho.",
      },
      {
        type: "callout",
        text: "O critério fundamental em qualquer decisão sobre guarda é o melhor interesse da criança, não a conveniência dos pais. A análise deve ser feita caso a caso, preferencialmente com o auxílio de profissionais multidisciplinares.",
      },
      {
        type: "paragraph",
        text: "Situações de guarda envolvem alto grau de conflito emocional, o que muitas vezes dificulta acordos entre os pais. A mediação familiar — conduzida por profissional especializado — tem se mostrado uma alternativa eficaz para chegar a consensos que atendam ao interesse dos filhos sem os desgastes de um litígio prolongado. Quando a via judicial é inevitável, o acompanhamento de advogado especializado em direito de família é indispensável.",
      },
    ],
  },

  {
    slug: "recuperacao-creditos-icms",
    title: "Como recuperar créditos de ICMS pagos indevidamente",
    category: "Direito Tributário",
    categorySlug: "direito-tributario",
    author: "Dr. Rafael Augusto Mendes",
    authorRole: "Advogado Associado · OAB/SP 445.203",
    date: "15 jan. 2026",
    readTime: "8 min de leitura",
    excerpt:
      "Muitas empresas desconhecem que têm direito à recuperação de créditos tributários pagos a maior. Veja os principais casos e como iniciar o processo administrativo ou judicial.",
    coverImage:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1600&q=80",
    body: [
      {
        type: "paragraph",
        text: "O Imposto sobre Circulação de Mercadorias e Serviços (ICMS) é um dos tributos mais complexos do sistema tributário brasileiro. Sua regulamentação envolve legislação federal (Lei Complementar nº 87/96, a chamada Lei Kandir) e leis estaduais específicas, o que cria um ambiente propício a interpretações divergentes e, consequentemente, a pagamentos indevidos ou a maior por parte das empresas.",
      },
      {
        type: "heading",
        text: "Situações mais comuns de crédito a recuperar",
      },
      {
        type: "paragraph",
        text: "Ao longo dos anos, diversas decisões do Supremo Tribunal Federal e do Superior Tribunal de Justiça consolidaram entendimentos favoráveis aos contribuintes que resultam em direito à restituição ou compensação de valores. Entre as hipóteses mais relevantes estão a exclusão do ICMS da base de cálculo do PIS e da COFINS (tema 69 do STF), os créditos sobre energia elétrica consumida no processo produtivo, e os créditos sobre aquisição de ativo imobilizado.",
      },
      {
        type: "list",
        items: [
          "ICMS destacado indevidamente em notas fiscais de entradas",
          "Créditos sobre energia elétrica no processo produtivo ou prestação de serviços",
          "Créditos sobre material de embalagem e material de uso e consumo",
          "ICMS recolhido em substituição tributária (ST) em operações que não se concretizaram",
          "Diferencial de alíquota (DIFAL) cobrado em desacordo com decisões do STF",
          "Pagamentos efetuados com alíquotas incorretas por erro de classificação fiscal",
        ],
      },
      {
        type: "heading",
        text: "Via administrativa ou judicial?",
      },
      {
        type: "paragraph",
        text: "A recuperação de créditos de ICMS pode ser feita pelas vias administrativa ou judicial. Na via administrativa, o contribuinte apresenta pedido de restituição diretamente ao Fisco estadual ou declara os créditos para compensação com débitos futuros do mesmo imposto. O processo é mais simples e sem custas, mas costuma ser moroso e o Fisco estadual frequentemente nega créditos que o Judiciário reconheceria. Na via judicial — por meio de ação anulatória, mandado de segurança ou ação de repetição de indébito —, o contribuinte submete a questão ao Poder Judiciário, com maior segurança jurídica mas também com custos processuais.",
      },
      {
        type: "heading",
        text: "Atenção ao prazo prescricional",
      },
      {
        type: "paragraph",
        text: "O prazo para pleitear a restituição de tributos pagos indevidamente é de 5 anos, contados da data do pagamento indevido (para tributos lançados por homologação, como o ICMS, o prazo corre a partir da data do recolhimento). Isso significa que, se a empresa deixar para agir depois desse prazo, perderá o direito à recuperação dos valores anteriores. Por isso, é fundamental que a análise do potencial de recuperação seja feita com urgência.",
      },
      {
        type: "callout",
        text: "Antes de iniciar qualquer procedimento de recuperação de crédito, é essencial realizar um levantamento completo dos pagamentos efetuados nos últimos 5 anos para identificar o real potencial de recuperação. Valores de centenas de milhares de reais são frequentemente descobertos nesse diagnóstico.",
      },
      {
        type: "paragraph",
        text: "A recuperação de créditos tributários é uma área altamente técnica que exige profundo conhecimento da legislação estadual aplicável, das teses jurídicas reconhecidas pelos tribunais superiores e dos procedimentos administrativos específicos de cada estado. Contar com assessoria jurídica tributária especializada não é apenas recomendável — em muitos casos, é decisivo para o sucesso da operação.",
      },
    ],
  },
];

export function getArtigoBySlug(slug: string): Artigo | undefined {
  return ARTIGOS.find((a) => a.slug === slug);
}
