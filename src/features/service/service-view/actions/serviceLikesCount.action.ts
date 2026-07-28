"use server";

import { createAdminServerClient } from "@/lib/utils/supabase/server";

/**
 * جلب العدد الحقيقي للإعجابات من service_likes بتجاوز RLS (admin client)
 * يعمل بدون مصادقة — للعرض العام على البطاقات
 */
export async function getServiceLikesCount(serviceId: string): Promise<number> {
  const admin = createAdminServerClient();
  if (!admin) return 0;
  const { count, error } = await admin
    .from("service_likes")
    .select("*", { count: "exact", head: true })
    .eq("service_id", serviceId);
  if (error) return 0;
  return count ?? 0;
}

/**
 * مزامنة likes_count في جدول services بالقيمة الحقيقية من service_likes
 * يُستدعى بعد كل إعجاب أو إلغاء إعجاب لضمان دقة البيانات
 * يُعيد العدد الجديد الصحيح
 */
export async function syncServiceLikesCount(serviceId: string): Promise<number> {
  const admin = createAdminServerClient();
  if (!admin) return 0;
  const { count, error } = await admin
    .from("service_likes")
    .select("*", { count: "exact", head: true })
    .eq("service_id", serviceId);
  if (error) return 0;
  const realCount = count ?? 0;
  await admin
    .from("services")
    .update({ likes_count: realCount })
    .eq("id", serviceId);
  return realCount;
}
