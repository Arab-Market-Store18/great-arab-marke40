import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

type SupabaseCookie = {
  name: string;
  value: string;
  options?: {
    domain?: string;
    expires?: Date | string;
    httpOnly?: boolean;
    maxAge?: number;
    path?: string;
    sameSite?: boolean | 'lax' | 'strict' | 'none';
    secure?: boolean;
  };
};

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return NextResponse.json(
      { success: false, message: 'إعدادات تسجيل الدخول غير مكتملة.' },
      { status: 500 }
    );
  }

  const pendingCookies: SupabaseCookie[] = [];
  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: SupabaseCookie[]) {
        cookiesToSet.forEach(({ name, value, options }) => {
          pendingCookies.push({ name, value, options });
        });
      },
    },
  });

  const { data: authData, error: authError } =
    await supabase.auth.signInWithPassword({
      email: String(email || '').trim(),
      password: String(password || ''),
    });

  if (authError || !authData.user) {
    return NextResponse.json(
      { success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.' },
      { status: 401 }
    );
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', authData.user.id)
    .maybeSingle();

  if (profileError || profile?.role !== 'admin') {
    await supabase.auth.signOut();
    return NextResponse.json(
      { success: false, message: 'ليس لديك صلاحيات الوصول إلى لوحة تحكم المدير.' },
      { status: 403 }
    );
  }

  const response = NextResponse.json({ success: true });
  pendingCookies.forEach(({ name, value, options }) => {
    response.cookies.set(name, value, options as any);
  });
  return response;
}