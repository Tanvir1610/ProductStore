import { Suspense } from 'react';
import ProductGrid from '@/components/product/ProductGrid';
import FilterBar from '@/components/product/FilterBar';
import HeroBanner from '@/components/layout/HeroBanner';
import ProductGridSkeleton from '@/components/product/ProductGridSkeleton';

interface PageProps {
  searchParams: {
    category?: string;
    sortBy?: string;
    minPrice?: string;
    maxPrice?: string;
    page?: string;
  };
}

export default function HomePage({ searchParams }: PageProps) {
  return (
    <>
      <HeroBanner />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* FilterBar uses useSearchParams → must be in Suspense */}
        <Suspense fallback={<FilterBarSkeleton />}>
          <FilterBar />
        </Suspense>
        <Suspense
          fallback={<ProductGridSkeleton />}
          key={JSON.stringify(searchParams)}
        >
          <ProductGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}

function FilterBarSkeleton() {
  return (
    <div className="flex gap-2 mb-8 overflow-hidden">
      {Array.from({ length: 7 }).map((_, i) => (
        <div
          key={i}
          className="skeleton h-8 rounded-full flex-shrink-0"
          style={{ width: `${60 + i * 10}px` }}
        />
      ))}
    </div>
  );
}
