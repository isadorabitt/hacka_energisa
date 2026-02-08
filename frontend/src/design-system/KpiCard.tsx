import { ReactNode } from 'react';

type KpiCardProps = {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: ReactNode;
  variant?: 'default' | 'positive' | 'negative';
  className?: string;
};

export function KpiCard({ title, value, subtitle, icon, variant = 'default', className = '' }: KpiCardProps) {
  const valueColorMap = {
    default: 'text-[#0F172A]',
    positive: 'text-[#16A34A]',
    negative: 'text-[#DC2626]',
  };
  const color = valueColorMap[variant] || valueColorMap.default;

  return (
    <div className={`bg-white border border-[#E2E8F0] rounded-2xl p-5 shadow-card ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[#64748B] text-sm font-medium">{title}</p>
          <p className={`text-2xl font-bold mt-1 ${color}`}>{value}</p>
          {subtitle && <p className="text-[#64748B] text-xs mt-1">{subtitle}</p>}
        </div>
        {icon && <span className="text-2xl opacity-80">{icon}</span>}
      </div>
    </div>
  );
}
