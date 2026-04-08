import { CalendarDays, Clock3, User } from "lucide-react";

const formatDate = (dateString) => {
  const date = new Date(dateString);

  return new Intl.DateTimeFormat("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const BlogCard = ({ article }) => {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_10px_26px_rgba(15,23,42,0.06)] transition-transform duration-200 hover:-translate-y-1">
      <img
        src={article.image}
        alt={article.title}
        className="h-40 w-full object-cover"
      />

      <div className="px-3 pb-3 pt-2.5">
        <div className="flex flex-wrap items-center gap-2 text-[9px] text-slate-400">
          <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-500">
            {article.category}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock3 className="h-3 w-3" />
            {article.readTime}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 text-[18px] font-bold leading-6 tracking-[-0.03em] text-slate-800">
          {article.title}
        </h3>

        <p className="mt-2 line-clamp-3 text-[12px] leading-5 text-slate-500">
          {article.excerpt}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-3 text-[10px] text-slate-400">
          <span className="inline-flex items-center gap-1">
            <User className="h-3 w-3" />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3 w-3" />
            {formatDate(article.date)}
          </span>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;
