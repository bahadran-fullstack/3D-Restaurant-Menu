import type {
  BurgerConfig,
  Category,
  IngredientId,
  IngredientInfo,
  Product,
} from "@/types";

/* ------------------------------------------------------------------ */
/*  Brand                                                              */
/* ------------------------------------------------------------------ */

export const BRAND = {
  name: "STACKD",
  faName: "استکد",
  tagline: "لایه به لایه، همان‌طور که دوست داری",
  description:
    "STACKD منوی دیجیتال سه‌بعدی است؛ برگر را بچرخان، لایه‌هایش را باز کن، مواد را انتخاب کن و دقیقاً همان چیزی را سفارش بده که می‌خواهی.",
  phone: "۰۲۱-۹۱۰۰۸۸۷۷",
  phoneHref: "tel:+982191008877",
  address: "تهران، خیابان ولیعصر، نرسیده به پارک‌وی، پلاک ۲۱۲",
  hours: "هر روز از ۱۲:۰۰ ظهر تا ۰۰:۰۰ نیمه‌شب",
  socials: {
    instagram: "https://instagram.com/stackd",
    telegram: "https://t.me/stackd",
    x: "https://x.com/stackd",
  },
};

export const DELIVERY_FEE = 35000;
export const FREE_DELIVERY_THRESHOLD = 500000;

/* ------------------------------------------------------------------ */
/*  Burger ingredient catalog (single source of truth for the 3D scene) */
/* ------------------------------------------------------------------ */

export const INGREDIENTS: Record<IngredientId, IngredientInfo> = {
  bunBottom: {
    id: "bunBottom",
    name: "نان برش پایینی",
    latin: "Bottom Bun",
    desc: "بریوش برشته با مغز نرم و کف تُرد",
    price: 20000,
    kcal: 120,
    group: "base",
    removable: false,
    maxQty: 1,
    defaultQty: 1,
    accent: "#e8a659",
  },
  bunTop: {
    id: "bunTop",
    name: "نان کنجدی بالایی",
    latin: "Sesame Crown",
    desc: "درپوش بریوش با کنجد تازه‌پاشیده",
    price: 20000,
    kcal: 140,
    group: "base",
    removable: true,
    maxQty: 1,
    defaultQty: 1,
    accent: "#e8a659",
  },
  patty: {
    id: "patty",
    name: "گوشت برگر ۱۸۰ گرمی",
    latin: "Beef Patty",
    desc: "چرخ‌کردهٔ روز، گریل زغالی با دودِ ملایم",
    price: 120000,
    kcal: 280,
    group: "protein",
    removable: true,
    maxQty: 3,
    defaultQty: 1,
    accent: "#8a4b2a",
  },
  cheeseAmerican: {
    id: "cheeseAmerican",
    name: "پنیر آمریکایی",
    latin: "American Cheese",
    desc: "کش‌دار و داغ، دقیقاً روی گوشت",
    price: 30000,
    kcal: 90,
    group: "cheese",
    removable: true,
    maxQty: 3,
    defaultQty: 1,
    accent: "#f2a93b",
  },
  cheeseSwiss: {
    id: "cheeseSwiss",
    name: "پنیر سوئیسی",
    latin: "Swiss Cheese",
    desc: "امولی خوش‌عطر با حفره‌های معروفش",
    price: 35000,
    kcal: 110,
    group: "cheese",
    removable: true,
    maxQty: 2,
    defaultQty: 0,
    accent: "#f6c453",
  },
  lettuce: {
    id: "lettuce",
    name: "کاهو تازه",
    latin: "Crisp Lettuce",
    desc: "برج رمین ترد؛ هر صبح از میدان تره‌بار",
    price: 15000,
    kcal: 10,
    group: "fresh",
    removable: true,
    maxQty: 2,
    defaultQty: 1,
    accent: "#71b84c",
  },
  tomato: {
    id: "tomato",
    name: "گوجه‌فرنگی",
    latin: "Tomato",
    desc: "ورق‌شده از گوجهٔ رسیدهٔ گلخانه‌ای",
    price: 18000,
    kcal: 15,
    group: "fresh",
    removable: true,
    maxQty: 2,
    defaultQty: 1,
    accent: "#e2382a",
  },
  avocado: {
    id: "avocado",
    name: "آووکادو",
    latin: "Avocado",
    desc: "اسلایس کرمی نیمه‌رس، با آبلیمو",
    price: 45000,
    kcal: 80,
    group: "fresh",
    removable: true,
    maxQty: 2,
    defaultQty: 0,
    accent: "#8db255",
  },
  crispyOnions: {
    id: "crispyOnions",
    name: "پیاز سوخاری",
    latin: "Crispy Onions",
    desc: "حلقه‌های طلایی باریک، ترد تا آخرین لقمه",
    price: 22000,
    kcal: 60,
    group: "topping",
    removable: true,
    maxQty: 2,
    defaultQty: 0,
    accent: "#c98a3b",
  },
  sauce: {
    id: "sauce",
    name: "سس مخصوص STACKD",
    latin: "Signature Sauce",
    desc: "دستور مخفی خانه؛ دودی، کم‌ترش، کمی تند",
    price: 10000,
    kcal: 45,
    group: "topping",
    removable: true,
    maxQty: 2,
    defaultQty: 1,
    accent: "#de6a24",
  },
};

