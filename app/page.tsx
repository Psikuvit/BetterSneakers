import Image from "next/image";
import Link from "next/link";
import { ScrollStory } from "@/components/ScrollStory";
import { products, usd } from "@/lib/products";

export default function Home() {
  return (
    <>
      <ScrollStory product={products[0]} />
      <section className="page">
        <h2 className="title">All sneakers</h2>
        <ul className="grid">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/product/${p.slug}`} className="card">
                <Image
                  src={`/posters/${p.slug}.webp`}
                  alt=""
                  width={900}
                  height={900}
                  sizes="(min-width: 960px) 33vw, (min-width: 620px) 50vw, 100vw"
                  style={{ background: p.stage }}
                />
                <h3>{p.brand} {p.name}</h3>
                <span>{usd(p.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
