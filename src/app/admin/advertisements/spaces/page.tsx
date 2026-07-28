import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { AdvertisementSpacesManager } from '@/features/advertisement/components/AdvertisementSpacesManager';

export default function AdvertisementSpacesAdminPage() {
  return (
    <main className="min-h-screen bg-gray-50" dir="rtl">
      <div className="bg-primary text-white py-6">
        <div className="container mx-auto px-4">
          <Link href="/admin/advertisements" className="inline-flex items-center gap-1 text-white/80 hover:text-white text-sm">
            <ChevronRight className="h-4 w-4" /> العودة لإدارة الإعلانات
          </Link>
          <h1 className="text-2xl font-bold mt-4">إدارة المساحات الإعلانية</h1>
          <p className="text-white/80 text-sm mt-1">تعديل السعر اليومي وتفعيل المساحات التي تظهر للعملاء.</p>
        </div>
      </div>
      <div className="container mx-auto px-4 py-8">
        <AdvertisementSpacesManager />
      </div>
    </main>
  );
}