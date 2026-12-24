"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import ProductCard from "@/components/menu/ProductCard";
import { PRODUCTS } from "@/lib/menu-data";

const FEATURED = PRODUCTS.filter((p) => p.category === "burgers").slice(0, 4);

export default function Featured() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-sm font-bold text-ember-soft">امضای STACKD</p>
          <h2 className="section-title mt-2 text-3xl text-cream sm:text-4xl">
            برگرهایی که لایه‌به‌لایه ساخته می‌شوند
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
            هر برگر با دکمهٔ «سفارشی‌سازی» باز می‌شود؛ لایه‌ها را جابه‌جا کن، ماده‌ها را
            کم و زیاد کن و مدل سه‌بعدی را همان لحظه ببین.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link href="/menu" className="btn-ghost !py-2.5 text-sm">
            منوی کامل ←
          </Link>
        </motion.div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURED.map((p, i) => (
          <ProductCard key={p.id} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
