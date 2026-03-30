import { Link, useLocation } from "react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/advisory", label: "Advisory" },
    { path: "/academy", label: "Academy" },
    { path: "/blog", label: "Blog" },
    { path: "/events", label: "Events" },
    { path: "/resources", label: "Resources" },
    { path: "/team", label: "Team" },
    { path: "/certifications", label: "Certifications" },
    { path: "/risk-assessment", label: "Assessment" },
    { path: "/mobile-app", label: "Mobile App" },
    { path: "/contact", label: "Contact" },
  ];

  const primaryNavLinks = [
    { path: "/", label: "Home" },
    { path: "/advisory", label: "Advisory" },
    { path: "/academy", label: "Academy" },
    { path: "/resources", label: "Resources" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-slate-200/70 bg-[#f6f4ef]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-[#123458] shadow-sm">
              <div className="h-5 w-5 rounded-sm border-2 border-[#f6f4ef] rotate-45" />
              <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#c27f34]" />
            </div>
            <div>
              <div className="text-xl font-bold tracking-tight text-[#123458]">DigitalRisk</div>
              <div className="text-xs uppercase tracking-[0.22em] text-[#6b6f7d]">Advisory and Academy</div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-2 shadow-sm">
            {primaryNavLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  location.pathname === link.path
                    ? "bg-[#123458] text-[#f6f4ef]"
                    : "text-[#334155] hover:bg-[#123458]/10 hover:text-[#123458]"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button className="ml-1 rounded-full bg-[#c27f34] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#a86d2e]">
              Book Strategy Call
            </button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden rounded-lg border border-slate-200 p-2 text-[#123458]"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden mb-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? "bg-[#123458] text-[#f6f4ef]"
                    : "text-[#334155] hover:bg-[#123458]/10"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <button className="mt-4 w-full rounded-xl bg-[#c27f34] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a86d2e]">
              Book Strategy Call
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}