import { Building2, Flame, MapPin, TrendingUp } from "lucide-react";

const BusinessCard = ({ business }) => {
  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_10px_24px_rgba(15,23,42,0.07)] transition-transform duration-200 hover:-translate-y-1">
      <img
        src={business.image}
        alt={business.name}
        className="h-36 w-full object-cover"
      />

      <div className="px-4 pb-4 pt-3">
        <div className="flex items-center justify-between gap-3 text-[9px]">
          <span className="rounded-full bg-blue-50 px-2 py-1 font-medium text-[#2563eb]">
            {business.category}
          </span>
          <span className="inline-flex items-center gap-1 text-orange-400">
            <Flame className="h-3 w-3" />
            Featured
          </span>
        </div>

        <h3 className="mt-3 text-[15px] font-bold tracking-[-0.03em] text-slate-800">
          {business.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-[11px] leading-5 text-slate-500">
          {business.description}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-[10px] text-slate-400">
          <div className="inline-flex items-center gap-1.5">
            <TrendingUp className="h-3 w-3 text-orange-400" />
            <span>{business.revenue}</span>
          </div>
          <div className="inline-flex items-center gap-1.5">
            <Building2 className="h-3 w-3 text-blue-500" />
            <span>{business.employees}</span>
          </div>
          <div className="col-span-2 inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-rose-400" />
            <span>{business.location}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BusinessCard;
