import { ReactNode } from 'react';

type TopbarProps = {
  children?: ReactNode;
  className?: string;
};

export function Topbar({ children, className = '' }: TopbarProps) {
  return (
    <header className={`h-14 bg-white border-b border-slate-200 flex items-center px-6 shrink-0 ${className}`}>
      {children}
    </header>
  );
}
