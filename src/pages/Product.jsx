import { useParams } from "react-router-dom";
import { allProducts } from "../data/allProducts";

export default function Product() {
  const { id } = useParams();
  const product = allProducts.find((p) => p.id === id);

  if (!product)
    return (
      <div className="px-10 py-16 text-sm text-neutral-500">
        Product not found
      </div>
    );

  return (
    <div className="grid grid-cols-1 gap-14 px-10 py-12 md:grid-cols-2">
      {/* Images */}
      <div className="space-y-4">
        {product.images.detail.map((img, idx) => (
          <img
            key={idx}
            src={img}
            className="
              w-full rounded-xl object-cover
              bg-neutral-100
            "
            alt={product.name}
          />
        ))}
      </div>

      {/* Details */}
      <div className="space-y-6">
        <div className="space-y-2">
          <h1
            className="
              text-2xl font-semibold
              text-neutral-900
              tracking-tight
            "
          >
            {product.name}
          </h1>

          <p className="text-xl font-semibold text-neutral-900">
            ₹{product.price}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-neutral-600">
          {product.description}
        </p>

        {/* Actions */}
        <div className="flex gap-4 pt-6">
          <button
            className="
              rounded-md
              bg-neutral-900
              px-6 py-3
              text-sm font-medium
              text-white
              transition-colors
              hover:bg-neutral-800
            "
          >
            Add to Cart
          </button>

          <button
            disabled={!product.isTryOnEnabled}
            className={`
              rounded-md
              px-6 py-3
              text-sm font-medium
              transition-all
              ${
                product.isTryOnEnabled
                  ? "border border-neutral-300 text-neutral-900 hover:bg-neutral-100"
                  : "cursor-not-allowed border border-neutral-200 text-neutral-400"
              }
            `}
          >
            {product.isTryOnEnabled ? "Try On" : "Coming Soon"}
          </button>
        </div>
      </div>
    </div>
  );
}
