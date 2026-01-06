export default function MegaMenu({ data }) {
  return (
    <div
      className="
        absolute left-0 top-12 z-40 w-full
        bg-neutral-50
        px-10 py-8
        border-t border-neutral-200/60
        shadow-[0_20px_40px_-20px_rgba(0,0,0,0.15)]
        backdrop-blur-sm
      "
    >
      <div className="flex gap-16">
        {Object.entries(data).map(([section, items]) => (
          <div key={section} className="flex flex-col gap-2">
            {/* Section title */}
            <h4
              className="
                mb-2 text-xs font-semibold uppercase tracking-wide
                text-neutral-900
              "
            >
              {section}
            </h4>

            {items.map((item) => (
              <div
                key={item.value}
                className="
                  cursor-pointer text-sm
                  text-neutral-600
                  transition-colors duration-150
                  hover:text-neutral-900
                "
              >
                {item.label}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
