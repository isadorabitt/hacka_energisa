import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  TrendingDown,
  AlertTriangle,
  Smartphone,
  MapPin,
  Target,
  Brain,
  Shield,
  FileText,
  Calendar,
  Sun,
  TrendingUp,
  Zap,
  ChevronRight,
  MapPinned,
} from 'lucide-react';
import {
  KpiExecutiveCard,
  PageHeaderBar,
  SectionContainer,
  LoadingSpinner,
  SkeletonLoading,
} from '../../design-system';
import { ChoroplethMap } from '../../components/ChoroplethMap';
import { formatInteger, formatPercent, formatPercentSigned, formatDecimal } from '../../utils/format';
import { motion } from 'framer-motion';
import {
  VARIACAO_POR_ESTADO,
  MAPA_IMRE,
  RANKING_MUNICIPIOS,
  ZONAS_CRITICAS,
  ALERTAS_RECENTES,
  OCORRENCIAS_POR_TIPO,
  EVOLUCAO_IMRE,
  ANALISE_DIARIA,
  ANALISE_PREDITIVA,
} from '../../../../shared/sigpreoData.js';

type Summary = {
  zones?: { total: number; critical: number; high: number; medium: number; low: number };
  incidents?: { total: number };
  chamadosPreventivos?: number;
  variacaoPercentual?: number;
  ranking?: { nome: string; imre: number; risco: string }[];
  zonasCriticas?: { nome: string; nivel: string }[];
  alertasRecentes?: { texto: string; hora: string }[];
  ocorrenciasPorTipo?: { label: string; value: number; color: string }[];
  evolucaoIMRE?: { month: string; value: number }[];
  mapaImre?: { ano2024: number; ano2025: number; variacao: number };
  efficiency?: { predictedReduction: number; maintenanceCoverage: number; responseTime: number };
};

type AnaliseLocal = {
  local: { id: number | null; nome: string; uf?: string | null; classificacao?: string | null };
  precisaReforco?: boolean;
  analiseDiaria: {
    ocorrencias24h: number;
    variacao24h: number;
    alertasCriticos: number;
    zonasComIntervencao: number;
    chamadosPreventivosExecutados: number;
    tempoMedioResposta: number;
  };
  analisePreditiva: { dia: string; diaLabel: string; previsao: number; risco: string; zonas: number }[];
};

const EXECUTIVE_BULLETS = [
  'Priorização territorial baseada em dados',
  'Redução de acionamentos emergenciais',
  'Base para modernização da rede',
];

