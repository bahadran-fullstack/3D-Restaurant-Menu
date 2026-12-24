export type CategoryId =
  | "burgers"
  | "pizzas"
  | "sandwiches"
  | "drinks"
  | "appetizers"
  | "desserts";

export interface Category {
  id: CategoryId;
  label: string;
  latin: string;
  emoji: string;
  desc: string;
}

export interface Product {
  id: string;
  name: string;
  latin: string;
  desc: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: CategoryId;
  kcal: number;
  rating: number;
  badge?: string;
  /** if true the product can be opened in the 3D builder */
  customizable?: boolean;
  /** default burger configuration for customizable products */
  config?: import("./types").BurgerConfig;
}

export type IngredientId =
  | "bunBottom"
  | "sauce"
  | "lettuce"
  | "tomato"
  | "avocado"
  | "patty"
  | "cheeseAmerican"
  | "cheeseSwiss"
  | "crispyOnions"
  | "bunTop";

export interface IngredientInfo {
  id: IngredientId;
  name: string;
  latin: string;
  desc: string;
  price: number;
  kcal: number;
  group: "base" | "protein" | "cheese" | "fresh" | "topping";
  removable: boolean;
  maxQty: number;
  defaultQty: number;
  accent: string;
}

/** quantities of each ingredient; 0 = removed */
export type BurgerConfig = Record<IngredientId, number>;

export interface CartItem {
  /** stable unique key: productId, or configKey for custom burgers */
  key: string;
  productId?: string;
  name: string;
  latin?: string;
  unitPrice: number;
  qty: number;
  image?: string;
  config?: BurgerConfig;
  custom?: boolean;
}

export type OrderMethod = "courier" | "pickup";
export type OrderPayment = "online" | "onsite";

export interface OrderInfo {
  code: string;
  name: string;
  phone: string;
  address?: string;
  method: OrderMethod;
  payment: OrderPayment;
  note?: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  createdAt: string;
}
