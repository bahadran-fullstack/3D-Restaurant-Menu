import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import CustomizeClient from "./CustomizeClient";

export const metadata: Metadata = {
  title: "سازندهٔ برگر سه‌بعدی",
  description:
    "برگر خودت را بساز: لایه‌ها را باز کن، مواد را اضافه یا حذف کن و قیمت را لحظه‌به‌لحظه ببین.",
};

export default function CustomizePage() {
  return (
    <div className="pt-16">
      <PageHeader
        eyebrow="سازندهٔ برگر"
        title="برگرت را لایه‌به‌لایه بساز"
        desc="مدل سه‌بعدی واقعی برگر؛ با ماوس یا انگشت بچرخان، زوم کن، لایه‌ها را از هم باز کن و از پنل کنار، هر ماده را اضافه یا حذف کن."
      />
      <div className="pt-5">
        <Suspense
          fallback={
            <div className="grid place-items-center py-24 text-muted">
              در حال آماده‌سازی آشپزخانهٔ سه‌بعدی…
            </div>
          }
        >
          <CustomizeClient />
        </Suspense>
      </div>
    </div>
  );
}
