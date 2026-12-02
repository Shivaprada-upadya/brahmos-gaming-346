import { VideoCard } from '@/components/video/VideoCard';
import { Video } from '@/types';
import { EmptyState } from '@/components/common/EmptyState';
import { Spinner } from '@/components/common/Spinner';

interface FeaturedVideosProps {
  videos: Video[];
  loading?: boolean;
}

export default function FeaturedVideos({ videos, loading }: FeaturedVideosProps) {
  if (loading) return <Spinner size="lg" />;

  const featured = videos.slice(0, 4);

  if (featured.length === 0) {
    return (
      <EmptyState
        title="No featured videos"
        description="Check back later for featured content from Brahmos Gaming."
        icon={<span className="w-8 h-8 text-accent">★</span>}
      />
    );
  }

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-text-primary font-medium text-lg">Featured</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {featured.map((video) => (
          <VideoCard key={video.videoId} video={video} />
        ))}
      </div>
    </section>
  );
}