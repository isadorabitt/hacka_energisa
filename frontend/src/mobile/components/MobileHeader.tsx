import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

type MobileHeaderProps = {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
};

export function MobileHeader({ title, subtitle, showBack = true, onBack }: MobileHeaderProps) {
  const navigate = useNavigate();
  const handleBack = onBack ?? (() => navigate(-1));

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="px-5 pt-6 pb-4 flex flex-col" style={{ paddingTop: 'max(1.5rem, env(safe-area-inset-top))' }}>
        {showBack && (
          <button
            onClick={handleBack}
            className="flex items-center gap-2 -ml-1 py-2 min-h-[44px] text-[#1E3A8A] text-[15px] font-medium active:opacity-70 transition-opacity w-fit"
            aria-label="Voltar"
          >
            <ArrowLeft className="w-5 h-5 shrink-0" strokeWidth={2.5} />
            Voltar
          </button>
        )}
        <h1 className="text-[22px] font-bold text-[#0F172A] leading-tight mt-1 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-[15px] text-[#64748B] mt-0.5 leading-snug">
            {subtitle}
          </p>
        )}
      </div>
    </header>
  );
}
