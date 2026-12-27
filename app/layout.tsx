import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { CartLink } from "@/components/CartLink";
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
          3D model:{" "}
          <a href="https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/MaterialsVariantsShoe">
            Materials Variants Shoe
          </a>{" "}
          © 2021 Shopify, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </footer>
      </body>
    </html>
  );
}
