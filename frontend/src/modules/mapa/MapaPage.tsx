import { useEffect, useState, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
// @ts-ignore
import 'leaflet.heat';

import { MAP_CENTER, MAP_DEFAULT_ZOOM, createMarkerIcon } from '../../components/MapaBase';
import { ChoroplethMap } from '../../components/ChoroplethMap';
import { PageHeaderBar, SectionContainer, LoadingSpinner } from '../../design-system';
import { formatDecimal, formatInteger, formatPercentSigned } from '../../utils/format';
import { VARIACAO_POR_ESTADO, MAPA_IMRE } from '../../../../shared/sigpreoData.js';

type PontoIMRE = {
  id: number;
  nome: string;
  latitude: number;
  longitude: number;
  imre: number;
  classificacao: string;
  ocorrencias: number;
  status: string;
};

type RiskZone = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  risk_level: string;
  description: string;
  predicted_incidents: number;
};

const COR_IMRE: Record<string, string> = {
  BAIXO: '#059669',
  MÉDIO: '#d97706',
  CRÍTICO: '#dc2626'
};

const COR_RISCO: Record<string, string> = {
  critical: '#dc2626',
  high: '#ea580c',
  medium: '#d97706',
  low: '#059669'
};

function HeatmapLayer({ pontos }: { pontos: PontoIMRE[] }) {
  const map = useMap();
  const heatRef = useRef<L.Layer | null>(null);

  useEffect(() => {
    if (!map || !pontos.length) return;
    const heatData = pontos.map((p) => [p.latitude, p.longitude, Math.min(p.imre / 5, 1)] as [number, number, number]);
    heatRef.current = (L as any).heatLayer(heatData, {
      radius: 35,
      blur: 25,
      maxZoom: 15,
      gradient: { 0.2: '#22c55e', 0.5: '#eab308', 1: '#dc2626' }
    }).addTo(map);
    return () => {
      if (heatRef.current) map.removeLayer(heatRef.current);
    };
  }, [map, pontos]);

  return null;
}

