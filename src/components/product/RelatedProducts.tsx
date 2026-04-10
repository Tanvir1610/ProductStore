import ProductCard from './ProductCard';

interface Props {
  category: string;
  excludeId: number;
}

async function getRelated(category: string, excludeId: number) {
  const base = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  const res = await fetch(
    `${base}/api/products?category=${encodeURIComponent(category)}&pageSize=5`,
    { next: { revalidate: 300 } },
  );
  if (!res.ok) return [];
  const { data } = await res.json();
  return (data as { id: number; title: string; description: string; price: number; discountPercentage: number; rating: number; stock: number; brand: string; category: string; thumbnail: string; images: string[] }[]).filter(p => p.id !== excludeId).slice(0, 4);
}

export default async function RelatedProducts({ category, excludeId }: Props) {
  const related = await getRelated(category, excludeId);
  if (!related.length) return null;

  return (
    <section className="mt-20 pt-12 border-t border-ink-800">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-display text-2xl font-black">
          More in <span className="text-volt capitalize">{category}</span>
        </h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {related.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
