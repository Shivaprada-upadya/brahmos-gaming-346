import { ShortsCard } from '@/components/video/ShortsCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Video } from '@/types';
import { EmptyState } from '@/components/common/EmptyState';
import { Spinner } from '@/components/common/Spinner';
import { ROUTES } from '@/constants';
import { Smartphone } from 'lucide-react';

interface ShortsPreviewProps {
  videos: Video[];
  loading?: boolean;
}

/**
 * Preview only. Full classification arrives in Phase 3.
 * Here we surface only CONFIRMED Shorts: videos whose title or description
 * explicitly contains the #shorts marker. We deliberately do NOT classify by
 * duration alone, to avoid misclassifying regular videos.
 */
function isConfirmedShort(v: Video): boolean {
  return /#shorts/i.test(v.title) || /#shorts/i.test(v.description);
}

export default function ShortsPreview({ videos, loading }: ShortsPreviewProps) {
  if (loading) return <Spinner size="lg" />;

  const shorts = videos.filter(isConfirmedShort).slice(0, 6);

  return (
    <section className="mb-16">
      <SectionHeading
        title="Shorts"
        subtitle="Quick-fire vertical highlights"
        href={ROUTES.shorts}
        linkLabel="Explore Shorts"
        icon={<Smartphone className="w-5 h-5" />}
      />
      {shorts.length === 0 ? (
        <EmptyState
          title="No Shorts available yet"
          description="Short-form highlights will appear here once available."
          icon={<Smartphone className="w-8 h-8" />}
        />
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {shorts.map((video) => (
            <ShortsCard key={video.videoId} video={video} />
          ))}
        </div>
      )}
    </section>
  );
}