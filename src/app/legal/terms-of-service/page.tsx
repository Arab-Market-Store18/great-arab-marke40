import Link from 'next/link';
import { FileText, Users, ShieldCheck, AlertTriangle, Scale, Ban } from 'lucide-react';

const termsSections = [
  {
    num: '1',
    icon: Users,
    title: 'أهلية الاستخدام',
    items: [
      'يجب أن تكون في السن القانوني (18 عاماً أو أكثر) لإبرام العقود في دولتك.',
      'أنت مسؤول عن الحفاظ على سرية بيانات حسابك وعن جميع الأنشطة التي تحدث تحته.',
      'يُمنع إنشاء أكثر من حساب واحد لنفس الشخص لغرض التحايل على سياسات المنصة.',
      'يجب توفير معلومات دقيقة وحقيقية عند التسجيل وتحديثها عند تغيّرها.',
    ],
  },
  {
    num: '2',
    icon: ShieldCheck,
    title: 'مسؤوليات البائعين والتجار',
    items: [
      'يلتزم البائعون بتقديم معلومات دقيقة وكاملة عن منتجاتهم وخدماتهم.',
      'الصور والأوصاف يجب أن تعكس المنتج الحقيقي دون تضليل أو مبالغة.',
      'يتعهد البائع بتسليم البضاعة أو تقديم الخدمة وفق ما وُعد به المشتري.',
      'يجب الرد على استفسارات المشترين خلال مدة معقولة.',
      'يحظر بيع البضائع المقلدة أو الممنوعة قانوناً.',
    ],
  },
  {
    num: '3',
    icon: Ban,
    title: 'المحتوى المحظور',
    items: [
      'يُمنع نشر أي محتوى غير قانوني، مسيء، تحريضي، أو ينتهك حقوق الملكية الفكرية.',
      'يُحظر التجسس أو محاولة اختراق أجهزة أو حسابات المستخدمين الآخرين.',
      'يُمنع استخدام المنصة لغرض غسيل الأموال أو أي نشاط مالي غير مشروع.',
      'يُحظر إرسال رسائل غير مرغوب فيها (spam) أو الإعلان خارج القنوات المخصصة.',
      'يُمنع نشر أسعار أو عروض كاذبة بقصد التضليل.',
    ],
  },
  {
    num: '4',
    icon: AlertTriangle,
    title: 'إخلاء المسؤولية',
    items: [
      'السوق العربي وسيط بين البائعين والمشترين وليست طرفاً في الصفقات.',
      'لا نضمن جودة المنتجات أو خدمات البائعين، وأي نزاع يُحسم بين الطرفين مباشرة.',
      'المنصة غير مسؤولة عن الأضرار الناجمة عن انقطاع الخدمة أو الأعطال التقنية.',
      'نحتفظ بالحق في تعديل أو إيقاف أي ميزة أو خدمة دون إشعار مسبق.',
    ],
  },
  {
    num: '5',
    icon: Scale,
    title: 'الملكية الفكرية',
    items: [
      'جميع محتويات المنصة (شعارات، تصاميم، برمجيات) محمية بحقوق الملكية الفكرية.',
      'لا يُسمح بنسخ أو توزيع محتوى المنصة دون إذن خطي مسبق.',
      'البائعون يضمنون أن محتواهم (صور، نصوص) لا ينتهك حقوق طرف ثالث.',
      'المنصة تحترم حقوق الملكية الفكرية وتستجيب لطلبات الإزالة المشروعة.',
    ],
  },
  {
    num: '6',
    icon: FileText,
    title: 'التعديلات على الشروط',
    items: [
      'نحتفظ بالحق في تعديل هذه الشروط في أي وقت مع الإشعار المسبق.',
      'استمرارك في استخدام المنصة بعد نشر التعديلات يعني موافقتك عليها.',
      'ننصح بمراجعة هذه الشروط دورياً للاطلاع على أي تحديثات.',
    ],
  },
];

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <section className="bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 text-white py-14 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-5">
            <FileText className="h-4 w-4" />
            الشروط والأحكام
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">شروط الاستخدام</h1>
          <p className="text-white/75 max-w-lg mx-auto">آخر تحديث: نوفمبر 2025 — يرجى قراءة هذه الشروط بعناية قبل استخدام المنصة.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {/* مقدمة */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-8">
          <p className="text-amber-800 text-sm leading-relaxed">
            <strong>ملاحظة مهمة:</strong> باستخدامك لمنصة السوق العربي، فإنك تؤكد موافقتك على الالتزام بجميع الشروط والأحكام المذكورة أدناه. إذا كنت لا توافق على هذه الشروط، يرجى عدم استخدام المنصة.
          </p>
        </div>

        {/* الأقسام */}
        <div className="space-y-8">
          {termsSections.map(({ num, icon: Icon, title, items }) => (
            <section key={num} className="bg-white rounded-2xl border shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 p-5 border-b bg-gray-50">
                <div className="w-9 h-9 rounded-lg bg-gray-200 flex items-center justify-center font-bold text-gray-700">
                  {num}
                </div>
                <Icon className="h-5 w-5 text-gray-600" />
                <h2 className="text-lg font-bold text-gray-900">{title}</h2>
              </div>
              <ul className="p-5 space-y-3">
                {items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700 text-sm leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* القانون المطبق */}
        <div className="mt-8 p-5 bg-gray-50 rounded-2xl border text-sm text-gray-600">
          <p><strong>القانون المطبق:</strong> تخضع هذه الشروط لقوانين الجمهورية اليمنية، وتختص المحاكم اليمنية بالفصل في أي نزاعات تنشأ عن استخدام المنصة.</p>
        </div>

        {/* روابط */}
        <div className="flex flex-wrap gap-3 mt-8 pt-8 border-t">
          <Link href="/legal/privacy-policy" className="text-sm text-primary hover:underline">سياسة الخصوصية</Link>
          <Link href="/legal/return-policy" className="text-sm text-primary hover:underline">سياسة الإرجاع</Link>
          <Link href="/contact" className="text-sm text-primary hover:underline">تواصل معنا</Link>
        </div>
      </div>
    </div>
  );
}
