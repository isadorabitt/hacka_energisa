import { motion } from 'framer-motion';

type SkeletonLoadingProps = {
  variant?: 'card' | 'text' | 'kpi' | 'map' | 'chart';
  className?: string;
};

export function SkeletonLoading({ variant = 'card', className = '' }: SkeletonLoadingProps) {
  const baseClass = 'animate-pulse bg-[#E2E8F0]/60 rounded-xl';

  if (variant === 'kpi') {
    return (
      <div className={`bg-white rounded-2xl shadow-card p-6 sm:p-8 border border-[#E2E8F0]/60 ${className}`}>
        <div className={`h-12 w-24 ${baseClass} mb-4`} />
        <div className={`h-4 w-32 ${baseClass} mb-2`} />
        <div className={`h-3 w-40 ${baseClass}`} />
      </div>
    );
  }

  if (variant === 'map') {
    return (
      <div className={`bg-white rounded-2xl shadow-card overflow-hidden border border-[#E2E8F0]/60 ${className}`}>
        <div className={`h-[400px] w-full ${baseClass}`} />
      </div>
    );
  }

  if (variant === 'chart') {
    return (
      <div className={`bg-white rounded-2xl shadow-card p-6 border border-[#E2E8F0]/60 ${className}`}>
        <div className={`h-5 w-40 ${baseClass} mb-6`} />
        <div className={`h-48 w-full ${baseClass}`} />
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={`space-y-2 ${className}`}>
        <div className={`h-4 w-full ${baseClass}`} />
        <div className={`h-4 w-[80%] ${baseClass}`} />
        <div className={`h-4 w-[70%] ${baseClass}`} />
      </div>
    );
  }

  return (
    <div className={`bg-white rounded-2xl shadow-card p-6 border border-[#E2E8F0]/60 ${className}`}>
      <div className={`h-6 w-[70%] ${baseClass} mb-4`} />
      <div className={`h-4 w-full ${baseClass} mb-2`} />
      <div className={`h-4 w-full ${baseClass} mb-2`} />
      <div className={`h-4 w-2/3 ${baseClass}`} />
    </div>
  );
}
