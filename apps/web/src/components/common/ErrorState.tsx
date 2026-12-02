import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title,
  description,
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4 text-accent">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h3 className="text-text-primary font-medium">{title}</h3>
      {description && (
        <p className="text-text-secondary mt-2 max-w-xs">{description}</p>
      )}
      {onRetry && (
        <div className="mt-6">
          <Button variant="ghost">
            <RefreshCw className="w-4 h-4 mr-2" /> Try again
          </Button>
        </div>
      )}
    </div>
  );
}