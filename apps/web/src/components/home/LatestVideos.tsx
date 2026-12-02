import { VideoCard } from '@/components/video/VideoCard';
import { Video } from '@/types';
import { EmptyState } from '@/components/common/EmptyState';
import { Spinner } from '@/components/common/Spinner';

interface LatestVideosProps {
  videos: Video[];
  loading?: boolean;
}

export default function LatestVideos({ videos, loading }: LatestVideosProps) {
  if (loading) return <Spinner size="lg" />;

  const latest = [...videos]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    )
    .slice(0, 6);

  if (latest.length === 0) {
    return (
      <EmptyState
        title="No videos yet"
        description="The Brahmos Gaming channel has no public videos available at the moment."
      />
    );
  }

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-text-primary font-medium text-lg">Latest videos</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {latest.map((video) => (
          <VideoCard key={video.videoId} video={video} />
        ))}
      </div>
    </section>
  );
}