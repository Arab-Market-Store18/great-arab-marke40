// src/components/NavigationProgress.tsx
// شريط تحميل سلس عند الانتقال بين الصفحات
"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function NavigationProgress() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);
  const isMountedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    isMountedRef.current = true;
    return () => { isMountedRef.current = false; };
  }, []);

  useEffect(() => {
    if (!isMountedRef.current) return;

    // بدء الشريط
    setVisible(true);
    setProgress(20);

    let current = 20;
    const step = () => {
      if (!isMountedRef.current) return;
      if (current < 80) {
        current = Math.min(current + Math.random() * 10 + 5, 80);
        setProgress(current);
        timerRef.current = setTimeout(step, 250);
      }
    };
    timerRef.current = setTimeout(step, 200);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (isMountedRef.current) {
        setProgress(100);
        timerRef.current = setTimeout(() => {
          if (isMountedRef.current) setVisible(false);
        }, 300);
      }
    };
  }, [pathname, searchParams]);

  if (!visible) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9999] pointer-events-none"
      aria-hidden="true"
    >
      <div
        className="h-[3px] bg-primary transition-[width] ease-out"
        style={{
          width: `${progress}%`,
          transitionDuration: progress === 100 ? "200ms" : "350ms",
        }}
      />
    </div>
  );
}
