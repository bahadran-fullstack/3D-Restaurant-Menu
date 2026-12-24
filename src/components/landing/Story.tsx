"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { STORY_STEPS } from "@/lib/menu-data";

export default function Story() {
  return (
    <section id="story" className="border-t border-line bg-coal/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-sm font-bold text-ember-soft">داستان برند</p>
          <h2 className="section-title mt-2 text-3xl text-cream sm:text-4xl">
            از یک ایدهٔ ساده: «مشتری خودش بسازد»
          </h2>
          <p className="mt-4 text-sm leading-8 text-muted">
            STACKD سال ۱۴۰۳ با یک پرسش به‌دنیا آمد: اگر مشتری قبل از سفارش، غذایش را
            ببیند و بسازد چه؟ جوابش شد اولین منوی سه‌بعدی ما؛ تجربه‌ای که امروز
            سفارش‌های ما را از یک «انتخاب» به یک «ساختن» تبدیل کرده است.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {STORY_STEPS.map((step, i) => (
            <motion.article
              key={step.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-70px" }}
              transition={{ duration: 0.55, delay: (i % 2) * 0.12 }}
              className="card group overflow-hidden"
            >
              <div className="relative aspect-[21/9] overflow-hidden">
                <Image
                  src={step.image}
                  alt={step.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                <span className="font-display absolute bottom-3 right-4 text-3xl font-bold text-ember-soft">
                  {step.n}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-cream">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-muted">{step.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.blockquote
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-12 max-w-3xl rounded-3xl border border-ember/30 bg-ember/5 p-6 text-center"
        >
          <p className="text-base leading-8 text-cream">
            «ما غذای خوب پختن را به گریل واگذار نکرده‌ایم؛ اما ساختنِ سلیقه را به
            خودِ مشتری. نتیجه: هر سفارش STACKD، فقط برای یک نفر طراحی شده — برای
            همان کسی که آن را سفارش داده.»
          </p>
          <footer className="mt-3 text-xs text-muted">— تیم بنیان‌گذاران STACKD</footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