export function DashboardPage() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loading, setLoading] = useState(true);
  const [reportGenerating, setReportGenerating] = useState<'mensal' | 'anual' | null>(null);
  const [municipios, setMunicipios] = useState<{ id: number; nome: string; uf?: string }[]>([]);
  const [selectedMunicipio, setSelectedMunicipio] = useState<number | null>(null);
  const [analiseLocal, setAnaliseLocal] = useState<AnaliseLocal | null>(null);
  const [loadingAnalise, setLoadingAnalise] = useState(false);

  useEffect(() => {
    fetch('/api/municipios', {
      headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
    })
      .then((r) => r.json())
      .then(setMunicipios)
      .catch(console.error);
  }, []);

  useEffect(() => {
    setLoadingAnalise(true);
    const url = selectedMunicipio
      ? `/api/dashboard/analise-local?municipio=${selectedMunicipio}`
      : '/api/dashboard/analise-local';
    fetch(url, {
      headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
    })
      .then((r) => r.json())
      .then(setAnaliseLocal)
      .catch(console.error)
      .finally(() => setLoadingAnalise(false));
  }, [selectedMunicipio]);

  const handleGerarRelatorio = (tipo: 'mensal' | 'anual') => {
    setReportGenerating(tipo);
    // Simula geração do relatório (em produção chamaria API e faria download)
    setTimeout(() => {
      setReportGenerating(null);
      const periodo = tipo === 'mensal' ? 'mensal' : 'anual';
      alert(`Relatório ${periodo} gerado com sucesso!\n\nEm produção, o download seria iniciado automaticamente.`);
    }, 1500);
  };

  useEffect(() => {
    fetch('/api/dashboard/summary', {
      headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
    })
      .then((r) => r.json())
      .then((data: Summary) => setSummary(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const incidents = summary?.incidents?.total ?? 391;
  const zonesCritical = summary?.zones?.critical ?? 7;
  const zonesHigh = summary?.zones?.high ?? 14;
  const totalZones = zonesCritical + zonesHigh;
  const chamadosPreventivos = summary?.chamadosPreventivos ?? incidents + totalZones;
  const variacaoPercentual = summary?.variacaoPercentual ?? -12.6;
  const rankingMunicipios = summary?.ranking ?? RANKING_MUNICIPIOS;
  const zonasCriticas = summary?.zonasCriticas ?? ZONAS_CRITICAS;
  const alertasRecentes = summary?.alertasRecentes ?? ALERTAS_RECENTES;
  const ocorrenciasPorTipo = summary?.ocorrenciasPorTipo ?? OCORRENCIAS_POR_TIPO;
  const evolucaoIMRE = summary?.evolucaoIMRE ?? EVOLUCAO_IMRE;
  const mapaImre = summary?.mapaImre ?? MAPA_IMRE;

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F1F5F9]">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-10 py-8 space-y-10">
          <div className="h-14" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonLoading key={i} variant="kpi" />
            ))}
          </div>
          <div className="h-[480px] flex items-center justify-center bg-white rounded-2xl">
            <LoadingSpinner />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
      <PageHeaderBar
        moduleName="Dashboard"
        referenceDate={new Date().toISOString()}
        status="normal"
      >
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleGerarRelatorio('mensal')}
            disabled={!!reportGenerating}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border-2 border-[#1E3A8A] text-[#1E3A8A] text-sm font-semibold hover:bg-[#1E3A8A] hover:text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            <FileText className="w-4 h-4" />
            {reportGenerating === 'mensal' ? 'Gerando...' : 'Relatório mensal'}
          </button>
          <button
            onClick={() => handleGerarRelatorio('anual')}
            disabled={!!reportGenerating}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
          >
            <Calendar className="w-4 h-4" />
            {reportGenerating === 'anual' ? 'Gerando...' : 'Relatório anual'}
          </button>
        </div>
      </PageHeaderBar>

      {/* 1. Visão geral – KPIs executivos */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.05 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch"
      >
        <KpiExecutiveCard
          value={formatInteger(incidents)}
          label="Total de Ocorrências"
          variation={`↘ ${formatPercentSigned(variacaoPercentual)} vs período anterior`}
          trend="down"
          variationPositive
          icon={<BarChart3 className="w-8 h-8" />}
          accent="blue"
        />
        <KpiExecutiveCard
          value={totalZones}
          label="Zonas Risco Alto/Crítico"
          variation="prioritárias identificadas"
          trend="neutral"
          icon={<AlertTriangle className="w-8 h-8" />}
          accent="amber"
        />
        <KpiExecutiveCard
          value={chamadosPreventivos}
          label="Chamados Preventivos"
          variation="via canal digital integrado"
          trend="neutral"
          icon={<Smartphone className="w-8 h-8" />}
          accent="indigo"
        />
        <KpiExecutiveCard
          value={formatPercentSigned(variacaoPercentual)}
          label="Variação vs. Anterior"
          variation="após ações preventivas"
          trend="up"
          icon={<TrendingDown className="w-8 h-8" />}
          accent="emerald"
        />
      </motion.div>

      {/* 2. Operacional – análise por local */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="space-y-4 sm:space-y-5"
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <MapPinned className="w-5 h-5 text-[#1E3A8A]" />
            <span className="text-sm font-semibold text-[#0F172A]">Analisar por local:</span>
          </div>
          <select
            value={selectedMunicipio ?? ''}
            onChange={(e) => setSelectedMunicipio(e.target.value ? parseInt(e.target.value, 10) : null)}
            className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] min-w-[200px] max-w-[280px]"
          >
            <option value="">Brasil (visão geral)</option>
            {municipios.map((m) => (
              <option key={m.id} value={m.id}>
                {m.nome} {m.uf && `(${m.uf})`}
              </option>
            ))}
          </select>
          {(analiseLocal?.local || loadingAnalise) && (
            <span className="text-xs text-[#64748B]">
              {loadingAnalise
                ? 'Carregando...'
                : `Analisando: ${analiseLocal?.local?.nome} ${analiseLocal?.local?.uf ? `(${analiseLocal.local.uf})` : ''}`}
            </span>
          )}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-stretch">
          {/* Análise Diária – últimas 24h */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden flex flex-col min-h-[360px]">
            <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center gap-3 flex-wrap shrink-0">
              <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center shrink-0">
                <Sun className="w-5 h-5 text-[#1E3A8A]" />
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-lg font-bold text-[#0F172A]">Análise diária</h2>
                <p className="text-sm text-[#64748B]">
                  Últimas 24h • {analiseLocal?.local?.nome || 'Brasil'} • {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
              </div>
              <span className="text-xs text-[#94A3B8] hidden sm:block">Atualizado às {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
            {loadingAnalise ? (
              <div className="p-6 flex items-center justify-center min-h-[200px]">
                <LoadingSpinner />
              </div>
            ) : (
              <div className="p-6 grid grid-cols-2 gap-4 flex-1">
                {(() => {
                  const diaria = analiseLocal?.analiseDiaria ?? ANALISE_DIARIA;
                  return (
                    <>
                      <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 sm:p-4">
                        <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider mb-1">Ocorrências</p>
                        <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">{formatInteger(diaria.ocorrencias24h)}</p>
                        <p className={`text-xs font-medium mt-1 ${diaria.variacao24h >= 0 ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
                          {diaria.variacao24h >= 0 ? '+' : ''}{diaria.variacao24h}% vs ontem
                        </p>
                      </div>
                      <div className="rounded-xl bg-[#FEF2F2]/50 border border-[#DC2626]/20 p-3 sm:p-4">
                        <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider mb-1">Alertas críticos</p>
                        <p className="text-xl sm:text-2xl font-bold text-[#DC2626] tabular-nums">{formatInteger(diaria.alertasCriticos)}</p>
                        <p className="text-xs text-[#64748B] mt-1">Requerem ação</p>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 sm:p-4">
                        <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider mb-1">Zonas intervenção</p>
                        <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">{formatInteger(diaria.zonasComIntervencao)}</p>
                      </div>
                      <div className="rounded-xl bg-[#ECFDF5]/60 border border-[#16A34A]/20 p-3 sm:p-4">
                        <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider mb-1">Preventivos ok</p>
                        <p className="text-xl sm:text-2xl font-bold text-[#16A34A] tabular-nums">{formatInteger(diaria.chamadosPreventivosExecutados)}</p>
                      </div>
                      <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 sm:p-4 col-span-2">
                        <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider mb-1">Tempo médio resposta</p>
                        <p className="text-xl sm:text-2xl font-bold text-[#0F172A] tabular-nums">{formatDecimal(diaria.tempoMedioResposta)}h</p>
                        <p className="text-xs text-[#16A34A] mt-1">Meta &lt; 2h</p>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>

          {/* Análise Preditiva – próximos dias */}
          <div className="bg-gradient-to-br from-[#1E3A8A]/5 via-white to-[#6366F1]/5 rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden flex flex-col min-h-[360px]">
            <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#6366F1]/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-[#6366F1]" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">Análise preditiva</h2>
                  <p className="text-sm text-[#64748B]">
                    Previsão – {analiseLocal?.local?.nome || 'Brasil'} • próximos 6 dias
                  </p>
                </div>
              </div>
              <span className="text-xs font-medium text-[#64748B] bg-white/80 px-3 py-1.5 rounded-lg border border-[#E2E8F0]">
                Modelo IMRE + sazonalidade
              </span>
            </div>
            {loadingAnalise ? (
              <div className="p-6 flex items-center justify-center min-h-[240px]">
                <LoadingSpinner />
              </div>
            ) : (
              <div className="p-6 flex-1 flex flex-col">
                {(() => {
                  const preditiva = analiseLocal?.analisePreditiva ?? ANALISE_PREDITIVA;
                  const maxPrev = Math.max(...preditiva.map((x: { previsao: number }) => x.previsao), 1);
                  return (
                    <>
                      <div className="flex gap-4 sm:gap-3 overflow-x-auto pb-2 -mx-1 scrollbar-thin flex-1 min-h-0">
                        {preditiva.map((d: { diaLabel: string; previsao: number; risco: string; zonas: number }) => {
                          const barPct = (d.previsao / maxPrev) * 100;
                          const riscoCor = d.risco === 'alto' ? '#DC2626' : d.risco === 'medio' ? '#F59E0B' : '#16A34A';
                          return (
                            <div key={d.diaLabel} className="flex-1 min-w-[72px] sm:min-w-0 flex flex-col items-center gap-2 group">
                              <div className="flex flex-col items-center gap-1">
                                <span className="text-xs font-semibold text-[#64748B]">{d.diaLabel}</span>
                                <span className="text-sm font-bold text-[#0F172A] tabular-nums">{formatInteger(d.previsao)}</span>
                                <span className="text-[10px] text-[#64748B]">ocorrências</span>
                              </div>
                              <div className="w-full h-24 rounded-t-lg bg-[#E2E8F0]/50 overflow-hidden flex flex-col justify-end min-h-[80px]">
                                <div
                                  className="w-full rounded-t transition-all duration-500 group-hover:opacity-90"
                                  style={{
                                    height: `${Math.max(20, barPct)}%`,
                                    background: `linear-gradient(to top, ${riscoCor}, ${riscoCor}99)`,
                                  }}
                                />
                              </div>
                              <div className="flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: riscoCor }} />
                                <span className="text-xs font-medium capitalize" style={{ color: riscoCor }}>{d.risco}</span>
                              </div>
                              <span className="text-[10px] text-[#64748B]">{d.zonas} zonas</span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center gap-3">
                        <div className="flex items-start gap-2 text-sm text-[#64748B] flex-1">
                          <Zap className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
                          <span>
                            Previsão contextualizada para <strong className="text-[#0F172A]">{analiseLocal?.local?.nome || 'Brasil'}</strong>.
                            {(analiseLocal?.local?.id ?? analiseLocal?.local?.uf) && (
                              analiseLocal?.precisaReforco
                                ? <> Recomenda-se reforço de equipes e priorização das zonas identificadas na região.</>
                                : analiseLocal?.local?.classificacao === 'MÉDIO'
                                  ? <> Situação requer monitoramento. Reforçar preventivos se a tendência de ocorrências aumentar.</>
                                  : <> Situação estável. Manter monitoramento preventivo.</>
                            )}
                          </span>
                        </div>
                        <Link
                          to="/riscos"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors shrink-0"
                        >
                          Ver zonas em risco
                          <ChevronRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* 3. Território – onde está o problema e o que fazer agora */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12 }}
        className="grid lg:grid-cols-[1.2fr_1fr] xl:grid-cols-[1.5fr_1fr] gap-6 items-start"
      >
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
          <div className="px-8 py-6 border-b border-[#E2E8F0]">
            <h2 className="text-2xl font-bold text-[#0F172A]">Variação do IMRE por estado</h2>
            <p className="text-base text-[#475569] mt-2">
              12 estados Energisa registraram redução no índice de risco em 2025
            </p>
          </div>
          <div className="p-5 flex flex-wrap gap-5 items-center border-b border-[#E2E8F0] bg-[#F8FAFC]/60">
            <span className="text-sm font-semibold text-[#64748B] uppercase tracking-wider">Brasil</span>
            <div className="flex gap-4">
              <div className="px-5 py-3 rounded-xl bg-white border border-[#E2E8F0] shadow-sm">
                <span className="text-xs font-medium text-[#64748B] block">2024</span>
                <span className="text-xl font-bold text-[#0F172A] tabular-nums">{formatInteger(mapaImre.ano2024)}</span>
              </div>
              <div className="px-5 py-3 rounded-xl bg-[#1E3A8A] text-white shadow-md">
                <span className="text-xs font-medium text-white/80 block">2025</span>
                <span className="text-xl font-bold tabular-nums">{mapaImre.ano2025.toLocaleString('pt-BR')}</span>
              </div>
              <div className="px-5 py-3 rounded-xl bg-[#16A34A]/10 border-2 border-[#16A34A]/40">
                <span className="text-xs font-medium text-[#64748B] block">Variação</span>
                <span className="text-xl font-bold text-[#16A34A] tabular-nums">{formatPercentSigned(mapaImre.variacao)}</span>
              </div>
            </div>
          </div>
            <div className="relative flex-1 min-h-[400px]">
            <ChoroplethMap
              dataPorEstado={VARIACAO_POR_ESTADO}
              height="480px"
              showLegend={true}
            />
            <Link
              to="/mapa"
              className="absolute bottom-4 right-4 z-[1000] px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#2563EB] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg"
            >
              Ver mapa completo →
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-6 min-h-0">
          <SectionContainer title="Alertas Recentes" subtitle="O que requer atenção agora – tempo real">
            <ul className="space-y-1">
              {alertasRecentes.map((a: { texto: string; hora: string }, i: number) => (
                <li key={i} className="flex items-start gap-3 py-3 px-3 rounded-xl hover:bg-[#F8FAFC] transition-colors">
                  <span className="text-sm font-bold text-[#64748B] shrink-0 w-14 tabular-nums">{a.hora}</span>
                  <span className="text-sm font-medium text-[#0F172A] leading-snug">{a.texto}</span>
                </li>
              ))}
            </ul>
          </SectionContainer>
          <SectionContainer title="Zonas Críticas" subtitle="Prioridade de atendimento – 12 estados">
            <ul className="space-y-2">
              {zonasCriticas.map((z: { nome: string; nivel: string }) => (
                <li key={z.nome} className="flex items-center gap-3 py-3 px-3 rounded-xl hover:bg-[#FEF2F2]/30 transition-colors border-l-2 border-[#DC2626]/40">
                  <span className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0" aria-hidden />
                  <span className="text-base font-medium text-[#0F172A] leading-snug">{z.nome}</span>
                </li>
              ))}
            </ul>
          </SectionContainer>
        </div>
      </motion.div>

      {/* 4. Análise – tendências, composição e priorização */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="grid lg:grid-cols-3 gap-6 items-stretch"
      >
        <SectionContainer
          title="Evolução do IMRE"
          subtitle="Índice Municipal de Risco Elétrico – últimos 6 meses"
        >
          <p className="text-xs text-[#64748B] mb-4 leading-relaxed">
            IMRE = probabilidade × exposição × gravidade (0–64). Quanto menor, melhor.
          </p>
          <div className="h-48 flex items-end gap-3">
            {evolucaoIMRE.map((d: { month: string; value: number }) => {
              const maxVal = Math.max(...evolucaoIMRE.map((x: { month: string; value: number }) => x.value));
              const minVal = Math.min(...evolucaoIMRE.map((x: { month: string; value: number }) => x.value));
              const range = maxVal - minVal || 1;
              const barHeightPx = Math.round(28 + ((d.value - minVal) / range) * 120);
              return (
                <div key={d.month} className="flex-1 flex flex-col items-center gap-2 group">
                  <span className="text-sm font-bold text-[#1E3A8A] tabular-nums">{formatInteger(d.value)}</span>
                  <div
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#1E3A8A] to-[#2563EB] hover:from-[#1E3A8A] hover:to-[#3B82F6] transition-all duration-300 min-h-[12px] group-hover:opacity-95"
                    style={{ height: `${barHeightPx}px` }}
                  />
                  <span className="text-xs font-medium text-[#64748B]">{d.month}</span>
                </div>
              );
            })}
          </div>
        </SectionContainer>

        <SectionContainer title="Ocorrências por Tipo" subtitle={`Distribuição – total ${formatInteger(incidents)} ocorrências`}>
          <div className="h-48 flex flex-col justify-center gap-3">
            {ocorrenciasPorTipo.map((d: { label: string; value: number; color: string }) => {
              const qtd = Math.round((incidents * d.value) / 100);
              return (
                <div key={d.label} className="flex items-center gap-3 min-w-0">
                  <div className="flex-1 min-w-0">
                    <div className="h-2.5 rounded-md overflow-hidden bg-[#E2E8F0]/50">
                      <div
                        className="h-full rounded-md transition-all duration-500 ease-out"
                        style={{ width: `${d.value}%`, backgroundColor: d.color }}
                      />
                    </div>
                  </div>
                  <span className="text-sm font-medium text-[#0F172A] shrink-0 w-28 truncate" title={d.label}>{d.label}</span>
                  <span className="text-sm font-semibold text-[#1E3A8A] tabular-nums shrink-0 w-16 text-right">
                    {formatPercent(d.value, 0)} <span className="text-[#64748B] font-normal">({formatInteger(qtd)})</span>
                  </span>
                </div>
              );
            })}
          </div>
        </SectionContainer>

        <SectionContainer title="Ranking Municípios" subtitle="Top por índice IMRE – Energisa 12 estados">
          <ul className="space-y-2 min-h-[180px]">
            {rankingMunicipios.map((m: { nome: string; imre: number; risco: string }, i: number) => {
              const corNivel = m.risco === 'critico' ? '#DC2626' : m.risco === 'medio' ? '#F59E0B' : '#16A34A';
              const labelNivel = m.risco === 'critico' ? 'Alto' : m.risco === 'medio' ? 'Médio' : 'Baixo';
              return (
                <li key={m.nome} className="flex items-center gap-3 py-2.5 px-3 rounded-xl hover:bg-[#F8FAFC] transition-colors">
                  <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#E2E8F0] text-sm font-bold text-[#64748B]">
                    {i + 1}
                  </span>
                  <span className="flex-1 text-sm font-medium text-[#0F172A]">{m.nome}</span>
                  <span className="text-sm font-bold text-[#1E3A8A] tabular-nums">{formatDecimal(m.imre)}</span>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded"
                    style={{ backgroundColor: `${corNivel}20`, color: corNivel }}
                    title={`Risco ${labelNivel}`}
                  >
                    {labelNivel}
                  </span>
                </li>
              );
            })}
          </ul>
        </SectionContainer>
      </motion.div>

      {/* 5. Visão executiva e navegação */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <SectionContainer
          title="Visão Executiva"
          subtitle="SIGPREO – Sistema Integrado de Gestão Preditiva"
        >
          <div className="flex flex-wrap gap-10">
            {EXECUTIVE_BULLETS.map((text, i) => (
              <div key={i} className="flex items-start gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center shrink-0 group-hover:bg-[#1E3A8A]/15 transition-colors">
                  <Target className="w-5 h-5 text-[#1E3A8A]" />
                </div>
                <p className="text-[#0F172A] font-semibold text-base pt-1.5">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 pt-8 border-t border-[#E2E8F0] flex flex-wrap gap-3">
            <Link
              to="/imre"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#2563EB] hover:shadow-md transition-all duration-200"
            >
              <Brain className="w-4 h-4" />
              Motor Preditivo
            </Link>
            <Link
              to="/mapa"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-[#E2E8F0] text-[#1E3A8A] text-sm font-semibold hover:border-[#2563EB]/50 hover:bg-[#2563EB]/5 transition-all duration-200"
            >
              <MapPin className="w-4 h-4" />
              Mapa
            </Link>
            <Link
              to="/denuncias"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border-2 border-[#E2E8F0] text-[#1E3A8A] text-sm font-semibold hover:border-[#2563EB]/50 hover:bg-[#2563EB]/5 transition-all duration-200"
            >
              <Shield className="w-4 h-4" />
              Denúncias e Protocolos
            </Link>
          </div>
        </SectionContainer>
      </motion.div>
      </div>
    </div>
  );
}
