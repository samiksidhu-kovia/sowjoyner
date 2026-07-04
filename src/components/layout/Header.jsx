import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const mainLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Housing", path: "/housing" },
  {
    label: "Workforce",
    path: "/employment",
    dropdown: [
      { label: "Find Work", path: "/employment" },
      { label: "Employers", path: "/employers" },
      { label: "Contractors", path: "/contractors" },
    ],
  },
  { label: "Partners", path: "/partners" },
  { label: "Community Support", path: "/resources" },
  { label: "Contact", path: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileDropdown(null);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-20 md:h-[86px] transition-all duration-300 bg-white/95 backdrop-blur-md ${
        scrolled ? "border-b border-sba-cream shadow-[0_1px_4px_rgba(0,0,0,0.04)]" : "border-b border-sba-cream/60"
      }`}
    >
      <div className="sba-container h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="https://media.base44.com/images/public/6a49397f6372b969d8f60077/61fe3054a_SowJoynerRectangularLogo1.png"
            alt="SowJoyner Branch Alliance"
            className="h-14 md:h-[68px] w-auto rounded-lg"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {mainLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(link.dropdown ? link.label : null)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to={link.path}
                className={`flex items-center gap-1 text-[13.5px] font-body font-semibold tracking-wide transition-colors ${
                  location.pathname === link.path
                    ? "text-sba-forest"
                    : "text-sba-charcoal/80 hover:text-sba-forest"
                }`}
              >
                {link.label}
                {link.dropdown && (
                  <ChevronDown size={13} className={`transition-transform ${openDropdown === link.label ? "rotate-180" : ""}`} />
                )}
              </Link>
              {link.dropdown && openDropdown === link.label && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-3">
                  <div className="sba-dropdown bg-white rounded-xl border border-sba-cream shadow-lg py-2 min-w-[200px]">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.label}
                        to={item.path}
                        className="block px-4 py-2.5 text-[13px] font-body font-medium text-sba-charcoal/75 hover:text-sba-forest hover:bg-sba-cream/40 transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right CTA + Mobile toggle */}
        <div className="flex items-center gap-3">
          <Link to="/contact" className="hidden md:inline-flex btn-sba-primary text-sm">
            Get Started
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-sba-navy"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-sba-cream absolute top-full left-0 right-0 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav className="sba-container py-4 flex flex-col">
            {mainLinks.map((link) =>
              link.dropdown ? (
                <div key={link.label}>
                  <button
                    onClick={() => setMobileDropdown(mobileDropdown === link.label ? null : link.label)}
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-body font-semibold text-sba-charcoal"
                  >
                    {link.label}
                    <ChevronDown size={15} className={`transition-transform ${mobileDropdown === link.label ? "rotate-180" : ""}`} />
                  </button>
                  {mobileDropdown === link.label && (
                    <div className="pl-8 pb-2">
                      {link.dropdown.map((item) => (
                        <Link key={item.label} to={item.path} className="block px-4 py-2.5 text-sm font-body text-sba-charcoal/65">
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.label}
                  to={link.path}
                  className={`px-4 py-3 text-sm font-body font-semibold ${
                    location.pathname === link.path ? "text-sba-forest" : "text-sba-charcoal/80"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
            <Link to="/contact" className="btn-sba-primary text-sm text-center mt-3">
              Get Started
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}