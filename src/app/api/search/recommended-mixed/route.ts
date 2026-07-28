// API: اختارنا لك - منتجات وخدمات من نفس التصنيف
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const categoryIds  = searchParams.get('categoryIds');   // "1,2,3"
    const limit        = Math.min(parseInt(searchParams.get('limit') || '8'), 16);

    const cookieStore = await cookies();
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get: (n: string) => cookieStore.get(n)?.value,
          set: (n: string, v: string, o: CookieOptions) => cookieStore.set({ name: n, value: v, ...o }),
          remove: (n: string, o: CookieOptions) => cookieStore.set({ name: n, value: '', ...o }),
        },
      }
    );

    const ids = categoryIds
      ? categoryIds.split(',').map(Number).filter(Boolean)
      : [];

    // ---- جلب المنتجات ----
    let productQuery = supabase
      .from('products')
      .select('id, name, price, currency, images, likes_count, category_id, main_category_id')
      .order('likes_count', { ascending: false })
      .limit(limit);

    if (ids.length > 0) {
      productQuery = productQuery.in('category_id', ids);
    }

    const { data: products } = await productQuery;

    // ---- جلب الخدمات ----
    let serviceQuery = supabase
      .from('services')
      .select('id, name, price, currency, images, likes_count, category_id, main_category_id, service_providers(business_name, logo_url)')
      .order('likes_count', { ascending: false })
      .limit(limit);

    if (ids.length > 0) {
      serviceQuery = serviceQuery.in('category_id', ids);
    }

    const { data: services } = await serviceQuery;

    // ---- دمج النتائج وخلطها ----
    const mixedProducts = (products || []).map(p => ({ ...p, type: 'product' as const }));
    const mixedServices = (services || []).map(s => ({ ...s, type: 'service' as const }));

    // خلط المنتجات والخدمات معاً بالتناوب
    const mixed: any[] = [];
    const maxLen = Math.max(mixedProducts.length, mixedServices.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < mixedProducts.length) mixed.push(mixedProducts[i]);
      if (i < mixedServices.length) mixed.push(mixedServices[i]);
    }

    return NextResponse.json(
      { items: mixed.slice(0, limit * 2), success: true },
      { headers: { 'Cache-Control': 'public, s-maxage=120, stale-while-revalidate=300' } }
    );
  } catch (err: any) {
    return NextResponse.json({ items: [], success: false, error: err.message });
  }
}
