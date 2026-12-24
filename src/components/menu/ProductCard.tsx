"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useSpring } from "framer-motion";
import { faNum, faPrice, ratingFa } from "@/lib/format";
import { useCart } from "@/store/cart";
import type { Product } from "@/types";

export default function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const rx = useSpring(0, { stiffness: 170, damping: 18 });
  const ry = useSpring(0, { stiffness: 170, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 7);
    rx.set(-py * 7);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const handleAdd = () => {
    add({
      key: product.id,
      productId: product.id,
      name: product.name,
      latin: product.latin,
      unitPrice: product.price,
      qty: 1,
      image: product.image,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        className="card group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_60px_-24px_rgba(255,122,26,0.25)]"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute right-3 top-3 rounded-full bg-ember px-3 py-1 text-xs font-bold text-ink shadow-lg">
              {product.badge}
            </span>
          )}
          {product.oldPrice && (
            <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-ember-soft shadow-md">
              {faNum(Math.round((1 - product.price / product.oldPrice) * 100))}٪ تخفیف
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-base font-bold text-ink">{product.name}</h3>
            <span className="font-display shrink-0 text-[10px] tracking-wider text-muted">
              {product.latin}
            </span>
          </div>
          <p className="line-clamp-2 text-xs leading-6 text-muted">{product.desc}</p>
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="chip !py-0.5">⭐ {ratingFa(product.rating)}</span>
            <span className="chip !py-0.5">{faNum(product.kcal)} kcal</span>
          </div>
          <div className="mt-auto flex items-center justify-between gap-2 pt-2">
            <div>
              {product.oldPrice && (
                <span className="block text-[11px] text-muted line-through">
                  {faPrice(product.oldPrice)}
                </span>
              )}
              <span className="text-sm font-black text-ember-soft">
                {faPrice(product.price)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {product.customizable && (
                <Link
                  href={`/customize?prefill=${product.id}`}
                  className="rounded-full border border-line bg-white px-3.5 py-2 text-xs font-bold text-ink transition-colors hover:border-ember/50 hover:bg-ember/10"
                >
                  سفارشی‌سازی
                </Link>
              )}
              <button
                type="button"
                onClick={handleAdd}
                aria-label={`افزودن ${product.name} به سبد`}
                className={`grid h-10 w-10 place-items-center rounded-full text-lg font-bold transition-all ${
                  added
                    ? "scale-110 bg-emerald-600 text-white"
                    : "bg-ember text-white hover:scale-110"
                }`}
              >
                {added ? "✓" : "+"}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
