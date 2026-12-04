import { Link } from 'react-router-dom';
import { getYouTubeThumbnailUrl, isValidVideoId, formatBroadcastTime } from '@/utils/youtube';
import { Video } from '@/types';
import { Clock, Play, RefreshCw } from 'lucide-react';

interface BroadcastCardProps {
  video: Video;
  state: 'live' | 'upcoming' | 'completed';
  scheduledStartTime?: string;
  actualStartTime?: string;
  actualEndTime?: string;
}

interface StateConfig {
  label: string;
  color: string;
  icon: React.ReactElement;
}

const STATE_CONFIG: Record<'live' | 'upcoming' | 'completed', StateConfig> = {
  live: {
    label: 'LIVE NOW',
    color: 'bg-accent text-primary',
    icon: <Play className="w-3 h-3" />,
  },
  upcoming: {
    label: 'UPCOMING',
    color: 'bg-white/10 text-text-secondary border border-white/20',
    icon: <RefreshCw className="w-3 h-3" />,
  },
  completed: {
    label: 'REPLAY',
    color: 'bg-text-tertiary/20 text-text-tertiary',
    icon: <Play className="w-3 h-3" />,
  },
};

export function BroadcastCard({
  video,
  state,
  scheduledStartTime,
  actualStartTime,
  actualEndTime,
}: BroadcastCardProps) {
  const thumbnailUrl = isValidVideoId(video.videoId)
    ? getYouTubeThumbnailUrl(video.videoId)
    : '';

  const stateConfig = STATE_CONFIG[state];

  const timeLabel =
    state === 'upcoming'
      ? `Starts ${formatBroadcastTime(scheduledStartTime)}`
      : state === 'completed'
        ? `Ended ${formatBroadcastTime(actualEndTime)}`
        : actualStartTime
          ? `Live since ${formatBroadcastTime(actualStartTime)}`
          : 'Live';

  return (
    <Link
      to={`/videos/${video.videoId}`}
      className="group relative block rounded-xl overflow-hidden bg-secondary border border-line shadow-card hover:shadow-card-hover hover:border-accent/50 transition-all duration-300"
    >
      <img
        src={thumbnailUrl}
        alt={video.title}
        loading="lazy"
        className="w-full h-[200px] md:h-[280px] object-cover group-hover:scale-105 transition-transform duration-500 ease-smooth"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
      <div className="absolute top-3 left-3 flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${state === 'live' ? 'bg-accent animate-pulse' : 'bg-text-tertiary'}`} aria-hidden="true" />
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${stateConfig.color}`}>
          {stateConfig.icon} {stateConfig.label}
        </span>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-text-primary text-sm font-medium line-clamp-2 leading-snug mb-2">
          {video.title}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-text-primary/90 font-medium bg-black/50 px-2 py-0.5 rounded backdrop-blur-sm">
            <Clock className="w-3 h-3" /> {timeLabel}
          </span>
        </div>
      </div>
    </Link>
  );
}