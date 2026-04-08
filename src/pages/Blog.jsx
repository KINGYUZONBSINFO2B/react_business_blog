import { FileX2, Newspaper } from "lucide-react";
import { useState } from "react";
import BlogCard from "../components/BlogCard";
import SearchBar from "../components/SearchBar";
import blogs from "../blogs.json";

const categories = [
  "All",
  "Technology",
  "Sustainability",
  "Workplace",
  "Finance",
  "Operations",
  "Marketing",
  "Healthcare",
  "Governance",
];

const Blog = () => {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredBlogs = blogs.filter((article) => {
    const matchesCategory =
      activeCategory === "All" || article.category === activeCategory;
    const matchesQuery =
      normalizedQuery.length === 0 ||
      article.title.toLowerCase().includes(normalizedQuery) ||
      article.author.toLowerCase().includes(normalizedQuery) ||
      article.excerpt.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  return (
    <section className="bg-[#f7f8fb] pb-14 md:pb-20">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2563eb]">
            <Newspaper className="h-3.5 w-3.5" />
            <span>Business Insights</span>
          </div>
          <h1 className="mt-4 text-[34px] font-bold tracking-[-0.04em] text-slate-800 md:text-[44px]">
            Latest Articles & Analysis
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-7 text-slate-500 md:text-[17px]">
            Explore our collection of in-depth business articles, market
            analysis, and industry trends from leading experts.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-8 md:px-10 md:py-10">
        <SearchBar
          value={query}
          onChange={setQuery}
          categories={categories}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          resultCount={filteredBlogs.length}
          totalCount={blogs.length}
          onClear={() => setQuery("")}
        />

        {filteredBlogs.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-4">
            {filteredBlogs.map((article) => (
              <BlogCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-20 text-center shadow-[0_12px_34px_rgba(15,23,42,0.06)] md:px-10 md:py-24">
            <div className="mx-auto flex max-w-md flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-50 text-slate-300">
                <FileX2 className="h-10 w-10" />
              </div>
              <h2 className="mt-6 text-[24px] font-bold tracking-[-0.03em] text-slate-900">
                No blogs found
              </h2>
              <p className="mt-3 text-[14px] text-slate-500">
                We couldn&apos;t find any articles matching &quot;{query}&quot;
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All");
                }}
                className="mt-6 inline-flex items-center justify-center rounded-full bg-[#2563eb] px-6 py-3 text-[12px] font-semibold text-white shadow-[0_10px_24px_rgba(37,99,235,0.22)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
