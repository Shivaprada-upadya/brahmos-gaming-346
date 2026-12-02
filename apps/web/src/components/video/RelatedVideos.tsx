import { Video } from '@/types';
import { Link } from 'react-router-dom';
import { getYouTubeThumbnailUrl, isValidVideoId } from '@/utils/youtube';
import { VideoCard } from './VideoCard';

interface RelatedVideosProps {
  currentVideoId: string;
  videos: Video[];
}

export function RelatedVideos({ currentVideoId, videos }: RelatedVideosProps) {
  const related = videos.filter((v) => v.videoId !== currentVideoId).slice(0, 6);

  if (related.length === 0) return null;

  return (
    <section className="mb-12">
      <h2 className="text-text-primary font-medium text-lg mb-6">Related videos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {related.map((video) => (
          <VideoCard key={video.videoId} video={video} />
        ))}
      </div>
    </section>
  );
}