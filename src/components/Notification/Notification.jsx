import { useEffect, useState } from "react";
import toast, { Toaster, useToasterStore } from "react-hot-toast";
import "./Notification.css";

const MOBILE_QUERY = "(max-width: 767px)";
const HEADER_HEIGHT = 150; // ارتفاع الهيدر بالبكسل
const LIMITS = { mobile: 2, desktop: 4 }; // أقصى عدد رسائل ظاهرة

// دالة تعرف هل الشاشة هاتف أم لا
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const handler = (e) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler); // تنظيف عند الإغلاق
  }, []);

  return isMobile;
}

// دالة تحدد أقصى عدد للرسائل، وتغلق الأقدم تلقائيا
function useToastLimit(limit) {
  const { toasts } = useToasterStore();

  useEffect(() => {
    toasts
      .filter((t) => t.visible)
      .filter((_, i) => i >= limit) // الرسائل الزائدة عن الحد
      .forEach((t) => toast.dismiss(t.id));
  }, [toasts, limit]);
}

export default function Notification() {
  const isMobile = useIsMobile();
  useToastLimit(isMobile ? LIMITS.mobile : LIMITS.desktop);

  return (
    <Toaster
      position={isMobile ? "top-center" : "bottom-right"}
      // على الهاتف: تبدأ الرسائل تحت الهيدر وبهامش من الجانبين
      containerStyle={
        isMobile ? { top: HEADER_HEIGHT, left: 90, right: 10 } : undefined
      }
      toastOptions={{
        className: "my_toast",
        duration: isMobile ? 2500 : 4000, // الرسالة تختفي أسرع على الهاتف
      }}
    />
  );
}