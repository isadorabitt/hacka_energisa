import { ReactNode } from 'react';

type DataCardProps = {
  children: ReactNode;
  className?: string;
  bordered?: boolean;
};

export function DataCard({ children, className = '', bordered = true }: DataCardProps) {
  return (
    <div
      className={`rounded-2xl shadow-card ${
        bordered ? 'bg-white border border-[#E2E8F0]' : 'bg-[#F8FAFC] border border-[#E2E8F0]'
      } ${className}`}
    >
      {children}
    </div>
  );
}
