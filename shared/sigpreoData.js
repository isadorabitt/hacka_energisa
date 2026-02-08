/**
 * SIGPREO – Dados numéricos padronizados do sistema
 * Fonte única para variáveis, estados, totais e métricas
 * Energisa – 12 estados
 */

/** Variação IMRE por estado (Energisa) – % ano 2024→2025 */
export const VARIACAO_POR_ESTADO = {
  AC: -18, AL: 12, AM: 3, AP: -8, BA: -5, CE: 7, DF: -2, ES: -15, GO: -10, MA: 22,
  MG: -12, MS: -31, MT: -33, PA: -8, PB: -14, PE: 5, PI: -6, PR: -20, RJ: -9, RN: 8,
  RO: 15, RR: -33, RS: -43, SC: -25, SE: 33, SP: -11, TO: -55,
};

/** Percentual de variação geral vs período anterior */
export const VARIACAO_PERCENTUAL = -12.6;

/** Total de ocorrências (soma das zonas) – coerente com mockZones */
export const TOTAL_OCORRENCIAS = 391;

/** Mapa IMRE agregado Brasil */
export const MAPA_IMRE = {
  ano2024: 5842,
  ano2025: 5106,
  variacao: -12.6,
};

/** Ocorrências por tipo (%) – soma 100 */
export const OCORRENCIAS_POR_TIPO = [
  { label: 'Falta de energia', value: 45, color: '#1E3A8A' },
  { label: 'Manutenção', value: 28, color: '#2563EB' },
  { label: 'Segurança', value: 18, color: '#16A34A' },
  { label: 'Outros', value: 9, color: '#64748B' },
];

/** Evolução IMRE últimos 6 meses (índice 0–64) */
export const EVOLUCAO_IMRE = [
  { month: 'Jan', value: 72 },
  { month: 'Fev', value: 68 },
  { month: 'Mar', value: 74 },
  { month: 'Abr', value: 69 },
  { month: 'Mai', value: 62 },
  { month: 'Jun', value: 58 },
];

/** Evolução mensal de ocorrências (módulo Riscos) */
export const EVOLUCAO_MENSAL = [
  { mes: 'Jan', valor: 148 },
  { mes: 'Fev', valor: 132 },
  { mes: 'Mar', valor: 141 },
  { mes: 'Abr', valor: 125 },
  { mes: 'Mai', valor: 118 },
  { mes: 'Jun', valor: 112 },
  { mes: 'Jul', valor: 106 },
  { mes: 'Ago', valor: 98 },
  { mes: 'Set', valor: 94 },
  { mes: 'Out', valor: 89 },
  { mes: 'Nov', valor: 85 },
  { mes: 'Dez', valor: 101 },
];

/** Ranking municípios (top 8 por IMRE) */
export const RANKING_MUNICIPIOS = [
  { nome: 'Rio de Janeiro (RJ)', imre: 9.1, risco: 'critico' },
  { nome: 'Curitiba (PR)', imre: 8.4, risco: 'critico' },
  { nome: 'Belém (PA)', imre: 8.2, risco: 'critico' },
  { nome: 'Campina Grande (PB)', imre: 7.8, risco: 'critico' },
  { nome: 'Ribeirão Preto (SP)', imre: 7.1, risco: 'critico' },
  { nome: 'João Pessoa (PB)', imre: 6.9, risco: 'medio' },
  { nome: 'Cuiabá (MT)', imre: 6.5, risco: 'medio' },
  { nome: 'Uberlândia (MG)', imre: 6.2, risco: 'medio' },
];

/** Zonas críticas */
export const ZONAS_CRITICAS = [
  { nome: 'Subestação Rio de Janeiro', nivel: 'critico' },
  { nome: 'Subestação Curitiba', nivel: 'critico' },
  { nome: 'Subestação Belém', nivel: 'critico' },
  { nome: 'Subestação João Pessoa', nivel: 'critico' },
  { nome: 'Rede Ribeirão Preto', nivel: 'critico' },
  { nome: 'Subestação Cuiabá Norte', nivel: 'critico' },
];

/** Distribuição por classificação IMRE – setores de distribuição na área Energisa (12 estados)
 * Base: 224 setores cadastrados, classificados por faixa IMRE (ref. jan–dez 2025) */
