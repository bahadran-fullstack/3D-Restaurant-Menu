"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { DEALS, productById } from "@/lib/menu-data";
import { faPrice } from "@/lib/format";

const ACCENTS: Record<string, { border: string; glow: string; text: string }> = {
  ember: {
    border: "border-ember/40",
    glow: "from-ember/12",
    text: "text-ember-soft",
  },
  cream: {
    border: "border-ink/25",
    glow: "from-ink/[0.08]",
    text: "text-ink",
  },
};

export default function Offers() {
  return (
    <section id="offers" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-10 text-center"
      >
        <p className="text-sm font-bold text-ember-soft">پیشنهادهای ویژه</p>
        <h2 className="section-title mt-2 text-3xl text-ink sm:text-4xl">
          معامله‌های این هفته
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-muted">
          کد تخفیف‌ها را در صفحهٔ تکمیل سفارش وارد کن؛ این هفته‌ها فقط تا جمعه
          معتبرند.
        </p>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-3">
        {DEALS.map((deal, i) => {
          const product = productById(deal.productId);
          const accent = ACCENTS[deal.accent] ?? ACCENTS.ember;
          return (
            <motion.article
              key={deal.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className={`card relative overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1.5 ${accent.border}`}
            >
              <div
                aria-hidden
                className={`absolute -left-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br ${accent.glow} to-transparent blur-2xl`}
              />
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-bold text-ink">{deal.title}</h3>
                <span className={`font-display text-3xl font-black ${accent.text}`}>
                  {deal.discount}
                </span>
              </div>
              <p className="mt-3 min-h-16 text-sm leading-7 text-muted">{deal.desc}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="rounded-lg border border-dashed border-line bg-sand/60 px-3 py-1.5 font-display text-xs tracking-widest text-ink">
                  {deal.code}
                </span>
                {product && (
                  <Link
                    href={`/menu?cat=${product.category}`}
                    className="text-xs font-bold text-ember-soft underline-offset-4 transition-colors hover:underline"
                  >
                    {product.name} — {faPrice(product.price)}
                  </Link>
                )}
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
