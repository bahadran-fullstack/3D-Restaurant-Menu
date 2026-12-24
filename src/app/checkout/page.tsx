import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import CheckoutClient from "./CheckoutClient";

export const metadata: Metadata = {
  title: "تکمیل سفارش",
  description: "تکمیل سفارش آزمایشی STACKD",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="pt-16">
      <PageHeader
        eyebrow="تکمیل سفارش"
        title="و در پایان، آدرس و تلفن"
        desc="روش دریافت و پرداخت را انتخاب کن؛ ثبت سفارش در این نسخه کاملاً آزمایشی است."
      />
      <CheckoutClient />
    </div>
  );
}
