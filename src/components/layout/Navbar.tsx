"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/store/cart";
import Logo from "@/components/ui/Logo";

const LINKS = [
  { href: "/", label: "خانه" },
  { href: "/menu", label: "منو" },
  { href: "/customize", label: "ساخت برگر" },
  { href: "/#story", label: "داستان ما" },
  { href: "/#offers", label: "پیشنهادها" },
];

function CartIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
      <path d="M2.5 3.5h2l2.6 12.2a1.6 1.6 0 0 0 1.6 1.3h7.6a1.6 1.6 0 0 0 1.6-1.3l1.6-8.2H6" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { count, hydrated } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass border-b border-line/70"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" aria-label="STACKD — خانه" className="shrink-0">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => {
            const active =
              l.href === pathname || (l.href !== "/" && pathname.startsWith(l.href) && !l.href.includes("#"));
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`rounded-full px-4 py-2 text-sm transition-colors ${
                    active
                      ? "bg-ember/15 font-bold text-ember-soft"
                      : "text-muted hover:bg-ink/[0.05] hover:text-ink"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2.5">
          <Link href="/menu" className="btn-primary hidden !px-5 !py-2.5 text-sm sm:inline-flex">
            سفارش آنلاین
          </Link>
          <Link
            href="/cart"
            aria-label="سبد خرید"
            className="relative rounded-full border border-line bg-white/80 p-2.5 text-ink transition-colors hover:border-ember/50 hover:bg-white hover:shadow-md hover:shadow-ink/5"
          >
            <CartIcon />
            {hydrated && count > 0 && (
              <span className="absolute -left-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-ember px-1 text-[11px] font-bold text-ink">
                {count.toLocaleString("fa-IR")}
              </span>
            )}
          </Link>
          <button
            type="button"
            aria-label="باز و بسته کردن منو"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="rounded-full border border-line bg-white/80 p-2.5 text-ink transition-colors hover:bg-white lg:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="h-5 w-5">
              {open ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6L6 18" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h10" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="glass border-t border-line/60 lg:hidden"
          >
            <ul className="mx-auto max-w-7xl px-4 py-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block rounded-xl px-3 py-3 text-base text-ink/90 hover:bg-ink/[0.05]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/customize" className="btn-primary mt-2 w-full">
                  ساخت برگر دلخواه
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
