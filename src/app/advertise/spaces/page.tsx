import { Metadata } from 'next';
import { AdvertisementSpaces } from '@/features/advertisement/components/AdvertisementSpaces';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ChevronRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'المساحات الإعلانية - السوق العربي',
  description: 'استعرض المساحات الإعلانية المتاحة واطلب إعلانك الآن',
};

export default async function AdvertiseSpacesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const params = await searchParams;
  const prefillKeys = ['prefill_title', 'prefill_description', 'prefill_image', 'prefill_target'];
  const prefillParams: Record<string, string> = {};
  prefillKeys.forEach(key => { if (params[key]) prefillParams[key] = params[key]; });
  const hasPrefill = Object.keys(prefillParams).length > 0;

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-orange-600 via-primary to-purple-700 text-white py-10 sm:py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-yellow-300 blur-3xl"></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 text-sm font-medium mb-5">
              <Sparkles className="h-4 w-4" />
              إعلن وصل لآلاف العملاء
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">المساحات الإعلانية</h1>
            <p className="text-base sm:text-lg text-white/90 mb-8 leading-relaxed">
              اختر من بين مساحات إعلانية متعددة على موقعنا الموثوق. وصل إلى آلاف الزوار يومياً بأسعار تنافسية.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold shadow-lg">
                <Link href="/advertise/request">
                  طلب إعلان مباشر
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
                <Link href="/advertise/my-ads">إدارة إعلاناتي</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* شريط تنبيه عند وجود بيانات منتج */}
      {hasPrefill && (
        <div className="bg-amber-50 border-b-2 border-amber-300 py-3">
          <div className="container mx-auto px-4 flex items-center gap-3">
            <span className="text-xl">✨</span>
            <p className="text-sm text-amber-800 font-semibold">
              تم تحميل بيانات المنتج/الخدمة تلقائياً — اختر المساحة الإعلانية المناسبة وسيتم ملء النموذج تلقائياً
            </p>
          </div>
        </div>
      )}

      {/* المحتوى الرئيسي */}
      <div className="container mx-auto px-4 py-8 sm:py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">المساحات المتاحة</h2>
          <p className="text-muted-foreground">اختر المساحة المناسبة لإعلانك من بين الخيارات أدناه</p>
        </div>
        
        <AdvertisementSpaces prefillParams={prefillParams} />

        {/* قسم المعلومات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 pt-8 border-t">
          <div>
            <h3 className="font-bold mb-2 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm">1</span>
              اختر المساحة
            </h3>
            <p className="text-sm text-muted-foreground">
              استعرض المساحات المتاحة واختر ما يناسب احتياجات إعلانك
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm">2</span>
              أكمل الطلب والدفع
            </h3>
            <p className="text-sm text-muted-foreground">
              ملأ بيانات إعلانك وقم بعملية الدفع الآمنة
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-2 flex items-center gap-2">
              <span className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm">3</span>
              الموافقة والنشر
            </h3>
            <p className="text-sm text-muted-foreground">
              بعد مراجعة الفريق، سينشر إعلانك على الفور
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
