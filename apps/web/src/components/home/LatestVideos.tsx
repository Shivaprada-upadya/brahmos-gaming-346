import { VideoCard } from '@/components/video/VideoCard';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Video } from '@/types';
import { EmptyState } from '@/components/common/EmptyState';
import { Spinner } from '@/components/common/Spinner';
import { ROUTES } from '@/constants';
import { Clock } from 'lucide-react';

interface LatestVideosProps {
  videos: Video[];
  loading?: boolean;
}

export default function LatestVideos({ videos, loading }: LatestVideosProps) {
  if (loading) return <Spinner size="lg" />;

  const latest = [...videos]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 8);

  if (latest.length === 0) {
    return (
      <EmptyState
        title="No videos yet"
        description="The Brahmos Gaming 346 channel has no public videos available at the moment."
        icon={<Clock className="w-8 h-8" />}
      />
    );
  }

  return (
    <section className="mb-16">
      <SectionHeading
        title="Latest uploads"
        subtitle="The newest videos from the channel"
        href={ROUTES.videos}
        linkLabel="View all videos"
        icon={<Clock className="w-5 h-5" />}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {latest.map((video) => (
          <VideoCard key={video.videoId} video={video} />
        ))}
      </div>
    </section>
  );
}