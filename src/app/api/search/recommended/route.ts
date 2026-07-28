// API Route: جلب المنتجات الموصى بها حسب القسم
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const mainCategoryId = searchParams.get('mainCategoryId');
    const subCategoryId = searchParams.get('subCategoryId');
    const limit = parseInt(searchParams.get('limit') || '12');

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

    // استعلام المنتجات الموصى بها
    let query = supabase
      .from('products')
      .select(`
        id, name, price, currency, images, likes_count, created_at,
        sellers (id, business_name, logo_url),
        main_category:main_category_id (id, name),
        sub_category:category_id (id, name)
      `)
      .eq('is_active', true)
      .eq('is_approved', true)
      .order('likes_count', { ascending: false })
      .limit(limit);

    // تطبيق فلاتر القسم
    if (subCategoryId) {
      query = query.eq('category_id', parseInt(subCategoryId));
    } else if (mainCategoryId) {
      query = query.eq('main_category_id', parseInt(mainCategoryId));
    }

    const { data, error } = await query;

    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: 400 }
      );
    }

    return NextResponse.json({
      products: data || [],
      success: true,
    });
  } catch (error) {
    console.error('خطأ في جلب المنتجات الموصى بها:', error);
    return NextResponse.json(
      { error: 'فشل جلب المنتجات الموصى بها' },
      { status: 500 }
    );
  }
}
