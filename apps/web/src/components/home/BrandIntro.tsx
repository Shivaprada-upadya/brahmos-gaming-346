import { Link } from 'react-router-dom';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ROUTES } from '@/constants';
import { Gamepad2, ArrowRight } from 'lucide-react';

export default function BrandIntro() {
  return (
    <section className="mb-16">
      <SectionHeading title="About Brahmos Gaming 346" icon={<Gamepad2 className="w-5 h-5" />} />
      <div className="surface p-6 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8">
          <p className="text-text-secondary text-base md:text-lg leading-relaxed">
            Brahmos Gaming 346 is a dedicated gaming content channel focused on
            Garena Free Fire — gameplay highlights, montages and short-form
            clips. This platform brings the channel&apos;s public videos together
            in one fast, organized place so you can discover and watch every
            upload.
          </p>
          <p className="text-text-tertiary text-sm mt-4">
            All video content is hosted on YouTube and played through the
            official player. No videos are downloaded or rehosted.
          </p>
        </div>
        <div className="md:col-span-4 md:justify-self-end">
          <Link to={ROUTES.about} className="btn-secondary w-full md:w-auto">
            More about us <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}