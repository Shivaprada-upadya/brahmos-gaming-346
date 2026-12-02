import { useState, useEffect, useCallback } from 'react';
import { getYouTubeEmbedUrl } from '@/utils/youtube';

interface YouTubeEmbedProps {
  videoId: string;
  width?: number | string;
  height?: number | string;
}

export function YouTubeEmbed({ videoId, width = 1280, height = 720 }: YouTubeEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [embedUrl, setEmbedUrl] = useState<string | null>(null);

  const loadPlayer = useCallback(() => {
    try {
      setEmbedUrl(getYouTubeEmbedUrl(videoId));
      setIsLoaded(true);
    } catch {
      setEmbedUrl(null);
    }
  }, [videoId]);

  useEffect(() => {
    loadPlayer();
  }, [loadPlayer]);

  if (!embedUrl) {
    return (
      <div className="aspect-video bg-secondary flex items-center justify-center rounded-xl">
        <span className="text-text-secondary/50">Player unavailable</span>
      </div>
    );
  }

  return (
    <div className="aspect-video bg-secondary rounded-xl overflow-hidden relative">
      <iframe
        width={width}
        height={height}
        src={`${embedUrl}?rel=0&modestbranding=1`}
        title={videoId}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full"
        loading="lazy"
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
          <span className="text-text-secondary">Loading player...</span>
        </div>
      )}
    </div>
  );
}