import Link from "next/link";
import { SneakerViewer } from "@/components/SneakerViewer";
import { products, usd } from "@/lib/products";

export default function Home() {
  return (
    <>
      <h1>See every side before you buy</h1>
      <ul className="grid">
        {products.map((p) => (
          <li key={p.slug}>
            <Link href={`/product/${p.slug}`} className="card">
              <SneakerViewer product={p} />
              <h2>{p.name}</h2>
              <span>{usd(p.price)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
