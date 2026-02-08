type RiskLevel = 'low' | 'medium' | 'high' | 'critical' | 'baixo' | 'medio' | 'alto' | 'critico';

const RISK_CONFIG: Record<string, { bg: string; text: string; label: string }> = {
  low: { bg: 'bg-[#16A34A]/15', text: 'text-[#16A34A] font-semibold', label: 'Baixo' },
  baixo: { bg: 'bg-[#16A34A]/15', text: 'text-[#16A34A] font-semibold', label: 'Baixo' },
  medium: { bg: 'bg-[#F59E0B]/15', text: 'text-[#F59E0B] font-semibold', label: 'Médio' },
  medio: { bg: 'bg-[#F59E0B]/15', text: 'text-[#F59E0B] font-semibold', label: 'Médio' },
  moderado: { bg: 'bg-[#F59E0B]/15', text: 'text-[#F59E0B] font-semibold', label: 'Moderado' },
  Moderado: { bg: 'bg-[#F59E0B]/15', text: 'text-[#F59E0B] font-semibold', label: 'Moderado' },
  high: { bg: 'bg-[#F59E0B]/20', text: 'text-[#B45309] font-semibold', label: 'Alto' },
  alto: { bg: 'bg-[#F59E0B]/20', text: 'text-[#B45309] font-semibold', label: 'Alto' },
  critical: { bg: 'bg-[#DC2626]/15', text: 'text-[#DC2626] font-semibold', label: 'Crítico' },
  critico: { bg: 'bg-[#DC2626]/15', text: 'text-[#DC2626] font-semibold', label: 'Crítico' },
  MÉDIO: { bg: 'bg-[#F59E0B]/15', text: 'text-[#F59E0B] font-semibold', label: 'Médio' },
  BAIXO: { bg: 'bg-[#16A34A]/15', text: 'text-[#16A34A] font-semibold', label: 'Baixo' },
  CRÍTICO: { bg: 'bg-[#DC2626]/15', text: 'text-[#DC2626] font-semibold', label: 'Crítico' },
  Crítico: { bg: 'bg-[#DC2626]/15', text: 'text-[#DC2626] font-semibold', label: 'Crítico' },
  Alto: { bg: 'bg-[#F59E0B]/20', text: 'text-[#B45309] font-semibold', label: 'Alto' },
  aberta: { bg: 'bg-[#64748B]/15', text: 'text-[#0F172A] font-semibold', label: 'Aberta' },
  em_analise: { bg: 'bg-[#2563EB]/15', text: 'text-[#2563EB] font-semibold', label: 'Em análise' },
  ordem_gerada: { bg: 'bg-[#16A34A]/15', text: 'text-[#16A34A] font-semibold', label: 'Ordem gerada' },
  concluida: { bg: 'bg-[#64748B]/10', text: 'text-[#64748B] font-semibold', label: 'Concluída' },
  APROVADO: { bg: 'bg-[#16A34A]/15', text: 'text-[#16A34A] font-semibold', label: 'Aprovado' },
  REVISÃO: { bg: 'bg-[#F59E0B]/15', text: 'text-[#F59E0B] font-semibold', label: 'Revisão' },
  REPROVADO: { bg: 'bg-[#DC2626]/15', text: 'text-[#DC2626] font-semibold', label: 'Reprovado' },
  'Moderado-Alto': { bg: 'bg-[#F59E0B]/15', text: 'text-[#F59E0B] font-semibold', label: 'Moderado-Alto' },
};

type RiskBadgeProps = {
  level: RiskLevel | string;
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
};

export function RiskBadge({ level, label, size = 'sm', className = '' }: RiskBadgeProps) {
  const config = RISK_CONFIG[level] || RISK_CONFIG.medium;
  const displayLabel = label ?? config.label;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full font-medium ${config.bg} ${config.text} ${
        size === 'md' ? 'text-sm' : 'text-xs'
      } ${className}`}
    >
      {displayLabel}
    </span>
  );
}
