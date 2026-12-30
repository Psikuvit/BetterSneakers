import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { SneakerViewer } from "@/components/SneakerViewer";
import { findProduct, products, usd } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).slug);
  return { title: product && `${product.brand} ${product.name}`, description: product?.description };
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).slug);
  if (!product) notFound();
  return (
    <div className="product" style={{ background: product.stage }}>
      <div>
        <SneakerViewer product={product} />
        <p className="hint">Drag to turn it, even upside down. Scroll or pinch to zoom.</p>
      </div>
      <div className="buy">
        <h1><span>{product.brand}</span> {product.name}</h1>
        <p className="price">{usd(product.price)}</p>
        <p>{product.description}</p>
        <AddToCart slug={product.slug} />
      </div>
    </div>
  );
}
