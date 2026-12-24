import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import CartClient from "./CartClient";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "سبد خرید سفارش STACKD",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="pt-16">
      <PageHeader
        eyebrow="سبد خرید"
        title="بررسی نهایی سفارش"
        desc="تعداد را تنظیم کن، برگر دلخواهت را ویرایش کن و وقتی آماده بودی به مرحلهٔ تکمیل سفارش برو."
      />
      <CartClient />
    </div>
  );
}
