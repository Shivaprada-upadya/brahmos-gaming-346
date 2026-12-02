import { useEffect, type ReactNode } from 'react';

interface SEOProps {
  title: string;
  description: string;
  pathname: string;
  image?: string;
  type?: 'website' | 'video';
  videoId?: string;
}

export function SEO({
  title,
  description,
  pathname,
  image,
  type = 'website',
  videoId,
}: SEOProps) {
  const baseUrl = 'https://brahmos-gaming.pages.dev';
  const url = `${baseUrl}${pathname}`;
  const ogImage = image || `${baseUrl}/og-default.png`;

  useEffect(() => {
    document.title = `${title} | Brahmos Gaming`;

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setProperty = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', description);
    setMeta('viewport', 'width=device-width, initial-scale=1.0');
    setMeta('theme-color', '#090B10');

    setProperty('og:type', type);
    setProperty('og:url', url);
    setProperty('og:title', title);
    setProperty('og:description', description);
    setProperty('og:image', ogImage);
    setProperty('og:site_name', 'Brahmos Gaming');

    setProperty('twitter:card', 'summary_large_image');
    setProperty('twitter:title', title);
    setProperty('twitter:description', description);
    setProperty('twitter:image', ogImage);

    if (type === 'video' && videoId) {
      setProperty('og:video:url', `https://www.youtube.com/embed/${videoId}`);
      setProperty(
        'og:video:secure_url',
        `https://www.youtube.com/embed/${videoId}`,
      );
      setProperty('og:video:type', 'text/html');
      setProperty('og:video:width', '1280');
      setProperty('og:video:height', '720');
    }

    return () => {
      // Cleanup: remove dynamically added meta tags except title
      [
        'description',
        'viewport',
        'theme-color',
        'og:type',
        'og:url',
        'og:title',
        'og:description',
        'og:image',
        'og:site_name',
        'twitter:card',
        'twitter:title',
        'twitter:description',
        'twitter:image',
        'og:video:url',
        'og:video:secure_url',
        'og:video:type',
        'og:video:width',
        'og:video:height',
      ].forEach((attr) => {
        const el = document.querySelector(`meta[name="${attr}"], meta[property="${attr}"]`);
        if (el) el.remove();
      });
    };
  }, [title, description, pathname, image, type, videoId]);

  return null;
}