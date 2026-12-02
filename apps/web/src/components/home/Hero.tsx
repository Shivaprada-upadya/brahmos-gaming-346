import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CHANNEL, YOUTUBE } from '@/constants';
import { cn } from '@/utils/cn';

interface HeroProps {}

export default function Hero() {
  const [scrollToVideos, setScrollToVideos] = useState(false);

  return (
    <section className="relative overflow-hidden bg-secondary py-20 md:py-32">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10 pointer-events-none" />
      <div className="relative z-10 container px-4 max-w-3xl text-center">
        <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold tracking-wider uppercase mb-6">
          Brahmos Gaming
        </span>
        <h1 className="font-display font-bold text-4xl md:text-6xl text-text-primary mb-6 tracking-tight leading-tight">
          Play. Watch. Reconnect.
        </h1>
        <p className="text-text-secondary text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Discover and watch existing videos from the Brahmos Gaming YouTube
          channel. Your destination for gaming content, organized for you.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => setScrollToVideos(true)}
            className="flex items-center gap-2 px-6 py-3 bg-accent text-primary text-sm font-bold tracking-wider hover:bg-red-600 transition-colors"
          >
            Browse videos <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={YOUTUBE.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-white/10 rounded-md text-sm font-medium text-text-primary hover:bg-white/5 transition-colors"
          >
            Subscribe on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}