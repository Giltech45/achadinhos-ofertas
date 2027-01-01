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
  coupon?: string | null;
  // Moedas do AliExpress (01/01/2027 — a pedido do Giltech): quantas
  // moedas a oferta dá no app; só existe quando o tap trouxe o valor.
  coins?: number | null;
  source?: string;
  time?: string | null;
}

export const STORES: {
  key: StoreKey;
  label: string;
  prep: string;
  color: string;
  buttonBg: string;
  buttonText: string;
}[] = [
  {
    key: "shopee",
    label: "Shopee",
    prep: "na",
    color: "#ee4d2d",
    buttonBg: "#ee4d2d",
    buttonText: "#ffffff",
  },
  {
    key: "mercadolivre",
    label: "Mercado Livre",
    prep: "no",
    color: "#ffe600",
    buttonBg: "#ee4d2d",
    buttonText: "#ffffff",
  },
  {
    key: "amazon",
    label: "Amazon",
    prep: "na",
    color: "#ff9900",
    buttonBg: "#ee4d2d",
    buttonText: "#ffffff",
  },
  {
    key: "aliexpress",
    label: "AliExpress",
    prep: "no",
    color: "#e62e04",
    buttonBg: "#ee4d2d",
    buttonText: "#ffffff",
  },
  {
    key: "magazineluiza",
    label: "Magalu",
    prep: "na",
    color: "#0086ff",
    buttonBg: "#ee4d2d",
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
