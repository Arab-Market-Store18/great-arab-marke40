'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Search, Filter, Grid, List, Star, ShoppingCart,
  Truck, Shield, TrendingUp, X, RefreshCw, ChevronRight,
  Wifi, WifiOff, ArrowUpDown, Sparkles, SlidersHorizontal,
  Package, Zap, ChevronLeft,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { type Product } from '@/lib/types';
import { getNetworkMode, POPULAR_SEARCHES } from '@/lib/arabic-search-utils';
import SearchBar from '@/components/search/SearchBar';
import { RecommendedProductsSection } from '@/components/search/RecommendedProductsSection';
import { YouMayLikeSection } from '@/components/search/YouMayLikeSection';
import { cn } from '@/lib/utils';

// ===== الأنواع =====
export interface Facets {
  breadcrumbs: any[];
  mainCategories: any[];
  subCategories: any[];
}

interface SearchResponse {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  facets: Facets | null;
  query: string;
  executionTime?: string;
  lightMode?: boolean;
  intent?: string;
  correctedQuery?: string | null;
}

interface SearchClientProps {
  initialProducts: Product[];
  initialTotal: number;
  initialPage: number;
  initialError: string | null;
}

// ===== ثوابت الترتيب =====
const SORT_OPTIONS = [
  { value: 'best_match',  label: 'الأكثر تطابقاً' },
  { value: 'newest',      label: 'الأحدث أولاً'  },
  { value: 'price_low',   label: 'السعر: الأقل'  },
  { value: 'price_high',  label: 'السعر: الأعلى' },
  { value: 'top_rated',   label: 'الأعلى تقييماً'},
] as const;

// ===== مساعد الصورة =====
function getImageUrl(images: any): string {
  if (!images) return '/placeholder.svg';
  if (typeof images === 'string') return images;
  if (Array.isArray(images) && images.length > 0) {
    const first = images[0];
    return typeof first === 'string' ? first : first?.url || first?.src || '/placeholder.svg';
  }
  return '/placeholder.svg';
}

// ===== Skeleton واحد =====
const ProductSkeleton = ({ mode }: { mode: 'grid' | 'list' }) =>
  mode === 'list' ? (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 animate-pulse flex gap-4 shadow-sm">
      <div className="w-28 h-28 bg-gray-100 rounded-xl shrink-0" />
      <div className="flex-1 space-y-3 py-1">
        <div className="h-4 bg-gray-100 rounded-lg w-3/4" />
        <div className="h-3 bg-gray-100 rounded-lg w-1/2" />
        <div className="h-5 bg-gray-100 rounded-lg w-1/4" />
      </div>
    </div>
  ) : (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden animate-pulse shadow-sm">
      <div className="aspect-square bg-gray-100" />
      <div className="p-3 space-y-2">
        <div className="h-3 bg-gray-100 rounded-lg" />
        <div className="h-3 bg-gray-100 rounded-lg w-2/3" />
        <div className="h-4 bg-gray-100 rounded-lg w-1/3" />
      </div>
    </div>
  );

