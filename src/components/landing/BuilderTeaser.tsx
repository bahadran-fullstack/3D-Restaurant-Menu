"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Scene3D from "@/components/three/Scene3D";
import { DEFAULT_CONFIG } from "@/lib/menu-data";

const BULLETS = [
  { icon: "🥬", title: "۱۰ مادهٔ انتخابی", desc: "از پنیر سوئیسی تا پیاز سوخاری؛ هرکدام با قیمت مشخص" },
  { icon: "⚡", title: "قیمت لحظه‌ای", desc: "با هر تغییر، قیمت و کالری همان لحظه به‌روز می‌شود" },
  { icon: "🎆", title: "بازکردن لایه‌ها", desc: "با یک دکمه، برگر از هم باز می‌شود تا هر لایه را ببینی" },
  { icon: "🔁", title: "بازگشت به حالت اول", desc: "پشیمان شدی؟ یک دکمه، همه‌چیز مثل قبل" },
];

export default function BuilderTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      <div className="relative overflow-hidden rounded-[2.2rem] border border-ember/25 bg-gradient-to-b from-card to-coal p-6 sm:p-10">
        <div
          aria-hidden
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-ember/15 blur-[80px]"
        />
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-bold text-ember-soft">بخش شخصی‌سازی</p>
            <h2 className="section-title mt-2 text-3xl text-cream sm:text-4xl">
              برگر تو،
              <span className="gradient-text"> قانونِ تو</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-8 text-muted">
              نمونهٔ واقعیِ سازندهٔ برگر STACKD همین‌جاست؛ همین مدل سه‌بعدی را
              بچرخان و در صفحهٔ سازنده، لایه‌ها را باز کن و مواد را تغییر بده.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {BULLETS.map((b, i) => (
                <motion.li
                  key={b.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="rounded-2xl border border-line bg-white/[0.03] p-4"
                >
                  <span className="text-lg">{b.icon}</span>
                  <p className="mt-1.5 text-sm font-bold text-cream">{b.title}</p>
                  <p className="mt-1 text-xs leading-6 text-muted">{b.desc}</p>
                </motion.li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/customize" className="btn-primary">
                شروع ساخت برگر
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative h-[46vh] min-h-[320px] overflow-hidden rounded-3xl border border-line bg-ink/40"
          >
            <Scene3D
              className="h-full w-full"
              poster="/images/burger-double.webp"
              config={{ ...DEFAULT_CONFIG, patty: 2, cheeseAmerican: 2 }}
              autoRotate
              showBoard={false}
            />
            <span className="chip glass absolute bottom-3 right-3 !text-cream/80">
              مدل واقعی — قابل چرخش
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
