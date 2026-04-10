import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { ok, err } from '@/lib/api'

export async function GET() {
  try {
    const supabase = await createClient()

    const { data, error } = await supabase
      .from('products')
      .select('category')
      .order('category')

    if (error) return NextResponse.json(err(error.message), { status: 500 })

    // Deduplicate categories
    const categories = [...new Set((data ?? []).map(r => r.category))].sort()

    return NextResponse.json(ok(categories))
  } catch {
    return NextResponse.json(err('Internal server error'), { status: 500 })
  }
}
