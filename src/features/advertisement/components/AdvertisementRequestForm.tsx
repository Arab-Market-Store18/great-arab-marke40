'use client';

import { useState, useCallback, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import imageCompression from 'browser-image-compression';
import { useRouter, useSearchParams } from 'next/navigation';

import { uploadToCloudinaryWithProgress } from '@/lib/utils/cloudinary';
import { createSupabaseBrowserClient } from '@/lib/utils/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, ImagePlus, Trash2, LogIn, Video, FileImage } from 'lucide-react';
import Link from 'next/link';

const MAX_IMAGES = 5;
const MAX_VIDEO_SIZE_MB = 20;
const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
const ACCEPTED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];

const advertisementRequestSchema = z.object({
  title: z.string().min(5, 'العنوان مطلوب (5 أحرف على الأقل)'),
  description: z.string().min(20, 'الوصف مطلوب (20 حرف على الأقل)'),
  target_link: z.string().url('يجب إدخال رابط صحيح').optional().or(z.literal('')),
  duration_days: z.string().refine(val => ['3', '7', '14', '30'].includes(val), 'اختر مدة صحيحة'),
  images: z.array(z.any()).min(1, 'يجب رفع صورة أو فيديو واحد على الأقل').max(MAX_IMAGES, `الحد الأقصى ${MAX_IMAGES} صور`),
});

type AdvertisementRequestFormValues = z.infer<typeof advertisementRequestSchema>;

interface AdvertisementSpace {
  id: number;
  label: string;
  price: number;
}

interface MediaFile {
  file: File;
  preview: string;
  type: 'image' | 'video';
}

