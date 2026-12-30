"use client";
import Image from "next/image";
import Link from "next/link";
import { cartTotal, MAX_QTY } from "@/lib/cart";
import { findProduct, usd } from "@/lib/products";
import { useCart } from "@/lib/useCart";

export function CartView() {
  const { cart, update } = useCart();
  const lines = Object.entries(cart);
  if (!lines.length) return <p>Nothing here yet. <Link href="/">Browse the sneakers</Link></p>;

  return (
    <>
      <ul className="lines">
        {lines.map(([key, qty]) => {
          const [slug, size] = key.split(":");
          const product = findProduct(slug)!;
          const name = `${product.brand} ${product.name}`;
          const label = `${name}, size ${size}`;
          return (
            <li key={key}>
              <Image src={`/posters/${slug}.webp`} alt="" width={80} height={80} style={{ background: product.stage }} />
              <span className="line-name">
                <Link href={`/product/${slug}`}>{name}</Link>
                <small>US size {size}</small>
              </span>
              <select aria-label={`Quantity of ${label}`} value={qty} onChange={(e) => update(key, Number(e.target.value))}>
                {Array.from({ length: MAX_QTY }, (_, i) => <option key={i}>{i + 1}</option>)}
              </select>
              <span className="line-price">{usd(product.price * qty)}</span>
              <button className="remove" aria-label={`Remove ${label}`} onClick={() => update(key, 0)}>Remove</button>
            </li>
          );
        })}
      </ul>
      <p className="total"><span>Total</span> <strong>{usd(cartTotal(cart))}</strong></p>
      <p className="hint">This is a demo shop, so checkout isn’t available.</p>
    </>
  );
}
