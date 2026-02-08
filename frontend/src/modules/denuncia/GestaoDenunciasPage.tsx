import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  MessageSquare,
  Filter,
  MapPin,
  Calendar,
  Image,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ClipboardCheck,
  X,
  User,
  FileText,
  Target,
  QrCode,
  Building2,
  Handshake,
} from 'lucide-react';
import {
  PageHeaderBar,
  KpiExecutiveCard,
  SectionContainer,
  RiskBadge,
  LoadingSpinner,
  ViewToggle,
  SkeletonLoading,
} from '../../design-system';
import { formatCoords, formatDecimal } from '../../utils/format';
import { useAuth } from '../auth/AuthContext';

type Denuncia = {
  protocolo: string;
  descricao: string;
  imagem_url: string | null;
  latitude: number | null;
  longitude: number | null;
  classificacao_risco: string;
  status: string;
  created_at: string;
  ordem_tipo?: string;
  ordem_responsavel?: string;
  ordem_finalidade?: string;
  ordem_gerada_em?: string;
};

type Selo = {
  id_validacao: string;
  status: string;
  url_selo: string;
  dados: {
    tipo_intervencao: string;
    distancia_rede: number;
    uso_epi: boolean;
    validacao_tecnica: boolean;
  };
};

const TIPOS_INTERVENCAO = [
  { value: 'manutencao', label: 'Manutenção' },
  { value: 'ampliacao', label: 'Ampliação' },
  { value: 'nova_instalacao', label: 'Nova instalação' },
  { value: 'substituicao', label: 'Substituição de equipamento' },
  { value: 'emergencia', label: 'Emergência' },
];

const COR_RISCO: Record<string, string> = {
  critico: '#DC2626',
  alto: '#EA580C',
  medio: '#F59E0B',
  baixo: '#16A34A',
};

const TIPOS_ORDEM = [
  { value: 'inspecao', label: 'Inspeção' },
  { value: 'manutencao', label: 'Manutenção' },
  { value: 'reparo', label: 'Reparo emergencial' },
  { value: 'vistoria', label: 'Vistoria técnica' },
  { value: 'poda', label: 'Poda/limpeza vegetação' },
  { value: 'outro', label: 'Outro' },
];

