import { useParams } from 'react-router-dom';
import { useCatalog, getVideoById, getRelatedVideos } from '@/hooks/useCatalog';
import { YouTubeEmbed } from '@/components/video/YouTubeEmbed';
import { RelatedVideos } from '@/components/video/RelatedVideos';
import { Share, ExternalLink, Youtube } from 'lucide-react';
import { YOUTUBE } from '@/constants';
import { formatRelativeDate } from '@/utils/date';
import { Card } from '@/components/common/Card';
import { Spinner } from '@/components/common/Spinner';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { SEO } from '@/components/common/SEO';

export default function VideoDetail() {
  const { videoId } = useParams<{ videoId: string }>();
  const { catalog, loading = false, error } = useCatalog();

  const video = videoId ? getVideoById(videoId) : undefined;
  const related = video ? getRelatedVideos(video.videoId) : [];

  if (loading) return <Spinner size="lg" />;
  if (error) return <ErrorState title="Failed to load video" onRetry={() => window.location.reload()} />;
  if (!video) return <EmptyState title="Video not found" description="The requested video could not be found." />;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: video.title,
        url: YOUTUBE.watchUrl(video.videoId),
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(YOUTUBE.watchUrl(video.videoId));
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      <SEO
        title={video.title}
        description={video.description || `Watch ${video.title} by Brahmos Gaming 346`}
        pathname={`/videos/${video.videoId}`}
        type="video"
        videoId={video.videoId}
        image={video.thumbnail}
      />
      <a
        href="#video-player"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-primary focus:rounded"
      >
        Skip to video player
      </a>
      <Card className="p-0">
        <div id="video-player" className="aspect-video bg-secondary rounded-t-xl overflow-hidden" aria-label="YouTube video player">
          <YouTubeEmbed videoId={video.videoId} />
        </div>
        <div className="p-6">
          <div className="flex items-start gap-3 mb-4">
            <span className="text-accent text-xs font-bold uppercase tracking-wider mt-0.5">
              Brahmos Gaming 346
            </span>
          </div>
          <h1 className="font-display font-bold text-2xl text-text-primary mb-3 leading-tight">
            {video.title}
          </h1>
          <p className="text-text-secondary text-sm mb-6">
            {formatRelativeDate(video.publishedAt)} • Brahmos Gaming 346
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/5 text-text-secondary text-sm font-medium hover:bg-white/10 hover:text-text-primary transition-colors"
              aria-label="Share video"
            >
              <Share className="w-4 h-4" /> Share
            </button>
            <a
              href={YOUTUBE.watchUrl(video.videoId)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-white/10 text-text-secondary text-sm font-medium hover:bg-white/5 hover:text-text-primary transition-colors"
              aria-label="Open on YouTube"
            >
              <ExternalLink className="w-4 h-4" /> Open on YouTube
            </a>
            <a
              href={YOUTUBE.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent text-primary text-xs font-bold tracking-wider hover:bg-red-600 transition-colors"
              aria-label="Subscribe on YouTube"
            >
              <Youtube className="w-3 h-3 fill-current" /> Subscribe
            </a>
          </div>
          {video.description && (
            <div className="mb-6">
              <h3 className="text-text-primary font-medium text-sm mb-2">Description</h3>
              <p className="text-text-secondary text-sm leading-relaxed whitespace-pre-wrap break-words">
                {video.description}
              </p>
            </div>
          )}
        </div>
      </Card>

      {related.length > 0 && <RelatedVideos currentVideoId={video.videoId} videos={catalog.videos} />}
    </div>
  );
}