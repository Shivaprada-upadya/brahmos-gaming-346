import { VideoCard } from '@/components/video/VideoCard';
import { Video } from '@/types';
import { EmptyState } from '@/components/common/EmptyState';
import { Spinner } from '@/components/common/Spinner';

interface LibraryPreviewProps {
  videos: Video[];
  loading?: boolean;
}

export default function LibraryPreview({ videos, loading }: LibraryPreviewProps) {
  if (loading) return <Spinner size="lg" />;

  const preview = videos.slice(0, 6);

  if (preview.length === 0) {
    return (
      <EmptyState
        title="Video library is empty"
        description="No videos are currently available from the Brahmos Gaming 346 channel."
      />
    );
  }

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-text-primary font-medium text-lg">Video library</h2>
        <a
          href="/videos"
          className="text-sm font-medium text-accent hover:text-red-500 transition-colors"
        >
          View all
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {preview.map((video) => (
          <VideoCard key={video.videoId} video={video} />
        ))}
      </div>
    </section>
  );
}