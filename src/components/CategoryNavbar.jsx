import { useState } from "react";
import MegaMenu from "./MegaMenu";
import categories from "../data/categories.json";

export default function CategoryNavbar() {
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <div
      className="
        relative flex h-12 items-center gap-10
        border-b border-neutral-200/70
        bg-neutral-50
        px-10 text-sm font-medium
        text-neutral-700
        backdrop-blur
      "
      onMouseLeave={() => setActiveCategory(null)}
    >
      {Object.keys(categories).map((key) => (
        <div
          key={key}
          className="
            relative cursor-pointer
            transition-all duration-200 ease-out
            hover:text-neutral-900
          "
          onMouseEnter={() => setActiveCategory(key)}
        >
          {key}

          {/* subtle active indicator */}
          <span
            className={`
              pointer-events-none absolute -bottom-[13px] left-0 h-[2px] w-full
              rounded-full bg-neutral-900
              transition-all duration-200
              ${
                activeCategory === key
                  ? "opacity-100 scale-x-100"
                  : "opacity-0 scale-x-75"
              }
            `}
          />

          {activeCategory === key && (
            <MegaMenu data={categories[key]} />
          )}
        </div>
      ))}
    </div>
  );
}
