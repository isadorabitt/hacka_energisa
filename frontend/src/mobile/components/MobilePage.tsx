type MobilePageProps = {
  children: React.ReactNode;
  className?: string;
  /** Conteúdo fixo no rodapé (ex: botão primário) */
  footer?: React.ReactNode;
};

export function MobilePage({ children, className = '', footer }: MobilePageProps) {
  return (
    <div className="min-h-[600px] flex flex-col bg-white">
      <div className={`flex-1 overflow-y-auto ${className}`} style={{ paddingBottom: footer ? 0 : 'env(safe-area-inset-bottom)' }}>
        {children}
      </div>
      {footer && (
        <div
          className="shrink-0 border-t border-[#E2E8F0] bg-white p-5"
          style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}
