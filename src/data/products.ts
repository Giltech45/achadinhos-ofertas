export type StoreKey =
  | "shopee"
  | "mercadolivre"
  | "amazon"
  | "aliexpress"
  | "magazineluiza";

export interface Product {
  id: string;
  name: string;
  store: StoreKey;
  price: number;
  oldPrice: number | null;
  url: string;
  image: string | null;
  source?: string;
  time?: string | null;
}

export const STORES: {
  key: StoreKey;
  label: string;
  color: string;
  buttonBg: string;
  buttonText: string;
}[] = [
  {
    key: "shopee",
    label: "Shopee",
    color: "#ee4d2d",
    buttonBg: "#ee4d2d",
    buttonText: "#ffffff",
  },
  {
    key: "mercadolivre",
    label: "Mercado Livre",
    color: "#ffe600",
    buttonBg: "#3483fa",
    buttonText: "#ffffff",
  },
  {
    key: "amazon",
    label: "Amazon",
    color: "#ff9900",
    buttonBg: "#ff9900",
    buttonText: "#1a1a2e",
  },
  {
    key: "aliexpress",
    label: "AliExpress",
    color: "#e62e04",
    buttonBg: "#e62e04",
    buttonText: "#ffffff",
  },
  {
    key: "magazineluiza",
    label: "Magalu",
    color: "#0086ff",
    buttonBg: "#0086ff",
    buttonText: "#ffffff",
  },
];

export const STORE_MAP: Record<StoreKey, (typeof STORES)[number]> =
  Object.fromEntries(STORES.map((s) => [s.key, s])) as Record<
    StoreKey,
    (typeof STORES)[number]
  >;

export function brl(v: number): string {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function discountPct(p: Product): number {
  if (!p.oldPrice || p.oldPrice <= p.price) return 0;
  return Math.round((1 - p.price / p.oldPrice) * 100);
}
