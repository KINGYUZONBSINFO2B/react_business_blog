import { PenLine } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { label: "Home", to: "/home" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const baseLinkClassName =
  "rounded-[10px] px-5 py-3 text-[14px] font-semibold transition-all duration-200";

const Navbar = () => {
  return (
    <header className="w-full border-b border-slate-200 bg-white shadow-[0_2px_14px_rgba(15,23,42,0.04)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <NavLink
          to="/home"
          className="flex items-center gap-2.5 text-[#2563eb]"
        >
          <PenLine className="h-6 w-6 stroke-[2.2]" />
          <span className="text-[15px] font-bold tracking-[-0.03em] md:text-[18px]">
            BusinessBlog
          </span>
        </NavLink>

        <nav className="flex items-center gap-1.5 text-slate-600 md:gap-2">
          {links.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `${baseLinkClassName} ${
                  isActive
                    ? "bg-[#2563eb] text-white shadow-[0_8px_20px_rgba(37,99,235,0.24)]"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
