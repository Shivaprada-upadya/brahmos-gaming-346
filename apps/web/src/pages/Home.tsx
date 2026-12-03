import { useCatalog } from '@/hooks/useCatalog';
import {
  Hero,
  FeaturedVideos,
  LatestVideos,
  ShortsPreview,
  LivePreview,
  BrandIntro,
  FinalCTA,
} from '@/components/home';
import { Spinner } from '@/components/common/Spinner';
import { ErrorState } from '@/components/common/ErrorState';
import { SEO } from '@/components/common/SEO';
import { CHANNEL } from '@/constants';

export default function Home() {
  const { catalog, loading = false, error } = useCatalog();

  const videos = catalog?.videos || [];

  if (loading) return <Spinner size="lg" />;
  if (error) return <ErrorState title="Failed to load videos" onRetry={() => window.location.reload()} />;

  return (
    <div>
      <SEO
        title="Home"
        description={`Discover and watch gaming videos from ${CHANNEL.name} — Free Fire highlights, montages and Shorts, all in one place.`}
        pathname="/"
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-accent focus:text-primary focus:rounded"
      >
        Skip to main content
      </a>

      <Hero />

      <div id="main-content" className="container px-4">
        <FeaturedVideos videos={videos} />
        <LatestVideos videos={videos} />
        <ShortsPreview videos={videos} />
        <LivePreview />
        <BrandIntro />
        <FinalCTA />
      </div>
    </div>
  );
}