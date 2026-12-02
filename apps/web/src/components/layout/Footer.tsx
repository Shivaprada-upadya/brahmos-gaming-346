import { CHANNEL, YOUTUBE } from '@/constants';
import { Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-secondary pt-10 pb-8">
      <div className="container px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded flex items-center justify-center bg-accent text-primary font-display font-bold text-[10px] tracking-tighter">
              BG
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Brahmos Gaming
            </span>
          </div>
          <p className="text-text-secondary text-sm">
            PLAY. WATCH. RECONNECT. A fan platform to discover and watch existing
            videos from the Brahmos Gaming YouTube channel.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-text-primary font-medium mb-4">Channel</h3>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <a
                  href={YOUTUBE.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors"
                >
                  YouTube Channel
                </a>
              </li>
              <li>
                <a
                  href={YOUTUBE.subscribeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-text-primary transition-colors"
                >
                  Subscribe
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-text-primary font-medium mb-4">Platform</h3>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <a
                  href="/videos"
                  className="hover:text-text-primary transition-colors"
                >
                  Video Library
                </a>
              </li>
              <li>
                <a
                  href="/playlists"
                  className="hover:text-text-primary transition-colors"
                >
                  Playlists
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-text-primary transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="/privacy" className="hover:text-text-primary transition-colors">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-text-primary font-medium mb-4">Connect</h3>
            <ul className="space-y-2 text-text-secondary text-sm">
              <li>
                <a
                  href={YOUTUBE.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-text-primary transition-colors"
                >
                  <Youtube className="w-4 h-4" /> YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-text-secondary/70">
            Brahmos Gaming is a fan platform. All video content is hosted by
            YouTube. No videos are downloaded, rehosted, or created.
          </p>
          <div className="flex gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-secondary/70 hover:text-text-primary transition-colors"
              aria-label="GitHub"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C-4.422 18.07-3.667 17.7-3.667 17.7-2.597 15.87-1.424 15.7-1.424 15.7C-1.058 14.88-.579 14.73.067 14.84c.392 1.028 1.48 1.747 2.53 1.758.099.111.168.272.177.426.498 2.949 2.625 4.99 5.407 4.99 1.035 0 2.046-.31 2.842-.784 3.118-1.44 4.282-3.68 4.282-3.68-1.085-.743-2.648-1.29-3.334-1.624C8.692 17.02 7.097 17.65 7.097 17.65C7.935 17.65 9.21 16.48 9.21 16.48 10.74 15.92 12.34 15.57 13.52 15.19 13.84 13.88 14.68 14.23 15.38 14.13 16.12 13.68 17.49 15.05 18.37 16.55 18.37 16.55 17.93 18.75 19.59 18.75 19.59 20.2 19.31 21.17 17.46 21.17 17.46c-1.13-1.13-1.58-2.95-1.58-2.95-2.47-1.69-3.28-2.22-3.28-2.22-2.68-.89-3.45-1.3-3.45-1.3C12.29 9.12 10.73 9.12 10.73 9.12 9.21 9.36 8.61 10.02 8.61 10.02 7.58 10.28 7.01 11.26 7.01 11.26c-.276 1.11-.47 2.17-.47 2.17 0 1.18.42 2.27 1.09 3.06C7.83 13.97 9.53 15.29 12 15.29c2.469 0 4.168-1.312 5.203-3.174.743-.926 1.113-2.027 1.113-3.174 0-1.678-1.323-3.04-3.12-3.224-.286-.08-.616-.14-.992-.14-.827 0-1.396.45-1.598 1.1-.192.294-.277.635-.229.954.046.266.147.505.274.726.617.994 1.451 1.587 2.43 1.658.446.032.862.07 1.286.07 2.035 0 3.69-1.646 3.69-3.673 0-2.039-1.533-3.706-3.489-3.706-1.042 0-1.957.394-2.683 1.036-.488-.207-1.02-.36-1.56-.36-.378 0-.74.148-1.02.403-.28.255-.415.615-.31.977.105.363.26.705.43.958C10.6 16.5 12.5 18 15 18c2.5 0 4.5-2 4.5-4.5 0-2.5-2-4.5-4.5-4.5"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}