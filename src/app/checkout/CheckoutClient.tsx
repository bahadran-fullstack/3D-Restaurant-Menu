"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/store/cart";
import { configSummary, faNum, faPrice } from "@/lib/format";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/menu-data";
import type { OrderInfo, OrderMethod, OrderPayment } from "@/types";

const toEnDigits = (s: string) =>
  s.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)));

function makeCode() {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let c = "";
  for (let i = 0; i < 6; i++)
    c += chars[Math.floor(Math.random() * chars.length)];
  return `STK-${c}`;
}

const METHOD_LABEL: Record<OrderMethod, string> = {
  courier: "پیک STACKD",
  pickup: "تحویل حضوری",
};
const PAYMENT_LABEL: Record<OrderPayment, string> = {
  onsite: "پرداخت در محل",
  online: "پرداخت آنلاین (آزمایشی)",
};

export default function CheckoutClient() {
  const { items, subtotal, count, hydrated, clear } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [method, setMethod] = useState<OrderMethod>("courier");
  const [payment, setPayment] = useState<OrderPayment>("onsite");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [order, setOrder] = useState<OrderInfo | null>(null);

  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const fee = method === "courier" && !freeDelivery ? DELIVERY_FEE : 0;
  const total = subtotal + fee;

  const submit = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 3) e.name = "نام و نام خانوادگی را کامل بنویس.";
    const p = toEnDigits(phone.trim());
    if (!/^09\d{9}$/.test(p))
      e.phone = "شماره موبایل معتبر وارد کن (مثل ۰۹۱۲۳۴۵۶۷۸۹).";
    if (method === "courier" && address.trim().length < 10)
      e.address = "برای ارسال با پیک، آدرس کامل لازم است.";
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    const info: OrderInfo = {
      code: makeCode(),
      name: name.trim(),
      phone: p,
      address: method === "courier" ? address.trim() : undefined,
      method,
      payment,
      note: note.trim() || undefined,
      items: items.map((i) => ({ ...i })),
      subtotal,
      deliveryFee: fee,
      total,
      createdAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem("stackd-last-order", JSON.stringify(info));
    } catch {
      /* private mode */
    }
    clear();
    setOrder(info);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* ----------------------------- success view ----------------------------- */
  if (order) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="card overflow-hidden text-center"
        >
          <div className="border-b border-line bg-ember/10 py-10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 14 }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-500 text-3xl text-ink"
            >
              ✓
            </motion.div>
            <h2 className="section-title mt-4 text-2xl text-cream">
              سفارش آزمایشی تو ثبت شد!
            </h2>
            <p className="font-display mt-2 text-lg font-bold tracking-widest text-ember-soft">
              {order.code}
            </p>
          </div>

          <div className="space-y-4 p-6 text-start">
            <div className="grid gap-3 text-sm sm:grid-cols-2">
              <p className="text-muted">
                نام: <span className="text-cream">{order.name}</span>
              </p>
              <p className="text-muted">
                تلفن: <span className="text-cream">{order.phone}</span>
              </p>
              <p className="text-muted">
                روش دریافت: <span className="text-cream">{METHOD_LABEL[order.method]}</span>
              </p>
              <p className="text-muted">
                پرداخت: <span className="text-cream">{PAYMENT_LABEL[order.payment]}</span>
              </p>
            </div>
            {order.address && (
              <p className="text-muted">
                آدرس: <span className="text-cream">{order.address}</span>
              </p>
            )}

            <div className="rounded-2xl border border-line bg-ink/40 p-4">
              <ul className="space-y-2 text-sm">
                {order.items.map((i) => (
                  <li key={i.key} className="flex items-center justify-between gap-3">
                    <span className="text-cream">
                      {faNum(i.qty)}× {i.name}
                    </span>
                    <span className="text-muted">{faPrice(i.unitPrice * i.qty)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 space-y-1.5 border-t border-line pt-3 text-sm">
                <div className="flex justify-between text-muted">
                  <span>جمع اقلام</span>
                  <span>{faPrice(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>هزینهٔ پیک</span>
                  <span>
                    {order.deliveryFee === 0 ? "رایگان" : faPrice(order.deliveryFee)}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-cream">
                  <span>مبلغ کل</span>
                  <span className="text-ember-soft">{faPrice(order.total)}</span>
                </div>
              </div>
            </div>

            <p className="rounded-2xl border border-ember/30 bg-ember/5 p-3 text-center text-xs leading-6 text-muted">
              این یک ثبت آزمایشی است و هیچ پرداخت واقعی انجام نمی‌شود؛ آشپزخانهٔ
              STACKD همین حالا انیمیشن پخت را اجرا کرده است 🔥
            </p>

            <div className="flex justify-center gap-3 pt-2">
              <Link href="/menu" className="btn-primary">
                سفارش جدید
              </Link>
              <Link href="/" className="btn-ghost">
                صفحهٔ اصلی
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  /* ----------------------------- guards ----------------------------- */
  if (!hydrated) {
    return <div className="py-24 text-center text-muted">در حال بارگذاری…</div>;
  }
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-6xl">🧾</p>
        <h2 className="section-title mt-6 text-2xl text-cream">
          چیزی برای تسویه نیست
        </h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          اول از منو یا سازندهٔ برگر، سفارش‌هایت را به سبد اضافه کن.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/menu" className="btn-primary">
            مشاهده منو
          </Link>
          <Link href="/customize" className="btn-ghost">
            ساخت برگر دلخواه
          </Link>
        </div>
      </div>
    );
  }

  /* ----------------------------- form ----------------------------- */
  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-5">
        {/* contact */}
        <section className="card p-5">
          <h2 className="mb-4 text-lg font-bold text-cream">۱. اطلاعات مشتری</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs text-muted">نام و نام خانوادگی *</span>
              <input
                value={name}
                onChange={(ev) => setName(ev.target.value)}
                placeholder="مثلاً سارا محمدی"
                className="w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-cream outline-none transition-colors placeholder:text-muted/60 focus:border-ember"
              />
              {errors.name && <span className="mt-1 block text-[11px] text-red-400">{errors.name}</span>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs text-muted">شمارهٔ موبایل *</span>
              <input
                value={phone}
                onChange={(ev) => setPhone(ev.target.value)}
                inputMode="tel"
                dir="ltr"
                placeholder="09123456789"
                className="w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-cream outline-none transition-colors placeholder:text-muted/60 focus:border-ember"
              />
              {errors.phone && <span className="mt-1 block text-[11px] text-red-400">{errors.phone}</span>}
            </label>
          </div>
        </section>

        {/* method */}
        <section className="card p-5">
          <h2 className="mb-4 text-lg font-bold text-cream">۲. روش دریافت سفارش</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                { id: "courier" as OrderMethod, icon: "🛵", title: "پیک STACKD", desc: "تحویل حدوداً ۳۰ دقیقه‌ای" },
                { id: "pickup" as OrderMethod, icon: "🏠", title: "تحویل حضوری", desc: "دریافت در رستوران، خیابان ولیعصر" },
              ]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMethod(m.id)}
                aria-pressed={method === m.id}
                className={`rounded-2xl border p-4 text-start transition-all ${
                  method === m.id
                    ? "border-ember bg-ember/10"
                    : "border-line bg-white/[0.03] hover:border-ember/50"
                }`}
              >
                <span className="text-xl">{m.icon}</span>
                <p className="mt-1 text-sm font-bold text-cream">{m.title}</p>
                <p className="mt-0.5 text-xs text-muted">{m.desc}</p>
              </button>
            ))}
          </div>

          {method === "courier" && (
            <label className="mt-4 block">
              <span className="mb-1.5 block text-xs text-muted">آدرس کامل *</span>
              <textarea
                value={address}
                onChange={(ev) => setAddress(ev.target.value)}
                rows={3}
                placeholder="مثلاً تهران، سعادت‌آباد، بلوار دریا، کوچهٔ بهار، پلاک ۱۲، واحد ۳"
                className="w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm leading-7 text-cream outline-none transition-colors placeholder:text-muted/60 focus:border-ember"
              />
              {errors.address && <span className="mt-1 block text-[11px] text-red-400">{errors.address}</span>}
            </label>
          )}
        </section>

        {/* payment + note */}
        <section className="card p-5">
          <h2 className="mb-4 text-lg font-bold text-cream">۳. پرداخت و توضیحات</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                { id: "onsite" as OrderPayment, icon: "💵", title: "پرداخت در محل", desc: "نقدی یا کارتخوان همراه پیک" },
                { id: "online" as OrderPayment, icon: "💳", title: "پرداخت آنلاین", desc: "درگاه آزمایشی — بدون تراکنش واقعی" },
              ]
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPayment(p.id)}
                aria-pressed={payment === p.id}
                className={`rounded-2xl border p-4 text-start transition-all ${
                  payment === p.id
                    ? "border-ember bg-ember/10"
                    : "border-line bg-white/[0.03] hover:border-ember/50"
                }`}
              >
                <span className="text-xl">{p.icon}</span>
                <p className="mt-1 text-sm font-bold text-cream">{p.title}</p>
                <p className="mt-0.5 text-xs text-muted">{p.desc}</p>
              </button>
            ))}
          </div>
          <label className="mt-4 block">
            <span className="mb-1.5 block text-xs text-muted">توضیحات سفارش (اختیاری)</span>
            <textarea
              value={note}
              onChange={(ev) => setNote(ev.target.value)}
              rows={2}
              placeholder="مثلاً: سس کنار غذا، زنگ واحد ۳ نزنید"
              className="w-full rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm leading-7 text-cream outline-none transition-colors placeholder:text-muted/60 focus:border-ember"
            />
          </label>
        </section>
      </div>

      {/* summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-5">
          <h2 className="text-lg font-bold text-cream">خلاصهٔ سفارش</h2>
          <ul className="mt-4 max-h-44 space-y-2.5 overflow-auto pe-1 text-sm">
            {items.map((i) => (
              <li key={i.key} className="flex items-start justify-between gap-3">
                <span className="min-w-0 text-cream">
                  {faNum(i.qty)}× {i.name}
                  {i.config && (
                    <span className="mt-0.5 block truncate text-[10px] text-muted">
                      {configSummary(i.config)}
                    </span>
                  )}
                </span>
                <span className="shrink-0 text-muted">{faPrice(i.unitPrice * i.qty)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2.5 border-t border-line pt-4 text-sm">
            <div className="flex justify-between text-muted">
              <dt>جمع اقلام</dt>
              <dd className="text-cream">{faPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>هزینهٔ پیک</dt>
              <dd className="text-cream">{fee === 0 ? "رایگان" : faPrice(fee)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 font-bold text-cream">
              <dt>مبلغ نهایی</dt>
              <dd className="text-lg font-black text-ember-soft">{faPrice(total)}</dd>
            </div>
          </dl>
          <button type="button" onClick={submit} className="btn-primary mt-5 w-full">
            ثبت سفارش آزمایشی
          </button>
          <p className="mt-3 text-center text-[11px] leading-5 text-muted">
            با ثبت سفارش، هیچ پرداخت واقعی انجام نمی‌شود؛ این یک نسخهٔ نمایشی است.
          </p>
        </div>
      </aside>
    </div>
  );
}
