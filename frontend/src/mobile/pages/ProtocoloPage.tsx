import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Info } from 'lucide-react';
import { MobileButton, MobileCard, MobileInput, MobileHeader } from '../components';

type ProtocoloInfo = {
  protocolo: string;
  status: string;
  classificacao_risco: string;
  descricao?: string;
};

export function ProtocoloPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const protocoloFromState = (location.state as { protocolo?: string })?.protocolo;

  const [protocolo, setProtocolo] = useState(protocoloFromState || '');
  const [data, setData] = useState<ProtocoloInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [consultou, setConsultou] = useState(false);

  useEffect(() => {
    if (protocoloFromState && protocoloFromState.trim()) {
      buscarProtocolo(protocoloFromState);
    }
  }, []);

  const buscarProtocolo = async (p: string) => {
    if (!p.trim()) return;
    setLoading(true);
    setError('');
    setConsultou(true);
    try {
      const res = await fetch(`/api/denuncia/consulta/${encodeURIComponent(p.trim())}`);
      const info = await res.json();
      if (!res.ok) throw new Error(info.error || 'Protocolo não encontrado');
      setData(info);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Protocolo não encontrado');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    buscarProtocolo(protocolo);
  };

  const labelStatus = (s: string) => {
    const map: Record<string, string> = {
      aberta: 'Aberta',
      em_analise: 'Em análise',
      ordem_gerada: 'Ordem gerada',
      concluida: 'Concluída',
    };
    return map[s] || s;
  };

  return (
    <div className="min-h-[600px] flex flex-col bg-white">
      <MobileHeader title="Consultar zona segura" subtitle="Digite o número do protocolo para acompanhar" onBack={() => navigate('/mobile')} />

      <div className="flex-1 px-5 py-6 overflow-y-auto" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="mb-5 p-4 rounded-2xl bg-[#EFF6FF]/60 border border-[#BFDBFE]/60">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
            <div>
              <p className="text-[14px] font-semibold text-[#0F172A] mb-1">Onde pegar o protocolo?</p>
              <p className="text-[13px] text-[#64748B] leading-relaxed">
                Você recebe o número ao <strong className="text-[#1E3A8A]">fazer uma denúncia</strong> (Denunciar risco elétrico) ou quando alguém compartilha com você. O formato é como DEN-2025-00001.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <MobileInput
            label="Número do protocolo"
            value={protocolo}
            onChange={(e) => setProtocolo(e.target.value)}
            placeholder="Ex: DEN-2025-00001"
          />
          <MobileButton
            type="submit"
            fullWidth
            size="lg"
            variant="primary"
            icon={<Search className="w-5 h-5 shrink-0" strokeWidth={2.5} />}
            disabled={loading}
          >
            {loading ? 'Buscando...' : 'Consultar'}
          </MobileButton>

          <p className="text-center text-[13px] text-[#64748B] mt-4">
            Não tem protocolo?{' '}
            <button
              type="button"
              onClick={() => navigate('/mobile/denuncia')}
              className="font-semibold text-[#1E3A8A] underline underline-offset-2"
            >
              Fazer denúncia
            </button>
          </p>
        </form>

        {error && consultou && (
          <div className="mt-5 p-4 rounded-2xl bg-[#DC2626]/10 border border-[#DC2626]/20">
            <p className="text-[15px] font-medium text-[#DC2626]">{error}</p>
          </div>
        )}

        {data && (
          <MobileCard className="mt-6 p-6">
            <p className="text-[12px] font-semibold text-[#64748B] uppercase tracking-wider mb-1">Protocolo</p>
            <p className="text-[22px] font-mono font-bold text-[#1E3A8A] mb-5 tracking-tight">{data.protocolo}</p>

            <div className="space-y-4">
              <div>
                <p className="text-[13px] font-medium text-[#64748B] mb-1.5">Status</p>
                <span className="inline-flex px-3 py-1.5 rounded-xl text-[15px] font-semibold bg-[#F1F5F9] text-[#0F172A]">
                  {labelStatus(data.status)}
                </span>
              </div>
              <div>
                <p className="text-[13px] font-medium text-[#64748B] mb-1.5">Classificação de risco</p>
                <span
                  className={`inline-flex px-3 py-1.5 rounded-xl text-[15px] font-semibold ${
                    data.classificacao_risco === 'critico'
                      ? 'bg-[#DC2626]/15 text-[#DC2626]'
                      : data.classificacao_risco === 'alto'
                      ? 'bg-[#EA580C]/15 text-[#EA580C]'
                      : data.classificacao_risco === 'medio'
                      ? 'bg-[#F59E0B]/15 text-[#F59E0B]'
                      : 'bg-[#16A34A]/15 text-[#16A34A]'
                  }`}
                >
                  {data.classificacao_risco === 'critico' ? 'Crítico' : data.classificacao_risco === 'alto' ? 'Alto' : data.classificacao_risco === 'medio' ? 'Médio' : 'Baixo'}
                </span>
              </div>
              {data.descricao && (
                <div>
                  <p className="text-[13px] font-medium text-[#64748B] mb-1.5">Descrição</p>
                  <p className="text-[15px] text-[#0F172A] leading-relaxed">{data.descricao}</p>
                </div>
              )}
            </div>
          </MobileCard>
        )}
      </div>
    </div>
  );
}
