import { ReactNode } from 'react';

type SectionContainerProps = {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  noPadding?: boolean;
};

export function SectionContainer({
  title,
  subtitle,
  children,
  className = '',
  noPadding = false,
}: SectionContainerProps) {
  return (
    <section className={`bg-white border border-[#E2E8F0] rounded-2xl shadow-sm overflow-hidden ${className}`}>
      {(title || subtitle) && (
        <div className="px-6 py-5 border-b border-[#E2E8F0]">
          {title && <h2 className="text-lg font-bold text-[#0F172A]">{title}</h2>}
          {subtitle && <p className="text-[#64748B] text-sm mt-1">{subtitle}</p>}
        </div>
      )}
      <div className={noPadding ? '' : 'p-6'}>{children}</div>
    </section>
  );
}
