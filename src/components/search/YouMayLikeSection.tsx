'use client';

import React, { useEffect, useState } from 'react';
import { Heart, Star, Shuffle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface MixedItem {
  id: string | number;
  type: 'product' | 'service';
  name: string;
  price: number;
  currency?: string;
  images: any;
  likes_count?: number;
  category_id?: number;
  service_providers?: { business_name?: string; logo_url?: string } | null;
}

interface YouMayLikeSectionProps {
  excludeCategoryIds?: number[];
  viewMode: 'grid' | 'list';
}

function getImageUrl(images: any): string {
  if (!images) return '/placeholder.svg';
  if (typeof images === 'string') return images;
  if (Array.isArray(images) && images.length > 0) {
    const first = images[0];
    return typeof first === 'string' ? first : first?.url || first?.src || '/placeholder.svg';
  }
  return '/placeholder.svg';
}

const MixedCard = ({ item, mode }: { item: MixedItem; mode: 'grid' | 'list' }) => {
  const href      = item.type === 'service' ? `/services/${item.id}` : `/products/${item.id}`;
  const imgSrc    = getImageUrl(item.images);
  const isService = item.type === 'service';

  if (mode === 'list') {
    return (
      <Link href={href}>
        <div className="bg-white border border-gray-100 rounded-2xl p-3 flex gap-3 hover:border-emerald-300 hover:shadow-md transition-all group shadow-sm">
          <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-gray-50">
            <Image src={imgSrc} alt={item.name} fill className="object-contain p-1.5 group-hover:scale-105 transition-transform duration-300" sizes="80px" />
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full w-fit mb-0.5', isService ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-emerald-700')}>
              {isService ? 'خدمة' : 'منتج'}
            </span>
            <p className="text-sm font-semibold text-gray-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">{item.name}</p>
            <p className="text-sm font-bold text-emerald-600 mt-1">
              {item.price?.toLocaleString('ar-SA')}
              <span className="text-xs font-normal text-gray-400 mr-0.5">{item.currency || 'ر.س'}</span>
            </p>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={href}>
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-emerald-300 hover:shadow-lg transition-all group shadow-sm h-full flex flex-col">
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          <Image src={imgSrc} alt={item.name} fill className="object-contain p-3 group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 640px) 50vw, 25vw" />
          <span className={cn('absolute top-2 right-2 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm', isService ? 'bg-purple-500 text-white' : 'bg-emerald-500 text-white')}>
            {isService ? 'خدمة' : 'منتج'}
          </span>
          {/* زر الإعجاب */}
          <button
            className="absolute top-2 left-2 bg-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
            onClick={e => e.preventDefault()}
          >
            <Heart className="w-3.5 h-3.5 text-gray-400 hover:text-red-500 transition-colors" />
          </button>
        </div>
        <div className="p-3 flex flex-col flex-1">
          <p className="text-sm font-semibold text-gray-900 line-clamp-2 mb-auto leading-snug group-hover:text-emerald-600 transition-colors min-h-[2.5rem]">{item.name}</p>
          {isService && item.service_providers?.business_name && (
            <p className="text-xs text-gray-400 mt-1 truncate">{item.service_providers.business_name}</p>
          )}
          <div className="mt-2 flex items-center gap-0.5 mb-1">
            {[1,2,3,4,5].map(i => (
              <Star key={i} className={cn('w-2.5 h-2.5', i <= 4 ? 'fill-amber-400 text-amber-400' : 'text-gray-200')} />
            ))}
            <span className="text-[10px] text-gray-400 mr-0.5">({item.likes_count || 0})</span>
          </div>
          <p className="font-black text-emerald-600 text-sm leading-none">
            {item.price?.toLocaleString('ar-SA')}
            <span className="text-[11px] font-normal text-gray-400 mr-0.5">{item.currency || 'ر.س'}</span>
          </p>
        </div>
      </div>
    </Link>
  );
};

const SkeletonCard = ({ mode }: { mode: 'grid' | 'list' }) =>
  mode === 'list' ? (
    <div className="bg-white border border-gray-100 rounded-2xl p-3 flex gap-3 animate-pulse shadow-sm">
      <div className="w-20 h-20 bg-gray-100 rounded-xl shrink-0" />
      <div className="flex-1 space-y-2 py-1">
        <div className="h-3 bg-gray-100 rounded w-1/4" />
        <div className="h-4 bg-gray-100 rounded w-3/4" />
        <div className="h-3 bg-gray-100 rounded w-1/3" />
      </div>
    </div>
  ) : (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden animate-pulse shadow-sm">
      <div className="aspect-square bg-gray-100" />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-gray-100 rounded" />
        <div className="h-3 bg-gray-100 rounded w-2/3" />
        <div className="h-4 bg-gray-100 rounded w-1/3" />
      </div>
    </div>
  );

export const YouMayLikeSection: React.FC<YouMayLikeSectionProps> = ({
  excludeCategoryIds = [],
  viewMode,
}) => {
  const [items, setItems]     = useState<MixedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const fetch_ = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ limit: '8' });
        if (excludeCategoryIds.length > 0) {
          params.set('excludeCategoryIds', excludeCategoryIds.join(','));
        }

        const res  = await fetch(`/api/recommendations/random-mixed?${params}`);
        const data = await res.json();
        if (!cancelled && data.items) setItems(data.items);
      } catch {
        // خطأ صامت
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    fetch_();
    return () => { cancelled = true; };
  }, [excludeCategoryIds.join(',')]);   // eslint-disable-line react-hooks/exhaustive-deps

  if (!loading && items.length === 0) return null;

  return (
    <section className="mt-10 mb-8">
      {/* رأس القسم */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
          <Shuffle className="w-5 h-5 text-emerald-500" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900 leading-tight">قد تعجبك</h2>
          <p className="text-xs text-gray-400">منتجات وخدمات مختارة عشوائياً من المنصة</p>
        </div>
      </div>

      {/* البطاقات */}
      <div className={cn(
        viewMode === 'grid'
          ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'
          : 'space-y-3'
      )}>
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} mode={viewMode} />)
          : items.map(item => <MixedCard key={`${item.type}-${item.id}`} item={item} mode={viewMode} />)
        }
      </div>
    </section>
  );
};
