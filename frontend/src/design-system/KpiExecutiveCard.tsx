import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export type KpiCardAccent = 'blue' | 'amber' | 'indigo' | 'emerald' | 'neutral';

const ACCENT_STYLES: Record<KpiCardAccent, { bg: string; border: string; icon: string }> = {
  blue: { bg: 'bg-[#1E3A8A]/5', border: 'border-l-[#1E3A8A]', icon: 'text-[#1E3A8A]' },
  amber: { bg: 'bg-[#F59E0B]/5', border: 'border-l-[#F59E0B]', icon: 'text-[#F59E0B]' },
  indigo: { bg: 'bg-[#6366F1]/5', border: 'border-l-[#6366F1]', icon: 'text-[#6366F1]' },
  emerald: { bg: 'bg-[#16A34A]/5', border: 'border-l-[#16A34A]', icon: 'text-[#16A34A]' },
  neutral: { bg: 'bg-[#64748B]/5', border: 'border-l-[#64748B]', icon: 'text-[#64748B]' },
};

type KpiExecutiveCardProps = {
  value: string | number;
  label: string;
  variation?: string;
  trend?: 'up' | 'down' | 'neutral';
  /** Quando true, "down" = verde (ex: menos ocorrências é positivo) */
  variationPositive?: boolean;
  icon?: ReactNode;
  /** Cor de destaque do card (borda lateral + fundo sutil) */
  accent?: KpiCardAccent;
  className?: string;
};

export function KpiExecutiveCard({
  value,
  label,
  variation,
  trend = 'neutral',
  variationPositive = false,
  icon,
  accent = 'neutral',
  className = '',
}: KpiExecutiveCardProps) {
  const trendConfig = {
    up: {
      color: variationPositive ? 'text-[#DC2626]' : 'text-[#16A34A]',
      Icon: TrendingUp,
    },
    down: {
      color: variationPositive ? 'text-[#16A34A]' : 'text-[#DC2626]',
      Icon: TrendingDown,
    },
    neutral: { color: 'text-[#64748B]', Icon: Minus },
  };
  const { color, Icon } = trendConfig[trend];
  const accentStyle = ACCENT_STYLES[accent];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-2xl shadow-card p-6 sm:p-8 border border-[#E2E8F0]/60 relative overflow-hidden border-l-4 ${accentStyle.border} ${accentStyle.bg} ${className}`}
    >
      {icon && (
        <div className={`absolute top-4 right-4 opacity-60 ${accentStyle.icon}`}>
          {icon}
        </div>
      )}
      <p className="text-4xl sm:text-5xl font-semibold font-[600] text-[#0F172A] tabular-nums tracking-tight">
        {value}
      </p>
      <p className="text-[#64748B] text-sm font-medium mt-2">{label}</p>
      {variation && (
        <div className={`flex items-center gap-1 mt-2 text-sm font-medium ${color}`}>
          <Icon className="w-4 h-4 shrink-0" />
          <span>{variation}</span>
        </div>
      )}
    </motion.div>
  );
}
