import { useState, useEffect } from "react";
import { allProducts } from "../data/allProducts";
import Productcard from "../components/Productcard";

const ITEMS_PER_PAGE = 16;

export default function Shop() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(allProducts.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  const currentProducts = allProducts.slice(startIndex, endIndex);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  return (
    <div className="px-10 py-10">
      {/* Product Grid */}
      <div
        className="
          grid grid-cols-1 gap-8
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
        "
      >
        {currentProducts.map((product) => (
          <Productcard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-14 flex items-center justify-center gap-2">
          {/* Prev */}
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
            className="
              rounded-md border border-neutral-300
              px-3 py-2 text-sm
              text-neutral-700
              transition
              hover:bg-neutral-100
              disabled:cursor-not-allowed
              disabled:text-neutral-400
              disabled:hover:bg-transparent
            "
          >
            Prev
          </button>

          {/* Page Numbers */}
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`
                rounded-md border px-4 py-2 text-sm
                transition
                ${
                  currentPage === i + 1
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-300 text-neutral-700 hover:bg-neutral-100"
                }
              `}
            >
              {i + 1}
            </button>
          ))}

          {/* Next */}
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
            className="
              rounded-md border border-neutral-300
              px-3 py-2 text-sm
              text-neutral-700
              transition
              hover:bg-neutral-100
              disabled:cursor-not-allowed
              disabled:text-neutral-400
              disabled:hover:bg-transparent
            "
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
