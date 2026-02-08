type MobileInputProps = React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  variant?: 'input' | 'textarea';
};

export function MobileInput({ label, error, variant = 'input', className = '', ...props }: MobileInputProps) {
  const base = 'w-full px-4 py-3.5 rounded-2xl border border-[#E2E8F0] text-[#0F172A] placeholder-[#94A3B8] text-[16px] min-h-[48px] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 focus:border-[#1E3A8A] transition-all';
  const input = (
    variant === 'textarea' ? (
      <textarea
        {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        className={`${base} resize-none min-h-[120px] py-3.5 ${className}`}
      />
    ) : (
      <input {...(props as React.InputHTMLAttributes<HTMLInputElement>)} className={`${base} ${className}`} />
    )
  );
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[15px] font-medium text-[#0F172A]">
          {label}
        </label>
      )}
      {input}
      {error && <p className="text-sm text-[#DC2626]">{error}</p>}
    </div>
  );
}
