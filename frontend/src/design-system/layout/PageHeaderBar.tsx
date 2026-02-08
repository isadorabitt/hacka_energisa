import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

type PageHeaderBarProps = {
  moduleName: string;
  referenceDate?: string;
  status?: 'normal' | 'alerta' | 'critico';
  statusLabel?: string;
  children?: ReactNode;
  className?: string;
};

const STATUS_CONFIG = {
  normal: {
    bg: 'bg-[#16A34A]/15',
    text: 'text-[#16A34A]',
    label: 'Status Operacional: Normal',
    Icon: CheckCircle2,
  },
  alerta: {
    bg: 'bg-[#F59E0B]/15',
    text: 'text-[#F59E0B]',
    label: 'Status Operacional: Alerta',
    Icon: CheckCircle2,
  },
  critico: {
    bg: 'bg-[#DC2626]/15',
    text: 'text-[#DC2626]',
    label: 'Status Operacional: Crítico',
    Icon: CheckCircle2,
  },
};

export function PageHeaderBar({
  moduleName,
  referenceDate,
  status = 'normal',
  statusLabel,
  children,
  className = '',
}: PageHeaderBarProps) {
  const config = STATUS_CONFIG[status];
  const displayLabel = statusLabel ?? config.label;
  const Icon = config.Icon;

  const formatDate = (d?: string) => {
    if (!d) return new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
    try {
      return new Date(d).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch {
      return d;
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`h-14 bg-white border-b border-[#E2E8F0] flex items-center justify-between px-6 shrink-0 ${className}`}
    >
      <div className="flex items-center gap-6">
        <h1 className="text-base font-semibold text-[#0F172A]">{moduleName}</h1>
        {referenceDate && (
          <span className="text-sm text-[#64748B]">
            Ref: {formatDate(referenceDate)}
          </span>
        )}
      </div>
      <div className="flex items-center gap-4">
        {children}
        <span
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${config.bg} ${config.text}`}
        >
          <Icon className="w-4 h-4" />
          {displayLabel}
        </span>
      </div>
    </motion.header>
  );
}
