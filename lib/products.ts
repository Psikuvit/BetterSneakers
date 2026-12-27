export type Product = {
  slug: string;
  name: string;
  price: number; // whole US dollars
  description: string;
  model: string;
  variant: string; // material variant inside the .glb
  stage: string; // backdrop colour
};

export const products: Product[] = [
  {
    slug: "midnight",
    name: "Midnight",
    price: 140,
    description: "Deep blue mesh with dark side panels on a white foam sole.",
    model: "/models/sneaker.glb",
    variant: "midnight",
    stage: "#c3cbe0",
  },
  {
    slug: "beach",
    name: "Beach",
    price: 140,
    description: "Dusty pink mesh with rose side panels on a white foam sole.",
    model: "/models/sneaker.glb",
    variant: "beach",
    stage: "#f3cfae",
  },
  {
    slug: "street",
    name: "Street",
    price: 155,
    description: "Black mesh with bright red side panels on a white foam sole.",
    model: "/models/sneaker.glb",
    variant: "street",
    stage: "#c9d3c4",
  },
];

export const sizes = [7, 8, 9, 10, 11, 12];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
