import { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  variant?: 'default' | 'accent';
}

export function Card({
  children,
  className,
  padding = 'md',
  variant = 'default',
}: CardProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-8',
  };

  const variantClasses = {
    default: 'bg-card border border-white/10',
    accent: 'bg-accent/10 border-accent/20',
  };

  return (
    <div
      className={cn(
        variantClasses[variant],
        'rounded-xl',
        paddingClasses[padding],
        className,
      )}
    >
      {children}
    </div>
  );
}