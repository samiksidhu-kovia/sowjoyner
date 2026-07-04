import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const paths = [
  { label: "I Need Housing", path: "/housing" },
  { label: "I'm Looking for Work", path: "/employment" },
  { label: "I Need Talent", path: "/employers" },
  { label: "I Want to Partner", path: "/partners" },
];

export default function PathwayStrip() {
  return (
    <section className="bg-sba-cream">
      <div className="sba-container py-10 md:py-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Left intro */}
          <div className="lg:col-span-4">
            <p className="sba-label">Choose Your Path</p>
            <h2 className="font-heading text-xl md:text-2xl font-bold text-sba-navy mb-2">
              Start Where You Are
            </h2>
            <p className="text-sm text-sba-charcoal/65 font-body leading-relaxed max-w-sm">
              SBA will guide you toward the right housing, workforce, partnership, or support pathway.
            </p>
          </div>

          {/* Right compact links */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {paths.map((p) => (
              <Link
                key={p.label}
                to={p.path}
                className="group flex items-center gap-3 bg-white rounded-xl border border-sba-cream px-5 py-4 hover:border-sba-gold/60 hover:shadow-sm transition-all"
              >
                <span className="w-7 h-7 rounded-full bg-sba-forest/8 flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-sba-forest" />
                </span>
                <span className="text-sm font-body font-medium text-sba-navy flex-1">{p.label}</span>
                <ArrowRight size={15} className="text-sba-charcoal/30 group-hover:text-sba-forest group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}