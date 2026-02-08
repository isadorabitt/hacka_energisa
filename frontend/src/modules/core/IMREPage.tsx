import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { AIAnalyzerPage } from '../ai-analyzer/AIAnalyzerPage';
import {
  Brain,
  Calculator,
  ArrowRight,
  MapPin,
  BarChart3,
  Search,
  ChevronRight,
  AlertTriangle,
  Construction,
  Zap,
  Info,
  Sun,
  TrendingUp,
} from 'lucide-react';
import { PageHeaderBar, RiskBadge, LoadingSpinner, ViewToggle } from '../../design-system';
import { formatInteger, formatDecimal, formatPercentSigned } from '../../utils/format';
import { DISTRIBUICAO_CLASSIFICACAO } from '../../../../shared/sigpreoData.js';

const ESTADOS_ENERGISA = ['AC', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'RJ', 'RO', 'SP', 'SE', 'TO'] as const;

type Municipio = { id: number; nome: string; uf?: string };
type IMRE = {
  municipio: { id: number; nome: string };
  indice: number;
  classificacao: string;
  componentes: { acidentes: number; obras: number; ocorrencias: number };
  fatorSazonal: number;
  ranking: { posicao: number | null; total: number; comparativo: { nome: string; imre: number; posicao: number }[] };
};

type AnaliseLocal = {
  local: { id: number | null; nome: string; uf?: string | null; classificacao?: string | null };
  precisaReforco: boolean;
  analiseDiaria: {
    ocorrencias24h: number;
    variacao24h: number;
    alertasCriticos: number;
    zonasComIntervencao: number;
    chamadosPreventivosExecutados: number;
    tempoMedioResposta: number;
  };
  analisePreditiva: { dia: string; diaLabel: string; previsao: number; risco: string; zonas: number }[];
  variacaoEstado?: number | null;
  municipiosNoEstado?: number | null;
};

const FORMULA_FAIXAS = [
  { range: '0–4', label: 'Baixo' },
  { range: '5–9', label: 'Moderado' },
  { range: '10–16', label: 'Alto' },
  { range: '17–64', label: 'Crítico' },
];

/** Exemplos de tipos por categoria (para contexto quando há registros) */
const EXEMPLOS_ACIDENTES = ['Choque com rede', 'Queda de árvore', 'Contato direto', 'Arco elétrico'];
const EXEMPLOS_OBRAS = ['Obra sem comunicação prévia', 'Construção próxima à rede', 'Poda irregular'];
const EXEMPLOS_OCORRENCIAS = ['Falta de energia', 'Interferência na rede', 'Instalação irregular'];

function gerarExemplos(tipo: 'acidentes' | 'obras' | 'ocorrencias', qtd: number) {
  const lista = tipo === 'acidentes' ? EXEMPLOS_ACIDENTES : tipo === 'obras' ? EXEMPLOS_OBRAS : EXEMPLOS_OCORRENCIAS;
  return Array.from({ length: Math.min(qtd, lista.length) }, (_, i) => lista[i] ?? `Registro ${i + 1}`);
}

