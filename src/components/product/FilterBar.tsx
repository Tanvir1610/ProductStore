'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback, useTransition, useEffect, useState } from 'react';
import { SlidersHorizontal, ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const SORT_OPTIONS = [
  { value: '', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function FilterBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [categories, setCategories] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetch('/api/products/categories')
      .then(r => r.json())
      .then(setCategories)
      .catch(() => {});
  }, []);

  const currentCategory = searchParams.get('category') ?? '';
  const currentSort = searchParams.get('sortBy') ?? '';
  const currentMin = searchParams.get('minPrice') ?? '';
  const currentMax = searchParams.get('maxPrice') ?? '';

  const updateParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      params.delete('page'); // Reset to page 1 on filter change
      startTransition(() => router.push(`${pathname}?${params}`));
    },
    [searchParams, pathname, router],
  );

  const clearAll = useCallback(() => {
    startTransition(() => router.push(pathname));
  }, [pathname, router]);

  const hasActiveFilters = currentCategory || currentSort || currentMin || currentMax;

  return (
    <div className="mb-8">
      {/* Toolbar */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        {/* Category pills — horizontal scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide flex-1 min-w-0">
          <button
            onClick={() => updateParam('category', '')}
            className={cn(
              'flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150',
              !currentCategory
                ? 'bg-volt text-ink-900'
                : 'bg-ink-800 text-ink-300 hover:text-ink-100 border border-ink-700 hover:border-ink-500',
            )}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => updateParam('category', cat === currentCategory ? '' : cat)}
              className={cn(
                'flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all duration-150',
                cat === currentCategory
                  ? 'bg-volt text-ink-900'
                  : 'bg-ink-800 text-ink-300 hover:text-ink-100 border border-ink-700 hover:border-ink-500',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1 px-3 py-1.5 text-xs text-ink-400 hover:text-red-400 transition-colors"
            >
              <X size={12} />
              Clear
            </button>
          )}
          <button
            onClick={() => setShowFilters(v => !v)}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-all duration-150',
              showFilters
                ? 'bg-volt/10 text-volt border-volt/30'
                : 'bg-ink-800 text-ink-300 border-ink-700 hover:border-ink-500',
            )}
          >
            <SlidersHorizontal size={14} />
            Filters
          </button>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={currentSort}
              onChange={e => updateParam('sortBy', e.target.value)}
              className="appearance-none pl-3 pr-7 py-1.5 bg-ink-800 border border-ink-700 hover:border-ink-500 rounded-lg text-sm text-ink-200 cursor-pointer focus:outline-none focus:border-volt/50 transition-colors"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Expanded filters panel */}
      {showFilters && (
        <div className="mt-4 p-4 bg-ink-800 rounded-xl border border-ink-700 flex flex-wrap gap-6 animate-scale-in">
          {/* Price range */}
          <div>
            <label className="block text-xs text-ink-400 font-mono uppercase tracking-wider mb-2">
              Price Range
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                defaultValue={currentMin}
                onBlur={e => updateParam('minPrice', e.target.value)}
                className="w-24 px-3 py-1.5 bg-ink-700 border border-ink-600 rounded-lg text-sm text-ink-100 focus:outline-none focus:border-volt/50"
              />
              <span className="text-ink-500 text-sm">–</span>
              <input
                type="number"
                placeholder="Max"
                defaultValue={currentMax}
                onBlur={e => updateParam('maxPrice', e.target.value)}
                className="w-24 px-3 py-1.5 bg-ink-700 border border-ink-600 rounded-lg text-sm text-ink-100 focus:outline-none focus:border-volt/50"
              />
            </div>
          </div>

          {/* Min rating */}
          <div>
            <label className="block text-xs text-ink-400 font-mono uppercase tracking-wider mb-2">
              Min Rating
            </label>
            <div className="flex gap-2">
              {[3, 3.5, 4, 4.5].map(r => (
                <button
                  key={r}
                  onClick={() => updateParam('minRating', String(r))}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-sm border transition-all',
                    searchParams.get('minRating') === String(r)
                      ? 'bg-volt/10 text-volt border-volt/30'
                      : 'bg-ink-700 text-ink-300 border-ink-600 hover:border-ink-400',
                  )}
                >
                  {r}★+
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Loading bar */}
      {isPending && (
        <div className="mt-2 h-0.5 bg-ink-800 rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-volt rounded-full animate-[shimmer_1s_ease_infinite]" />
        </div>
      )}
    </div>
  );
}
