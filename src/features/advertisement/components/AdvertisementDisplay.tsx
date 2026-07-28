'use client';

import { useEffect, useState } from 'react';
import { createSupabaseBrowserClient } from '@/lib/utils/supabase/client';
import Link from 'next/link';
import { Megaphone, TrendingUp, Users, Star, ChevronLeft, ChevronRight, Phone, MapPin } from 'lucide-react';
import { getDefaultAdForLocation } from '../config/defaultAds';

export type AdvertisementLocation =
  | 'homepage'
  | 'homepage_section_1'
  | 'homepage_section_2'
  | 'homepage_section_3'
  | 'sidebar'
  | 'category_page'
  | 'search_results'
  | 'product_page'
  | 'service_page'
  | 'seller_page'
  | 'provider_page'
  | 'sticky';

interface AdvertisementContent {
  image_url: string;
  alt_text: string;
}

interface Advertisement {
  id: number;
  title: string;
  target_url?: string;
  description?: string;
  image_url?: string;
  advertisement_content?: AdvertisementContent[];
}

interface AdvertisementDisplayProps {
  location: AdvertisementLocation;
  width?: number;
  height?: number;
  showDefaultAd?: boolean;
}

export function AdvertisementDisplay({
  location,
  width = 300,
  height = 300,
  showDefaultAd = true,
}: AdvertisementDisplayProps) {
  const [advertisements, setAdvertisements] = useState<Advertisement[]>([]);
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [currentMediaIndex, setCurrentMediaIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const supabase = createSupabaseBrowserClient();

  useEffect(() => {
    const fetchAdvertisements = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];

        const { data, error } = await supabase
          .from('advertisement_requests')
          .select(`
            id,
            title,
            description,
            target_url,
            image_url,
            advertisement_content (image_url, alt_text),
            advertisement_spaces!inner (location)
          `)
          .eq('advertisement_spaces.location', location)
          .eq('status', 'active')
          .lte('start_date', today)
          .gte('end_date', today)
          .order('created_at', { ascending: false });

        if (error) {
          console.warn('Error fetching advertisements:', error);
        } else {
          // دمج image_url الرئيسي مع محتوى الإعلان
          const normalized = (data || []).map(ad => {
            const contents: AdvertisementContent[] = [];
            if (ad.image_url) {
              contents.push({ image_url: ad.image_url, alt_text: ad.title });
            }
            if (ad.advertisement_content) {
              for (const c of ad.advertisement_content) {
                if (c.image_url && !contents.find(x => x.image_url === c.image_url)) {
                  contents.push(c);
                }
              }
            }
            return { ...ad, advertisement_content: contents };
          });
          const withMedia = normalized.filter(
            ad => ad.advertisement_content && ad.advertisement_content.length > 0
          );
          setAdvertisements(withMedia);
        }
      } catch (err) {
        console.error('Error in advertisement fetch:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAdvertisements();
  }, [location]);

  // تدوير الإعلانات تلقائياً
  useEffect(() => {
    if (advertisements.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentAdIndex((prev) => (prev + 1) % advertisements.length);
      setCurrentMediaIndex(0);
    }, 7000);

    return () => clearInterval(interval);
  }, [advertisements.length]);

  // تتبع المشاهدات
  useEffect(() => {
    if (!advertisements.length || loading) return;

    const currentAd = advertisements[currentAdIndex];
    if (!currentAd || String(currentAd.id).startsWith('default')) return;

    const trackView = async () => {
      try {
        const today = new Date().toISOString().split('T')[0];

        const { data: existingData } = await supabase
          .from('advertisement_analytics')
          .select('id, views_count')
          .eq('request_id', currentAd.id)
          .eq('tracking_date', today)
          .single();

        if (existingData) {
          await supabase
            .from('advertisement_analytics')
            .update({ views_count: existingData.views_count + 1 })
            .eq('id', existingData.id);
        } else {
          await supabase
            .from('advertisement_analytics')
            .insert({
              request_id: currentAd.id,
              tracking_date: today,
              views_count: 1,
              clicks_count: 0,
              impressions_count: 1,
            });
        }
      } catch (error) {
        console.debug('Analytics tracking skipped');
      }
    };

    trackView();
  }, [currentAdIndex, advertisements, loading]);

  // حالة التحميل — skeleton
  if (loading) {
    return (
      <div
        className="w-full rounded-2xl animate-pulse bg-gray-200 dark:bg-gray-700"
        style={{ height }}
        aria-hidden="true"
      />
    );
  }

  // لا توجد إعلانات — عرض الإعلان الافتراضي (Demo) دائماً
  if (advertisements.length === 0 && showDefaultAd) {
    const defaultAd = getDefaultAdForLocation(location);
    return (
      <DefaultAdBanner
        ad={defaultAd}
        height={height}
        location={location}
      />
    );
  }

  if (advertisements.length === 0) {
    return (
      <PlaceholderBanner height={height} />
    );
  }

  const currentAd = advertisements[currentAdIndex];
  const media = currentAd.advertisement_content || [];
  const currentMedia = media[currentMediaIndex] || media[0];

  if (!currentMedia) {
    return <PlaceholderBanner height={height} />;
  }

  const handleClick = async () => {
    if (String(currentAd.id).startsWith('default')) return;

    try {
      const today = new Date().toISOString().split('T')[0];

      const { data: analytics } = await supabase
        .from('advertisement_analytics')
        .select('id, clicks_count')
        .eq('request_id', currentAd.id)
        .eq('tracking_date', today)
        .single();

      if (analytics) {
        await supabase
          .from('advertisement_analytics')
          .update({ clicks_count: (analytics.clicks_count || 0) + 1 })
          .eq('id', analytics.id);
      }
    } catch (error) {
      console.debug('Click tracking skipped');
    }

    if (currentAd.target_url) {
      window.open(currentAd.target_url, '_blank');
    }
  };

  const isVideo = isVideoUrl(currentMedia.image_url);
  const mediaUrl = currentMedia.image_url;

  const nextMedia = () => {
    setCurrentMediaIndex((prev) => (prev + 1) % media.length);
  };

  const prevMedia = () => {
    setCurrentMediaIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  return (
    <div
      className="relative w-full bg-gray-100 rounded-2xl overflow-hidden group"
      style={{ height }}
      role="region"
      aria-label="إعلان"
    >
      {/* الوسائط */}
      <button
        onClick={handleClick}
        className="w-full h-full flex items-center justify-center cursor-pointer relative"
        aria-label={`إعلان: ${currentAd.title}`}
      >
        {isVideo ? (
          <video
            src={mediaUrl}
            className="w-full h-full object-cover"
            controls
            muted
            autoPlay
            loop
            playsInline
          />
        ) : (
          <img
            src={currentMedia.image_url}
            alt={currentMedia.alt_text || currentAd.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </button>

      {/* مؤشرات تبديل الوسائط */}
      {media.length > 1 && (
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 z-20">
          {media.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentMediaIndex ? 'bg-white' : 'bg-white/50'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentMediaIndex(index);
              }}
              aria-label={`عرض الوسيط ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* أزرار التنقل بين الوسائط */}
      {media.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); prevMedia(); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
            aria-label="السابق"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); nextMedia(); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20"
            aria-label="التالي"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {/* مؤشرات تبديل الإعلانات */}
      {advertisements.length > 1 && (
        <div className="absolute top-2 left-2 flex gap-1 z-20">
          {advertisements.map((_, index) => (
            <button
              key={index}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                index === currentAdIndex ? 'bg-white' : 'bg-white/40'
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentAdIndex(index);
                setCurrentMediaIndex(0);
              }}
              aria-label={`عرض الإعلان ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* علامة إعلان */}
      <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded z-20">
        إعلان
      </div>
    </div>
  );
}

// ── بانر الإعلان الافتراضي (Demo) ──
function DefaultAdBanner({
  ad,
  height,
  location,
}: {
  ad: ReturnType<typeof getDefaultAdForLocation>;
  height: number;
  location: AdvertisementLocation;
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = ad.images || [];

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleCall = () => {
    if (ad.phone) {
      window.open(`tel:${ad.phone}`, '_self');
    }
  };

  return (
    <div
      className="relative w-full rounded-2xl overflow-hidden group cursor-pointer"
      style={{ height }}
      onClick={handleCall}
      role="region"
      aria-label="إعلان تجريبي"
    >
      {/* خلفية الصورة */}
      {images.length > 0 && (
        <img
          src={images[currentIndex]}
          alt={ad.title}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
        />
      )}

      {/* طبقة التدرج */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* المحتوى */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="text-right">
            <div className="inline-flex items-center gap-1.5 bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded mb-2">
              <Star className="h-3 w-3" />
              إعلان تجريبي
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-1">
              {ad.title}
            </h3>
            <p className="text-white/80 text-sm max-w-md mb-3">
              {ad.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-white/70 text-xs">
              {ad.phone && (
                <span className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded">
                  <Phone className="h-3 w-3" />
                  {ad.phone}
                </span>
              )}
              {ad.address && (
                <span className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded">
                  <MapPin className="h-3 w-3" />
                  {ad.address}
                </span>
              )}
            </div>
          </div>

          <Link
            href="/advertise/spaces"
            onClick={(e) => e.stopPropagation()}
            className="hidden md:flex flex-shrink-0 items-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-gray-900 font-bold px-4 py-2 rounded-lg transition-colors text-sm"
          >
            <Megaphone className="h-4 w-4" />
            أعلن هنا
          </Link>
        </div>
      </div>

      {/* مؤشرات الصور */}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-20">
          {images.map((_, index) => (
            <button
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-white' : 'bg-white/50'
              }`}
              onClick={(e) => { e.stopPropagation(); setCurrentIndex(index); }}
              aria-label={`صورة ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* زر الهاتف للموبايل */}
      <a
        href={`tel:${ad.phone}`}
        onClick={(e) => e.stopPropagation()}
        className="absolute top-2 right-2 md:hidden bg-yellow-400 text-gray-900 p-2 rounded-full z-20"
        aria-label="اتصل الآن"
      >
        <Phone className="h-4 w-4" />
      </a>
    </div>
  );
}

// ── بانر placeholder العام ──
function isVideoUrl(url?: string): boolean {
  if (!url) return false;
  const videoExtensions = ['.mp4', '.webm', '.mov', '.mkv', '.avi'];
  const lower = url.toLowerCase();
  return videoExtensions.some(ext => lower.endsWith(ext)) || lower.includes('/video/');
}

function PlaceholderBanner({ height }: { height: number }) {
  return (
    <Link
      href="/advertise/spaces"
      className="group relative flex w-full overflow-hidden rounded-2xl"
      style={{ height, minHeight: height }}
      aria-label="أعلن معنا في السوق العرب"
    >
      <div className="absolute inset-0 bg-gradient-to-l from-blue-600 via-indigo-600 to-violet-700" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-white rounded-full -translate-y-1/2" />
      </div>

      <div className="relative z-10 flex w-full items-center justify-between px-8 md:px-16">
        <div className="flex flex-col gap-3 text-right">
          <div className="flex items-center gap-2 text-white/80 text-sm font-medium">
            <Megaphone className="h-4 w-4" />
            <span>مساحة إعلانية متاحة</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">
            أعلن هنا وصل إلى<br />
            <span className="text-yellow-300">آلاف المشترين يومياً</span>
          </h3>
          <div className="flex items-center gap-4 text-white/70 text-xs mt-1">
            <span className="flex items-center gap-1"><Users className="h-3 w-3" />+10,000 زائر/يوم</span>
            <span className="flex items-center gap-1"><TrendingUp className="h-3 w-3" />نتائج مثبتة</span>
            <span className="flex items-center gap-1"><Star className="h-3 w-3" />أسعار تنافسية</span>
          </div>
        </div>

        <div className="flex-shrink-0">
          <div className="rounded-xl bg-yellow-400 px-6 py-3 text-sm font-bold text-gray-900 shadow-lg group-hover:bg-yellow-300 group-hover:scale-105 transition-all duration-200">
            احجز مساحتك الآن ←
          </div>
        </div>
      </div>
    </Link>
  );
}

// ── مكونات متخصصة لكل موقع ──
export function HomepageAdvertisement() {
  return <AdvertisementDisplay location="homepage" width={1200} height={300} />;
}

export function HomepageSection1Advertisement() {
  return <AdvertisementDisplay location="homepage_section_1" width={1200} height={300} />;
}

export function HomepageSection2Advertisement() {
  return <AdvertisementDisplay location="homepage_section_2" width={1200} height={300} />;
}

export function HomepageSection3Advertisement() {
  return <AdvertisementDisplay location="homepage_section_3" width={1200} height={300} />;
}

export function SidebarAdvertisement() {
  return <AdvertisementDisplay location="sidebar" width={300} height={400} />;
}

export function CategoryPageAdvertisement() {
  return <AdvertisementDisplay location="category_page" width={1200} height={250} />;
}

export function SearchResultsAdvertisement() {
  return <AdvertisementDisplay location="search_results" width={1200} height={250} />;
}

export function ProductPageAdvertisement() {
  return <AdvertisementDisplay location="product_page" width={1200} height={250} />;
}

export function ServicePageAdvertisement() {
  return <AdvertisementDisplay location="service_page" width={1200} height={250} />;
}

export function SellerPageAdvertisement() {
  return <AdvertisementDisplay location="seller_page" width={1200} height={200} />;
}

export function ProviderPageAdvertisement() {
  return <AdvertisementDisplay location="provider_page" width={1200} height={200} />;
}

export function StickyAdvertisement() {
  return (
    <div className="fixed bottom-4 right-4 z-40">
      <AdvertisementDisplay location="sticky" width={300} height={300} />
    </div>
  );
}
