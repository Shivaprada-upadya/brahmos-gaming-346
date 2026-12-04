import type { ReactNode } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'ghost' | 'outline';
  size?: 'sm' | 'md';
  children: ReactNode;
}

function cnBadge(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function Badge({
  variant = 'default',
  size = 'md',
  className,
  children,
  ...props
}: BadgeProps) {
  const base = 'inline-flex items-center gap-1.5 rounded font-semibold uppercase tracking-wider transition-colors';

  const variants = {
    default: 'bg-text-tertiary/10 text-text-tertiary border border-white/5',
    accent: 'bg-accent text-primary',
    ghost: 'bg-white/5 text-text-primary hover:bg-white/10',
    outline:
      'border border-white/10 text-text-secondary hover:border-white/20 hover:bg-white/5',
  };

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span
      className={cnBadge(base, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </span>
  );
}
