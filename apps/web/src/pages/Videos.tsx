import { useState, useMemo, useEffect } from 'react';
import { useCatalog, searchVideos, sortVideos } from '@/hooks/useCatalog';
import { catalog } from '@/data/catalog';
import { VideoCard } from '@/components/video/VideoCard';
import { Button } from '@/components/common/Button';
import { Search, Clock, ChevronDown } from 'lucide-react';
import { CHANNEL } from '@/constants';
import { Spinner } from '@/components/common/Spinner';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { SEO } from '@/components/common/SEO';
import { Video } from '@/types';
import { cn } from '@/utils/cn';

const PAGE_SIZE = 12;

type Filter = 'all' | 'regular';

const FILTERS: Array<{ value: Filter; label: string }> = [
  { value: 'all', label: 'All videos' },
  { value: 'regular', label: 'Regular videos' },
];

const SORTS: Array<{ value: Parameters<typeof sortVideos>[1]; label: string }> = [
  { value: 'date-desc', label: 'Newest first' },
  { value: 'date-asc', label: 'Oldest first' },
  { value: 'title-asc', label: 'Title A–Z' },
  { value: 'title-desc', label: 'Title Z–A' },
];

/** Confirmed Shorts marker — not a duration-only guess. */
function isConfirmedShort(v: Video): boolean {
  return /#shorts/i.test(v.title) || /#shorts/i.test(v.description);
}

export default function Videos() {
  const { loading = false, error } = useCatalog();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [sortBy, setSortBy] = useState<Parameters<typeof sortVideos>[1]>(
    'date-desc',
  );
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allVideos = useMemo(
    () =>
      filter === 'regular'
        ? catalog.videos.filter((v) => !isConfirmedShort(v))
        : catalog.videos,
    [filter],
  );

  const filtered = useMemo(() => searchVideos(searchQuery, allVideos), [
    searchQuery,
    allVideos,
  ]);
  const sorted = useMemo(() => sortVideos(filtered, sortBy), [
    filtered,
    sortBy,
  ]);

  // Reset pagination whenever the result set changes.
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, filter, sortBy]);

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

      {/* Page hero */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-card p-6 md:p-8 shadow-card">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between gap-4 md:flex-row flex-col">
          <div>
            <h1 id="video-library" className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-1 tracking-tight">
              Video Library
            </h1>
            <p className="text-text-secondary">
              All verified public videos from the {CHANNEL.name} YouTube channel
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-soft flex items-center justify-center text-accent font-bold text-sm shadow-accent">
              {sorted.length}
            </div>
            <p className="text-sm text-text-secondary text-right md:text-left whitespace-nowrap">
              {sorted.length} video{sorted.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </section>

      {/* Controls toolbar */}
      <section className="surface p-5 md:p-6 flex flex-col lg:flex-row lg:items-center gap-4 shadow-card">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/50" />
          <input
            type="search"
            id="video-search"
            placeholder="Search by title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setSearchQuery('');
            }}
            className={cn(
              'w-full pl-10 pr-4 py-2.5 bg-primary border border-white/10 rounded-lg text-text-primary focus:outline-none focus:border-accent transition-colors text-sm',
              searchQuery && 'bg-white/5',
            )}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary/50 hover:text-text-primary transition-colors"
              aria-label="Clear search"
            >
              <span className="w-4 h-4">✕</span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {FILTERS.map((f) => {
              const active = filter === f.value;
              return (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  role="switch"
                  aria-checked={active}
                  className={cn(
                    'whitespace-nowrap px-3 py-1.5 rounded-full text-sm font-medium transition-colors',
                    active
                      ? 'bg-accent text-primary shadow-accent'
                      : 'bg-white/5 text-text-secondary hover:bg-white/10 hover:text-text-primary',
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => {}}
              className="min-w-[150px] justify-between text-sm"
            >
              <span>{sortLabel(sortBy)}</span>
              <ChevronDown className="w-4 h-4 text-text-secondary/60" />
            </Button>
            {/* Sort dropdown */}
            <div className="absolute -left-1/2 top-full mt-2 w-48 surface border border-line shadow-card z-20 rounded-lg">
              {SORTS.map((s) => (
                <button
                  key={s.value}
                  onClick={() => setSortBy(s.value)}
                  className={cn(
                    'w-full text-left px-3 py-2.5 text-sm transition-colors border-b last:border-b-0',
                    sortBy === s.value
                      ? 'bg-accent text-primary'
                      : 'text-text-secondary hover:bg-white/5 hover:text-text-primary',
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Result count */}
      <div className="flex items-center gap-3 text-sm text-text-secondary">
        <Clock className="w-4 h-4" />
        <span>{sorted.length} matching</span>
        {searchQuery && <span>for “{searchQuery}”</span>}
        {filter === 'regular' && <span>· regular videos</span>}
      </div>

      {sorted.length === 0 ? (
        <EmptyState
          title={searchQuery ? 'No videos found' : 'No videos available'}
          description={
            searchQuery
              ? `No videos match “${searchQuery}”. Try a different search term.`
              : 'The Brahmos Gaming 346 channel has no public videos available at the moment.'
          }
          icon={<Clock className="w-8 h-8" />}
        />
      ) : (
        <>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
            aria-label="Videos grid"
          >
            {visible.map((video) => (
              <VideoCard key={video.videoId} video={video} />
            ))}
          </div>
          {hasMore && (
            <div className="flex flex-col items-center gap-2 pt-4">
              <Button
                variant="primary"
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="w-full md:w-auto"
              >
                Load more videos
              </Button>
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

function sortLabel(value: Parameters<typeof sortVideos>[1]): string {
  const found = SORTS.find((s) => s.value === value);
  return found ? found.label : 'Sort';
}