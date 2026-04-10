import ProductCard from './ProductCard';
import EmptyState from './EmptyState';

async function searchProducts(query: string) {
  if (!query.trim()) return { data: [], total: 0 };
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  const res = await fetch(
    `${base}/api/search?q=${encodeURIComponent(query)}`,
    { cache: 'no-store' },
  );
  if (!res.ok) return { data: [], total: 0 };
  return res.json();
}

export default async function SearchResults({ query }: { query: string }) {
  if (!query.trim()) {
    return (
      <EmptyState
        icon="⌕"
        message="Start typing to search products, brands, or categories."
      />
    );
  }

  const { data: products, total } = await searchProducts(query);

  if (!products.length) {
    return (
      <EmptyState
        icon="○"
        message={`No results found for "${query}". Try a different keyword.`}
      />
    );
  }

  return (
    <div>
      <p className="text-ink-400 text-sm mb-6">
        Found <span className="text-ink-100 font-medium">{total}</span> results
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map((p: { id: number; title: string; description: string; price: number; discountPercentage: number; rating: number; stock: number; brand: string; category: string; thumbnail: string; images: string[] }) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
