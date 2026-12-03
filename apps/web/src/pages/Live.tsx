import { EmptyState } from '@/components/common/EmptyState';
import { SEO } from '@/components/common/SEO';
import { CHANNEL } from '@/constants';
import { Radio } from 'lucide-react';

export default function Live() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <SEO
        title="Live"
        description={`Live streams and broadcasts from the ${CHANNEL.name} YouTube channel`}
        pathname="/live"
      />
      <div>
        <h1 className="font-display font-bold text-3xl text-text-primary mb-1">Live</h1>
        <p className="text-text-secondary">Live streams and broadcasts from {CHANNEL.name}</p>
      </div>
      <EmptyState
        title="No live streams right now"
        description="There are no active or scheduled live streams. Check back soon."
        icon={<Radio className="w-8 h-8" />}
      />
    </div>
  );
}