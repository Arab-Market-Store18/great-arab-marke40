import Link from 'next/link';
import { RefreshCw, CheckCircle, XCircle, Clock, MessageSquare, AlertTriangle } from 'lucide-react';

const returnCases = [
  { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', title: 'حالات يُقبل فيها الإرجاع', items: ['المنتج معطوب أو تالف عند الاستلام', 'المنتج لا يطابق الوصف المنشور', 'استلام منتج مختلف عن المطلوب', 'المنتج منتهي الصلاحية أو غير صالح للاستخدام'] },
  { icon: XCircle, color: 'text-red-600', bg: 'bg-red-50', title: 'حالات لا يُقبل فيها الإرجاع', items: ['المنتجات المستخدمة أو المفتوحة (إلا في حال العيب)', 'الخدمات التي تم تقديمها بشكل كامل', 'المنتجات الرقمية بعد التنزيل أو الوصول', 'المنتجات التي مضى على استلامها أكثر من 7 أيام'] },
];

const steps = [
  { num: '1', title: 'تواصل مع البائع', desc: 'أول خطوة هي التواصل المباشر مع البائع عبر نظام الرسائل الداخلي لشرح المشكلة.', icon: MessageSquare },
  { num: '2', title: 'توثيق المشكلة', desc: 'التقط صوراً واضحة للمنتج المعطوب أو الخاطئ وأرسلها للبائع كدليل.', icon: Clock },
  { num: '3', title: 'الاتفاق على الحل', desc: 'يتفق الطرفان على طريقة الحل: استبدال، إرجاع المبلغ، أو إصلاح.', icon: CheckCircle },
  { num: '4', title: 'دعم المنصة', desc: 'إذا لم تتمكن من الوصول لاتفاق مع البائع، تواصل مع فريق دعم السوق العربي للتوسط.', icon: RefreshCw },
];

export default function ReturnPolicyPage() {
  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-700 via-green-600 to-teal-700 text-white py-14 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-5">
            <RefreshCw className="h-4 w-4" />
            الإرجاع والاسترجاع
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">سياسة الإرجاع</h1>
          <p className="text-white/75 max-w-lg mx-auto">نسعى لضمان رضاك التام — إليك دليلك الكامل لعملية الإرجاع.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        {/* مهم */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-8 flex gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-800 mb-1">ملاحظة مهمة</p>
            <p className="text-amber-700 text-sm leading-relaxed">
              السوق العربي وسيط بين البائعين والمشترين. تتم عمليات الإرجاع والاسترجاع بالاتفاق المباشر بين الطرفين. المنصة تتدخل فقط في حال عدم التوصل لحل.
            </p>
          </div>
        </div>

        {/* المدة */}
        <div className="bg-white rounded-2xl border shadow-sm p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">مدة الإرجاع</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-blue-50 border border-blue-100">
              <p className="font-semibold text-blue-800 mb-1">المنتجات المادية</p>
              <p className="text-blue-700 text-sm">خلال <strong>7 أيام</strong> من تاريخ الاستلام</p>
            </div>
            <div className="p-4 rounded-xl bg-purple-50 border border-purple-100">
              <p className="font-semibold text-purple-800 mb-1">الخدمات</p>
              <p className="text-purple-700 text-sm">قبل البدء في تنفيذ الخدمة فقط</p>
            </div>
          </div>
        </div>

        {/* حالات القبول والرفض */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {returnCases.map(({ icon: Icon, color, bg, title, items }) => (
            <div key={title} className="bg-white rounded-2xl border shadow-sm overflow-hidden">
              <div className={`flex items-center gap-3 p-4 ${bg} border-b`}>
                <Icon className={`h-5 w-5 ${color}`} />
                <h3 className={`font-bold ${color}`}>{title}</h3>
              </div>
              <ul className="p-4 space-y-2.5">
                {items.map(item => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* خطوات الإرجاع */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-5">خطوات عملية الإرجاع</h2>
          <div className="space-y-4">
            {steps.map(({ num, title, desc, icon: Icon }) => (
              <div key={num} className="flex gap-4 bg-white p-5 rounded-xl border shadow-sm">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  {num}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="h-4 w-4 text-primary" />
                    <h3 className="font-bold text-gray-900">{title}</h3>
                  </div>
                  <p className="text-sm text-gray-600">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* استرجاع المبالغ */}
        <div className="bg-white rounded-2xl border shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">استرجاع المبالغ</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-4">
            تتم عملية استرجاع المبالغ بالاتفاق المباشر بين البائع والمشتري. المدة المتوقعة لاسترجاع المبالغ تتراوح بين <strong>3-7 أيام عمل</strong> بعد الاتفاق على الإرجاع.
          </p>
          <Link href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">
            تواصل مع الدعم للمساعدة
          </Link>
        </div>

        {/* روابط */}
        <div className="flex flex-wrap gap-3 pt-8 border-t">
          <Link href="/legal/privacy-policy" className="text-sm text-primary hover:underline">سياسة الخصوصية</Link>
          <Link href="/legal/terms-of-service" className="text-sm text-primary hover:underline">شروط الاستخدام</Link>
          <Link href="/help/faq" className="text-sm text-primary hover:underline">الأسئلة الشائعة</Link>
        </div>
      </div>
    </div>
  );
}
