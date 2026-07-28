import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServerClient, createAdminServerClient } from '@/lib/utils/supabase/server';
import { revalidatePath } from 'next/cache';

async function verifyAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { ok: false, supabase };
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
  return { ok: profile?.role === 'admin', supabase };
}

export async function GET() {
  const auth = await verifyAdmin();
  if (!auth.ok) return NextResponse.json({ success: false, message: 'غير مصرح.' }, { status: 403 });
  const admin = createAdminServerClient();
  if (!admin) return NextResponse.json({ success: false, message: 'إعدادات قاعدة البيانات ناقصة.' }, { status: 500 });
  const { data, error } = await admin
    .from('advertisement_requests')
    .select('*, advertisement_spaces(id, name, location, price, price_per_day), advertisement_content(image_url, alt_text)')
    .neq('status', 'expired')
    .order('created_at', { ascending: false });
  if (error) return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  return NextResponse.json({ success: true, data: data || [] });
}

export async function PATCH(request: NextRequest) {
  const auth = await verifyAdmin();
  if (!auth.ok) return NextResponse.json({ success: false, message: 'غير مصرح.' }, { status: 403 });
  const admin = createAdminServerClient();
  if (!admin) return NextResponse.json({ success: false, message: 'إعدادات قاعدة البيانات ناقصة.' }, { status: 500 });

  const body = await request.json();
  const id = String(body.id || '');
  const action = body.action;
  if (!id || !['approve', 'reject', 'update'].includes(action)) {
    return NextResponse.json({ success: false, message: 'إجراء غير صحيح.' }, { status: 400 });
  }

  const update: Record<string, unknown> = {};
  if (body.admin_notes !== undefined) update.admin_notes = body.admin_notes || null;
  if (body.duration_days !== undefined) update.duration_days = Number(body.duration_days);
  if (body.start_date) update.start_date = body.start_date;
  if (body.end_date) update.end_date = body.end_date;

  if (body.price !== undefined && body.space_id !== undefined) {
    const price = Number(body.price);
    if (!Number.isFinite(price) || price < 0) {
      return NextResponse.json({ success: false, message: 'السعر غير صحيح.' }, { status: 400 });
    }
    const { error: spaceError } = await admin
      .from('advertisement_spaces')
      .update({ price, price_per_day: price })
      .eq('id', Number(body.space_id));
    if (spaceError) return NextResponse.json({ success: false, message: spaceError.message }, { status: 500 });
  }

  if (action === 'approve') {
    update.admin_approval_status = 'approved';
    update.status = 'active';
    update.reviewed_at = new Date().toISOString();
  } else if (action === 'reject') {
    update.admin_approval_status = 'rejected';
    update.status = 'rejected';
    update.reviewed_at = new Date().toISOString();
  }

  const { error } = await admin.from('advertisement_requests').update(update).eq('id', id);
  if (error) return NextResponse.json({ success: false, message: error.message }, { status: 500 });

  revalidatePath('/');
  revalidatePath('/admin');
  revalidatePath('/admin/advertisements');
  revalidatePath('/advertise/spaces');
  return NextResponse.json({ success: true });
}