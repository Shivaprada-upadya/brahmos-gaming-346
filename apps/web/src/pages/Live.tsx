import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { catalog } from '@/data/catalog';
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
} from '@/utils/youtube';
import { Radio, Clock, Play, User, ArrowRight } from 'lucide-react';

const LIVE_SECTIONS = [
  { key: 'live', title: 'Live Now', subtitle: 'Streams happening right now', empty: 'No live streams right now.' },
  { key: 'upcoming', title: 'Upcoming', subtitle: 'Scheduled broadcasts', empty: 'No upcoming streams scheduled.' },
  { key: 'completed', title: 'Past Streams', subtitle: 'Completed broadcasts & replays', empty: 'No past streams available.' },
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
  const completedBroadcasts = getCompletedBroadcasts(classified);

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
        const broadcasts =
          section.key === 'live'
            ? liveBroadcasts
            : section.key === 'upcoming'
              ? upcomingBroadcasts
              : completedBroadcasts;

        return (
          <section key={section.key} aria-label={section.title}>
            <SectionHeading
              title={section.title}
              subtitle={section.subtitle}
              icon={
                section.key === 'live' ? (
                  <Radio className="w-5 h-5" />
                ) : section.key === 'upcoming' ? (
                  <Clock className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )
              }
            />
            {broadcasts.length === 0 ? (
              <EmptyState
                title={section.empty}
                description={
                  section.key === 'live'
                    ? 'There are no active live streams at the moment. Check back soon.'
                    : section.key === 'upcoming'
                      ? 'There are no scheduled broadcasts at the moment.'
                      : 'There are no completed broadcasts available yet.'
                }
                icon={
                  section.key === 'live' ? (
                    <Radio className="w-8 h-8" />
                  ) : section.key === 'upcoming' ? (
                    <Clock className="w-8 h-8" />
                  ) : (
                    <Play className="w-8 h-8" />
                  )
                }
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
