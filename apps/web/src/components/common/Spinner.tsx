import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Spinner({ size = 'md', className }: SpinnerProps) {
  const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-8 h-8' };

  return (
    <div
      className={cn('flex items-center justify-center gap-2', className)}
      role="status"
      aria-label="Loading"
    >
      <Loader2 className={cn(sizes[size], 'animate-spin text-accent')} />
      <span className="text-text-secondary text-sm">Loading</span>
    </div>
  );
}