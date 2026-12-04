import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { catalog } from '@/data/catalog';
import historicalLivestreams from '@/data/historical-livestreams.json';

interface HistoricalManifest {
  videoIds: string[];
}

const manifest: HistoricalManifest = historicalLivestreams as HistoricalManifest;
import { CHANNEL, ROUTES } from '@/constants';
import { SEO } from '@/components/common/SEO';
import { EmptyState } from '@/components/common/EmptyState';
import { SectionHeading } from '@/components/common/SectionHeading';
import { BroadcastCard } from '@/components/video/BroadcastCard';
import {
  classifyBroadcast,
  getLiveBroadcasts,
  getUpcomingBroadcasts,
  getCompletedBroadcasts,
  getHistoricalLivestreams,
} from '@/utils/youtube';
import { Radio, Clock, Play, User, ArrowRight } from 'lucide-react';

const LIVE_SECTIONS = [
  { key: 'live', title: 'Live Now', subtitle: 'Streams happening right now', icon: <Radio className="w-5 h-5" />, emptyIcon: <Radio className="w-8 h-8" /> },
  { key: 'upcoming', title: 'Upcoming', subtitle: 'Scheduled broadcasts', icon: <Clock className="w-5 h-5" />, emptyIcon: <Clock className="w-8 h-8" /> },
  { key: 'completed', title: 'Previous Live Streams', subtitle: 'Completed broadcasts & replays', icon: <Play className="w-5 h-5" />, emptyIcon: <Play className="w-8 h-8" /> },
] as const;

export default function Live() {
  const classified = useMemo(
    () =>
      catalog.videos
        .map((v) => classifyBroadcast({
          videoId: v.videoId,
          title: v.title,
          thumbnail: v.thumbnail,
          publishedAt: v.publishedAt,
          duration: v.duration,
          liveBroadcastContent: v.liveBroadcastContent,
          liveStreamingDetails: v.liveStreamingDetails,
        }))
        .filter((b): b is NonNullable<typeof b> => b !== null),
    [],
  );

  const liveBroadcasts = getLiveBroadcasts(classified);
  const upcomingBroadcasts = getUpcomingBroadcasts(classified);
  const classifiedCompleted = getCompletedBroadcasts(classified);

  // Resolve historical manifest IDs against the catalog.
  // These are completed livestreams that may lack liveStreamingDetails evidence.
  const classifiedVideoIds = new Set(classified.map((b) => b.videoId));
  const historicalCatalogVideos = catalog.videos.filter((v) =>
    manifest.videoIds.includes(v.videoId),
  );
  const historicalResult = getHistoricalLivestreams(
    manifest.videoIds,
    historicalCatalogVideos,
  );

  // Merge: completed from classification + manifest-only IDs (not already classified).
  const manifestCompletedVideos = historicalResult.videos.filter(
    (v) => !classifiedVideoIds.has(v.videoId),
  );
  const allCompleted = [
    ...classifiedCompleted.map((b) => ({
      ...b,
      source: 'classification' as const,
    })),
    ...manifestCompletedVideos.map((v) => ({
      videoId: v.videoId,
      title: v.title,
      thumbnail: v.thumbnail,
      publishedAt: v.publishedAt,
      duration: v.duration,
      state: 'completed' as const,
      source: 'manifest' as const,
    })),
  ];

  // Sort completed newest-first by publishedAt, deduplicate by videoId.
  const completedBroadcasts = allCompleted
    .reduce((acc, b) => {
      if (!acc.some((existing) => existing.videoId === b.videoId)) {
        acc.push(b);
      }
      return acc;
    }, [] as typeof allCompleted)
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
    );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <SEO
        title="Live"
        description={`Live streams and broadcasts from the ${CHANNEL.name} YouTube channel`}
        pathname={ROUTES.live}
      />

      {/* Page hero */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-card p-6 md:p-8 shadow-card">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between gap-4 md:flex-row flex-col">
          <div>
            <h1 className="font-display font-bold text-3xl md:text-4xl text-text-primary mb-1 tracking-tight">
              Live
            </h1>
            <p className="text-text-secondary">
              Live streams and broadcasts from {CHANNEL.name}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-soft flex items-center justify-center text-accent font-bold text-sm shadow-accent">
              {liveBroadcasts.length}
            </div>
            <p className="text-sm text-text-secondary text-right md:text-left whitespace-nowrap">
              {liveBroadcasts.length} live{liveBroadcasts.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </section>

      {LIVE_SECTIONS.map((section) => {
        let broadcasts: Array<{
          videoId: string;
          title: string;
          thumbnail: string;
          publishedAt: string;
          duration?: string;
          state: 'live' | 'upcoming' | 'completed';
          scheduledStartTime?: string;
          actualStartTime?: string;
          actualEndTime?: string;
          concurrentViewers?: string;
        }>;

        switch (section.key) {
          case 'live':
            broadcasts = liveBroadcasts;
            break;
          case 'upcoming':
            broadcasts = upcomingBroadcasts;
            break;
          case 'completed':
            broadcasts = completedBroadcasts;
            break;
          default:
            broadcasts = [];
        }

        return (
          <section key={section.key} aria-label={section.title}>
            <SectionHeading
              title={section.title}
              subtitle={section.subtitle}
              icon={section.icon}
            />
            {broadcasts.length === 0 ? (
              <EmptyState
                title={
                  section.key === 'live'
                    ? 'No live streams right now'
                    : section.key === 'upcoming'
                      ? 'No upcoming streams scheduled'
                      : 'No previous live streams found'
                }
                description={
                  section.key === 'live'
                    ? 'There are no active live streams at the moment. Check back soon.'
                    : section.key === 'upcoming'
                      ? 'There are no scheduled broadcasts at the moment.'
                      : 'No verified historical livestream recordings have been identified yet. Check back later or add a verified video ID to the historical archive.'
                }
                icon={section.emptyIcon}
              />
            ) : (
              <div
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
                aria-label={section.title}
              >
                {broadcasts.map((b) => {
                  const video = catalog.videos.find((v) => v.videoId === b.videoId);
                  if (!video) return null;
                  return (
                    <BroadcastCard
                      key={b.videoId}
                      video={video}
                      state={b.state}
                      scheduledStartTime={b.scheduledStartTime}
                      actualStartTime={b.actualStartTime}
                      actualEndTime={b.actualEndTime}
                    />
                  );
                })}
              </div>
            )}
          </section>
        );
      })}

      {/* Channel CTA */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-card p-6 md:p-8 shadow-card flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-xl md:text-2xl text-text-primary mb-1">
            Subscribe on YouTube
          </h2>
          <p className="text-text-secondary">
            Never miss a live stream — subscribe to {CHANNEL.name} on YouTube.
          </p>
        </div>
        <Link
          to={CHANNEL.youtubeUrl}
          className="btn-primary flex items-center gap-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          <User className="w-4 h-4" /> Subscribe <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
