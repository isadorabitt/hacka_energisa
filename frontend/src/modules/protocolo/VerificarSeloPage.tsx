import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { SectionContainer, RiskBadge, LoadingSpinner } from '../../design-system';

type Validacao = {
  id_validacao: string;
  status: string;
  tipo_intervencao: string;
  distancia_rede: number;
  uso_epi: boolean;
  validacao_tecnica: boolean;
  created_at: string;
};

export function VerificarSeloPage() {
  const { id } = useParams<{ id: string }>();
  const [data, setData] = useState<Validacao | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    fetch(`/api/protocolo/verificar/${id}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('Não encontrado'))))
      .then(setData)
      .catch(() => setError('Validação não encontrada'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
        <SectionContainer className="max-w-sm">
          <p className="text-red-600 font-medium text-center">{error || 'Validação não encontrada'}</p>
        </SectionContainer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <SectionContainer className="max-w-sm w-full">
        <div className="text-center mb-6">
          <img src="/logo.png" alt="SIGPREO" className="h-12 mx-auto mb-4" />
          <p className="text-slate-500 text-sm">Verificação de Selo Digital</p>
        </div>

        <div className="flex justify-center mb-6">
          <RiskBadge level={data.status} size="md" />
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">ID</span>
            <span className="font-mono text-slate-700 text-xs break-all">{data.id_validacao}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Tipo</span>
            <span className="text-slate-700 capitalize">{data.tipo_intervencao?.replace('_', ' ') || '-'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Distância rede</span>
            <span className="text-slate-700">{data.distancia_rede ?? '-'}m</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">EPI</span>
            <span className="text-slate-700">{data.uso_epi ? 'Sim' : 'Não'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Validação técnica</span>
            <span className="text-slate-700">{data.validacao_tecnica ? 'Sim' : 'Não'}</span>
          </div>
          {data.created_at && (
            <div className="flex justify-between pt-2 border-t border-slate-100">
              <span className="text-slate-500">Data</span>
              <span className="text-slate-700">
                {new Date(data.created_at).toLocaleDateString('pt-BR')}
              </span>
            </div>
          )}
        </div>
      </SectionContainer>
    </div>
  );
}
