import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { CHANNEL, ROUTES, BRAND } from '@/constants';
import { cn } from '@/utils/cn';
import { Play, GitHub, ExternalLink, Menu, X, Youtube } from 'lucide-react';

interface HeaderProps {}

export default function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-secondary/95 backdrop-blur border-b border-white/5">
      <div className="container flex items-center justify-between px-4 py-3">
        <Link
          to={ROUTES.home}
          className="flex items-center gap-2"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center bg-accent text-primary font-display font-bold text-xs tracking-tighter`}>
            BG
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            Brahmos Gaming
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {[
            { label: 'Home', to: ROUTES.home },
            { label: 'Videos', to: ROUTES.videos },
            { label: 'Playlists', to: ROUTES.playlists },
            { label: 'About', to: ROUTES.about },
            { label: 'Privacy', to: ROUTES.privacy },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'text-sm font-medium transition-colors',
                isActive(item.to)
                  ? 'text-accent'
                  : 'text-text-secondary hover:text-text-primary',
              )}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to={YOUTUBE.channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
          >
            <Youtube className="w-4 h-4" /> <span>YouTube</span>
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-md bg-accent text-primary text-xs font-bold tracking-wider hover:bg-red-600 transition-colors"
            onClick={() => window.open(YOUTUBE.subscribeUrl, '_blank')}
          >
            <Youtube className="w-3 h-3 fill-current" /> Subscribe
          </button>
          <button
            className="md:hidden p-1.5 text-text-secondary hover:text-text-primary"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {isMobile && isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-secondary/90 backdrop-blur">
          <div className="absolute top-0 right-0 p-4">
            <button
              className="p-1.5 text-text-secondary hover:text-text-primary"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="p-6 space-y-3">
            {[
              { label: 'Home', to: ROUTES.home },
              { label: 'Videos', to: ROUTES.videos },
              { label: 'Playlists', to: ROUTES.playlists },
              { label: 'About', to: ROUTES.about },
              { label: 'Privacy', to: ROUTES.privacy },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  'block px-3 py-2 rounded-md text-sm font-medium transition-colors',
                  isActive(item.to)
                    ? 'bg-accent text-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5',
                )}
              >
                {item.label}
              </Link>
            ))}
            <button
              onClick={() => {
                window.open(YOUTUBE.subscribeUrl, '_blank');
                setIsMenuOpen(false);
              }}
              className="w-full px-3 py-2 rounded-md bg-accent text-primary text-sm font-bold tracking-wider text-center"
            >
              Subscribe on YouTube
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}