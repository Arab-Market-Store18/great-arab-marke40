import Link from 'next/link';
import { Shield, Eye, Lock, Users, Server, ChevronLeft } from 'lucide-react';

const sections = [
  {
    id: 'collect',
    icon: Eye,
    title: 'المعلومات التي نجمعها',
    content: [
      { subtitle: 'معلومات التسجيل', text: 'عند إنشاء حساب، نجمع الاسم الكامل، البريد الإلكتروني، رقم الهاتف، وكلمة المرور المشفّرة.' },
      { subtitle: 'بيانات المعاملات', text: 'تفاصيل المنتجات والخدمات التي تشتريها أو تبيعها، وتاريخ العمليات، وبيانات الفواتير.' },
      { subtitle: 'بيانات الاستخدام', text: 'صفحات الموقع التي تزورها، مدة الزيارة، عمليات البحث، والتفاعلات مع المحتوى.' },
      { subtitle: 'البيانات التقنية', text: 'عنوان IP، نوع المتصفح، نظام التشغيل، والجهاز المستخدم.' },
    ],
  },
  {
    id: 'use',
    icon: Server,
    title: 'كيف نستخدم معلوماتك',
    content: [
      { subtitle: 'تشغيل الخدمة', text: 'لإنشاء وإدارة حسابك، معالجة الطلبات، وتمكينك من استخدام جميع ميزات المنصة.' },
      { subtitle: 'التواصل', text: 'إرسال تحديثات الحساب، إشعارات الطلبات، والرسائل المتعلقة بخدماتنا.' },
      { subtitle: 'التحسين والتطوير', text: 'تحليل أنماط الاستخدام لتحسين تجربة المستخدم وتطوير ميزات جديدة.' },
      { subtitle: 'الأمان', text: 'الكشف عن النشاطات المشبوهة وحماية المستخدمين من الاحتيال.' },
    ],
  },
  {
    id: 'share',
    icon: Users,
    title: 'مشاركة المعلومات',
    content: [
      { subtitle: 'لا نبيع بياناتك', text: 'نحن لا نبيع أو نؤجر أو نتاجر ببياناتك الشخصية لأي طرف ثالث بأي شكل من الأشكال.' },
      { subtitle: 'مزودو الخدمة', text: 'قد نشارك بياناتك مع شركاء موثوقين يساعدوننا في تشغيل المنصة (كخدمات الاستضافة)، وهم ملزمون بسرية البيانات.' },
      { subtitle: 'المتطلبات القانونية', text: 'قد نفصح عن البيانات عند الطلب القانوني الملزم من السلطات المختصة.' },
    ],
  },
  {
    id: 'protect',
    icon: Lock,
    title: 'حماية بياناتك',
    content: [
      { subtitle: 'التشفير', text: 'نستخدم تشفير SSL/TLS لحماية البيانات أثناء النقل، وتشفير AES-256 لتخزين البيانات الحساسة.' },
      { subtitle: 'التحكم في الوصول', text: 'يصل إلى بياناتك الشخصية الموظفون المخوّلون فقط، ويتبعون سياسات صارمة للسرية.' },
      { subtitle: 'المراجعة الدورية', text: 'نراجع بانتظام بروتوكولات الأمان ونحدّثها للحفاظ على أعلى معايير الحماية.' },
    ],
  },
  {
    id: 'rights',
    icon: Shield,
    title: 'حقوقك',
    content: [
      { subtitle: 'الاطلاع', text: 'يحق لك في أي وقت طلب نسخة من البيانات الشخصية التي نحتفظ بها عنك.' },
      { subtitle: 'التصحيح', text: 'يمكنك تحديث أو تصحيح معلوماتك الشخصية مباشرة من إعدادات حسابك.' },
      { subtitle: 'الحذف', text: 'يمكنك طلب حذف حسابك وبياناتك الشخصية في أي وقت عبر التواصل معنا.' },
      { subtitle: 'الاعتراض', text: 'يحق لك الاعتراض على معالجة بياناتك لأغراض التسويق أو أي غرض آخر.' },
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 text-white py-14 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-5">
            <Shield className="h-4 w-4" />
            الخصوصية والأمان
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">سياسة الخصوصية</h1>
          <p className="text-white/75 max-w-lg mx-auto">آخر تحديث: نوفمبر 2025 — نحن ملتزمون بحماية خصوصيتك.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {/* مقدمة */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-8">
          <p className="text-gray-700 leading-relaxed">
            في <strong>السوق العربي</strong>، نؤمن بأن خصوصيتك حق أساسي. توضح هذه السياسة بدقة وشفافية كيف نجمع بياناتك، نستخدمها، ونحميها. باستخدامك للمنصة، فإنك توافق على هذه السياسة.
          </p>
        </div>

        {/* الأقسام */}
        <div className="space-y-8">
          {sections.map(({ id, icon: Icon, title, content }) => (
            <section key={id} id={id} className="scroll-mt-20">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-blue-600" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">{title}</h2>
              </div>
              <div className="space-y-4 pr-4 border-r-2 border-blue-100">
                {content.map(({ subtitle, text }) => (
                  <div key={subtitle}>
                    <h3 className="font-semibold text-gray-800 mb-1">{subtitle}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Cookies */}
        <section className="mt-8 p-6 bg-gray-50 rounded-2xl border">
          <h2 className="text-xl font-bold text-gray-900 mb-3">ملفات تعريف الارتباط (Cookies)</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            نستخدم ملفات الكوكيز لتحسين تجربتك وحفظ إعداداتك. يمكنك ضبط متصفحك لرفض ملفات الكوكيز، لكن بعض ميزات المنصة قد لا تعمل بشكل صحيح حينئذ.
          </p>
        </section>

        {/* التواصل */}
        <section className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/20">
          <h2 className="text-xl font-bold text-gray-900 mb-3">للتواصل بشأن الخصوصية</h2>
          <p className="text-gray-600 text-sm mb-4">
            إذا كان لديك أي أسئلة أو استفسارات حول سياسة الخصوصية أو تريد ممارسة حقوقك، تواصل معنا:
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            تواصل معنا
            <ChevronLeft className="h-4 w-4" />
          </Link>
        </section>

        {/* روابط سريعة */}
        <div className="flex flex-wrap gap-3 mt-8 pt-8 border-t">
          <Link href="/legal/terms-of-service" className="text-sm text-primary hover:underline">شروط الاستخدام</Link>
          <Link href="/legal/return-policy" className="text-sm text-primary hover:underline">سياسة الإرجاع</Link>
          <Link href="/help/faq" className="text-sm text-primary hover:underline">الأسئلة الشائعة</Link>
        </div>
      </div>
    </div>
  );
}
