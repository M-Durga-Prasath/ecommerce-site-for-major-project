import { tryonProducts } from "./tryonProducts";
import { products } from "./products";

// Normalize NORMAL products to match try-on schema
const normalizedProducts = products.map((p) => ({
  ...p,
  priority: 2,
  isTryOnEnabled: false,
  images: {
    showcase: p.images[0],   // 👈 convert array → object
    detail: [p.images[0]],
  },
}));

// Merge + priority sort
export const allProducts = [...tryonProducts, ...normalizedProducts].sort(
  (a, b) => a.priority - b.priority
);
