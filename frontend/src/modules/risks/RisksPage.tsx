import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
  MapPin,
  TrendingDown,
  List,
  ExternalLink,
  Target,
  ChevronDown,
  ChevronUp,
  FileText,
  Filter,
  Search,
  X,
} from 'lucide-react';
import { MAP_CENTER, MAP_DEFAULT_ZOOM, createMarkerIcon } from '../../components/MapaBase';
import { PageHeaderBar, RiskBadge, LoadingSpinner, ViewToggle, SkeletonLoading } from '../../design-system';
import { formatCoords, formatPercent, formatInteger } from '../../utils/format';
import { EVOLUCAO_MENSAL, TOP_ZONAS, VETORES_RISCO } from '../../../../shared/sigpreoData.js';

type RiskZone = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  risk_level: string;
  description: string;
  predicted_incidents: number;
  last_maintenance: string | null;
};

const COR_RISCO: Record<string, string> = {
  critical: '#DC2626',
  high: '#EA580C',
  medium: '#F59E0B',
  low: '#16A34A',
};

function MapController({ center, zoom = MAP_DEFAULT_ZOOM }: { center: [number, number]; zoom?: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

const RISK_ORDER: Record<string, number> = { critical: 0, high: 1, medium: 2, low: 3 };

const RISK_FILTER_OPTIONS = [
  { value: '', label: 'Todos os níveis' },
  { value: 'critical', label: 'Crítico' },
  { value: 'high', label: 'Alto' },
  { value: 'medium', label: 'Médio' },
  { value: 'low', label: 'Baixo' },
];

export function RisksPage() {
  const [zones, setZones] = useState<RiskZone[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'lista' | 'mapa' | 'analise'>('lista');
  const [expandedLista, setExpandedLista] = useState<number | null>(null);
  const [expandedAnalise, setExpandedAnalise] = useState<string | null>(null);
  const [filterNivel, setFilterNivel] = useState('');
  const [filterBusca, setFilterBusca] = useState('');

  const zonasFiltradas = zones.filter((z) => {
    const matchNivel = !filterNivel || z.risk_level === filterNivel;
    const term = filterBusca.trim().toLowerCase();
    const matchBusca = !term || z.name.toLowerCase().includes(term) || z.description.toLowerCase().includes(term);
    return matchNivel && matchBusca;
  });

  const topZonasComDescricao = zonasFiltradas.length > 0
    ? [...zonasFiltradas]
        .sort((a, b) => (RISK_ORDER[a.risk_level] ?? 99) - (RISK_ORDER[b.risk_level] ?? 99))
        .slice(0, 5)
        .map((z, i) => ({
          nome: z.name,
          indice: z.predicted_incidents,
          classificacao: z.risk_level,
          descricao: z.description,
        }))
    : TOP_ZONAS;

  useEffect(() => {
    fetch('/api/risks/zones', {
      headers: { Authorization: `Bearer ${localStorage.getItem('sigpreo_token')}` }
    })
      .then((r) => r.json())
      .then(setZones)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F1F5F9]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-10 py-8">
          <div className="h-14" />
          <div className="space-y-6">
            <SkeletonLoading variant="card" className="h-24" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <SkeletonLoading key={i} variant="card" className="h-32" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1F5F9]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-8 lg:px-10 py-8 space-y-8">
        <PageHeaderBar moduleName="Riscos" referenceDate={new Date().toISOString()}>
          <ViewToggle
            tabs={[
              { id: 'lista', label: 'Lista' },
              { id: 'mapa', label: 'Mapa' },
              { id: 'analise', label: 'Análise' }
            ]}
            active={view}
            onChange={(id) => setView(id as typeof view)}
          />
        </PageHeaderBar>

        {/* Filtros */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
            <div className="flex items-center gap-2 shrink-0">
              <Filter className="w-5 h-5 text-[#64748B]" />
              <span className="text-sm font-semibold text-[#0F172A]">Filtros</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center flex-1">
              <select
                value={filterNivel}
                onChange={(e) => setFilterNivel(e.target.value)}
                className="px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-sm bg-white text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition-all"
              >
                {RISK_FILTER_OPTIONS.map((opt) => (
                  <option key={opt.value || 'all'} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <div className="relative flex-1 min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                <input
                  type="text"
                  placeholder="Buscar por nome ou descrição..."
                  value={filterBusca}
                  onChange={(e) => setFilterBusca(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#E2E8F0] text-sm placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] transition-all"
                />
                {filterBusca && (
                  <button
                    onClick={() => setFilterBusca('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#64748B] transition-colors"
                    aria-label="Limpar busca"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              {(filterNivel || filterBusca) && (
                <button
                  onClick={() => { setFilterNivel(''); setFilterBusca(''); }}
                  className="text-sm font-medium text-[#64748B] hover:text-[#1E3A8A] transition-colors shrink-0"
                >
                  Limpar filtros
                </button>
              )}
            </div>
            <span className="text-xs text-[#64748B] shrink-0">
              {zonasFiltradas.length} de {zones.length} zona{zones.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'lista' && (
            <motion.div
              key="lista"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              {zonasFiltradas.length === 0 ? (
                <div className="bg-white rounded-2xl border border-[#E2E8F0] border-dashed shadow-sm flex flex-col items-center justify-center py-20 px-8">
                  <div className="w-20 h-20 rounded-2xl bg-[#F1F5F9] flex items-center justify-center mb-4">
                    <List className="w-10 h-10 text-[#94A3B8]" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0F172A] mb-2">
                    {zones.length === 0 ? 'Nenhuma zona cadastrada' : 'Nenhum resultado'}
                  </h3>
                  <p className="text-sm text-[#64748B] text-center max-w-sm">
                    {zones.length === 0
                      ? 'As zonas de risco monitoradas aparecerão aqui quando houver dados disponíveis.'
                      : 'Nenhuma zona corresponde aos filtros selecionados.'}
                  </p>
                </div>
              ) : (
                zonasFiltradas.map((zone, i) => {
                  const isExpanded = expandedLista === zone.id;
                  return (
                    <motion.div
                      key={zone.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                    >
                      <div className="p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <div
                                className="w-2 h-2 rounded-full shrink-0"
                                style={{ backgroundColor: COR_RISCO[zone.risk_level] || '#64748B' }}
                              />
                              <h3 className="font-bold text-[#0F172A] text-lg">{zone.name}</h3>
                              <RiskBadge level={zone.risk_level} />
                            </div>
                            <p className={`text-[#475569] text-sm leading-relaxed mt-1 ${!isExpanded ? 'line-clamp-2' : ''}`}>
                              {zone.description}
                            </p>
                            {!isExpanded && (
                              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-[#64748B]">
                                <span className="tabular-nums">
                                  {formatCoords(Number(zone.latitude), Number(zone.longitude))}
                                </span>
                                <span>~{zone.predicted_incidents} incidentes/ano</span>
                                {zone.last_maintenance && (
                                  <span>Manutenção: {new Date(zone.last_maintenance).toLocaleDateString('pt-BR')}</span>
                                )}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => setExpandedLista(isExpanded ? null : zone.id)}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold hover:bg-[#2563EB] transition-colors"
                            >
                              <FileText className="w-4 h-4" />
                              {isExpanded ? 'Ocultar' : 'Ver detalhes'}
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                            <a
                              href={`https://www.google.com/maps?q=${zone.latitude},${zone.longitude}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E2E8F0] text-[#64748B] text-sm font-medium hover:bg-[#F8FAFC] hover:border-[#CBD5E1] transition-colors"
                              title="Abrir no Google Maps"
                            >
                              <ExternalLink className="w-4 h-4" />
                              Mapa
                            </a>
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
                                <h4 className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">Descrição completa</h4>
                                <p className="text-[#0F172A] text-sm leading-relaxed mb-4">{zone.description}</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                                  <div>
                                    <span className="text-[#64748B]">Coordenadas:</span>
                                    <span className="ml-2 font-mono tabular-nums text-[#0F172A]">
                                      {formatCoords(Number(zone.latitude), Number(zone.longitude))}
                                    </span>
                                  </div>
                                  <div>
                                    <span className="text-[#64748B]">Incidentes previstos:</span>
                                    <span className="ml-2 font-semibold text-[#0F172A]">~{zone.predicted_incidents}/ano</span>
                                  </div>
                                  {zone.last_maintenance && (
                                    <div>
                                      <span className="text-[#64748B]">Última manutenção:</span>
                                      <span className="ml-2 font-medium text-[#0F172A]">
                                        {new Date(zone.last_maintenance).toLocaleDateString('pt-BR')}
                                      </span>
                                    </div>
                                  )}
                                </div>
                                <a
                                  href={`https://www.google.com/maps?q=${zone.latitude},${zone.longitude}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 mt-2 text-sm font-medium text-[#1E3A8A] hover:text-[#2563EB]"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                  Abrir no Google Maps
                                </a>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  );
                })
              )}
            </motion.div>
          )}

          {view === 'mapa' && (
            <motion.div
              key="mapa"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#1E3A8A]" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0F172A]">Zonas de risco no mapa</h2>
                  <p className="text-sm text-[#64748B]">{zonasFiltradas.length} zona(s) {filterNivel || filterBusca ? '(filtradas)' : 'monitorada(s)'}</p>
                </div>
              </div>
              <div className="h-[520px] bg-[#F8FAFC]">
                <MapContainer center={MAP_CENTER} zoom={MAP_DEFAULT_ZOOM} className="w-full h-full" style={{ background: '#F8FAFC' }}>
                  <MapController center={MAP_CENTER} zoom={MAP_DEFAULT_ZOOM} />
                  <TileLayer attribution='&copy; OSM' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  {zonasFiltradas.map((zone) => (
                    <Marker
                      key={zone.id}
                      position={[Number(zone.latitude), Number(zone.longitude)]}
                      icon={createMarkerIcon(COR_RISCO[zone.risk_level] || '#64748b', 22)}
                    >
                      <Popup>
                        <div className="min-w-[220px] p-1">
                          <p className="font-semibold text-[#0F172A]">{zone.name}</p>
                          <p className="text-sm text-[#64748B] mt-1">{zone.description}</p>
                          <div className="mt-2 flex flex-wrap gap-2 items-center">
                            <RiskBadge level={zone.risk_level} />
                            <span className="text-xs text-[#64748B]">~{zone.predicted_incidents}/ano</span>
                          </div>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </motion.div>
          )}

          {view === 'analise' && (
            <motion.div
              key="analise"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
                <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
                  <div className="px-6 py-5 border-b border-[#E2E8F0]">
                    <h2 className="text-lg font-bold text-[#0F172A]">Top 5 zonas por índice</h2>
                    <p className="text-sm text-[#64748B] mt-1">Prioridade de monitoramento – clique para ver detalhes</p>
                  </div>
                  <div className="p-6 space-y-3">
                    {topZonasComDescricao.map((z: { nome: string; indice: number; classificacao: string; descricao: string }, i: number) => {
                      const isExpanded = expandedAnalise === z.nome;
                      const hasDescricao = z.descricao && z.descricao.trim().length > 0;
                      return (
                        <div
                          key={`${z.nome}-${i}`}
                          className={`rounded-xl border transition-colors ${
                            isExpanded ? 'border-[#1E3A8A]/30 bg-[#F8FAFC]' : 'border-transparent hover:bg-[#F8FAFC]'
                          }`}
                        >
                          <button
                            onClick={() => hasDescricao && setExpandedAnalise(isExpanded ? null : z.nome)}
                            className={`w-full flex items-center justify-between gap-4 py-3 px-4 text-left ${!hasDescricao ? 'cursor-default' : ''}`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#1E3A8A]/10 text-[#1E3A8A] text-sm font-bold tabular-nums shrink-0">
                                {i + 1}
                              </span>
                              <span className="font-medium text-[#0F172A] truncate">{z.nome}</span>
                              {hasDescricao && (
                                <ChevronDown className={`w-4 h-4 text-[#94A3B8] shrink-0 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                              )}
                            </div>
                            <div className="flex items-center gap-3 shrink-0">
                              <span className="text-sm font-semibold text-[#64748B] tabular-nums">
                                {typeof z.indice === 'number' ? `~${z.indice} incid./ano` : `Índice ${z.indice}`}
                              </span>
                              <RiskBadge level={z.classificacao} label={z.classificacao} />
                            </div>
                          </button>
                          <AnimatePresence>
                            {isExpanded && hasDescricao && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="px-4 pb-4 pt-0">
                                  <div className="rounded-lg bg-white/80 border border-[#E2E8F0] p-4">
                                    <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-2">Descrição do local</p>
                                    <p className="text-sm text-[#0F172A] leading-relaxed">{z.descricao}</p>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
                  <div className="px-6 py-5 border-b border-[#E2E8F0]">
                    <h2 className="text-lg font-bold text-[#0F172A]">Principais vetores de risco</h2>
                    <p className="text-sm text-[#64748B] mt-1">Identificação por tipologia</p>
                  </div>
                  <div className="p-6 space-y-4">
                    {VETORES_RISCO.map((v) => (
                      <div key={v.label} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-[#0F172A] font-medium pr-2">{v.label}</span>
                          <span className="font-bold text-[#1E3A8A] tabular-nums shrink-0">{v.pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#E2E8F0]/60 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${v.pct}%` }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: v.color }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
                <div className="px-6 py-5 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#16A34A]/10 flex items-center justify-center">
                      <TrendingDown className="w-5 h-5 text-[#16A34A]" />
                    </div>
                    <div>
                      <h2 className="text-lg font-bold text-[#0F172A]">Evolução mensal de ocorrências</h2>
                      <p className="text-sm text-[#64748B]">Ciclo monitorado</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#16A34A]/10 border border-[#16A34A]/20">
                    <span className="text-sm font-semibold text-[#16A34A]">
                      −{formatPercent((1 - EVOLUCAO_MENSAL[EVOLUCAO_MENSAL.length - 1].valor / EVOLUCAO_MENSAL[0].valor) * 100)}
                    </span>
                    <span className="text-xs text-[#64748B]">redução acumulada</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="h-44 flex items-end gap-1.5">
                    {EVOLUCAO_MENSAL.map((e: { mes: string; valor: number }) => {
                      const maxVal = Math.max(...EVOLUCAO_MENSAL.map((x: { mes: string; valor: number }) => x.valor));
                      const minVal = Math.min(...EVOLUCAO_MENSAL.map((x: { mes: string; valor: number }) => x.valor));
                      const range = maxVal - minVal || 1;
                      const barHeightPx = Math.round(24 + ((e.valor - minVal) / range) * 120);
                      return (
                        <div key={e.mes} className="flex-1 flex flex-col items-center gap-2 group">
                          <span className="text-xs font-bold text-[#1E3A8A] tabular-nums">{formatInteger(e.valor)}</span>
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-[#1E3A8A] to-[#2563EB] hover:from-[#1E3A8A] hover:to-[#3B82F6] transition-all min-h-[12px]"
                            style={{ height: `${barHeightPx}px` }}
                            title={`${e.mes}: ${e.valor} ocorrências`}
                          />
                          <span className="text-[10px] font-medium text-[#64748B]">{e.mes}</span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-sm text-[#64748B] mt-4 flex items-start gap-2">
                    <Target className="w-4 h-4 shrink-0 mt-0.5 text-[#16A34A]" />
                    <span>
                      A tendência de queda indica correlação positiva entre monitoramento ativo, engajamento cidadão e atuação preventiva estruturada.
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
