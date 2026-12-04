import { CHANNEL } from '@/constants';
import { Card } from '@/components/common/Card';
import { SectionHeading } from '@/components/common/SectionHeading';
import { SEO } from '@/components/common/SEO';

export default function Privacy() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <SEO
        title="Privacy Policy"
        description="Privacy policy for Brahmos Gaming 346 - YouTube embedded content, external services, analytics, cookies, and contact information."
        pathname="/privacy"
      />
      <SectionHeading title="Privacy Policy" />
      <Card>
        <h2 className="font-medium text-text-primary text-lg mb-2">1. YouTube Embedded Content</h2>
        <p className="text-text-secondary leading-relaxed mb-4">
          This platform embeds videos from YouTube using the official YouTube
          embedded player. When you play a video, YouTube may process data
          according to its own terms and privacy policy. We do not control
          YouTube's data practices.
        </p>
      </Card>

      <Card>
        <h2 className="font-medium text-text-primary text-lg mb-2">2. External Services</h2>
        <p className="text-text-secondary leading-relaxed mb-4">
          We link to the Brahmos Gaming 346 YouTube channel
          ({CHANNEL.youtubeUrl}) and provide a subscribe action. These are
          external services governed by their own privacy policies.
        </p>
      </Card>

      <Card>
        <h2 className="font-medium text-text-primary text-lg mb-2">3. Analytics</h2>
        <p className="text-text-secondary leading-relaxed mb-4">
          No analytics are currently implemented on this platform. If analytics
          are added in the future, this policy will be updated accordingly.
        </p>
      </Card>

      <Card>
        <h2 className="font-medium text-text-primary text-lg mb-2">4. Cookies and Local Storage</h2>
        <p className="text-text-secondary leading-relaxed mb-4">
          This platform does not set cookies or use browser local storage. If
          either is introduced in the future, this policy will be updated
          accordingly.
        </p>
      </Card>

      <Card>
        <h2 className="font-medium text-text-primary text-lg mb-2">5. Contact</h2>
        <p className="text-text-secondary leading-relaxed mb-4">
          Contact information will be provided here if supplied by the channel
          owner. Until then, you can reach the channel via YouTube.
        </p>
      </Card>

      <p className="text-text-secondary/70 text-xs">
        Last updated: December 2026. This policy may change as the platform
        evolves.
      </p>
    </div>
  );
}