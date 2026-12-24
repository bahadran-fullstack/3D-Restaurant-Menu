import type { Metadata, Viewport } from "next";
import { Vazirmatn, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/store/cart";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { BRAND } from "@/lib/menu-data";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://stackd-menu.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} | منوی دیجیتال سه‌بعدی برگر`,
    template: `%s | ${BRAND.name}`,
  },
  description: BRAND.description,
  keywords: [
    "منوی دیجیتال",
    "رستوران سه‌بعدی",
    "سفارش آنلاین برگر",
    "شخصی‌سازی برگر",
    "3D restaurant menu",
    "Next.js",
    "Three.js",
  ],
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: siteUrl,
    siteName: BRAND.name,
    title: `${BRAND.name} | منوی دیجیتال سه‌بعدی برگر`,
    description: BRAND.description,
    images: [
      {
        url: "/images/og-hero.webp",
        width: 1200,
        height: 630,
        alt: `${BRAND.name} — برگر سه‌بعدی`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | منوی دیجیتال سه‌بعدی`,
    description: BRAND.description,
    images: ["/images/og-hero.webp"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0906",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className={`${vazir.variable} ${grotesk.variable}`}>
      <body className="min-h-screen bg-ink font-sans text-cream">
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </CartProvider>
        <div aria-hidden className="grain" />
      </body>
    </html>
  );
}