/** stacking order, bottom → top */
export const STACK_ORDER: IngredientId[] = [
  "bunBottom",
  "sauce",
  "lettuce",
  "tomato",
  "avocado",
  "patty",
  "cheeseAmerican",
  "cheeseSwiss",
  "crispyOnions",
  "bunTop",
];

/** per-layer height in scene units (used by the 3D stack builder) */
export const LAYER_HEIGHT: Record<IngredientId, number> = {
  bunBottom: 0.24,
  sauce: 0.075,
  lettuce: 0.08,
  tomato: 0.11,
  avocado: 0.095,
  patty: 0.26,
  cheeseAmerican: 0.1,
  cheeseSwiss: 0.1,
  crispyOnions: 0.09,
  bunTop: 0.64,
};

export const LAYER_GAP = 0.022;

export const DEFAULT_CONFIG: BurgerConfig = STACK_ORDER.reduce(
  (acc, id) => ({ ...acc, [id]: INGREDIENTS[id].defaultQty }),
  {} as BurgerConfig,
);

export const GROUP_LABELS: Record<IngredientInfo["group"], string> = {
  base: "پایه",
  protein: "پروتئین",
  cheese: "پنیر",
  fresh: "تازه‌ها",
  topping: "سیکن و سس",
};

export const BURGER_PRESETS: { id: string; label: string; hint: string; config: BurgerConfig }[] = [
  {
    id: "classic",
    label: "کلاسیک",
    hint: "همان STACKD امضا",
    config: DEFAULT_CONFIG,
  },
  {
    id: "double",
    label: "دوبل اسمش",
    hint: "دو پتی، دو پنیر",
    config: { ...DEFAULT_CONFIG, patty: 2, cheeseAmerican: 2, sauce: 2 },
  },
  {
    id: "loaded",
    label: "فول‌لودد",
    hint: "همه‌چیز، بدون ترس",
    config: {
      ...DEFAULT_CONFIG,
      patty: 2,
      cheeseSwiss: 1,
      avocado: 1,
      crispyOnions: 1,
    },
  },
  {
    id: "light",
    label: "لایت",
    hint: "بدون سس و پیاز",
    config: { ...DEFAULT_CONFIG, sauce: 0, crispyOnions: 0 },
  },
];

/* ------------------------------------------------------------------ */
/*  Menu                                                               */
/* ------------------------------------------------------------------ */

export const CATEGORIES: Category[] = [
  { id: "burgers", label: "برگرها", latin: "Burgers", emoji: "🍔", desc: "امضای STACKD؛ همه قابل شخصی‌سازی" },
  { id: "pizzas", label: "پیتزاها", latin: "Pizzas", emoji: "🍕", desc: "خمیر ۲۴ ساعته، تنور سنگی" },
  { id: "sandwiches", label: "ساندویچ‌ها", latin: "Sandwiches", emoji: "🥪", desc: "بین دو تکه نان تازه" },
  { id: "drinks", label: "نوشیدنی‌ها", latin: "Drinks", emoji: "🥤", desc: "خنک، تازه، دست‌ساز" },
  { id: "appetizers", label: "پیش‌غذاها", latin: "Appetizers", emoji: "🍟", desc: "برای شروعِ شیک" },
  { id: "desserts", label: "دسرها", latin: "Desserts", emoji: "🍰", desc: "پایانِ خوشِ ماجرا" },
];

