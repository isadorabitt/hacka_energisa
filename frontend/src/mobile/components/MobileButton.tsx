import { forwardRef } from 'react';

type MobileButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
};

export const MobileButton = forwardRef<HTMLButtonElement, MobileButtonProps>(
  ({ variant = 'primary', size = 'md', fullWidth, icon, children, className = '', ...props }, ref) => {
    const base = 'inline-flex items-center justify-center gap-2.5 font-semibold rounded-2xl transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none min-h-[48px]';
    const variants = {
      primary: 'bg-[#1E3A8A] text-white shadow-sm active:bg-[#1a3377]',
      secondary: 'bg-white text-[#1E3A8A] border-2 border-[#1E3A8A] active:bg-[#1E3A8A]/5',
      outline: 'bg-white text-[#0F172A] border border-[#E2E8F0] active:border-[#CBD5E1] active:bg-[#F8FAFC] shadow-sm',
      ghost: 'text-[#1E3A8A] active:bg-[#1E3A8A]/5',
    };
    const sizes = {
      sm: 'px-4 py-2.5 text-[14px]',
      md: 'px-6 py-3.5 text-[15px]',
      lg: 'px-6 py-4 text-[16px]',
    };
    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
        {...props}
      >
        {icon}
        {children}
      </button>
    );
  }
);
