import { useState, useMemo, useEffect } from 'react';
import { useCatalog, searchVideos, sortVideos } from '@/hooks/useCatalog';
import { VideoCard } from '@/components/video/VideoCard';
import { Search, List, Clock } from 'lucide-react';
import { CHANNEL } from '@/constants';
import { Spinner } from '@/components/common/Spinner';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { SEO } from '@/components/common/SEO';

const PAGE_SIZE = 12;

export default function Videos() {
  const { loading = false, error } = useCatalog();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => searchVideos(searchQuery), [searchQuery]);
  const sorted = useMemo(() => sortVideos(filtered, sortBy), [filtered, sortBy]);

  // Reset pagination whenever the result set changes (search / sort).
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, sortBy]);

  const visible = sorted.slice(0, visibleCount);
  const hasMore = visibleCount < sorted.length;

  if (loading) return <Spinner size="lg" />;
  if (error) return <ErrorState title="Failed to load videos" onRetry={() => window.location.reload()} />;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <SEO
        title="Video Library"
        description={`All verified videos from the ${CHANNEL.name} YouTube channel`}
        pathname="/videos"
      />
      <a
        href="#video-library"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-primary focus:rounded"
      >
        Skip to video library
      </a>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 id="video-library" className="font-display font-bold text-3xl text-text-primary mb-1">
            Video Library
          </h1>
          <p className="text-text-secondary">
            All verified videos from the {CHANNEL.name} YouTube channel
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/50" />
            <input
              type="text"
              placeholder="Search by title or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-primary border border-white/10 rounded-lg text-text-primary focus:outline-none focus:border-accent transition-colors text-sm"
            />
          </div>
          <button
            onClick={() => setSortBy(sortBy === 'date' ? 'title' : 'date')}
            className="flex items-center gap-2 px-3 py-2.5 rounded-md bg-white/5 text-text-secondary text-sm font-medium hover:bg-white/10 hover:text-text-primary transition-colors"
            aria-pressed={false}
          >
            <List className="w-4 h-4" />
            <span>{sortBy === 'date' ? 'Sort by date' : 'Sort by title'}</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm text-text-secondary mb-2">
        <Clock className="w-4 h-4" />
        <span>{sorted.length} video{sorted.length !== 1 ? 's' : ''}</span>
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          title={searchQuery ? 'No videos found' : 'No videos available'}
          description={
            searchQuery
              ? `No videos match "${searchQuery}". Try a different search term.`
              : 'The Brahmos Gaming channel has no public videos available at the moment.'
          }
        />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5" aria-label="Videos grid">
            {visible.map((video) => (
              <VideoCard key={video.videoId} video={video} />
            ))}
          </div>
          {hasMore && (
            <div className="flex flex-col items-center gap-2 pt-2">
              <button
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="px-6 py-3 rounded-lg bg-accent text-primary font-semibold hover:opacity-90 transition-opacity"
              >
                Load more videos
              </button>
              <span className="text-xs text-text-secondary">
                Showing {visible.length} of {sorted.length}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}