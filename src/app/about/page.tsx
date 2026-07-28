import type { Metadata } from 'next';
import Link from 'next/link';
import { Users, ShoppingBag, Wrench, Shield, Star, TrendingUp, CheckCircle, Globe, Heart } from 'lucide-react';

export const metadata: Metadata = {
  title: 'عن السوق العربي - منصة التسوق العربية الشاملة',
  description: 'تعرف على السوق العربي، منصة التسوق الإلكترونية التي تجمع التجار ومزودي الخدمات والمتسوقين في مكان واحد.',
};

const stats = [
  { value: '10,000+', label: 'منتج وخدمة', icon: ShoppingBag },
  { value: '5,000+', label: 'تاجر ومزود خدمة', icon: Users },
  { value: '50,000+', label: 'مستخدم نشط', icon: Globe },
  { value: '4.8 ★', label: 'تقييم المستخدمين', icon: Star },
];

const values = [
  { title: 'الأمان والثقة', desc: 'نوفر بيئة آمنة للتعاملات التجارية مع نظام تقييمات شفاف يساعدك على اتخاذ القرار الصحيح.', icon: Shield },
  { title: 'التنوع والشمولية', desc: 'منصة تضم آلاف المنتجات والخدمات في مختلف الفئات لتلبية جميع احتياجاتك.', icon: ShoppingBag },
  { title: 'دعم المجتمع العربي', desc: 'نؤمن بدعم الاقتصاد العربي من خلال ربط التجار المحليين بالمستهلكين في العالم العربي.', icon: Heart },
  { title: 'النمو المستمر', desc: 'نعمل دائمًا على تطوير المنصة وإضافة ميزات جديدة لتحسين تجربة المستخدم.', icon: TrendingUp },
];

const team = [
  { name: 'فريق التطوير', role: 'بناء وتطوير المنصة', emoji: '💻' },
  { name: 'فريق الدعم', role: 'مساعدة المستخدمين', emoji: '🎧' },
  { name: 'فريق المحتوى', role: 'إدارة المحتوى والتسويق', emoji: '✍️' },
  { name: 'فريق الأمان', role: 'حماية البيانات والأمن', emoji: '🔒' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-blue-300 blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
            <Globe className="h-4 w-4" />
            منصة عربية متكاملة
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            السوق العربي
          </h1>
          <p className="text-xl md:text-2xl text-white/85 max-w-2xl mx-auto leading-relaxed">
            نربط التجار ومزودي الخدمات بالمتسوقين في العالم العربي — في مكان واحد، بتجربة سلسة وموثوقة.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link href="/products" className="px-6 py-3 bg-white text-primary rounded-xl font-semibold hover:bg-white/90 transition-all hover:scale-105">
              تصفح المنتجات
            </Link>
            <Link href="/contact" className="px-6 py-3 bg-white/20 text-white border border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all">
              تواصل معنا
            </Link>
          </div>
        </div>
      </section>

      {/* الإحصائيات */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-primary/5 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
                <div className="text-sm text-gray-500">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* قصتنا */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">قصتنا</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed space-y-4">
            <p>
              بدأت فكرة <strong>السوق العربي</strong> من رؤية بسيطة: إنشاء منصة رقمية تجمع التجار المحليين ومزودي الخدمات في العالم العربي تحت سقف واحد، مما يُسهّل على المستهلكين الوصول إلى المنتجات والخدمات المحلية بسهولة وأمان.
            </p>
            <p>
              نؤمن بأن التجارة الإلكترونية في العالم العربي لها مستقبل واعد، ونسعى إلى بناء منظومة تجارية متكاملة تدعم الاقتصاد المحلي وتُمكّن الأفراد من تحقيق أهدافهم التجارية.
            </p>
            <p>
              منصتنا ليست مجرد سوق إلكتروني — بل هي مجتمع يضم تجاراً ومزودي خدمات ومتسوقين يتبادلون الثقة والقيمة في بيئة آمنة وشفافة.
            </p>
          </div>
        </div>
      </section>

      {/* قيمنا */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">قيمنا</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ title, desc, icon: Icon }) => (
              <div key={title} className="p-6 rounded-2xl border hover:border-primary/30 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all">
                  <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-lg">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ما يميزنا */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-blue-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">ما يميز السوق العربي</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'منصة عربية 100% مصممة للمستخدم العربي',
              'دعم للتجار المحليين ومزودي الخدمات',
              'نظام تقييمات وتعليقات شفاف وموثوق',
              'واجهة سهلة الاستخدام على جميع الأجهزة',
              'نظام رسائل داخلي للتواصل المباشر',
              'إعلانات مستهدفة للوصول إلى العملاء',
              'دعم فني متاح على مدار الساعة',
              'حماية البيانات والخصوصية الشخصية',
            ].map(feature => (
              <div key={feature} className="flex items-center gap-3 p-4 bg-white rounded-xl shadow-sm">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* فريق العمل */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">فريق العمل</h2>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {team.map(({ name, role, emoji }) => (
              <div key={name} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-primary/5 transition-colors">
                <div className="text-4xl mb-3">{emoji}</div>
                <h3 className="font-bold text-gray-900 mb-1">{name}</h3>
                <p className="text-xs text-gray-500">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">انضم إلى السوق العربي اليوم</h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">سواء كنت تاجراً أو مزود خدمة أو متسوقاً، لدينا ما يناسبك.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/login" className="px-8 py-3 bg-white text-primary rounded-xl font-semibold hover:bg-white/90 transition-all hover:scale-105">
              إنشاء حساب مجاني
            </Link>
            <Link href="/help/guide" className="px-8 py-3 bg-white/20 text-white border border-white/30 rounded-xl font-semibold hover:bg-white/30 transition-all">
              دليل الاستخدام
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
