import { ArrowUp, Mail, MapPin, PenLine, Phone } from "lucide-react";

const quickLinks = [
  "Home",
  "Blog",
  "Contact",
  "Privacy Policy",
  "Terms of Service",
];

const contactItems = [
  {
    icon: MapPin,
    lines: ["123 Business Ave", "New York, NY 10001"],
    iconClassName: "text-pink-500",
  },
  {
    icon: Phone,
    lines: ["+1 (555) 123-4567"],
    iconClassName: "text-pink-500",
  },
  {
    icon: Mail,
    lines: ["hello@businessblog.com"],
    iconClassName: "text-slate-200",
  },
];

const Footer = () => {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-[#0d1728] text-slate-300">
      <div className="mx-auto max-w-7xl px-8 pb-8 pt-10 sm:px-12 lg:px-16 lg:pb-9 lg:pt-12">
        <div className="grid gap-12 lg:grid-cols-[1.45fr_0.8fr_1fr] lg:gap-16">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 text-white">
              <PenLine className="h-4 w-4 stroke-[2.2] text-[#4ea1ff]" />
              <span className="text-[25px] font-semibold tracking-[-0.02em]">
                BusinessBlog
              </span>
            </div>
            <p className="mt-5 max-w-[320px] text-[17px] leading-[1.9] text-slate-400">
              Your premier source for business insights, industry trends, and
              corporate innovation stories. Stay ahead with expert analysis and
              in-depth reporting.
            </p>
          </div>

          <div>
            <h3 className="text-[20px] font-semibold text-[#4ea1ff]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-[16px] text-slate-400">
              {quickLinks.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors duration-200 hover:text-slate-100"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[20px] font-semibold text-[#4ea1ff]">
              Contact
            </h3>
            <ul className="mt-5 space-y-5 text-[16px] text-slate-400">
              {contactItems.map(({ icon: Icon, lines, iconClassName }) => (
                <li key={lines.join("-")} className="flex items-start gap-3">
                  <Icon className={`mt-1 h-4 w-4 shrink-0 ${iconClassName}`} />
                  <div className="space-y-1 leading-7">
                    {lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-white/5 pt-7 text-[14px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 BusinessBlog. All rights reserved.</p>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-3 self-start text-[14px] text-slate-400 transition-colors duration-200 hover:text-slate-100 sm:self-auto"
          >
            <span>Back to top</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/6 text-slate-200 ring-1 ring-white/6">
              <ArrowUp className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
