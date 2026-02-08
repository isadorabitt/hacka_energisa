import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ImagePlus, MapPin, Send } from 'lucide-react';
import { MobileButton, MobileCard, MobileInput, MobileHeader } from '../components';
import { formatCoords } from '../../utils/format';

const TIPOS_RISCO = [
  { value: 'poste_inclinado', label: 'Poste inclinado' },
  { value: 'fio_exposto', label: 'Fio/cabo exposto' },
  { value: 'arvore_rede', label: 'Árvore na rede' },
  { value: 'luz_apagada', label: 'Luz apagada' },
  { value: 'transformador', label: 'Problema no transformador' },
  { value: 'outro', label: 'Outro' },
];

type Resultado = {
  protocolo: string;
  classificacao_risco: string;
  status: string;
  mensagem: string;
};

export function EnviarDenunciaPage() {
  const navigate = useNavigate();
  const [tipoRisco, setTipoRisco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [imagem, setImagem] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [coordsSimuladas, setCoordsSimuladas] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const obterGeo = () => {
    if (!navigator.geolocation) {
      setCoords({ lat: -7.1195, lng: -34.8450 });
      setCoordsSimuladas(true);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setCoords({ lat: p.coords.latitude, lng: p.coords.longitude });
        setCoordsSimuladas(false);
      },
      () => {
        setCoords({ lat: -7.1195, lng: -34.8450 });
        setCoordsSimuladas(true);
      }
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
      const labelTipo = TIPOS_RISCO.find((t) => t.value === tipoRisco)?.label || '';
      const descricaoCompleta = labelTipo ? `[${labelTipo}] ${descricao}` : descricao;

      const form = new FormData();
      form.append('descricao', descricaoCompleta);
      const lat = coords?.lat ?? -7.1195;
      const lng = coords?.lng ?? -34.8450;
      form.append('latitude', String(lat));
      form.append('longitude', String(lng));
      if (imagem) form.append('imagem', imagem);

      const res = await fetch('/api/denuncia', { method: 'POST', body: form });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Erro ao enviar');

      setResultado({
        protocolo: data.protocolo,
        classificacao_risco: data.classificacao_risco,
        status: data.status,
        mensagem: data.mensagem || 'Denúncia registrada com sucesso.',
      });
      setDescricao('');
      setTipoRisco('');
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

  if (resultado) {
    return (
      <div className="min-h-[600px] flex flex-col bg-white">
        <MobileHeader title="Denúncia enviada" onBack={() => setResultado(null)} />
        <div className="flex-1 px-5 py-6" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <MobileCard className="text-center py-10 px-6">
            <div className="w-16 h-16 rounded-full bg-[#16A34A]/15 flex items-center justify-center mx-auto mb-5">
              <svg className="w-8 h-8 text-[#16A34A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="font-semibold text-[#0F172A] text-[17px] mb-2">{resultado.mensagem}</p>
            <p className="text-2xl font-mono font-bold text-[#1E3A8A] mb-3 tracking-tight">{resultado.protocolo}</p>
            <span
              className={`inline-flex px-3 py-1.5 rounded-xl text-[15px] font-semibold ${
                resultado.classificacao_risco === 'critico'
                  ? 'bg-[#DC2626]/15 text-[#DC2626]'
                  : resultado.classificacao_risco === 'alto'
                  ? 'bg-[#EA580C]/15 text-[#EA580C]'
                  : resultado.classificacao_risco === 'medio'
                  ? 'bg-[#F59E0B]/15 text-[#F59E0B]'
                  : 'bg-[#16A34A]/15 text-[#16A34A]'
              }`}
            >
              {resultado.classificacao_risco === 'critico' ? 'Crítico' : resultado.classificacao_risco === 'alto' ? 'Alto' : resultado.classificacao_risco === 'medio' ? 'Médio' : 'Baixo'}
            </span>
            <p className="text-[13px] text-[#64748B] mt-5">Anote o protocolo para acompanhar. Use-o em &quot;Consultar zona segura&quot;.</p>
            <MobileButton
              variant="secondary"
              fullWidth
              className="mt-6"
              onClick={() => navigate('/mobile/protocolo', { state: { protocolo: resultado.protocolo } })}
            >
              Acompanhar esta denúncia
            </MobileButton>
          </MobileCard>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[600px] flex flex-col bg-white">
      <MobileHeader title="Enviar denúncia" subtitle="Reporte riscos na rede elétrica" onBack={() => navigate('/mobile')} />

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
        <div className="flex-1 px-5 py-6 space-y-5 overflow-y-auto">
          <div>
            <label className="block text-[15px] font-medium text-[#0F172A] mb-2">Foto (opcional)</label>
            <div className="relative">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={onFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 min-h-[120px]"
              />
              <div className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed border-[#E2E8F0] bg-[#F8FAFC] min-h-[120px]">
                {preview ? (
                  <img src={preview} alt="Preview" className="max-h-28 rounded-xl object-cover w-full" />
                ) : (
                  <ImagePlus className="w-10 h-10 text-[#94A3B8]" strokeWidth={1.5} />
                )}
                <span className="text-[14px] text-[#64748B]">
                  {preview ? 'Toque para trocar' : 'Toque para adicionar foto'}
                </span>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[15px] font-medium text-[#0F172A] mb-2">Tipo de risco</label>
            <select
              value={tipoRisco}
              onChange={(e) => setTipoRisco(e.target.value)}
              className="w-full px-4 py-3.5 rounded-2xl border border-[#E2E8F0] text-[#0F172A] text-[16px] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] bg-white transition-all min-h-[48px]"
            >
              <option value="">Selecione o tipo</option>
              {TIPOS_RISCO.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          <MobileInput
            label="Descrição"
            variant="textarea"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Descreva o problema com mais detalhes..."
            required
          />

          <div>
            <label className="block text-[15px] font-medium text-[#0F172A] mb-2">Localização</label>
            <button
              type="button"
              onClick={obterGeo}
              className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-2xl border border-[#E2E8F0] bg-white text-[#0F172A] active:bg-[#F8FAFC] transition-colors min-h-[48px]"
            >
              <MapPin className="w-5 h-5 text-[#1E3A8A] shrink-0" strokeWidth={2} />
              <span className="text-[15px]">
                {coords
                  ? `${formatCoords(coords.lat, coords.lng)}${coordsSimuladas ? ' (simulado)' : ''}`
                  : 'Obter localização'}
              </span>
            </button>
          </div>

          {error && (
            <div className="p-4 rounded-2xl bg-[#DC2626]/10 border border-[#DC2626]/20">
              <p className="text-[14px] font-medium text-[#DC2626]">{error}</p>
            </div>
          )}
        </div>

        <div
          className="shrink-0 p-5 border-t border-[#E2E8F0] bg-white"
          style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
        >
          <MobileButton
            type="submit"
            fullWidth
            size="lg"
            variant="primary"
            icon={<Send className="w-5 h-5 shrink-0" strokeWidth={2.5} />}
            disabled={loading}
          >
            {loading ? 'Enviando...' : 'Enviar denúncia'}
          </MobileButton>
        </div>
      </form>
    </div>
  );
}
