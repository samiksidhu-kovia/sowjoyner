import React from "react";
import { TreePine, Check } from "lucide-react";

const points = [
  "Stable housing pathways",
  "Workforce and contractor connections",
  "Community-centered support",
];

export default function AboutHero() {
  return (
    <section className="bg-white pt-28 md:pt-32 pb-10 md:pb-14 px-4">
      <div className="sba-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left text */}
          <div className="lg:col-span-7">
            <p className="sba-label">About SBA</p>
            <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-sba-navy leading-tight mb-4">
              About SowJoyner Branch Alliance
            </h1>
            <p className="text-base md:text-lg text-sba-charcoal/70 font-body leading-relaxed max-w-xl mb-7">
              A purpose-driven alliance connecting housing, workforce opportunity, business growth, and community support.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#mission" className="btn-sba-primary">Explore Our Mission</a>
              <a href="#ecosystem" className="btn-sba-outline">View the Ecosystem</a>
            </div>
          </div>

          {/* Right visual card */}
          <div className="lg:col-span-5">
            <div className="relative bg-sba-cream rounded-2xl border border-sba-cream px-6 py-7 shadow-[0_8px_28px_rgba(0,0,0,0.05)] overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-sba-gold" />
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-sba-forest flex items-center justify-center flex-shrink-0">
                  <TreePine size={22} className="text-sba-gold" strokeWidth={1.5} />
                </div>
                <p className="font-heading text-base font-bold text-sba-forest leading-tight">
                  One Tree.<br />Many Branches.<br />One Purpose.
                </p>
              </div>
              <p className="text-xs font-body font-semibold uppercase tracking-widest text-sba-gold mb-5">
                Housing • Opportunity • Community
              </p>
              <div className="space-y-2.5">
                {points.map((p) => (
                  <div key={p} className="flex items-center gap-2.5 bg-white rounded-lg border border-sba-cream px-3.5 py-2.5">
                    <span className="w-5 h-5 rounded-full bg-sba-gold/15 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-sba-forest" strokeWidth={2.5} />
                    </span>
                    <span className="text-[13px] font-body text-sba-charcoal/75">{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}