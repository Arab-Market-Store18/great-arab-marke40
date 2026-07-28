'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { createSupabaseBrowserClient } from '@/lib/utils/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, CheckCircle, XCircle, AlertCircle, Eye } from 'lucide-react';

interface AdvertisementRequest {
  id: string;
  title: string;
  description?: string;
  status: string;
  admin_approval_status: string;
  admin_notes?: string;
  duration_days?: number;
  start_date?: string;
  end_date?: string;
  created_at: string;
  target_url?: string;
  advertisement_spaces?: {
    id: number;
    name: string;
    location: string;
    price_per_day?: number;
    price?: number;
  };
  advertisement_content?: Array<{
    image_url: string;
    alt_text?: string;
  }>;
}

export function AdminAdvertisementsDashboard() {
  const [advertisements, setAdvertisements] = useState<AdvertisementRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedAd, setSelectedAd] = useState<AdvertisementRequest | null>(null);
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false);
  const [rejectionNotes, setRejectionNotes] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchAdvertisements();
  }, []);

  const fetchAdvertisements = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/advertisements');
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'فشل تحميل الإعلانات');
      setAdvertisements(result.data || []);
    } catch (err) {
      console.error('Error fetching advertisements:', err);
      setError('فشل تحميل الإعلانات');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    if (!selectedAd) return;
    setProcessing(true);

    try {
      // حساب end_date من start_date + duration_days
      const response = await fetch('/api/admin/advertisements', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedAd.id,
          action: 'approve',
          admin_notes: adminNotes || null,
          duration_days: selectedAd.duration_days,
          start_date: selectedAd.start_date,
          end_date: selectedAd.end_date,
          space_id: selectedAd.advertisement_spaces?.id,
          price: selectedAd.advertisement_spaces?.price_per_day ?? selectedAd.advertisement_spaces?.price,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'فشل الموافقة');

      toast.success('تم الموافقة على الإعلان');
      setApprovalDialogOpen(false);
      setAdminNotes('');
      await fetchAdvertisements();
    } catch (err) {
      console.error('Error approving advertisement:', err);
      toast.error('فشل الموافقة على الإعلان');
    } finally {
      setProcessing(false);
    }
  };

  const updateSelectedAd = (changes: Partial<AdvertisementRequest>) => {
    setSelectedAd(current => current ? { ...current, ...changes } : current);
  };

  const handleReject = async () => {
    if (!selectedAd) return;
    if (!rejectionNotes.trim()) {
      toast.error('يجب إدخال سبب الرفض');
      return;
    }

    setProcessing(true);

    try {
      const response = await fetch('/api/admin/advertisements', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: selectedAd.id,
          action: 'reject',
          admin_notes: [adminNotes, `سبب الرفض: ${rejectionNotes}`].filter(Boolean).join('\n'),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error(result.message || 'فشل الرفض');

      toast.success('تم رفض الإعلان');
      setApprovalDialogOpen(false);
      setRejectionNotes('');
      setAdminNotes('');
      await fetchAdvertisements();
    } catch (err) {
      console.error('Error rejecting advertisement:', err);
      toast.error('فشل رفض الإعلان');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  const pending = advertisements.filter(a => a.admin_approval_status === 'pending');
  const approved = advertisements.filter(a => a.admin_approval_status === 'approved');
  const rejected = advertisements.filter(a => a.admin_approval_status === 'rejected');
  const active = advertisements.filter(a => a.status === 'active');

  const AdsList = ({ ads }: { ads: AdvertisementRequest[] }) => (
    ads.length === 0 ? (
      <div className="text-center py-8">
        <p className="text-muted-foreground">لا توجد إعلانات</p>
      </div>
    ) : (
      <div className="space-y-4">
        {ads.map(ad => (
          <Card key={ad.id} className={ad.admin_approval_status === 'pending' ? 'border-yellow-200 bg-yellow-50/50' : ''}>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                {/* الصورة */}
                {ad.advertisement_content?.[0]?.image_url && (
                  <div className="md:col-span-1">
                    <img
                      src={ad.advertisement_content[0].image_url}
                      alt={ad.title}
                      className="w-full h-32 object-cover rounded cursor-pointer hover:opacity-75"
                      onClick={() => {
                        setSelectedAd(ad);
                        setApprovalDialogOpen(true);
                      }}
                    />
                  </div>
                )}

                {/* المعلومات */}
                <div className={ad.advertisement_content?.[0]?.image_url ? 'md:col-span-4' : 'md:col-span-5'}>
                  <div className="space-y-3">
                    <div>
                      <h3 className="font-semibold text-lg">{ad.title}</h3>
                      <p className="text-sm text-muted-foreground">{(ad.description || '').substring(0, 100)}</p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm">
                      <div>
                        <span className="text-muted-foreground text-xs">المساحة</span>
                        <p className="font-semibold text-sm">{ad.advertisement_spaces?.name || '—'}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-xs">الموقع</span>
                        <p className="font-semibold text-sm">{ad.advertisement_spaces?.location || '—'}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-xs">المدة</span>
                        <p className="font-semibold text-sm">{ad.duration_days ? `${ad.duration_days} يوم` : '—'}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground text-xs">الحالة</span>
                        <Badge className="text-xs mt-1">
                          {ad.admin_approval_status === 'pending' && 'قيد المراجعة'}
                          {ad.admin_approval_status === 'approved' && 'موافق'}
                          {ad.admin_approval_status === 'rejected' && 'مرفوض'}
                        </Badge>
                      </div>
                    </div>

                    {ad.admin_notes && ad.admin_approval_status === 'rejected' && (
                      <Alert variant="destructive" className="py-2">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription className="text-sm">
                          {ad.admin_notes}
                        </AlertDescription>
                      </Alert>
                    )}

                    <div className="flex gap-2">
                      <Button
                        onClick={() => {
                          setSelectedAd(ad);
                          setAdminNotes(ad.admin_notes || '');
                          setApprovalDialogOpen(true);
                        }}
                        size="sm"
                        variant={ad.admin_approval_status === 'pending' ? 'default' : 'outline'}
                      >
                        <Eye className="h-3 w-3 mr-1" />
                        عرض التفاصيل
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-2xl font-bold text-yellow-600">{pending.length}</p>
            <p className="text-sm text-muted-foreground">قيد المراجعة</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-2xl font-bold text-green-600">{approved.length}</p>
            <p className="text-sm text-muted-foreground">موافق عليها</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-2xl font-bold text-blue-600">{active.length}</p>
            <p className="text-sm text-muted-foreground">نشطة</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-2xl font-bold text-red-600">{rejected.length}</p>
            <p className="text-sm text-muted-foreground">مرفوضة</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pending">قيد المراجعة ({pending.length})</TabsTrigger>
          <TabsTrigger value="approved">موافق ({approved.length})</TabsTrigger>
          <TabsTrigger value="active">نشطة ({active.length})</TabsTrigger>
          <TabsTrigger value="rejected">مرفوضة ({rejected.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6">
          <AdsList ads={pending} />
        </TabsContent>

        <TabsContent value="approved" className="mt-6">
          <AdsList ads={approved} />
        </TabsContent>

        <TabsContent value="active" className="mt-6">
          <AdsList ads={active} />
        </TabsContent>

        <TabsContent value="rejected" className="mt-6">
          <AdsList ads={rejected} />
        </TabsContent>
      </Tabs>

      {/* Dialog للموافقة/الرفض */}
      <Dialog open={approvalDialogOpen} onOpenChange={setApprovalDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>مراجعة الإعلان</DialogTitle>
            <DialogDescription>{selectedAd?.title}</DialogDescription>
          </DialogHeader>

          {selectedAd && (
            <div className="space-y-4">
              {/* الصورة */}
              {selectedAd.advertisement_content?.[0]?.image_url && (
                <img
                  src={selectedAd.advertisement_content[0].image_url}
                  alt={selectedAd.title}
                  className="w-full max-h-64 object-cover rounded"
                />
              )}

              {/* التفاصيل */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">المساحة</p>
                  <p className="font-semibold">{selectedAd.advertisement_spaces?.name || '—'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">المدة</p>
                  <p className="font-semibold">{selectedAd.duration_days ? `${selectedAd.duration_days} أيام` : '—'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">الموقع</p>
                  <p className="font-semibold">{selectedAd.advertisement_spaces?.location || '—'}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">تاريخ الطلب</p>
                  <p className="font-semibold text-xs">{new Date(selectedAd.created_at).toLocaleDateString('ar-SA')}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-lg border bg-muted/30 p-3">
                <label className="text-sm font-semibold">
                  السعر اليومي
                  <Input
                    type="number"
                    min="0"
                    value={selectedAd.advertisement_spaces?.price_per_day ?? selectedAd.advertisement_spaces?.price ?? 0}
                    onChange={(e) => {
                      const value = Number(e.target.value);
                      updateSelectedAd({
                        advertisement_spaces: selectedAd.advertisement_spaces
                          ? { ...selectedAd.advertisement_spaces, price: value, price_per_day: value }
                          : selectedAd.advertisement_spaces,
                      });
                    }}
                    className="mt-1"
                  />
                </label>
                <label className="text-sm font-semibold">
                  عدد الأيام
                  <Input
                    type="number"
                    min="1"
                    value={selectedAd.duration_days || 1}
                    onChange={(e) => updateSelectedAd({ duration_days: Number(e.target.value) })}
                    className="mt-1"
                  />
                </label>
                <label className="text-sm font-semibold">
                  تاريخ البداية
                  <Input
                    type="date"
                    value={selectedAd.start_date || ''}
                    onChange={(e) => updateSelectedAd({ start_date: e.target.value })}
                    className="mt-1"
                  />
                </label>
                <label className="text-sm font-semibold">
                  تاريخ النهاية
                  <Input
                    type="date"
                    value={selectedAd.end_date || ''}
                    onChange={(e) => updateSelectedAd({ end_date: e.target.value })}
                    className="mt-1"
                  />
                </label>
              </div>

              <div>
                <p className="text-muted-foreground text-sm mb-2">الوصف</p>
                <p className="text-sm">{selectedAd.description}</p>
              </div>

              {selectedAd.target_url && (
                <div>
                  <p className="text-muted-foreground text-sm mb-2">الرابط المستهدف</p>
                  <a href={selectedAd.target_url} target="_blank" rel="noopener noreferrer" className="text-primary text-sm underline break-all">
                    {selectedAd.target_url}
                  </a>
                </div>
              )}

              {/* ملاحظات الإدارة */}
              <div>
                <label className="text-sm font-semibold mb-2 block">ملاحظات الإدارة</label>
                <Textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="أضف ملاحظات داخلية..."
                  className="min-h-20"
                />
              </div>

              {/* سبب الرفض */}
              {selectedAd.admin_approval_status !== 'approved' && (
                <div>
                  <label className="text-sm font-semibold mb-2 block">سبب الرفض (إذا كنت ترفضه)</label>
                  <Textarea
                    value={rejectionNotes}
                    onChange={(e) => setRejectionNotes(e.target.value)}
                    placeholder="اشرح سبب الرفض..."
                    className="min-h-20"
                  />
                </div>
              )}
            </div>
          )}

          <DialogFooter className="flex gap-2">
            {selectedAd?.admin_approval_status !== 'approved' && (
              <Button
                variant="destructive"
                onClick={handleReject}
                disabled={processing}
              >
                {processing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                رفض
              </Button>
            )}
            {selectedAd?.admin_approval_status !== 'approved' && (
              <Button
                variant="default"
                onClick={handleApprove}
                disabled={processing}
              >
                {processing && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                موافقة
              </Button>
            )}
            <Button variant="outline" onClick={() => setApprovalDialogOpen(false)}>
              إغلاق
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
