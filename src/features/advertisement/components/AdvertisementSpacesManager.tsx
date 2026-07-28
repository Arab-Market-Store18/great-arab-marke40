'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

type Space = {
  id: number; label: string; name: string; location: string; description: string;
  price: number; price_per_day: number; currency: string; is_active: boolean;
};

export function AdvertisementSpacesManager() {
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<number | null>(null);

  const load = async () => {
    const response = await fetch('/api/admin/advertisement-spaces');
    const result = await response.json();
    if (!response.ok) toast.error(result.message || 'فشل تحميل المساحات');
    else setSpaces(result.data || []);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const save = async (space: Space) => {
    setSaving(space.id);
    const response = await fetch('/api/admin/advertisement-spaces', {
      method: 'PATCH', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(space),
    });
    const result = await response.json();
    if (!response.ok) toast.error(result.message || 'فشل الحفظ');
    else toast.success('تم حفظ إعدادات المساحة');
    setSaving(null);
  };

  if (loading) return <p className="text-center py-10">جاري تحميل المساحات...</p>;
  return (
    <div className="grid gap-4">
      {spaces.map(space => (
        <Card key={space.id}>
          <CardHeader><CardTitle className="text-lg">{space.label}</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
            <label className="text-sm">الاسم<Input value={space.label} onChange={e => setSpaces(s => s.map(x => x.id === space.id ? {...x, label: e.target.value} : x))} /></label>
            <label className="text-sm">الموقع<Input value={space.location} onChange={e => setSpaces(s => s.map(x => x.id === space.id ? {...x, location: e.target.value} : x))} /></label>
            <label className="text-sm">السعر / اليوم<Input type="number" min="0" value={space.price} onChange={e => setSpaces(s => s.map(x => x.id === space.id ? {...x, price: Number(e.target.value), price_per_day: Number(e.target.value)} : x))} /></label>
            <label className="text-sm flex items-center gap-2 pb-2">نشطة<Switch checked={space.is_active} onCheckedChange={checked => setSpaces(s => s.map(x => x.id === space.id ? {...x, is_active: checked} : x))} /></label>
            <Button onClick={() => save(space)} disabled={saving === space.id}>{saving === space.id ? 'جاري الحفظ...' : 'حفظ'}</Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}