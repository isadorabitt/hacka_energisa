type MobileCardProps = {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  padding?: 'none' | 'sm' | 'md';
};

export function MobileCard({ children, className = '', onClick, padding = 'md' }: MobileCardProps) {
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-5',
  };
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_1px_3px_rgba(0,0,0,0.04)] overflow-hidden ${paddings[padding]} ${onClick ? 'cursor-pointer active:scale-[0.998] transition-transform' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
