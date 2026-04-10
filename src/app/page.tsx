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
        <FilterBar />
        <Suspense fallback={<ProductGridSkeleton />} key={JSON.stringify(searchParams)}>
          <ProductGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
