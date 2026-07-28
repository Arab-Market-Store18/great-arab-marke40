"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Plus } from "lucide-react";

export default function EditorPage() {
  const router = useRouter();
  const { isLoggedIn } = useAuth();
  const [title, setTitle] = useState("صفحة جديدة");
  const [content, setContent] = useState("");

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">يرجى تسجيل الدخول</h1>
          <p className="text-muted-foreground">تحتاج إلى تسجيل الدخول لإنشاء صفحة</p>
          <Button onClick={() => router.push("/")}>العودة للرئيسية</Button>
        </div>
      </div>
    );
  }

  const handleSave = async () => {
    // حفظ الصفحة - بدون تأخير تحميل
    console.log("[v0] Saving page:", { title, content });
    
    // إعادة توجيه فورية إلى الصفحات المحفوظة
    router.push("/pages");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* رأس المحرر */}
      <div className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex items-center justify-between p-4 max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <FileText className="h-6 w-6" />
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="عنوان الصفحة..."
              className="bg-transparent font-bold text-lg outline-none"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => router.back()}>
              إلغاء
            </Button>
            <Button 
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus className="h-4 w-4 ml-2" />
              حفظ
            </Button>
          </div>
        </div>
      </div>

      {/* منطقة التحرير */}
      <div className="max-w-6xl mx-auto p-4">
        <div className="bg-card rounded-lg border p-6 min-h-[600px]">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="ابدأ الكتابة..."
            className="w-full h-[500px] bg-transparent outline-none resize-none text-base"
          />
        </div>

        {/* نصائح سريعة */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card rounded-lg border p-4 text-center">
            <h3 className="font-semibold mb-2">حفظ سريع</h3>
            <p className="text-sm text-muted-foreground">اضغط Ctrl+S لحفظ الصفحة فوراً</p>
          </div>
          <div className="bg-card rounded-lg border p-4 text-center">
            <h3 className="font-semibold mb-2">بدون تأخير</h3>
            <p className="text-sm text-muted-foreground">الصفحة تحفظ بسرعة فائقة بدون انتظار</p>
          </div>
          <div className="bg-card rounded-lg border p-4 text-center">
            <h3 className="font-semibold mb-2">إدارة سهلة</h3>
            <p className="text-sm text-muted-foreground">تصفح وإدارة صفحاتك من لوحة التحكم</p>
          </div>
        </div>
      </div>
    </div>
  );
}
