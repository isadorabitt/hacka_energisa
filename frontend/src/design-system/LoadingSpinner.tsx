export function LoadingSpinner({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-8 h-8 border-2 border-[#E2E8F0] border-t-[#2563EB] rounded-full animate-spin ${className}`}
      role="status"
      aria-label="Carregando"
    />
  );
}
