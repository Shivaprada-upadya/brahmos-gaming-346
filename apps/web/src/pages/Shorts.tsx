import { EmptyState } from '@/components/common/EmptyState';
import { SEO } from '@/components/common/SEO';
import { CHANNEL } from '@/constants';
import { Smartphone } from 'lucide-react';

export default function Shorts() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <SEO
        title="Shorts"
        description={`Short-form videos from the ${CHANNEL.name} YouTube channel`}
        pathname="/shorts"
      />
      <div>
        <h1 className="font-display font-bold text-3xl text-text-primary mb-1">Shorts</h1>
        <p className="text-text-secondary">Quick highlights from the {CHANNEL.name} channel</p>
      </div>
      <EmptyState
        title="Shorts are coming soon"
        description="This section is being prepared. Browse the full library in the meantime."
        icon={<Smartphone className="w-8 h-8" />}
      />
    </div>
  );
}