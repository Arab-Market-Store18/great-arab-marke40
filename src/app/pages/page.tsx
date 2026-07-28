"use client";

import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Plus, FileText, Trash2, Edit } from "lucide-react";
import { useRouter } from "next/navigation";

const mockPages = [
  {
    id: 1,
    title: "صفحتي الأولى",
    content: "محتوى الصفحة الأولى...",
    createdAt: new Date(Date.now() - 86400000),
  },
  {
    id: 2,
    title: "معلومات عني",
    content: "معلومات الملف الشخصي...",
    createdAt: new Date(Date.now() - 172800000),
  },
];

export default function PagesPage() {
  const { isLoggedIn } = useAuth();
  const router = useRouter();

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">يرجى تسجيل الدخول</h1>
          <p className="text-muted-foreground">تحتاج إلى تسجيل الدخول لعرض صفحاتك</p>
          <Button onClick={() => router.push("/")}>العودة للرئيسية</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-4">
        {/* رأس الصفحة */}
        <div className="flex items-center justify-between mb-8 mt-4">
          <div>
            <h1 className="text-3xl font-bold">صفحاتي</h1>
            <p className="text-muted-foreground mt-1">إدارة وتنظيم صفحاتك</p>
          </div>
          <Button 
            onClick={() => router.push("/editor")}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            <Plus className="h-4 w-4 ml-2" />
            صفحة جديدة
          </Button>
        </div>

        {/* قائمة الصفحات */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockPages.map((page) => (
            <div
              key={page.id}
              className="bg-card rounded-lg border p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-blue-500" />
                  <h3 className="font-semibold text-lg">{page.title}</h3>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {page.content}
              </p>

              <p className="text-xs text-muted-foreground mb-4">
                تم الإنشاء: {page.createdAt.toLocaleDateString("ar-EG")}
              </p>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => router.push(`/editor/${page.id}`)}
                  className="flex-1"
                >
                  <Edit className="h-4 w-4 ml-1" />
                  تعديل
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    console.log("[v0] Deleting page:", page.id);
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* الحالة عند عدم وجود صفحات */}
        {mockPages.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">لا توجد صفحات حتى الآن</h3>
            <p className="text-muted-foreground mb-4">ابدأ بإنشاء صفحة جديدة</p>
            <Button onClick={() => router.push("/editor")}>
              <Plus className="h-4 w-4 ml-2" />
              إنشاء صفحة
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
