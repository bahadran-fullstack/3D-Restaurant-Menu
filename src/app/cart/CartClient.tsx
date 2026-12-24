"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/store/cart";
import { configSummary, faNum, faPrice } from "@/lib/format";
import { DELIVERY_FEE, FREE_DELIVERY_THRESHOLD } from "@/lib/menu-data";

function BurgerThumb() {
  return (
    <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-line bg-ink/60 text-3xl">
      🍔
    </div>
  );
}

export default function CartClient() {
  const { items, subtotal, count, hydrated, setQty, remove, clear } = useCart();

  if (!hydrated) {
    return (
      <div className="py-24 text-center text-muted">در حال بازیابی سبد خرید…</div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <p className="text-6xl">🛒</p>
        <h2 className="section-title mt-6 text-2xl text-cream">سبد خرید خالی است</h2>
        <p className="mt-3 text-sm leading-7 text-muted">
          هنوز چیزی انتخاب نکرده‌ای؛ یک برگر کلاسیک اضافه کن یا برو سراغ سازندهٔ
          سه‌بعدی و برگر دلخواهت را بساز.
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

  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const progress = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_360px]">
      {/* items */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-cream">
            اقلام سفارش ({faNum(count)})
          </h2>
          <button
            type="button"
            onClick={clear}
            className="text-xs text-muted transition-colors hover:text-red-400"
          >
            پاک‌کردن سبد
          </button>
        </div>

        <AnimatePresence initial={false}>
          {items.map((item) => (
            <motion.article
              key={item.key}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -30, height: 0, marginTop: 0 }}
              transition={{ duration: 0.28 }}
              className="card flex gap-4 p-4"
            >
              {item.image ? (
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-line">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <BurgerThumb />
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-cream">
                      {item.name}
                    </h3>
                    {item.config && (
                      <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-muted">
                        {configSummary(item.config)}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 text-sm font-black text-ember-soft">
                    {faPrice(item.unitPrice * item.qty)}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 rounded-full border border-line bg-ink/60 p-1">
                    <button
                      type="button"
                      aria-label="کاهش تعداد"
                      onClick={() =>
                        item.qty <= 1
                          ? remove(item.key)
                          : setQty(item.key, item.qty - 1)
                      }
                      className="grid h-7 w-7 place-items-center rounded-full text-cream/80 hover:bg-white/10"
                    >
                      −
                    </button>
                    <span className="min-w-7 text-center text-sm font-bold">
                      {faNum(item.qty)}
                    </span>
                    <button
                      type="button"
                      aria-label="افزایش تعداد"
                      onClick={() => setQty(item.key, item.qty + 1)}
                      className="grid h-7 w-7 place-items-center rounded-full text-cream/80 hover:bg-white/10"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-[11px] text-muted">
                    هر واحد: {faPrice(item.unitPrice)}
                  </span>
                  {item.custom && (
                    <Link
                      href={`/customize?edit=${encodeURIComponent(item.key)}`}
                      className="text-[11px] font-bold text-ember-soft underline-offset-4 hover:underline"
                    >
                      ✎ ویرایش در سازنده
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(item.key)}
                    className="ms-auto text-[11px] text-muted transition-colors hover:text-red-400"
                  >
                    حذف
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {/* summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-5">
          <h2 className="text-lg font-bold text-cream">خلاصهٔ سفارش</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between text-muted">
              <dt>جمع اقلام ({faNum(count)})</dt>
              <dd className="text-cream">{faPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>هزینهٔ پیک</dt>
              <dd className="text-cream">
                {freeDelivery ? (
                  <span className="font-bold text-emerald-400">رایگان 🎉</span>
                ) : (
                  faPrice(DELIVERY_FEE)
                )}
              </dd>
            </div>
            <div className="border-t border-line pt-3">
              <div className="flex justify-between">
                <dt className="font-bold text-cream">مبلغ قابل پرداخت</dt>
                <dd className="text-lg font-black text-ember-soft">
                  {faPrice(subtotal + (freeDelivery ? 0 : DELIVERY_FEE))}
                </dd>
              </div>
            </div>
          </dl>

          {!freeDelivery && (
            <div className="mt-4">
              <div className="h-2 overflow-hidden rounded-full bg-line">
                <div
                  className="h-full rounded-full bg-gradient-to-l from-ember to-ember-soft transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] leading-5 text-muted">
                {faPrice(FREE_DELIVERY_THRESHOLD - subtotal)} دیگر تا ارسال رایگان پیک
              </p>
            </div>
          )}

          <Link href="/checkout" className="btn-primary mt-5 w-full">
            ادامه و تکمیل سفارش
          </Link>
          <Link
            href="/menu"
            className="mt-3 block text-center text-xs text-muted transition-colors hover:text-cream"
          >
            ← افزودن آیتم دیگر
          </Link>
        </div>
      </aside>
    </div>
  );
}
