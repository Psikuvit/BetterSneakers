"use client";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { MAX_QTY } from "@/lib/cart";
import { sizes } from "@/lib/products";
import { useCart } from "@/lib/useCart";

export function AddToCart({ slug }: { slug: string }) {
  const { cart, update } = useCart();
  const [message, setMessage] = useState("");

  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const size = new FormData(e.currentTarget).get("size");
    const key = `${slug}:${size}`;
    const qty = cart[key] ?? 0;
    if (qty >= MAX_QTY) return setMessage(`You already have ${MAX_QTY} of these, the most we allow per size.`);
    update(key, qty + 1);
    setMessage(`Size ${size} added to your cart.`);
  }

  return (
    <form onSubmit={add}>
      <fieldset className="sizes">
        <legend>US size</legend>
        {sizes.map((s) => (
          <label key={s}>
            <input type="radio" name="size" value={s} required />
            {s}
          </label>
        ))}
      </fieldset>
      <button className="button">Add to cart</button>
      <p className="message" role="status">
        {message} {message && <Link href="/cart">View cart</Link>}
      </p>
    </form>
  );
}
