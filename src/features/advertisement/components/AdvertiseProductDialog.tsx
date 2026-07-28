'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '@/lib/utils/supabase/client';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Megaphone, MapPin, DollarSign, ChevronLeft } from 'lucide-react';

interface AdvertisementSpace {
  id: number;
  label: string;
  location: string;
  price: number;
  description?: string;
  dimensions?: string;
}

interface AdvertiseProductDialogProps {
  open: boolean;
  onClose: () => void;
  product: {
    id: string;
    name: string;
    description?: string;
    image_url?: string;
    images?: string[];
    price?: number;
    type?: 'product' | 'service';
  };
}

export function AdvertiseProductDialog({ open, onClose, product }: AdvertiseProductDialogProps) {
  const router = useRouter();
  const [spaces, setSpaces] = useState<AdvertisementSpace[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSpace, setSelectedSpace] = useState<number | null>(null);

  useEffect(() => {
    if (!open) return;
    const fetchSpaces = async () => {
      setLoading(true);
      try {
        const supabase = createSupabaseBrowserClient();
        const { data } = await supabase
          .from('advertisement_spaces')
          .select('id, label, location, price, description, dimensions')
          .order('price', { ascending: true });
        setSpaces(data || []);
      } finally {
        setLoading(false);
      }
    };
    fetchSpaces();
  }, [open]);

  const handleSelectSpace = (spaceId: number) => {
    setSelectedSpace(spaceId);
  };

  const handleProceed = () => {
    if (!selectedSpace) return;
    const imageUrl = product.image_url || (Array.isArray(product.images) && product.images[0]) || '';
    const itemUrl = product.type === 'service'
      ? `${window.location.origin}/services/${product.id}`
      : `${window.location.origin}/products/${product.id}`;

    const params = new URLSearchParams({
      space: String(selectedSpace),
      prefill_title: product.name || '',
      prefill_description: product.description?.substring(0, 200) || '',
      prefill_image: imageUrl,
      prefill_target: itemUrl,
    });

    router.push(`/advertise/request?${params.toString()}`);
    onClose();
  };

  const locationLabels: Record<string, string> = {
    homepage: 'الصفحة الرئيسية',
    products: 'صفحة المنتجات',
    services: 'صفحة الخدمات',
    search: 'صفحة البحث',
    sidebar: 'الشريط الجانبي',
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) onClose(); }}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <Megaphone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle>الإعلان عن: {product.name}</DialogTitle>
              <DialogDescription className="text-xs">اختر المساحة الإعلانية المناسبة</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {loading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : spaces.length === 0 ? (
          <p className="text-center text-gray-500 py-8">لا توجد مساحات إعلانية متاحة حالياً.</p>
        ) : (
          <div className="space-y-3 mt-2">
            {spaces.map(space => (
              <button
                key={space.id}
                onClick={() => handleSelectSpace(space.id)}
                className={`w-full text-right p-4 rounded-xl border-2 transition-all ${
                  selectedSpace === space.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:border-primary/40 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900">{space.label}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <MapPin className="h-3.5 w-3.5 text-gray-400" />
                      <span className="text-xs text-gray-500">
                        {locationLabels[space.location] || space.location}
                      </span>
                    </div>
                    {space.description && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-2">{space.description}</p>
                    )}
                    {space.dimensions && (
                      <Badge variant="outline" className="text-xs mt-1.5">{space.dimensions}</Badge>
                    )}
                  </div>
                  <div className="flex-shrink-0 flex flex-col items-end">
                    <div className="flex items-center gap-1 text-primary font-bold">
                      <DollarSign className="h-3.5 w-3.5" />
                      <span>{space.price}</span>
                    </div>
                    <span className="text-xs text-gray-400">ريال/يوم</span>
                  </div>
                </div>
              </button>
            ))}

            <div className="pt-2 flex gap-2">
              <Button variant="outline" onClick={onClose} className="flex-1">إلغاء</Button>
              <Button
                disabled={!selectedSpace}
                onClick={handleProceed}
                className="flex-1"
              >
                متابعة <ChevronLeft className="h-4 w-4 mr-1" />
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