export function AdvertisementRequestForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const spaceId = searchParams.get('space');

  const { user, isLoading: authLoading } = useAuth();
  const supabase = createSupabaseBrowserClient();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedSpace, setSelectedSpace] = useState<AdvertisementSpace | null>(null);
  const [spaces, setSpaces] = useState<AdvertisementSpace[]>([]);
  const [mediaFiles, setMediaFiles] = useState<MediaFile[]>([]);

  const form = useForm<AdvertisementRequestFormValues>({
    resolver: zodResolver(advertisementRequestSchema),
    mode: 'onBlur',
    defaultValues: {
      title: '',
      description: '',
      target_link: '',
      duration_days: '7',
      images: [],
    },
  });

  // Pre-fill from URL params (when shared from product/service card)
  const prefillTitle = searchParams.get('prefill_title') || '';
  const prefillDescription = searchParams.get('prefill_description') || '';
  const prefillTarget = searchParams.get('prefill_target') || '';

  // جلب المساحات الإعلانية فقط
  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        const { data: spacesData, error } = await supabase
          .from('advertisement_spaces')
          .select('id, label, price')
          .eq('is_active', true)
          .order('id');

        if (error) throw error;
        setSpaces(spacesData || []);

        if (spaceId && spacesData) {
          const space = spacesData.find(s => s.id === parseInt(spaceId));
          if (space) setSelectedSpace(space);
        }
      } catch (error) {
        console.error('Error fetching spaces:', error);
        toast.error('فشل تحميل المساحات الإعلانية');
      }
    };

    fetchSpaces();
  }, [spaceId, supabase]);

  // تطبيق البيانات المُملأة مسبقاً من URL
  useEffect(() => {
    if (prefillTitle) form.setValue('title', prefillTitle);
    if (prefillDescription) form.setValue('description', prefillDescription);
    if (prefillTarget) form.setValue('target_link', prefillTarget);
  }, [prefillTitle, prefillDescription, prefillTarget, form]);

  // مزامنة mediaFiles مع حقل images
  useEffect(() => {
    const imageFiles = mediaFiles.filter(m => m.type === 'image').map(m => m.file);
    form.setValue('images', imageFiles, { shouldValidate: true });
  }, [mediaFiles, form]);

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter(file => ACCEPTED_IMAGE_TYPES.includes(file.type));

    if (validFiles.length !== files.length) {
      toast.error('يجب أن تكون الملفات صوراً بصيغة JPG أو PNG أو WebP');
    }

    const currentImages = mediaFiles.filter(m => m.type === 'image').length;
    const remainingSlots = MAX_IMAGES - currentImages;
    const filesToAdd = validFiles.slice(0, remainingSlots);

    if (validFiles.length > remainingSlots) {
      toast.warning(`تم اقتطاع الصور الزائدة. الحد الأقصى ${MAX_IMAGES} صور`);
    }

    const newMedia: MediaFile[] = filesToAdd.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      type: 'image',
    }));

    setMediaFiles(prev => [...prev, ...newMedia]);
  }, [mediaFiles]);

  const handleVideoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPTED_VIDEO_TYPES.includes(file.type)) {
      toast.error('يجب أن يكون الفيديو بصيغة MP4 أو WebM');
      return;
    }

    if (file.size > MAX_VIDEO_SIZE_MB * 1024 * 1024) {
      toast.error(`حجم الفيديو يجب أن لا يتجاوز ${MAX_VIDEO_SIZE_MB} ميجابايت`);
      return;
    }

    // إزالة الفيديو القديم إن وجد
    setMediaFiles(prev => prev.filter(m => m.type !== 'video'));

    setMediaFiles(prev => [
      ...prev,
      {
        file,
        preview: URL.createObjectURL(file),
        type: 'video',
      },
    ]);
  }, []);

  const removeMedia = useCallback((index: number) => {
    setMediaFiles(prev => {
      const removed = prev[index];
      if (removed?.preview) URL.revokeObjectURL(removed.preview);
      return prev.filter((_, i) => i !== index);
    });
  }, []);

  const uploadFile = async (file: File, folder: string): Promise<string> => {
    // رفع الإعلان إلى Cloudinary لتجنب قياس RLS على Supabase Storage
    return uploadToCloudinaryWithProgress(file, { folder });
  };

  const onSubmit = useCallback(async (values: AdvertisementRequestFormValues) => {
    if (!selectedSpace) {
      toast.error('يجب اختيار مساحة إعلانية');
      return;
    }

    if (!user) {
      toast.error('يجب تسجيل الدخول أولاً');
      return;
    }

    if (mediaFiles.length === 0) {
      toast.error('يجب رفع صورة أو فيديو واحد على الأقل');
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading('جاري إنشاء طلبك...');

    try {
      // رفع الوسائط
      toast.loading('جاري رفع الوسائط...', { id: toastId });
      const uploadedMedia: { url: string; type: 'image' | 'video' }[] = [];

      for (const media of mediaFiles) {
        if (media.type === 'image') {
          const compressedImage = await imageCompression(media.file, {
            maxSizeMB: 1,
            maxWidthOrHeight: 2000,
            useWebWorker: true,
          });
          const url = await uploadFile(compressedImage, 'advertisements');
          uploadedMedia.push({ url, type: 'image' });
        } else if (media.type === 'video') {
          const url = await uploadFile(media.file, 'advertisements/videos');
          uploadedMedia.push({ url, type: 'video' });
        }
      }

      const firstImage = uploadedMedia.find(m => m.type === 'image')?.url;
      const firstVideo = uploadedMedia.find(m => m.type === 'video')?.url;
      const primaryImageUrl = firstImage || firstVideo || null;

      // حساب التاريخ والمبلغ
      const startDate = new Date().toISOString().split('T')[0];
      const durationDays = parseInt(values.duration_days);
      const endDate = new Date(Date.now() + durationDays * 86400000).toISOString().split('T')[0];

      // إنشاء طلب الإعلان
      toast.loading('جاري حفظ البيانات...', { id: toastId });
      const totalAmount = selectedSpace.price * durationDays;

      const requestResponse = await fetch('/api/advertisements/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          space_id: selectedSpace.id,
          title: values.title,
          description: values.description,
          image_url: primaryImageUrl,
          target_url: values.target_link || null,
          start_date: startDate,
          end_date: endDate,
          duration_days: durationDays,
          content: uploadedMedia.map(media => ({ image_url: media.url })),
        }),
      });
      const requestResult = await requestResponse.json();
      if (!requestResponse.ok || !requestResult.success) {
        throw new Error(requestResult.message || 'فشل حفظ طلب الإعلان');
      }
      const requestData = requestResult.data;

      toast.success('تم إنشاء طلبك بنجاح!', { id: toastId });

      setTimeout(() => {
        router.push(`/advertise/payment/${requestData.id}`);
      }, 1500);
    } catch (error) {
      console.error('Error submitting advertisement:', error);
      toast.error('فشل إنشاء الطلب', { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  }, [selectedSpace, user, mediaFiles, router]);

  const durationDays = parseInt(form.watch('duration_days') || '7');
  const totalAmount = selectedSpace ? selectedSpace.price * durationDays : 0;

  if (authLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <Card className="max-w-md mx-auto mt-10 text-center">
        <CardHeader>
          <div className="flex justify-center mb-2">
            <LogIn className="h-10 w-10 text-primary" />
          </div>
          <CardTitle>سجّل دخولك للمتابعة</CardTitle>
          <CardDescription>
            يجب تسجيل الدخول لتتمكن من طلب مساحة إعلانية
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Button asChild className="w-full">
            <Link href="/login">تسجيل الدخول</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* النموذج */}
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>طلب إعلان جديد</CardTitle>
            <CardDescription>
              ملأ النموذج بتفاصيل إعلانك والصور والفيديو
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* اختيار المساحة */}
                <FormItem>
                  <FormLabel>المساحة الإعلانية</FormLabel>
                  <Select
                    value={selectedSpace?.id.toString() ?? ''}
                    onValueChange={(val) => {
                      const space = spaces.find(s => s.id === parseInt(val));
                      setSelectedSpace(space || null);
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="اختر مساحة" />
                    </SelectTrigger>
                    <SelectContent>
                      {spaces.map(space => (
                        <SelectItem key={space.id} value={space.id.toString()}>
                          {space.label} — {space.price} ر.س/يوم
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormItem>

                {/* العنوان */}
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>عنوان الإعلان</FormLabel>
                      <FormControl>
                        <Input placeholder="مثال: ورشة الأندلس للألمنيوم" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* الوصف */}
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>وصف الإعلان</FormLabel>
                      <FormControl>
                        <Textarea placeholder="اكتب وصفاً مفصلاً لإعلانك..." className="min-h-32" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* الرابط المستهدف */}
                <FormField
                  control={form.control}
                  name="target_link"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>الرابط المستهدف (اختياري)</FormLabel>
                      <FormControl>
                        <Input placeholder="https://example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* مدة الإعلان */}
                <FormField
                  control={form.control}
                  name="duration_days"
                  render={({ field }) => {
                    const durationLabels: Record<string, string> = {
                      '3': '3 أيام',
                      '7': '7 أيام',
                      '14': '14 يوم',
                      '30': '30 يوم',
                    };
                    return (
                      <FormItem>
                        <FormLabel>مدة الإعلان</FormLabel>
                        <Select
                          value={field.value}
                          defaultValue={field.value}
                          onValueChange={field.onChange}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <span className="text-sm">
                                {durationLabels[field.value] ?? 'اختر المدة'}
                              </span>
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="3">3 أيام</SelectItem>
                            <SelectItem value="7">7 أيام</SelectItem>
                            <SelectItem value="14">14 يوم</SelectItem>
                            <SelectItem value="30">30 يوم</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    );
                  }}
                />

                {/* الصور */}
                <FormItem>
                  <FormLabel>صور الإعلان ({mediaFiles.filter(m => m.type === 'image').length}/{MAX_IMAGES})</FormLabel>
                  <FormControl>
                    <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary transition-colors">
                      <label className="cursor-pointer block">
                        <div className="flex flex-col items-center gap-2">
                          <ImagePlus className="h-8 w-8 text-muted-foreground" />
                          <span className="text-sm font-medium">اضغط لإضافة صور</span>
                          <span className="text-xs text-muted-foreground">JPG, PNG, WebP — حتى {MAX_IMAGES} صور</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </FormControl>
                  <FormMessage>{form.formState.errors.images?.message}</FormMessage>
                </FormItem>

                {/* معاينة الصور والفيديو */}
                {mediaFiles.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {mediaFiles.map((media, index) => (
                      <div key={index} className="relative group rounded-lg overflow-hidden border aspect-square">
                        {media.type === 'video' ? (
                          <video
                            src={media.preview}
                            className="w-full h-full object-cover"
                            muted
                          />
                        ) : (
                          <img
                            src={media.preview}
                            alt="preview"
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute top-1 left-1 bg-black/60 text-white text-[10px] px-1.5 py-0.5 rounded">
                          {media.type === 'video' ? 'فيديو' : 'صورة'}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeMedia(index)}
                          className="absolute top-1 right-1 bg-destructive text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* الفيديو */}
                <FormItem>
                  <FormLabel>فيديو الإعلان (اختياري)</FormLabel>
                  <FormControl>
                    <div className="border-2 border-dashed rounded-lg p-6 text-center hover:border-primary transition-colors">
                      <label className="cursor-pointer block">
                        <div className="flex flex-col items-center gap-2">
                          <Video className="h-8 w-8 text-muted-foreground" />
                          <span className="text-sm font-medium">اضغط لإضافة فيديو</span>
                          <span className="text-xs text-muted-foreground">MP4, WebM — حتى {MAX_VIDEO_SIZE_MB} ميجابايت</span>
                        </div>
                        <input
                          type="file"
                          accept="video/*"
                          onChange={handleVideoUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </FormControl>
                </FormItem>

                <Button type="submit" disabled={isSubmitting} className="w-full">
                  {isSubmitting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                  المتابعة للدفع
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      {/* ملخص الطلب */}
      <div className="md:col-span-1">
        <Card className="sticky top-4">
          <CardHeader>
            <CardTitle className="text-lg">ملخص الطلب</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedSpace ? (
              <>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">المساحة</p>
                  <p className="font-semibold">{selectedSpace.label}</p>
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">المدة</p>
                  <p className="font-semibold">{durationDays} أيام</p>
                </div>
                <div className="border-t pt-4">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">السعر اليومي</p>
                    <p className="font-semibold">{selectedSpace.price} ر.س</p>
                  </div>
                </div>
                <div className="border-t pt-4 bg-primary/5 p-4 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">المبلغ الإجمالي</p>
                  <p className="text-2xl font-bold">{totalAmount} ر.س</p>
                </div>
                <div className="border-t pt-4">
                  <p className="text-sm text-muted-foreground mb-2">الوسائط المرفقة</p>
                  <div className="flex gap-3 text-sm">
                    <span className="flex items-center gap-1">
                      <FileImage className="h-4 w-4" />
                      {mediaFiles.filter(m => m.type === 'image').length} صورة
                    </span>
                    <span className="flex items-center gap-1">
                      <Video className="h-4 w-4" />
                      {mediaFiles.filter(m => m.type === 'video').length} فيديو
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                اختر مساحة إعلانية لعرض التفاصيل
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
