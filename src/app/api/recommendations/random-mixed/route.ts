// API: قد تعجبك - منتجات وخدمات عشوائية من المنصة
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function GET(request: NextRequest) {
  try {
    const searchParams  = request.nextUrl.searchParams;
    const limit         = Math.min(parseInt(searchParams.get('limit') || '8'), 16);
    const excludeCatIds = searchParams.get('excludeCategoryIds');
    const exIds         = excludeCatIds
      ? excludeCatIds.split(',').map(Number).filter(Boolean)
      : [];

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

    // ---- منتجات عشوائية ----
    let productQuery = supabase
      .from('products')
      .select('id, name, price, currency, images, likes_count, category_id, main_category_id')
      .order('created_at', { ascending: false })
      .limit(limit + 4);

    if (exIds.length > 0) {
      productQuery = productQuery.not('category_id', 'in', `(${exIds.join(',')})`);
    }

    const { data: products } = await productQuery;

    // ---- خدمات عشوائية ----
    let serviceQuery = supabase
      .from('services')
      .select('id, name, price, currency, images, likes_count, category_id, main_category_id, service_providers(business_name, logo_url)')
      .order('created_at', { ascending: false })
      .limit(limit + 4);

    if (exIds.length > 0) {
      serviceQuery = serviceQuery.not('category_id', 'in', `(${exIds.join(',')})`);
    }

    const { data: services } = await serviceQuery;

    // ---- خلط عشوائي ----
    const shuffle = <T>(arr: T[]): T[] => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const mixedProducts = shuffle((products || []).map(p => ({ ...p, type: 'product' as const })));
    const mixedServices = shuffle((services || []).map(s => ({ ...s, type: 'service' as const })));

    const mixed: any[] = [];
    const maxLen = Math.max(mixedProducts.length, mixedServices.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < mixedProducts.length) mixed.push(mixedProducts[i]);
      if (i < mixedServices.length) mixed.push(mixedServices[i]);
    }

    return NextResponse.json(
      { items: mixed.slice(0, limit * 2), success: true },
      { headers: { 'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=180' } }
    );
  } catch (err: any) {
    return NextResponse.json({ items: [], success: false, error: err.message });
  }
}
