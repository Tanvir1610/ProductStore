import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('products')
    .select('category')
    .order('category');

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const categories = [...new Set((data ?? []).map(r => r.category as string))];
  return NextResponse.json(categories);
}
