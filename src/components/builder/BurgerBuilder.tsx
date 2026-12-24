"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import Scene3D from "@/components/three/Scene3D";
import type { Quality, ViewPreset } from "@/components/three/BurgerCanvas";
import {
  BURGER_PRESETS,
  DEFAULT_CONFIG,
  GROUP_LABELS,
  INGREDIENTS,
  STACK_ORDER,
} from "@/lib/menu-data";
import { configKey, faNum, faPrice, kcalOf, priceOf } from "@/lib/format";
import { useCart } from "@/store/cart";
import type { BurgerConfig, IngredientId } from "@/types";

/* ------------------------------------------------------------------ */
/*  Small controls                                                     */
/* ------------------------------------------------------------------ */

function Switch({ on, onChange, disabled }: { on: boolean; onChange: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      disabled={disabled}
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        on ? "bg-ember" : "bg-line"
      } ${disabled ? "opacity-40" : "cursor-pointer"}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-cream shadow transition-all ${
          on ? "right-0.5" : "right-[22px]"
        }`}
      />
    </button>
  );
}

function Stepper({
  qty,
  min,
  max,
  onSet,
}: {
  qty: number;
  min: number;
  max: number;
  onSet: (n: number) => void;
}) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-line bg-ink/60 p-1">
      <button
        type="button"
        aria-label="کاهش"
        onClick={(e) => {
          e.stopPropagation();
          onSet(Math.max(min, qty - 1));
        }}
        className="grid h-7 w-7 place-items-center rounded-full text-cream/80 hover:bg-white/10 disabled:opacity-30"
        disabled={qty <= min}
      >
        −
      </button>
      <span className="min-w-6 text-center text-sm font-bold">{faNum(qty)}</span>
      <button
        type="button"
        aria-label="افزایش"
        onClick={(e) => {
          e.stopPropagation();
          onSet(Math.min(max, qty + 1));
        }}
        className="grid h-7 w-7 place-items-center rounded-full text-cream/80 hover:bg-white/10 disabled:opacity-30"
        disabled={qty >= max}
      >
        +
      </button>
    </div>
  );
}

const VIEW_ORDER: ViewPreset[] = ["default", "top", "side", "close"];
const VIEW_LABEL: Record<ViewPreset, string> = {
  default: "نمای استاندارد",
  top: "نمای بالا",
  side: "نمای کنار",
  close: "نمای نزدیک",
};

/* ------------------------------------------------------------------ */
/*  Builder                                                            */
/* ------------------------------------------------------------------ */

export interface BurgerBuilderProps {
  initialConfig?: BurgerConfig;
  /** cart key of a custom burger being edited */
  editKey?: string;
}

export default function BurgerBuilder({ initialConfig, editKey }: BurgerBuilderProps) {
  const router = useRouter();
  const { add, replace, items } = useCart();
  const [config, setConfig] = useState<BurgerConfig>(initialConfig ?? DEFAULT_CONFIG);
  const [selected, setSelected] = useState<IngredientId | null>(null);
  const [exploded, setExploded] = useState(false);
  const [view, setView] = useState<ViewPreset>("default");
  const [quality, setQuality] = useState<Quality>("high");
  const [toast, setToast] = useState(false);
  const rowRefs = useRef<Partial<Record<IngredientId, HTMLButtonElement | null>>>({});

  const price = useMemo(() => priceOf(config), [config]);
  const kcal = useMemo(() => kcalOf(config), [config]);

  // sync: clicking a 3D layer highlights its row in the panel
  useEffect(() => {
    if (selected) rowRefs.current[selected]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [selected]);

  const setQty = (id: IngredientId, n: number) =>
    setConfig((c) => ({ ...c, [id]: Math.max(0, Math.min(INGREDIENTS[id].maxQty, n)) }));

  const toggle = (id: IngredientId) => setQty(id, (config[id] ?? 0) > 0 ? 0 : 1);

  const handleAdd = () => {
    if (editKey) {
      const existing = items.find((i) => i.key === editKey);
      if (existing) {
        replace(editKey, {
          ...existing,
          unitPrice: price,
          config: { ...config },
          name: "برگر دلخواه (ویرایش‌شده)",
        });
      } else {
        add({
          key: configKey(config),
          name: "برگر دلخواه",
          unitPrice: price,
          qty: 1,
          config: { ...config },
          custom: true,
        });
      }
      router.push("/cart");
      return;
    }
    add({
      key: configKey(config),
      name: "برگر دلخواه",
      unitPrice: price,
      qty: 1,
      image: "/images/burger-classic.webp",
      config: { ...config },
      custom: true,
    });
    setToast(true);
    window.setTimeout(() => setToast(false), 2600);
  };

  return (
    <div className="mx-auto grid max-w-7xl gap-5 px-4 pb-28 sm:px-6 lg:grid-cols-[1fr_400px]">
      {/* ------------------------------ 3D stage ------------------------------ */}
      <div className="relative h-[52vh] min-h-[340px] overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-coal to-card lg:h-[72vh]">
        <Scene3D
          className="h-full w-full"
          poster="/images/burger-classic.webp"
          config={config}
          explode={exploded ? 1 : 0}
          selected={selected}
          onSelect={setSelected}
          view={view}
          quality={quality}
          autoRotate
        />

        {/* toolbar */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setExploded((v) => !v)}
            aria-pressed={exploded}
            className={`glass rounded-2xl border border-line px-3.5 py-2.5 text-xs font-semibold transition-colors ${
              exploded ? "text-ember-soft" : "text-cream/80 hover:text-cream"
            }`}
          >
            <span className="me-1.5">🡕</span>بازکردن لایه‌ها
          </button>
          <button
            type="button"
            onClick={() =>
              setView((v) => VIEW_ORDER[(VIEW_ORDER.indexOf(v) + 1) % VIEW_ORDER.length])
            }
            className="glass rounded-2xl border border-line px-3.5 py-2.5 text-xs font-semibold text-cream/80 transition-colors hover:text-cream"
          >
            <span className="me-1.5">◉</span>
            {VIEW_LABEL[view]}
          </button>
          <button
            type="button"
            onClick={() => setQuality((q) => (q === "high" ? "lite" : "high"))}
            className="glass rounded-2xl border border-line px-3.5 py-2.5 text-xs font-semibold text-cream/80 transition-colors hover:text-cream"
          >
            <span className="me-1.5">✦</span>
            کیفیت {quality === "high" ? "بالا" : "سبک"}
          </button>
        </div>

        {/* hint */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 max-w-[88vw] -translate-x-1/2">
          <span className="chip glass max-w-[88vw] whitespace-normal !text-center !text-cream/70">
            بچرخان با ماوس یا لمس • زوم با اسکرول یا دو انگشت • روی لایه‌ها بزن
          </span>
        </div>
      </div>

      {/* ------------------------------ panel ------------------------------ */}
      <aside className="flex flex-col gap-4">
        {/* presets */}
        <div className="card p-4">
          <p className="mb-3 text-sm font-bold text-cream">شروع سریع</p>
          <div className="flex flex-wrap gap-2">
            {BURGER_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setConfig(p.config)}
                className="group rounded-2xl border border-line bg-white/5 px-3.5 py-2 text-start transition-colors hover:border-ember/60 hover:bg-ember/10"
              >
                <span className="block text-sm font-bold text-cream">{p.label}</span>
                <span className="block text-[11px] text-muted">{p.hint}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => setConfig(DEFAULT_CONFIG)}
              className="rounded-2xl border border-ember/40 bg-ember/10 px-3.5 py-2 text-sm font-bold text-ember-soft transition-colors hover:bg-ember/20"
            >
              ↺ ریست
            </button>
          </div>
        </div>

        {/* ingredient groups */}
        <div className="card divide-y divide-line/70 overflow-hidden">
          {(["base", "protein", "cheese", "fresh", "topping"] as const).map((group) => (
            <div key={group} className="p-4">
              <p className="mb-2 text-xs font-bold tracking-wide text-muted">
                {GROUP_LABELS[group]}
              </p>
              <div className="space-y-2">
                {STACK_ORDER.filter((id) => INGREDIENTS[id].group === group).map((id) => {
                  const info = INGREDIENTS[id];
                  const qty = config[id] ?? 0;
                  const active = qty > 0;
                  return (
                    <button
                      key={id}
                      ref={(el) => {
                        rowRefs.current[id] = el;
                      }}
                      type="button"
                      onClick={() => setSelected(id)}
                      className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-start transition-all ${
                        selected === id
                          ? "border-ember/70 bg-ember/10"
                          : active
                            ? "border-line bg-white/[0.04]"
                            : "border-line/60 bg-transparent opacity-70"
                      }`}
                    >
                      <span
                        className="mt-0.5 h-9 w-1.5 shrink-0 rounded-full"
                        style={{ background: info.accent, opacity: active ? 1 : 0.3 }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline gap-2">
                          <span className="truncate text-sm font-bold text-cream">{info.name}</span>
                          <span className="font-display text-[10px] tracking-wider text-muted">
                            {info.latin}
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-muted">{info.desc}</span>
                      </span>
                      <span className="shrink-0 text-left">
                        <span className="block text-xs text-ember-soft">
                          {faPrice(info.price)}
                        </span>
                        <span className="mt-1.5 flex items-center justify-end gap-2">
                          {info.maxQty > 1 ? (
                            <Stepper qty={qty} min={0} max={info.maxQty} onSet={(n) => setQty(id, n)} />
                          ) : info.removable ? (
                            <Switch on={active} onChange={() => toggle(id)} />
                          ) : (
                            <span className="chip !py-0.5 text-[10px]">پایه</span>
                          )}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* ------------------------------ sticky summary ------------------------------ */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line glass px-4 py-3 lg:hidden">
        <Summary price={price} kcal={kcal} onAdd={handleAdd} />
      </div>
      <div className="hidden lg:block">
        <div className="sticky bottom-6">
          <div className="card glass p-4">
            <Summary price={price} kcal={kcal} onAdd={handleAdd} />
          </div>
        </div>
      </div>

      {/* toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="glass fixed bottom-24 left-1/2 z-50 flex max-w-[92vw] -translate-x-1/2 flex-wrap items-center justify-center gap-3 rounded-2xl border border-ember/50 px-5 py-3"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ember text-ink">✓</span>
            <span className="text-sm font-bold">برگر دلخواهت به سبد اضافه شد</span>
            <button
              type="button"
              onClick={() => router.push("/cart")}
              className="text-sm font-bold text-ember-soft underline-offset-4 hover:underline"
            >
              مشاهده سبد
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Summary({ price, kcal, onAdd }: { price: number; kcal: number; onAdd: () => void }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      <div className="min-w-0 flex-1">
        <p className="text-[11px] text-muted">قیمت لحظه‌ای</p>
        <p className="text-lg font-black text-cream sm:text-xl">{faPrice(price)}</p>
      </div>
      <span className="chip hidden shrink-0 sm:inline-flex">{faNum(kcal)} کیلوکالری</span>
      <button type="button" onClick={onAdd} className="btn-primary shrink-0 !px-5 !py-3 sm:!px-6">
        افزودن به سبد
      </button>
    </div>
  );
}
