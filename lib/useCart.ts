"use client";
import { useMemo, useSyncExternalStore } from "react";
import { parseCart, setQty } from "./cart";

const KEY = "cart";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // other tabs
  window.addEventListener("cart", onChange); // this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("cart", onChange);
  };
}

export function useCart() {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(KEY), () => null);
  const cart = useMemo(() => parseCart(raw), [raw]);
  const update = (key: string, qty: number) => {
    localStorage.setItem(KEY, JSON.stringify(setQty(cart, key, qty)));
    window.dispatchEvent(new Event("cart"));
  };
  return { cart, update };
}
