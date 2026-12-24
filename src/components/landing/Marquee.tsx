const ITEMS = [
  "سفارش آنلاین",
  "لایه‌به‌لایه بساز",
  "تازه، هر روز صبح",
  "تحویل ۳۰ دقیقه‌ای",
  "گریل زغالی واقعی",
  "منوی سه‌بعدی",
];

export default function Marquee() {
  return (
    <div dir="ltr" className="overflow-hidden border-y border-line bg-coal py-4">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((half) => (
          <div key={half} className="flex shrink-0 items-center" aria-hidden={half === 1}>
            {ITEMS.map((t) => (
              <span
                key={`${half}-${t}`}
                dir="rtl"
                className="flex items-center gap-3 whitespace-nowrap px-6 text-sm font-bold tracking-wide text-muted"
              >
                <span className="text-ember">✦</span>
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
