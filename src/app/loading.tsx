import ProductGridSkeleton from '@/components/product/ProductGridSkeleton';

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Filter bar skeleton */}
      <div className="flex gap-2 mb-8 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="skeleton h-8 rounded-full flex-shrink-0" style={{ width: `${60 + i * 12}px` }} />
        ))}
      </div>
      <ProductGridSkeleton count={20} />
    </div>
  );
}
