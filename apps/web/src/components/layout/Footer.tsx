import { Link } from 'react-router-dom';
import { YOUTUBE, ROUTES } from '@/constants';
import { Youtube } from 'lucide-react';

const PLATFORM_LINKS = [
  { label: 'Videos', to: ROUTES.videos },
  { label: 'Shorts', to: ROUTES.shorts },
  { label: 'Live', to: ROUTES.live },
  { label: 'About', to: ROUTES.about },
  { label: 'Privacy', to: ROUTES.privacy },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-secondary mt-20">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          <div className="md:col-span-5">
            <Link to={ROUTES.home} className="flex items-center gap-2.5 mb-4 w-fit">
              <span className="w-9 h-9 rounded-lg flex items-center justify-center bg-accent text-primary font-display font-extrabold text-sm tracking-tighter">
                BG
              </span>
              <span className="font-display font-bold text-lg tracking-tight">
                Brahmos Gaming 346
              </span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed max-w-sm">
              A premium gaming website to discover and watch videos from the
              Brahmos Gaming 346 YouTube channel. All content is hosted by
              YouTube.
            </p>
            <a
              href={YOUTUBE.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-5 text-xs px-4 py-2 w-fit"
            >
              <Youtube className="w-4 h-4" /> Subscribe
            </a>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-text-primary font-semibold text-sm mb-4 uppercase tracking-wider">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PLATFORM_LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-text-secondary hover:text-text-primary transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-text-primary font-semibold text-sm mb-4 uppercase tracking-wider">
              Channel
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={YOUTUBE.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <Youtube className="w-4 h-4" /> YouTube Channel
                </a>
              </li>
              <li>
                <a
                  href={YOUTUBE.subscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-secondary hover:text-text-primary transition-colors"
                >
                  Subscribe
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-line pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-[11px] text-text-tertiary text-center md:text-left">
            © {new Date().getFullYear()} Brahmos Gaming 346. Official website.
            Videos hosted by YouTube.
          </p>
          <p className="text-[11px] text-text-tertiary">
            No videos are downloaded, rehosted, or created.
          </p>
        </div>
      </div>
    </footer>
  );
}