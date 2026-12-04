import { Link } from 'react-router-dom';
import { getYouTubeThumbnailUrl, isValidVideoId } from '@/utils/youtube';
import { formatRelativeDate, formatDuration } from '@/utils/date';
import { Video } from '@/types';
import { Clock } from 'lucide-react';

interface ShortsCardProps {
  video: Video;
}

export function ShortsCard({ video }: ShortsCardProps) {
  const thumbnailUrl = isValidVideoId(video.videoId)
    ? getYouTubeThumbnailUrl(video.videoId)
    : '';
  const duration = formatDuration(video.duration);

  return (
    <Link
      to={`/videos/${video.videoId}`}
      className="group relative block aspect-[9/16] rounded-xl overflow-hidden bg-secondary border border-line shadow-card hover:shadow-card-hover hover:border-accent/50 transition-all duration-300"
    >
      <img
        src={thumbnailUrl}
        alt={video.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-smooth"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />
      <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-accent text-primary text-[10px] font-bold uppercase tracking-wider">
        Short
      </span>
      <div className="absolute inset-x-0 bottom-0 p-3">
        <h3 className="text-text-primary text-sm font-medium line-clamp-2 leading-snug">
          {video.title}
        </h3>
        {duration && (
          <div className="flex items-center gap-1.5 mt-2">
            <span className="text-[10px] text-text-primary/90 font-medium bg-black/50 px-1.5 py-0.5 rounded backdrop-blur-sm">
              <Clock className="w-3 h-3" /> {duration}
            </span>
            <span className="text-[10px] text-text-primary/70">
              {formatRelativeDate(video.publishedAt)}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}