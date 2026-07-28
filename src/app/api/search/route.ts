// app/api/search/route.ts
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import {
  normalizeArabicText,
  expandQueryWithSynonyms,
  correctTypos,
  splitCompoundWords,
  detectSearchIntent,
} from '@/lib/arabic-search-utils';

export const runtime = 'nodejs';

export async function GET(request: Request) {
  const start = Date.now();
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name: string) => cookieStore.get(name)?.value,
        set: (name: string, value: string, options: CookieOptions) =>
          cookieStore.set({ name, value, ...options }),
        remove: (name: string, options: CookieOptions) =>
          cookieStore.set({ name, value: '', ...options }),
      },
    }
  );

  try {
    const { searchParams } = new URL(request.url);
    const rawQuery   = searchParams.get('q') || '';
    const page       = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const lightMode  = searchParams.get('light') === '1';
    const pageSize   = lightMode ? 6 : 20;
    const minPrice   = parseFloat(searchParams.get('min_price') || '0') || 0;
    const maxPrice   = parseFloat(searchParams.get('max_price') || '0') || 0;
    const categoryId = parseInt(searchParams.get('category') || '0', 10) || null;

    if (!rawQuery.trim()) {
      return NextResponse.json({
        products: [], total: 0, page: 1, pageSize,
        totalPages: 0, hasNextPage: false, hasPreviousPage: false,
        facets: null, query: '', executionTime: '0ms', lightMode,
      });
    }

    // ---- تحضير مصطلح البحث ----
    const corrected  = correctTypos(rawQuery);
    const split      = splitCompoundWords(corrected);
    const normalized = normalizeArabicText(split);
    const intent     = detectSearchIntent(rawQuery);
    const synonyms   = expandQueryWithSynonyms(normalized);

    // نبني استعلام بحث نصي كامل (tsquery)
    const primaryTerm = normalized
      .split(/\s+/)
      .filter(Boolean)
      .map(w => `${w}:*`)
      .join(' & ');

    const { data: { user } } = await supabase.auth.getUser();

    // ---- بناء الاستعلام ----
    let query = supabase
      .from('products')
      .select(`
        id, name, description, price, currency,
        images, likes_count, created_at, seller_id, category_id,
        sellers:seller_id (id, business_name, logo_url, city)
      `, { count: 'exact' })
      .or(
        synonyms
          .slice(0, 5)
          .map(term => `name.ilike.%${term}%`)
          .join(',') +
        `,description.ilike.%${normalized}%`
      )
      .range((page - 1) * pageSize, page * pageSize - 1);

    if (minPrice > 0) query = query.gte('price', minPrice);
    if (maxPrice > 0) query = query.lte('price', maxPrice);
    if (categoryId)   query = query.eq('category_id', categoryId);

    // ترتيب حسب النية
    switch (intent) {
      case 'price_low':  query = query.order('price',      { ascending: true });  break;
      case 'price_high': query = query.order('price',      { ascending: false }); break;
      case 'newest':     query = query.order('created_at', { ascending: false }); break;
      case 'best':       query = query.order('likes_count',{ ascending: false }); break;
      default:           query = query.order('likes_count',{ ascending: false }); break;
    }

    const { data, error, count } = await query;
    if (error) throw error;

    const total      = count ?? 0;
    const totalPages = Math.ceil(total / pageSize);
    const execMs     = Date.now() - start;

    // ---- الفئات المتوفرة في النتائج ----
    const facets = data
      ? {
          breadcrumbs: [],
          mainCategories: [],
          subCategories: [],
        }
      : null;

    return NextResponse.json(
      {
        products: data || [],
        total,
        page,
        pageSize,
        totalPages,
        hasNextPage:     page < totalPages,
        hasPreviousPage: page > 1,
        facets,
        query: rawQuery,
        correctedQuery: corrected !== rawQuery ? corrected : null,
        executionTime: `${execMs}ms`,
        lightMode,
        intent,
      },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300',
        },
      }
    );
  } catch (error: any) {
    return NextResponse.json(
      { message: error.message || 'خطأ في الخادم' },
      { status: 500 }
    );
  }
}

// ---- Autocomplete endpoint ----
export async function POST(request: Request) {
  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get: (name: string) => cookieStore.get(name)?.value,
        set: (name: string, value: string, options: CookieOptions) =>
          cookieStore.set({ name, value, ...options }),
        remove: (name: string, options: CookieOptions) =>
          cookieStore.set({ name, value: '', ...options }),
      },
    }
  );

  try {
    const { q } = await request.json();
    if (!q || q.trim().length < 2) {
      return NextResponse.json({ suggestions: [] });
    }

    const normalized = normalizeArabicText(correctTypos(q));

    const { data } = await supabase
      .from('products')
      .select('id, name, price, images')
      .ilike('name', `%${normalized}%`)
      .order('likes_count', { ascending: false })
      .limit(6);

    return NextResponse.json(
      { suggestions: data || [] },
      { headers: { 'Cache-Control': 'public, s-maxage=30' } }
    );
  } catch {
    return NextResponse.json({ suggestions: [] });
  }
}
