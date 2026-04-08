import { Search, X } from "lucide-react";

const SearchBar = ({
  value,
  onChange,
  categories,
  activeCategory,
  onSelectCategory,
  resultCount,
  totalCount,
  onClear,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-5 shadow-[0_12px_34px_rgba(15,23,42,0.06)] md:px-8 md:py-6">
      <label className="relative block">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search by title, author, or keywords..."
          className="h-12 w-full rounded-xl border border-slate-200 bg-[#f8f9fc] pl-11 pr-12 text-[14px] text-slate-700 outline-none transition focus:border-[#2563eb] focus:bg-white"
        />
        {value ? (
          <button
            type="button"
            onClick={onClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-slate-600"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}
      </label>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 md:w-full">
        {categories.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className={`rounded-full px-4 py-2 text-[11px] font-medium transition-colors duration-200 ${
                isActive
                  ? "bg-[#2563eb] text-white shadow-[0_8px_18px_rgba(37,99,235,0.22)]"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-center text-[11px] font-medium text-slate-500">
        Showing {resultCount} of {totalCount} articles
      </p>
    </div>
  );
};

export default SearchBar;
