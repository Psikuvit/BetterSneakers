import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { CartLink } from "@/components/CartLink";
import { products } from "@/lib/products";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = {
  title: { default: "Sneakers", template: "%s | Sneakers" },
  description: "Sneakers you can turn around in 3D before you buy.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={archivo.className}>
      <body>
        <header>
          <Link href="/" className="brand">Sneakers</Link>
          <nav><CartLink /></nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>A demo shop. Not affiliated with the brands shown.</p>
          <p>
            3D models, compressed for the web and used under{" "}
            <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>:
          </p>
          <ul>
            {products.map((p) => (
              <li key={p.slug}><a href={p.scan.url}>{p.brand} {p.name}</a> by {p.scan.by}</li>
            ))}
          </ul>
        </footer>
      </body>
    </html>
  );
}
