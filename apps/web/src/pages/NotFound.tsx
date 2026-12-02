import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { SEO } from '@/components/common/SEO';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <SEO
        title="404 - Page Not Found"
        description="The page you're looking for doesn't exist on Brahmos Gaming."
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
        <Link to="/">
          <Button variant="primary">Go home</Button>
        </Link>
      </Card>
    </div>
  );
}