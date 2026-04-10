import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  if (isNaN(id)) return NextResponse.json({ error: 'Invalid id' }, { status: 400 });

  const supabase = createClient();
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !data) return NextResponse.json({ error: 'Not found' }, { status: 404 });

  return NextResponse.json({
    id: data.id, title: data.title, description: data.description,
    price: data.price, discountPercentage: data.discount_percentage,
    rating: data.rating, stock: data.stock, brand: data.brand,
    category: data.category, thumbnail: data.thumbnail, images: data.images ?? [],
  });
}
