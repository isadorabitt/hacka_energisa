/**
 * Referências normativas e legislativas vigentes para o SIGPREO
 * Alinhamento com normas técnicas e legislação aplicável à distribuição de energia elétrica
 */

export const NORMAS_REFERENCIA = {
  /** Regulação ANEEL - Distribuição de energia */
  ANEEL: {
    RES_1000_2021: 'Resolução Normativa ANEEL nº 1.000/2021 – Regras de Prestação do Serviço Público de Distribuição de Energia Elétrica',
    RES_956_2021: 'Resolução Normativa ANEEL nº 956/2021 – PROCEDIMENTOS DE DISTRIBUIÇÃO DE ENERGIA ELÉTRICA (Prodist)',
    descricao: 'A ANEEL regulamenta as concessionárias de energia elétrica. A Resolução 1.000/2021 estabelece direitos e deveres de consumidores e distribuidoras. O Prodist normatiza atividades técnicas de distribuição.',
  },

  /** Normas técnicas ABNT */
  ABNT: {
    NBR_15688: 'NBR 15688:2012 – Redes de distribuição aérea de energia elétrica com condutores nus (afastamentos mínimos de segurança)',
    NBR_15214: 'NBR 15214:2005 – Compartilhamento de postes (energia e telecomunicações)',
    descricao: 'As normas ABNT estabelecem requisitos técnicos para redes de distribuição, incluindo distâncias mínimas entre condutores, solo e edificações.',
  },

  /** Normas Regulamentadoras MTE/MTP */
  NR: {
    NR_10: 'NR-10 – Segurança em instalações e serviços em eletricidade (MTE)',
    NR_35: 'NR-35 – Trabalho em altura (Portaria MTP 4.218/2022)',
    descricao: 'NR-10 exige EPI, capacitação e procedimentos para trabalhadores em contato com eletricidade. NR-35 aplica-se a trabalho em altura (acima de 2 m). Ambas se aplicam quando há eletricidade e altura simultaneamente.',
  },

  /** Marco legal */
  MARCO_LEGAL: {
    LEI_8987: 'Lei nº 8.987/1995 – Lei de Concessões e Permissões',
    LEI_9427: 'Lei nº 9.427/1996 – Institui a ANEEL',
    CDC: 'Lei nº 8.078/1990 – Código de Defesa do Consumidor',
    descricao: 'As concessões de energia são regidas pela Lei 8.987/1995 e Lei 9.427/1996. O fornecimento deve observar o CDC.',
  },
};

/** Distâncias de referência (orientativas – valores exatos conforme NBR 15688 e padrão da concessionária) */
export const DISTANCIAS_REFERENCIA = {
  /** Atividades comuns – orientação geral */
  atividadesComuns: 3,
  /** Trabalhos em altura/obras – NR-10 e NR-35 aplicáveis */
  obrasPodaManutencao: 5,
  /** Fio caído – nunca se aproximar */
  fioCaido: 10,
};

/** Orientações de segurança alinhadas às normas */
export const ORIENTACOES_SEGURANCA = {
  pipas: 'Nunca use cerol ou linha metálica (proibidos em diversos estados). Solte pipas apenas em locais abertos e distantes da rede. Pipas presas na rede: nunca tente retirar – avise a concessionária.',
  epi: 'EPI é obrigatório conforme NR-10 em trabalhos próximos à rede. NR-35 exige capacitação e autorização para trabalho em altura. Ambas se aplicam quando há eletricidade e altura.',
};

/**
 * ESG (Environmental, Social, Governance) – alinhamento do SIGPREO
 * Referência: Política ESG/ANEEL (Portaria nº 6.912/2024), Agenda 2030 (ODS)
 */
export const ESG_REFERENCIA = {
  ambiental: {
    titulo: 'Ambiental (E)',
    itens: [
      'Redução de acionamentos emergenciais – uso mais eficiente de recursos',
      'Prevenção de incêndios por vegetação em contato com a rede',
      'Manutenção preditiva evita desligamentos e desperdícios',
    ],
    ods: ['ODS 7 – Energia limpa e acessível', 'ODS 13 – Ação contra mudança climática'],
  },
  social: {
    titulo: 'Social (S)',
    itens: [
      'Proteção de vidas – prioridade na prevenção de acidentes com rede elétrica',
      'Canal cidadão – denúncias e protocolos acessíveis à comunidade',
      'Educação – dicas de segurança e Protocolo Zona Segura',
      'Parcerias com municípios e órgãos públicos nos 12 estados',
    ],
    ods: ['ODS 3 – Saúde e bem-estar', 'ODS 11 – Cidades e comunidades sustentáveis'],
  },
  governanca: {
    titulo: 'Governança (G)',
    itens: [
      'Transparência – acompanhamento de protocolos e ordens de serviço',
      'Conformidade – alinhamento com ANEEL, Prodist, NR-10, NR-35, NBR',
      'Integridade – rastreabilidade e integração com órgãos de fiscalização',
    ],
    ods: ['ODS 16 – Paz, justiça e instituições eficazes'],
  },
};

/**
 * Acessibilidade digital – alinhamento com normas vigentes
 * Referência: WCAG 2.2, e-MAG, Lei nº 13.146/2015 (LBI)
 */
export const ACESSIBILIDADE_REFERENCIA = {
  marcoLegal: 'Lei nº 13.146/2015 – Lei Brasileira de Inclusão da Pessoa com Deficiência (Estatuto da Pessoa com Deficiência)',
  wcag: 'WCAG 2.2 (Web Content Accessibility Guidelines) – padrão internacional W3C',
  emag: 'e-MAG (Modelo de Acessibilidade em Governo Eletrônico) – Portaria nº 3/2007',
  itens: [
    'Navegação por teclado e leitores de tela',
    'Contraste de cores e tamanho de fonte adequados',
    'Texto alternativo em imagens e ícones significativos',
    'Foco visível e indicação de elementos interativos',
    'Estrutura semântica (cabeçalhos, landmarks)',
  ],
};
