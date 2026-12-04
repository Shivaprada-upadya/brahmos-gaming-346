import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, Search } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { SEO } from '@/components/common/SEO';

export default function NotFound() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = React.useState(searchParams.get('q') || '');

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
      <SEO
        title="404 - Page Not Found"
        description="The page you're looking for doesn't exist on Brahmos Gaming 346."
        pathname="/404"
      />
      <Card className="p-10 max-w-md w-full">
        <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-6 text-accent">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h1 className="font-display font-bold text-6xl text-text-primary mb-2">
          404
        </h1>
        <p className="text-text-secondary text-lg mb-8">
          Page not found. The page you're looking for doesn't exist.
        </p>
        <div className="relative w-full max-w-xs mx-auto mb-8">
          <label htmlFor="notfound-search" className="text-text-secondary text-sm mb-2 block">
            Search videos
          </label>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary" />
          <input
            id="notfound-search"
            type="search"
            placeholder="Search videos…"
            value={query}
            onChange={(e) => setQuery(e.currentTarget.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const params = new URLSearchParams(searchParams);
                if (query) params.set('q', query);
                else params.delete('q');
                window.location.href = `/videos?${params.toString()}`;
              }
            }}
            className="w-full pl-10 pr-4 py-2.5 rounded-md bg-secondary border border-white/10 text-text-primary focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
          />
        </div>
        <Link to="/">
          <Button variant="primary">Go home</Button>
        </Link>
      </Card>
    </div>
  );
}