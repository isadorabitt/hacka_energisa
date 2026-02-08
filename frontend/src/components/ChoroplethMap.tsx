import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import { formatPercentSigned } from '../utils/format';
import type { GeoJsonObject } from 'geojson';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const NAME_TO_UF: Record<string, string> = {
  Acre: 'AC', Alagoas: 'AL', Amazonas: 'AM', Amapá: 'AP', Bahia: 'BA',
  Ceará: 'CE', 'Distrito Federal': 'DF', 'Espírito Santo': 'ES', Goiás: 'GO',
  Maranhão: 'MA', 'Minas Gerais': 'MG', 'Mato Grosso do Sul': 'MS',
  'Mato Grosso': 'MT', Pará: 'PA', Paraíba: 'PB', Pernambuco: 'PE',
  Piauí: 'PI', Paraná: 'PR', 'Rio de Janeiro': 'RJ', 'Rio Grande do Norte': 'RN',
  Rondônia: 'RO', Roraima: 'RR', 'Rio Grande do Sul': 'RS',
  'Santa Catarina': 'SC', Sergipe: 'SE', 'São Paulo': 'SP', Tocantins: 'TO',
};

export type EstadoVariacao = Record<string, number>;

function getColor(variacao: number): string {
  if (variacao < -20) return '#16A34A';
  if (variacao < -10) return '#4ADE80';
  if (variacao < 0) return '#86EFAC';
  if (variacao === 0) return '#F8FAFC';
  if (variacao <= 10) return '#FDE68A';
  if (variacao <= 30) return '#F59E0B';
  return '#DC2626';
}

type ChoroplethMapProps = {
  dataPorEstado: EstadoVariacao;
  center?: [number, number];
  zoom?: number;
  height?: string;
  showLegend?: boolean;
};

export function ChoroplethMap({
  dataPorEstado,
  center = [-14.235, -51.925],
  zoom = 4,
  height = '480px',
  showLegend = true,
}: ChoroplethMapProps) {
  const [geojson, setGeojson] = useState<GeoJsonObject | null>(null);

  useEffect(() => {
    fetch('/brazil-states.geojson')
      .then((r) => r.json())
      .then((d) => setGeojson(d as GeoJsonObject))
      .catch(console.error);
  }, []);

  const style = (feature?: { properties?: { name?: string } }) => {
    if (!feature?.properties) return { fillColor: '#E2E8F0', fillOpacity: 0.8, weight: 1, color: '#94A3B8' };
    const name = feature.properties.name as string;
    const uf = NAME_TO_UF[name] || name;
    const variacao = dataPorEstado[uf] ?? dataPorEstado[name] ?? 0;
    return {
      fillColor: getColor(variacao),
      fillOpacity: 0.85,
      weight: 1.5,
      color: '#64748B',
    };
  };

  const onEachFeature = (feature: { properties?: { name?: string } }, layer: L.Layer) => {
    const name = feature.properties?.name as string;
    const uf = NAME_TO_UF[name] || name;
    const variacao = dataPorEstado[uf] ?? dataPorEstado[name] ?? 0;
    const label = `<div class="choropleth-tooltip-content"><strong>${name}</strong><br/><span>${uf}: ${formatPercentSigned(variacao)}</span></div>`;
    (layer as L.Polygon).bindTooltip(label, {
      permanent: false,
      direction: 'center',
      className: 'choropleth-label',
    });
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white">
      <div className="relative">
        {showLegend && (
          <div className="absolute top-5 left-5 z-[1000] bg-white rounded-xl px-5 py-4 shadow-lg border border-[#E2E8F0]">
            <p className="text-sm font-bold text-[#0F172A] mb-3">Variação no mapa</p>
            <div className="h-4 w-48 rounded-lg overflow-hidden flex">
              <div className="flex-1 bg-[#16A34A]" />
              <div className="flex-1 bg-[#86EFAC]" />
              <div className="flex-1 bg-[#F8FAFC]" />
              <div className="flex-1 bg-[#FDE68A]" />
              <div className="flex-1 bg-[#F59E0B]" />
              <div className="flex-1 bg-[#DC2626]" />
            </div>
            <div className="flex justify-between text-sm font-medium text-[#475569] mt-2">
              <span>-50%</span>
              <span>0</span>
              <span>+50%</span>
            </div>
          </div>
        )}
        <MapContainer
          center={center}
          zoom={zoom}
          className="w-full"
          style={{ height, background: '#F8FAFC' }}
          zoomControl={true}
        >
          <TileLayer
            attribution='&copy; OSM &copy; CARTO'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/light_nolabels/{z}/{x}/{y}.png"
            subdomains="abcd"
          />
          {geojson && (
            <GeoJSON
              key={JSON.stringify(dataPorEstado)}
              data={geojson}
              style={style}
              onEachFeature={onEachFeature}
            />
          )}
        </MapContainer>
      </div>

      {showLegend && (
        <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] px-6 py-4 pr-40">
          <p className="text-xs font-semibold text-[#64748B] uppercase tracking-wider mb-3">O que significam as cores</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded shrink-0" style={{ backgroundColor: '#16A34A' }} />
              <span className="text-[#0F172A]">Redução acima de 20%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded shrink-0" style={{ backgroundColor: '#86EFAC' }} />
              <span className="text-[#0F172A]">Redução até 20%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded shrink-0 border border-[#E2E8F0]" style={{ backgroundColor: '#F8FAFC' }} />
              <span className="text-[#0F172A]">Sem variação</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded shrink-0" style={{ backgroundColor: '#FDE68A' }} />
              <span className="text-[#0F172A]">Aumento até 10%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded shrink-0" style={{ backgroundColor: '#F59E0B' }} />
              <span className="text-[#0F172A]">Aumento até 30%</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded shrink-0" style={{ backgroundColor: '#DC2626' }} />
              <span className="text-[#0F172A]">Aumento acima de 30%</span>
            </div>
          </div>
          <p className="text-xs text-[#64748B] mt-2">
            A variação compara o índice de risco do estado em 2025 versus 2024. Verde indica melhoria; vermelho indica piora.
          </p>
        </div>
      )}
    </div>
  );
}
