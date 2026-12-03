import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/useMediaQuery';
import { ROUTES, YOUTUBE } from '@/constants';
import { cn } from '@/utils/cn';
import { Menu, X, Youtube, Search } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: ROUTES.home },
  { label: 'Videos', to: ROUTES.videos },
  { label: 'Shorts', to: ROUTES.shorts },
  { label: 'Live', to: ROUTES.live },
  { label: 'About', to: ROUTES.about },
];

export default function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  // Close the drawer on route change + lock body scroll while open.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-primary/80 backdrop-blur-xl border-b border-line">
      <div className="container flex items-center justify-between px-4 h-16">
        <Link
          to={ROUTES.home}
          className="flex items-center gap-2.5 shrink-0"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Brahmos Gaming — home"
        >
          <span className="w-9 h-9 rounded-lg flex items-center justify-center bg-accent text-primary font-display font-extrabold text-sm tracking-tighter shadow-accent">
            BG
          </span>
          <span className="font-display font-bold text-lg tracking-tight hidden xs:inline sm:inline">
            Brahmos<span className="text-accent">.</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isActive(item.to) ? 'page' : undefined}
              className={cn(
                'relative px-3 py-2 text-sm font-medium transition-colors rounded-md',
                isActive(item.to)
                  ? 'text-text-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-white/5',
              )}
            >
              {item.label}
              {isActive(item.to) && (
                <span className="absolute left-3 right-3 -bottom-px h-0.5 rounded-full bg-accent" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={ROUTES.videos}
            className="hidden md:inline-flex btn-ghost p-2"
            aria-label="Search videos"
          >
            <Search className="w-5 h-5" />
          </Link>
          <a
            href={YOUTUBE.subscribeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-primary text-xs px-4 py-2"
          >
            <Youtube className="w-4 h-4" /> Subscribe
          </a>
          <button
            className="md:hidden p-2 text-text-secondary hover:text-text-primary rounded-md"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {isMobile && isMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden fixed inset-0 top-16 z-40 bg-primary/95 backdrop-blur-xl animate-in fade-in"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="p-4 space-y-1.5" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setIsMenuOpen(false)}
                aria-current={isActive(item.to) ? 'page' : undefined}
                className={cn(
                  'flex items-center justify-between px-4 py-3.5 rounded-lg text-base font-medium transition-colors',
                  isActive(item.to)
                    ? 'bg-accent-soft text-text-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-white/5',
                )}
              >
                {item.label}
                {isActive(item.to) && <span className="w-2 h-2 rounded-full bg-accent" />}
              </Link>
            ))}
            <a
              href={YOUTUBE.subscribeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full mt-3 py-3"
            >
              <Youtube className="w-4 h-4" /> Subscribe on YouTube
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}