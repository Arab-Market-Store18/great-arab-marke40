import type { Metadata } from 'next';
import Link from 'next/link';
import { 
  UserPlus, ShoppingBag, Wrench, Search, MessageSquare, 
  Star, Megaphone, Settings, ChevronLeft, BookOpen, 
  Store, Globe, Heart, Shield
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'دليل الاستخدام - السوق العربي',
  description: 'دليل شامل لاستخدام منصة السوق العربي — كيفية التسجيل، التسوق، البيع، وإدارة الإعلانات.',
};

const sections = [
  {
    id: 'register',
    icon: UserPlus,
    title: 'التسجيل وإنشاء الحساب',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    steps: [
      { step: '1', text: 'اذهب إلى صفحة تسجيل الدخول عبر الضغط على أيقونة المستخدم في أعلى الصفحة.' },
      { step: '2', text: 'أدخل بريدك الإلكتروني وكلمة المرور ثم اضغط على "تسجيل".' },
      { step: '3', text: 'تحقق من بريدك الإلكتروني للتفعيل إذا طُلب منك ذلك.' },
      { step: '4', text: 'بعد التسجيل يمكنك اختيار نوع الحساب: متسوق، تاجر، أو مزود خدمة.' },
    ],
    tips: ['يمكنك تسجيل الدخول بالهاتف أو البريد الإلكتروني', 'احتفظ ببيانات دخولك في مكان آمن'],
  },
  {
    id: 'shopping',
    icon: ShoppingBag,
    title: 'التسوق وشراء المنتجات',
    color: 'text-green-600',
    bg: 'bg-green-50',
    steps: [
      { step: '1', text: 'استخدم شريط البحث في الأعلى للبحث عن أي منتج أو خدمة.' },
      { step: '2', text: 'تصفح الفئات من القائمة لاستكشاف المنتجات المتاحة.' },
      { step: '3', text: 'اضغط على أي بطاقة منتج لعرض التفاصيل الكاملة.' },
      { step: '4', text: 'تواصل مع البائع مباشرة عبر زر "تواصل" أو "واتساب".' },
    ],
    tips: ['استخدم الفلاتر لتضييق نتائج البحث', 'يمكنك حفظ المنتجات المفضلة بالضغط على ❤️'],
  },
  {
    id: 'selling',
    icon: Store,
    title: 'البيع — لوحة تحكم التاجر',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    steps: [
      { step: '1', text: 'بعد تسجيل الدخول، أنشئ حساب تاجر من خلال صفحة "إنشاء صفحة تجارية".' },
      { step: '2', text: 'أكمل بيانات متجرك: الاسم، الوصف، الشعار، رقم الهاتف.' },
      { step: '3', text: 'اذهب إلى لوحة التحكم → تبويب "المنتجات" → "إضافة منتج جديد".' },
      { step: '4', text: 'أضف صور المنتج، السعر، الوصف، والفئة ثم انشر.' },
      { step: '5', text: 'تابع الرسائل والطلبات من تبويب "الرسائل" و"الطلبات".' },
    ],
    tips: ['أضف صوراً عالية الجودة لزيادة المبيعات', 'اكتب وصفاً واضحاً ودقيقاً لكل منتج'],
  },
  {
    id: 'services',
    icon: Wrench,
    title: 'الخدمات — لوحة تحكم مزود الخدمة',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    steps: [
      { step: '1', text: 'أنشئ حساب مزود خدمة وأكمل بيانات ملفك الشخصي.' },
      { step: '2', text: 'اذهب إلى لوحة التحكم → تبويب "الخدمات" → "إضافة خدمة جديدة".' },
      { step: '3', text: 'حدد نوع الخدمة، السعر، وقت التسليم، والوصف التفصيلي.' },
      { step: '4', text: 'أضف صوراً لأعمالك السابقة لبناء الثقة مع العملاء.' },
      { step: '5', text: 'رد على الحجوزات واستفسارات العملاء من لوحة التحكم.' },
    ],
    tips: ['أضف محفظة أعمال لعرض مهاراتك', 'حدّث خدماتك بانتظام للظهور في نتائج البحث'],
  },
  {
    id: 'advertising',
    icon: Megaphone,
    title: 'نظام الإعلانات',
    color: 'text-red-600',
    bg: 'bg-red-50',
    steps: [
      { step: '1', text: 'اذهب إلى قائمة "الإعلانات" من القائمة الرئيسية أو من لوحة التحكم.' },
      { step: '2', text: 'تصفح المساحات الإعلانية المتاحة واختر الموقع المناسب لك.' },
      { step: '3', text: 'اضغط على "اطلب إعلاناً" وأكمل نموذج طلب الإعلان.' },
      { step: '4', text: 'أضف عنوان الإعلان، وصف، صورة أو فيديو، والمدة المطلوبة.' },
      { step: '5', text: 'انتظر موافقة المدير ثم يبدأ عرض إعلانك على الموقع.' },
      { step: '6', text: 'أو: من لوحة التحكم → تبويب "الإعلانات" → اطلب إعلاناً لمنتجك مباشرة.' },
    ],
    tips: ['استخدم صوراً جذابة لزيادة نسبة النقرات', 'اختر المساحة الإعلانية المناسبة لجمهورك المستهدف'],
  },
  {
    id: 'messages',
    icon: MessageSquare,
    title: 'نظام الرسائل والتواصل',
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    steps: [
      { step: '1', text: 'من صفحة المنتج أو الخدمة، اضغط على "تواصل" لفتح المحادثة.' },
      { step: '2', text: 'تصلك إشعارات عند وصول رسائل جديدة.' },
      { step: '3', text: 'يمكنك مراسلة البائع أو مزود الخدمة مباشرة من لوحة التحكم.' },
    ],
    tips: ['تواصل باحترام وبشكل واضح', 'لا تشارك معلوماتك الشخصية خارج المنصة'],
  },
  {
    id: 'reviews',
    icon: Star,
    title: 'التقييمات والمراجعات',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
    steps: [
      { step: '1', text: 'بعد التعامل مع أي بائع أو مزود خدمة، يمكنك كتابة مراجعة.' },
      { step: '2', text: 'قيّم التجربة من 1 إلى 5 نجوم واكتب تعليقاً مفصلاً.' },
      { step: '3', text: 'تساعد تقييماتك الصادقة المستخدمين الآخرين في اتخاذ قرارات أفضل.' },
    ],
    tips: ['كن صادقاً وموضوعياً في تقييماتك', 'التقييمات الإيجابية تساعد التجار المجتهدين'],
  },
  {
    id: 'safety',
    icon: Shield,
    title: 'الأمان والخصوصية',
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
    steps: [
      { step: '1', text: 'لا تشارك كلمة مرورك أو بياناتك المصرفية مع أي أحد.' },
      { step: '2', text: 'تحقق من تقييمات البائع قبل إتمام أي صفقة.' },
      { step: '3', text: 'استخدم نظام الرسائل الداخلي للتواصل.' },
      { step: '4', text: 'في حال مواجهة أي مشكلة، تواصل مع فريق الدعم فوراً.' },
    ],
    tips: ['المنصة لا تطلب منك دفع مبالغ خارج النظام', 'بلّغ عن أي محتوى مشبوه فوراً'],
  },
];

