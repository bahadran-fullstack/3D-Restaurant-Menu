"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Scene3D from "@/components/three/Scene3D";
import { DEFAULT_CONFIG, HERO_STATS } from "@/lib/menu-data";

const FLOAT_CHIPS = [
  { text: "پنیر سوئیسی +۳۵", className: "right-4 top-8", delay: "0s" },
  { text: "آووکادو تازه +۴۵", className: "left-2 top-1/3", delay: "1.4s" },
  { text: "گریل زغالی", className: "right-8 bottom-10", delay: "2.2s" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const scrollRef = useRef(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollRef.current = v;
  });
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={sectionRef}
      className="glow-bg relative flex min-h-[100svh] items-center overflow-hidden pt-20 lg:pt-24"
    >
      {/* decorative grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#f6efe4 1px, transparent 1px), linear-gradient(90deg, #f6efe4 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        {/* ---------------- text ---------------- */}
        <motion.div style={{ opacity: textOpacity, y: textY }} className="text-center lg:text-start">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="chip !border-ember/40 !bg-ember/10 !text-ember-soft"
          >
            ● منوی دیجیتال سه‌بعدی STACKD
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="section-title mt-5 text-[clamp(2.4rem,6.5vw,4.6rem)] text-cream"
          >
            برگرت را
            <span className="gradient-text"> لایه‌به‌لایه </span>
            بساز
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16 }}
            className="mx-auto mt-5 max-w-xl text-base leading-8 text-muted lg:mx-0"
          >
            برگر سه‌بعدی را بچرخان، لایه‌هایش را باز کن، هر ماده را اضافه یا حذف کن و
            قیمت را همان لحظه ببین. دقیقاً همان چیزی را سفارش بده که در ذهن داری؛
            از نان بریوش تا سس مخفیِ خانه.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <Link href="/customize" className="btn-primary text-base">
              🍔 ساخت برگر دلخواه
            </Link>
            <Link href="/menu" className="btn-ghost text-base">
              مشاهده منو
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex items-center justify-center gap-8 lg:justify-start"
          >
            {HERO_STATS.map((s, i) => (
              <div key={s.label} className={`text-center lg:text-start ${i > 0 ? "border-s border-line ps-8" : ""}`}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-bold text-ember-soft">{s.value}</dd>
                <dd className="mt-1 text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* ---------------- 3D burger ---------------- */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative h-[48vh] min-h-[320px] lg:h-[80vh]"
        >
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[60%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember/15 blur-[90px]"
          />
          <Scene3D
            className="h-full w-full"
            poster="/images/og-hero.webp"
            config={DEFAULT_CONFIG}
            autoRotate
            scrollRef={scrollRef}
          />
          {/* floating ingredient chips */}
          {FLOAT_CHIPS.map((c) => (
            <span
              key={c.text}
              aria-hidden
              style={{ animationDelay: c.delay }}
              className={`chip glass absolute ${c.className} hidden animate-float !border-ember/30 !text-cream/80 md:inline-flex`}
            >
              {c.text}
            </span>
          ))}
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-line p-1.5">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="block h-2 w-1 rounded-full bg-ember"
          />
        </div>
      </motion.div>
    </section>
  );
}