export const PRODUCTS: Product[] = [
  {
    id: "b-classic",
    name: "برگر کلاسیک STACKD",
    latin: "Stackd Classic",
    desc: "پتی ۱۸۰ گرمی زغالی، پنیر آمریکایی کش‌دار، کاهو، گوجه و سس مخصوص روی بریوش کنجدی.",
    price: 233000,
    image: "/images/burger-classic.webp",
    category: "burgers",
    kcal: 705,
    rating: 4.9,
    badge: "امضای ما",
    customizable: true,
    config: DEFAULT_CONFIG,
  },
  {
    id: "b-double",
    name: "برگر دوبل اسمش",
    latin: "Double Smash",
    desc: "دو پتی اسمش با لبهٔ برشته، پنیر آمریکایی دوبل و سس دودی؛ برای وعدهٔ جدی.",
    price: 383000,
    oldPrice: 430000,
    image: "/images/burger-double.webp",
    category: "burgers",
    kcal: 1020,
    rating: 4.8,
    badge: "پرفروش‌ترین",
    customizable: true,
    config: { ...DEFAULT_CONFIG, patty: 2, cheeseAmerican: 2, sauce: 2 },
  },
  {
    id: "b-avocado",
    name: "برگر آووکادو سبز",
    latin: "Green Avocado",
    desc: "پنیر سوئیسی امولی، اسلایس آووکادو کرمی و کاهو ترد روی پتی گریل‌شده.",
    price: 283000,
    image: "/images/burger-avocado.webp",
    category: "burgers",
    kcal: 790,
    rating: 4.7,
    badge: "جدید",
    customizable: true,
    config: { ...DEFAULT_CONFIG, cheeseSwiss: 1, avocado: 1 },
  },
  {
    id: "b-swiss",
    name: "برگر سوئیسی دودی",
    latin: "Smoky Swiss",
    desc: "پنیر سوئیسی، پیاز سوخاری طلایی و سس مخصوص دودی؛ عطر قارچ و زغال.",
    price: 262000,
    image: "/images/burger-swiss.webp",
    category: "burgers",
    kcal: 750,
    rating: 4.8,
    customizable: true,
    config: { ...DEFAULT_CONFIG, cheeseSwiss: 1, crispyOnions: 1 },
  },
  {
    id: "pizza-pepperoni",
    name: "پیتزا پپرونی",
    latin: "Pepperoni",
    desc: "خمیر ۲۴ ساعته، سس گوجهٔ خانگی، موزارلا و پپرونی تند.",
    price: 320000,
    image: "/images/pizza-pepperoni.webp",
    category: "pizzas",
    kcal: 980,
    rating: 4.7,
  },
  {
    id: "pizza-margherita",
    name: "پیتزا مارگاریتا",
    latin: "Margherita",
    desc: "ساده و بی‌نقص: سس گوجه، موزارلا تازه و ریحان، تنور سنگی.",
    price: 265000,
    image: "/images/pizza-margherita.webp",
    category: "pizzas",
    kcal: 860,
    rating: 4.6,
  },
  {
    id: "sandwich-chicken",
    name: "ساندویچ فیله کراسپی",
    latin: "Crispy Fillet",
    desc: "فیلهٔ مرغ سوخاری‌شده با ترشی خیار و سس سیر روی بریوش.",
    price: 245000,
    image: "/images/sandwich-chicken.webp",
    category: "sandwiches",
    kcal: 690,
    rating: 4.7,
  },
  {
    id: "sandwich-club",
    name: "ساندویچ کلاب دوبل",
    latin: "Double Club",
    desc: "سه طبقه: مرغ گریل، پنیر، تخم‌مرغ و سبزیجات؛ با سیب‌زمینی.",
    price: 235000,
    image: "/images/sandwich-club.webp",
    category: "sandwiches",
    kcal: 720,
    rating: 4.6,
  },
  {
    id: "drink-lemonade",
    name: "لیموناد نعنا",
    latin: "Mint Lemonade",
    desc: "آبلیموی تازه، نعنا کوبیده و یخ خردشده؛ تلخ‌وشیرینِ متعادل.",
    price: 85000,
    image: "/images/drink-lemonade.webp",
    category: "drinks",
    kcal: 120,
    rating: 4.8,
    badge: "خنکِ تابستان",
  },
  {
    id: "drink-mojito",
    name: "موهیتو کلاسیک (بدون الکل)",
    latin: "Virgin Mojito",
    desc: "لیموترش، نعنا، شربت قند و گاز؛ خنک و تازه.",
    price: 95000,
    image: "/images/drink-mojito.webp",
    category: "drinks",
    kcal: 140,
    rating: 4.7,
  },
  {
    id: "drink-shake",
    name: "شیک شکلات بلجیکی",
    latin: "Belgian Choco Shake",
    desc: "بستنی وانیلی، شکلات بلژیکی و خامه؛ با تکه‌های شکلات.",
    price: 110000,
    image: "/images/drink-shake.webp",
    category: "drinks",
    kcal: 420,
    rating: 4.9,
  },
  {
    id: "app-fries",
    name: "سیب‌زمینی ویژه STACKD",
    latin: "Loaded Fries",
    desc: "سیب‌زمینی قلمی دوبار سرخ، سس پنیر و پیاز سوخاری.",
    price: 145000,
    image: "/images/app-fries.webp",
    category: "appetizers",
    kcal: 540,
    rating: 4.8,
    badge: "محبوب",
  },
  {
    id: "app-nuggets",
    name: "ناگتس مرغ (۶ عدد)",
    latin: "Chicken Nuggets",
    desc: "ناگتس خانگی با دو سس: سیر و باربیکیو دودی.",
    price: 165000,
    image: "/images/app-nuggets.webp",
    category: "appetizers",
    kcal: 480,
    rating: 4.6,
  },
  {
    id: "dessert-brownie",
    name: "براونی داغ",
    latin: "Hot Brownie",
    desc: "براونی شکلاتی داغ با بستنی وانیلی و سس شکلات.",
    price: 135000,
    image: "/images/dessert-brownie.webp",
    category: "desserts",
    kcal: 560,
    rating: 4.9,
    badge: "پیشنهاد سرآشپز",
  },
  {
    id: "dessert-cheesecake",
    name: "چیزکیک نیویورکی",
    latin: "NY Cheesecake",
    desc: "چیزکیک پختهٔ آرام با سس توت‌فرنگی و بیسکوییت برشته.",
    price: 155000,
    image: "/images/dessert-cheesecake.webp",
    category: "desserts",
    kcal: 510,
    rating: 4.8,
  },
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);

