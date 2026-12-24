"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import BurgerBuilder from "@/components/builder/BurgerBuilder";
import { productById } from "@/lib/menu-data";
import { useCart } from "@/store/cart";

export default function CustomizeClient() {
  const params = useSearchParams();
  const { items } = useCart();
  const prefill = params.get("prefill");
  const editKey = params.get("edit");

  const initialConfig = useMemo(() => {
    if (editKey) {
      const item = items.find((i) => i.key === editKey);
      if (item?.config) return item.config;
    }
    if (prefill) {
      const p = productById(prefill);
      if (p?.config) return p.config;
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editKey, prefill]);

  return <BurgerBuilder initialConfig={initialConfig} editKey={editKey ?? undefined} />;
}