export function IMREPage() {
  const [searchParams] = useSearchParams();
  const tabFromUrl = searchParams.get('tab');
  const [view, setView] = useState<'imre' | 'ai'>(tabFromUrl === 'ai' ? 'ai' : 'imre');

  useEffect(() => {
    if (tabFromUrl === 'ai') setView('ai');
  }, [tabFromUrl]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);
  const [municipios, setMunicipios] = useState<Municipio[]>([]);
  const [selectedEstado, setSelectedEstado] = useState<string | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [imre, setImre] = useState<IMRE | null>(null);
  const [analiseLocal, setAnaliseLocal] = useState<AnaliseLocal | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingImre, setLoadingImre] = useState(false);
  const [loadingAnalise, setLoadingAnalise] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetch('/api/municipios', {
      headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
    })
      .then((r) => r.json())
      .then(setMunicipios)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!selected) {
      setImre(null);
      return;
    }
    setLoadingImre(true);
    fetch(`/api/municipios/${selected}/imre`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
    })
      .then((r) => r.json())
      .then(setImre)
      .catch(console.error)
      .finally(() => setLoadingImre(false));
  }, [selected]);

  useEffect(() => {
    setLoadingAnalise(true);
    const params = new URLSearchParams();
    if (selected) params.set('municipio', String(selected));
    else if (selectedEstado) params.set('uf', selectedEstado);
    const url = params.toString() ? `/api/dashboard/analise-local?${params}` : '/api/dashboard/analise-local';
    fetch(url, { headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` } })
      .then((r) => r.json())
      .then(setAnaliseLocal)
      .catch(console.error)
      .finally(() => setLoadingAnalise(false));
  }, [selected, selectedEstado]);

  const filteredMunicipios = (searchTerm.trim()
    ? municipios.filter((m) =>
        `${m.nome} ${m.uf || ''}`.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : municipios
  ).filter((m) => !selectedEstado || m.uf === selectedEstado);

  const temAlgoSelecionado = selectedEstado || selected;

  if (view === 'ai') {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
          <PageHeaderBar moduleName="Motor Preditivo (IMRE)" referenceDate={new Date().toISOString()}>
            <ViewToggle
              tabs={[
                { id: 'imre', label: 'Consulta IMRE' },
                { id: 'ai', label: 'Análise com IA' },
              ]}
              active={view}
              onChange={(id) => setView(id as typeof view)}
            />
          </PageHeaderBar>
          <AIAnalyzerPage hideHeader />
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-10 py-8">
          <PageHeaderBar moduleName="Motor Preditivo (IMRE)" referenceDate={new Date().toISOString()}>
            <ViewToggle
              tabs={[
                { id: 'imre', label: 'Consulta IMRE' },
                { id: 'ai', label: 'Análise com IA' },
              ]}
              active="imre"
              onChange={(id) => setView(id as typeof view)}
            />
          </PageHeaderBar>
          <div className="flex items-center justify-center min-h-[400px]">
            <LoadingSpinner />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        <PageHeaderBar moduleName="Motor Preditivo (IMRE)" referenceDate={new Date().toISOString()}>
          <ViewToggle
            tabs={[
              { id: 'imre', label: 'Consulta IMRE' },
              { id: 'ai', label: 'Análise com IA' },
            ]}
            active={view}
            onChange={(id) => setView(id as typeof view)}
          />
        </PageHeaderBar>

        {/* 1. Modelo + Distribuição */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid lg:grid-cols-[1fr_1.2fr] gap-6"
        >
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="px-6 py-5 bg-gradient-to-br from-[#1E3A8A]/5 to-transparent border-b border-[#E2E8F0]">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-[#1E3A8A]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-[#0F172A]">Modelo IMRE</h2>
                  <p className="text-sm text-[#64748B]">Índice Municipal de Risco Elétrico</p>
                </div>
              </div>
              <p className="text-sm text-[#475569] leading-relaxed mt-3">
                Prioriza municípios com base em <strong>acidentes</strong>, <strong>obras</strong> e <strong>ocorrências</strong> na área de concessão.
              </p>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Calculator className="w-5 h-5 text-[#1E3A8A]" />
                <span className="text-sm font-semibold text-[#0F172A]">Fórmula</span>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl p-4 font-mono text-sm text-[#1E3A8A] border border-[#E2E8F0]">
                IMRE = (acidentes×0,5 + obras×0,3 + ocorrências×0,2) × fator sazonal
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {FORMULA_FAIXAS.map((f) => (
                  <div key={f.range} className="flex items-center justify-between py-2 px-3 rounded-lg bg-[#F8FAFC] text-sm">
                    <span className="font-semibold text-[#64748B] tabular-nums">{f.range}</span>
                    <span className="font-medium text-[#0F172A]">{f.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
            <div className="px-6 py-5 border-b border-[#E2E8F0]">
              <h2 className="text-lg font-bold text-[#0F172A]">Distribuição por classificação</h2>
              <p className="text-sm text-[#64748B] mt-1">
                224 setores de distribuição na área Energisa (12 estados), classificados por faixa IMRE — ref. jan–dez 2025
              </p>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              {DISTRIBUICAO_CLASSIFICACAO.map((d: { label: string; value: number; pct: number; color: string; bg: string; border: string; desc?: string }) => (
                <div
                  key={d.label}
                  className={`rounded-xl border px-4 py-4 ${d.bg} ${d.border} transition-colors hover:shadow-sm`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                    <span className="text-sm font-semibold text-[#0F172A]">{d.label}</span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold text-[#0F172A] tabular-nums">{d.value}</span>
                    <span className="text-sm text-[#64748B]">setores</span>
                  </div>
                  {d.desc && <p className="text-xs text-[#64748B] mt-0.5">{d.desc}</p>}
                  <div className="mt-2 h-1.5 rounded-full bg-white/60 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${d.pct}%`, backgroundColor: d.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 2. Seletor de estado + município + Resultado */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="space-y-4"
        >
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-semibold text-[#64748B] py-2 pr-2">Estado:</span>
            <button
              onClick={() => { setSelectedEstado(null); setSelected(null); }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                !selectedEstado ? 'bg-[#1E3A8A] text-white shadow-md' : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC]'
              }`}
            >
              Todos
            </button>
            {ESTADOS_ENERGISA.map((uf) => (
              <button
                key={uf}
                onClick={() => { setSelectedEstado(uf); setSelected(null); }}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedEstado === uf ? 'bg-[#1E3A8A] text-white shadow-md' : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC]'
                }`}
              >
                {uf}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-[340px_1fr] gap-6 items-start">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden shrink-0">
            <div className="px-6 py-5 border-b border-[#E2E8F0]">
              <h2 className="text-lg font-bold text-[#0F172A]">Consultar município</h2>
              <p className="text-sm text-[#64748B] mt-1">
                {selectedEstado ? `${filteredMunicipios.length} municípios em ${selectedEstado}` : '38 municípios na área Energisa'}
              </p>
            </div>
            <div className="p-4">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                <input
                  type="text"
                  placeholder="Buscar município..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition-all"
                />
              </div>
              <div className="max-h-[280px] overflow-y-auto space-y-0.5 pr-1 custom-scrollbar">
                {filteredMunicipios.length === 0 ? (
                  <p className="text-sm text-[#64748B] py-6 text-center">Nenhum município encontrado</p>
                ) : (
                  filteredMunicipios.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelected(m.id)}
                      className={`group w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-left text-sm transition-all duration-200 ${
                        selected === m.id
                          ? 'bg-[#1E3A8A] text-white font-medium shadow-md'
                          : 'hover:bg-[#F8FAFC] text-[#0F172A]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <MapPin className={`w-4 h-4 shrink-0 ${selected === m.id ? 'text-white/80' : 'text-[#94A3B8]'}`} />
                        <span className="truncate">{m.nome} {m.uf && `(${m.uf})`}</span>
                      </span>
                      {selected === m.id ? (
                        <ChevronRight className="w-4 h-4 shrink-0" />
                      ) : (
                        <ArrowRight className="w-4 h-4 shrink-0 text-[#94A3B8] opacity-60 group-hover:opacity-100" />
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="min-h-[320px]">
            <AnimatePresence mode="wait">
              {!temAlgoSelecionado && (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm border-dashed flex flex-col items-center justify-center py-20 px-8"
                >
                  <div className="w-20 h-20 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mb-4">
                    <BarChart3 className="w-10 h-10 text-[#94A3B8]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A] mb-2">Selecione um estado ou município</h3>
                  <p className="text-sm text-[#64748B] text-center max-w-sm">
                    Escolha um dos 12 estados Energisa ou um município na lista para ver métricas detalhadas: análise diária, preditiva e recomendações.
                  </p>
                </motion.div>
              )}

              {selectedEstado && !selected && loadingAnalise && (
                <motion.div
                  key="loading-estado"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm flex items-center justify-center min-h-[320px]"
                >
                  <LoadingSpinner />
                </motion.div>
              )}

              {selectedEstado && !selected && analiseLocal && !loadingAnalise && (
                <motion.div
                  key="estado-detail"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
                    <div className="px-6 py-5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-bold text-[#0F172A]">Estado {selectedEstado}</h2>
                        <p className="text-sm text-[#64748B] mt-1">
                          {analiseLocal.municipiosNoEstado ?? 0} municípios • {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                        </p>
                      </div>
                      {analiseLocal.local.classificacao && (
                        <RiskBadge level={analiseLocal.local.classificacao} size="md" />
                      )}
                      {analiseLocal.variacaoEstado != null && (
                        <div className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                          analiseLocal.variacaoEstado < 0 ? 'bg-[#16A34A]/10 text-[#16A34A]' : 'bg-[#FEF2F2]/50 text-[#DC2626]'
                        }`}>
                          Variação 2024→2025: {formatPercentSigned(analiseLocal.variacaoEstado)}
                        </div>
                      )}
                    </div>
                    <div className="p-6 space-y-6">
                      {/* Análise diária – layout horizontal tipo timeline */}
                      <div className="rounded-xl border border-[#E2E8F0] overflow-hidden">
                        <div className="px-5 py-3 bg-gradient-to-r from-[#1E3A8A]/8 to-transparent border-b border-[#E2E8F0]">
                          <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                            <Sun className="w-4 h-4 text-[#1E3A8A]" />
                            Análise diária (últimas 24h)
                          </h3>
                        </div>
                        <div className="p-4">
                          <div className="flex flex-wrap gap-6 items-stretch">
                            <div className="flex items-center gap-4 min-w-0 flex-1">
                              <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center shrink-0">
                                <span className="text-lg font-bold text-[#1E3A8A]">{formatInteger(analiseLocal.analiseDiaria.ocorrencias24h)}</span>
                              </div>
                              <div>
                                <p className="text-xs text-[#64748B] font-medium">Ocorrências</p>
                                <p className={`text-sm font-semibold ${analiseLocal.analiseDiaria.variacao24h >= 0 ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
                                  {analiseLocal.analiseDiaria.variacao24h >= 0 ? '+' : ''}{analiseLocal.analiseDiaria.variacao24h}% vs ontem
                                </p>
                              </div>
                            </div>
                            <div className="h-10 w-px bg-[#E2E8F0] hidden sm:block" />
                            <div className="flex items-center gap-4 min-w-0">
                              <div className="w-10 h-10 rounded-lg bg-[#FEF2F2] flex items-center justify-center shrink-0">
                                <span className="text-sm font-bold text-[#DC2626]">{formatInteger(analiseLocal.analiseDiaria.alertasCriticos)}</span>
                              </div>
                              <div>
                                <p className="text-xs text-[#64748B] font-medium">Alertas críticos</p>
                              </div>
                            </div>
                            <div className="h-10 w-px bg-[#E2E8F0] hidden sm:block" />
                            <div className="flex items-center gap-4 min-w-0">
                              <div className="w-10 h-10 rounded-lg bg-[#F0FDF4] flex items-center justify-center shrink-0">
                                <span className="text-sm font-bold text-[#16A34A]">{formatInteger(analiseLocal.analiseDiaria.chamadosPreventivosExecutados)}</span>
                              </div>
                              <div>
                                <p className="text-xs text-[#64748B] font-medium">Chamados executados</p>
                              </div>
                            </div>
                            <div className="h-10 w-px bg-[#E2E8F0] hidden sm:block" />
                            <div className="flex items-center gap-4 min-w-0">
                              <div className="text-right">
                                <p className="text-xs text-[#64748B] font-medium">Tempo médio</p>
                                <p className="text-base font-bold text-[#0F172A] tabular-nums">{formatDecimal(analiseLocal.analiseDiaria.tempoMedioResposta)}h</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Análise preditiva – linha de tendência */}
                      <div className="rounded-xl border border-[#E2E8F0] overflow-hidden">
                        <div className="px-5 py-3 bg-gradient-to-r from-[#6366F1]/8 to-transparent border-b border-[#E2E8F0]">
                          <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-[#6366F1]" />
                            Previsão IMRE – próximos 6 dias
                          </h3>
                        </div>
                        <div className="p-5">
                          <div className="relative flex items-end justify-between gap-2 h-24">
                            {analiseLocal.analisePreditiva.map((d, i) => {
                              const riscoCor = d.risco === 'alto' ? '#DC2626' : d.risco === 'medio' ? '#F59E0B' : '#16A34A';
                              const maxPrev = Math.max(...analiseLocal.analisePreditiva.map((x) => x.previsao), 1);
                              const barPct = (d.previsao / maxPrev) * 100;
                              return (
                                <div key={d.diaLabel} className="flex-1 flex flex-col items-center gap-1">
                                  <span className="text-[10px] font-semibold text-[#64748B]">{d.diaLabel}</span>
                                  <div className="w-full flex-1 flex flex-col justify-end min-h-[40px]">
                                    <div
                                      className="w-full rounded-t transition-all"
                                      style={{ height: `${Math.max(25, barPct)}%`, backgroundColor: riscoCor, opacity: 0.9 }}
                                    />
                                  </div>
                                  <span className="text-xs font-bold tabular-nums" style={{ color: riscoCor }}>{formatInteger(d.previsao)}</span>
                                </div>
                              );
                            })}
                          </div>
                          <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-center gap-4 flex-wrap">
                            <div className="flex gap-4">
                              <span className="flex items-center gap-2 text-xs"><span className="w-2.5 h-2.5 rounded-full bg-[#16A34A]" />Baixo</span>
                              <span className="flex items-center gap-2 text-xs"><span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />Médio</span>
                              <span className="flex items-center gap-2 text-xs"><span className="w-2.5 h-2.5 rounded-full bg-[#DC2626]" />Alto</span>
                            </div>
                            <p className="text-xs text-[#64748B] flex-1">
                              {analiseLocal.precisaReforco
                                ? 'Recomenda-se reforço de equipes e priorização das zonas.'
                                : analiseLocal.local.classificacao === 'MÉDIO'
                                  ? 'Monitoramento necessário. Acompanhar tendência.'
                                  : 'Situação estável. Manter monitoramento.'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Registros de chamados – estado */}
                      <div className="rounded-xl border border-[#E2E8F0] overflow-hidden">
                        <div className="px-5 py-3 bg-[#16A34A]/5 border-b border-[#E2E8F0]">
                          <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                            <Zap className="w-4 h-4 text-[#16A34A]" />
                            Chamados preventivos executados
                          </h3>
                        </div>
                        <div className="p-4">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-xl bg-[#16A34A]/10 flex items-center justify-center">
                              <span className="text-xl font-bold text-[#16A34A]">{formatInteger(analiseLocal.analiseDiaria.chamadosPreventivosExecutados)}</span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-[#0F172A]">Total nas últimas 24h</p>
                              <p className="text-xs text-[#64748B]">Zonas em intervenção: {formatInteger(analiseLocal.analiseDiaria.zonasComIntervencao)}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {selected && loadingImre && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm flex items-center justify-center min-h-[320px]"
                >
                  <LoadingSpinner />
                </motion.div>
              )}

              {selected && imre && !loadingImre && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Cabeçalho + Índice */}
                  <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
                    <div className="px-6 py-5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-bold text-[#0F172A]">{imre.municipio.nome}</h2>
                        <p className="text-sm text-[#64748B] mt-1">Análise IMRE – ano atual</p>
                      </div>
                      <RiskBadge level={imre.classificacao} size="md" />
                    </div>
                    <div className="p-6">
                      <div className="rounded-xl bg-[#1E3A8A]/5 border-l-4 border-[#1E3A8A] p-5 mb-6">
                        <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider">Índice IMRE</p>
                        <p className="text-4xl font-bold text-[#0F172A] tabular-nums mt-1">{formatDecimal(imre.indice)}</p>
                        <p className="text-xs text-[#64748B] mt-2">Escala 0–64 • Fator sazonal: {formatDecimal(imre.fatorSazonal)}</p>
                      </div>

                      {/* Análise diária + preditiva + registros – visualização própria do Motor Preditivo */}
                      {analiseLocal && (
                        <div className="space-y-5 mb-6">
                          {/* Diária – linha de métricas compacta */}
                          <div className="rounded-xl border border-[#E2E8F0] overflow-hidden">
                            <div className="px-4 py-2.5 bg-[#1E3A8A]/5 border-b border-[#E2E8F0]">
                              <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                                <Sun className="w-4 h-4 text-[#1E3A8A]" />
                                Operação 24h
                              </h3>
                            </div>
                            <div className="px-4 py-3 flex flex-wrap gap-x-6 gap-y-2">
                              <span className="text-sm"><strong className="text-[#0F172A]">{formatInteger(analiseLocal.analiseDiaria.ocorrencias24h)}</strong> ocorrências</span>
                              <span className={`text-sm ${analiseLocal.analiseDiaria.variacao24h >= 0 ? 'text-[#DC2626]' : 'text-[#16A34A]'}`}>
                                {analiseLocal.analiseDiaria.variacao24h >= 0 ? '+' : ''}{analiseLocal.analiseDiaria.variacao24h}% vs ontem
                              </span>
                              <span className="text-sm"><strong className="text-[#DC2626]">{formatInteger(analiseLocal.analiseDiaria.alertasCriticos)}</strong> críticos</span>
                              <span className="text-sm"><strong className="text-[#16A34A]">{formatInteger(analiseLocal.analiseDiaria.chamadosPreventivosExecutados)}</strong> preventivos ok</span>
                              <span className="text-sm"><strong className="text-[#0F172A]">{formatDecimal(analiseLocal.analiseDiaria.tempoMedioResposta)}h</strong> resposta</span>
                            </div>
                          </div>

                          {/* Preditiva – mini timeline de barras */}
                          <div className="rounded-xl border border-[#E2E8F0] overflow-hidden">
                            <div className="px-4 py-2.5 bg-[#6366F1]/5 border-b border-[#E2E8F0]">
                              <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-[#6366F1]" />
                                Previsão 6 dias
                              </h3>
                            </div>
                            <div className="px-4 py-3 flex gap-2">
                              {analiseLocal.analisePreditiva.map((d) => {
                                const riscoCor = d.risco === 'alto' ? '#DC2626' : d.risco === 'medio' ? '#F59E0B' : '#16A34A';
                                const maxPrev = Math.max(...analiseLocal.analisePreditiva.map((x) => x.previsao), 1);
                                const pct = (d.previsao / maxPrev) * 100;
                                return (
                                  <div key={d.diaLabel} className="flex-1 flex flex-col items-center">
                                    <span className="text-[10px] text-[#64748B] mb-1">{d.diaLabel}</span>
                                    <div className="w-full h-12 rounded bg-[#E2E8F0]/50 overflow-hidden flex flex-col justify-end">
                                      <div className="w-full rounded transition-all" style={{ height: `${Math.max(20, pct)}%`, backgroundColor: riscoCor }} />
                                    </div>
                                    <span className="text-[10px] font-semibold mt-1" style={{ color: riscoCor }}>{d.previsao}</span>
                                  </div>
                                );
                              })}
                            </div>
                            <p className="px-4 py-2 text-xs text-[#64748B] border-t border-[#E2E8F0] bg-[#F8FAFC]/50">
                              {analiseLocal.precisaReforco
                                ? 'Recomenda-se reforço de equipes e priorização das zonas.'
                                : analiseLocal.local.classificacao === 'MÉDIO'
                                  ? 'Monitoramento necessário. Acompanhar tendência.'
                                  : 'Situação estável. Manter monitoramento.'}
                            </p>
                          </div>

                          {/* Registros de chamados – lista estilo feed */}
                          <div className="rounded-xl border border-[#E2E8F0] overflow-hidden">
                            <div className="px-4 py-2.5 bg-[#16A34A]/5 border-b border-[#E2E8F0]">
                              <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                                <Zap className="w-4 h-4 text-[#16A34A]" />
                                Registros de chamados (últimas 24h)
                              </h3>
                            </div>
                            <div className="divide-y divide-[#E2E8F0]">
                              {(analiseLocal.analiseDiaria.chamadosPreventivosExecutados || 0) === 0 ? (
                                <div className="px-4 py-6 text-center text-sm text-[#64748B]">
                                  Nenhum chamado preventivo executado nas últimas 24h
                                </div>
                              ) : (
                                <>
                                  {[
                                    { id: 1, tipo: 'Preventivo', hora: '14:32', local: 'Zona Norte' },
                                    { id: 2, tipo: 'Vistoria', hora: '11:20', local: 'Subestação Centro' },
                                    { id: 3, tipo: 'Manutenção', hora: '09:15', local: 'Rede Sul' },
                                    { id: 4, tipo: 'Inspeção', hora: '08:45', local: 'Área Industrial' },
                                  ].slice(0, Math.min(4, analiseLocal.analiseDiaria.chamadosPreventivosExecutados || 4)).map((c) => (
                                    <div key={c.id} className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-[#F8FAFC]/50">
                                      <div className="flex items-center gap-3 min-w-0">
                                        <span className="w-2 h-2 rounded-full bg-[#16A34A] shrink-0" />
                                        <div>
                                          <p className="text-sm font-medium text-[#0F172A]">{c.tipo}</p>
                                          <p className="text-xs text-[#64748B]">{c.local}</p>
                                        </div>
                                      </div>
                                      <span className="text-xs font-semibold text-[#64748B] tabular-nums shrink-0">{c.hora}</span>
                                    </div>
                                  ))}
                                  {(analiseLocal.analiseDiaria.chamadosPreventivosExecutados || 0) > 4 && (
                                    <div className="px-4 py-2 text-xs text-[#64748B] bg-[#F8FAFC]/50">
                                      +{formatInteger(analiseLocal.analiseDiaria.chamadosPreventivosExecutados - 4)} chamados executados
                                    </div>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Componentes com detalhes */}
                      <h3 className="text-sm font-semibold text-[#0F172A] mb-4 flex items-center gap-2">
                        <Info className="w-4 h-4 text-[#1E3A8A]" />
                        O que compõe o índice
                      </h3>
                      <p className="text-xs text-[#64748B] mb-4">
                        Registros no município no ano atual (pesos: acidentes 50%, obras 30%, ocorrências 20%)
                      </p>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="rounded-xl border border-[#E2E8F0] bg-[#FEF2F2]/30 p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle className="w-5 h-5 text-[#DC2626]" />
                            <span className="text-sm font-semibold text-[#0F172A]">Acidentes</span>
                          </div>
                          <p className="text-2xl font-bold text-[#0F172A] tabular-nums">{formatInteger(imre.componentes.acidentes)}</p>
                          <p className="text-xs text-[#64748B] mt-1">Registros com a rede elétrica</p>
                          {imre.componentes.acidentes > 0 && (
                            <ul className="mt-3 space-y-1 text-xs text-[#64748B]">
                              {gerarExemplos('acidentes', imre.componentes.acidentes).map((ex, i) => (
                                <li key={i} className="flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626]/60" />
                                  {ex}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFBEB]/50 p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Construction className="w-5 h-5 text-[#F59E0B]" />
                            <span className="text-sm font-semibold text-[#0F172A]">Obras</span>
                          </div>
                          <p className="text-2xl font-bold text-[#0F172A] tabular-nums">{formatInteger(imre.componentes.obras)}</p>
                          <p className="text-xs text-[#64748B] mt-1">Em andamento ou planejadas</p>
                          {imre.componentes.obras > 0 && (
                            <ul className="mt-3 space-y-1 text-xs text-[#64748B]">
                              {gerarExemplos('obras', imre.componentes.obras).map((ex, i) => (
                                <li key={i} className="flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]/60" />
                                  {ex}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="rounded-xl border border-[#E2E8F0] bg-[#F0FDF4]/50 p-4">
                          <div className="flex items-center gap-2 mb-2">
                            <Zap className="w-5 h-5 text-[#16A34A]" />
                            <span className="text-sm font-semibold text-[#0F172A]">Ocorrências</span>
                          </div>
                          <p className="text-2xl font-bold text-[#0F172A] tabular-nums">{formatInteger(imre.componentes.ocorrencias)}</p>
                          <p className="text-xs text-[#64748B] mt-1">Interrupções, chamados, interferências</p>
                          {imre.componentes.ocorrencias > 0 && (
                            <ul className="mt-3 space-y-1 text-xs text-[#64748B]">
                              {gerarExemplos('ocorrencias', imre.componentes.ocorrencias).map((ex, i) => (
                                <li key={i} className="flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]/60" />
                                  {ex}
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ranking */}
                  <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
                    <div className="px-6 py-5 border-b border-[#E2E8F0]">
                      <h2 className="text-lg font-bold text-[#0F172A]">Ranking comparativo</h2>
                      <p className="text-sm text-[#64748B] mt-1">
                        Posição {formatInteger(imre.ranking.posicao ?? 0)} de {formatInteger(imre.ranking.total)} municípios na área Energisa
                      </p>
                    </div>
                    <div className="p-6">
                      <ul className="space-y-2">
                        {imre.ranking.comparativo.map((r) => {
                          const isSelected = r.nome === imre.municipio.nome;
                          return (
                            <li
                              key={r.nome}
                              className={`flex items-center justify-between py-3 px-4 rounded-xl transition-colors ${
                                isSelected ? 'bg-[#1E3A8A]/10 border border-[#1E3A8A]/20' : 'hover:bg-[#F8FAFC]'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <span className={`flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold tabular-nums ${
                                  isSelected ? 'bg-[#1E3A8A] text-white' : 'bg-[#E2E8F0] text-[#64748B]'
                                }`}>
                                  {r.posicao}
                                </span>
                                <span className={`text-sm ${isSelected ? 'font-semibold text-[#0F172A]' : 'text-[#475569]'}`}>
                                  {r.nome}
                                </span>
                              </div>
                              <span className={`text-sm font-semibold tabular-nums ${isSelected ? 'text-[#1E3A8A]' : 'text-[#64748B]'}`}>
                                {formatDecimal(r.imre)}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
