import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "../assets/cdaxxlogo.png";
import { btnPrimary } from "./ui";

const mainLinks = [
 { name: "Home", to: "/" },
  { name: "Courses", to: "/courses" },
  { name: "About", to: "/about" },
  // { name: "Trainers", to: "/trainers" },
   { name: "Features", to: "/featuers" },
  { name: "FAQs", to: "/faqs" },
  { name: "Contact", to: "/contact" },
];

const moreLinks = [
 
  { name: "Reviews", to: "/reviews" },
  { name: "Blog", to: "/blog" },
  { name: "Apps", to: "/apps" },
  { name: "For Business", to: "/forbusiness" },
];

const linkCls = ({ isActive }) =>
  `relative group transition-colors hover:text-black ${isActive ? "text-blue-700" : ""}`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMore(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled ? "backdrop-blur-md bg-white/90 shadow-sm border-b border-black/10" : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 flex items-center justify-between">
          <Link to="/" aria-label="CDAXX home">
            <img src={logo} alt="CDAXX" className="h-20 md:h-24 w-auto" />
          </Link>

          {/* DESKTOP NAV */}
          <nav aria-label="Main" className="hidden xl:flex items-center gap-7 text-sm font-medium text-gray-700">
            {mainLinks.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkCls}>
                {item.name}
                <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
              </NavLink>
            ))}
            <div className="relative" onMouseLeave={() => setMore(false)}>
              <button
                type="button"
                aria-expanded={more}
                aria-haspopup="true"
                onClick={() => setMore((v) => !v)}
                onMouseEnter={() => setMore(true)}
                className="flex items-center gap-1 hover:text-black"
              >
                More <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
              {more && (
                <div className="absolute right-0 top-full pt-2">
                  <div className="min-w-[10rem] rounded-xl bg-white shadow-lg border border-gray-100 py-2">
                    {moreLinks.map((l) => (
                      <Link key={l.to} to={l.to} className="block px-4 py-2 hover:bg-blue-50">
                        {l.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* RIGHT */}
          <div className="flex items-center gap-3">
            <Link to="/get-started" className={`${btnPrimary} hidden sm:inline-flex !py-2.5 !px-5 !text-sm`}>
              Get Started
            </Link>
            <button
              type="button"
              className="xl:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {open && (
          <nav aria-label="Mobile" className="xl:hidden border-t border-gray-100 bg-white px-4 pb-5 max-h-[75vh] overflow-y-auto">
            <ul className="py-2">
              {[{ name: "Home", to: "/" }, ...mainLinks, ...moreLinks].map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    className={({ isActive }) =>
                      `block py-3 border-b border-gray-100 font-medium ${isActive ? "text-blue-700" : "text-gray-800"}`
                    }
                  >
                    {l.name}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 mt-3">
              <Link to="/get-started" className={btnPrimary}>Get Started</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
