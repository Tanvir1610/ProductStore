import ProductCard from './ProductCard';
import Pagination from './Pagination';
import EmptyState from './EmptyState';

interface PageProps {
  searchParams: {
    category?: string;
    sortBy?: string;
    minPrice?: string;
    maxPrice?: string;
    page?: string;
  };
}

async function getProducts(searchParams: PageProps['searchParams']) {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  const params = new URLSearchParams();
  const page = searchParams.page ?? '1';
  params.set('page', page);
  params.set('pageSize', '20');
  if (searchParams.category) params.set('category', searchParams.category);
  if (searchParams.sortBy)   params.set('sortBy', searchParams.sortBy);
  if (searchParams.minPrice) params.set('minPrice', searchParams.minPrice);
  if (searchParams.maxPrice) params.set('maxPrice', searchParams.maxPrice);

  const res = await fetch(`${base}/api/products?${params}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export default async function ProductGrid({ searchParams }: PageProps) {
  const { data: products, total, hasMore, page, pageSize } = await getProducts(searchParams);

  if (!products || products.length === 0) {
    return <EmptyState message="No products match your filters." />;
  }

  return (
    <section id="products">
      {/* Count */}
      <p className="text-ink-400 text-sm mb-6">
        Showing{' '}
        <span className="text-ink-100 font-medium">
          {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, total)}
        </span>{' '}
        of <span className="text-ink-100 font-medium">{total}</span> products
      </p>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {products.map((product: { id: number; title: string; description: string; price: number; discountPercentage: number; rating: number; stock: number; brand: string; category: string; thumbnail: string; images: string[] }, i: number) => (
          <ProductCard
            key={product.id}
            product={product}
            style={{ animationDelay: `${i * 30}ms`, opacity: 0, animation: 'fade-up 0.4s ease forwards' }}
          />
        ))}
      </div>

      {/* Pagination */}
      <Pagination
        page={page}
        total={total}
        pageSize={pageSize}
        hasMore={hasMore}
        searchParams={searchParams}
      />
    </section>
  );
}