// ===== بطاقة المنتج =====
const ProductCard = ({ product, mode }: { product: Product; mode: 'grid' | 'list' }) => {
  const imageUrl = useMemo(() => getImageUrl(product.images), [product.images]);
  const isNew    = product.created_at
    ? Date.now() - new Date(product.created_at).getTime() < 7 * 24 * 3600 * 1000
    : false;
  const isHot = (product.likes_count || 0) > 10;

  if (mode === 'list') {
    return (
      <Link href={`/products/${product.id}`}>
        <div className="bg-white border border-gray-100 rounded-2xl p-4 flex gap-4 hover:border-blue-300 hover:shadow-md transition-all duration-200 group shadow-sm">
          <div className="relative w-28 h-28 shrink-0 rounded-xl overflow-hidden bg-gray-50">
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="object-contain p-1.5 group-hover:scale-105 transition-transform duration-300"
              sizes="112px"
            />
            {isNew && (
              <span className="absolute top-1 right-1 bg-emerald-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                جديد
              </span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 line-clamp-2 mb-1.5 group-hover:text-blue-600 transition-colors leading-snug">
              {product.name}
            </h3>
            {product.description && (
              <p className="text-sm text-gray-400 line-clamp-1 mb-2">{product.description}</p>
            )}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xl font-black text-blue-600">
                {product.price?.toLocaleString('ar-SA')}
                <span className="text-sm font-medium text-gray-400 mr-1">{product.currency || 'ر.س'}</span>
              </span>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star
                    key={i}
                    className={cn('w-3.5 h-3.5', i <= 4 ? 'fill-amber-400 text-amber-400' : 'text-gray-200')}
                  />
                ))}
                <span className="text-xs text-gray-400 mr-1">({product.likes_count || 0})</span>
              </div>
            </div>
          </div>
          <div className="flex items-center">
            <ChevronLeft className="w-5 h-5 text-gray-300 group-hover:text-blue-500 transition-colors" />
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:border-blue-300 hover:shadow-lg transition-all duration-200 group shadow-sm h-full flex flex-col">
        {/* الصورة */}
        <div className="relative aspect-square bg-gray-50 overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            className="object-contain p-3 group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {/* الشارات */}
          <div className="absolute top-2 right-2 flex flex-col gap-1">
            {isNew && (
              <span className="bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                جديد
              </span>
            )}
            {isHot && (
              <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                رائج
              </span>
            )}
          </div>
          {/* زر السلة السريع */}
          <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-all duration-200 translate-y-1 group-hover:translate-y-0">
            <button className="bg-blue-600 text-white p-2 rounded-xl shadow-lg hover:bg-blue-700 transition-colors">
              <ShoppingCart className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* البيانات */}
        <div className="p-3 flex flex-col flex-1">
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-auto leading-snug group-hover:text-blue-600 transition-colors min-h-[2.75rem]">
            {product.name}
          </h3>
          <div className="mt-2 flex items-center gap-0.5 mb-1.5">
            {[1,2,3,4,5].map(i => (
              <Star
                key={i}
                className={cn('w-3 h-3', i <= 4 ? 'fill-amber-400 text-amber-400' : 'text-gray-200')}
              />
            ))}
            <span className="text-[11px] text-gray-400 mr-0.5">({product.likes_count || 0})</span>
          </div>
          <div className="flex items-end justify-between">
            <span className="font-black text-blue-600 text-base leading-none">
              {product.price?.toLocaleString('ar-SA')}
              <span className="text-xs font-normal text-gray-400 mr-0.5">{product.currency || 'ر.س'}</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

// ===== فلتر مدى السعر =====
const PriceRangeFilter = ({
  min, max, value, onChange,
}: {
  min: number; max: number; value: [number, number];
  onChange: (v: [number, number]) => void;
}) => (
  <div className="space-y-3">
    <div className="flex gap-2">
      <input
        type="number" min={min} max={value[1]} value={value[0]}
        onChange={e => onChange([Number(e.target.value), value[1]])}
        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-center focus:border-blue-400 outline-none transition-colors"
        placeholder="من"
      />
      <span className="self-center text-gray-300 font-light">—</span>
      <input
        type="number" min={value[0]} max={max} value={value[1]}
        onChange={e => onChange([value[0], Number(e.target.value)])}
        className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm text-center focus:border-blue-400 outline-none transition-colors"
        placeholder="إلى"
      />
    </div>
    <p className="text-xs text-center text-gray-400 font-medium">
      {value[0].toLocaleString()} — {value[1].toLocaleString()} ر.س
    </p>
  </div>
);

// ===== لا نتائج =====
const NoResults = ({ query, onSearch }: { query: string; onSearch: (q: string) => void }) => (
  <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
      <Package className="w-8 h-8 text-blue-400" />
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">
      لا توجد نتائج لـ &ldquo;{query}&rdquo;
    </h3>
    <p className="text-gray-500 mb-6 text-sm max-w-xs mx-auto leading-relaxed">
      لم نجد ما تبحث عنه، لكن ربما تجده ضمن هذه الاقتراحات الرائعة
    </p>
    <div className="flex flex-wrap gap-2 justify-center max-w-sm mx-auto mb-6">
      {POPULAR_SEARCHES.slice(0, 6).map(s => (
        <button
          key={s}
          onClick={() => onSearch(s)}
          className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition-colors border border-blue-100 font-medium"
        >
          {s}
        </button>
      ))}
    </div>
    <Link href="/">
      <Button variant="outline" className="rounded-xl">العودة للرئيسية</Button>
    </Link>
  </div>
);

// ===== المكون الرئيسي =====
export default function SearchClient({
  initialProducts, initialTotal, initialPage, initialError,
}: SearchClientProps) {
  const router       = useRouter();
  const searchParams = useSearchParams();

  const [viewMode, setViewMode]         = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters]   = useState(false);
  const [selectedSort, setSelectedSort] = useState('best_match');
  const [priceRange, setPriceRange]     = useState<[number, number]>([0, 10000]);
  const [networkMode, setNetworkMode]   = useState<'fast' | 'slow' | 'offline'>('fast');

  const currentQuery = searchParams.get('q') || '';

  useEffect(() => {
    setNetworkMode(getNetworkMode());
  }, []);

  const buildQueryString = useCallback((overrides: Record<string, string> = {}) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(overrides).forEach(([k, v]) => params.set(k, v));
    if (networkMode === 'slow') params.set('light', '1');
    return params.toString();
  }, [searchParams, networkMode]);

  const { data, isFetching } = useQuery<SearchResponse>({
    queryKey: ['search', searchParams.toString()],
    queryFn:  () => fetch(`/api/search?${searchParams.toString()}`).then(r => r.json()),
    initialData: {
      products: initialProducts,
      total:    initialTotal,
      page:     initialPage,
      pageSize: networkMode === 'slow' ? 6 : 20,
      totalPages: Math.ceil(initialTotal / 20),
      hasNextPage: false,
      hasPreviousPage: false,
      facets: null,
      query: currentQuery,
    },
    staleTime: 2 * 60 * 1000,
    gcTime:    5 * 60 * 1000,
  });

  // استخراج التصنيفات من النتائج لتمريرها لقسم "اختارنا لك"
  const resultCategoryIds = useMemo(() => {
    const ids = (data?.products || [])
      .map(p => (p as any).category_id)
      .filter(Boolean) as number[];
    return [...new Set(ids)].slice(0, 5);
  }, [data?.products]);

  // ترتيب على جهاز العميل
  const displayProducts = useMemo(() => {
    const products = data?.products || [];
    switch (selectedSort) {
      case 'price_low':  return [...products].sort((a, b) => (a.price || 0) - (b.price || 0));
      case 'price_high': return [...products].sort((a, b) => (b.price || 0) - (a.price || 0));
      case 'top_rated':  return [...products].sort((a, b) => (b.likes_count || 0) - (a.likes_count || 0));
      case 'newest':
        return [...products].sort((a, b) =>
          new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
        );
      default: return products;
    }
  }, [data?.products, selectedSort]);

  const navigateTo = (q: string) => router.push(`/search?q=${encodeURIComponent(q)}`);

  const applyPriceFilter = () => {
    router.push(`/search?${buildQueryString({
      min_price: priceRange[0].toString(),
      max_price: priceRange[1].toString(),
      page: '1',
    })}`);
  };

  if (initialError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
        <div className="text-center max-w-md bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <X className="w-7 h-7 text-red-500" />
          </div>
          <h3 className="text-lg font-bold mb-2">حدث خطأ في البحث</h3>
          <p className="text-sm text-gray-500 mb-6">{initialError}</p>
          <Button onClick={() => window.location.reload()} className="rounded-xl">
            <RefreshCw className="w-4 h-4 ml-2" />
            حاول مرة أخرى
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">

      {/* شريط الشبكة */}
      {networkMode === 'slow' && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 flex items-center gap-2 text-sm text-amber-800">
          <Wifi className="w-4 h-4" />
          <span>وضع الشبكة الخفيفة مفعّل — نتائج مخففة لتوفير الباقة</span>
        </div>
      )}
      {networkMode === 'offline' && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-2 flex items-center gap-2 text-sm text-red-700">
          <WifiOff className="w-4 h-4" />
          <span>لا يوجد اتصال — تعرض النتائج المحفوظة مسبقاً</span>
        </div>
      )}

      {/* Hero شريط البحث */}
      <div className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-30">
        <div className="container mx-auto px-4 py-3">
          {/* الرابط العلوي */}
          <div className="flex items-center gap-1.5 text-sm text-gray-400 mb-3">
            <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-1">
              الرئيسية
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-gray-700 font-medium truncate max-w-[200px]">
              {currentQuery || 'البحث'}
            </span>
            {data?.total !== undefined && currentQuery && (
              <>
                <ChevronRight className="w-3.5 h-3.5" />
                <span className="text-blue-600 font-semibold">{data.total.toLocaleString()} نتيجة</span>
              </>
            )}
            {isFetching && <RefreshCw className="w-3.5 h-3.5 text-blue-500 animate-spin mr-1" />}
          </div>

          {/* شريط البحث */}
          <SearchBar defaultValue={currentQuery} size="md" />

          {/* التصحيح التلقائي */}
          {data?.correctedQuery && (
            <p className="text-xs text-gray-500 mt-2">
              يعرض نتائج لـ{' '}
              <button
                onClick={() => navigateTo(data.correctedQuery!)}
                className="text-blue-600 font-semibold underline underline-offset-2"
              >
                {data.correctedQuery}
              </button>
            </p>
          )}
        </div>
      </div>

      {/* المحتوى */}
      <div className="container mx-auto px-4 py-5">

        {/* شريط الأدوات العلوي */}
        <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium transition-all',
                showFilters
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-blue-300'
              )}
            >
              <SlidersHorizontal className="w-4 h-4" />
              الفلاتر
            </button>

            {data?.executionTime && (
              <span className="text-xs text-gray-400 hidden sm:flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                {data.executionTime}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* الترتيب */}
            <div className="flex items-center gap-1.5 border border-gray-200 rounded-xl px-3 py-2 bg-white">
              <ArrowUpDown className="w-3.5 h-3.5 text-gray-400" />
              <select
                value={selectedSort}
                onChange={e => setSelectedSort(e.target.value)}
                className="text-sm bg-transparent outline-none cursor-pointer text-gray-700 font-medium"
              >
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            {/* نوع العرض */}
            <div className="flex border border-gray-200 rounded-xl overflow-hidden bg-white">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2 transition-colors',
                  viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-50'
                )}
                aria-label="عرض شبكة"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2 transition-colors',
                  viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-50'
                )}
                aria-label="عرض قائمة"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-5">
          {/* الشريط الجانبي */}
          {showFilters && (
            <aside className="w-60 shrink-0">
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sticky top-24 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-gray-900">الفلاتر</h3>
                  <button
                    onClick={() => {
                      setPriceRange([0, 10000]);
                      router.push(`/search?q=${encodeURIComponent(currentQuery)}`);
                    }}
                    className="text-xs text-blue-600 hover:underline font-medium"
                  >
                    مسح الكل
                  </button>
                </div>

                {/* فلتر السعر */}
                <div>
                  <h4 className="font-semibold text-sm mb-3 text-gray-700">نطاق السعر (ر.س)</h4>
                  <PriceRangeFilter
                    min={0} max={10000}
                    value={priceRange}
                    onChange={setPriceRange}
                  />
                  <Button
                    size="sm"
                    className="w-full mt-3 bg-blue-600 hover:bg-blue-700 rounded-xl"
                    onClick={applyPriceFilter}
                    disabled={isFetching}
                  >
                    تطبيق
                  </Button>
                </div>

                {/* بحثات شائعة */}
                <div>
                  <h4 className="font-semibold text-sm mb-3 flex items-center gap-1.5 text-gray-700">
                    <Sparkles className="w-4 h-4 text-orange-500" />
                    بحثات شائعة
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {POPULAR_SEARCHES.slice(0, 10).map(s => (
                      <button
                        key={s}
                        onClick={() => navigateTo(s)}
                        className="text-xs px-2.5 py-1 bg-gray-50 hover:bg-blue-50 hover:text-blue-700 rounded-full transition-colors border border-gray-200 text-gray-600"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}

          {/* النتائج */}
          <div className="flex-1 min-w-0">
            {isFetching && !displayProducts.length ? (
              <div className={cn(
                viewMode === 'grid'
                  ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'
                  : 'space-y-3'
              )}>
                {Array.from({ length: networkMode === 'slow' ? 6 : 12 }).map((_, i) => (
                  <ProductSkeleton key={i} mode={viewMode} />
                ))}
              </div>
            ) : displayProducts.length > 0 ? (
              <>
                <div className={cn(
                  viewMode === 'grid'
                    ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'
                    : 'space-y-3'
                )}>
                  {displayProducts.map(product => (
                    <ProductCard key={product.id} product={product} mode={viewMode} />
                  ))}
                </div>

                {/* Pagination */}
                {data && data.totalPages > 1 && (
                  <div className="flex items-center justify-center gap-2 mt-8">
                    <button
                      disabled={!data.hasPreviousPage || isFetching}
                      onClick={() => router.push(`/search?${buildQueryString({ page: String(data.page - 1) })}`)}
                      className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition-colors"
                    >
                      السابق
                    </button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(data.totalPages, 5) }, (_, i) => {
                        const pg = i + 1;
                        return (
                          <button
                            key={pg}
                            onClick={() => router.push(`/search?${buildQueryString({ page: String(pg) })}`)}
                            className={cn(
                              'w-9 h-9 rounded-xl text-sm font-medium transition-colors',
                              pg === data.page
                                ? 'bg-blue-600 text-white shadow-sm'
                                : 'border border-gray-200 hover:bg-gray-50 text-gray-700'
                            )}
                          >
                            {pg}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      disabled={!data.hasNextPage || isFetching}
                      onClick={() => router.push(`/search?${buildQueryString({ page: String(data.page + 1) })}`)}
                      className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-medium disabled:opacity-40 hover:bg-gray-50 transition-colors"
                    >
                      التالي
                    </button>
                  </div>
                )}
              </>
            ) : currentQuery ? (
              <NoResults query={currentQuery} onSearch={navigateTo} />
            ) : (
              /* الصفحة الافتراضية بدون بحث */
              <div className="text-center py-20">
                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-5">
                  <Search className="w-10 h-10 text-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">ابحث عن أي منتج</h2>
                <p className="text-gray-500 mb-8 max-w-xs mx-auto">اكتشف آلاف المنتجات بأفضل الأسعار</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {POPULAR_SEARCHES.slice(0, 8).map(s => (
                    <button
                      key={s}
                      onClick={() => navigateTo(s)}
                      className="flex items-center gap-1.5 px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm"
                    >
                      <TrendingUp className="w-3.5 h-3.5 text-orange-400" />
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── اختارنا لك / قد تعجبك ── يظهران دائماً بعد النتائج */}
        {currentQuery && (
          <div className="mt-8 space-y-2">
            {/* تنبيه عدم الوجود */}
            {!isFetching && displayProducts.length === 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-center mb-2">
                <p className="text-gray-700 font-medium">
                  لم نجد نتائج تطابق بحثك &ldquo;<span className="text-blue-600">{currentQuery}</span>&rdquo;
                </p>
                <p className="text-gray-500 text-sm mt-1">إليك ما اخترناه لك من المنصة:</p>
              </div>
            )}

            {/* قسم: اختارنا لك */}
            <RecommendedProductsSection
              categoryIds={resultCategoryIds}
              viewMode={viewMode}
              categoryName="نفس التصنيف"
            />

            {/* فاصل بصري */}
            {!isFetching && (
              <div className="flex items-center gap-3 py-2">
                <div className="flex-1 h-px bg-gray-100" />
                <span className="text-xs text-gray-300 font-medium">اكتشف المزيد</span>
                <div className="flex-1 h-px bg-gray-100" />
              </div>
            )}

            {/* قسم: قد تعجبك */}
            <YouMayLikeSection
              excludeCategoryIds={resultCategoryIds}
              viewMode={viewMode}
            />
          </div>
        )}
      </div>

      {/* فوتر ضمانات */}
      <div className="bg-white border-t border-gray-100 mt-8">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { Icon: Truck,     color: 'text-blue-600',   bg: 'bg-blue-50',   title: 'شحن مجاني',     sub: 'لطلبات فوق 200 ر.س' },
              { Icon: Shield,    color: 'text-emerald-600', bg: 'bg-emerald-50', title: 'ضمان الجودة',   sub: 'إرجاع خلال 30 يوم' },
              { Icon: TrendingUp,color: 'text-purple-600', bg: 'bg-purple-50', title: 'أفضل الأسعار',  sub: 'نضمن أقل سعر' },
              { Icon: Zap,       color: 'text-amber-600',  bg: 'bg-amber-50',  title: 'توصيل سريع',    sub: 'خلال 24 ساعة' },
            ].map(({ Icon, color, bg, title, sub }) => (
              <div key={title} className="flex items-start gap-3">
                <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', bg)}>
                  <Icon className={cn('w-5 h-5', color)} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
