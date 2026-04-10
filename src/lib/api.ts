import type { Product, PaginatedResponse, ProductFilters } from '@/types';

const BASE = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';

async function fetchJSON<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, { ...init, next: { revalidate: 60 } });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error ?? `HTTP ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export const api = {
  products: {
    list: (filters: ProductFilters = {}) => {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([k, v]) => v != null && params.set(k, String(v)));
      return fetchJSON<PaginatedResponse<Product>>(`${BASE}/api/products?${params}`);
    },
    byId: (id: number) => fetchJSON<Product>(`${BASE}/api/products/${id}`),
    categories: () => fetchJSON<string[]>(`${BASE}/api/products/categories`),
    search: (query: string) =>
      fetchJSON<PaginatedResponse<Product>>(`${BASE}/api/search?q=${encodeURIComponent(query)}`),
  },
};
