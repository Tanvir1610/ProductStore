'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search, X, Loader2 } from 'lucide-react';
import { useDebounce } from '@/hooks/useDebounce';

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get('q') ?? '');
  const [isFocused, setIsFocused] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const debouncedValue = useDebounce(value, 400);

  // Navigate when debounced value changes
  useEffect(() => {
    const q = debouncedValue.trim();
    if (q.length < 2) return;
    setIsNavigating(true);
    router.push(`/search?q=${encodeURIComponent(q)}`);
    const t = setTimeout(() => setIsNavigating(false), 600);
    return () => clearTimeout(t);
  }, [debouncedValue, router]);

  const handleClear = useCallback(() => {
    setValue('');
    inputRef.current?.focus();
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const q = value.trim();
      if (!q) return;
      router.push(`/search?q=${encodeURIComponent(q)}`);
    },
    [value, router],
  );

  return (
    <form onSubmit={handleSubmit} role="search" className="w-full">
      <div
        className={`relative flex items-center rounded-lg border transition-all duration-200 ${
          isFocused
            ? 'border-volt/60 bg-ink-800 shadow-[0_0_0_3px_rgba(203,255,77,0.08)]'
            : 'border-ink-700 bg-ink-800 hover:border-ink-600'
        }`}
      >
        {/* Icon */}
        <div className="pl-3 pr-2 flex-shrink-0">
          {isNavigating ? (
            <Loader2 size={16} className="text-volt animate-spin" />
          ) : (
            <Search size={16} className={`transition-colors ${isFocused ? 'text-volt' : 'text-ink-400'}`} />
          )}
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="search"
          value={value}
          onChange={e => setValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search products, brands, categories…"
          autoComplete="off"
          className="flex-1 py-2 pr-2 bg-transparent text-sm text-ink-100 placeholder:text-ink-500 focus:outline-none"
        />

        {/* Clear */}
        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="pr-3 text-ink-500 hover:text-ink-200 transition-colors"
            aria-label="Clear search"
          >
            <X size={14} />
          </button>
        )}
      </div>
    </form>
  );
}
