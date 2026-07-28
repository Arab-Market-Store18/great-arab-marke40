"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft, ChevronRight, Share2, Clock,
  Eye, MousePointerClick, Megaphone, ShoppingBag, Star, ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useModal } from "@/hooks/use-modal";
import { createSupabaseBrowserClient } from "@/lib/utils/supabase/client";

interface Banner {
  id: string;
  title: string;
  description: string;
  image_url: string;
  target_link: string | null;
  expires_at?: string;
}

// ── مكون العداد التنازلي ──
function Countdown({ expiresAt }: { expiresAt: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = new Date(expiresAt).getTime() - Date.now();
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0 });
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
      });
    };
    calc();
    const t = setInterval(calc, 60000);
    return () => clearInterval(t);
  }, [expiresAt]);

  return (
    <div className="flex items-center gap-1 text-xs text-white/80">
      <Clock className="h-3 w-3" />
      <span>{timeLeft.days}ي</span>
      <span className="opacity-60">:</span>
      <span>{String(timeLeft.hours).padStart(2, '0')}س</span>
      <span className="opacity-60">:</span>
      <span>{String(timeLeft.minutes).padStart(2, '0')}د</span>
    </div>
  );
}

// ── بطاقة المنتج التجريبية (تُعرض عند عدم وجود إعلانات) ──
function DemoProductCard() {
  return (
    <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden w-64 mx-auto border border-primary/20">
      <div className="absolute top-2 right-2 z-10">
        <Badge className="bg-primary text-white text-[10px] px-2">مثال توضيحي</Badge>
      </div>
      <div className="h-36 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 flex items-center justify-center">
        <ShoppingBag className="h-16 w-16 text-primary/40" />
      </div>
      <div className="p-4">
        <p className="font-bold text-gray-900 dark:text-white text-sm">اسم المنتج / الخدمة</p>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">وصف مختصر يجذب الزبائن ويشرح مميزات المنتج</p>
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-yellow-500">
            {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
          </div>
          <span className="font-bold text-primary text-sm">250 ر.س</span>
        </div>
        <div className="mt-3 w-full h-7 bg-primary/10 rounded-lg flex items-center justify-center">
          <span className="text-primary text-xs font-semibold">اشتري الآن</span>
        </div>
      </div>
    </div>
  );
}

export function PromoBanner() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [views, setViews] = useState<Record<string, number>>({});
  const { onOpen } = useModal();

  useEffect(() => {
    const fetchBanners = async () => {
      const supabase = createSupabaseBrowserClient();
      setIsLoading(true);
      const today = new Date().toISOString().split('T')[0];

      // ── جلب الإعلانات من النظام الموحد (advertisement_requests) ──
      const { data, error } = await supabase
        .from('advertisement_requests')
        .select(`
          id, title, description, target_url, end_date,
          advertisement_content (image_url, alt_text),
          advertisement_spaces!inner (location)
        `)
        .eq('status', 'active')
        .lte('start_date', today)
        .gte('end_date', today)
        .order('created_at', { ascending: false });

      if (error) {
        console.warn('Error fetching banners:', error);
        setBanners([]);
      } else {
        const mapped = (data || [])
          .map((item: any) => ({
            id: String(item.id),
            title: item.title,
            description: item.description || '',
            image_url: item.advertisement_content?.[0]?.image_url || '',
            target_link: item.target_url || null,
            expires_at: item.end_date ? new Date(item.end_date).toISOString() : undefined,
          }))
          .filter(b => b.image_url);
        setBanners(mapped);
      }
      setIsLoading(false);
    };
    fetchBanners();
  }, []);

  // تدوير تلقائي
  useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(() => setCurrentSlide(p => (p + 1) % banners.length), 7000);
    return () => clearInterval(t);
  }, [banners.length]);

  // تتبع المشاهدات
  useEffect(() => {
    if (!banners.length) return;
    const id = banners[currentSlide]?.id;
    if (!id) return;
    setViews(prev => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }, [currentSlide, banners]);

  // تتبع النقرات
  const trackClick = useCallback(async (bannerId: string) => {
    try {
      const supabase = createSupabaseBrowserClient();
      const today = new Date().toISOString().split('T')[0];
      const { data: analytics } = await supabase
        .from('advertisement_analytics')
        .select('id, clicks_count')
        .eq('request_id', bannerId)
        .eq('tracking_date', today)
        .single();
      if (analytics) {
        await supabase
          .from('advertisement_analytics')
          .update({ clicks_count: (analytics.clicks_count || 0) + 1 })
          .eq('id', analytics.id);
      }
    } catch { /* تجاهل */ }
  }, []);

  // مشاركة البانر
  const handleShare = useCallback(async (banner: Banner) => {
    const url = banner.target_link || window.location.href;
    const text = `${banner.title} — ${banner.description}`;
    if (navigator.share) {
      await navigator.share({ title: banner.title, text, url }).catch(() => {});
    } else {
      await navigator.clipboard.writeText(url);
      alert('تم نسخ الرابط!');
    }
  }, []);

  // ── حالة التحميل — skeleton بدون أيقونة دوار ──
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 mt-4">
        <div className="w-full h-[320px] bg-gray-200 dark:bg-gray-800 rounded-2xl animate-pulse" />
      </div>
    );
  }

  // ── حالة فارغة — عرض تجريبي ──
  if (banners.length === 0) {
    return (
      <div className="container mx-auto px-4 mt-4">
        <div className="relative w-full min-h-[320px] bg-gradient-to-br from-primary/10 via-primary/5 to-transparent dark:from-primary/20 rounded-2xl border-2 border-dashed border-primary/30 overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 p-8">
          {/* نص الدعوة */}
          <div className="flex-1 text-center md:text-right space-y-4">
            <Badge variant="secondary" className="text-xs">مساحة إعلانية مميزة — Hero Banner</Badge>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              أعلن هنا وصل إلى آلاف الزوار يومياً
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm">
              هكذا سيظهر إعلانك — صورة جذابة، عنوان قوي، وزر يأخذ الزبون مباشرةً لمنتجك
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Button asChild size="lg" className="gap-2">
                <Link href="/advertise/spaces">
                  <Megaphone className="h-4 w-4" />
                  اطلب إعلانك الآن
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/advertise">عرض الأسعار والمساحات</Link>
              </Button>
            </div>
          </div>

          {/* بطاقة تجريبية */}
          <div className="flex-shrink-0 opacity-80 hover:opacity-100 transition-opacity">
            <DemoProductCard />
          </div>
        </div>
      </div>
    );
  }

  // ── البانرات الحقيقية ──
  const banner = banners[currentSlide];

  return (
    <div className="container mx-auto px-4 mt-4 grid grid-cols-1 lg:grid-cols-4 gap-4">
      {/* ── الشريحة الرئيسية ── */}
      <div className="lg:col-span-3 relative overflow-hidden rounded-2xl bg-gray-900 shadow-xl group">
        <div className="relative h-[300px] md:h-[360px]">
          {banners.map((b, idx) => (
            <div
              key={b.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            >
              {/* الصورة */}
              <Image
                src={b.image_url}
                alt={b.title}
                fill
                className="object-cover"
                priority={idx === 0}
                sizes="(max-width: 768px) 100vw, 75vw"
              />
              {/* تدرج الشفافية */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

              {/* المحتوى */}
              <div className="absolute bottom-0 right-0 left-0 p-6 z-20">
                {/* الوسم + العداد */}
                <div className="flex items-center gap-3 mb-3 flex-wrap">
                  <Badge className="bg-primary/90 text-white text-xs">إعلان مميز</Badge>
                  {b.expires_at && <Countdown expiresAt={b.expires_at} />}
                  <div className="flex items-center gap-1 text-xs text-white/60">
                    <Eye className="h-3 w-3" />
                    <span>{(views[b.id] ?? 0) + 1} مشاهدة</span>
                  </div>
                </div>

                {/* العنوان والوصف */}
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow-lg line-clamp-2">
                  {b.title}
                </h2>
                <p className="text-sm text-white/80 mb-4 line-clamp-2 max-w-lg">
                  {b.description}
                </p>

                {/* أزرار العمل */}
                <div className="flex items-center gap-3 flex-wrap">
                  {b.target_link && (
                    <Button
                      size="sm"
                      className="bg-white text-gray-900 hover:bg-white/90 gap-2 font-semibold"
                      onClick={() => { trackClick(b.id); window.open(b.target_link!, '_blank'); }}
                    >
                      <ExternalLink className="h-4 w-4" />
                      تسوق الآن
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-white/40 text-white hover:bg-white/10 gap-2"
                    onClick={() => handleShare(b)}
                  >
                    <Share2 className="h-4 w-4" />
                    شارك
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* أسهم التنقل */}
        {banners.length > 1 && (
          <>
            <button
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 z-30 transition-all opacity-0 group-hover:opacity-100"
              onClick={() => setCurrentSlide(p => (p === 0 ? banners.length - 1 : p - 1))}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-2 z-30 transition-all opacity-0 group-hover:opacity-100"
              onClick={() => setCurrentSlide(p => (p + 1) % banners.length)}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            {/* نقاط التنقل */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-30">
              {banners.map((_, i) => (
                <button
                  key={i}
                  className={`rounded-full transition-all duration-300 ${i === currentSlide ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/40'}`}
                  onClick={() => setCurrentSlide(i)}
                />
              ))}
            </div>
          </>
        )}

        {/* زر طلب إعلان */}
        <Link
          href="/advertise/spaces"
          className="absolute top-3 left-3 z-30 flex items-center gap-1.5 bg-emerald-500/90 hover:bg-emerald-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg transition-all hover:scale-105"
        >
          <Megaphone className="h-3 w-3" />
          أعلن هنا
        </Link>
      </div>

      {/* ── العمود الجانبي ── */}
      <div className="lg:col-span-1 flex flex-col gap-4">
        {/* إحصائيات البانر الحالي */}
        <div className="bg-card border rounded-2xl p-4 space-y-3 flex-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">إحصائيات الإعلان</p>
          <div className="flex items-center gap-2 text-sm">
            <Eye className="h-4 w-4 text-blue-500" />
            <span className="text-muted-foreground">المشاهدات</span>
            <span className="font-bold mr-auto">{(views[banner?.id] ?? 0) + 1}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MousePointerClick className="h-4 w-4 text-green-500" />
            <span className="text-muted-foreground">النقرات</span>
            <span className="font-bold mr-auto">—</span>
          </div>
          {banner?.expires_at && (
            <div className="pt-2 border-t">
              <p className="text-xs text-muted-foreground mb-1">ينتهي الإعلان خلال</p>
              <Countdown expiresAt={banner.expires_at} />
            </div>
          )}
        </div>

        {/* دعوة لطلب الإعلان */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 text-center space-y-3">
          <Megaphone className="h-8 w-8 text-primary mx-auto" />
          <p className="text-sm font-semibold">احجز مساحتك الإعلانية</p>
          <p className="text-xs text-muted-foreground">اوصل لآلاف المشترين يومياً</p>
          <Button asChild size="sm" className="w-full">
            <Link href="/advertise/spaces">اطلب الآن</Link>
          </Button>
          <Button asChild size="sm" variant="ghost" className="w-full text-xs">
            <Link href="/advertise">عرض جميع المساحات</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
