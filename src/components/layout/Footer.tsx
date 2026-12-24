import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { BRAND, CATEGORIES } from "@/lib/menu-data";

function InstagramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
function TelegramIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M21 4L3 11l5.5 2L10 19l3-3.5L18 18l3-14z" />
    </svg>
  );
}
function XIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className={className} aria-hidden>
      <path d="M4 4l16 16" />
      <path d="M20 4L4 20" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-coal">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo size={42} />
          <p className="max-w-xs text-sm leading-7 text-muted">{BRAND.description}</p>
          <div className="flex items-center gap-2">
            <a
              href={BRAND.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="اینستاگرام"
              className="rounded-full border border-line bg-white p-2.5 text-muted shadow-sm transition-colors hover:border-ember/50 hover:text-ember-soft"
            >
              <InstagramIcon />
            </a>
            <a
              href={BRAND.socials.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="تلگرام"
              className="rounded-full border border-line bg-white p-2.5 text-muted shadow-sm transition-colors hover:border-ember/50 hover:text-ember-soft"
            >
              <TelegramIcon />
            </a>
            <a
              href={BRAND.socials.x}
              target="_blank"
              rel="noreferrer"
              aria-label="ایکس"
              className="rounded-full border border-line bg-white p-2.5 text-muted shadow-sm transition-colors hover:border-ember/50 hover:text-ember-soft"
            >
              <XIcon />
            </a>
          </div>
        </div>

        <nav aria-label="دسترسی سریع">
          <h3 className="section-title mb-4 text-base text-ink">دسترسی سریع</h3>
          <ul className="space-y-2.5 text-sm text-muted">
            <li><Link href="/menu" className="transition-colors hover:text-ember-soft">منوی کامل</Link></li>
            <li><Link href="/customize" className="transition-colors hover:text-ember-soft">ساخت برگر دلخواه</Link></li>
            <li><Link href="/cart" className="transition-colors hover:text-ember-soft">سبد خرید</Link></li>
            <li><Link href="/checkout" className="transition-colors hover:text-ember-soft">تکمیل سفارش</Link></li>
          </ul>
        </nav>

        <nav aria-label="دسته‌بندی منو">
          <h3 className="section-title mb-4 text-base text-ink">دسته‌بندی‌ها</h3>
          <ul className="grid grid-cols-2 gap-2.5 text-sm text-muted">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <Link href={`/menu?cat=${c.id}`} className="transition-colors hover:text-ember-soft">
                  {c.emoji} {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 text-sm text-muted">
          <h3 className="section-title mb-4 text-base text-ink">تماس و ساعات</h3>
          <p>{BRAND.address}</p>
          <p>
            <a href={BRAND.phoneHref} className="transition-colors hover:text-ember-soft">
              {BRAND.phone}
            </a>
          </p>
          <p>{BRAND.hours}</p>
        </div>
      </div>

      <div className="border-t border-line/60 py-5 text-center text-xs text-muted">
        © {new Date().getFullYear()} STACKD — ساخته‌شده با Next.js، Three.js و React Three Fiber
      </div>
    </footer>
  );
}
