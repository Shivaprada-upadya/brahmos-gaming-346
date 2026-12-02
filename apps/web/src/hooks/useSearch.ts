import { useState, useMemo } from 'react';

export function useSearch<T>(items: T[], searchFields: (item: T) => string[]) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return items;
    const lower = query.toLowerCase();
    return items.filter((item) =>
      searchFields(item).some((field) => field.toLowerCase().includes(lower)),
    );
  }, [items, query]);

  return { query, setQuery, results, hasResults: results.length > 0 };
}

export function useSort<T>(items: T[], sorter: (a: T, b: T, dir: 'asc' | 'desc') => number) {
  const [sortBy, setSortBy] = useState<keyof T | null>(null);
  const [direction, setDirection] = useState<'asc' | 'desc'>('asc');

  const sorted = useMemo(() => {
    if (!sortBy) return items;
    return [...items].sort((a, b) => sorter(a, b, direction));
  }, [items, sortBy, direction]);

  return { sorted, sortBy, direction, setSortBy, setDirection };
}