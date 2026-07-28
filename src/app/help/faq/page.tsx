import Link from 'next/link';
import { HelpCircle, ChevronDown, MessageSquare, Phone } from 'lucide-react';

const faqCategories = [
  {
    category: 'الحساب والتسجيل',
    icon: '👤',
    faqs: [
      { q: 'كيف يمكنني إنشاء حساب؟', a: 'اضغط على أيقونة المستخدم في أعلى الصفحة أو على "تسجيل"، أدخل بريدك الإلكتروني وكلمة المرور، ثم تحقق من بريدك إذا طُلب منك ذلك.' },
      { q: 'نسيت كلمة المرور، ماذا أفعل؟', a: 'اضغط على "نسيت كلمة المرور" في صفحة تسجيل الدخول، وستصلك رسالة على بريدك الإلكتروني لإعادة تعيينها.' },
      { q: 'هل يمكنني تغيير بريدي الإلكتروني؟', a: 'نعم، يمكنك تغيير بريدك الإلكتروني من إعدادات الحساب في لوحة التحكم.' },
      { q: 'كيف أحذف حسابي؟', a: 'تواصل مع فريق الدعم عبر صفحة التواصل وسنساعدك في حذف حسابك وبياناتك.' },
    ],
  },
  {
    category: 'التسوق والشراء',
    icon: '🛍️',
    faqs: [
      { q: 'هل البيع والشراء آمن على المنصة؟', a: 'نعم، نوفر نظام رسائل داخلي آمن، وتقييمات للبائعين لمساعدتك على اتخاذ قرار مدروس. ننصح دائماً بالتحقق من تقييمات البائع قبل التعامل.' },
      { q: 'كيف أتواصل مع البائع؟', a: 'في صفحة كل منتج ستجد أزرار التواصل: رسالة داخلية أو واتساب إذا أتاحه البائع.' },
      { q: 'هل هناك ضمان على المنتجات؟', a: 'الضمان يعتمد على ما يوفره البائع. راجع وصف المنتج لمعرفة شروط الضمان، وتواصل مع البائع مباشرة.' },
      { q: 'ماذا أفعل إذا استلمت منتجاً معيباً؟', a: 'تواصل مع البائع فوراً مع صور للمنتج المعيب. إذا لم يُحل الأمر، تواصل مع دعم المنصة للتوسط.' },
    ],
  },
  {
    category: 'البيع والمتجر',
    icon: '🏪',
    faqs: [
      { q: 'كيف أبدأ البيع على المنصة؟', a: 'أنشئ حساب تاجر، أكمل بيانات متجرك، ثم أضف منتجاتك من لوحة التحكم → تبويب "المنتجات".' },
      { q: 'هل هناك رسوم للبيع على المنصة؟', a: 'التسجيل والبيع الأساسي مجاني. قد تتوفر خطط مميزة مستقبلاً لميزات إضافية.' },
      { q: 'كم عدد المنتجات التي يمكنني إضافتها؟', a: 'لا يوجد حد أقصى للمنتجات في الوقت الحالي. يمكنك إضافة عدد غير محدود من المنتجات.' },
      { q: 'كيف تعمل تقييمات البائعين؟', a: 'يمكن للمشترين كتابة تقييمات بعد تجربة المنتج أو الخدمة. التقييمات الصادقة تساعد التجار الجيدين في الحصول على مزيد من العملاء.' },
    ],
  },
  {
    category: 'الإعلانات',
    icon: '📢',
    faqs: [
      { q: 'ما هي المساحات الإعلانية المتاحة؟', a: 'نوفر مساحات إعلانية في عدة مواقع: الصفحة الرئيسية، صفحة المنتجات، صفحة الخدمات، وغيرها. تصفح صفحة المساحات الإعلانية لمزيد من التفاصيل.' },
      { q: 'كيف أطلب إعلاناً؟', a: 'اذهب إلى الإعلانات → المساحات الإعلانية، اختر المساحة المناسبة، ثم اضغط "اطلب إعلاناً" وأكمل النموذج.' },
      { q: 'متى يظهر إعلاني على الموقع؟', a: 'بعد إرسال طلبك، يراجع فريق المنصة الإعلان خلال 24-48 ساعة. عند الموافقة يبدأ العرض فوراً.' },
      { q: 'هل يمكنني الإعلان لمنتج محدد من لوحة التحكم؟', a: 'نعم! في تبويب المنتجات أو الخدمات في لوحة التحكم، ستجد زر "إعلان" على كل بطاقة لطلب إعلان مباشرة لذلك المنتج أو الخدمة.' },
    ],
  },
  {
    category: 'الدعم الفني',
    icon: '🔧',
    faqs: [
      { q: 'كيف أتواصل مع الدعم الفني؟', a: 'يمكنك التواصل عبر: صفحة "تواصل معنا"، أو عبر واتساب على الرقم +967774279104، أو عبر البريد الإلكتروني support@arabmarket.com.' },
      { q: 'ما هي ساعات عمل الدعم؟', a: 'فريق الدعم متاح السبت-الخميس من 9 صباحاً حتى 9 مساءً (توقيت صنعاء).' },
      { q: 'الموقع لا يعمل عندي، ماذا أفعل؟', a: 'جرب مسح ذاكرة التخزين المؤقت (cache) في متصفحك، أو استخدام متصفح مختلف. إذا استمرت المشكلة، تواصل معنا.' },
    ],
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <section className="bg-gradient-to-br from-violet-700 via-purple-600 to-indigo-700 text-white py-14 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-5">
            <HelpCircle className="h-4 w-4" />
            مركز المساعدة
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">الأسئلة الشائعة</h1>
          <p className="text-white/80 max-w-lg mx-auto">إجابات سريعة على أكثر الأسئلة التي يطرحها مستخدمونا.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {/* الفئات */}
        <div className="space-y-8">
          {faqCategories.map(({ category, icon, faqs }) => (
            <section key={category}>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{icon}</span>
                <h2 className="text-xl font-bold text-gray-900">{category}</h2>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{faqs.length} سؤال</span>
              </div>
              <div className="space-y-3">
                {faqs.map(({ q, a }) => (
                  <details key={q} className="group bg-white rounded-xl border shadow-sm overflow-hidden">
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-gray-50 transition-colors list-none">
                      <span className="font-medium text-gray-800 group-open:text-primary transition-colors">{q}</span>
                      <ChevronDown className="h-4 w-4 text-gray-400 flex-shrink-0 transition-transform group-open:rotate-180 mr-3" />
                    </summary>
                    <div className="px-5 pb-5 pt-1 border-t bg-gray-50">
                      <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
                    </div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* لم تجد إجابة؟ */}
        <div className="mt-12 p-8 bg-gradient-to-br from-primary/5 to-blue-50 rounded-2xl border border-primary/20 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">لم تجد إجابة على سؤالك؟</h3>
          <p className="text-gray-600 text-sm mb-6">فريقنا جاهز للمساعدة. تواصل معنا عبر أي من القنوات التالية.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact"
              className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
              <MessageSquare className="h-4 w-4" />
              تواصل معنا
            </Link>
            <a href="https://wa.me/967774279104" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-green-600 transition-colors">
              <Phone className="h-4 w-4" />
              واتساب مباشر
            </a>
          </div>
        </div>

        {/* روابط */}
        <div className="flex flex-wrap gap-3 mt-8 pt-8 border-t">
          <Link href="/help/guide" className="text-sm text-primary hover:underline">دليل الاستخدام</Link>
          <Link href="/legal/privacy-policy" className="text-sm text-primary hover:underline">سياسة الخصوصية</Link>
          <Link href="/legal/return-policy" className="text-sm text-primary hover:underline">سياسة الإرجاع</Link>
        </div>
      </div>
    </div>
  );
}
