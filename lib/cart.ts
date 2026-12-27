import { findProduct, sizes } from "./products.ts";

// "slug:size" -> quantity
export type Cart = Record<string, number>;
export const MAX_QTY = 10;

export function parseCart(raw: string | null): Cart {
  let data: unknown;
  try {
    data = JSON.parse(raw || "{}");
  } catch {
    return {};
  }
  // Stored carts can be stale or hand-edited, so drop anything the shop doesn't sell.
  return Object.fromEntries(
    Object.entries(data ?? {}).filter(([key, qty]) => {
      const [slug, size] = key.split(":");
      return findProduct(slug) && sizes.includes(Number(size)) && Number.isInteger(qty) && qty > 0 && qty <= MAX_QTY;
    }),
  );
}

export function setQty(cart: Cart, key: string, qty: number): Cart {
  const { [key]: _, ...rest } = cart;
  return qty > 0 ? { ...cart, [key]: Math.min(qty, MAX_QTY) } : rest;
}

export const cartCount = (cart: Cart) => Object.values(cart).reduce((a, b) => a + b, 0);

export const cartTotal = (cart: Cart) =>
  Object.entries(cart).reduce((sum, [key, qty]) => sum + findProduct(key.split(":")[0])!.price * qty, 0);