export default function GuidePage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary via-primary/90 to-blue-700 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-5">
            <BookOpen className="h-4 w-4" />
            دليل المستخدم
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">كيف تستخدم السوق العربي؟</h1>
          <p className="text-lg text-white/80 max-w-xl mx-auto">
            دليل شامل لجميع ميزات المنصة — من التسجيل وحتى الإعلان.
          </p>
          {/* جدول المحتويات */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {sections.map(s => (
              <a key={s.id} href={`#${s.id}`}
                className="text-sm bg-white/20 hover:bg-white/30 rounded-full px-3 py-1 transition-colors">
                {s.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* الأقسام */}
      <div className="container mx-auto px-4 py-12 max-w-4xl space-y-10">
        {sections.map(({ id, icon: Icon, title, color, bg, steps, tips }) => (
          <section key={id} id={id} className="scroll-mt-20">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`h-6 w-6 ${color}`} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            </div>

            <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
              {/* الخطوات */}
              <div className="p-6 space-y-4">
                {steps.map(({ step, text }) => (
                  <div key={step} className="flex gap-4">
                    <div className={`w-7 h-7 rounded-full ${bg} ${color} flex items-center justify-center flex-shrink-0 text-sm font-bold`}>
                      {step}
                    </div>
                    <p className="text-gray-700 leading-relaxed pt-0.5">{text}</p>
                  </div>
                ))}
              </div>

              {/* النصائح */}
              {tips.length > 0 && (
                <div className="border-t bg-amber-50 p-4">
                  <p className="text-xs font-semibold text-amber-700 mb-2">💡 نصائح مفيدة:</p>
                  <ul className="space-y-1">
                    {tips.map(tip => (
                      <li key={tip} className="text-xs text-amber-700 flex items-start gap-2">
                        <span className="mt-0.5">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </section>
        ))}

        {/* روابط سريعة */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          {[
            { href: '/login', label: 'سجّل الآن', icon: UserPlus, desc: 'أنشئ حسابك مجاناً' },
            { href: '/help/faq', label: 'الأسئلة الشائعة', icon: MessageSquare, desc: 'إجابات على أكثر الأسئلة' },
            { href: '/contact', label: 'تواصل معنا', icon: Globe, desc: 'فريق الدعم جاهز لمساعدتك' },
          ].map(({ href, label, icon: Icon, desc }) => (
            <Link key={href} href={href}
              className="flex items-center gap-3 p-4 rounded-xl bg-white border hover:border-primary/40 hover:shadow-md transition-all group">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 group-hover:text-primary transition-colors">{label}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
              <ChevronLeft className="h-4 w-4 text-gray-400 mr-auto" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
