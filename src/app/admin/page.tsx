import { createSupabaseServerClient } from '@/lib/utils/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { 
  Users, ShoppingBag, Wrench, Package2, BarChart3, Settings, 
  LogOut, TrendingUp, Bell, Eye, CheckCircle, XCircle, Clock,
  Megaphone, Image, Star
} from 'lucide-react';

async function getAdminStats(supabase: any) {
  const [users, sellers, providers, products, services, ads, pendingAds] = await Promise.allSettled([
    supabase.from('profiles').select('id', { count: 'exact', head: true }),
    supabase.from('sellers').select('id', { count: 'exact', head: true }),
    supabase.from('service_providers').select('id', { count: 'exact', head: true }),
    supabase.from('products').select('id', { count: 'exact', head: true }),
    supabase.from('services').select('id', { count: 'exact', head: true }),
    supabase.from('advertisement_requests').select('id', { count: 'exact', head: true }),
    supabase.from('advertisement_requests').select('id', { count: 'exact', head: true }).eq('admin_approval_status', 'pending'),
  ]);

  return {
    users: users.status === 'fulfilled' ? (users.value.count ?? 0) : 0,
    sellers: sellers.status === 'fulfilled' ? (sellers.value.count ?? 0) : 0,
    providers: providers.status === 'fulfilled' ? (providers.value.count ?? 0) : 0,
    products: products.status === 'fulfilled' ? (products.value.count ?? 0) : 0,
    services: services.status === 'fulfilled' ? (services.value.count ?? 0) : 0,
    ads: ads.status === 'fulfilled' ? (ads.value.count ?? 0) : 0,
    pendingAds: pendingAds.status === 'fulfilled' ? (pendingAds.value.count ?? 0) : 0,
  };
}

export default async function AdminDashboardPage() {
  const supabase = await createSupabaseServerClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) redirect('/admin/login');

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, full_name, avatar_url')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') redirect('/admin/login');

  const stats = await getAdminStats(supabase);

  const { data: recentAds } = await supabase
    .from('advertisement_requests')
    .select('id, title, status, admin_approval_status, created_at')
    .order('created_at', { ascending: false })
    .limit(5);

  const statCards = [
    { title: 'إجمالي المستخدمين', value: stats.users, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
    { title: 'التجار', value: stats.sellers, icon: ShoppingBag, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
    { title: 'مزودو الخدمات', value: stats.providers, icon: Wrench, color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
    { title: 'المنتجات', value: stats.products, icon: Package2, color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
    { title: 'الخدمات', value: stats.services, icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-100' },
    { title: 'الإعلانات', value: stats.ads, icon: Megaphone, color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
  ];

  const quickActions = [
    { title: 'إدارة الإعلانات', desc: `${stats.pendingAds} إعلان قيد المراجعة`, href: '/admin/advertisements', icon: Megaphone, badge: stats.pendingAds > 0 ? stats.pendingAds : null, color: 'from-orange-500 to-red-500' },
    { title: 'إدارة البنرات', desc: 'عرض وإدارة بنرات الموقع', href: '/admin/banners', icon: Image, badge: null, color: 'from-blue-500 to-cyan-500' },
    { title: 'المساحات الإعلانية', desc: 'إعداد مساحات الإعلانات', href: '/advertise/spaces', icon: BarChart3, badge: null, color: 'from-purple-500 to-pink-500' },
    { title: 'إعدادات المنصة', desc: 'إعدادات النظام والتكوين', href: '#', icon: Settings, badge: null, color: 'from-gray-500 to-gray-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Settings className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-gray-900">لوحة تحكم المدير</h1>
              <p className="text-xs text-gray-500">السوق العربي</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 hidden sm:block">مرحباً، {profile.full_name || 'المدير'}</span>
            <Link href="/" className="text-sm text-gray-500 hover:text-gray-700 flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span className="hidden sm:block">الموقع</span>
            </Link>
            <form action="/auth/signout" method="post">
              <button className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:block">خروج</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* تنبيه الإعلانات المعلقة */}
        {stats.pendingAds > 0 && (
          <div className="flex items-center gap-3 p-4 bg-orange-50 border border-orange-200 rounded-xl">
            <Bell className="h-5 w-5 text-orange-600 flex-shrink-0" />
            <p className="text-orange-800">
              <strong>{stats.pendingAds} إعلان</strong> بانتظار المراجعة والموافقة.
            </p>
            <Link href="/admin/advertisements" className="mr-auto text-sm font-medium text-orange-600 hover:text-orange-800 border border-orange-300 rounded-lg px-3 py-1">
              مراجعة الآن
            </Link>
          </div>
        )}

        {/* الإحصائيات */}
        <section>
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            الإحصائيات العامة
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {statCards.map(({ title, value, icon: Icon, color, bg, border }) => (
              <div key={title} className={`p-4 rounded-xl bg-white border ${border} shadow-sm hover:shadow-md transition-shadow`}>
                <div className={`w-10 h-10 rounded-lg ${bg} flex items-center justify-center mb-3`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                </div>
                <div className={`text-2xl font-bold ${color}`}>{value.toLocaleString('ar')}</div>
                <div className="text-xs text-gray-500 mt-0.5">{title}</div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* الإجراءات السريعة */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              الإدارة السريعة
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickActions.map(({ title, desc, href, icon: Icon, badge, color }) => (
                <Link key={title} href={href}
                  className="relative p-5 rounded-xl bg-white border hover:shadow-lg transition-all group overflow-hidden">
                  <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${color}`}></div>
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 group-hover:text-primary transition-colors">{title}</h3>
                      <p className="text-sm text-gray-500 mt-0.5">{desc}</p>
                    </div>
                    {badge && (
                      <span className="flex-shrink-0 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {badge}
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* آخر الإعلانات */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              أحدث الإعلانات
            </h2>
            <div className="bg-white rounded-xl border shadow-sm divide-y">
              {(recentAds || []).length === 0 ? (
                <p className="p-6 text-center text-gray-500 text-sm">لا توجد إعلانات بعد</p>
              ) : (recentAds || []).map((ad: any) => (
                <div key={ad.id} className="p-3 hover:bg-gray-50 transition-colors">
                  <p className="text-sm font-medium text-gray-800 line-clamp-1">{ad.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    {ad.admin_approval_status === 'pending' && (
                      <span className="flex items-center gap-1 text-xs text-yellow-600">
                        <Clock className="h-3 w-3" />قيد المراجعة
                      </span>
                    )}
                    {ad.admin_approval_status === 'approved' && (
                      <span className="flex items-center gap-1 text-xs text-green-600">
                        <CheckCircle className="h-3 w-3" />موافق
                      </span>
                    )}
                    {ad.admin_approval_status === 'rejected' && (
                      <span className="flex items-center gap-1 text-xs text-red-600">
                        <XCircle className="h-3 w-3" />مرفوض
                      </span>
                    )}
                    <span className="text-xs text-gray-400 mr-auto">
                      {new Date(ad.created_at).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                </div>
              ))}
              <div className="p-3">
                <Link href="/admin/advertisements" className="text-sm text-primary hover:text-primary/80 transition-colors">
                  عرض جميع الإعلانات ←
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