export const DISTRIBUICAO_CLASSIFICACAO = [
  { label: 'Baixo', value: 82, pct: 38, color: '#16A34A', bg: 'bg-[#16A34A]/10', border: 'border-[#16A34A]/30', desc: 'IMRE 0–4' },
  { label: 'Moderado', value: 64, pct: 29, color: '#F59E0B', bg: 'bg-[#F59E0B]/10', border: 'border-[#F59E0B]/30', desc: 'IMRE 5–9' },
  { label: 'Alto', value: 41, pct: 19, color: '#EA580C', bg: 'bg-[#EA580C]/10', border: 'border-[#EA580C]/30', desc: 'IMRE 10–16' },
  { label: 'Crítico', value: 37, pct: 14, color: '#DC2626', bg: 'bg-[#DC2626]/10', border: 'border-[#DC2626]/30', desc: 'IMRE 17–64' },
];

/** Top zonas de risco (módulo Riscos) */
export const TOP_ZONAS = [
  { nome: 'Zona Industrial', indice: 18, classificacao: 'Crítico', descricao: 'Área com alto índice de obras irregulares e ocupação próxima à rede. Concentração de indústrias e construções sem adequação às normas.' },
  { nome: 'Nova Esperança', indice: 16, classificacao: 'Alto', descricao: 'Bairro em expansão com registros de poda irregular e instalações improvisadas. Necessita reforço de monitoramento.' },
  { nome: 'Alto do Sol', indice: 15, classificacao: 'Alto', descricao: 'Região residencial com histórico de construções próximas à rede. Andaimes e lajes em uso inadequado identificados.' },
  { nome: 'Jardim Norte', indice: 14, classificacao: 'Alto', descricao: 'Zona com ocorrências de obras sem comunicação prévia. Área de risco para interferência na rede.' },
  { nome: 'Vila Horizonte', indice: 13, classificacao: 'Moderado-Alto', descricao: 'Bairro com instalações improvisadas e poda irregular. Risco moderado com tendência de aumento.' },
];

/** Vetores de risco (%) – soma 100 */
export const VETORES_RISCO = [
  { label: 'Obras sem comunicação prévia', pct: 28, color: '#DC2626' },
  { label: 'Poda irregular', pct: 21, color: '#EA580C' },
  { label: 'Construção irregular próxima à rede', pct: 18, color: '#F59E0B' },
  { label: 'Uso inadequado de andaimes/lajes', pct: 15, color: '#F59E0B' },
  { label: 'Instalações improvisadas', pct: 11, color: '#64748B' },
  { label: 'Outros', pct: 7, color: '#94A3B8' },
];

/** Eficiência operacional */
export const EFFICIENCY = {
  predictedReduction: 34,
  maintenanceCoverage: 87,
  responseTime: 2.3,
};

/** Alertas recentes (fallback) */
export const ALERTAS_RECENTES = [
  { texto: 'Alerta IMRE em Rio de Janeiro (RJ)', hora: '14:32' },
  { texto: 'Chamado preventivo Subestação Belém (PA)', hora: '13:15' },
  { texto: 'Manutenção agendada Campina Grande (PB)', hora: '11:45' },
  { texto: 'Monitoramento Uberlândia (MG)', hora: '10:22' },
  { texto: 'Vistoria Ribeirão Preto (SP)', hora: '09:18' },
  { texto: 'Inspeção programada Subestação Curitiba (PR)', hora: '08:45' },
  { texto: 'Relatório de anomalia Rede Campina Grande (PB)', hora: '08:12' },
  { texto: 'Revisão trimestral Belém (PA)', hora: '07:30' },
];

/** Quantidade de estados Energisa */
export const QTD_ESTADOS = 12;

/** Dados do mapa Brasil – ano 2025 (valor exato) */
export const MAPA_IMRE_ANO_2025 = 5106;

/** Análise diária – métricas nas últimas 24h */
export const ANALISE_DIARIA = {
  ocorrencias24h: 12,
  variacao24h: -8, // % vs dia anterior
  alertasCriticos: 2,
  zonasComIntervencao: 5,
  chamadosPreventivosExecutados: 8,
  tempoMedioResposta: 1.8, // horas
};

/** Análise preditiva – próximos 5 dias (modelo IMRE) */
export const ANALISE_PREDITIVA = [
  { dia: 'Hoje', diaLabel: 'D+0', previsao: 11, risco: 'medio', zonas: 3 },
  { dia: 'Amanhã', diaLabel: 'D+1', previsao: 14, risco: 'medio', zonas: 4 },
  { dia: 'D+2', diaLabel: 'D+2', previsao: 18, risco: 'alto', zonas: 5 },
  { dia: 'D+3', diaLabel: 'D+3', previsao: 15, risco: 'medio', zonas: 4 },
  { dia: 'D+4', diaLabel: 'D+4', previsao: 12, risco: 'medio', zonas: 3 },
  { dia: 'D+5', diaLabel: 'D+5', previsao: 10, risco: 'baixo', zonas: 2 },
];
