import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// صور الإعلان الافتراضي (ورشة الأندلس) — مخزّنة في /public/default-ads/
const DEFAULT_AD_IMAGES = [
  '/default-ads/1733915820749.jpg',
  '/default-ads/1734264532321.jpg',
  '/default-ads/IMG-20241204-WA0005.jpg',
  '/default-ads/IMG-20241204-WA0006.jpg',
];

export async function POST() {
  if (!SUPABASE_URL || !SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: 'متغيرات البيئة مفقودة' }, { status: 500 });
  }

  const admin = createClient(SUPABASE_URL, SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const results: Record<string, unknown> = {};

  // ── 1. التحقق من وجود مساحة homepage ─────────────────────────────────
  const { data: homepageSpace, error: spaceErr } = await admin
    .from('advertisement_spaces')
    .select('id, label')
    .eq('location', 'homepage')
    .single();

  if (spaceErr || !homepageSpace) {
    return NextResponse.json({
      error: 'لم يتم العثور على مساحة homepage في advertisement_spaces',
      details: spaceErr,
    }, { status: 500 });
  }

  results.homepage_space_id = homepageSpace.id;

  // ── 2. جلب أول مستخدم عبر service role ───────────────────────────────
  const { data: usersData, error: usersErr } = await admin.auth.admin.listUsers({ perPage: 1 });
  const firstUser = usersData?.users?.[0];

  if (!firstUser) {
    return NextResponse.json({
      success: false,
      message: 'لا يوجد مستخدمون بعد. سجّل الدخول في الموقع أولاً ثم أعد الطلب.',
    });
  }

  results.user_id = firstUser.id;

  // ── 3. التحقق من وجود الإعلان الافتراضي مسبقاً ───────────────────────
  const { data: existingAd } = await admin
    .from('advertisement_requests')
    .select('id, status')
    .eq('title', 'ورشة الأندلس للألمنيوم')
    .eq('space_id', homepageSpace.id)
    .maybeSingle();

  if (existingAd) {
    // تحقق من وجود محتوى الإعلان، وأضفه إن كان مفقوداً
    const { data: existingContent } = await admin
      .from('advertisement_content')
      .select('id')
      .eq('request_id', existingAd.id)
      .limit(1);

    if (!existingContent || existingContent.length === 0) {
      const contentRows = DEFAULT_AD_IMAGES.map((url, i) => ({
        request_id: existingAd.id,
        space_id: homepageSpace.id,
        image_url: url,
        alt_text: `ورشة الأندلس للألمنيوم - صورة ${i + 1}`,
      }));
      await admin.from('advertisement_content').insert(contentRows);
      return NextResponse.json({
        success: true,
        message: 'الإعلان موجود — تم إضافة الصور المفقودة',
        ad_id: existingAd.id,
        content_rows: contentRows.length,
        ...results,
      });
    }

    return NextResponse.json({
      success: true,
      message: 'الإعلان الافتراضي موجود مسبقاً مع صوره',
      ad_id: existingAd.id,
      status: existingAd.status,
      ...results,
    });
  }

  // ── 4. إنشاء طلب الإعلان الافتراضي ──────────────────────────────────
  const today = new Date().toISOString().split('T')[0];
  const endDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const { data: newAd, error: adError } = await admin
    .from('advertisement_requests')
    .insert({
      user_id: firstUser.id,
      space_id: homepageSpace.id,
      title: 'ورشة الأندلس للألمنيوم',
      description: 'ورشة الأندلس المتميزة للألمنيوم — أجود أعمال الألمنيوم في المنطقة. نوافذ، أبواب، واجهات زجاجية بأسعار منافسة.',
      image_url: DEFAULT_AD_IMAGES[0],
      target_url: 'tel:774279104',
      start_date: today,
      end_date: endDate,
      duration_days: 365,
      status: 'active',
      admin_approval_status: 'approved',
    })
    .select()
    .single();

  if (adError) {
    return NextResponse.json({
      error: 'فشل إنشاء طلب الإعلان',
      details: adError,
    }, { status: 500 });
  }

  results.ad_id = newAd.id;

  // ── 5. إنشاء محتوى الإعلان (الصور الأربع) ────────────────────────────
  const contentRows = DEFAULT_AD_IMAGES.map((url, i) => ({
    request_id: newAd.id,
    space_id: homepageSpace.id,
    image_url: url,
    alt_text: `ورشة الأندلس للألمنيوم - صورة ${i + 1}`,
  }));

  const { error: contentError } = await admin
    .from('advertisement_content')
    .insert(contentRows);

  if (contentError) {
    // الإعلان أُنشئ بنجاح لكن الصور الإضافية فشلت
    return NextResponse.json({
      success: true,
      message: 'تم إنشاء الإعلان الافتراضي (بدون صور إضافية)',
      content_warning: contentError.message,
      ...results,
    });
  }

  results.content_rows = contentRows.length;

  return NextResponse.json({
    success: true,
    message: '✅ تم إنشاء الإعلان الافتراضي بنجاح مع 4 صور',
    ...results,
  });
}
