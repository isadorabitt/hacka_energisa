import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { SectionContainer, RiskBadge } from '../../design-system';
import { formatCoords } from '../../utils/format';

type Resultado = {
  protocolo: string;
  classificacao_risco: string;
  status: string;
  mensagem: string;
};

export function DenunciaPage() {
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoError, setGeoError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const obterGeo = () => {
    setGeoError('');
    if (!navigator.geolocation) {
      setGeoError('Geolocalização não suportada');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setCoords({ lat: p.coords.latitude, lng: p.coords.longitude });
      },
      () => setGeoError('Não foi possível obter localização')
    );
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f && f.type.startsWith('image/')) {
      setImagem(f);
      setPreview(URL.createObjectURL(f));
    } else {
      setImagem(null);
      setPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    setResultado(null);

    try {
      const form = new FormData();
      form.append('descricao', descricao);
      if (coords) {
        form.append('latitude', String(coords.lat));
        form.append('longitude', String(coords.lng));
      }
      if (imagem) form.append('imagem', imagem);

      const res = await fetch('/api/denuncia', {
        method: 'POST',
        body: form
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao enviar');

      setResultado({
        protocolo: data.protocolo,
        classificacao_risco: data.classificacao_risco,
        status: data.status,
        mensagem: data.mensagem || 'Denúncia registrada com sucesso.'
      });
      setDescricao('');
      setImagem(null);
      setPreview(null);
      setCoords(null);
      if (fileRef.current) fileRef.current.value = '';
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar denúncia');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-6">
          <img src="/logo.png" alt="SIGPREO" className="h-14 mx-auto mb-3" />
          <h1 className="text-lg font-semibold text-slate-900">Canal Comunitário</h1>
          <p className="text-slate-500 text-sm">Reporte riscos na rede elétrica</p>
          <Link to="/mobile" className="inline-block mt-2 text-sm text-blue-600 hover:text-blue-700">
            Abrir app mobile →
          </Link>
        </div>

        {!resultado ? (
          <form onSubmit={handleSubmit}>
            <SectionContainer>
            <div className="space-y-4">
              <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Descrição</label>
              <textarea
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                placeholder="Descreva o problema (ex: poste inclinado, fio exposto...)"
                required
              />
              <p className="text-xs text-slate-500 mt-0.5">
                A classificação de risco é feita automaticamente.
              </p>
              </div>

              <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Foto (opcional)</label>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={onFileChange}
                className="w-full text-sm text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700"
              />
              {preview && (
                <img src={preview} alt="Preview" className="mt-2 rounded-lg max-h-32 object-cover" />
              )}
              </div>

              <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Geolocalização</label>
              <button
                type="button"
                onClick={obterGeo}
                className="w-full px-3 py-2 rounded-md border border-slate-300 text-sm bg-white hover:bg-slate-50 flex items-center justify-center gap-2 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                </svg>
                {coords ? formatCoords(coords.lat, coords.lng) : 'Associar minha localização'}
              </button>
              {geoError && <p className="text-xs text-red-600 mt-1">{geoError}</p>}
              </div>

              {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                type="submit"
                disabled={loading}
                className="w-full py-3 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-60 transition-colors"
              >
                {loading ? 'Enviando...' : 'Enviar denúncia'}
              </button>
            </div>
          </SectionContainer>
          </form>
        ) : (
          <SectionContainer>
            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="font-semibold text-slate-900 mb-1">{resultado.mensagem}</p>
              <p className="text-2xl font-mono text-blue-600 mb-2">{resultado.protocolo}</p>
              <p className="text-sm text-slate-600 mb-1">
                Classificação: <RiskBadge level={resultado.classificacao_risco} size="md" />
              </p>
            <p className="text-xs text-slate-500">Anote o protocolo para acompanhar</p>
              <button
                onClick={() => setResultado(null)}
                className="mt-4 text-sm text-blue-600 hover:text-blue-700"
              >
                Nova denúncia
              </button>
            </div>
          </SectionContainer>
        )}
      </div>
    </div>
  );
}
