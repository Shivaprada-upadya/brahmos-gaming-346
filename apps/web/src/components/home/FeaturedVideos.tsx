import { VideoCard } from '@/components/video/VideoCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Video } from '@/types';
import { EmptyState } from '@/components/common/EmptyState';
import { Spinner } from '@/components/common/Spinner';
import { ROUTES } from '@/constants';
import { Sparkles } from 'lucide-react';

interface FeaturedVideosProps {
  videos: Video[];
  loading?: boolean;
}

export default function FeaturedVideos({ videos, loading }: FeaturedVideosProps) {
  if (loading) return <Spinner size="lg" />;

  // Deterministic selection: newest 4 (catalog is already newest-first).
  const featured = videos.slice(0, 4);

  if (featured.length === 0) {
    return (
      <EmptyState
        title="No featured videos"
        description="Check back later for featured content from Brahmos Gaming 346."
        icon={<Sparkles className="w-8 h-8" />}
      />
    );
  }

  return (
    <section className="mb-16">
      <SectionHeading
        title="Featured"
        subtitle="Handpicked highlights from the channel"
        href={ROUTES.videos}
        linkLabel="Watch all videos"
        icon={<Sparkles className="w-5 h-5" />}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {featured.map((video) => (
          <VideoCard key={video.videoId} video={video} />
        ))}
      </div>
    </section>
  );
}