import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { z } from 'zod';

const QuerySchema = z.object({
  query: z.string().optional(),
  category: z.string().optional(),
  minPrice: z.coerce.number().optional(),
  maxPrice: z.coerce.number().optional(),
  minRating: z.coerce.number().optional(),
  sortBy: z.enum(['price_asc', 'price_desc', 'rating', 'newest']).optional(),
  page: z.coerce.number().default(1),
  pageSize: z.coerce.number().default(20),
});

export async function GET(req: NextRequest) {
  try {
    const params = Object.fromEntries(req.nextUrl.searchParams);
    const { query, category, minPrice, maxPrice, minRating, sortBy, page, pageSize } =
      QuerySchema.parse(params);

    const supabase = createClient();
    let qb = supabase.from('products').select('*', { count: 'exact' });

    if (query) qb = qb.ilike('title', `%${query}%`);
    if (category) qb = qb.eq('category', category);
    if (minPrice != null) qb = qb.gte('price', minPrice);
    if (maxPrice != null) qb = qb.lte('price', maxPrice);
    if (minRating != null) qb = qb.gte('rating', minRating);

    switch (sortBy) {
      case 'price_asc':  qb = qb.order('price', { ascending: true });  break;
      case 'price_desc': qb = qb.order('price', { ascending: false }); break;
      case 'rating':     qb = qb.order('rating', { ascending: false }); break;
      default:           qb = qb.order('id', { ascending: true }); break;
    }

    const from = (page - 1) * pageSize;
    qb = qb.range(from, from + pageSize - 1);

    const { data, count, error } = await qb;
    if (error) throw error;

    // Map snake_case DB columns → camelCase app model
    const products = (data ?? []).map(row => ({
      id: row.id,
      title: row.title,
      description: row.description,
      price: row.price,
      discountPercentage: row.discount_percentage,
      rating: row.rating,
      stock: row.stock,
      brand: row.brand,
      category: row.category,
      thumbnail: row.thumbnail,
      images: row.images ?? [],
    }));

    return NextResponse.json({
      data: products,
      total: count ?? 0,
      page,
      pageSize,
      hasMore: from + pageSize < (count ?? 0),
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
