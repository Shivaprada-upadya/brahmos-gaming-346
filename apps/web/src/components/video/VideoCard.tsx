import { Link } from 'react-router-dom';
import { getYouTubeThumbnailUrl, isValidVideoId } from '@/utils/youtube';
import { formatRelativeDate } from '@/utils/date';
import { Card } from '@/components/common/Card';
import { Video } from '@/types';

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  const thumbnailUrl = isValidVideoId(video.videoId)
    ? getYouTubeThumbnailUrl(video.videoId)
    : '';

  return (
    <Card padding="none" className="group cursor-pointer overflow-hidden hover:border-accent/50 transition-colors">
      <div className="relative aspect-video rounded-lg overflow-hidden bg-secondary">
        <img
          src={thumbnailUrl}
          alt={video.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-end p-3">
          <span className="text-text-primary text-sm font-medium shadow-md">
            {formatRelativeDate(video.publishedAt)}
          </span>
        </div>
      </div>
      <Link to={`/videos/${video.videoId}`} className="mt-2 block">
        <h3 className="font-medium text-text-primary line-clamp-2 leading-snug hover:text-text-secondary transition-colors">
          {video.title}
        </h3>
      </Link>
    </Card>
  );
}