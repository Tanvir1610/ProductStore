'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import type { Product, ProductFilters, PaginatedResponse } from '@/types';

interface UseProductsReturn {
  products: Product[];
  total: number;
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  refresh: () => void;
}

export function useProducts(filters: ProductFilters = {}): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const abortRef = useRef<AbortController | null>(null);
  const filtersKey = JSON.stringify(filters);

  const fetchPage = useCallback(
    async (pg: number, append: boolean) => {
      abortRef.current?.abort();
      abortRef.current = new AbortController();

      if (append) setLoadingMore(true);
      else { setLoading(true); setError(null); }

      try {
        const params = new URLSearchParams();
        Object.entries({ ...filters, page: pg, pageSize: 20 }).forEach(
          ([k, v]) => v != null && params.set(k, String(v)),
        );
        const res = await fetch(`/api/products?${params}`, {
          signal: abortRef.current.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: PaginatedResponse<Product> = await res.json();

        setProducts(prev => (append ? [...prev, ...data.data] : data.data));
        setTotal(data.total);
        setHasMore(data.hasMore);
        setPage(pg);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Failed to load products');
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filtersKey],
  );

  // Reset + refetch when filters change
  useEffect(() => {
    setProducts([]);
    setPage(1);
    setHasMore(true);
    void fetchPage(1, false);
    return () => abortRef.current?.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  const loadMore = useCallback(() => {
    if (!loadingMore && !loading && hasMore) void fetchPage(page + 1, true);
  }, [fetchPage, page, loading, loadingMore, hasMore]);

  const refresh = useCallback(() => {
    setProducts([]);
    void fetchPage(1, false);
  }, [fetchPage]);

  return { products, total, loading, loadingMore, error, hasMore, loadMore, refresh };
}
