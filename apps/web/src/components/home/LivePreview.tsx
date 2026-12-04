import { Link } from 'react-router-dom';
import { catalog } from '@/data/catalog';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ROUTES } from '@/constants';
import {
  classifyBroadcast,
  getLiveBroadcasts,
  getCompletedBroadcasts,
  formatBroadcastTime,
} from '@/utils/youtube';
import { Radio, ArrowRight } from 'lucide-react';

export default function LivePreview() {
  const classified = catalog.videos
    .map((v) => classifyBroadcast({
      videoId: v.videoId,
      title: v.title,
      thumbnail: v.thumbnail,
      publishedAt: v.publishedAt,
      duration: v.duration,
      liveBroadcastContent: v.liveBroadcastContent,
      liveStreamingDetails: v.liveStreamingDetails,
    }))
    .filter((b): b is NonNullable<typeof b> => b !== null);

  const liveBroadcasts = getLiveBroadcasts(classified);
  const completedBroadcasts = getCompletedBroadcasts(classified);
  const hasLive = liveBroadcasts.length > 0;
  const latestCompleted = completedBroadcasts[0];

  return (
    <section className="mb-16">
      <SectionHeading
        title="Live"
        subtitle="Live streams and broadcasts"
        href={ROUTES.live}
        linkLabel="Go to Live"
        icon={<Radio className="w-5 h-5" />}
      />
      <div className="surface p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-lg bg-accent-soft flex items-center justify-center text-accent shrink-0">
            <Radio className="w-6 h-6" />
          </div>
          <div>
            {hasLive ? (
              <>
                <h3 className="text-text-primary font-semibold text-lg mb-1">
                  {liveBroadcasts.length} live stream
                </h3>
                <p className="text-text-secondary text-sm max-w-md">
                  Tune in now — {liveBroadcasts.length} stream{
                    liveBroadcasts.length !== 1 ? 's are' : ' is'
                  } live.
                </p>
              </>
            ) : latestCompleted ? (
              <>
                <h3 className="text-text-primary font-semibold text-lg mb-1">
                  Latest previous stream
                </h3>
                <p className="text-text-secondary text-sm max-w-md">
                  {latestCompleted.title}
                  {latestCompleted.actualEndTime && (
                    <span className="ml-2 text-text-tertiary">
                      · Ended {formatBroadcastTime(latestCompleted.actualEndTime)}
                    </span>
                  )}
                </p>
              </>
            ) : (
              <>
                <h3 className="text-text-primary font-semibold text-lg mb-1">
                  No live streams right now
                </h3>
                <p className="text-text-secondary text-sm max-w-md">
                  There are no active or scheduled live broadcasts at the
                  moment. Check the Live page for updates.
                </p>
              </>
            )}
          </div>
        </div>
        <Link to={ROUTES.live} className="btn-secondary shrink-0 w-fit">
          View Live page <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
