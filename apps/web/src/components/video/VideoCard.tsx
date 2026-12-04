import { Link } from 'react-router-dom';
import { getYouTubeThumbnailUrl, isValidVideoId } from '@/utils/youtube';
import { formatRelativeDate, formatDuration } from '@/utils/date';
import { Card } from '@/components/common/Card';
import { Badge } from '@/components/common';
import { Video } from '@/types';
import { Clock } from 'lucide-react';

interface VideoCardProps {
  video: Video;
}

export function VideoCard({ video }: VideoCardProps) {
  const thumbnailUrl = isValidVideoId(video.videoId)
    ? getYouTubeThumbnailUrl(video.videoId)
    : '';
  const duration = formatDuration(video.duration);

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
          <div className="flex items-center gap-2.5">
            {duration && (
              <Badge variant="default" size="sm" className="flex items-center gap-1.5">
                <Clock className="w-3 h-3" /> {duration}
              </Badge>
            )}
            <span className="text-[10px] text-text-primary font-medium">
              {formatRelativeDate(video.publishedAt)}
            </span>
          </div>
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