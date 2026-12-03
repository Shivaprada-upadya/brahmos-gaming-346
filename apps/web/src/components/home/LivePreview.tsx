import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ROUTES } from '@/constants';
import { Radio, ArrowRight } from 'lucide-react';

/**
 * Live preview. The catalog currently carries no live-stream metadata, so we
 * show an honest empty state and never fabricate a LIVE indicator.
 */
export default function LivePreview() {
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
            <h3 className="text-text-primary font-semibold text-lg mb-1">
              No live streams right now
            </h3>
            <p className="text-text-secondary text-sm max-w-md">
              There are no active or scheduled live broadcasts at the moment.
              Check the Live page for updates.
            </p>
          </div>
        </div>
        <Link to={ROUTES.live} className="btn-secondary shrink-0 w-fit">
          View Live page <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}