function MapController({ center, zoom = MAP_DEFAULT_ZOOM }: { center: [number, number]; zoom?: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

type ViewMode = 'imre' | 'zonas' | 'ambos' | 'variacao';

export function MapaPage() {
  const [pontos, setPontos] = useState<PontoIMRE[]>([]);
  const [zonas, setZonas] = useState<RiskZone[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<ViewMode>('variacao');
  const [periodo, setPeriodo] = useState('30');
  const [classificacao, setClassificacao] = useState('');
  const [heatmapVisible, setHeatmapVisible] = useState(true);

  useEffect(() => {
    if (viewMode === 'variacao') {
      setLoading(false);
      setPontos([]);
      setZonas([]);
      return;
    }

    const token = localStorage.getItem('sigpreo_token');
    const headers = { Authorization: `Bearer ${token}` };

    const load = async () => {
      setLoading(true);
      try {
        if (viewMode === 'imre' || viewMode === 'ambos') {
          const params = new URLSearchParams();
          if (periodo) params.set('periodo', periodo);
          if (classificacao) params.set('classificacao', classificacao);
          const r = await fetch(`/api/mapa/dashboard?${params}`, { headers });
          const d = await r.json();
          setPontos(d.pontos || []);
        } else {
          setPontos([]);
        }

        if (viewMode === 'zonas' || viewMode === 'ambos') {
          const r = await fetch('/api/risks/zones', { headers });
          const z = await r.json();
          setZonas(Array.isArray(z) ? z : []);
        } else {
          setZonas([]);
        }
      } catch (e) {
        console.error(e);
        setPontos([]);
        setZonas([]);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [viewMode, periodo, classificacao]);

  const showHeatmap = heatmapVisible && pontos.length > 0 && (viewMode === 'imre' || viewMode === 'ambos');

  // Vista de variação por estado (coroplético, estilo da imagem)
  if (viewMode === 'variacao') {
    return (
      <div className="space-y-6">
        <PageHeaderBar moduleName="Mapa" referenceDate={new Date().toISOString()} />
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-card overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E2E8F0]">
            <h2 className="text-xl font-semibold text-[#0F172A]">Variação do IMRE por estado</h2>
            <p className="text-sm text-[#64748B] mt-0.5">
              12 estados Energisa registraram redução no índice de risco em 2025
            </p>
          </div>
          <div className="p-4 flex flex-wrap gap-4 items-center border-b border-[#E2E8F0] bg-[#F8FAFC]/50">
            <span className="text-sm font-medium text-[#64748B]">Brasil</span>
            <div className="flex gap-3">
              <div className="px-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <span className="text-xs text-[#64748B] block">2024</span>
                <span className="text-lg font-semibold text-[#0F172A]">{MAPA_IMRE.ano2024.toLocaleString('pt-BR')}</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-[#1E3A8A] text-white">
                <span className="text-xs text-white/80 block">2025</span>
                <span className="text-lg font-semibold">{MAPA_IMRE.ano2025.toLocaleString('pt-BR')}</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-[#16A34A]/15 border border-[#16A34A]/30">
                <span className="text-xs text-[#64748B] block">Variação</span>
                <span className="text-lg font-semibold text-[#16A34A]">{formatPercentSigned(MAPA_IMRE.variacao)}</span>
              </div>
            </div>
          </div>
          <ChoroplethMap
            dataPorEstado={VARIACAO_POR_ESTADO}
            height="560px"
            showLegend={true}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeaderBar
        moduleName="Mapa"
        referenceDate={new Date().toISOString()}
      >
        <div className="flex flex-wrap gap-3 items-center">
          <select
            value={viewMode}
            onChange={(e) => setViewMode(e.target.value as ViewMode)}
            className="px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm bg-white text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          >
            <option value="variacao">Variação por estado</option>
            <option value="imre">IMRE (municípios)</option>
            <option value="zonas">Zonas de risco</option>
            <option value="ambos">Ambos</option>
          </select>
          {(viewMode === 'imre' || viewMode === 'ambos') && (
            <>
              <select
                value={periodo}
                onChange={(e) => setPeriodo(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm bg-white text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
              >
                <option value="">Período: todos</option>
                <option value="7">7 dias</option>
                <option value="30">30 dias</option>
                <option value="90">90 dias</option>
              </select>
              <select
                value={classificacao}
                onChange={(e) => setClassificacao(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#E2E8F0] text-sm bg-white text-[#0F172A] focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
              >
                <option value="">Risco: todos</option>
                <option value="BAIXO">Baixo</option>
                <option value="MÉDIO">Médio</option>
                <option value="CRÍTICO">Crítico</option>
              </select>
              <label className="flex items-center gap-2 text-sm text-[#64748B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={heatmapVisible}
                  onChange={(e) => setHeatmapVisible(e.target.checked)}
                  className="rounded border-[#E2E8F0]"
                />
                Heatmap
              </label>
            </>
          )}
        </div>
      </PageHeaderBar>

      <SectionContainer noPadding>
        {loading ? (
          <div className="h-[560px] flex items-center justify-center bg-[#F8FAFC]">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="h-[560px] bg-[#E2E8F0] rounded-b-2xl overflow-hidden">
            <MapContainer center={MAP_CENTER} zoom={MAP_DEFAULT_ZOOM} className="w-full h-full" style={{ background: '#E2E8F0' }}>
              <MapController center={MAP_CENTER} zoom={MAP_DEFAULT_ZOOM} />
              <TileLayer attribution='&copy; OSM' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              {showHeatmap && <HeatmapLayer pontos={pontos} />}

              {pontos.map((p) => (
                <Marker key={`imre-${p.id}`} position={[p.latitude, p.longitude]} icon={createMarkerIcon(COR_IMRE[p.classificacao] || '#64748b')}>
                  <Popup>
                    <div className="min-w-[220px] p-1">
                      <h3 className="font-semibold text-slate-900 text-base">{p.nome}</h3>
                      <p className="text-xs text-slate-500 mb-2">IMRE</p>
                      <div className="space-y-1.5 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Índice</span>
                          <span className="font-medium">{formatDecimal(p.imre)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Ocorrências</span>
                          <span className="font-medium">{formatInteger(p.ocorrencias)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Status</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            p.status === 'crítico' ? 'bg-red-100 text-red-700' : p.status === 'alerta' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {p.status === 'crítico' ? 'Crítico' : p.status === 'alerta' ? 'Alerta' : 'Normal'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {zonas.map((z) => (
                <Marker
                  key={`zone-${z.id}`}
                  position={[Number(z.latitude), Number(z.longitude)]}
                  icon={createMarkerIcon(COR_RISCO[z.risk_level] || '#64748b', 22)}
                >
                  <Popup>
                    <div className="min-w-[200px]">
                      <p className="font-semibold text-slate-900">{z.name}</p>
                      <p className="text-sm text-slate-600 mt-0.5">{z.description}</p>
                      <div className="mt-2 flex gap-2 text-xs">
                        <span className="px-1.5 py-0.5 rounded capitalize" style={{ background: `${COR_RISCO[z.risk_level] || '#64748b'}30`, color: COR_RISCO[z.risk_level] || '#64748b' }}>
                          {z.risk_level}
                        </span>
                        <span className="text-slate-500">~{z.predicted_incidents}/ano</span>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        )}
      </SectionContainer>

      <div className="flex flex-wrap gap-6 text-sm text-[#64748B]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500" />
          <span>Baixo</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500" />
          <span>Médio</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <span>Crítico</span>
        </div>
      </div>
    </div>
  );
}
