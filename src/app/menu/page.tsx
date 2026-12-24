import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import MenuBrowser from "@/components/menu/MenuBrowser";

export const metadata: Metadata = {
  title: "منوی دیجیتال",
  description:
    "منوی کامل STACKD: برگرهای قابل شخصی‌سازی، پیتزا، ساندویچ، نوشیدنی، پیش‌غذا و دسر؛ همه با قیمت شفاف.",
};

export default function MenuPage() {
  return (
    <div className="pt-16">
      <PageHeader
        eyebrow="منوی دیجیتال"
        title="همه‌چیز، با قیمت شفاف"
        desc="برگرها را با دکمهٔ «سفارشی‌سازی» در فضا باز کن و لایه‌به‌لایه بساز؛ بقیه را با یک دکمه به سبد اضافه کن."
      />
      <Suspense
        fallback={
          <div className="grid place-items-center py-24 text-muted">در حال بارگذاری منو…</div>
        }
      >
        <MenuBrowser />
      </Suspense>
    </div>
  );
}
