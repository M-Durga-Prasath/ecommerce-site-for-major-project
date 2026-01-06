import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function Productcard({ product }) {
  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div
        className="
          relative overflow-hidden rounded-lg
          bg-neutral-100
        "
      >
        <img
          src={product.images.showcase}
          alt={product.name}
          className="
            h-[360px] w-full object-cover
            transition-transform duration-300 ease-out
            group-hover:scale-[1.04]
          "
        />

        {/* Wishlist button */}
        <button
          className="
            absolute right-3 top-3
            rounded-full
            bg-white/90 backdrop-blur
            p-2
            text-neutral-700
            shadow-[0_6px_20px_rgba(0,0,0,0.12)]
            transition-all duration-200
            hover:text-neutral-900
            hover:shadow-[0_8px_28px_rgba(0,0,0,0.16)]
          "
        >
          <Heart size={16} />
        </button>
      </div>

      <div className="mt-3 space-y-1">
        <h3
          className="
            text-sm font-medium
            text-neutral-900
            leading-snug
          "
        >
          {product.name}
        </h3>

        <p className="text-sm font-semibold text-neutral-900">
          ₹{product.price}
        </p>

        <p className="text-xs text-neutral-500">
          {product.fabric} · {product.occasion}
        </p>
      </div>
    </Link>
  );
}
