"use client";
import Link from "next/link";
import { cartCount } from "@/lib/cart";
import { useCart } from "@/lib/useCart";

export function CartLink() {
  return <Link href="/cart">Cart ({cartCount(useCart().cart)})</Link>;
}
