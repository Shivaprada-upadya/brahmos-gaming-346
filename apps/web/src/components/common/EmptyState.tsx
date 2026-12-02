import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  icon?: React.ReactElement;
}

export function EmptyState({
  title,
  description,
  action,
  icon: Icon,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon ? (
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
          {Icon}
        </div>
      ) : (
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-accent">
          <AlertCircle className="w-8 h-8" />
        </div>
      )}
      <h3 className="text-text-primary font-medium text-lg">{title}</h3>
      {description && (
        <p className="text-text-secondary mt-2 max-w-xs">{description}</p>
      )}
      {action && (
        <div className="mt-6">
          <Button variant="ghost" onClick={action.onClick}>
            {action.label}
          </Button>
        </div>
      )}
    </div>
  );
}