import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServerClient, createAdminServerClient } from '@/lib/utils/supabase/server';

async function adminClient() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle();
  return profile?.role === 'admin' ? createAdminServerClient() : null;
}

export async function GET() {
  const admin = await adminClient();
  if (!admin) return NextResponse.json({ success: false, message: 'غير مصرح.' }, { status: 403 });
  const { data, error } = await admin.from('advertisement_spaces').select('*').order('id');
  if (error) return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  return NextResponse.json({ success: true, data: data || [] });
}

export async function POST(request: NextRequest) {
  const admin = await adminClient();
  if (!admin) return NextResponse.json({ success: false, message: 'غير مصرح.' }, { status: 403 });
  const body = await request.json();
  const price = Number(body.price);
  const pricePerDay = Number(body.price_per_day ?? price);
  if (!body.label || !body.location || !Number.isFinite(price) || price < 0) {
    return NextResponse.json({ success: false, message: 'أدخل اسم المساحة وموقعها وسعراً صحيحاً.' }, { status: 400 });
  }
  const { data, error } = await admin.from('advertisement_spaces').insert({
    label: body.label,
    name: body.name || body.label,
    location: body.location,
    description: body.description || '',
    price,
    price_per_day: pricePerDay,
    currency: body.currency || 'SAR',
    is_active: body.is_active !== false,
    width: Number(body.width) || 1200,
    height: Number(body.height) || 300,
  }).select().single();
  if (error) return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  return NextResponse.json({ success: true, data });
}

export async function PATCH(request: NextRequest) {
  const admin = await adminClient();
  if (!admin) return NextResponse.json({ success: false, message: 'غير مصرح.' }, { status: 403 });
  const body = await request.json();
  const id = Number(body.id);
  const price = Number(body.price);
  if (!Number.isInteger(id) || !Number.isFinite(price) || price < 0) {
    return NextResponse.json({ success: false, message: 'بيانات المساحة غير صحيحة.' }, { status: 400 });
  }
  const { data, error } = await admin.from('advertisement_spaces').update({
    label: body.label,
    name: body.name || body.label,
    description: body.description || '',
    location: body.location,
    price,
    price_per_day: Number(body.price_per_day ?? price),
    currency: body.currency || 'SAR',
    is_active: body.is_active !== false,
  }).eq('id', id).select().single();
  if (error) return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  return NextResponse.json({ success: true, data });
}