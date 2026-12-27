import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <div className="cart">
      <h1>Cart</h1>
      <CartView />
    </div>
  );
}
