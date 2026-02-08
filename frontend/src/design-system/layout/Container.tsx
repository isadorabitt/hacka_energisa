import { ReactNode } from 'react';

type ContainerProps = {
  children: ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  className?: string;
};

const MAX_WIDTH = {
  sm: 'max-w-2xl',
  md: 'max-w-4xl',
  lg: 'max-w-5xl',
  xl: 'max-w-6xl',
  '2xl': 'max-w-7xl',
  full: 'max-w-full',
};

export function Container({ children, maxWidth = 'xl', className = '' }: ContainerProps) {
  return (
    <div className={`w-full ${MAX_WIDTH[maxWidth]} mx-auto px-6 py-6 ${className}`}>
      {children}
    </div>
  );
}
