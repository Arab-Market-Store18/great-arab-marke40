import { redirect } from "next/navigation";

// صفحة إعادة توجيه سريعة - لا تحتاج إلى تأخير تحميل
// تعيد توجيه المستخدم مباشرة إلى صفحة المحرر الرئيسية بدون أي تأخير
export default function NewEditorPage() {
  redirect("/editor");
}
