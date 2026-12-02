import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCatalog } from '@/hooks/useCatalog';
import { VideoCard } from '@/components/video/VideoCard';
import { Search, Play } from 'lucide-react';
import { CHANNEL, YOUTUBE, ROUTES } from '@/constants';
import { cn } from '@/utils/cn';
import { Spinner } from '@/components/common/Spinner';
import { EmptyState } from '@/components/common/EmptyState';
import { ErrorState } from '@/components/common/ErrorState';
import { SEO } from '@/components/common/SEO';

export default function Home() {
  const { catalog, loading = false, error } = useCatalog();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const videos = catalog?.videos || [];

  if (loading) return <Spinner size="lg" />;
  if (error) return <ErrorState title="Failed to load videos" onRetry={() => window.location.reload()} />;

  const filtered = searchQuery
    ? videos.filter(
        (v) =>
          v.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          v.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : videos;

  return (
    <div className="space-y-12">
      <SEO
        title="Home"
        description="Discover and watch existing videos from the Brahmos Gaming YouTube channel. Your destination for gaming content, organized for you."
        pathname="/"
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-primary focus:rounded"
      >
        Skip to main content
      </a>
      <section
        id="main-content"
        className="relative overflow-hidden bg-secondary rounded-2xl p-8 md:p-12 mb-8"
        aria-labelledby="home-heading"
      >
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <h2 id="home-heading" className="sr-only">
            Home
          </h2>
          <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold tracking-wider uppercase mb-4">
            Brahmos Gaming
          </span>
          <h1 className="font-display font-bold text-4xl md:text-5xl text-text-primary mb-4 tracking-tight">
            Play. Watch. Reconnect.
          </h1>
          <p className="text-text-secondary text-lg mb-8 max-w-xl leading-relaxed">
            Discover and watch existing videos from the Brahmos Gaming YouTube
            channel. Your destination for gaming content, organized for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-3">
            <button
              onClick={() => navigate(ROUTES.videos)}
              className="flex items-center gap-2 px-6 py-3 bg-accent text-primary text-sm font-bold tracking-wider hover:bg-red-600 transition-colors"
            >
              Browse videos <Play className="w-4 h-4" />
            </button>
            <a
              href={YOUTUBE.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-white/10 rounded-md text-sm font-medium text-text-primary hover:bg-white/5 transition-colors"
            >
              Subscribe on YouTube
            </a>
          </div>
        </div>
      </section>

      <section className="bg-card border border-white/10 rounded-xl p-6" aria-label="Video search">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary/50" />
          <input
            type="text"
            placeholder="Search videos by title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-primary border border-white/10 rounded-lg text-text-primary focus:outline-none focus:border-accent transition-colors text-sm"
          />
        </div>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary/50 hover:text-text-primary"
            aria-label="Clear search"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </section>

      {filtered.length > 0 ? (
        <section aria-label="Latest videos">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-text-primary font-medium text-lg">
              {searchQuery ? `Search results for "${searchQuery}"` : 'Latest videos'}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((video) => (
              <VideoCard key={video.videoId} video={video} />
            ))}
          </div>
        </section>
      ) : (
        <EmptyState
          title={searchQuery ? 'No videos found' : 'No videos available'}
          description={
            searchQuery
              ? `No videos match "${searchQuery}". Try a different search term.`
              : 'The Brahmos Gaming channel has no public videos available at the moment.'
          }
        />
      )}
    </div>
  );
}