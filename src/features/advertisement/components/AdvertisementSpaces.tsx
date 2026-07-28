'use client';

import { useEffect, useState } from 'react';
import { createSupabaseBrowserClient } from '@/lib/utils/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, DollarSign, MapPin, Megaphone } from 'lucide-react';
import Link from 'next/link';

// الأعمدة الفعلية الموجودة في جدول advertisement_spaces
interface AdvertisementSpace {
  id: number;
  label: string;          // الاسم المعروض
  description: string;
  location: string;       // موضع الإعلان (homepage, product_page, ...)
  price: number;          // السعر اليومي بالريال
  price_per_day?: number;
  is_active: boolean;
  width?: number;         // مضافة بعد migration
  height?: number;
}

const LOCATION_LABELS: Record<string, string> = {
  homepage:           'أعلى الصفحة الرئيسية',
  homepage_section_1: 'بنر ١ - بين العروض الخاصة ووصل حديثاً',
  homepage_section_2: 'بنر ٢ - بين وصل حديثاً والخدمات',
  homepage_section_3: 'بنر ٣ - بعد قسم الخدمات',
  sidebar:            'الشريط الجانبي',
  category_page:      'صفحات الفئات',
  search_results:     'نتائج البحث',
  product_page:       'صفحات المنتجات',
  service_page:       'صفحات الخدمات',
  seller_page:        'صفحة التاجر',
  provider_page:      'صفحة مزود الخدمة',
  sticky:             'إعلانات عائمة',
};

interface AdvertisementSpacesProps {
  prefillParams?: Record<string, string>;
}

export function AdvertisementSpaces({ prefillParams = {} }: AdvertisementSpacesProps) {
  const [spaces, setSpaces] = useState<AdvertisementSpace[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

  const buildRequestUrl = (spaceId: number) => {
    const params = new URLSearchParams({ space: String(spaceId), ...prefillParams });
    return `/advertise/request?${params.toString()}`;
  };

  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        const supabase = createSupabaseBrowserClient();
        const { data, error: err } = await supabase
          .from('advertisement_spaces')
          .select('id, label, description, location, price, price_per_day, currency, is_active')
          .eq('is_active', true)
          .order('location')
          .order('id');

        if (err) throw err;
        setSpaces(data || []);
      } catch (err) {
        console.error('Error fetching advertisement spaces:', err);
        setError('فشل تحميل المساحات الإعلانية');
      } finally {
        setLoading(false);
      }
    };

    fetchSpaces();
  }, []);

  const locations = Array.from(new Set(spaces.map(s => s.location)));
  const filteredSpaces = selectedLocation
    ? spaces.filter(s => s.location === selectedLocation)
    : spaces;

  if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-destructive/10 text-destructive rounded-xl text-center">
        <p>{error}</p>
        <Button variant="outline" className="mt-3" onClick={() => window.location.reload()}>
          إعادة المحاولة
        </Button>
      </div>
    );
  }

  if (spaces.length === 0) {
    return (
      <div className="text-center py-16 space-y-4">
        <Megaphone className="h-16 w-16 text-muted-foreground mx-auto" />
        <p className="text-lg font-semibold text-muted-foreground">لا توجد مساحات إعلانية متاحة حالياً</p>
        <p className="text-sm text-muted-foreground">تواصل مع الإدارة لمعرفة المزيد</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* فلترة حسب الموضع */}
      {locations.length > 1 && (
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedLocation === null ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedLocation(null)}
          >
            الكل ({spaces.length})
          </Button>
          {locations.map(loc => (
            <Button
              key={loc}
              variant={selectedLocation === loc ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedLocation(loc)}
            >
              {LOCATION_LABELS[loc] ?? loc}
              <Badge variant="secondary" className="mr-1 text-[10px]">
                {spaces.filter(s => s.location === loc).length}
              </Badge>
            </Button>
          ))}
        </div>
      )}

      {/* بطاقات المساحات */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSpaces.map(space => (
          <Card key={space.id} className="overflow-hidden hover:shadow-lg transition-all border-2 hover:border-primary/30 group">
            {/* معاينة الموضع */}
            <div className="h-24 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_50%_120%,_var(--primary),_transparent_70%)]" />
              <div className="text-center">
                <Megaphone className="h-8 w-8 text-primary/50 mx-auto mb-1" />
                <p className="text-xs text-primary/60 font-medium">{LOCATION_LABELS[space.location] ?? space.location}</p>
              </div>
            </div>

            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <CardTitle className="text-base line-clamp-1">{space.label}</CardTitle>
                  <CardDescription className="mt-1 text-xs line-clamp-2">{space.description}</CardDescription>
                </div>
                <Badge variant="secondary" className="text-[10px] shrink-0">
                  {LOCATION_LABELS[space.location] ?? space.location}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* معلومات الموضع */}
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">الموضع:</span>
                <span className="font-medium">{LOCATION_LABELS[space.location] ?? space.location}</span>
              </div>

              {/* السعر */}
              <div className="flex items-center justify-between pt-3 border-t">
                <div className="flex items-center gap-1 text-muted-foreground text-sm">
                  <DollarSign className="h-4 w-4" />
                  <span>السعر / يوم</span>
                </div>
                <div className="text-right">
                  <span className="font-bold text-lg text-primary">{space.price ?? '—'}</span>
                  <span className="text-xs text-muted-foreground mr-1">ر.س / يوم</span>
                </div>
              </div>

              {/* زر الطلب */}
              <Button asChild className="w-full group-hover:bg-primary group-hover:text-white transition-colors">
                <Link href={buildRequestUrl(space.id)}>
                  {Object.keys(prefillParams).length > 0 ? '📣 إعلن هنا ببياناتك' : 'طلب هذه المساحة'}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
