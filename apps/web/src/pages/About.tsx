import { CHANNEL, YOUTUBE } from '@/constants';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { SEO } from '@/components/common/SEO';

export default function About() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      <SEO
        title="About"
        description="Learn about Brahmos Gaming, a fan platform to discover and watch existing videos from the Brahmos Gaming YouTube channel."
        pathname="/about"
      />
      <Card>
        <h1 className="font-display font-bold text-3xl text-text-primary mb-4">About Brahmos Gaming</h1>
        <p className="text-text-secondary text-lg leading-relaxed mb-6">
          Brahmos Gaming is a fan platform dedicated to the Brahmos Gaming
          YouTube channel. Discover and watch existing videos from the channel
          in a clean, organized, and distraction-free environment.
        </p>
        <p className="text-text-secondary text-lg leading-relaxed mb-6">
          All video content is hosted by YouTube. This platform does not create,
          download, or rehost any videos. It simply provides a branded way to
          navigate the existing video library.
        </p>
      </Card>

      <Card className="bg-accent/10 border-accent/20">
        <h2 className="font-display font-bold text-xl text-text-primary mb-4">Visit the YouTube Channel</h2>
        <p className="text-text-secondary mb-6">
          Watch videos directly on YouTube and subscribe to stay updated with
          new uploads from Brahmos Gaming.
        </p>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => window.open(YOUTUBE.channelUrl, '_blank')}
          >
            Open YouTube Channel
          </Button>
          <a
            href={YOUTUBE.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-md bg-accent text-primary text-sm font-bold tracking-wider hover:bg-red-600 transition-colors"
          >
            Subscribe
          </a>
        </div>
      </Card>
    </div>
  );
}