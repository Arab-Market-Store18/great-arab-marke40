import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { createAdminServerClient } from '@/lib/utils/supabase/server';

async function getAuthenticatedUser(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: () => {},
    },
  });
  const { data } = await supabase.auth.getUser();
  return data.user;
}

export async function POST(request: NextRequest) {
  try {
    const user = await getAuthenticatedUser(request);
    if (!user) {
      return NextResponse.json({ success: false, message: 'يجب تسجيل الدخول أولاً.' }, { status: 401 });
    }

    const body = await request.json();
    const durationDays = Number(body.duration_days);
    let spaceId = Number(body.space_id);
    if ((!body.use_default_space && !Number.isInteger(spaceId)) || !Number.isInteger(durationDays) || durationDays <= 0) {
      return NextResponse.json({ success: false, message: 'بيانات المساحة أو المدة غير صحيحة.' }, { status: 400 });
    }

    const admin = createAdminServerClient();
    if (!admin) return NextResponse.json({ success: false, message: 'إعدادات قاعدة البيانات ناقصة.' }, { status: 500 });

    let space;
    let spaceError;
    if (body.use_default_space) {
      const fallback = await admin
        .from('advertisement_spaces')
        .select('id, price, price_per_day, is_active')
        .eq('is_active', true)
        .order('id')
        .limit(1)
        .maybeSingle();
      space = fallback.data;
      spaceError = fallback.error;
      spaceId = space?.id;
    } else {
      const result = await admin
        .from('advertisement_spaces')
        .select('id, price, price_per_day, is_active')
        .eq('id', spaceId)
        .single();
      space = result.data;
      spaceError = result.error;
    }
    if (spaceError || !space?.is_active) {
      return NextResponse.json({ success: false, message: 'المساحة الإعلانية غير متاحة.' }, { status: 400 });
    }

    const startDate = body.start_date || new Date().toISOString().slice(0, 10);
    const end = new Date(`${startDate}T00:00:00Z`);
    end.setUTCDate(end.getUTCDate() + durationDays);
    const endDate = body.end_date || end.toISOString().slice(0, 10);

    const { data: created, error } = await admin
      .from('advertisement_requests')
      .insert({
        user_id: user.id,
        space_id: spaceId,
        title: String(body.title || ''),
        description: String(body.description || ''),
        image_url: body.image_url || null,
        target_url: body.target_url || null,
        start_date: startDate,
        end_date: endDate,
        duration_days: durationDays,
        status: 'pending',
        admin_approval_status: 'pending',
      })
      .select()
      .single();
    if (error) throw error;

    const content = Array.isArray(body.content)
      ? body.content.filter((item: any) => item?.image_url).map((item: any) => ({
          request_id: created.id,
          space_id: spaceId,
          image_url: item.image_url,
          target_url: body.target_url || null,
          alt_text: body.title || '',
        }))
      : [];
    if (content.length) {
      const { error: contentError } = await admin.from('advertisement_content').insert(content);
      if (contentError) throw contentError;
    }

    return NextResponse.json({ success: true, data: created });
  } catch (error: any) {
    console.error('Advertisement request API error:', error);
    return NextResponse.json({ success: false, message: error.message || 'فشل إنشاء الطلب.' }, { status: 500 });
  }
}