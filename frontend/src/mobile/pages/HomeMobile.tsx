import { useNavigate } from 'react-router-dom';
import { ShieldAlert, ShieldCheck, Lightbulb } from 'lucide-react';
import { MobileButton } from '../components';

export function HomeMobile() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[600px] flex flex-col bg-white">
      {/* Hero */}
      <div
        className="relative px-6 pt-12 pb-8 overflow-hidden"
        style={{ paddingTop: 'max(3rem, calc(env(safe-area-inset-top) + 1.5rem))' }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E3A8A]/[0.04] to-transparent" />
        <div className="relative text-center">
          <img src="/logo.png" alt="SIGPREO" className="w-52 h-52 mx-auto mb-4 object-contain" />
          <p className="text-[15px] text-[#64748B]">
            Segurança em rede elétrica
          </p>
        </div>
      </div>

      {/* Ações */}
      <div className="flex-1 px-5 pb-6">
        <div className="space-y-3">
          <MobileButton
            fullWidth
            size="lg"
            variant="primary"
            icon={<ShieldAlert className="w-5 h-5 shrink-0" strokeWidth={2.5} />}
            onClick={() => navigate('/mobile/denuncia')}
          >
            Denunciar risco elétrico
          </MobileButton>

          <MobileButton
            fullWidth
            size="lg"
            variant="secondary"
            icon={<ShieldCheck className="w-5 h-5 shrink-0" strokeWidth={2.5} />}
            onClick={() => navigate('/mobile/protocolo')}
          >
            Consultar zona segura
          </MobileButton>

          <MobileButton
            fullWidth
            size="lg"
            variant="outline"
            icon={<Lightbulb className="w-5 h-5 shrink-0" strokeWidth={2.5} />}
            onClick={() => navigate('/mobile/educacao')}
          >
            Dicas de segurança
          </MobileButton>
        </div>
      </div>

      {/* Footer */}
      <div
        className="px-6 py-5 border-t border-[#E2E8F0]"
        style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
      >
        <p className="text-center text-[13px] text-[#94A3B8]">
          Versão comunitária • Energisa
        </p>
      </div>
    </div>
  );
}
