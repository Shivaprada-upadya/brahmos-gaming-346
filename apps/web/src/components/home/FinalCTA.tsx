import { Link } from 'react-router-dom';
import { Youtube, Play } from 'lucide-react';
import { YOUTUBE, ROUTES } from '@/constants';

export default function FinalCTA() {
  return (
    <section className="mb-20">
      <div className="relative overflow-hidden rounded-2xl border border-line bg-card shadow-card">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />
        <div
          className="absolute inset-0 bg-grid-faint bg-[size:40px_40px] opacity-40 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative container px-6 md:px-10 py-14 md:py-20 text-center max-w-3xl mx-auto">
          <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center text-primary mx-auto mb-6 shadow-accent">
            <Youtube className="w-7 h-7" />
          </div>
          <h2 className="font-display font-bold text-2xl md:text-4xl text-text-primary mb-4 tracking-tight">
            Never miss an upload
          </h2>
          <p className="text-text-secondary text-base md:text-lg mb-8 max-w-xl mx-auto">
            Subscribe on YouTube to get every new Brahmos Gaming 346 video as soon
            as it drops.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <a
              href={YOUTUBE.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base px-7 py-3.5"
            >
              <Youtube className="w-5 h-5" /> Subscribe on YouTube
            </a>
            <Link to={ROUTES.videos} className="btn-secondary text-base px-7 py-3.5">
              <Play className="w-5 h-5" /> Browse Videos
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}