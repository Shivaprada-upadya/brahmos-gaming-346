import { CHANNEL, YOUTUBE } from '@/constants';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SEO } from '@/components/common/SEO';

export default function Playlists() {
  const playlists: Array<{
    playlistId: string;
    title: string;
    description: string;
    thumbnail: string;
    videoIds: number;
  }> = [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <SEO
        title="Playlists"
        description={`Browse public playlists from the ${CHANNEL.name} YouTube channel`}
        pathname="/playlists"
      />
      <SectionHeading
        title="Playlists"
        subtitle={`Browse public playlists from the ${CHANNEL.name} YouTube channel`}
        href={YOUTUBE.channelUrl}
        linkLabel="Browse on YouTube"
      />

      {playlists.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <EmptyState
            title="No playlists available"
            description="No public playlists are currently available from the Brahmos Gaming 346 channel."
          />
          <div className="mt-8">
            <Button
              variant="outline"
              onClick={() => window.open(YOUTUBE.channelUrl, '_blank')}
            >
              Browse channel on YouTube
            </Button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="Playlists grid">
          {playlists.map((playlist) => (
            <div
              key={playlist.playlistId}
              className="bg-card border border-white/10 rounded-xl p-5 hover:border-accent/50 transition-colors cursor-pointer group"
            >
              <div className="aspect-video bg-secondary rounded-lg overflow-hidden mb-4 group-hover:scale-105 transition-transform duration-300">
                <img
                  src={playlist.thumbnail}
                  alt={playlist.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-medium text-text-primary line-clamp-2">
                {playlist.title}
              </h3>
              <p className="text-text-secondary text-sm mt-2">
                {playlist.videoIds} video{playlist.videoIds !== 1 ? 's' : ''}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}