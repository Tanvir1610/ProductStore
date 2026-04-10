import { Suspense } from 'react';
import SearchResults from '@/components/product/SearchResults';
import ProductGridSkeleton from '@/components/product/ProductGridSkeleton';

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q ?? '';
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-display text-3xl font-bold mb-2">
        {query ? <>Results for <span className="text-volt">&ldquo;{query}&rdquo;</span></> : 'Search'}
      </h1>
      <Suspense fallback={<ProductGridSkeleton />} key={query}>
        <SearchResults query={query} />
      </Suspense>
    </div>
  );
}