export function GestaoDenunciasPage() {
  const [view, setView] = useState<'denuncias' | 'ordens' | 'protocolo'>('denuncias');

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-10 py-8 space-y-10">
        <PageHeaderBar moduleName="Gestão de Denúncias e Protocolos" referenceDate={new Date().toISOString()}>
          <ViewToggle
            tabs={[
              { id: 'denuncias', label: 'Denúncias' },
              { id: 'ordens', label: 'Ordens Geradas' },
              { id: 'protocolo', label: 'Protocolo Zona Segura' },
            ]}
            active={view}
            onChange={(id) => setView(id as typeof view)}
          />
        </PageHeaderBar>

        {/* Banner para órgãos públicos e municípios */}
        <div className="rounded-xl border border-[#16A34A]/30 bg-[#16A34A]/5 p-4 flex flex-wrap items-start gap-4">
          <div className="flex items-start gap-3 flex-1 min-w-[280px]">
            <div className="w-10 h-10 rounded-xl bg-[#16A34A]/15 flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-[#16A34A]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#0F172A] text-sm mb-1">Lançamento por órgãos públicos</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Prefeituras, Defensoria, CREA, corpo de bombeiros podem enviar dados via portal (este módulo), integração API ou planilhas em Análise com IA (Motor Preditivo).
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 flex-1 min-w-[280px]">
            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/15 flex items-center justify-center shrink-0">
              <Handshake className="w-5 h-5 text-[#1E3A8A]" />
            </div>
            <div>
              <h3 className="font-semibold text-[#0F172A] text-sm mb-1">Parceria com municípios</h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                SIGPREO mantém alinhamento com municípios e órgãos de fiscalização nos 12 estados. Para credenciais ou integração, contate a Energisa na sua região.
              </p>
            </div>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E3A8A] hover:text-[#2563EB] transition-colors shrink-0"
          >
            Ver detalhes na página Início
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
        <p className="text-[11px] text-[#94A3B8] -mt-2">
          Em conformidade com Resolução ANEEL nº 1.000/2021, Prodist (Resolução nº 956/2021), Política ESG/ANEEL e Lei nº 13.146/2015 (acessibilidade).
        </p>

        <AnimatePresence mode="wait">
          {view === 'denuncias' && (
            <motion.div
              key="denuncias"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <DenunciasTab />
            </motion.div>
          )}
          {view === 'ordens' && (
            <motion.div
              key="ordens"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <OrdensGeradasTab />
            </motion.div>
          )}
          {view === 'protocolo' && (
            <motion.div
              key="protocolo"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <ProtocoloTab />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function DenunciasTab() {
  const { user } = useAuth();
  const [list, setList] = useState<Denuncia[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtroRisco, setFiltroRisco] = useState('');
  const [filtroStatus, setFiltroStatus] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [modalOrdem, setModalOrdem] = useState<{ protocolo: string; descricao: string } | null>(null);
  const [ordemTipo, setOrdemTipo] = useState('');
  const [ordemFinalidade, setOrdemFinalidade] = useState('');
  const [ordemLoading, setOrdemLoading] = useState(false);

  const carregar = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filtroRisco) params.set('risco', filtroRisco);
      if (filtroStatus) params.set('status', filtroStatus);
      const res = await fetch(`/api/denuncia?${params}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
      });
      const data = await res.json();
      if (res.ok) setList(Array.isArray(data) ? data : []);
      else setList([]);
    } catch {
      setList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, [filtroRisco, filtroStatus]);

  const gerarOrdem = async (protocolo: string) => {
    if (!ordemTipo.trim() || !ordemFinalidade.trim()) return;
    setOrdemLoading(true);
    try {
      const res = await fetch(`/api/denuncia/${protocolo}/ordem`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}`
        },
        body: JSON.stringify({
          tipo: ordemTipo,
          responsavel: user?.name || user?.email || 'Usuário',
          finalidade: ordemFinalidade.trim()
        })
      });
      if (res.ok) {
        setModalOrdem(null);
        setOrdemTipo('');
        setOrdemFinalidade('');
        carregar();
      }
    } catch {}
    finally {
      setOrdemLoading(false);
    }
  };

  const abrirModalOrdem = (d: Denuncia) => {
    setModalOrdem({ protocolo: d.protocolo, descricao: d.descricao || '' });
    setOrdemTipo('');
    setOrdemFinalidade('');
  };

  const abertaCount = list.filter((d) => d.status === 'aberta').length;

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonLoading key={i} variant="kpi" />
          ))}
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <SkeletonLoading key={i} variant="card" className="h-28" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <KpiExecutiveCard
          value="412"
          label="Chamados Preventivos"
          variation="registros via canal digital"
          trend="neutral"
          icon={<BarChart3 className="w-8 h-8" />}
          accent="blue"
        />
        <KpiExecutiveCard
          value="+47%"
          label="Taxa de Comunicação"
          variation="aumento em registros voluntários"
          trend="up"
          icon={<TrendingUp className="w-8 h-8" />}
          accent="emerald"
        />
        <KpiExecutiveCard
          value={abertaCount}
          label="Denúncias Abertas"
          variation="aguardando análise"
          trend="neutral"
          icon={<AlertTriangle className="w-8 h-8" />}
          accent="amber"
        />
        <KpiExecutiveCard
          value={list.length}
          label="Total (período)"
          variation="na lista atual"
          trend="neutral"
          icon={<ClipboardCheck className="w-8 h-8" />}
          accent="indigo"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-5"
      >
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-[#64748B]">
            <Filter className="w-4 h-4" />
            Filtros
          </div>
          <select
            value={filtroRisco}
            onChange={(e) => setFiltroRisco(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition-all"
          >
            <option value="">Todos os riscos</option>
            <option value="baixo">Baixo</option>
            <option value="medio">Médio</option>
            <option value="alto">Alto</option>
            <option value="critico">Crítico</option>
          </select>
          <select
            value={filtroStatus}
            onChange={(e) => setFiltroStatus(e.target.value)}
            className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition-all"
          >
            <option value="">Todos os status</option>
            <option value="aberta">Aberta</option>
            <option value="em_analise">Em análise</option>
            <option value="ordem_gerada">Ordem gerada</option>
            <option value="concluida">Concluída</option>
          </select>
        </div>
      </motion.div>

      {list.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl border border-[#E2E8F0] border-dashed shadow-sm flex flex-col items-center justify-center py-20 px-8"
        >
          <div className="w-20 h-20 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mb-4">
            <MessageSquare className="w-10 h-10 text-[#94A3B8]" />
          </div>
          <h3 className="text-lg font-semibold text-[#0F172A] mb-2">Nenhuma denúncia encontrada</h3>
          <p className="text-sm text-[#64748B] text-center max-w-sm mb-4">
            {filtroRisco || filtroStatus
              ? 'Tente ajustar os filtros para ver mais resultados.'
              : 'As denúncias enviadas pelo canal comunitário aparecerão aqui.'}
          </p>
          {(filtroRisco || filtroStatus) && (
            <button
              onClick={() => { setFiltroRisco(''); setFiltroStatus(''); }}
              className="text-sm font-medium text-[#1E3A8A] hover:text-[#2563EB]"
            >
              Limpar filtros
            </button>
          )}
        </motion.div>
      ) : (
        <div className="space-y-4">
          {list.map((d, i) => {
            const isExpanded = expandedId === d.protocolo;
            const podeGerarOrdem = d.status !== 'ordem_gerada' && d.status !== 'concluida';
            return (
              <motion.div
                key={d.protocolo}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <div
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: COR_RISCO[d.classificacao_risco] || '#64748B' }}
                        />
                        <span className="font-mono text-sm font-bold text-[#1E3A8A]">{d.protocolo}</span>
                        <RiskBadge level={d.classificacao_risco} />
                        <RiskBadge level={d.status} />
                      </div>
                      <p className={`text-[#475569] text-sm leading-relaxed ${!isExpanded ? 'line-clamp-2' : ''}`}>
                        {d.descricao || '-'}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-[#64748B]">
                        {d.created_at && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {new Date(d.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                          </span>
                        )}
                        {d.latitude != null && d.longitude != null && !isExpanded && (
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5" />
                            {formatCoords(d.latitude, d.longitude)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {d.imagem_url && (
                        <div className="relative group">
                          <img
                            src={d.imagem_url.startsWith('/') ? d.imagem_url : `/${d.imagem_url}`}
                            alt={`Foto da denúncia ${d.protocolo}`}
                            className="w-16 h-16 object-cover rounded-xl border border-[#E2E8F0]"
                            onError={(e) => (e.currentTarget.style.display = 'none')}
                          />
                          <span className="absolute bottom-1 right-1 bg-black/60 rounded px-1.5 py-0.5 text-[10px] text-white flex items-center gap-1">
                            <Image className="w-3 h-3" />
                            Foto
                          </span>
                        </div>
                      )}
                      {podeGerarOrdem && (
                        <button
                          onClick={() => abrirModalOrdem(d)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#059669] transition-colors shadow-sm"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Gerar Ordem
                        </button>
                      )}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-6 pt-6 border-t border-[#E2E8F0] bg-[#F8FAFC] rounded-xl p-5">
                          <p className="text-sm text-[#0F172A] leading-relaxed mb-4">{d.descricao || '-'}</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                            {d.created_at && (
                              <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-[#64748B]" />
                                <span className="text-[#64748B]">Registrado em:</span>
                                <span className="font-medium text-[#0F172A]">
                                  {new Date(d.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                            )}
                            {d.latitude != null && d.longitude != null && (
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-[#64748B]" />
                                <span className="text-[#64748B]">Localização:</span>
                                <a
                                  href={`https://www.google.com/maps?q=${d.latitude},${d.longitude}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 font-medium text-[#1E3A8A] hover:text-[#2563EB]"
                                >
                                  {formatCoords(d.latitude, d.longitude)}
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {(d.descricao?.length > 80 || (d.latitude != null && d.longitude != null)) && (
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : d.protocolo)}
                      className="mt-3 text-sm font-medium text-[#1E3A8A] hover:text-[#2563EB] flex items-center gap-1"
                    >
                      {isExpanded ? (<><ChevronUp className="w-4 h-4" /> Ocultar</>) : (<><ChevronDown className="w-4 h-4" /> Ver detalhes</>)}
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {modalOrdem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
            onClick={() => !ordemLoading && setModalOrdem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-xl max-w-full w-full max-w-md overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">Gerar Ordem Preventiva</h2>
                  <p className="text-sm text-[#64748B] mt-0.5">{modalOrdem.protocolo}</p>
                </div>
                <button
                  onClick={() => !ordemLoading && setModalOrdem(null)}
                  className="p-2 rounded-lg hover:bg-[#F1F5F9] text-[#64748B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#0F172A] mb-1.5">
                    <FileText className="w-4 h-4 text-[#1E3A8A]" />
                    De que (tipo da ordem)
                  </label>
                  <select
                    value={ordemTipo}
                    onChange={(e) => setOrdemTipo(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
                    required
                  >
                    <option value="">Selecione o tipo</option>
                    {TIPOS_ORDEM.map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#0F172A] mb-1.5">
                    <User className="w-4 h-4 text-[#1E3A8A]" />
                    Por quem (responsável)
                  </label>
                  <input
                    type="text"
                    readOnly
                    value={user?.name || user?.email || 'Usuário logado'}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#64748B]"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-[#0F172A] mb-1.5">
                    <Target className="w-4 h-4 text-[#1E3A8A]" />
                    Para que (finalidade)
                  </label>
                  <textarea
                    value={ordemFinalidade}
                    onChange={(e) => setOrdemFinalidade(e.target.value)}
                    placeholder="Ex: Atendimento à denúncia de rede exposta. Verificar condições de segurança."
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] resize-none"
                    required
                  />
                </div>
              </div>
              <div className="px-6 pb-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => setModalOrdem(null)}
                  disabled={ordemLoading}
                  className="flex-1 px-4 py-3 rounded-xl border border-[#E2E8F0] text-[#64748B] text-sm font-semibold hover:bg-[#F8FAFC] disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={() => gerarOrdem(modalOrdem.protocolo)}
                  disabled={ordemLoading || !ordemTipo.trim() || !ordemFinalidade.trim()}
                  className="flex-1 px-4 py-3 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#059669] disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {ordemLoading ? (
                    <>
                      <LoadingSpinner className="w-4 h-4 border-2 border-white/30 border-t-white" />
                      Gerando...
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      Confirmar
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ORDEM_PRIORIDADE = ['critico', 'alto', 'medio'] as const;
const LABEL_PRIORIDADE: Record<string, string> = {
  critico: 'Crítico',
  alto: 'Alto',
  medio: 'Médio',
};

type ProtocoloItem = {
  id_validacao: string;
  tipo_intervencao: string;
  distancia_rede: number;
  uso_epi: boolean;
  validacao_tecnica: boolean;
  status: string;
  created_at: string;
  url_selo: string;
};

function OrdensGeradasTab() {
  const [list, setList] = useState<Denuncia[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/denuncia?status=ordem_gerada`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
    })
      .then((r) => r.json())
      .then((data) => setList(Array.isArray(data) ? data : []))
      .catch(() => setList([]))
      .finally(() => setLoading(false));
  }, []);

  const labelTipo = (v: string) => TIPOS_ORDEM.find((t) => t.value === v)?.label || v;

  // Agrupa ordens por prioridade (critico > alto > medio)
  const ordensPorPrioridade = ORDEM_PRIORIDADE.map((nivel) => ({
    nivel,
    label: LABEL_PRIORIDADE[nivel],
    items: list.filter((d) => d.classificacao_risco === nivel)
  })).filter((g) => g.items.length > 0);

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonLoading key={i} variant="kpi" />
          ))}
        </div>
        <div className="space-y-4">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonLoading key={i} variant="card" className="h-40" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <KpiExecutiveCard
          value={list.length}
          label="Ordens Geradas"
          variation="total no período"
          trend="neutral"
          icon={<ClipboardCheck className="w-8 h-8" />}
          accent="blue"
        />
        <KpiExecutiveCard
          value={list.filter((d) => d.classificacao_risco === 'critico' || d.classificacao_risco === 'alto').length}
          label="Alta prioridade"
          variation="crítico ou alto"
          trend="neutral"
          icon={<AlertTriangle className="w-8 h-8" />}
          accent="amber"
        />
        <KpiExecutiveCard
          value={list.length > 0 ? new Set(list.map((d) => d.ordem_responsavel).filter(Boolean)).size : 0}
          label="Gestores"
          variation="responsáveis por ordens"
          trend="neutral"
          icon={<User className="w-8 h-8" />}
          accent="indigo"
        />
        <KpiExecutiveCard
          value="Ativo"
          label="Situação"
          variation="Ordens em acompanhamento"
          trend="neutral"
          icon={<CheckCircle2 className="w-8 h-8" />}
          accent="emerald"
        />
      </motion.div>

      {list.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-[#E2E8F0] border-dashed shadow-sm flex flex-col items-center justify-center py-20 px-8"
        >
          <div className="w-20 h-20 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mb-4">
            <ClipboardCheck className="w-10 h-10 text-[#94A3B8]" />
          </div>
          <h3 className="text-lg font-semibold text-[#0F172A] mb-2">Nenhuma ordem gerada</h3>
          <p className="text-sm text-[#64748B] text-center max-w-sm">
            As ordens preventivas geradas a partir das denúncias aparecerão aqui. Acesse a aba Denúncias e clique em "Gerar Ordem" para uma denúncia aberta ou em análise.
          </p>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {ordensPorPrioridade.map((grupo, gi) => (
            <motion.div
              key={grupo.nivel}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.05 }}
              className="space-y-4"
            >
              <div className="flex items-center gap-3">
                <h3 className="text-base font-semibold text-[#0F172A]">Prioridade {grupo.label}</h3>
                <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#F1F5F9] text-[#64748B]">
                  {grupo.items.length} {grupo.items.length === 1 ? 'ordem' : 'ordens'}
                </span>
              </div>
              <div className="space-y-4">
                {grupo.items.map((d, i) => (
                  <motion.div
                    key={d.protocolo}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: (gi * 0.05) + (i * 0.03) }}
                    className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <div className="p-6 sm:p-8">
                      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-3 mb-3">
                            <span className="font-mono text-sm font-bold text-[#1E3A8A]">{d.protocolo}</span>
                            <RiskBadge level={d.classificacao_risco} />
                            <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-[#16A34A]/15 text-[#16A34A]">
                              Ordem gerada
                            </span>
                          </div>
                          <p className="text-[#0F172A] font-medium">{d.descricao || '-'}</p>
                          {d.latitude != null && d.longitude != null && (
                            <a
                              href={`https://www.google.com/maps?q=${d.latitude},${d.longitude}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-sm text-[#64748B] hover:text-[#1E3A8A] mt-2"
                            >
                              <MapPin className="w-4 h-4" />
                              {formatCoords(d.latitude, d.longitude)}
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                        <div className="lg:w-80 shrink-0 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-5 space-y-4">
                          <div>
                            <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-1 flex items-center gap-1">
                              <FileText className="w-3.5 h-3.5" />
                              De que
                            </p>
                            <p className="text-sm font-medium text-[#0F172A]">{d.ordem_tipo ? labelTipo(d.ordem_tipo) : '-'}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-1 flex items-center gap-1">
                              <User className="w-3.5 h-3.5" />
                              Por quem
                            </p>
                            <p className="text-sm font-medium text-[#0F172A]">{d.ordem_responsavel || '-'}</p>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-1 flex items-center gap-1">
                              <Target className="w-3.5 h-3.5" />
                              Para que
                            </p>
                            <p className="text-sm text-[#0F172A] leading-relaxed">{d.ordem_finalidade || '-'}</p>
                          </div>
                          {d.ordem_gerada_em && (
                            <div className="pt-3 border-t border-[#E2E8F0]">
                              <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-1 flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" />
                                Gerada em
                              </p>
                              <p className="text-sm font-medium text-[#0F172A]">
                                {new Date(d.ordem_gerada_em).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}

function ProtocoloTab() {
  const [tipoIntervencao, setTipoIntervencao] = useState('');
  const [distanciaRede, setDistanciaRede] = useState('');
  const [usoEpi, setUsoEpi] = useState(false);
  const [validacaoTecnica, setValidacaoTecnica] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selo, setSelo] = useState<Selo | null>(null);
  const [protocolos, setProtocolos] = useState<ProtocoloItem[]>([]);
  const [loadingProtocolos, setLoadingProtocolos] = useState(true);
  const [filtroStatus, setFiltroStatus] = useState<string>('');
  const [filtroTipo, setFiltroTipo] = useState<string>('');
  const [buscaId, setBuscaId] = useState('');

  const protocolosFiltrados = protocolos.filter((p) => {
    if (filtroStatus && p.status !== filtroStatus) return false;
    if (filtroTipo && p.tipo_intervencao !== filtroTipo) return false;
    if (buscaId.trim() && !p.id_validacao.toLowerCase().includes(buscaId.trim().toLowerCase())) return false;
    return true;
  });

  const temFiltro = Boolean(filtroStatus || filtroTipo || buscaId.trim());

  const carregarProtocolos = () => {
    setLoadingProtocolos(true);
    fetch(`/api/protocolo/lista`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
    })
      .then((r) => r.json())
      .then((data) => setProtocolos(Array.isArray(data) ? data : []))
      .catch(() => setProtocolos([]))
      .finally(() => setLoadingProtocolos(false));
  };

  useEffect(() => {
    carregarProtocolos();
  }, []);

  const labelIntervencao = (v: string) => TIPOS_INTERVENCAO.find((t) => t.value === v)?.label || v;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setSelo(null);

    try {
      const res = await fetch('/api/protocolo/validar', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}`
        },
        body: JSON.stringify({
          tipo_intervencao: tipoIntervencao,
          distancia_rede: parseFloat(distanciaRede) || 0,
          uso_epi: usoEpi,
          validacao_tecnica: validacaoTecnica
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao validar');

      const appUrl = window.location.origin;
      setSelo({
        ...data,
        url_selo: `${appUrl}/protocolo/verificar/${data.id_validacao}`
      });
      carregarProtocolos();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao validar');
    } finally {
      setLoading(false);
    }
  };

  const statusStyle = (s: string) => {
    if (s === 'APROVADO') return 'bg-[#16A34A]/15 text-[#16A34A] border-[#16A34A]/30';
    if (s === 'REVISÃO') return 'bg-[#F59E0B]/15 text-[#B45309] border-[#F59E0B]/30';
    return 'bg-[#DC2626]/15 text-[#DC2626] border-[#DC2626]/30';
  };

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <KpiExecutiveCard
          value={protocolos.length}
          label="Selos emitidos"
          variation="total de protocolos"
          trend="neutral"
          icon={<ClipboardCheck className="w-8 h-8" />}
          accent="blue"
        />
        <KpiExecutiveCard
          value={protocolos.filter((p) => p.status === 'APROVADO').length}
          label="Aprovados"
          variation="situação controlada"
          trend="neutral"
          icon={<ShieldCheck className="w-8 h-8" />}
          accent="emerald"
        />
        <KpiExecutiveCard
          value={protocolos.filter((p) => p.status === 'REVISÃO').length}
          label="Em revisão"
          variation="requer atenção"
          trend="neutral"
          icon={<AlertTriangle className="w-8 h-8" />}
          accent="amber"
        />
        <KpiExecutiveCard
          value={protocolos.filter((p) => p.status === 'REPROVADO').length}
          label="Reprovados"
          variation="risco elevado"
          trend="neutral"
          icon={<AlertCircle className="w-8 h-8" />}
          accent="neutral"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-6"
      >
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
          <div className="px-6 py-5 border-b border-[#E2E8F0]">
            <h2 className="text-xl font-bold text-[#0F172A]">Checklist Obra — Protocolo Zona Segura</h2>
            <p className="text-sm text-[#64748B] mt-1.5">
              Para obras, podas e manutenções próximas à rede elétrica, a concessionária exige validação prévia. 
              Preencha o formulário abaixo: o sistema gera um selo digital (APROVADO, REVISÃO ou REPROVADO) com QR Code para compartilhar em campo.
            </p>
            <div className="mt-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] inline-block">
              <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">Requisitos mínimos</p>
              <ul className="text-sm text-[#475569] space-y-1">
                <li>• Distância mínima: 3m da rede</li>
                <li>• EPI obrigatório</li>
                <li>• Validação técnica prévia</li>
              </ul>
            </div>
          </div>
        </div>

        {!selo ? (
          <SectionContainer title="Preencher checklist" subtitle="Informe os dados da intervenção para gerar o selo">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-1.5">Tipo de intervenção</label>
                <select
                  value={tipoIntervencao}
                  onChange={(e) => setTipoIntervencao(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition-all"
                  required
                >
                  <option value="">Selecione o tipo</option>
                  {TIPOS_INTERVENCAO.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-1.5">Distância da rede (metros)</label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={distanciaRede}
                  onChange={(e) => setDistanciaRede(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition-all"
                  placeholder="Ex: 3.5"
                  required
                />
                <p className="text-xs text-[#64748B] mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  Mínimo seguro: 3m
                </p>
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E8F0] hover:border-[#CBD5E1] transition-colors cursor-pointer">
                  <input type="checkbox" checked={usoEpi} onChange={(e) => setUsoEpi(e.target.checked)} className="rounded border-[#E2E8F0] w-4 h-4 text-[#1E3A8A] focus:ring-[#1E3A8A]" />
                  <span className="text-sm font-medium text-[#0F172A]">Uso de EPI adequado</span>
                </label>
                <label className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E8F0] hover:border-[#CBD5E1] transition-colors cursor-pointer">
                  <input type="checkbox" checked={validacaoTecnica} onChange={(e) => setValidacaoTecnica(e.target.checked)} className="rounded border-[#E2E8F0] w-4 h-4 text-[#1E3A8A] focus:ring-[#1E3A8A]" />
                  <span className="text-sm font-medium text-[#0F172A]">Validação técnica realizada</span>
                </label>
              </div>

              {error && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-[#DC2626]/10 border border-[#DC2626]/20 text-[#DC2626] text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#2563EB] disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <LoadingSpinner className="w-4 h-4 border-2 border-white/30 border-t-white" />
                    Validando...
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    Finalizar e gerar selo
                  </>
                )}
              </button>
            </form>
          </SectionContainer>
        ) : (
          <SectionContainer title="Selo Digital" subtitle="Validação concluída – compartilhe o QR Code">
            <div className="flex flex-col items-center gap-6 max-w-md mx-auto">
              <div className={`px-5 py-2.5 rounded-xl border-2 font-semibold ${statusStyle(selo.status)}`}>
                {selo.status}
              </div>
              <div className="bg-white border-2 border-[#E2E8F0] rounded-2xl p-5 shadow-sm">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(selo.url_selo)}`}
                  alt="QR Code do Selo"
                  className="w-[160px] h-[160px]"
                />
              </div>
              <div className="text-center space-y-1">
                <p className="text-xs font-medium text-[#64748B] uppercase tracking-wider">ID da validação</p>
                <p className="text-sm font-mono text-[#0F172A] break-all px-2">{selo.id_validacao}</p>
              </div>
              <div className="w-full rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Tipo</span>
                  <span className="font-medium text-[#0F172A]">
                    {TIPOS_INTERVENCAO.find((t) => t.value === selo.dados.tipo_intervencao)?.label || selo.dados.tipo_intervencao}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Distância rede</span>
                  <span className="font-medium text-[#0F172A]">{selo.dados.distancia_rede}m</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">EPI</span>
                  <span className="font-medium text-[#0F172A]">{selo.dados.uso_epi ? 'Sim' : 'Não'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#64748B]">Validação técnica</span>
                  <span className="font-medium text-[#0F172A]">{selo.dados.validacao_tecnica ? 'Sim' : 'Não'}</span>
                </div>
              </div>
              <button
                onClick={() => setSelo(null)}
                className="text-sm font-semibold text-[#1E3A8A] hover:text-[#2563EB] transition-colors"
              >
                Nova validação
              </button>
            </div>
          </SectionContainer>
        )}
      </motion.div>

      {/* Protocolos gerados – lista de selos emitidos */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-[#0F172A] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#1E3A8A]" />
              Protocolos gerados
            </h3>
            <p className="text-sm text-[#64748B] mt-0.5">Selos digitais emitidos pelo Protocolo Zona Segura.</p>
          </div>
        </div>

        {!loadingProtocolos && protocolos.length > 0 && (
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={filtroStatus}
              onChange={(e) => setFiltroStatus(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
            >
              <option value="">Todos os status</option>
              <option value="APROVADO">Aprovado</option>
              <option value="REVISÃO">Em revisão</option>
              <option value="REPROVADO">Reprovado</option>
            </select>
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
            >
              <option value="">Todos os tipos</option>
              {TIPOS_INTERVENCAO.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Buscar por ID..."
              value={buscaId}
              onChange={(e) => setBuscaId(e.target.value)}
              className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] min-w-[180px]"
            />
            {temFiltro && (
              <button
                type="button"
                onClick={() => { setFiltroStatus(''); setFiltroTipo(''); setBuscaId(''); }}
                className="text-sm font-semibold text-[#1E3A8A] hover:text-[#2563EB] transition-colors"
              >
                Limpar filtros
              </button>
            )}
            <span className="text-sm text-[#64748B] ml-auto">
              {protocolosFiltrados.length} de {protocolos.length} protocolos
            </span>
          </div>
        )}

        {loadingProtocolos ? (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8">
            <div className="flex items-center justify-center gap-2 text-[#64748B]">
              <LoadingSpinner className="w-5 h-5 border-2 border-[#E2E8F0] border-t-[#1E3A8A]" />
              Carregando protocolos...
            </div>
          </div>
        ) : protocolos.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] border-dashed p-8 text-center">
            <p className="text-sm text-[#64748B]">Nenhum protocolo gerado ainda. Preencha o checklist acima e clique em &quot;Finalizar e gerar selo&quot; para criar o primeiro.</p>
          </div>
        ) : protocolosFiltrados.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8 text-center">
            <p className="text-sm text-[#64748B]">Nenhum protocolo encontrado com os filtros aplicados.</p>
            <button
              type="button"
              onClick={() => { setFiltroStatus(''); setFiltroTipo(''); setBuscaId(''); }}
              className="mt-4 text-sm font-semibold text-[#1E3A8A] hover:text-[#2563EB] transition-colors"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {protocolosFiltrados.map((p, i) => (
              <motion.a
                key={p.id_validacao}
                href={p.url_selo}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.03 }}
                className="flex flex-col gap-3 p-5 rounded-2xl border border-[#E2E8F0] bg-white hover:shadow-md hover:border-[#1E3A8A]/30 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#64748B] truncate">{p.id_validacao.slice(0, 8)}…</span>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-lg ${p.status === 'APROVADO' ? 'bg-[#16A34A]/15 text-[#16A34A]' : p.status === 'REVISÃO' ? 'bg-[#F59E0B]/15 text-[#F59E0B]' : 'bg-[#DC2626]/15 text-[#DC2626]'}`}>
                    {p.status}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#0F172A]">{labelIntervencao(p.tipo_intervencao)}</p>
                <div className="flex items-center gap-2 text-xs text-[#64748B]">
                  <span>Distância: {formatDecimal(p.distancia_rede, 1)} m</span>
                  <span>•</span>
                  <span>{new Date(p.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#1E3A8A] group-hover:underline">
                  <QrCode className="w-3.5 h-3.5" />
                  Ver selo / QR Code
                </div>
              </motion.a>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
