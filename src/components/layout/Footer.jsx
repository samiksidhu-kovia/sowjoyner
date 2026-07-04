import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const exploreLinks = [
  { label: "About", path: "/about" },
  { label: "Housing", path: "/housing" },
  { label: "Workforce", path: "/employment" },
  { label: "Partners", path: "/partners" },
  { label: "Community Support", path: "/resources" },
  { label: "Contact", path: "/contact" },
];

const pathwayLinks = [
  { label: "Apply for Housing", path: "/housing" },
  { label: "Find Work", path: "/employment" },
  { label: "Hire Talent", path: "/employers" },
  { label: "Contractor Network", path: "/contractors" },
  { label: "Request Support", path: "/resources" },
];

export default function Footer() {
  return (
    <footer className="bg-sba-forest text-white">
      <div className="sba-container py-12 md:py-14 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-8">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <img
                src="https://media.base44.com/images/public/6a49397f6372b969d8f60077/e062f3e31_SowJoynerLogo.png"
                alt="SowJoyner Branch Alliance"
                className="h-40 w-auto mix-blend-screen"
                style={{ filter: "grayscale(1) brightness(2) contrast(2)" }}
              />
            </div>
            <p className="text-xs font-body font-semibold text-sba-gold uppercase tracking-widest mb-3">
              Housing • Opportunity • Community
            </p>
            <p className="text-sm text-white/60 leading-relaxed font-body max-w-xs">
              SBA helps people access transitional housing, workforce pathways, business opportunities, and community support.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-body font-semibold text-xs uppercase tracking-wider text-sba-gold mb-4">Explore</h4>
            <ul className="space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="sba-link text-sm text-white/65 hover:text-white transition-colors font-body">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Pathways */}
          <div>
            <h4 className="font-body font-semibold text-xs uppercase tracking-wider text-sba-gold mb-4">Pathways</h4>
            <ul className="space-y-2.5">
              {pathwayLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="sba-link text-sm text-white/65 hover:text-white transition-colors font-body">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-body font-semibold text-xs uppercase tracking-wider text-sba-gold mb-4">Contact</h4>
            <div className="space-y-2.5 text-sm text-white/65 font-body">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-sba-gold" />
                <span>info@sowjoyner.org</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-sba-gold" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-sba-gold" />
                <span>United States</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-heading text-sm italic text-white/75">
            One Tree. Many Branches. One Purpose.
          </p>
          <p className="text-xs text-white/40 font-body">
            © {new Date().getFullYear()} SowJoyner Branch Alliance · Part of the Yasharahla Ministries ecosystem.
          </p>
        </div>
      </div>
    </footer>
  );
}