import { useState } from 'react';
import { KpiCard, PageHeaderBar, SectionContainer, DataCard } from '../../design-system';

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
  { value: 'emergencia', label: 'Emergência' }
];

export function ChecklistObraPage() {
  const [tipoIntervencao, setTipoIntervencao] = useState('');
  const [distanciaRede, setDistanciaRede] = useState('');
  const [usoEpi, setUsoEpi] = useState(false);
  const [validacaoTecnica, setValidacaoTecnica] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selo, setSelo] = useState<Selo | null>(null);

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
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao validar');
    } finally {
      setLoading(false);
    }
  };

  const statusStyle = (s: string) => {
    if (s === 'APROVADO') return 'bg-emerald-100 text-emerald-800 border-emerald-300';
    if (s === 'REVISÃO') return 'bg-amber-100 text-amber-800 border-amber-300';
    return 'bg-red-100 text-red-800 border-red-300';
  };

  return (
    <div className="space-y-6">
      <PageHeaderBar moduleName="Protocolo Zona Segura" referenceDate={new Date().toISOString()} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title="Protocolos Emitidos" value="326" subtitle="protocolos aplicados" />
        <KpiCard title="Microtreinamentos" value="3.842" subtitle="visualizações qualificadas" />
        <KpiCard title="Redução nas Zonas" value="−18%" subtitle="em 6 meses" variant="positive" />
        <KpiCard title="Situação" value="Monitoramento ativo" />
      </div>

      <DataCard className="border-[#2563EB]/30 bg-[#2563EB]/5" bordered>
        <div className="p-5">
          <h2 className="font-semibold text-[#0F172A] mb-2">Canal Preventivo SIGPREO</h2>
          <p className="text-[#0F172A] text-sm mb-1">Vai realizar atividade próxima à rede elétrica?</p>
          <p className="text-[#64748B] text-xs">Preencha o checklist abaixo. Resultado: Situação Controlada ou Risco Elevado – acionamento imediato da concessionária.</p>
        </div>
      </DataCard>

      {!selo ? (
        <SectionContainer title="Checklist Obra">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tipo de intervenção</label>
              <select
                value={tipoIntervencao}
                onChange={(e) => setTipoIntervencao(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Selecione</option>
                {TIPOS_INTERVENCAO.map((t) => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Distância da rede (metros)</label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={distanciaRede}
                onChange={(e) => setDistanciaRede(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Ex: 3.5"
                required
              />
              <p className="text-xs text-slate-500 mt-0.5">Mínimo seguro: 3m (atividades comuns) / 5m (obras e manutenções) – NBR 15688:2012</p>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="epi" checked={usoEpi} onChange={(e) => setUsoEpi(e.target.checked)} className="rounded border-slate-300" />
              <label htmlFor="epi" className="text-sm font-medium text-slate-700">Uso de EPI adequado (NR-10)</label>
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="validacao" checked={validacaoTecnica} onChange={(e) => setValidacaoTecnica(e.target.checked)} className="rounded border-slate-300" />
              <label htmlFor="validacao" className="text-sm font-medium text-slate-700">Validação técnica realizada</label>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-60 transition-colors"
            >
              {loading ? 'Validando...' : 'Finalizar e gerar selo'}
            </button>
          </form>
        </SectionContainer>
      ) : (
        <SectionContainer title="Selo Digital">
          <div className="flex flex-col items-center gap-4">
            <div className={`px-4 py-2 rounded-lg border-2 font-semibold ${statusStyle(selo.status)}`}>
              {selo.status}
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-4">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(selo.url_selo)}`}
                alt="QR Code"
                className="w-[150px] h-[150px]"
              />
            </div>
            <div className="text-center space-y-1">
              <p className="text-xs text-slate-500">ID da validação</p>
              <p className="text-sm font-mono text-slate-700 break-all">{selo.id_validacao}</p>
            </div>
            <div className="w-full pt-4 border-t border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Tipo</span>
                <span className="text-slate-700">
                  {TIPOS_INTERVENCAO.find((t) => t.value === selo.dados.tipo_intervencao)?.label || selo.dados.tipo_intervencao}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Distância rede</span>
                <span className="text-slate-700">{selo.dados.distancia_rede}m</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">EPI</span>
                <span className="text-slate-700">{selo.dados.uso_epi ? 'Sim' : 'Não'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Validação técnica</span>
                <span className="text-slate-700">{selo.dados.validacao_tecnica ? 'Sim' : 'Não'}</span>
              </div>
            </div>
            <button onClick={() => setSelo(null)} className="text-sm text-blue-600 hover:text-blue-700">
              Nova validação
            </button>
          </div>
        </SectionContainer>
      )}
    </div>
  );
}
