import { NextResponse } from 'next/server';
import { createAdminServerClient } from '@/lib/utils/supabase/server';

export async function GET() {
  const supabase = createAdminServerClient();
  if (!supabase) {
    return NextResponse.json(
      { success: false, error: 'Supabase is not configured' },
      { status: 500 }
    );
  }

  const { data, error } = await supabase
    .from('categories')
    .select('id, name, icon_name, parent_id, is_approved')
    .eq('is_approved', true)
    .order('parent_id', { ascending: true, nullsFirst: true })
    .order('name', { ascending: true });

  if (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }

  return NextResponse.json(
    { success: true, categories: data ?? [] },
    { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=600' } }
  );
}
