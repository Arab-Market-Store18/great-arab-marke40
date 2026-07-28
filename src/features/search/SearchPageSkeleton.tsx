// المسار: src/features/search/SearchPageSkeleton.tsx
export default function SearchPageSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* شريط البحث العلوي */}
      <div className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-30">
        <div className="container mx-auto px-4 py-3">
          <div className="h-4 w-40 bg-gray-100 rounded-full mb-3 animate-pulse" />
          <div className="h-12 w-full bg-gray-100 rounded-2xl animate-pulse" />
        </div>
      </div>

      <div className="container mx-auto px-4 py-5">
        {/* شريط الأدوات */}
        <div className="flex items-center justify-between mb-4">
          <div className="h-9 w-24 bg-gray-100 rounded-xl animate-pulse" />
          <div className="flex gap-2">
            <div className="h-9 w-32 bg-gray-100 rounded-xl animate-pulse" />
            <div className="h-9 w-20 bg-gray-100 rounded-xl animate-pulse" />
          </div>
        </div>

        {/* شبكة المنتجات */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm animate-pulse">
              <div className="aspect-square bg-gray-100" />
              <div className="p-3 space-y-2">
                <div className="h-3 bg-gray-100 rounded-lg" />
                <div className="h-3 bg-gray-100 rounded-lg w-2/3" />
                <div className="h-4 bg-gray-100 rounded-lg w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
