'use client';

import React, {
  useState, useEffect, useRef, useCallback, useTransition,
} from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { Search, X, Mic, Camera, TrendingUp, Clock, Loader2 } from 'lucide-react';
import { POPULAR_SEARCHES, correctTypos } from '@/lib/arabic-search-utils';
import { cn } from '@/lib/utils';

interface Suggestion {
  id: number;
  name: string;
  price: number;
  images: any;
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

interface SearchBarProps {
  defaultValue?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  placeholder?: string;
  autoFocus?: boolean;
}

export default function SearchBar({
  defaultValue = '',
  className,
  size = 'md',
  placeholder = 'ابحث عن منتج، ماركة، فئة...',
  autoFocus = false,
}: SearchBarProps) {
  const router     = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue]           = useState(defaultValue || searchParams.get('q') || '');
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isOpen, setIsOpen]         = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isPending, startTransition] = useTransition();

  const inputRef      = useRef<HTMLInputElement>(null);
  const containerRef  = useRef<HTMLDivElement>(null);
  const debounceRef   = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // تحميل عمليات البحث الأخيرة من localStorage
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('recentSearches') || '[]');
      setRecentSearches(stored.slice(0, 5));
    } catch { /* ignore */ }
  }, []);

  // إغلاق عند النقر خارج المكون
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // جلب الاقتراحات مع Debounce
  const fetchSuggestions = useCallback(async (q: string) => {
    if (q.trim().length < 2) {
      setSuggestions([]);
      return;
    }
    setIsFetching(true);
    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ q }),
      });
      const data = await res.json();
      setSuggestions(data.suggestions || []);
    } catch {
      setSuggestions([]);
    } finally {
      setIsFetching(false);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const q = e.target.value;
    setValue(q);
    clearTimeout(debounceRef.current);
    if (q.trim().length >= 2) {
      debounceRef.current = setTimeout(() => fetchSuggestions(q), 300);
    } else {
      setSuggestions([]);
    }
    setIsOpen(true);
  };

  const saveRecentSearch = (q: string) => {
    try {
      const recent: string[] = JSON.parse(localStorage.getItem('recentSearches') || '[]');
      const updated = [q, ...recent.filter(r => r !== q)].slice(0, 8);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
      setRecentSearches(updated.slice(0, 5));
    } catch { /* ignore */ }
  };

  const doSearch = (q: string) => {
    if (!q.trim()) return;
    const corrected = correctTypos(q.trim());
    saveRecentSearch(corrected);
    setIsOpen(false);
    setValue(corrected);
    startTransition(() => {
      router.push(`/search?q=${encodeURIComponent(corrected)}`);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    doSearch(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setIsOpen(false);
    if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) {
      doSearch(value);
    }
  };

  const clearInput = () => {
    setValue('');
    setSuggestions([]);
    inputRef.current?.focus();
  };

  const showDropdown = isOpen && (value.trim().length < 2 || suggestions.length > 0 || isFetching);
  const showEmpty    = value.trim().length < 2;

  const sizeClasses = {
    sm: 'h-10 text-sm',
    md: 'h-12 text-base',
    lg: 'h-14 text-lg',
  };

  return (
    <div ref={containerRef} className={cn('relative w-full', className)}>
      <form onSubmit={handleSubmit}>
        <div
          className={cn(
            'relative flex items-center bg-white rounded-2xl border-2 transition-all duration-200',
            'shadow-sm hover:shadow-md',
            isOpen
              ? 'border-blue-500 shadow-blue-100 shadow-lg ring-2 ring-blue-100'
              : 'border-gray-200',
            sizeClasses[size]
          )}
        >
          {/* أيقونة البحث / مؤشر التحميل */}
          <div className="flex items-center pr-4 pl-2 text-gray-400">
            {isPending || isFetching ? (
              <Loader2 className="w-5 h-5 text-blue-500 animate-spin" />
            ) : (
              <Search className={cn('text-blue-600', size === 'lg' ? 'w-6 h-6' : 'w-5 h-5')} />
            )}
          </div>

          {/* حقل الإدخال */}
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsOpen(true)}
            placeholder={placeholder}
            autoFocus={autoFocus}
            autoComplete="off"
            dir="rtl"
            className={cn(
              'flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-400',
              'font-medium',
              size === 'lg' ? 'text-lg' : 'text-base'
            )}
          />

          {/* أزرار يمين الشريط */}
          <div className="flex items-center gap-1 pl-3 pr-1">
            {value && (
              <button
                type="button"
                onClick={clearInput}
                className="p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                aria-label="مسح البحث"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              className="p-1.5 rounded-full text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
              aria-label="بحث صوتي"
              title="بحث صوتي (قريباً)"
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              type="button"
              className="p-1.5 rounded-full text-gray-400 hover:text-blue-500 hover:bg-blue-50 transition-colors"
              aria-label="بحث بالصورة"
              title="بحث بالصورة (قريباً)"
            >
              <Camera className="w-4 h-4" />
            </button>
            <button
              type="submit"
              className={cn(
                'mr-1 px-4 py-1.5 bg-blue-600 text-white rounded-xl font-semibold',
                'hover:bg-blue-700 active:scale-95 transition-all text-sm',
                'shadow-sm hover:shadow-blue-200'
              )}
            >
              بحث
            </button>
          </div>
        </div>
      </form>

      {/* القائمة المنسدلة - اقتراحات */}
      {showDropdown && (
        <div
          className={cn(
            'absolute top-full right-0 left-0 mt-2 z-50',
            'bg-white/95 backdrop-blur-md border border-gray-200/80',
            'rounded-2xl shadow-xl overflow-hidden',
            'animate-in fade-in-0 slide-in-from-top-2 duration-150'
          )}
        >
          {/* حالة: جلب الاقتراحات */}
          {isFetching && value.trim().length >= 2 && (
            <div className="flex items-center gap-3 px-4 py-3 text-sm text-gray-500">
              <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
              <span>جاري البحث...</span>
            </div>
          )}

          {/* اقتراحات المنتجات */}
          {suggestions.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 pt-3 pb-1">
                منتجات مقترحة
              </p>
              {suggestions.map(s => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => doSearch(s.name)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 transition-colors text-right"
                >
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <Image
                      src={getImageUrl(s.images)}
                      alt={s.name}
                      fill
                      className="object-contain p-1"
                      sizes="40px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{s.name}</p>
                    <p className="text-xs text-blue-600 font-semibold">
                      {s.price?.toLocaleString('ar-SA')} ر.س
                    </p>
                  </div>
                  <Search className="w-3.5 h-3.5 text-gray-300 shrink-0" />
                </button>
              ))}
            </div>
          )}

          {/* حالة الشريط فارغ: عرض عمليات البحث الأخيرة + الشائعة */}
          {showEmpty && (
            <div className="p-3 space-y-3">
              {recentSearches.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-1.5 px-1">
                    <p className="text-xs font-semibold text-gray-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> عمليات بحث أخيرة
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        localStorage.removeItem('recentSearches');
                        setRecentSearches([]);
                      }}
                      className="text-xs text-gray-400 hover:text-red-500 transition-colors"
                    >
                      مسح الكل
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {recentSearches.map(r => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => doSearch(r)}
                        className="flex items-center gap-1 px-3 py-1 bg-gray-100 hover:bg-blue-50 hover:text-blue-700 rounded-full text-sm text-gray-700 transition-colors"
                      >
                        <Clock className="w-3 h-3 opacity-60" />
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-gray-400 flex items-center gap-1 mb-1.5 px-1">
                  <TrendingUp className="w-3.5 h-3.5 text-orange-500" /> الأكثر بحثاً
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {POPULAR_SEARCHES.slice(0, 10).map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => doSearch(s)}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition-colors border border-blue-100"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
