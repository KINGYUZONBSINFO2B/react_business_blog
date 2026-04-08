import { ArrowRight, ChevronRight, Sparkles, Star } from "lucide-react";
import { Link } from "react-router-dom";
import BusinessCard from "../components/BusinessCard";
import blogs from "../blogs.json";
import businessList from "../business.json";

const featuredStories = blogs.filter((article) => article.featured).slice(0, 2);
const featuredBusinesses = businessList
  .filter((item) => item.featured)
  .slice(0, 3);
const topPerformers = businessList.filter((item) => !item.featured).slice(0, 3);

const Home = () => {
  return (
    <section className="bg-[#f6f8fc]">
      <div className="bg-linear-to-r from-[#1852f3] to-[#4a31c8] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10 md:py-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-blue-100">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Top business reports</span>
            </div>
            <h1 className="mt-4 text-[34px] font-bold leading-tight tracking-[-0.04em] md:text-[54px]">
              Discover Industry Leaders & Market Trends
            </h1>
            <p className="mt-4 max-w-lg text-[14px] leading-7 text-blue-100 md:text-[16px]">
              Explore in-depth analysis of Fortune 500 companies, emerging
              startups, and the strategies driving global business success.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[12px] font-semibold text-[#1f53ee] shadow-[0_10px_24px_rgba(9,20,74,0.18)]"
              >
                <span>Read Articles</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/65 px-5 py-3 text-[12px] font-semibold text-white"
              >
                <span>Get In Touch</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10 md:px-10 md:py-12">
        <section>
          <div className="mb-5 flex items-center gap-2 text-[16px] font-semibold text-slate-800">
            <Star className="h-4 w-4 text-amber-400" />
            <h2>Featured Stories</h2>
          </div>

          <div className="space-y-4">
            {featuredStories.map((article) => (
              <article
                key={article.id}
                className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_24px_rgba(15,23,42,0.07)] md:grid-cols-[280px_minmax(0,1fr)]"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="h-52 w-full object-cover md:h-full"
                />

                <div className="flex flex-col px-5 py-4 md:px-6 md:py-5">
                  <div className="flex items-center gap-2 text-[10px] text-slate-400">
                    <span className="rounded-full bg-blue-50 px-2 py-1 font-medium text-[#2563eb]">
                      {article.category}
                    </span>
                  </div>

                  <h3 className="mt-3 max-w-lg text-[18px] font-bold leading-6 tracking-[-0.03em] text-slate-800 md:text-[30px] md:leading-9">
                    {article.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-[12px] leading-6 text-slate-500 md:text-[14px]">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto flex items-end justify-between gap-4 pt-5">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563eb] text-[11px] font-semibold text-white">
                        {article.author
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </span>
                      <div>
                        <p className="text-[11px] font-medium text-slate-700 md:text-[12px]">
                          {article.author}
                        </p>
                        <p className="text-[10px] text-slate-400 md:text-[11px]">
                          {article.authorRole}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/blog"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-[#2563eb] md:text-[12px]"
                    >
                      <span>Read More</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="bg-white py-12 md:py-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="text-center">
            <h2 className="text-[28px] font-bold tracking-[-0.03em] text-slate-900 md:text-[34px]">
              Featured Businesses
            </h2>
            <p className="mt-2 text-[12px] text-slate-500 md:text-[13px]">
              Leading companies shaping industries and driving innovation across
              sectors.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {featuredBusinesses.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2563eb]"
            >
              <span>View All Businesses</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-14">
        <div className="text-center">
          <h2 className="text-[28px] font-bold tracking-[-0.03em] text-slate-900 md:text-[34px]">
            More Top Performers
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {topPerformers.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      </div>

      <div className="bg-linear-to-r from-[#3d5bff] via-[#6b32f4] to-[#9a17ff] text-white">
        <div className="mx-auto max-w-7xl px-6 py-12 text-center md:px-10 md:py-16">
          <h2 className="text-[32px] font-bold tracking-[-0.04em] md:text-[44px]">
            Stay Ahead of the Curve
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[13px] leading-6 text-violet-100 md:text-[14px]">
            Get weekly insights on market trends, business strategies, and
            industry analysis delivered to your inbox.
          </p>
          <button
            type="button"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-[12px] font-semibold text-[#5b35f4] shadow-[0_10px_24px_rgba(29,16,93,0.2)]"
          >
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Home;
