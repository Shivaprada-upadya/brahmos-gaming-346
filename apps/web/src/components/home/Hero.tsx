import { Link } from 'react-router-dom';
import { Play, Smartphone } from 'lucide-react';
import { ROUTES } from '@/constants';

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* CSS-based cinematic background (no external stock images) */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-grid-faint bg-[size:44px_44px] opacity-60 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-primary to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative container px-4 py-20 md:py-28 lg:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-soft text-accent text-xs font-bold tracking-wider uppercase mb-6 border border-accent/20">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Brahmos Gaming 346
          </span>
          <h1 className="font-display font-extrabold text-display-lg md:text-display text-text-primary mb-6 leading-[1.05]">
            Play. Watch.
            <br />
            <span className="text-accent">Reconnect.</span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl mb-9 max-w-xl leading-relaxed">
            Your destination for gaming content from the Brahmos Gaming 346 YouTube
            channel — Free Fire highlights, montages and more, all in one place.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link to={ROUTES.videos} className="btn-primary text-base px-7 py-3.5">
              <Play className="w-5 h-5" /> Watch Videos
            </Link>
            <Link to={ROUTES.shorts} className="btn-secondary text-base px-7 py-3.5">
              <Smartphone className="w-5 h-5" /> Explore Shorts
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}