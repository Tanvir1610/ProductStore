/**
 * seed.ts — Populates the Supabase `products` table from dummyjson.com.
 *
 * Run with:
 *   npx tsx scripts/seed.ts
 *
 * Requires SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const BATCH_SIZE   = 30;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('❌  Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment');
  process.exit(1);
}

// Use service-role key to bypass RLS for seeding
const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

interface DummyProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

async function fetchAllProducts(): Promise<DummyProduct[]> {
  const all: DummyProduct[] = [];
  let skip = 0;
  const limit = 100;

  while (true) {
    const res = await fetch(
      `https://dummyjson.com/products?skip=${skip}&limit=${limit}`,
    );
    const { products, total } = (await res.json()) as {
      products: DummyProduct[];
      total: number;
    };
    all.push(...products);
    skip += limit;
    if (skip >= total) break;
  }

  console.log(`✓  Fetched ${all.length} products from dummyjson.com`);
  return all;
}

async function seed() {
  console.log('🌱  Starting seed…\n');

  const products = await fetchAllProducts();

  // Map camelCase → snake_case for DB
  const rows = products.map(p => ({
    id:                  p.id,
    title:               p.title,
    description:         p.description,
    price:               p.price,
    discount_percentage: p.discountPercentage,
    rating:              p.rating,
    stock:               p.stock,
    brand:               p.brand,
    category:            p.category,
    thumbnail:           p.thumbnail,
    images:              p.images,
  }));

  // Upsert in batches to stay within Supabase payload limits
  for (let i = 0; i < rows.length; i += BATCH_SIZE) {
    const batch = rows.slice(i, i + BATCH_SIZE);
    const { error } = await supabase
      .from('products')
      .upsert(batch, { onConflict: 'id' });

    if (error) {
      console.error(`❌  Batch ${i / BATCH_SIZE + 1} failed:`, error.message);
      process.exit(1);
    }
    process.stdout.write(`  ↳  Upserted rows ${i + 1}–${Math.min(i + BATCH_SIZE, rows.length)}\n`);
  }

  console.log(`\n✅  Seeded ${rows.length} products successfully.`);
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