/* ------------------------------------------------------------------ */
/*  Landing content                                                    */
/* ------------------------------------------------------------------ */

export const DEALS = [
  {
    id: "d-monday",
    title: "دوشنبهٔ دوبل",
    desc: "هر دوشنبه، پتی دومِ برگر فقط نصف قیمت. دو برگر بساز، یکی را مهمان ما.",
    discount: "۲۵٪",
    code: "STACKD2",
    productId: "b-double",
    accent: "ember",
  },
  {
    id: "d-free",
    title: "ارسال رایگان پیک",
    desc: "سبد خرید بالای ۵۰۰ هزار تومان؟ پیکِ STACKD مهمان ماست، دور تا دور شهر.",
    discount: "۰",
    code: "FREEDEL",
    productId: "b-classic",
    accent: "cream",
  },
  {
    id: "d-duo",
    title: "بستهٔ دونفره",
    desc: "برگر دوبل + دو لیموناد نعنا + براونی داغ؛ شب‌های پرریتم، آمادهٔ تحویل.",
    discount: "۴۵۸",
    code: "DUO458",
    productId: "b-avocado",
    accent: "ember",
  },
];

export const STORY_STEPS = [
  {
    n: "۰۱",
    title: "انتخاب، قبل از سفارش",
    desc: "در STACKD سفارش با دیدن شروع می‌شود، نه حدس زدن. هر غذا را سه‌بعدی ببین، لایه‌هایش را باز کن و بدان دقیقاً چه چیزی می‌خوری.",
    image: "/images/story-ingredients.webp",
  },
  {
    n: "۰۲",
    title: "لایه‌چینی به دلخواه تو",
    desc: "از پنیر سوئیسی تا آووکادو؛ هر ماده را اضافه یا حذف کن و قیمت را همان لحظه ببین. برگر تو، دستور توست.",
    image: "/images/burger-avocado.webp",
  },
  {
    n: "۰۳",
    title: "گریل زغالی، بدون میان‌بر",
    desc: "پتی‌ها روی زغال واقعی گریل می‌شوند؛ همان دودی‌ای که در انیمیشن می‌بینی، همان که می‌بویی.",
    image: "/images/story-kitchen.webp",
  },
  {
    n: "۰۴",
    title: "تحویلِ ۳۰ دقیقه‌ای",
    desc: "از گریل تا در خانه‌ات در ۳۰ دقیقه؛ با بسته‌بندی‌ای که حرارت را مثل آغوش نگه می‌دارد.",
    image: "/images/og-hero.webp",
  },
];

export const HERO_STATS = [
  { value: "۱۰", label: "مادهٔ لایه‌ای" },
  { value: "۴.۹", label: "امتیاز مشتری‌ها" },
  { value: "۳۰′", label: "تحویل گارانتی" },
];
