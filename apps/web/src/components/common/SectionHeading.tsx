import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
  icon?: ReactNode;
}

export function SectionHeading({ title, subtitle, href, linkLabel, icon }: SectionHeadingProps) {
  return (
    <div className="flex items-end justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        {icon && <span className="text-accent shrink-0">{icon}</span>}
        <div>
          <h2 className="section-heading">{title}</h2>
          {subtitle && <p className="text-text-secondary text-sm mt-1">{subtitle}</p>}
        </div>
      </div>
      {href && linkLabel && (
        <Link
          to={href}
          className="text-sm font-medium text-accent hover:text-accent-hover transition-colors shrink-0"
        >
          {linkLabel}
        </Link>
      )}
    </div>
  );
}