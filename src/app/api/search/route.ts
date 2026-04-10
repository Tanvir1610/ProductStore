import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.trim() ?? '';
  if (!q) return NextResponse.json({ data: [], total: 0, page: 1, pageSize: 20, hasMore: false });

  const supabase = createClient();
  const { data, count, error } = await supabase
    .from('products')
    .select('*', { count: 'exact' })
    .or(`title.ilike.%${q}%,brand.ilike.%${q}%,category.ilike.%${q}%,description.ilike.%${q}%`)
    .limit(20);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const products = (data ?? []).map(row => ({
    id: row.id, title: row.title, description: row.description,
    price: row.price, discountPercentage: row.discount_percentage,
    rating: row.rating, stock: row.stock, brand: row.brand,
    category: row.category, thumbnail: row.thumbnail, images: row.images ?? [],
  }));

  return NextResponse.json({ data: products, total: count ?? 0, page: 1, pageSize: 20, hasMore: false });
}
