<div dir="rtl">

# راهنمای توسعهٔ STACKD

این سند قراردادهای معماری و نحوهٔ توسعهٔ پروژه را توضیح می‌دهد.

## معماری کلی

- **Next.js 16 / App Router**: صفحات server component هستند و بخش‌های تعاملی/سه‌بعدی به‌صورت client component جدا شده‌اند (`CustomizeClient.tsx`, `CartClient.tsx`, `CheckoutClient.tsx`).
- **منبع واحد حقیقت**: همهٔ داده‌های منو، مواد برگر و قیمت‌ها در `src/lib/menu-data.ts` است. هیچ قیمتی در کامپوننت‌ها هاردکد نشده است.
- **حالت سراسری**: سبد خرید با `Context + useReducer` در `src/store/cart.tsx` مدیریت می‌شود و در `localStorage` (کلید `stackd-cart-v1`) ماندگار است. هر آیتم با `key` یکتا (شناسهٔ محصول یا `configKey` برگر دلخواه) ادغام می‌شود.
- **سه‌بعدی**: `Scene3D` → (dynamic import) → `BurgerCanvas` → `Burger` → `LayerInstance[]` → هندسه‌های پروسیجرال در `layers.tsx`.

## جریان سفارش برگر دلخواه

1. کاربر در `/customize` ترکیب را تغییر می‌دهد → `BurgerConfig` (تعداد هر ماده).
2. `priceOf`/`kcalOf` از `menu-data` قیمت/کالری لحظه‌ای را حساب می‌کنند.
3. افزودن به سبد: `key = configKey(config)` تا ترکیب یکسان همیشه یک آیتم می‌شود؛ ویرایش از طریق `/customize?edit=<key>` با `replace()` انجام می‌شود.
4. `/checkout` پس از اعتبارسنجی، آبجکت `OrderInfo` می‌سازد، در `localStorage` (`stackd-last-order`) ذخیره و سبد را خالی می‌کند. ثبت سفارش **آزمایشی** است و درگاه واقعی ندارد.

## اضافه‌کردن محصول جدید

در `menu-data.ts` یک `Product` به `PRODUCTS` اضافه کن؛ `image` را در `public/images` بگذار (WebP). اگر برگر است: `customizable: true` و `config` پیش‌فرض بده — دکمهٔ «سفارشی‌سازی» خودکار ظاهر می‌شود.

## اضافه‌کردن مادهٔ جدید به برگر

1. `src/types.ts` → `IngredientId` جدید.
2. `src/lib/menu-data.ts`:
   - ورودی در `INGREDIENTS` (نام فارسی، قیمت، کالری، گروه پنل، `maxQty`، رنگ accent)
   - جایگاه در `STACK_ORDER` (ترتیب پشته، پایین→بالا)
   - ارتفاع در `LAYER_HEIGHT` (واحد صحنه؛ با بازهٔ ۰٫۰۵ تا ۰٫۶۵)
3. `src/components/three/layers.tsx` → کامپوننت هندسی با امضای `({ selected, hovered })` و متریال دارای `glow(...)`.
4. `src/components/three/Burger.tsx` → ثبت در `LAYER_MAP`.

انیمیشن ورود (سقوط فنری با stagger)، حالت انفجار، انتخاب/هاور و پنل به‌طور خودکار کار می‌کنند.

## انیمیشن سه‌بعدی

- موقعیت هر لایه با `easing.damp3` از `maath` به سمت هدف `buildStack()` فنری می‌شود؛ تغییر قیمت/تعداد بدون ری‌استارت انیمیشن نرم اعمال می‌شود.
- ورود: هر لایه در فریم نخست بالای صحنه و در مقیاس ~۰ قرار می‌گیرد و با تأخیر `order × 85ms` فرو می‌افتد.
- انفجار: فاصلهٔ هر لایه در `buildStack` با ضریب `explode` کش می‌آید.
- چرخش اسکرول: `scrollRef.current` (۰..۱) از Hero به `Burger` می‌رسد و `rotation.y` را جابه‌جا می‌کند.

## کارایی

- Canvas با `next/dynamic({ ssr:false })` و `useInView` فقط در دید کاربر نصب می‌شود؛ `frameloop` بیرون از دید به `never` می‌رود.
- `AdaptiveDpr` + `performance.min = 0.4` افت فریم را مدیریت می‌کند.
- هندسه‌ها در `useMemo` ساخته می‌شوند و با unmount توسط R3F آزاد می‌شوند؛ درخواست شبکه‌ای برای صحنه وجود ندارد.
- برای دستگاه‌های ضعیف: `Scene3D` با `detectWeakDevice` پوستر + دکمهٔ فعال‌سازی نشان می‌دهد و کیفیت را به `lite` (dpr پایین‌تر) می‌برد.

## کنوانسیون کد

- TypeScript strict؛ کامپوننت‌های سرور بدون `'use client'`، تعاملی‌ها با `'use client'`.
- استایل‌ها با کلاس‌های برند تعریف‌شده در `globals.css` (`btn-primary`, `card`, `chip`, `glass`, …) + توکن‌های Tailwind v4 در `@theme`.
- اعداد و قیمت همیشه از `format.ts` (`faNum`, `faPrice`) با ارقام فارسی.

## استقرار

پروژه برای Vercel آماده است (بدون بیلد سفارشی). `NEXT_PUBLIC_SITE_URL` را در تنظیمات پروژهٔ Vercel روی دامنهٔ نهایی بگذار تا `sitemap.xml`، `robots.txt` و Open Graph درست تولید شوند.

</div>
