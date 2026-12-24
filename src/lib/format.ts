import type { BurgerConfig } from "@/types";
import { INGREDIENTS, STACK_ORDER } from "./menu-data";

/** Persian digits for any number */
export const faNum = (n: number) => n.toLocaleString("fa-IR");

/** 123000 → «۱۲۳٬۰۰۰ تومان» */
export const faPrice = (n: number) => `${n.toLocaleString("fa-IR")} تومان`;

/** total price of a burger configuration */
export const priceOf = (c: BurgerConfig) =>
  STACK_ORDER.reduce((sum, id) => sum + (c[id] ?? 0) * INGREDIENTS[id].price, 0);

/** total kcal of a burger configuration */
export const kcalOf = (c: BurgerConfig) =>
  STACK_ORDER.reduce((sum, id) => sum + (c[id] ?? 0) * INGREDIENTS[id].kcal, 0);

/** stable, deterministic key for a configuration (used as cart item key) */
export const configKey = (c: BurgerConfig) =>
  STACK_ORDER.map((id) => `${id}:${c[id] ?? 0}`).join("|");

/** «۲× گوشت، پنیر سوئیسی، بدون سس» */
export const configSummary = (c: BurgerConfig) => {
  const parts = STACK_ORDER.filter((id) => (c[id] ?? 0) > 0).map(
    (id) =>
      `${(c[id] ?? 0) > 1 ? `${faNum(c[id] ?? 0)}× ` : ""}${INGREDIENTS[id].name}`,
  );
  const removed = STACK_ORDER.filter(
    (id) => (c[id] ?? 0) === 0 && INGREDIENTS[id].defaultQty > 0,
  ).map((id) => `بدون ${INGREDIENTS[id].name}`);
  return [...parts, ...removed].join("، ");
};

export const ratingFa = (r: number) => r.toLocaleString("fa-IR", { maximumFractionDigits: 1 });
