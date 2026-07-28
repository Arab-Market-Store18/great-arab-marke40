import { redirect } from 'next/navigation';

/**
 * صفحة توافقية قديمة. مصدر الإعلانات الحالي هو advertisement_requests،
 * لذلك نوجه المدير إلى لوحة الإعلانات الموحدة بدلاً من قراءة banner_requests.
 */
export default function AdminBannersPage() {
  redirect('/admin/advertisements');
}