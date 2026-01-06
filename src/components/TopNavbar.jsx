import { Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FilterContext } from "../context/FilterContext";

export default function TopNavbar() {
  const navigate = useNavigate();
  const { resetFilters } = useContext(FilterContext);

  return (
    <nav
      className="
        flex h-16 items-center justify-between
        border-b border-neutral-200/60
        bg-white
        px-10
      "
    >
      {/* Brand */}
      <button
        onClick={() => {
          resetFilters();
          navigate("/");
        }}
        className="
          text-base font-semibold
          text-neutral-900
          tracking-tight
          transition-colors
          hover:text-neutral-700
        "
      >
        Virtual Try On
      </button>

      {/* Settings */}
      <button
        onClick={() => navigate("/settings")}
        className="
          rounded-full p-2
          text-neutral-600
          transition-all duration-200
          hover:bg-neutral-100
          hover:text-neutral-900
        "
      >
        <Settings size={18} />
      </button>
    </nav>
  );
}
