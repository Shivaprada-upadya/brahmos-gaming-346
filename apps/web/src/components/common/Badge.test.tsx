import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders default variant with muted styling', () => {
    render(<Badge variant="default">Default</Badge>);
    const badge = screen.getByText('Default');
    expect(badge.className).toContain('bg-text-tertiary/10');
    expect(badge.className).toContain('text-text-tertiary');
    expect(badge.className).toContain('uppercase');
    expect(badge.className).toContain('tracking-wider');
  });

  it('renders accent variant with red styling', () => {
    render(<Badge variant="accent">Accent</Badge>);
    const badge = screen.getByText('Accent');
    expect(badge.className).toContain('bg-accent');
    expect(badge.className).toContain('text-primary');
  });

  it('renders ghost variant with subtle background', () => {
    render(<Badge variant="ghost">Ghost</Badge>);
    const badge = screen.getByText('Ghost');
    expect(badge.className).toContain('bg-white/5');
    expect(badge.className).toContain('text-text-primary');
  });

  it('renders outline variant with border', () => {
    render(<Badge variant="outline">Outline</Badge>);
    const badge = screen.getByText('Outline');
    expect(badge.className).toContain('border');
    expect(badge.className).toContain('border-white/10');
    expect(badge.className).toContain('text-text-secondary');
  });

  it('renders small size with compact text and padding', () => {
    render(<Badge size="sm">Small</Badge>);
    const badge = screen.getByText('Small');
    expect(badge.className).toContain('text-[10px]');
    expect(badge.className).toContain('px-2');
    expect(badge.className).toContain('py-0.5');
  });

  it('renders medium size as default', () => {
    render(<Badge size="md">Medium</Badge>);
    const badge = screen.getByText('Medium');
    expect(badge.className).toContain('text-xs');
    expect(badge.className).toContain('px-2.5');
    expect(badge.className).toContain('py-1');
  });

  it('renders supplied children', () => {
    render(<Badge variant="accent">LIVE NOW</Badge>);
    const badge = screen.getByText('LIVE NOW');
    expect(badge).toBeDefined();
  });

  it('applies custom className alongside variant classes', () => {
    render(<Badge variant="default" className="my-custom-class">Custom</Badge>);
    const badge = screen.getByText('Custom');
    expect(badge.className).toContain('my-custom-class');
    expect(badge.className).toContain('bg-text-tertiary/10');
  });
});
