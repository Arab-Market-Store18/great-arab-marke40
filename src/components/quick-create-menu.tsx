"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useModal } from "@/hooks/use-modal";
import { 
  PlusCircle, FileText, Package, Briefcase 
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface QuickCreateMenuProps {
  isSeller?: boolean;
  isServiceProvider?: boolean;
  isLoggedIn?: boolean;
}

export function QuickCreateMenu({
  isSeller = false,
  isServiceProvider = false,
  isLoggedIn = false,
}: QuickCreateMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { onOpen } = useModal();

  if (!isLoggedIn || (!isSeller && !isServiceProvider)) {
    return null;
  }

  const handleAddProduct = () => {
    setIsOpen(false);
    onOpen("addProduct", {
      onProductAdded: () => {
        // تحديث الصفحة بعد الإضافة
        window.location.reload();
      },
    });
  };

  const handleAddService = () => {
    setIsOpen(false);
    onOpen("addService", {
      onProductAdded: () => {
        window.location.reload();
      },
    });
  };

  const handleNewPage = () => {
    setIsOpen(false);
    // فتح صفحة محرر جديدة بسرعة فائقة بدون تأخير تحميل
    router.push("/editor", { scroll: false });
  };

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          size="sm"
          className="h-8 gap-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs px-2.5"
        >
          <PlusCircle className="h-4 w-4" />
          <span className="hidden sm:inline">إنشاء</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        {isSeller && (
          <DropdownMenuItem onClick={handleAddProduct}>
            <Package className="h-4 w-4 ml-2" />
            <span>منتج جديد</span>
          </DropdownMenuItem>
        )}
        {isServiceProvider && (
          <DropdownMenuItem onClick={handleAddService}>
            <Briefcase className="h-4 w-4 ml-2" />
            <span>خدمة جديدة</span>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onClick={handleNewPage}>
          <FileText className="h-4 w-4 ml-2" />
          <span>صفحة جديدة</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
