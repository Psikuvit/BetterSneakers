export type Product = {
  slug: string; // also names /models/<slug>.glb and /posters/<slug>.webp
  brand: string;
  name: string;
  price: number; // whole US dollars
  description: string;
  orbit: string; // opening camera angle; each scan faces a different way
  stage: string; // backdrop colour
  scan: { by: string; url: string }; // CC BY 4.0 requires this credit
};

export const products: Product[] = [
  {
    slug: "salomon-xt-6",
    brand: "Salomon",
    name: "XT-6",
    price: 200,
    description: "Orange mesh under a white welded cage, with a one-pull lace and a lugged trail sole.",
    orbit: "122deg 74deg 110%",
    stage: "#b9cbd6",
    scan: { by: "AlexBagard", url: "https://sketchfab.com/3d-models/7dd6ab5fb44848c29c8aeeeab4e595b9" },
  },
  {
    slug: "salomon-x-ultra-4",
    brand: "Salomon",
    name: "X Ultra 4",
    price: 150,
    description: "A low hiking shoe in pale grey, with a teal chassis that steadies the heel on uneven ground.",
    orbit: "5deg 74deg 110%",
    stage: "#a9c9bf",
    scan: { by: "inciprocal.com", url: "https://sketchfab.com/3d-models/2734560ce87a4f93bd64c61329257070" },
  },
  {
    slug: "new-balance-997",
    brand: "New Balance",
    name: "997",
    price: 200,
    description: "Grey suede and mesh with a thin red outline around the N.",
    orbit: "58deg 74deg 110%",
    stage: "#e3aea3",
    scan: { by: "aizaisia", url: "https://sketchfab.com/3d-models/05e79a2dffbc4356bba7e0751fada08f" },
  },
  {
    slug: "air-jordan-1",
    brand: "Nike",
    name: "Air Jordan 1",
    price: 180,
    description: "The high-top in black leather over off-white, with a padded ankle collar.",
    orbit: "50deg 74deg 110%",
    stage: "#d9c28c",
    scan: { by: "lu87813", url: "https://sketchfab.com/3d-models/a4b434181fbb48008ad460722fd53725" },
  },
  {
    slug: "adidas-ozweego",
    brand: "Adidas",
    name: "Ozweego",
    price: 120,
    description: "White mesh wrapped in black overlays, on a chunky black sole.",
    orbit: "30deg 74deg 110%",
    stage: "#b4b9dc",
    scan: { by: "dicorato.romain", url: "https://sketchfab.com/3d-models/c072600d2c5a4fd29758d52ef5d0ae90" },
  },
  {
    slug: "adidas-prophere",
    brand: "Adidas",
    name: "Prophere",
    price: 120,
    description: "Olive and orange knit held down by a cage, on a thick ridged sole.",
    orbit: "30deg 74deg 110%",
    stage: "#c6cda4",
    scan: { by: "CHAMELEONHUM", url: "https://sketchfab.com/3d-models/e582295a143041268a737b4ea54556cc" },
  },
];

export const sizes = [7, 8, 9, 10, 11, 12];

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

export const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
