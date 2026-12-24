"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import ProductCard from "./ProductCard";
import { CATEGORIES, PRODUCTS } from "@/lib/menu-data";
import type { CategoryId } from "@/types";

function TabButton({
  active,
  onClick,
  label,
  emoji,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  emoji: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all ${
        active
          ? "border-ember bg-ember text-ink font-bold shadow-[0_8px_30px_-8px_rgba(255,122,26,0.6)]"
          : "border-line bg-white/5 text-muted hover:border-ember/50 hover:text-cream"
      }`}
    >
      <span aria-hidden>{emoji}</span>
      {label}
      <span className={`text-[11px] ${active ? "text-ink/70" : "text-muted"}`}>
        {count.toLocaleString("fa-IR")}
      </span>
    </button>
  );
}

export default function MenuBrowser() {
  const params = useSearchParams();
  const initialCat = params.get("cat") as CategoryId | null;
  const [cat, setCat] = useState<CategoryId | null>(
    initialCat && CATEGORIES.some((c) => c.id === initialCat) ? initialCat : null,
  );

  const counts = useMemo(() => {
    const m = new Map<CategoryId, number>();
    for (const p of PRODUCTS) m.set(p.category, (m.get(p.category) ?? 0) + 1);
    return m;
  }, []);

  const list = cat ? PRODUCTS.filter((p) => p.category === cat) : PRODUCTS;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
      <div className="sticky top-16 z-30 -mx-4 border-b border-line bg-ink/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          <TabButton
            active={!cat}
            onClick={() => setCat(null)}
            label="همه"
            emoji="🍽"
            count={PRODUCTS.length}
          />
          {CATEGORIES.map((c) => (
            <TabButton
              key={c.id}
              active={cat === c.id}
              onClick={() => setCat(c.id)}
              label={c.label}
              emoji={c.emoji}
              count={counts.get(c.id) ?? 0}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={cat ?? "all"}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28 }}
        >
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
