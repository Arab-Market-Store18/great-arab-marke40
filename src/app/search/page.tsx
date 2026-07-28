// app/search/page.tsx  - Server Component مع Streaming
import { Suspense } from 'react';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import SearchClient from '@/features/search/SearchClient';
import SearchPageSkeleton from '@/features/search/SearchPageSkeleton';
import {
  normalizeArabicText,
  expandQueryWithSynonyms,
  correctTypos,
  splitCompoundWords,
} from '@/lib/arabic-search-utils';

// ---- Metadata ديناميكية ----
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}): Promise<Metadata> {
  const params = await searchParams;
  const q = params.q || '';
  return {
    title: q ? `نتائج بحث "${q}" — متجرنا` : 'البحث — متجرنا',
    description: q
      ? `اعثر على أفضل المنتجات المتعلقة بـ "${q}" بأسعار منافسة وشحن سريع.`
      : 'ابحث عن أي منتج في متجرنا بسهولة وسرعة.',
  };
}

// ---- جلب البيانات من السيرفر ----
async function fetchSearchResults(query: string, page: number) {
  if (!query.trim()) return { products: [], total: 0 };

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

  const corrected  = correctTypos(query);
  const split      = splitCompoundWords(corrected);
  const normalized = normalizeArabicText(split);
  const synonyms   = expandQueryWithSynonyms(normalized);

  const PAGE_SIZE = 20;

  const { data, count, error } = await supabase
    .from('products')
    .select(
      `id, name, description, price, currency,
       images, likes_count, created_at, seller_id, category_id,
       sellers:seller_id (id, business_name, logo_url, city)`,
      { count: 'exact' }
    )
    .or(
      synonyms
        .slice(0, 5)
        .map(t => `name.ilike.%${t}%`)
        .join(',') +
        `,description.ilike.%${normalized}%`
    )
    .order('likes_count', { ascending: false })
    .range((page - 1) * PAGE_SIZE, page * PAGE_SIZE - 1);

  if (error) throw new Error(error.message);
  return { products: data || [], total: count ?? 0 };
}

// ---- الصفحة الرئيسية ----
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || '';
  const page  = Math.max(1, parseInt(params.page || '1', 10));

  let initialProducts: any[] = [];
  let initialTotal            = 0;
  let initialError: string | null = null;

  try {
    const result = await fetchSearchResults(query, page);
    initialProducts = result.products;
    initialTotal    = result.total;
  } catch (err: any) {
    initialError = err.message || 'خطأ في تحميل النتائج';
  }

  return (
    <Suspense fallback={<SearchPageSkeleton />}>
      <SearchClient
        initialProducts={initialProducts}
        initialTotal={initialTotal}
        initialPage={page}
        initialError={initialError}
      />
    </Suspense>
  );
}
